---
template:
  id: https://cdf.example/method/system-analysis/discipline
  name: "Discipline workload"
  rank: 1
  expose:
    - kind: navigation
      match:
        anyTypeOf:
          - https://www.modelware.io/sierra/entity#Discipline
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

Everything this team is responsible for in one place: the hardware it designs, the analyses it runs and the interfaces it shares with other teams.

## Components designed

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#3949ab", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(57, 73, 171, 0.08)" }
---
PREFIX base: <https://www.modelware.io/sierra/base#>
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Component ?Parent WHERE {
  ?Component cdf:responsibleDiscipline <${member}> .
  OPTIONAL { ?Parent (base:contains|^component:belongsToSubsystem) ?Component }
}
ORDER BY ?Parent ?Component
```

## Activities, experts and requirements

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#6a1b9a", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(106, 27, 154, 0.08)" }
---
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>

SELECT ?Activity ?Expert ?Requirement WHERE {
  ?Activity cdf:inDiscipline <${member}> .
  OPTIONAL { ?Activity cdf:performedBy ?Expert }
  OPTIONAL { ?Requirement cdf:addressedBy ?Activity }
}
ORDER BY ?Activity
```

## Interfaces leaving this discipline's components

Links from this team's hardware to hardware designed by another team, or by nobody yet. Each one needs agreement with the other side.

```table
---
stylesheet:
  - selector: header
    style: { background-color: "#e65100", color: "#ffffff" }
  - selector: cell[col === "OtherDiscipline" && value === ""]
    style: { background-color: "#ffcdd2" }
---
PREFIX component: <https://www.modelware.io/sierra/component#>
PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
PREFIX oml: <http://opencaesar.io/oml#>

SELECT ?Connection ?OwnComponent ?OtherComponent ?OtherDiscipline WHERE {
  ?OwnComponent cdf:responsibleDiscipline <${member}> ; component:hasPort ?p .
  ?OtherComponent component:hasPort ?q .
  ?Connection a component:Connection .
  { ?Connection oml:hasSource ?p ; oml:hasTarget ?q } UNION { ?Connection oml:hasSource ?q ; oml:hasTarget ?p }
  OPTIONAL { ?OtherComponent cdf:responsibleDiscipline ?OtherDiscipline }
  FILTER(!BOUND(?OtherDiscipline) || ?OtherDiscipline != <${member}>)
}
ORDER BY ?Connection
```
