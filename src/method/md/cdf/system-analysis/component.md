---
template:
  id: https://cdf.example/method/system-analysis/component
  name: "Component overview"
  rank: 1
  expose:
    - kind: navigation
      match:
        anyTypeOf:
          - https://www.modelware.io/sierra/component#Component
  params:
    - id: member
      type: iri
      defaultValue: ${context.member}
      required: true
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# [[${member}]]

What this element is, who designs it, what is inside it and how it connects to the rest of the satellite.

## Description and ownership

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#37474f", color: "#ffffff" }
  - selector: cell[col === "ResponsibleDiscipline" && value === ""]
    style: { background-color: "#ffcdd2" }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Description ?Kind ?Parent ?ResponsibleDiscipline WHERE {
  VALUES ?c { <${member}> }
  OPTIONAL { ?c base:description ?Description }
  OPTIONAL { ?Parent (base:contains|^component:belongsToSubsystem) ?c }
  OPTIONAL { ?c cdf:responsibleDiscipline ?ResponsibleDiscipline }
  BIND(IF(EXISTS { ?c a component:PhysicalPart }, "Physical part",
       IF(EXISTS { ?c a component:Subsystem }, "Subsystem", "Component")) AS ?Kind)
}
```

## Breakdown

```tree
---
columns: { this: { label: "Element" }, responsibleDiscipline: { label: "Responsible discipline" } }
containment: [ base:contains ]
stylesheet:
  - selector: header
    style: { background-color: "#37474f", color: "#ffffff" }
  - selector: cell[col === "responsibleDiscipline" && value === "unassigned"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

CONSTRUCT {
  ?p base:contains ?c .
  ?c cdf:responsibleDiscipline ?d .
}
WHERE {
  <${member}> (base:contains|^component:belongsToSubsystem)* ?p .
  ?p (base:contains|^component:belongsToSubsystem) ?c .
  OPTIONAL { ?c cdf:responsibleDiscipline ?rd }
  BIND(COALESCE(?rd, "unassigned") AS ?d)
}
```

## Ports and connections

Every port on this element or on its parts, and what it is wired to. An empty "Peer" cell is a port that is not connected yet.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#00796b", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(0, 121, 107, 0.08)" }
  - selector: cell[col === "Peer" && value === ""]
    style: { background-color: "#ffcdd2" }
  - selector: cell[col === "Direction" && value === "In"]
    target: value
    style: { color: "#0d47a1", background-color: "#bbdefb", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Direction" && value === "Out"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX oml: <http://opencaesar.io/oml#>

SELECT ?Owner ?Port ?Direction ?Peer ?Item WHERE {
  <${member}> (base:contains|^component:belongsToSubsystem)* ?Owner .
  ?Owner component:hasPort ?Port .
  OPTIONAL { ?Port component:direction ?Direction }
  OPTIONAL {
    { ?c oml:hasSource ?Port ; oml:hasTarget ?Peer . }
    UNION
    { ?c oml:hasTarget ?Port ; oml:hasSource ?Peer . }
    ?c a component:Connection .
    OPTIONAL { ?c component:transfers ?Item }
  }
}
ORDER BY ?Owner ?Port
```
