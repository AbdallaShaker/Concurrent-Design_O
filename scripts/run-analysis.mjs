import fs from 'node:fs';import path from 'node:path';import {analyzeDependencies} from './dependencies.mjs';import {selectRows} from './sparql-results.mjs';
const url=process.argv[2];if(!url)throw new Error('Pass the running OML URL: node scripts/run-analysis.mjs http://127.0.0.1:PORT');
const model=encodeURIComponent('cdf.example/mission-analysis/bundle');
const schemas={'coverage':['row','column','value'],'gap-activities':['Activity','Gap'],'gap-decisions':['Decision','Gap'],'gap-exchanges':['Exchange','Gap'],'gap-requirements':['Requirement','Gap'],'q1-allocation':['Requirement','Stakeholder','Discipline','Activity'],'q2-input-gaps':['Activity','Input','Expert','Gap'],'q3-impact':['ChangedData','DirectConsumer','AffectedActivity','Discipline'],'q4-dependencies':['activity','prerequisite'],'q5-decisions':['Decision','Gap']};
const contextQuery='ASK { <https://cdf.example/mission-analysis/context#Systems> a <https://www.modelware.io/sierra/entity#Discipline> }';
const contextResponse=await fetch(url+'/v0/sparql/'+model+'?query='+encodeURIComponent(contextQuery),{headers:{Accept:'application/sparql-results+json'}});
if(!contextResponse.ok)throw new Error('CDF context check failed: '+contextResponse.status);
if((await contextResponse.json()).boolean!==true)throw new Error('CDF baseline context is missing; preserve existing evidence');
const results={}, outputs=[];
for(const file of fs.readdirSync('analysis/queries').filter(f=>f.endsWith('.rq')).sort()){
 const q=fs.readFileSync(path.join('analysis/queries',file),'utf8'), isGraph=/\bCONSTRUCT\s*\{/i.test(q),name=file.slice(0,-3);
 const response=await fetch(`${url}/v0/sparql/${model}?query=${encodeURIComponent(q)}`,{headers:{Accept:isGraph?'text/turtle':'application/sparql-results+json'}});
 if(!response.ok)throw new Error(`${file}: ${response.status} ${await response.text()}`);
 const text=await response.text();
 if(isGraph){outputs.push([name+'.ttl',text]);console.log(name+': graph returned');continue;}
 if(!schemas[name])throw new Error('Missing expected schema for '+name);
 const json=JSON.parse(text);results[name]=selectRows(json,schemas[name]);
 outputs.push([name+'.json',JSON.stringify(json,null,2)+'\n']);console.log(name+': '+results[name].length+' rows');
}
const rows=results['q4-dependencies'],nodes=[...new Set(rows.map(r=>r.activity))],edges=rows.filter(r=>r.prerequisite).map(r=>[r.prerequisite,r.activity]);
const computed=analyzeDependencies(nodes,edges);
outputs.push(['computed-dependencies.json',JSON.stringify({nodes,edges,...computed},null,2)+'\n']);
outputs.push(['summary.json',JSON.stringify({generatedAt:new Date().toISOString(),context:'https://cdf.example/mission-analysis/bundle',queries:results,computed},null,2)+'\n']);
// Preserve previous evidence if any query or graph calculation fails.
fs.mkdirSync('evidence/results',{recursive:true});for(const [file,text]of outputs)fs.writeFileSync('evidence/results/'+file,text);
console.log('cycles: '+JSON.stringify(computed.cycles));
