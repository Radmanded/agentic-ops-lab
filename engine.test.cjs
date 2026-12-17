const test=require("node:test"), assert=require("node:assert/strict");
const {scenarios,startRun,decide,execute}=require("./engine.cjs");
for(const key of Object.keys(scenarios)){
 test(key+" selects two findings and preserves source IDs",()=>{const r=startRun(key);assert.equal(r.items.length,2);assert.equal(r.status,"awaiting_approval");assert.equal(r.executed.length,0);assert.ok(r.items.every(x=>scenarios[key].records.some(y=>y.id===x.id)));});
 test(key+" executes exactly once after approval",()=>{const r=execute(decide(startRun(key),"approve"));assert.equal(r.status,"completed");assert.equal(r.executed.length,2);assert.throws(()=>execute(r));});
}
test("denies unapproved writes",()=>assert.throws(()=>execute(startRun("renewal"))));
test("reject leaves no writes",()=>{const r=decide(startRun("security"),"reject");assert.equal(r.executed.length,0);assert.throws(()=>execute(r));});
test("viewer cannot approve or execute",()=>{const r=startRun("network","viewer");assert.throws(()=>decide(r,"approve"));assert.throws(()=>execute(r));});
test("invalid inputs fail closed",()=>{assert.throws(()=>startRun("unknown"));assert.throws(()=>startRun("renewal","admin"));assert.throws(()=>decide(startRun("security"),"maybe"));});
