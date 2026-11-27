---
template:
  id: https://cdf.example/method/system-analysis/component-pair
  name: "Component pair analysis"
  rank: 0
  expose:
    - kind: call
      selection:
        min: 2
        max: 2
        match:
          anyTypeOf:
            - https://www.modelware.io/sierra/component#Component
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
    - id: source
      type: iri
      defaultValue: ${context.selection[0]}
      required: true
    - id: target
      type: iri
      defaultValue: ${context.selection[1]}
      required: true
---
# Component pair analysis

Comparing **[[${source}]]** (first) with **[[${target}]]** (second). These can be any two elements: the satellite, a subsystem or a single part. A subsystem speaks for all the parts inside it, so you can compare, say, the whole payload with the on-board computer.

## 1. Structural relationship

How the two sit in the product tree and whether the same team designs them. An empty table means they live in different branches and have different owners.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#5e35b1", color: "#ffffff" }
  - selector: cell[col === "Relationship"]
    target: value
    style: { color: "#4a148c", background-color: "#e1bee7", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Relationship ?Via WHERE {
  VALUES (?a ?b) { (<${source}> <${target}>) }
  {
    ?a (base:contains|^component:belongsToSubsystem) ?b .
    BIND("First directly contains second" AS ?Relationship)
  } UNION {
    ?b (base:contains|^component:belongsToSubsystem) ?a .
    BIND("Second directly contains first" AS ?Relationship)
  } UNION {
    ?a (base:contains|^component:belongsToSubsystem) ?Via .
    ?Via (base:contains|^component:belongsToSubsystem)+ ?b .
    BIND("First indirectly contains second" AS ?Relationship)
  } UNION {
    ?b (base:contains|^component:belongsToSubsystem) ?Via .
    ?Via (base:contains|^component:belongsToSubsystem)+ ?a .
    BIND("Second indirectly contains first" AS ?Relationship)
  } UNION {
    ?Via (base:contains|^component:belongsToSubsystem) ?a .
    ?Via (base:contains|^component:belongsToSubsystem) ?b .
    FILTER(?a != ?b)
    BIND("Siblings under the same parent" AS ?Relationship)
  } UNION {
    ?a cdf:responsibleDiscipline ?Via .
    ?b cdf:responsibleDiscipline ?Via .
    BIND("Same responsible discipline" AS ?Relationship)
  }
}
ORDER BY ?Relationship
```

## 2. Interfaces between them

Every wire or link that runs from one side to the other, and what travels along it. Connections that stay inside one side are left out.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#00796b", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(0, 121, 107, 0.08)" }
  - selector: cell[col === "Direction"]
    target: value
    style: { color: "#004d40", background-color: "#b2dfdb", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX oml: <http://opencaesar.io/oml#>

SELECT ?Direction ?Connection ?FromPort ?ToPort ?Item WHERE {
  VALUES (?a ?b) { (<${source}> <${target}>) }
  ?Connection a component:Connection ;
      oml:hasSource ?FromPort ;
      oml:hasTarget ?ToPort .
  ?x component:hasPort ?FromPort .
  ?y component:hasPort ?ToPort .
  BIND(EXISTS { ?a (base:contains|^component:belongsToSubsystem)* ?x } AS ?ax)
  BIND(EXISTS { ?b (base:contains|^component:belongsToSubsystem)* ?x } AS ?bx)
  BIND(EXISTS { ?a (base:contains|^component:belongsToSubsystem)* ?y } AS ?ay)
  BIND(EXISTS { ?b (base:contains|^component:belongsToSubsystem)* ?y } AS ?by)
  FILTER((?ax && !?bx && ?by && !?ay) || (?bx && !?ax && ?ay && !?by))
  BIND(IF(?ax, "First to second", "Second to first") AS ?Direction)
  OPTIONAL { ?Connection component:transfers ?Item }
}
ORDER BY ?Direction ?Connection
```

## 3. Interface diagram

The parts on each side and the links between them.

```graph
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX oml: <http://opencaesar.io/oml#>
PREFIX view: <https://cdf.example/views#>

CONSTRUCT {
  ?side view:contains ?x .
  ?x ?link ?y .
}
WHERE {
  VALUES ?side { <${source}> <${target}> }
  ?side (base:contains|^component:belongsToSubsystem)* ?x .
  FILTER(?x != ?side || NOT EXISTS { ?side (base:contains|^component:belongsToSubsystem) ?any })
  OPTIONAL {
    ?x component:hasPort ?p .
    ?c a component:Connection ; oml:hasSource ?p ; oml:hasTarget ?q ;
       component:transfers ?item .
    ?y component:hasPort ?q .
    VALUES ?other { <${source}> <${target}> }
    ?other (base:contains|^component:belongsToSubsystem)* ?y .
    FILTER(?other != ?side)
    BIND(IRI(CONCAT("https://cdf.example/views#", REPLACE(STR(?item), "^.*[#/]", ""))) AS ?link)
  }
}
```

## 4. Discipline coordination

The team behind each element and the activities that team runs in the study.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#3949ab", color: "#ffffff" }
  - selector: cell[col === "Discipline" && value === ""]
    style: { background-color: "#ffcdd2" }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Element ?Discipline ?Activity WHERE {
  VALUES ?Element { <${source}> <${target}> }
  OPTIONAL {
    ?Element cdf:responsibleDiscipline ?Discipline .
    OPTIONAL { ?Activity cdf:inDiscipline ?Discipline }
  }
}
ORDER BY ?Element ?Activity
```

Data the two teams already hand over to each other:

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#2e7d32", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(46, 125, 50, 0.08)" }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Exchange ?From ?To ?Data WHERE {
  VALUES (?a ?b) { (<${source}> <${target}>) }
  ?a cdf:responsibleDiscipline ?da .
  ?b cdf:responsibleDiscipline ?db .
  ?Exchange a cdf:Exchange ;
      cdf:sourceActivity ?From ;
      cdf:targetActivity ?To .
  OPTIONAL { ?Exchange cdf:sharedData ?Data }
  ?From cdf:inDiscipline ?df .
  ?To cdf:inDiscipline ?dt .
  FILTER(?da != ?db && ((?df = ?da && ?dt = ?db) || (?df = ?db && ?dt = ?da)))
}
ORDER BY ?Exchange
```

## 5. Bottom line

If hardware designed by two different teams is connected, those teams should be exchanging data about the interface. Here is how this pair stands:

```javascript
const pair = `VALUES (?a ?b) { (<${source}> <${target}>) }`;
const path = '(<https://www.modelware.io/sierra/base#contains>|^<https://www.modelware.io/sierra/component#belongsToSubsystem>)*';
const P = 'PREFIX component: <https://www.modelware.io/sierra/component#> PREFIX cdf: <https://www.modelware.io/sierra/cdf#> PREFIX oml: <http://opencaesar.io/oml#> ';
const interfaces = await query(P + `SELECT (COUNT(DISTINCT ?c) AS ?n) WHERE { ${pair}
  ?c a component:Connection ; oml:hasSource ?p ; oml:hasTarget ?q . ?x component:hasPort ?p . ?y component:hasPort ?q .
  BIND(EXISTS { ?a ${path} ?x } AS ?ax) BIND(EXISTS { ?b ${path} ?x } AS ?bx) BIND(EXISTS { ?a ${path} ?y } AS ?ay) BIND(EXISTS { ?b ${path} ?y } AS ?by)
  FILTER((?ax && !?bx && ?by && !?ay) || (?bx && !?ax && ?ay && !?by)) }`);
const owners = await query(P + `SELECT ?da ?db WHERE { ${pair} OPTIONAL { ?a cdf:responsibleDiscipline ?da } OPTIONAL { ?b cdf:responsibleDiscipline ?db } }`);
const exchanges = await query(P + `SELECT (COUNT(DISTINCT ?e) AS ?n) WHERE { ${pair} ?a cdf:responsibleDiscipline ?da . ?b cdf:responsibleDiscipline ?db .
  ?e a cdf:Exchange ; cdf:sourceActivity ?f ; cdf:targetActivity ?t . ?f cdf:inDiscipline ?df . ?t cdf:inDiscipline ?dt .
  FILTER(?da != ?db && ((?df = ?da && ?dt = ?db) || (?df = ?db && ?dt = ?da))) }`);
const n = r => Number((r.rows[0] || {}).n || 0);
const name = v => v ? String(v).replace(/^.*[#/]/, '') : null;
const da = name((owners.rows[0] || {}).da), db = name((owners.rows[0] || {}).db);
const ni = n(interfaces), ne = n(exchanges);
let verdict;
const missing = !da ? 'first' : 'second';
if (!da || !db) verdict = `Nobody is responsible for the ${missing} element yet, so it is not clear who should agree on its interfaces. Assign a discipline first.`;
else if (ni === 0) verdict = `These two are not wired to each other (${da} / ${db}), so there is no interface to agree on.`;
else if (da === db) verdict = `${ni} interface(s), all within the ${da} team. They can settle it among themselves.`;
else if (ne > 0) verdict = `${ni} interface(s) between ${da} and ${db}, backed by ${ne} recorded data exchange(s). The teams are talking.`;
else verdict = `${ni} interface(s) between ${da} and ${db}, but no data exchange between the two teams is on record. Put it on the agenda for the next session.`;
const esc = t => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
document.write('<p><strong>' + esc(verdict) + '</strong></p>');
```
