"use strict";

// Run: node --test product/paper_workbench/core.test.cjs (no dependencies).
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { parseCsv, analyze, whatIf, comparePut } = require("./core.js");

const header = "symbol,market_value_usd";
const entry = (symbol, market_value_usd) => ({ symbol, market_value_usd });
const csv = (...lines) => [header, ...lines].join("\n");
const usd = cents => `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;
const symbolAt = i => "Z" + String.fromCharCode(65 + Math.floor(i / 26), 65 + i % 26);

test("stock and put are separate funded alternatives with explicit fees and assignment exposure", () => {
  const rows = [entry("CASH","2002")];
  const result = comparePut(rows,"20","18","1","12","2");
  assert.deepEqual(result, {stockReserve:200200, putReserve:180200, stockPnl:-80200,
    putPnl:-50200, putMaxLoss:170200, stockMaxLoss:200200, putMaxPnl:9800});
  for (const terminal of ["0","17.02","18","22"]) {
    const r = comparePut(rows,"20","18","1",terminal,"2");
    assert.equal(r.putPnl, {"0":-170200,"17.02":0,"18":9800,"22":9800}[terminal]);
  }
  assert.throws(()=>comparePut([entry("CASH","2001.99")],"20","18","1","12","2"));
  for (const bad of ["-1","1e3","1000000.01"])
    assert.throws(()=>comparePut(rows,"20","18","1",bad,"2"));
  assert.throws(()=>comparePut(rows,"20","18","18","12","2"));
});

test("quoted UTF-8 BOM and CRLF import agrees with manual entries to the cent", () => {
  const manual = [entry("CASH", "0.10"), entry("TEST.A", "1.29"), entry("DEMO", "0.01")];
  const imported = parseCsv('\uFEFF"symbol","market_value_usd"\r\n"CASH","0.10"\r\nTEST.A,1.29\r\nDEMO,0.01\r\n');
  assert.deepEqual(imported, manual);
  assert.deepEqual(analyze(imported), analyze(manual));
  assert.equal(analyze(imported).totalCents, 140);
});

test("sorts equal sizes by symbol and computes top three equities, excluding cash", () => {
  const snapshot = analyze(parseCsv(csv("CASH,600.00", "ZZZ,20", "BBB,20", "CCC,5", "AAA,35")));
  assert.equal(snapshot.totalCents, 68000);
  assert.equal(snapshot.cashCents, 60000);
  assert.equal(snapshot.top3Cents, 7500);
  assert.deepEqual(snapshot.positions.map(({ symbol, cents }) => [symbol, cents]),
    [["AAA", 3500], ["BBB", 2000], ["ZZZ", 2000], ["CCC", 500]]);
});

test("all-cash and zero-cash snapshots are distinct from missing or unknown cash", () => {
  assert.equal(analyze([entry("CASH", "0.01")]).top3Cents, 0);
  assert.equal(analyze([entry("CASH", "0"), entry("DEMO", "0.01")]).totalCents, 1);
  for (const rows of [[], [entry("CASH", "0")], [entry("DEMO", "1")],
    [entry("CASH", ""), entry("DEMO", "1")], [entry("CASH", "1"), entry("DEMO", "0")]]) {
    assert.throws(() => analyze(rows));
  }
});

test("rejects malformed, extra, reordered or duplicate columns and trailing records atomically", () => {
  for (const source of [
    "account,symbol,market_value_usd\nNOT-A-REAL-ACCOUNT,CASH,3",
    "market_value_usd,symbol\n3,CASH", "symbol,symbol\nCASH,3", csv("CASH,3", "DEMO,2,extra"),
    csv("CASH,3", "CASH,4"), csv("CASH,3", "DEMO,1", "DEMO,2"), csv("CASH,3", "FOOTER"),
    csv("CASH,3", "", "DEMO,2"), csv("CASH,3", '"DEMO",3"'), csv("CASH,3", '"DEMO,3'),
    csv("CASH,3", 'a"b,2'), csv("CASH,3", '"DEMO"x,2'), csv("CASH,3", '"A\nB",2'),
  ]) {
    assert.throws(() => parseCsv(source));
  }
});

test("manual entry cannot bypass shape, ticker, currency or amount checks", () => {
  const cash = entry("CASH", "1");
  for (const value of ["-1", "+1", ".5", "01", "1.001", "1,000", "1e1", "NaN", "Infinity", "1 ", 1, null])
    assert.throws(() => analyze([cash, entry("DEMO", value)]));
  for (const symbol of ["demo", " DEMO", "DE MO", "=FOO", "OPT/XYZ", "ΛBC", "123456", "", null])
    assert.throws(() => analyze([cash, entry(symbol, "1")]));
  for (const bad of [null, { symbol: "DEMO" }, { ...entry("DEMO", "1"), extra: "discard" },
    entry("CASH", "2")])
    assert.throws(() => analyze([cash, bad]));
});

test("errors do not disclose input symbols, unexpected column names, or raw cell text", () => {
  const canary = "DELIBERATELY-NOT-A-REAL-IDENTIFIER";
  for (const action of [
    () => parseCsv(header + "," + canary + "\nCASH,1,0"),
    () => parseCsv(csv("CASH,1", canary + ",2")),
    () => analyze([entry("CASH", "1"), entry("DEMO", canary)]),
    () => whatIf([entry("CASH", "1")], canary, "0.01"),
  ]) {
    assert.throws(action, error => error instanceof Error && !error.message.includes(canary));
  }
});

test("enforces size and account row bounds without biasing a partial import", () => {
  const full = [entry("CASH", "1"), ...Array.from({ length: 199 }, (_, i) => entry(symbolAt(i), "1"))];
  const serialize = rows => csv(...rows.map(row => row.symbol + "," + row.market_value_usd));
  assert.equal(analyze(parseCsv(serialize(full))).totalCents, 20000);
  assert.throws(() => parseCsv(serialize([...full, entry(symbolAt(199), "1")])));
  assert.throws(() => analyze([...full, entry(symbolAt(199), "1")]));
  assert.throws(() => parseCsv(csv("CASH,1", "DEMO," + "0".repeat(65536))));
  assert.throws(() => whatIf(full, symbolAt(199), "0.01"));
  assert.equal(whatIf(full, symbolAt(0), "0.01").cashCents, 99);
});

test("amounts at the maximum remain exact and aggregate overflow is rejected", () => {
  const max = "999999999999.99";
  assert.equal(analyze([entry("CASH", max)]).totalCents, 99999999999999);
  assert.equal(whatIf([entry("CASH", max)], "PAPER", "0.01").cashCents, 99999999999998);
  assert.throws(() => analyze([entry("CASH", max), entry("DEMO", "0.01")]));
  assert.throws(() => analyze([entry("CASH", "1000000000000.00")]));
});

test("fully cash-funded new or existing symbols model allocations without touching the input", () => {
  const original = Object.freeze([Object.freeze(entry("CASH", "0.30")), Object.freeze(entry("DEMO", "0.10"))]);
  const existing = whatIf(original, "DEMO", "0.20");
  assert.equal(existing.totalCents, 40);
  assert.equal(existing.cashCents, 10);
  assert.equal(existing.positions[0].cents, 30);
  const proposed = whatIf(original, "PAPER", "0.30");
  assert.equal(proposed.cashCents, 0);
  assert.equal(proposed.top3Cents, 40);
  assert.deepEqual(proposed.positions.map(p => p.symbol), ["PAPER", "DEMO"]);
  assert.equal(analyze(original).cashCents, 30);
  for (const [symbol, amount] of [["DEMO", "0.31"], ["DEMO", "0"], ["DEMO", "-1"], ["DEMO", "0.001"], ["CASH", "0.01"]])
    assert.throws(() => whatIf(original, symbol, amount));
});

test("cash transfers conserve the snapshot total and every position cent across varied allocations", () => {
  for (let i = 1; i <= 150; i++) {
    const reserve = i * 31, equity = i * 83, amount = 1 + (i * 113) % reserve;
    const rows = [entry("CASH", usd(reserve)), entry("DEMO", usd(equity))];
    const symbol = i % 2 ? "DEMO" : "PAPER";
    const projected = whatIf(rows, symbol, usd(amount));
    assert.equal(projected.totalCents, reserve + equity);
    assert.equal(projected.cashCents, reserve - amount);
    assert.equal(projected.positions.reduce((sum, p) => sum + p.cents, 0), equity + amount);
    assert.equal(projected.positions.find(p => p.symbol === symbol).cents,
      amount + (symbol === "DEMO" ? equity : 0));
  }
});
