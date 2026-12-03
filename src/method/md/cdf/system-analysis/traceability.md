---
template:
  id: https://cdf.example/method/system-analysis/traceability
  name: "CDF requirement traceability"
  rank: 0
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Requirement traceability

Every requirement should trace up to the mission need it serves and down to the requirements that make it concrete. This page shows the requirement tree, how the work is spread over the disciplines, and every place where the chain is broken. The checks run on the requirements as the source document wrote them: fix a trace in the requirement editors and the row disappears.

## Summary by level

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#1565c0", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(21, 101, 192, 0.06)" }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>

SELECT ?Level (COUNT(DISTINCT ?r) AS ?Requirements) (COUNT(DISTINCT ?traced) AS ?WithParent)
       (COUNT(DISTINCT ?brokenDown) AS ?BrokenDown) (COUNT(DISTINCT ?budget) AS ?WithBudgetValue)
       (COUNT(DISTINCT ?open) AS ?OpenTBDorTBR) WHERE {
  VALUES (?type ?Level) { (cdf:MissionRequirement "1. Mission") (cdf:SystemRequirement "2. System") (cdf:SubsystemRequirement "3. Subsystem") }
  ?r a ?type .
  OPTIONAL { ?r req:derivedFrom ?p . BIND(?r AS ?traced) }
  OPTIONAL { ?child req:derivedFrom ?r . BIND(?r AS ?brokenDown) }
  OPTIONAL { ?r cdf:limitValue ?lv . BIND(?r AS ?budget) }
  OPTIONAL { ?r base:expression ?e . FILTER(REGEX(?e, "TBD|TBR|TDB")) BIND(?r AS ?open) }
}
GROUP BY ?Level
ORDER BY ?Level
```

Mission requirements have no parent by definition. A subsystem requirement is usually the end of the chain, so few of them are broken down further.

## Requirement tree

Mission requirements at the top, then the system requirements derived from them, then the subsystem requirements. A subsystem requirement that shows up at the top level has no parent in the model.

```tree
---
columns: { this: { label: "Requirement" }, allocatedTo: { label: "Responsible discipline" } }
containment: [ req:hasDerivedRequirement ]
stylesheet:
  - selector: header
    style: { background-color: "#37474f", color: "#ffffff" }
  - selector: cell[col === "allocatedTo"]
    target: value
    style: { color: "#1a237e", background-color: "#e8eaf6", padding: 2px 8px, border-radius: 8px }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>

CONSTRUCT {
  ?parent req:hasDerivedRequirement ?r .
  ?r cdf:allocatedTo ?discipline .
}
WHERE {
  VALUES ?type { cdf:MissionRequirement cdf:SystemRequirement cdf:SubsystemRequirement }
  ?r a ?type .
  OPTIONAL { ?r cdf:allocatedTo ?discipline }
  OPTIONAL { ?r req:derivedFrom ?parent }
}
```

## Who answers for what

Requirements per discipline and level. A discipline with system requirements but no subsystem requirements has not broken its share down yet.

```matrix
---
rowColumnLabel: "Discipline \\ Level"
stylesheet:
  - selector: header
    style: { background-color: "#00695c", color: "#ffffff" }
  - selector: cell[value === "0"]
    style: { background-color: "#ffcdd2", color: "#b71c1c" }
  - selector: cell[value !== "0" && value !== ""]
    style: { background-color: "#c8e6c9", color: "#1b5e20", font-weight: 600 }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX entity: <https://www.modelware.io/sierra/entity#>

SELECT ?row ?column (COUNT(DISTINCT ?r) AS ?value) WHERE {
  ?row a entity:Discipline .
  VALUES ?column { cdf:MissionRequirement cdf:SystemRequirement cdf:SubsystemRequirement }
  OPTIONAL { ?r a ?column ; cdf:allocatedTo ?row . }
}
GROUP BY ?row ?column
ORDER BY ?row ?column
```

## Broken or open traces

Found by the model itself, with no one having to read the requirements line by line.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#e65100", color: "#ffffff" }
  - selector: cell[col === "Problem" && (value === "Identifier used more than once" || value === "Parent written in the source does not exist")]
    target: value
    style: { color: "#b71c1c", background-color: "#ffcdd2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Problem" && (value === "No parent given" || value === "Mission requirement not broken down")]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "Problem" && value === "Value still open (TBD or TBR)"]
    target: value
    style: { color: "#455a64", background-color: "#eceff1", padding: 2px 8px, border-radius: 8px }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX req: <https://www.modelware.io/sierra/requirements#>

SELECT ?Requirement ?Problem ?Detail WHERE {
  {
    ?Requirement cdf:sourceId ?Detail . ?other cdf:sourceId ?Detail . FILTER(?Requirement != ?other)
    BIND("Identifier used more than once" AS ?Problem)
  } UNION {
    VALUES ?t { cdf:SystemRequirement cdf:SubsystemRequirement } ?Requirement a ?t .
    FILTER NOT EXISTS { ?Requirement req:derivedFrom ?p }
    FILTER NOT EXISTS { ?Requirement cdf:sourceTrace ?st }
    BIND("No parent given" AS ?Problem) BIND("" AS ?Detail)
  } UNION {
    VALUES ?t { cdf:SystemRequirement cdf:SubsystemRequirement } ?Requirement a ?t .
    FILTER NOT EXISTS { ?Requirement req:derivedFrom ?p }
    ?Requirement cdf:sourceTrace ?Detail .
    BIND("Parent written in the source does not exist" AS ?Problem)
  } UNION {
    ?Requirement a cdf:MissionRequirement .
    FILTER NOT EXISTS { ?child req:derivedFrom ?Requirement }
    BIND("Mission requirement not broken down" AS ?Problem) BIND("" AS ?Detail)
  } UNION {
    ?Requirement base:expression ?Detail .
    FILTER(REGEX(?Detail, "TBD|TBR|TDB"))
    BIND("Value still open (TBD or TBR)" AS ?Problem)
  }
}
ORDER BY ?Problem ?Requirement
```

## Review findings

Problems that need judgement rather than a query: a trace that points at the wrong row, two values swapped, text copied from another mission. Each one has a proposed correction for the team to accept or reject. Edit them on the Review findings page.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#6a1b9a", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(106, 27, 154, 0.06)" }
  - selector: cell[col === "Status" && value === "Open"]
    target: value
    style: { color: "#e65100", background-color: "#ffe0b2", padding: 2px 8px, border-radius: 8px, font-weight: 600 }
  - selector: cell[col === "Status" && value === "Resolved"]
    target: value
    style: { color: "#1b5e20", background-color: "#c8e6c9", padding: 2px 8px, border-radius: 8px }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Finding ?Status (GROUP_CONCAT(DISTINCT ?on; separator=", ") AS ?AppliesTo) ?Problem ?ProposedCorrection WHERE {
  ?Finding a cdf:ReviewFinding ; base:description ?Problem .
  OPTIONAL { ?Finding cdf:findingStatus ?s }
  OPTIONAL { ?Finding cdf:proposedResolution ?ProposedCorrection }
  OPTIONAL {
    ?Finding cdf:findingOn ?x .
    OPTIONAL { ?x cdf:sourceId ?sid }
    BIND(COALESCE(?sid, REPLACE(STR(?x), "^.*[#/]", "")) AS ?on)
  }
  BIND(COALESCE(?s, "Open") AS ?Status)
}
GROUP BY ?Finding ?Status ?Problem ?ProposedCorrection
ORDER BY ?Finding
```

```chart
---
type: doughnut
data:
  labels: Status
  datasets:
    - label: Findings
      data: Findings
      backgroundColor: ["#ffa726", "#66bb6a"]
canvasHeight: "240px"
chartOptions:
  plugins: { legend: { position: "right" }, title: { display: true, text: "Review findings by status" } }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Status (COUNT(DISTINCT ?f) AS ?Findings) WHERE {
  VALUES ?Status { "Open" "Resolved" }
  OPTIONAL { ?f a cdf:ReviewFinding ; cdf:findingStatus ?Status }
}
GROUP BY ?Status
ORDER BY ?Status
```
