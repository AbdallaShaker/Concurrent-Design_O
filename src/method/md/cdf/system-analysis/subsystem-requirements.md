---
template:
  id: https://cdf.example/method/system-analysis/subsystem-requirements
  name: "Subsystem requirements"
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Subsystem requirements

Requirements written by each discipline team for its own subsystem. "Parent as written" keeps the identifiers exactly as the source document gives them, so you can see when a parent is missing or points at the wrong row. The Traceability page lists every such case.

```table-editor
---
stylesheet:
  - selector: header
    style: { background-color: "#00695c", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(0, 105, 92, 0.06)" }
---
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix base: <https://www.modelware.io/sierra/base#> .
@prefix cdf: <https://www.modelware.io/sierra/cdf#> .
@prefix entity: <https://www.modelware.io/sierra/entity#> .
@prefix component: <https://www.modelware.io/sierra/component#> .
@prefix stakeholder: <https://www.modelware.io/sierra/stakeholder#> .
@prefix req: <https://www.modelware.io/sierra/requirements#> .

cdf:SubsystemRequirementShape a sh:NodeShape; sh:targetClass cdf:SubsystemRequirement;
 sh:property [ sh:path cdf:sourceId; sh:name "ID"; sh:datatype xsd:string; sh:maxCount 1; sh:order 0; ];
 sh:property [ sh:path base:expression; sh:pattern "\\S"; sh:name "Requirement statement"; sh:datatype xsd:string; sh:minCount 1; sh:maxCount 1; sh:order 1; sh:message "BR4: Every requirement needs a statement."; ];
 sh:property [ sh:path cdf:sourceTrace; sh:name "Parent as written"; sh:datatype xsd:string; sh:maxCount 1; sh:order 2; ];
 sh:property [ sh:path req:derivedFrom; sh:name "Parent requirement"; sh:class stakeholder:Requirement; sh:minCount 0; sh:order 3; ];
 sh:property [ sh:path cdf:allocatedTo; sh:name "Responsible discipline"; sh:class entity:Discipline; sh:minCount 1; sh:order 4; sh:message "BR1: Allocate each requirement to at least one responsible discipline."; ];
 sh:property [ sh:path cdf:constrains; sh:name "Applies to"; sh:class component:Component; sh:minCount 0; sh:order 5; ];
 sh:property [ sh:path cdf:budgetKind; sh:name "Budget"; sh:in ("Mass" "Power" "Reliability"); sh:maxCount 1; sh:order 6; ];
 sh:property [ sh:path cdf:limitSense; sh:name "Sense"; sh:in ("AtMost" "AtLeast"); sh:maxCount 1; sh:order 7; ];
 sh:property [ sh:path cdf:limitValue; sh:name "Limit"; sh:datatype xsd:decimal; sh:maxCount 1; sh:order 8; ];
 sh:property [ sh:path cdf:justification; sh:name "Justification"; sh:datatype xsd:string; sh:maxCount 1; sh:order 9; ];
 sh:sparql [
  sh:message "BR5: A budget requirement needs a budget kind, a sense, a limit value and the component it applies to.";
  sh:select """
   PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
   SELECT $this WHERE {
    { $this cdf:budgetKind ?k } UNION { $this cdf:limitValue ?v } UNION { $this cdf:limitSense ?s }
    FILTER (NOT EXISTS { $this cdf:budgetKind ?k1 } || NOT EXISTS { $this cdf:limitValue ?v1 }
         || NOT EXISTS { $this cdf:limitSense ?s1 } || NOT EXISTS { $this cdf:constrains ?c1 })
   }""";
 ];
 sh:sparql [
  sh:message "BR6: A subsystem requirement is derived from a system or subsystem requirement, never from a mission requirement.";
  sh:select """
   PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
   PREFIX req: <https://www.modelware.io/sierra/requirements#>
   SELECT $this WHERE { $this req:derivedFrom ?p . ?p a cdf:MissionRequirement }""";
 ] .
```
