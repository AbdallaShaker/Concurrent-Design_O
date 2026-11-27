---
template:
  id: https://cdf.example/method/analysis
  name: CDF coordination dashboard
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Mission analysis dashboard

This page answers the questions a CDF team leader asks before and after each session: who owns each requirement, who is waiting on whom, what a change would ripple into, and which decisions still need a reason behind them. Red marks something to follow up; green means it is in place. A clean page tells you the team's records are consistent. Whether the design itself works is still for the engineers to judge.

## Q1. Who owns each requirement?
Every requirement should have a discipline that answers for it and at least one activity working on it. A red cell means that link has not been recorded yet.
```table
---
stylesheet:
  - selector: header
    style: { background-color: "#1565c0", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(21, 101, 192, 0.08)" }
  - selector: cell[(col === "Discipline" || col === "Activity" || col === "Stakeholder") && value === ""]
    style: { background-color: "#ffcdd2" }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?Requirement ?Stakeholder ?Discipline ?Activity WHERE {
 ?Requirement a cdf:MissionRequirement .
 OPTIONAL {?Requirement stakeholder:isStatedBy ?Stakeholder}
 OPTIONAL {?Requirement cdf:allocatedTo ?Discipline}
 OPTIONAL {?Requirement cdf:addressedBy ?Activity}
} ORDER BY ?Requirement ?Discipline ?Activity
```

### Requirements still missing something
```table
---
stylesheet:
  - selector: header
    style: { background-color: "#c62828", color: "#ffffff" }
  - selector: cell[col === "Gap"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?Requirement ?Gap WHERE {
 ?Requirement a cdf:MissionRequirement .
 VALUES (?property ?Gap) {
 (cdf:allocatedTo "No responsible discipline") (cdf:addressedBy "No addressing activity")
 (stakeholder:isStatedBy "No stakeholder") (req:satisfies "No concern trace")
 }
 FILTER NOT EXISTS {?Requirement ?property ?value}
} ORDER BY ?Requirement ?Gap
```

### Which disciplines work on which requirement
Green shows the number of activities a discipline runs for a requirement. Red zeros are normal for disciplines that have nothing to add, so read them as "worth a second look" rather than as mistakes.
```matrix
---
rowColumnLabel: "Requirement \ Discipline"
stylesheet:
  - selector: header
    style: { background-color: "#00695c", color: "#ffffff" }
  - selector: cell[value === "0"]
    style: { background-color: "#ffcdd2", color: "#b71c1c" }
  - selector: cell[value !== "0" && value !== ""]
    style: { background-color: "#c8e6c9", color: "#1b5e20", font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?row ?column (COUNT(DISTINCT ?a) AS ?value) WHERE {
 ?row a cdf:MissionRequirement . ?column a entity:Discipline .
 OPTIONAL {?row cdf:addressedBy ?a . ?a cdf:inDiscipline ?column}
} GROUP BY ?row ?column ORDER BY ?row ?column
```

## Q2. Who is waiting for input, and who is accountable?
When nobody in the model produces an input, it may come from outside the team (the customer, for example), an activity may be missing, or someone simply has not recorded it yet. Ask the owner of the activity which one it is.
```table
---
stylesheet:
  - selector: header
    style: { background-color: "#6a1b9a", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(106, 27, 154, 0.08)" }
  - selector: cell[col === "Gap" && value === "No accountable expert"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Gap" && value === "Required data has no modeled producer"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?Activity ?Input ?Expert ?Gap WHERE { {
{ ?Activity a cdf:DesignActivity; cdf:needsInput ?Input . FILTER NOT EXISTS {?producer cdf:producesData ?Input} BIND("Required data has no modeled producer" AS ?Gap) }
 UNION { ?Activity a cdf:DesignActivity . FILTER NOT EXISTS {?Activity cdf:performedBy ?e} BIND("No accountable expert" AS ?Gap) }
} OPTIONAL {?Activity cdf:performedBy ?Expert}
} ORDER BY ?Activity ?Input
```

## Q3. What is affected if the orbit profile changes?
The activities that use the orbit profile directly, and everything that depends on them. Use it to decide who must be told about a change; the new numbers still have to come from each discipline.
```table
---
stylesheet:
  - selector: header
    style: { background-color: "#ef6c00", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(239, 108, 0, 0.08)" }
  - selector: cell[col === "AffectedActivity"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT DISTINCT ?ChangedData ?DirectConsumer ?AffectedActivity ?Discipline WHERE {
 VALUES ?ChangedData {<https://cdf.example/mission-analysis/context#OrbitProfile>}
 ?DirectConsumer cdf:needsInput ?ChangedData .
 ?DirectConsumer cdf:prerequisiteFor* ?AffectedActivity .
 OPTIONAL {?AffectedActivity cdf:inDiscipline ?Discipline}
} ORDER BY ?AffectedActivity ?DirectConsumer
```

## Q4. Order of work and iteration loops
Each arrow goes from the activity that must deliver first to the one that needs it, and each activity has its own colour so you can follow its branches. The thick dashed red arrows mark the power and thermal loop: those two teams have to iterate together. Plain data exchanges are not drawn here, because receiving data does not always mean waiting for it.
```graph
---
layout:
  mode: dag
  fit: true
  padding: 30
  dag: { rankDir: LR, nodeSep: 40, rankSep: 120 }
stylesheet:
  - selector: node[value.endsWith("#SystemsAnalysis")]
    group: SystemsAnalysis
    style: { fill: "#5c6bc0", stroke: "#5c6bc0" }
  - selector: edge[source.value.endsWith("#SystemsAnalysis")]
    style: { stroke: "#5c6bc0", stroke-width: 2 }
  - selector: node[value.endsWith("#OrbitAnalysis")]
    group: OrbitAnalysis
    style: { fill: "#1e88e5", stroke: "#1e88e5" }
  - selector: edge[source.value.endsWith("#OrbitAnalysis")]
    style: { stroke: "#1e88e5", stroke-width: 2 }
  - selector: node[value.endsWith("#EnvironmentAnalysis")]
    group: EnvironmentAnalysis
    style: { fill: "#8e24aa", stroke: "#8e24aa" }
  - selector: edge[source.value.endsWith("#EnvironmentAnalysis")]
    style: { stroke: "#8e24aa", stroke-width: 2 }
  - selector: node[value.endsWith("#PowerAnalysis")]
    group: PowerAnalysis
    style: { fill: "#fb8c00", stroke: "#fb8c00" }
  - selector: edge[source.value.endsWith("#PowerAnalysis")]
    style: { stroke: "#fb8c00", stroke-width: 2 }
  - selector: node[value.endsWith("#CommunicationsAnalysis")]
    group: CommunicationsAnalysis
    style: { fill: "#00acc1", stroke: "#00acc1" }
  - selector: edge[source.value.endsWith("#CommunicationsAnalysis")]
    style: { stroke: "#00acc1", stroke-width: 2 }
  - selector: node[value.endsWith("#PayloadAnalysis")]
    group: PayloadAnalysis
    style: { fill: "#43a047", stroke: "#43a047" }
  - selector: edge[source.value.endsWith("#PayloadAnalysis")]
    style: { stroke: "#43a047", stroke-width: 2 }
  - selector: node[value.endsWith("#GroundStationAnalysis")]
    group: GroundStationAnalysis
    style: { fill: "#6d4c41", stroke: "#6d4c41" }
  - selector: edge[source.value.endsWith("#GroundStationAnalysis")]
    style: { stroke: "#6d4c41", stroke-width: 2 }
  - selector: node[value.endsWith("#StructuresAnalysis")]
    group: StructuresAnalysis
    style: { fill: "#757575", stroke: "#757575" }
  - selector: edge[source.value.endsWith("#StructuresAnalysis")]
    style: { stroke: "#757575", stroke-width: 2 }
  - selector: node[value.endsWith("#ThermalAnalysis")]
    group: ThermalAnalysis
    style: { fill: "#e53935", stroke: "#e53935" }
  - selector: edge[source.value.endsWith("#ThermalAnalysis")]
    style: { stroke: "#e53935", stroke-width: 2 }
  - selector: node[value.endsWith("#ThermalReviewActivity")]
    group: ThermalReviewActivity
    style: { fill: "#d81b60", stroke: "#d81b60" }
  - selector: edge[source.value.endsWith("#ThermalReviewActivity")]
    style: { stroke: "#d81b60", stroke-width: 2 }
  - selector: edge[(source.value.endsWith("#PowerAnalysis") && target.value.endsWith("#ThermalAnalysis")) || (source.value.endsWith("#ThermalAnalysis") && target.value.endsWith("#PowerAnalysis"))]
    style: { stroke: "#b71c1c", stroke-width: 4, stroke-dasharray: "6 4" }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
PREFIX view: <https://cdf.example/views#>
CONSTRUCT {?producer view:prerequisiteFor ?consumer} WHERE {?consumer cdf:prerequisite ?producer}
```

## Q5. Decisions that still need work
An empty table means every decision has an owner, a session, a reason and a reviewed set of assumptions. "NoneRequired" is a valid answer; "Unreviewed" is not.
```table
---
stylesheet:
  - selector: header
    style: { background-color: "#4e342e", color: "#ffffff" }
  - selector: cell[col === "Gap"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?Decision ?Gap WHERE {
{ ?Decision a cdf:DesignDecision . VALUES (?property ?Gap) {(cdf:accountableTo "No accountable expert") (cdf:decidedIn "No originating session") (cdf:affects "No affected element")} FILTER NOT EXISTS {?Decision ?property ?value} }
 UNION { ?Decision a cdf:DesignDecision . FILTER NOT EXISTS {?Decision cdf:rationale ?r FILTER(REGEX(STR(?r), "\\S"))} BIND("No rationale" AS ?Gap) }
 UNION { ?Decision a cdf:DesignDecision . FILTER NOT EXISTS {?Decision cdf:assumptionDisposition ?d FILTER(?d IN ("Recorded","NoneRequired"))} BIND("Assumptions not reviewed" AS ?Gap) }
 UNION { ?Decision a cdf:DesignDecision; cdf:assumptionDisposition "Recorded" . FILTER NOT EXISTS {?Decision cdf:basedOn ?a} BIND("Recorded assumptions not linked" AS ?Gap) }
 UNION { ?Decision a cdf:DesignDecision; cdf:assumptionDisposition "NoneRequired"; cdf:basedOn ?a . BIND("NoneRequired conflicts with linked assumptions" AS ?Gap) }
} ORDER BY ?Decision ?Gap
```

## Data exchanges with loose ends
```table
---
stylesheet:
  - selector: header
    style: { background-color: "#00838f", color: "#ffffff" }
  - selector: cell[col === "Gap"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?Exchange ?Gap WHERE {
{ ?Exchange a cdf:Exchange . VALUES (?property ?Gap) {(cdf:sourceActivity "No source") (cdf:targetActivity "No recipient") (cdf:sharedData "No exchanged data")} FILTER NOT EXISTS {?Exchange ?property ?value} }
 UNION { ?Exchange a cdf:Exchange; cdf:sourceActivity ?s; cdf:sharedData ?d . FILTER NOT EXISTS {?s cdf:producesData ?d} BIND("Source does not declare producing data" AS ?Gap) }
 UNION { ?Exchange a cdf:Exchange; cdf:targetActivity ?t; cdf:sharedData ?d . FILTER NOT EXISTS {?t cdf:needsInput ?d} BIND("Recipient does not declare needing data" AS ?Gap) }
} ORDER BY ?Exchange ?Gap
```

## Activities with loose ends
```table
---
stylesheet:
  - selector: header
    style: { background-color: "#2e7d32", color: "#ffffff" }
  - selector: cell[col === "Gap" && value === "No accountable expert"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Gap" && value !== "No accountable expert"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?Activity ?Gap WHERE {
{ ?Activity a cdf:DesignActivity . VALUES (?property ?Gap) {(cdf:performedBy "No accountable expert") (cdf:inDiscipline "No discipline")} FILTER NOT EXISTS {?Activity ?property ?value} }
 UNION { ?Activity a cdf:DesignActivity; cdf:needsInput ?i . FILTER NOT EXISTS {?s cdf:producesData ?i} BIND("Input has no modeled producer" AS ?Gap) }
} ORDER BY ?Activity ?Gap
```

## Suggested order of work
Calculated from the arrows in Q4. Activities that depend on each other are grouped together, since they have to iterate. The groups are then put into stages: everything in a stage can run in parallel once the earlier stages have delivered. Stages show the order of work, not how long each one takes.
```javascript
﻿// Edges are [prerequisite, dependent]. Exchanges alone are not prerequisite edges.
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
function impact(nodes,edges,start){const g=graph(nodes,edges);if(!g.has(start))throw new Error('Unknown impact source');return [...reachable(g,start)].filter(n=>n!==start).sort();}
function analyzeDependencies(nodes, edges) {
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

const result = await query(`PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX process: <https://www.modelware.io/sierra/process#>
PREFIX stakeholder: <https://www.modelware.io/sierra/stakeholder#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?activity ?prerequisite WHERE {
 ?activity a cdf:DesignActivity . OPTIONAL {?activity cdf:prerequisite ?prerequisite}
} ORDER BY ?activity ?prerequisite`);
const nodes = [...new Set(result.rows.map(r => String(r.activity)))];
const edges = result.rows.filter(r => r.prerequisite).map(r => [String(r.prerequisite), String(r.activity)]);
const analysis = analyzeDependencies(nodes, edges);
const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
document.write('<pre>'+escape(JSON.stringify(analysis, null, 2))+'</pre>');
```
