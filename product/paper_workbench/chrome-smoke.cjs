// Dependency-free smoke check for the exact file in an installed, sandboxed Chrome.
// Use a pipe rather than opening a listening debug port. Never use an account file.
"use strict";
const {spawn} = require("node:child_process");
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const {pathToFileURL} = require("node:url");
const assert = require("node:assert/strict");
const profile = fs.mkdtempSync(path.join(os.tmpdir(),"atlas-paper-browser-"));
const chrome = spawn(process.argv[2] || "google-chrome", [
  "--headless=new","--disable-gpu","--no-first-run","--disable-extensions",
  "--disable-background-networking","--remote-debugging-pipe","--user-data-dir="+profile,
  "about:blank"], {stdio:["ignore","ignore","ignore","pipe","pipe"]});
let id=0, buffer="", session;
const waits=new Map(), problems=[];
function send(method,params={},sessionId){
  return new Promise((resolve,reject)=>{
    const serial=++id;
    waits.set(serial,{resolve,reject});
    chrome.stdio[3].write(JSON.stringify({id:serial,method,params,sessionId})+"\0");
  });
}
function fail(reason){for(const p of waits.values())p.reject(reason);waits.clear();}
chrome.on("error",fail);
chrome.stdio[3].on("error",fail);
chrome.on("exit",()=>fail(new Error("Chrome exited before completing the smoke check")));
chrome.stdio[4].setEncoding("utf8").on("data",chunk=>{
  buffer+=chunk;
  let end;
  while((end=buffer.indexOf("\0"))>=0){
    const msg=JSON.parse(buffer.slice(0,end));buffer=buffer.slice(end+1);
    if(msg.id && waits.has(msg.id)){
      const p=waits.get(msg.id);waits.delete(msg.id);
      msg.error?p.reject(new Error(msg.error.message)):p.resolve(msg.result);
    } else if(msg.method==="Runtime.exceptionThrown" ||
      (msg.method==="Network.requestWillBeSent" && /^https?:/.test(msg.params.request.url))) problems.push(msg.method);
  }
});
const call=(method,params)=>send(method,params,session);
async function evaluate(expression){
  const r=await call("Runtime.evaluate",{expression,returnByValue:true});
  if(r.exceptionDetails)throw new Error("Browser script evaluation failed");
  return r.result.value;
}
async function until(expression){
  for(let i=0;i<100;i++){
    if(await evaluate(expression))return;
    await new Promise(resolve=>setTimeout(resolve,50));
  }
  throw new Error("Browser workflow expectation not met: "+expression);
}
async function openWorkbench(){
  const {targetId}=await send("Target.createTarget",{url:"about:blank"});
  ({sessionId:session}=await send("Target.attachToTarget",{targetId,flatten:true}));
  await call("Runtime.enable");await call("Network.enable");
  await call("Network.setBlockedURLs",{urls:["http://*","https://*"]});
  const url=pathToFileURL(path.resolve(__dirname,"../preview/Atlas-Paper-Workbench.html")).href;
  await call("Page.navigate",{url});
  await until("document.readyState==='complete' && !!document.getElementById('sample')");
  await evaluate("window.$=id=>document.getElementById(id)");
  return targetId;
}
async function chooseCsv(file){
  const {root}=await call("DOM.getDocument");
  const {nodeId}=await call("DOM.querySelector",{nodeId:root.nodeId,selector:"#file"});
  await call("DOM.setFileInputFiles",{nodeId,files:[file]});
}
async function expectEmpty(){
  await until(`$('baseline').textContent.includes('No snapshot yet') &&
    $('compare').disabled && $('put').disabled &&
    ['scenario','put-result','error','scenario-error','put-error'].every(id=>!$(id).textContent) &&
    Array.from(document.querySelectorAll('input')).every(input=>input.value==='')`);
}
async function check(){
  const first=await openWorkbench();
  await evaluate("$('sample').click()");
  await until("$('baseline').textContent.includes('80.00%')");
  await evaluate(`for(const [k,v] of Object.entries({spot:'20',strike:'18',premium:'1',terminal:'12',fee:'0'})) $(k).value=v; $('put').click()`);
  await until("$('put-result').textContent.includes('-$500.00')");
  await evaluate("$('reset').click(); $('cash').value='10'; $('symbol').value='DEMO'; $('value').value='40'; $('add').click()");
  await until("$('baseline').textContent.includes('$50.00')");
  await evaluate("$('reset').click(); $('cash').value='7.71'; $('symbol').value='DEMO'; $('value').value='0.29'; $('add').click()");
  await until("$('baseline').textContent.includes('Top three equities3.63%')");
  await evaluate("$('candidate').value='DEMO'; $('amount').value='0.01'; $('compare').click()");
  await until("$('scenario').textContent.includes('DEMO weight3.63%3.75%')");
  const sampleFile=path.join(__dirname,"example-paper.csv");
  await chooseCsv(sampleFile);
  await until("$('baseline').textContent.includes('$10,000.00')");
  await evaluate("$('candidate').value='TRIAL'; $('amount').value='1000'; $('compare').click()");
  await until("$('scenario').textContent.includes('$1,500.00')");
  const before=await evaluate("$('baseline').textContent");
  const invalidFile=path.join(profile,"rejected-paper.csv");
  fs.writeFileSync(invalidFile,"symbol,market_value_usd\nCASH,1\nTRIAL,invalid\n");
  await chooseCsv(invalidFile);
  await until("$('status').textContent.includes('last accepted snapshot') && !$('scenario').textContent");
  assert.equal(await evaluate("$('baseline').textContent"),before);
  await evaluate("$('reset').click()");
  await expectEmpty();
  await chooseCsv(sampleFile);
  await until("$('baseline').textContent.includes('$10,000.00')");
  assert.equal(await evaluate("$('baseline').textContent"),before);
  // Close a populated tab (not a reset one), then reopen in the same profile.
  await evaluate("$('symbol').value='TOY'; $('value').value='7'; $('add').click(); $('candidate').value='TOY'; $('amount').value='1'; $('compare').click()");
  await until("$('baseline').textContent.includes('$10,007.00') && $('scenario').textContent.includes('TOY weight')");
  assert.equal((await send("Target.closeTarget",{targetId:first})).success,true);
  await openWorkbench();
  await expectEmpty();
  await chooseCsv(sampleFile);
  await until("$('baseline').textContent.includes('$10,000.00')");
  assert.equal(await evaluate("$('baseline').textContent"),before);
  assert.equal(await evaluate("$('scenario').textContent"),"");
  assert.deepEqual(problems,[]);
  console.log("Verified local file: manual, options, rounded weights, rejected CSV, reset, close/reopen empty, identical CSV baseline replay without manual edits or scenarios");
}
const timer=setTimeout(()=>{fail(new Error("Chrome startup or smoke check timed out"));chrome.kill();},30000);
check().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>{
  clearTimeout(timer);chrome.kill();
});
chrome.on("close",()=>fs.rmSync(profile,{recursive:true,force:true,maxRetries:3}));
