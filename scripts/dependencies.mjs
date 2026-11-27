// Edges are [prerequisite, dependent]. Exchanges alone are not prerequisite edges.
function graph(nodes, edges) {
  const adjacency=new Map([...new Set(nodes)].sort().map(n=>[n,new Set()]));
  for(const [a,b] of edges){if(!adjacency.has(a)||!adjacency.has(b))throw new Error('Unknown dependency endpoint');adjacency.get(a).add(b);}
  return adjacency;
}
function reachable(adjacency, start) {
  const found=new Set(), pending=[start];
  while(pending.length){const n=pending.pop();if(found.has(n))continue;found.add(n);for(const next of adjacency.get(n))pending.push(next);}
  return found;
}
export function impact(nodes,edges,start){const g=graph(nodes,edges);if(!g.has(start))throw new Error('Unknown impact source');return [...reachable(g,start)].filter(n=>n!==start).sort();}
export function analyzeDependencies(nodes, edges) {
  const g=graph(nodes,edges), all=[...g.keys()];
  const reach=new Map(all.map(n=>[n,reachable(g,n)]));
  const used=new Set(), groups=[];
  for(const n of all){if(used.has(n))continue;const group=all.filter(m=>reach.get(n).has(m)&&reach.get(m).has(n));group.forEach(m=>used.add(m));groups.push(group);}
  const owner=new Map(groups.flatMap((g,i)=>g.map(n=>[n,i]))), incoming=groups.map(()=>new Set());
  for(const [a,targets] of g)for(const b of targets)if(owner.get(a)!==owner.get(b))incoming[owner.get(b)].add(owner.get(a));
  const remaining=new Set(groups.map((_,i)=>i)), stages=[];
  while(remaining.size){const next=[...remaining].filter(i=>[...incoming[i]].every(p=>!remaining.has(p)));if(!next.length)throw new Error('Condensation graph unexpectedly cyclic');stages.push(next.map(i=>groups[i]));next.forEach(i=>remaining.delete(i));}
  return {groups,cycles:groups.filter(group=>group.length>1||g.get(group[0]).has(group[0])),stages};
}
