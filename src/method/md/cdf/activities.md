---
template:
  id: https://cdf.example/method/activities
  name: "Discipline activities"
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Discipline activities

One row per piece of discipline work. Name the expert who leads it and the discipline it belongs to, then list what it needs and what it delivers. Use "prerequisite" only when the activity really cannot be finished without the other result. Two activities waiting on each other is normal: it means they iterate.

```table-editor
---
stylesheet:
  - selector: header
    style: { background-color: "#6a1b9a", color: "#ffffff" }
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

cdf:DesignActivityShape a sh:NodeShape; sh:targetClass cdf:DesignActivity;
 sh:property [ sh:path base:description; sh:name "Activity description"; sh:datatype xsd:string; sh:minCount 1; sh:maxCount 1; sh:message "Activity description must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:performedBy; sh:name "Accountable expert"; sh:class entity:DomainExpert; sh:minCount 1;  sh:message "BR2: Every design activity needs an accountable domain expert."; ];
 sh:property [ sh:path cdf:inDiscipline; sh:name "Discipline"; sh:class entity:Discipline; sh:minCount 1;  sh:message "Discipline must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:needsInput; sh:name "Required data"; sh:class process:DataProduct; sh:minCount 0;  sh:message "Required data must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:producesData; sh:name "Produced data"; sh:class process:DataProduct; sh:minCount 0;  sh:message "Produced data must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:prerequisite; sh:name "Prerequisite activities"; sh:class cdf:DesignActivity; sh:minCount 0;  sh:message "Prerequisite activities must be recorded with the correct type."; ] .
```
