---
template:
  id: https://cdf.example/method/decisions
  name: "Session decisions and assumptions"
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Session decisions and assumptions

One row per decision. Say in which session it was taken, who is accountable, what it affects and why. For assumptions, choose "Recorded" and link them, or choose "NoneRequired" once you have checked that there are none. "Unreviewed" keeps the decision on the open list.

```table-editor
---
stylesheet:
  - selector: header
    style: { background-color: "#4e342e", color: "#ffffff" }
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

cdf:DesignDecisionShape a sh:NodeShape; sh:targetClass cdf:DesignDecision;
 sh:property [ sh:path cdf:decidedIn; sh:name "Session"; sh:class session:Session; sh:minCount 1; sh:maxCount 1; sh:message "Session must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:accountableTo; sh:name "Accountable expert"; sh:class entity:DomainExpert; sh:minCount 1; sh:maxCount 1; sh:message "Accountable expert must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:rationale; sh:pattern "\\S"; sh:name "Decision rationale"; sh:datatype xsd:string; sh:minCount 1; sh:maxCount 1; sh:message "BR3: Record why the decision was made."; ];
 sh:property [sh:path cdf:assumptionDisposition; sh:name "Assumption disposition"; sh:in ("Recorded" "NoneRequired" "Unreviewed"); sh:minCount 1; sh:maxCount 1;];
 sh:property [ sh:path cdf:basedOn; sh:name "Supporting assumptions"; sh:class session:Assumption; sh:minCount 0;  sh:message "Supporting assumptions must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:affects; sh:name "Affected elements"; sh:class base:Element; sh:minCount 1;  sh:message "Affected elements must be recorded with the correct type."; ] .
```
