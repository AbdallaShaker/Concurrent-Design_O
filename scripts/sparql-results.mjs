export function selectRows(json, expectedColumns) {
  const vars=json?.head?.vars, bindings=json?.results?.bindings;
  if(!Array.isArray(vars)||vars.some(c=>!expectedColumns.includes(c)))throw new Error('Invalid SPARQL result schema');
  if(!Array.isArray(bindings))throw new Error('Missing SPARQL bindings');
  if(bindings.length&&!vars.length)throw new Error('Invalid SPARQL result schema: nonempty rows without variables');
  // OML 0.26.7 derives head.vars from bound rows, so a valid empty result has [].
  // HTTP failures and a missing model context must be rejected by the caller.
  return bindings.map(row=>Object.fromEntries(Object.entries(row).map(([k,term])=>{
    if(!vars.includes(k)||!term||typeof term.value!=='string')throw new Error('Invalid RDF binding for '+k);
    return [k,term.value];
  })));
}
