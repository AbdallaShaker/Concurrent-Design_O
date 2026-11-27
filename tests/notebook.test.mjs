import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {analyzeDependencies} from '../scripts/dependencies.mjs';
const notebook=fs.readFileSync('src/method/md/cdf/analysis.md','utf8');
test('notebook embeds the tested graph algorithm without drift',()=>{const module=fs.readFileSync('scripts/dependencies.mjs','utf8').replaceAll('export function','function').trim();assert(notebook.includes(module));});
test('actual notebook script queries, computes and writes the expected result',async()=>{
 const code=notebook.match(/```javascript\s*([\s\S]*?)```/)[1];
 const payload=JSON.parse(fs.readFileSync('evidence/results/q4-dependencies.json','utf8'));
 const rows=payload.results.bindings.map(row=>Object.fromEntries(Object.entries(row).map(([k,v])=>[k,v.value])));
 let calls=0,html='';const query=async q=>{calls++;assert.equal(q.trim(),fs.readFileSync('analysis/queries/q4-dependencies.rq','utf8').trim());return {rows};};
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 await new AsyncFunction('query','document',code)(query,{write:text=>{html+=text;}});
 assert.equal(calls,1);assert(html.startsWith('<pre>'));
 const actual=JSON.parse(html.slice(5,-6).replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
 const nodes=[...new Set(rows.map(r=>r.activity))],edges=rows.filter(r=>r.prerequisite).map(r=>[r.prerequisite,r.activity]);
 assert.deepEqual(actual,analyzeDependencies(nodes,edges));
});
test('dashboard query copies match their inspectable source files',()=>{
 for(const file of fs.readdirSync('analysis/queries').filter(f=>f.endsWith('.rq'))){assert(notebook.includes(fs.readFileSync('analysis/queries/'+file,'utf8').trim()),file+' differs from the notebook');}
});
