import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {pathToFileURL} from 'node:url';import assert from 'node:assert/strict';
const cli=process.argv[2];if(!cli)throw new Error('Pass the installed @oml/cli folder; no installation is performed');
const require=createRequire(path.join(cli,'package.json'));
const {Parser,Store,DataFactory}=require('n3');
const {Validator}=await import(pathToFileURL(require.resolve('shacl-engine')).href);
const {QueryEngine}=await import(pathToFileURL(require.resolve('@comunica/query-sparql-rdfjs-lite')).href);
const engine=new QueryEngine();
const prefix=`@prefix cdf: <https://www.modelware.io/sierra/cdf#> . @prefix base: <https://www.modelware.io/sierra/base#> . @prefix entity: <https://www.modelware.io/sierra/entity#> . @prefix session: <https://www.modelware.io/sierra/session#> . @prefix : <urn:test:> .`;
const shapeText=fs.readFileSync('src/method/md/cdf/decisions.md','utf8').match(/```table-editor\s*([\s\S]*?)```/)[1];
const validator=new Validator(new Store(new Parser().parse(shapeText)),{factory:DataFactory});
function data(rationale,disposition='Recorded',assumption=true){return new Store(new Parser().parse(`${prefix}
:d a cdf:DesignDecision; cdf:decidedIn :s; cdf:accountableTo :e; cdf:rationale ${JSON.stringify(rationale)}; cdf:affects :r; cdf:assumptionDisposition "${disposition}" ${assumption?'; cdf:basedOn :a':''} .
:s a session:Session . :e a entity:DomainExpert . :r a base:Element . :a a session:Assumption .`));}
const checks=[];
for(const [name,text,expected]of [['valid rationale','Review the concept',true],['empty rationale','',false],['whitespace rationale',' \t\n ',false]]){const report=await validator.validate({dataset:data(text)});checks.push({name,conforms:report.conforms,expected});assert.equal(report.conforms,expected,name);}
const query=fs.readFileSync('analysis/queries/q5-decisions.rq','utf8');
for(const [name,d,expectedGap]of [['whitespace query',data(' \t\n '),'No rationale'],['unreviewed assumptions',data('Review','Unreviewed',false),'Assumptions not reviewed'],['missing linked assumption',data('Review','Recorded',false),'Recorded assumptions not linked'],['contradictory disposition',data('Review','NoneRequired',true),'NoneRequired conflicts with linked assumptions']]){const rows=await (await engine.queryBindings(query,{sources:[d]})).toArray();const gaps=rows.map(r=>r.get('Gap')?.value);checks.push({name,gaps,expectedGap});assert(gaps.includes(expectedGap),name);}
fs.writeFileSync('evidence/decision-edge-tests.json',JSON.stringify({method:'In-memory validation of actual shape and query using existing OML libraries; live model untouched',checks,passed:true},null,2)+'\n');console.log('Decision shape/query edge cases passed.');
