---
template:
  id: https://cdf.example/method/system-analysis/budgets
  name: "CDF budgets and allocations"
  rank: 0
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Budgets and allocations

The system requirements split the satellite's mass, power and reliability over the subsystems. This page adds those allocations up, checks them against the system limits and their margin, and lists every subsystem requirement that asks for a different value than the allocation. Nothing here is calculated by hand: change a limit in the requirements and the page follows.

## Totals against the system limits

"Usable" is the limit minus the margin the requirement asks to keep. An allocation that eats into the margin is not wrong in itself, but the team should agree to it on purpose.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#283593", color: "#ffffff" }
  - selector: cell[col === "Status" && value === "Within margin"]
    target: value
    style: { color: "#1b5e20", background-color: "#c8e6c9", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Status" && value === "Margin not kept"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Status" && value === "Over the limit"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT ?Budget ?System ?Requirement ?Limit ?Margin ?Usable ?Allocated ?Share ?Status WHERE {
  {
    SELECT ?cap ?Budget ?sys (SUM(?v) AS ?alloc) WHERE {
      ?cap a cdf:SystemRequirement ; cdf:budgetKind ?Budget ; cdf:constrains ?sys .
      FILTER(?Budget != "Reliability")
      FILTER NOT EXISTS { ?anyParent base:contains ?sys }
      ?a a cdf:SystemRequirement ; cdf:budgetKind ?Budget ; cdf:limitSense "AtMost" ; cdf:limitValue ?v ; cdf:constrains ?sub .
      ?sys base:contains ?sub .
    } GROUP BY ?cap ?Budget ?sys
  }
  ?cap cdf:limitValue ?limit ; cdf:sourceId ?Requirement .
  OPTIONAL { ?cap cdf:margin ?m }
  BIND(COALESCE(?m, 0.0) AS ?mm)
  BIND(IF(?Budget = "Mass", " kg", " W") AS ?unit)
  BIND(?limit * (1 - ?mm) AS ?usable)
  BIND(?sys AS ?System)
  BIND(CONCAT(STR(?limit), ?unit) AS ?Limit)
  BIND(CONCAT(STR(xsd:integer(ROUND(100 * ?mm))), "%") AS ?Margin)
  BIND(CONCAT(STR(?usable), ?unit) AS ?Usable)
  BIND(CONCAT(STR(?alloc), ?unit) AS ?Allocated)
  BIND(CONCAT(STR(xsd:integer(ROUND(100 * ?alloc / ?limit))), "%") AS ?Share)
  BIND(IF(?alloc > ?limit, "Over the limit", IF(?alloc > ?usable, "Margin not kept", "Within margin")) AS ?Status)
}
ORDER BY ?Budget
```

For power, the limit is the average generation the solar array must deliver and the allocations are what each subsystem may consume.

## Reliability roll-up

Subsystems fail independently in this simple model, so the satellite's reliability is the product of the subsystem targets. The product has to reach the system target.

The roll-up is computed while the page is open in the editor. A static export of the site shows each subsystem's reliability target in the allocation table below instead.

```javascript
const result = await query(`PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
SELECT ?target ?targetId ?system ?allocation ?subsystem ?value WHERE {
  ?top a cdf:SystemRequirement ; cdf:budgetKind "Reliability" ; cdf:constrains ?sys ; cdf:limitValue ?target ; cdf:sourceId ?targetId ; cdf:allocatedTo ?owner .
  FILTER NOT EXISTS { ?anyParent base:contains ?sys }
  ?a req:derivedFrom ?top ; cdf:budgetKind "Reliability" ; cdf:allocatedTo ?owner ; cdf:constrains ?sub ; cdf:limitValue ?value ; cdf:sourceId ?allocation .
  BIND(REPLACE(STR(?sys), "^.*[#/]", "") AS ?system)
  BIND(REPLACE(STR(?sub), "^.*[#/]", "") AS ?subsystem)
} ORDER BY ?value`);
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const groups = new Map();
for (const r of result.rows) {
  const key = String(r.targetId);
  if (!groups.has(key)) groups.set(key, { system: r.system, target: Number(r.target), rows: [] });
  groups.get(key).rows.push(r);
}
if (!groups.size) document.write('<p>No reliability target with subsystem allocations yet.</p>');
for (const [id, g] of groups) {
  const product = g.rows.reduce((p, r) => p * Number(r.value), 1);
  const ok = product >= g.target - 1e-9;
  const badge = ok
    ? '<span style="color:#1b5e20;background:#c8e6c9;padding:2px 8px;border-radius:8px;font-weight:600">Target met</span>'
    : '<span style="color:#b71c1c;background:#ffcdd2;padding:2px 8px;border-radius:8px;font-weight:600">Target not met</span>';
  let html = `<p><b>${escape(g.system)}</b>: target ${g.target} (${escape(id)}), product of ${g.rows.length} allocations = <b>${product.toFixed(6)}</b> ${badge}</p>`;
  html += '<table><thead><tr style="background:#283593;color:#fff"><th>Subsystem</th><th>Allocation</th><th>Target</th><th>Share of the unreliability</th></tr></thead><tbody>';
  const totalLoss = g.rows.reduce((s, r) => s - Math.log(Number(r.value)), 0);
  for (const r of g.rows) {
    const share = totalLoss > 0 ? (100 * -Math.log(Number(r.value)) / totalLoss).toFixed(1) + '%' : '';
    html += `<tr><td>${escape(r.subsystem)}</td><td>${escape(r.allocation)}</td><td>${escape(r.value)}</td><td>${share}</td></tr>`;
  }
  document.write(html + '</tbody></table>');
}
```

## Allocation per subsystem

The mass estimate is the sum of the part masses entered on the Mass budget page. Until a discipline enters its masses the estimate stays empty, and the allocation is all the team has.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#2e7d32", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(46, 125, 50, 0.08)" }
  - selector: cell[col === "MassStatus" && value === "Within allocation"]
    target: value
    style: { color: "#1b5e20", background-color: "#c8e6c9", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "MassStatus" && value === "Over allocation"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "MassStatus" && value === "No estimate yet"]
    target: value
    style: { color: "#455a64", background-color: "#eceff1", padding: 2px 8px, border-radius: 8px }
  - selector: cell[value === "none"]
    style: { color: "#9e9e9e" }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>
PREFIX oml: <http://opencaesar.io/oml#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT ?Subsystem ?MassAllocation ?MassEstimate ?MassStatus ?PowerAllocation ?ReliabilityTarget WHERE {
  ?sys base:contains ?Subsystem .
  FILTER NOT EXISTS { ?anyParent base:contains ?sys }
  ?Subsystem a component:Subsystem .
  FILTER EXISTS { ?budget cdf:constrains ?sys ; cdf:budgetKind ?anyKind }
  OPTIONAL { ?m a cdf:SystemRequirement ; cdf:budgetKind "Mass" ; cdf:limitSense "AtMost" ; cdf:constrains ?Subsystem ; cdf:limitValue ?massKg }
  OPTIONAL { ?p a cdf:SystemRequirement ; cdf:budgetKind "Power" ; cdf:limitSense "AtMost" ; cdf:constrains ?Subsystem ; cdf:limitValue ?powerW }
  OPTIONAL {
    ?r cdf:budgetKind "Reliability" ; cdf:constrains ?Subsystem ; cdf:limitValue ?rel ; req:derivedFrom ?top ; cdf:allocatedTo ?owner .
    ?top a cdf:SystemRequirement ; cdf:budgetKind "Reliability" ; cdf:constrains ?sys ; cdf:allocatedTo ?owner .
  }
  OPTIONAL {
    SELECT ?Subsystem (SUM(?kg) AS ?est) WHERE {
      ?Subsystem base:contains+ ?part . ?part component:mass ?q . ?q oml:value ?v .
      OPTIONAL { ?q oml:unit/oml:multiplier ?k }
      BIND(xsd:decimal(?v) * COALESCE(xsd:decimal(?k), 1) AS ?kg)
    } GROUP BY ?Subsystem
  }
  BIND(IF(BOUND(?massKg), CONCAT(STR(?massKg), " kg"), "none") AS ?MassAllocation)
  BIND(IF(BOUND(?est), CONCAT(STR(?est), " kg"), "not entered") AS ?MassEstimate)
  BIND(IF(!BOUND(?est) || !BOUND(?massKg), "No estimate yet", IF(?est > ?massKg, "Over allocation", "Within allocation")) AS ?MassStatus)
  BIND(IF(BOUND(?powerW), CONCAT(STR(?powerW), " W"), "none") AS ?PowerAllocation)
  BIND(COALESCE(STR(?rel), "none") AS ?ReliabilityTarget)
}
ORDER BY DESC(?massKg) ?Subsystem
```

```chart
---
type: bar
data:
  labels: Subsystem
  datasets:
    - label: Mass allocation (kg)
      data: Mass
      backgroundColor: "#66bb6a"
    - label: Power allocation (W)
      data: Power
      backgroundColor: "#ffa726"
canvasHeight: "320px"
chartOptions:
  plugins: { legend: { position: "top" }, title: { display: true, text: "Mass and power allocated to each subsystem" } }
---
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Subsystem ?Mass ?Power WHERE {
  ?sys base:contains ?sub . ?sub a component:Subsystem .
  FILTER NOT EXISTS { ?anyParent base:contains ?sys }
  OPTIONAL { ?m a cdf:SystemRequirement ; cdf:budgetKind "Mass" ; cdf:limitSense "AtMost" ; cdf:constrains ?sub ; cdf:limitValue ?mv }
  OPTIONAL { ?p a cdf:SystemRequirement ; cdf:budgetKind "Power" ; cdf:limitSense "AtMost" ; cdf:constrains ?sub ; cdf:limitValue ?pv }
  FILTER(BOUND(?mv) || BOUND(?pv))
  OPTIONAL { ?sub rdfs:label ?label }
  BIND(COALESCE(?label, REPLACE(STR(?sub), "^.*[#/]", "")) AS ?Subsystem)
  BIND(COALESCE(?mv, 0) AS ?Mass)
  BIND(COALESCE(?pv, 0) AS ?Power)
}
ORDER BY DESC(?Mass)
```

## Requirements that disagree with the allocation

The allocation of a subsystem is set by its system requirement (for reliability, by the reliability apportionment). When a discipline's own requirement asks for a different number, one of the two has to change. "Looser" is a conflict: the subsystem would be allowed more than the system gave it. "Tighter" is allowed, but check that the team meant it and that the margin is recorded somewhere.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#bf360c", color: "#ffffff" }
  - selector: cell[col === "Verdict" && value === "Looser than the allocation"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Verdict" && value === "Tighter than the allocation"]
    target: value
    style: { color: "#e65100", background-color: "#fff3e0", padding: 2px 8px, border-radius: 8px }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>

SELECT ?Requirement ?AppliesTo ?Budget ?Value ?Allocation ?AllocatedBy ?Verdict WHERE {
  ?a cdf:budgetKind ?Budget ; cdf:constrains ?c ; cdf:limitSense ?sense ; cdf:limitValue ?w .
  {
    ?a a cdf:SystemRequirement .
  } UNION {
    ?a req:derivedFrom ?top ; cdf:allocatedTo ?owner .
    ?top a cdf:SystemRequirement ; cdf:budgetKind ?Budget ; cdf:constrains ?sys ; cdf:allocatedTo ?owner .
    FILTER NOT EXISTS { ?anyParent base:contains ?sys }
  }
  ?r cdf:budgetKind ?Budget ; cdf:constrains ?c ; cdf:limitSense ?sense ; cdf:limitValue ?v .
  FILTER(?r != ?a && ?v != ?w)
  FILTER NOT EXISTS { ?r a cdf:SystemRequirement }
  ?r cdf:sourceId ?Requirement . ?a cdf:sourceId ?AllocatedBy .
  BIND(?c AS ?AppliesTo)
  BIND(STR(?v) AS ?Value) BIND(STR(?w) AS ?Allocation)
  BIND(IF((?sense = "AtMost" && ?v > ?w) || (?sense = "AtLeast" && ?v < ?w),
          "Looser than the allocation", "Tighter than the allocation") AS ?Verdict)
}
ORDER BY ?Verdict ?Requirement
```

## Statements that disagree with their value

The number a budget requirement carries should appear in its own statement. A mismatch usually means the text or the table was edited and the other was not.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#bf360c", color: "#ffffff" }
  - selector: cell[col === "Value"]
    style: { color: "#b71c1c", font-weight: 600 }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT ?Requirement ?Value ?Statement WHERE {
  ?r cdf:limitValue ?v ; base:expression ?Statement ; cdf:sourceId ?Requirement .
  BIND(REPLACE(STR(?v), "[.]0+$", "") AS ?Value)
  BIND(CONCAT(STR(xsd:integer(ROUND(?v * 100))), "%") AS ?percent)
  FILTER(!CONTAINS(?Statement, ?Value) && !CONTAINS(?Statement, ?percent))
}
ORDER BY ?Requirement
```
