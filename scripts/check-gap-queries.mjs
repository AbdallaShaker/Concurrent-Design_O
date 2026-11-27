import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {pathToFileURL} from 'node:url';import assert from 'node:assert/strict';
const require=createRequire(path.join(process.argv[2],'package.json'));const {Parser,Store}=require('n3');const {QueryEngine}=await import(pathToFileURL(require.resolve('@comunica/query-sparql-rdfjs-lite')).href);const engine=new QueryEngine();
const p=`@prefix cdf: <https://www.modelware.io/sierra/cdf#> . @prefix stakeholder: <https://www.modelware.io/sierra/stakeholder#> . @prefix req: <https://www.modelware.io/sierra/requirements#> . @prefix : <urn:test:> .`;
const cases=[
 ['requirements',':good a cdf:MissionRequirement; cdf:allocatedTo :d; cdf:addressedBy :a; stakeholder:isStatedBy :s; req:satisfies :c . :bad a cdf:MissionRequirement .','Requirement','No responsible discipline'],
 ['activities',':good a cdf:DesignActivity; cdf:performedBy :e; cdf:inDiscipline :d . :bad a cdf:DesignActivity .','Activity','No accountable expert'],
 ['exchanges',':good a cdf:Exchange; cdf:sourceActivity :a; cdf:targetActivity :b; cdf:sharedData :d . :a cdf:producesData :d . :b cdf:needsInput :d . :bad a cdf:Exchange .','Exchange','No source'],
 ['decisions',':good a cdf:DesignDecision; cdf:accountableTo :e; cdf:decidedIn :s; cdf:rationale "Review"; cdf:affects :r; cdf:assumptionDisposition "NoneRequired" . :bad a cdf:DesignDecision .','Decision','No accountable expert']
];
const results=[];
for(const [name,ttl,column,message]of cases){const data=new Store(new Parser().parse(p+ttl));const q=fs.readFileSync('analysis/queries/gap-'+name+'.rq','utf8');const rows=await(await engine.queryBindings(q,{sources:[data]})).toArray();const output=rows.map(row=>Object.fromEntries([...row].map(([k,v])=>[k.value,v.value])));assert(output.some(r=>r[column]==='urn:test:bad'&&r.Gap===message),name+' must detect bad instance alongside good instance: '+JSON.stringify(output));assert(!output.some(r=>r[column]==='urn:test:good'),name+' must not flag good instance');results.push({name,output,passed:true});}
fs.writeFileSync('evidence/gap-query-tests.json',JSON.stringify({method:'Actual queries executed on mixed valid/incomplete in-memory RDF fixtures',results,passed:true},null,2)+'\n');console.log('All four mixed-record gap-query tests passed.');
