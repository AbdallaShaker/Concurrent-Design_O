import fs from 'node:fs';import assert from 'node:assert/strict';
const url=process.argv[2];if(!url)throw new Error('Pass the running OML server URL');
const dir='src/model/oml/cdf.example/mission-analysis/';
const checks=[['requirements.oml','  cdf:allocatedTo ctx:Orbit\n','BR1:','gap-requirements','No responsible discipline'],['activities.oml','  cdf:performedBy ctx:SystemsExpert\n','BR2:','gap-activities','No accountable expert']];
const evidence=[];
async function validate(){const r=await fetch(url+'/v0/validate',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});if(!r.ok)throw new Error(await r.text());return await r.json();}
for(const [file,removed,message,queryName,gap]of checks){const p=dir+file,original=fs.readFileSync(p,'utf8');assert(original.includes(removed),'Expected test assertion not found');try{
 fs.writeFileSync(p,original.replace(removed,''));
 await new Promise(r=>setTimeout(r,600));
 const validation=await validate();assert.equal(validation.result.success,false);assert(JSON.stringify(validation).includes(message),'Expected business-rule message not found');
 evidence.push({test:file,removedAssertion:removed.trim(),expectedMessage:message,validation,passed:true});
 }finally{fs.writeFileSync(p,original);await new Promise(r=>setTimeout(r,600));}
 const restored=await validate();assert.equal(restored.result.success,true,'Restored model must validate');
}
fs.writeFileSync('evidence/business-rule-tests.json',JSON.stringify({method:'Temporary source mutation and server validation; not UI interaction',checks:evidence,restored:true},null,2)+'\n');console.log('Two business-rule negative tests passed; source restored; validation clean.');




