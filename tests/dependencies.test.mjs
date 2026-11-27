import test from 'node:test';
import assert from 'node:assert/strict';
import {analyzeDependencies, impact} from '../scripts/dependencies.mjs';
test('chain is ordered and impact follows consumers',()=>{const r=analyzeDependencies(['A','B','C'],[['A','B'],['B','C']]);assert.deepEqual(r.stages,[[['A']],[['B']],[['C']]]);assert.deepEqual(impact(['A','B','C'],[['A','B'],['B','C']],'A'),['B','C']);});
test('cycle is one coordinated group, downstream stays later',()=>{const r=analyzeDependencies(['A','B','C'],[['A','B'],['B','A'],['B','C']]);assert.deepEqual(r.cycles,[['A','B']]);assert.deepEqual(r.stages,[[['A','B']],[['C']]]);});
test('isolated nodes and duplicates are handled',()=>{const r=analyzeDependencies(['A','B','C'],[['A','B'],['A','B']]);assert.deepEqual(r.stages,[[['A'],['C']],[['B']]]);});
test('empty graph is explicitly empty',()=>assert.deepEqual(analyzeDependencies([],[]),{groups:[],cycles:[],stages:[]}));
test('unknown endpoints and unknown impact source are rejected',()=>{assert.throws(()=>analyzeDependencies(['A'],[['A','B']]),/Unknown/);assert.throws(()=>impact(['A'],[],'B'),/Unknown/);});
test('self-loop is identified and cyclic impact excludes seed',()=>{assert.deepEqual(analyzeDependencies(['A'],[['A','A']]).cycles,[['A']]);assert.deepEqual(impact(['A','B'],[['A','B'],['B','A']],'A'),['B']);});
