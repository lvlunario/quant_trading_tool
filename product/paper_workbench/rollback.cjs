// December 10 paper checkpoint: verify bytes before opening either HTML file.
"use strict";
const {createHash} = require("node:crypto");
const {readFileSync} = require("node:fs");
const path = require("node:path");
const currentPath = path.join(__dirname, "../preview/Atlas-Paper-Workbench.html");
const samplePath = path.join(__dirname, "example-paper.csv");
const pins = Object.freeze({
  current: "e4fe2ac64c2272372281f8b664b1a60d205bafeffb4d68652f42a21a94835d6f",
  fallback: "0290301b79d2f3d893e6007a8c75cffd7ef75fcdb3fc3fe09dd28cd822b6916a",
  sample: "581003c91bd02e3e00c43d71fdbb4b80f6c88aca3811eab61f07554a8ae8f930",
});
function verifyBytes(role, bytes) {
  if (!Object.hasOwn(pins, role) || createHash("sha256").update(bytes).digest("hex") !== pins[role])
    throw new Error("Rollback input does not match its recorded " + role + " digest");
  return bytes;
}
function readPair(fallbackPath) {
  return Object.fromEntries(Object.entries({
    current: currentPath, fallback: fallbackPath, sample: samplePath,
  }).map(([role, file]) => [role, verifyBytes(role, readFileSync(file))]));
}
module.exports = {readPair, verifyBytes};

// Offline calculation-only check for maintainers without Chrome. Only execute
// scripts from the two byte-verified artifacts; never consume an account file.
if (require.main === module) {
  if (process.argv.length !== 3) throw new Error("Usage: node rollback.cjs <pinned-fallback.html>");
  const {current, fallback, sample} = readPair(process.argv[2]);
  const assert = require("node:assert/strict");
  const vm = require("node:vm");
  for (const [version, html] of Object.entries({current, fallback})) {
    const script = /<script>([\s\S]*?)<\/script>/.exec(html.toString("utf8"));
    assert.ok(script, "Missing embedded calculation core");
    const context = {};
    vm.runInNewContext(script[1], context);
    const app = context.AtlasPaper, rows = app.parseCsv(sample.toString("utf8"));
    const baseline = app.analyze(rows);
    assert.equal(baseline.totalCents, 1000000);
    assert.equal(baseline.cashCents, 250000);
    assert.equal(app.analyze([...rows, {symbol:"TOY",market_value_usd:"7"}]).totalCents, 1000700);
    assert.equal(app.whatIf(rows,"TRIAL","1000").cashCents, 150000);
    assert.equal(app.comparePut(rows,"20","18","1","12","0").putPnl, -50000);
    // Either alternative can require more cash. Never fund it with the
    // premium it would receive, or ignore the final cent of fees.
    const cash = value => [{symbol:"CASH",market_value_usd:value}];
    for (const [spot,strike] of [["20","18"],["18","20"]]) {
      const compare = value => app.comparePut(cash(value),spot,strike,"1","12","0.01");
      assert.throws(()=>compare("2000.00"), /covered separately/);
      const funded = compare("2000.01");
      assert.equal(Math.max(funded.stockReserve,funded.putReserve),200001);
      assert.equal(funded.putPnl, strike === "20" ? -70001 : -50001);
    }
    assert.deepEqual(app.analyze(rows), baseline);
    console.log(version + ": verified sample allocation, manual entry and unchanged baseline after comparisons (calculation core only)");
  }
}
