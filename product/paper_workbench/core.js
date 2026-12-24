/* Version 1: offline, in-memory USD paper snapshots. No network, storage or clock. */
(() => {
  "use strict";

  const MAX_BYTES = 65536;
  const MAX_ROWS = 200; // Includes the mandatory CASH row.
  const MAX_CENTS = 99999999999999; // Every operation remains an exact JS integer.
  const owns = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const fail = (message) => { throw new Error(message); };

  function symbolOf(value) {
    if (typeof value !== "string" || !/^[A-Z]{1,6}(?:[.-][A-Z]{1,2})?$/.test(value)) {
      fail("Use an uppercase paper symbol (optionally with a dot or dash class suffix).");
    }
    return value;
  }

  function centsOf(value) {
    if (typeof value !== "string" || !/^(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,2})?$/.test(value)) {
      fail("Use plain nonnegative USD with up to 12 whole digits and two decimal places.");
    }
    const [whole, fraction = ""] = value.split(".");
    return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  }

  function usdString(cents) {
    return Math.floor(cents / 100) + "." + String(cents % 100).padStart(2, "0");
  }

  function analyze(rows) {
    if (!Array.isArray(rows) || rows.length < 1 || rows.length > MAX_ROWS) {
      fail("Supply between 1 and 200 rows, including one CASH row.");
    }
    const seen = new Set();
    const positions = [];
    let totalCents = 0;
    let cashCents = 0;
    for (const row of rows) {
      if (row === null || typeof row !== "object" || Object.keys(row).length !== 2 ||
          !owns(row, "symbol") || !owns(row, "market_value_usd")) {
        fail("A row must contain only symbol and market_value_usd.");
      }
      const symbol = symbolOf(row.symbol);
      if (seen.has(symbol)) fail("Each symbol, including CASH, must appear only once.");
      seen.add(symbol);
      const cents = centsOf(row.market_value_usd);
      if (symbol === "CASH") cashCents = cents;
      else {
        if (cents === 0) fail("Each equity value must be positive; only CASH may be zero.");
        positions.push({symbol, cents});
      }
      if (cents > MAX_CENTS - totalCents) fail("The snapshot exceeds the supported USD total.");
      totalCents += cents;
    }
    if (!seen.has("CASH")) fail("Include one CASH row, even when the cash balance is zero.");
    if (!totalCents) fail("The snapshot's total value must be positive.");
    positions.sort((a, b) => (b.cents - a.cents) || (a.symbol < b.symbol ? -1 : 1));
    const top3Cents = positions.slice(0, 3).reduce((sum, p) => sum + p.cents, 0);
    return {totalCents, cashCents, positions, top3Cents};
  }

  function parseCsv(text) {
    if (typeof text !== "string" || text.length > MAX_BYTES) fail("CSV is limited to 64 KiB.");
    // The dialect only permits ASCII (except an optional three-byte leading UTF-8 BOM).
    const bom = text.startsWith("\uFEFF");
    if (bom) text = text.slice(1);
    if (text.length + (bom ? 3 : 0) > MAX_BYTES) fail("CSV is limited to 64 KiB.");
    if (/[^\x20-\x7e\r\n]/.test(text)) fail("Use plain ASCII fields in a UTF-8 CSV file.");
    text = text.replace(/\r\n/g, "\n");
    if (text.includes("\r")) fail("Use LF or CRLF record separators.");
    if (text.endsWith("\n")) text = text.slice(0, -1);
    const lines = text.split("\n");
    if (lines.length > MAX_ROWS + 1) fail("CSV allows at most 200 data rows.");

    // Strictly two fields on one physical line; valid field values cannot contain
    // commas, quotes or line breaks. Optional surrounding double quotes are accepted.
    const twoFields = /^(?:"([^"]*)"|([^",]*)),(?:"([^"]*)"|([^",]*))$/;
    function fields(line) {
      const m = twoFields.exec(line);
      if (!m) fail("Each CSV record must have exactly two well-formed fields.");
      return [m[1] ?? m[2], m[3] ?? m[4]];
    }
    const [first, second] = fields(lines[0]);
    if (first !== "symbol" || second !== "market_value_usd") {
      fail("The CSV header must be symbol,market_value_usd in that order.");
    }
    const rows = lines.slice(1).map((line) => {
      const [symbol, market_value_usd] = fields(line);
      return {symbol, market_value_usd};
    });
    analyze(rows); // All-or-nothing; never yield partial snapshots.
    return rows;
  }

  function whatIf(rows, symbol, amountText) {
    const current = analyze(rows);
    symbolOf(symbol);
    if (symbol === "CASH") fail("Choose an equity symbol for the paper purchase.");
    const amount = centsOf(amountText);
    if (!amount || amount > current.cashCents) fail("Paper amount must be positive and covered by snapshot cash.");
    const next = [{symbol: "CASH", market_value_usd: usdString(current.cashCents - amount)}];
    let found = false;
    for (const p of current.positions) {
      const isTarget = p.symbol === symbol;
      if (isTarget) found = true;
      next.push({symbol: p.symbol, market_value_usd: usdString(p.cents + (isTarget ? amount : 0))});
    }
    if (!found) next.push({symbol, market_value_usd: usdString(amount)});
    return analyze(next);
  }

  // Independent alternatives, each using the same starting paper cash.
  function comparePut(rows, spot, strike, premium, terminal, fee) {
    const {cashCents} = analyze(rows);
    const [s,k,p,t,f] = [spot,strike,premium,terminal,fee].map(centsOf);
    if (!s || !k || p >= k) fail("Positive stock price and strike are required; premium must be below strike.");
    // Bound intermediate products (100 shares) and signed outcomes exactly.
    if (Math.max(s,k,p,t,f) > 100000000)
      fail("Each scenario input is limited to $1,000,000.");
    const stockReserve = 100*s + f, putReserve = 100*k + f;
    if (Math.max(stockReserve,putReserve) > cashCents)
      fail("Both alternatives must be covered separately by the entered paper cash, including fees.");
    return {stockReserve, putReserve, stockPnl:100*(t-s)-f,
      putPnl:100*(p-Math.max(k-t,0))-f, putMaxLoss:100*(k-p)+f,
      stockMaxLoss:stockReserve, putMaxPnl:100*p-f};
  }

  const api = Object.freeze({parseCsv, analyze, whatIf, comparePut, MAX_BYTES, MAX_ROWS});
  globalThis.AtlasPaper = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
