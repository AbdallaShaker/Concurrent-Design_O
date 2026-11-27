---
template:
  id: https://cdf.example/method/requirements
  name: "Mission requirements and allocation"
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Mission requirements and allocation

One row per requirement: who asked for it, which concern it serves, which discipline answers for it and which activity works on it. Other disciplines can still contribute through their own activities.

```table-editor
---
stylesheet:
  - selector: header
    style: { background-color: "#1565c0", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(0, 0, 0, 0.04)" }
---
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix base: <https://www.modelware.io/sierra/base#> .
@prefix cdf: <https://www.modelware.io/sierra/cdf#> .
@prefix entity: <https://www.modelware.io/sierra/entity#> .
@prefix process: <https://www.modelware.io/sierra/process#> .
@prefix stakeholder: <https://www.modelware.io/sierra/stakeholder#> .
@prefix req: <https://www.modelware.io/sierra/requirements#> .
@prefix session: <https://www.modelware.io/sierra/session#> .

cdf:MissionRequirementShape a sh:NodeShape; sh:targetClass cdf:MissionRequirement;
 sh:property [ sh:path base:expression; sh:pattern "\\S"; sh:name "Requirement statement"; sh:datatype xsd:string; sh:minCount 1; sh:maxCount 1; sh:message "Requirement statement must be recorded with the correct type."; ];
 sh:property [ sh:path stakeholder:isStatedBy; sh:name "Stakeholder"; sh:class stakeholder:Stakeholder; sh:minCount 1;  sh:message "Stakeholder must be recorded with the correct type."; ];
 sh:property [ sh:path req:satisfies; sh:name "Concern"; sh:class stakeholder:Concern; sh:minCount 1;  sh:message "Concern must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:allocatedTo; sh:name "Responsible discipline"; sh:class entity:Discipline; sh:minCount 1;  sh:message "BR1: Allocate each mission requirement to at least one responsible discipline."; ];
 sh:property [ sh:path cdf:addressedBy; sh:name "Addressing activity"; sh:class cdf:DesignActivity; sh:minCount 1;  sh:message "Addressing activity must be recorded with the correct type."; ] .
```
