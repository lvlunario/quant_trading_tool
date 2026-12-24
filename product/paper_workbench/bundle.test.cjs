// Replay the actual distributed scripts. This is a DOM simulation, not a browser test.
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const {runInNewContext} = require("node:vm");
const assert = require("node:assert/strict");
const {test} = require("node:test");
const page = readFileSync(join(__dirname, "../preview/Atlas-Paper-Workbench.html"), "utf8");
test("rollback refuses altered or wrong-role bytes before browser launch",()=>{
  const {verifyBytes, readPair} = require("./rollback.cjs");
  const html = Buffer.from(page);
  const csv = readFileSync(join(__dirname,"example-paper.csv"));
  assert.equal(verifyBytes("current", html), html);
  assert.equal(verifyBytes("sample", csv), csv);
  assert.throws(()=>verifyBytes("current", Buffer.concat([html,Buffer.from(" ")])), /digest/);
  assert.throws(()=>verifyBytes("sample", Buffer.concat([csv,Buffer.from(" ")])), /digest/);
  assert.throws(()=>readPair(join(__dirname,"../preview/Atlas-Paper-Workbench.html")), /fallback digest/);
});
function mount() {
  class Element {
    constructor(){this.children=[];this.value="";this.textContent="";this.events={};}
    append(...children){this.children.push(...children);}
    replaceChildren(...children){this.children=children;}
    child(){const e=new Element();this.append(e);return e;}
    createTHead(){return this.child();}
    createTBody(){return this.child();}
    createCaption(){return this.child();}
    insertRow(){return this.child();}
    addEventListener(name,fn){this.events[name]=fn;}
    get rendered(){return [this.textContent,...this.children.map(e=>e.rendered)].join(" ");}
  }
  const elements = Object.fromEntries(Array.from(page.matchAll(/ id="([\w-]+)"/g),m=>[m[1],new Element()]));
  const document = {getElementById:id=>elements[id],createElement:()=>new Element()};
  const ctx={document,window:new Element(),Intl};
  for(const s of page.matchAll(/<script>([\s\S]*?)<\/script>/g)) runInNewContext(s[1],ctx);
  function fill(id,val){elements[id].value=val;elements[id].events.input?.();}
  function choose(file){
    elements.file.files=[file]; return elements.file.events.change();
  }
  return {e:elements,fill,choose,click:id=>elements[id].events.click()};
}
test("standalone UI replays sample, manual, import, stock, options and reset",async()=>{
  const {e,fill,choose,click}=mount();
  click("sample"); assert.match(e.baseline.rendered,/80\.00%/);
  for(const [id,value] of Object.entries({spot:"20",strike:"18",premium:"1",terminal:"12",fee:"0"}))fill(id,value);
  click("put"); assert.ok(e["put-result"].rendered.includes("-$500.00"));assert.ok(e["put-result"].rendered.includes("-$800.00"));
  fill("fee","0.01");click("put");assert.ok(e["put-error"].rendered.includes("covered"));assert.ok(!e["put-result"].rendered.trim());
  click("reset");fill("cash","200.25");fill("symbol","TOY");fill("value","300.75");click("add");
  assert.ok(e.baseline.rendered.includes("$501.00"));
  const csv=readFileSync(join(__dirname,"example-paper.csv"),"utf8");
  await choose({size:csv.length,text:async()=>csv});
  const before=e.baseline.rendered;assert.ok(before.includes("$10,000.00"));assert.ok(!before.includes("TOY"));
  fill("candidate","TRIAL");fill("amount","1000");click("compare");
  assert.ok(e.scenario.rendered.includes("$1,500.00"));assert.ok(e.scenario.rendered.includes("10.00%"));assert.equal(e.baseline.rendered,before);
  await choose({size:20,text:async()=>"bad,PRIVATE_MARKER\nCASH,0"});
  assert.equal(e.baseline.rendered,before);assert.ok(!e.compare.disabled);assert.ok(!e.error.rendered.includes("PRIVATE_MARKER"));
  assert.match(e.status.rendered,/last accepted snapshot/);assert.ok(!e.scenario.rendered.trim());
});
test("failed reads and oversize files preserve committed rows; reset wins over pending rollback",async()=>{
  const {e,choose,click}=mount();let reject;
  await choose({size:65537,text:async()=>assert.fail("oversize file was read")});
  assert.ok(e.compare.disabled);assert.match(e.baseline.rendered,/Import unsuccessful/);
  click("sample");const before=e.baseline.rendered;
  for(const f of [{size:65537},{size:30,text:async()=>{throw Error("secret-file-name");}}]){
    await choose(f);assert.equal(e.baseline.rendered,before);assert.match(e.status.rendered,/last accepted/);
    assert.ok(!e.error.rendered.includes("secret-file-name"));
  }
  const pending=choose({size:30,text:()=>new Promise((_,r)=>{reject=r;})});
  click("reset");reject(Error("late"));await pending;
  assert.ok(e.compare.disabled);assert.ok(!e.baseline.rendered.includes("ALFA"));
});
test("rejected replacement CSV preserves an unapplied draft without enabling comparisons",async()=>{
  const {e,fill,choose,click}=mount();
  click("sample");fill("candidate","TRIAL");fill("amount","100");
  fill("cash","1200");fill("symbol","TOY");fill("value","7");
  for(const file of [{size:65537},{size:3,text:async()=>"bad"}]){
    await choose(file);
    assert.deepEqual(["cash","symbol","value","candidate","amount"].map(id=>e[id].value),
      ["1200","TOY","7","TRIAL","100"]);
    assert.ok(e.compare.disabled && e.put.disabled);
    assert.match(e.baseline.rendered,/unapplied/i);
  }
  click("add");assert.ok(e.baseline.rendered.includes("$9,207.00"));
  assert.ok(!e.compare.disabled && !e.put.disabled);
  fill("cash","1");fill("symbol","PENDING");
  await choose({size:31,text:async()=>"symbol,market_value_usd\nCASH,8\n"});
  assert.equal(e.symbol.value,"");assert.equal(e.candidate.value,"");
  assert.ok(e.baseline.rendered.includes("$8.00") && !e.baseline.rendered.includes("TOY"));
});
test("slow file selection cannot replace a newer manual/sample action",async()=>{
  const {e,choose,click}=mount();let finish;
  const pending=choose({size:48,text:()=>new Promise(resolve=>{finish=resolve;})});
  click("sample");finish("symbol,market_value_usd\nCASH,1\n");await pending;
  assert.ok(e.baseline.rendered.includes("ALFA"));
  click("reset");assert.ok(e.compare.disabled);assert.ok(!e.baseline.rendered.includes("ALFA"));
});
test("download rounds allocation ties consistently in the baseline and purchase comparison",()=>{
  const {e,fill,click}=mount();
  fill("cash","7.71");fill("symbol","DEMO");fill("value","0.29");click("add");
  const baseline=e.baseline.rendered;
  // 29/800 = 3.625%; 771/800 = 96.375%. Round each displayed weight half-up.
  assert.match(baseline,/Top three equities\s+3\.63%/);
  assert.match(baseline,/DEMO\s+\$0\.29\s+3\.63%/);
  assert.match(baseline,/Cash share\s+96\.38%/);
  fill("candidate","DEMO");fill("amount","0.01");click("compare");
  assert.match(e.scenario.rendered,/DEMO weight\s+3\.63%\s+3\.75%/);
  assert.match(e.scenario.rendered,/Top three equities\s+3\.63%\s+3\.75%/);
  assert.equal(e.baseline.rendered,baseline);
});
test("independent paper comparisons stay visible until their own assumptions or the baseline change",()=>{
  const {e,fill,click}=mount();
  click("sample");
  for(const [id,value] of Object.entries({spot:"20",strike:"18",premium:"1",terminal:"12",fee:"0"})) fill(id,value);
  click("put");
  const put=e["put-result"].rendered;
  assert.match(put,/Net P\/L/);
  fill("candidate","TOY");fill("amount","100");click("compare");
  assert.equal(e["put-result"].rendered,put);
  const stock=e.scenario.rendered;
  assert.match(stock,/Cash remaining/);
  fill("terminal","15");
  assert.ok(!e["put-result"].rendered.trim());
  assert.equal(e.scenario.rendered,stock);
  click("put");
  fill("cash","1");
  assert.ok(!e.scenario.rendered.trim() && !e["put-result"].rendered.trim());
  assert.ok(e.compare.disabled && e.put.disabled);
});
test("one cent crosses a rounding boundary at the largest supported total",()=>{
  const {e,fill,click}=mount();
  fill("cash","8750000000.00");fill("symbol","DEMO");fill("value","991249999999.99");click("add");
  // The exact weight is just below 99.125%; moving one cent takes it above.
  assert.match(e.baseline.rendered,/Top three equities\s+99\.12%/);
  fill("candidate","DEMO");fill("amount","0.01");click("compare");
  assert.match(e.scenario.rendered,/DEMO weight\s+99\.12%\s+99\.13%/);
});
