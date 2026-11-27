import test from 'node:test';import assert from 'node:assert/strict';
import {selectRows} from '../scripts/sparql-results.mjs';
test('missing schema or bindings are rejected',()=>{assert.throws(()=>selectRows({results:{bindings:[]}},['Gap']),/schema/);assert.throws(()=>selectRows({head:{vars:[]}},['Gap']),/bindings/);});
test('unexpected result columns are rejected',()=>assert.throws(()=>selectRows({head:{vars:['Other']},results:{bindings:[]}},['Gap']),/schema/));
test('OML legitimate zero-row schema is supported',()=>{assert.deepEqual(selectRows({head:{vars:[]},results:{bindings:[]}},['Gap']),[]);assert.deepEqual(selectRows({head:{vars:['Gap']},results:{bindings:[]}},['Gap']),[]);});
test('RDF values and unbound optional columns are mapped without inventing values',()=>assert.deepEqual(selectRows({head:{vars:['Activity']},results:{bindings:[{Activity:{type:'uri',value:'urn:activity'}}]}},['Activity','Owner']),[{Activity:'urn:activity'}]));
test('nonempty rows require declared variables',()=>assert.throws(()=>selectRows({head:{vars:[]},results:{bindings:[{Gap:{value:'missing'}}]}},['Gap']),/schema/));
