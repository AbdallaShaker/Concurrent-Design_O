---
template:
  id: https://cdf.example/method/system-analysis/dashboard
  name: "CDF system dashboard"
  rank: 0
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# System view: subsystems and parts

This page brings the satellite's hardware and the CDF team together. For every subsystem and part you can see who designs it, how it is wired to the rest of the spacecraft, how much it weighs, and where the team still has open points. Everything updates as soon as someone saves a change in the editors.

> **Comparing two elements.** Select any two rows in the breakdown or the component table (Ctrl+click), right-click and choose **Component pair analysis**. You get their relationship, the interfaces between them, the disciplines involved and whether those disciplines are already exchanging data.
>
> **Looking at one element.** Click a component to open its overview, or a discipline to see what that team designs and works on.

## Product breakdown

```tree
---
columns: { this: { label: "Component" }, responsibleDiscipline: { label: "Responsible discipline" } }
containment: [ base:contains ]
stylesheet:
  - selector: header
    style: { background-color: "#37474f", color: "#ffffff" }
  - selector: cell[col === "responsibleDiscipline" && value === "unassigned"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "responsibleDiscipline" && value !== "unassigned"]
    target: value
    style: { color: "#1a237e", background-color: "#e8eaf6", padding: 2px 8px, border-radius: 8px }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

CONSTRUCT {
  ?parent base:contains ?node .
  ?node cdf:responsibleDiscipline ?discipline .
}
WHERE {
  ?node a component:Component .
  OPTIONAL { ?node cdf:responsibleDiscipline ?d }
  BIND(COALESCE(?d, "unassigned") AS ?discipline)
  OPTIONAL { ?parent (base:contains|^component:belongsToSubsystem) ?node }
}
```

## Component table

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#3949ab", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(57, 73, 171, 0.08)" }
  - selector: cell[col === "Kind" && value === "System"]
    target: value
    style: { color: "#4a148c", background-color: "#e1bee7", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "Kind" && value === "Subsystem"]
    target: value
    style: { color: "#0d47a1", background-color: "#bbdefb", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "Kind" && value === "Physical part"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "Discipline" && value === ""]
    style: { background-color: "#ffcdd2" }
  - selector: cell[col === "Ports" && value === "0" && row.get("Kind") === "Physical part"]
    style: { background-color: "#fff3e0" }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Component ?Kind ?Subsystem ?Discipline (COUNT(DISTINCT ?port) AS ?Ports) WHERE {
  ?Component a component:Component .
  OPTIONAL { ?Subsystem (base:contains|^component:belongsToSubsystem) ?Component }
  OPTIONAL { ?Component cdf:responsibleDiscipline ?Discipline }
  OPTIONAL { ?Component component:hasPort ?port }
  BIND(IF(EXISTS { ?Component a component:PhysicalPart }, "Physical part",
       IF(EXISTS { ?Component a component:Subsystem }, "Subsystem", "System")) AS ?Kind)
}
GROUP BY ?Component ?Kind ?Subsystem ?Discipline
ORDER BY ?Kind ?Subsystem ?Component
```

## Internal connections

Each box is a subsystem with its parts inside; small squares are ports, and every arrow is labelled with what flows along it.

```diagram
---
stylesheet:
  - selector: node
    style:
      stroke: steelblue
      height: 100
      padding: 40
      layout:
        type: dagre
        ranksep: 150
        nodesep: 40
      label:
        refY: 10
        fill: vblack
  - selector: node.subsystem
    style:
      fill: lightblue
  - selector: node.part
    style:
      fill: lightyellow
  - selector: edge
    style:
      stroke: steelblue
      router:
        name: manhattan
        args:
          padding: 10
      label:
        font-size: 10
        fill: vblack
        text-anchor: middle
      label-body:
        fill: none
  - selector: port
    style:
      fill: var(--oml-static-background, #ffffff)
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX oml: <http://opencaesar.io/oml#>
PREFIX : <http://opencaesar.io/diagram#>

CONSTRUCT {
  ?subsystem a :Node ; :class "subsystem" .
  ?part a :Node ; :class "part" ; :parent ?subsystem .
  ?port a :Port ; :class "port" ; :parent ?part .
  ?connection a :Edge ; :source ?src ; :target ?tgt ; :text ?itemLabel .
}
WHERE {
  {
    ?subsystem a component:Subsystem ; (base:contains|^component:belongsToSubsystem) ?part .
    OPTIONAL { ?part component:hasPort ?port }
  } UNION {
    ?connection a component:Connection ; oml:hasSource ?src ; oml:hasTarget ?tgt .
    OPTIONAL { ?connection component:transfers ?item }
    BIND(REPLACE(STR(?item), "^.*[#/]", "") AS ?itemLabel)
  }
}
```

## Who designs what

How many parts of each subsystem each discipline is responsible for. Green cells show ownership; a row that stays red all the way across is a subsystem nobody has picked up yet.

```matrix
---
rowColumnLabel: "Subsystem \\ Discipline"
stylesheet:
  - selector: header
    style: { background-color: "#00695c", color: "#ffffff" }
  - selector: cell[value === "0"]
    style: { background-color: "#ffcdd2", color: "#b71c1c" }
  - selector: cell[value !== "0" && value !== ""]
    style: { background-color: "#c8e6c9", color: "#1b5e20", font-weight: 600 }
  - selector: row[cells.every(c => c === "0")]
    style: { color: "#b71c1c", font-weight: 600 }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?row ?column (COUNT(DISTINCT ?part) AS ?value) WHERE {
  ?row a component:Subsystem .
  ?column a entity:Discipline .
  OPTIONAL {
    ?row (base:contains|^component:belongsToSubsystem) ?part .
    ?part cdf:responsibleDiscipline ?column .
  }
}
GROUP BY ?row ?column
ORDER BY ?row ?column
```

## Mass budget

Totals are summed from the part masses entered on the **Mass budget** page. "Weighed" tells you how many of those parts already have a mass, which shows how complete each total is: a total built from half of the parts is only half the story.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#2e7d32", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(46, 125, 50, 0.08)" }
  - selector: cell[col === "Completeness" && value === "100%"]
    target: value
    style: { color: "#1b5e20", background-color: "#c8e6c9", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Completeness" && value === "0%"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "Completeness" && value !== "0%" && value !== "100%"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX oml: <http://opencaesar.io/oml#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT ?Element ?Parts ?Weighed ?TotalMass ?Completeness WHERE {
  {
    SELECT ?Element (COUNT(DISTINCT ?part) AS ?Parts) (COUNT(DISTINCT ?weighed) AS ?Weighed)
           (SUM(COALESCE(?kg, 0)) AS ?sum)
    WHERE {
      ?Element a component:Component .
      FILTER NOT EXISTS { ?Element a component:PhysicalPart }
      ?Element (base:contains|^component:belongsToSubsystem)+ ?part .
      ?part a component:PhysicalPart .
      OPTIONAL {
        ?part component:mass ?q . ?q oml:value ?v .
        OPTIONAL { ?q oml:unit/oml:multiplier ?m }
        BIND(?part AS ?weighed)
        BIND(xsd:decimal(?v) * COALESCE(xsd:decimal(?m), 1) AS ?kg)
      }
    }
    GROUP BY ?Element
  }
  BIND(IF(?Weighed > 0, CONCAT(STR(?sum), " kg"), "not entered yet") AS ?TotalMass)
  BIND(CONCAT(STR(xsd:integer(ROUND(100 * ?Weighed / ?Parts))), "%") AS ?Completeness)
}
ORDER BY DESC(?Parts) ?Element
```

```chart
---
type: doughnut
data:
  labels: Status
  datasets:
    - label: Physical parts
      data: Parts
      backgroundColor: ["#66bb6a", "#ef5350"]
canvasHeight: "260px"
chartOptions:
  plugins: { legend: { position: "right" }, title: { display: true, text: "Parts with a mass value" } }
---
PREFIX component: <https://www.modelware.io/sierra/component#>

SELECT ?Status (COUNT(DISTINCT ?part) AS ?Parts) WHERE {
  VALUES ?Status { "Mass entered" "Mass missing" }
  OPTIONAL {
    ?part a component:PhysicalPart .
    FILTER(IF(EXISTS { ?part component:mass ?q }, "Mass entered", "Mass missing") = ?Status)
  }
}
GROUP BY ?Status
ORDER BY ?Status
```

## Open points

Things the team still needs to settle. None of them stops the study, but each one is a question worth bringing to the next session.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#e65100", color: "#ffffff" }
  - selector: cell[col === "Gap" && value === "No responsible discipline"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Gap" && (value === "Port not connected" || value === "Part has no ports" || value === "Connection transfers nothing" || value === "Part not placed in any subsystem")]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "Gap" && value === "No mass entered yet"]
    target: value
    style: { color: "#455a64", background-color: "#eceff1", padding: 2px 8px, border-radius: 8px }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX oml: <http://opencaesar.io/oml#>

SELECT ?Element ?Gap WHERE {
  {
    ?Element a component:Component .
    FILTER NOT EXISTS { ?Element cdf:responsibleDiscipline ?d }
    BIND("No responsible discipline" AS ?Gap)
  } UNION {
    ?Element a component:PhysicalPart .
    FILTER NOT EXISTS { ?s (base:contains|^component:belongsToSubsystem) ?Element }
    BIND("Part not placed in any subsystem" AS ?Gap)
  } UNION {
    ?Element a component:PhysicalPart .
    FILTER NOT EXISTS { ?Element component:hasPort ?p }
    BIND("Part has no ports" AS ?Gap)
  } UNION {
    ?Element a component:Port .
    FILTER NOT EXISTS { ?c a component:Connection . { ?c oml:hasSource ?Element } UNION { ?c oml:hasTarget ?Element } }
    BIND("Port not connected" AS ?Gap)
  } UNION {
    ?Element a component:Connection .
    FILTER NOT EXISTS { ?Element component:transfers ?i }
    BIND("Connection transfers nothing" AS ?Gap)
  } UNION {
    ?Element a component:PhysicalPart .
    FILTER NOT EXISTS { ?Element component:mass ?m }
    BIND("No mass entered yet" AS ?Gap)
  }
}
ORDER BY ?Gap ?Element
```

## Interfaces between disciplines

When a part designed by one discipline is wired to a part designed by another, the two teams need to talk. This table checks whether that conversation is on record as a data exchange between their activities.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#00796b", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(0, 121, 107, 0.08)" }
  - selector: cell[col === "Status" && value === "Coordinated"]
    target: value
    style: { color: "#1b5e20", background-color: "#c8e6c9", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Status" && value === "No recorded exchange"]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
---
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX oml: <http://opencaesar.io/oml#>

SELECT ?Connection ?FromPart ?FromDiscipline ?ToPart ?ToDiscipline ?Status WHERE {
  ?Connection a component:Connection ; oml:hasSource ?p ; oml:hasTarget ?q .
  ?FromPart component:hasPort ?p . ?ToPart component:hasPort ?q .
  ?FromPart cdf:responsibleDiscipline ?FromDiscipline .
  ?ToPart cdf:responsibleDiscipline ?ToDiscipline .
  FILTER(?FromDiscipline != ?ToDiscipline)
  BIND(IF(EXISTS {
    ?e a cdf:Exchange ; cdf:sourceActivity ?f ; cdf:targetActivity ?t .
    ?f cdf:inDiscipline ?df . ?t cdf:inDiscipline ?dt .
    FILTER((?df = ?FromDiscipline && ?dt = ?ToDiscipline) || (?df = ?ToDiscipline && ?dt = ?FromDiscipline))
  }, "Coordinated", "No recorded exchange") AS ?Status)
}
ORDER BY ?Status ?Connection
```
