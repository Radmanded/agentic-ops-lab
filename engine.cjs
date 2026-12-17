// Original demo implementation. All fixtures are synthetic.
const scenarios = {
 renewal: {
  name: "Renewal intelligence", goal: "Identify accounts with expiring agreements and prepare an outreach action.",
  records: [{ id:"RN-104", account:"Northwind Labs", days:18, value:72000, owner:"Morgan" },{id:"RN-205",account:"Blue Harbor",days:44,value:38500,owner:"Avery"},{id:"RN-302",account:"Cedar Systems",days:93,value:51000,owner:"Jamie"}],
  adapter:"contracts.list", analysis:"Filter agreements expiring within 60 days, prioritize by urgency.", action:"create_followup",
  plan: data => data.filter(x=>x.days<=60).sort((a,b)=>a.days-b.days).map(x=>({id:x.id,target:x.account,reason:x.days+" days until expiry",recommendation:"Prepare renewal review",value:x.value}))
 },
 security: {
  name:"Cloud security review", goal:"Identify risky cloud configurations and draft a remediation ticket.",
  records:[{id:"CL-017",account:"Object store · reports",public:true,encryption:true},{id:"CL-024",account:"Database · inventory",public:false,encryption:false},{id:"CL-031",account:"Queue · requests",public:false,encryption:true}],
  adapter:"cloud.inventory",analysis:"Evaluate public access and encryption controls.",action:"create_review_ticket",
  plan:data=>data.filter(x=>x.public||!x.encryption).map(x=>({id:x.id,target:x.account,reason:x.public?"Public access enabled":"Encryption disabled",recommendation:x.public?"Review and restrict exposure":"Enable encryption after review"}))
 },
 network: {
  name:"Network change review",goal:"Inspect interface state and prepare an approved change request.",
  records:[{id:"NW-08",account:"Branch A · uplink",errorRate:4.1,admin:"up"},{id:"NW-12",account:"Branch B · uplink",errorRate:0.2,admin:"up"},{id:"NW-19",account:"Branch C · access",errorRate:2.8,admin:"up"}],
  adapter:"network.interfaces",analysis:"Flag active interfaces with errors above the demo threshold (2%).",action:"create_change_review",
  plan:data=>data.filter(x=>x.admin==="up"&&x.errorRate>2).map(x=>({id:x.id,target:x.account,reason:x.errorRate+"% interface error rate",recommendation:"Investigate interface before proposing configuration change"}))
 }
};
function startRun(key, role="operator") {
 const s=scenarios[key]; if(!s) throw Error("Unknown scenario");
 if(!["operator","viewer"].includes(role)) throw Error("Unknown role");
 const items=s.plan(s.records);
 return {key,role,status:"awaiting_approval",items,approved:false,executed:[],events:[
  {actor:"Planner",message:s.goal},{actor:"Tool adapter",message:s.adapter+" → "+s.records.length+" synthetic records"},{actor:"Analyst",message:s.analysis},{actor:"Policy",message:role==="viewer"?"Viewer cannot approve or execute.":"Approval required before any write."}
 ]};
}
function decide(run, decision) {
 if(!run || run.status!=="awaiting_approval") throw Error("Run is not awaiting approval");
 if(!["approve","reject"].includes(decision)) throw Error("Unknown decision");
 if(run.role!=="operator") throw Error("Only an operator can decide");
 if(decision==="reject") return {...run,status:"rejected",events:[...run.events,{actor:"Operator",message:"Rejected. No writes performed."}]};
 return {...run,status:"approved",approved:true,events:[...run.events,{actor:"Operator",message:"Approved scoped demo action."}]};
}
function execute(run) {
 if(!run||run.status!=="approved"||!run.approved||run.role!=="operator") throw Error("Approved operator run required");
 const executed=run.items.map(x=>({source:x.id, action:scenarios[run.key].action,target:x.target}));
 return {...run,status:"completed",executed,events:[...run.events,{actor:"Executor",message:executed.length+" local simulated writes; no external API calls."},{actor:"Verifier",message:"Verified "+executed.length+" action records and audit history."}]};
}
const Engine={scenarios,startRun,decide,execute};
if(typeof module!=="undefined") module.exports=Engine;
