---
template:
  id: https://cdf.example/method/system-analysis/system-requirements
  name: "System requirements"
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# System requirements

One row per system requirement. Each one comes from a mission requirement, has one discipline that answers for it, and names the component it applies to. Budget requirements (mass, power, reliability) also carry their limit as a number, so the Budgets page can add them up and compare them with the subsystem requirements.

The limit for the whole system and the share of it given to each subsystem are both system requirements, derived from the mission requirement. The Budgets page and the Interface Control Document add up only those. A subsystem requirement refines a share further, for example the mass of one part. When it names the same subsystem as the share, the Budgets page compares the two values.

```table-editor
---
stylesheet:
  - selector: header
    style: { background-color: "#1565c0", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(21, 101, 192, 0.06)" }
---
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix base: <https://www.modelware.io/sierra/base#> .
@prefix cdf: <https://www.modelware.io/sierra/cdf#> .
@prefix entity: <https://www.modelware.io/sierra/entity#> .
@prefix component: <https://www.modelware.io/sierra/component#> .
@prefix stakeholder: <https://www.modelware.io/sierra/stakeholder#> .
@prefix req: <https://www.modelware.io/sierra/requirements#> .

cdf:SystemRequirementShape a sh:NodeShape; sh:targetClass cdf:SystemRequirement;
 sh:property [ sh:path cdf:sourceId; sh:name "ID"; sh:datatype xsd:string; sh:maxCount 1; sh:order 0; ];
 sh:property [ sh:path base:expression; sh:pattern "\\S"; sh:name "Requirement statement"; sh:datatype xsd:string; sh:minCount 1; sh:maxCount 1; sh:order 1; sh:message "BR4: Every requirement needs a statement."; ];
 sh:property [ sh:path req:derivedFrom; sh:name "Parent requirement"; sh:class stakeholder:Requirement; sh:minCount 0; sh:order 2; ];
 sh:property [ sh:path cdf:allocatedTo; sh:name "Responsible discipline"; sh:class entity:Discipline; sh:minCount 1; sh:order 3; sh:message "BR1: Allocate each requirement to at least one responsible discipline."; ];
 sh:property [ sh:path cdf:constrains; sh:name "Applies to"; sh:class component:Component; sh:minCount 0; sh:order 4; ];
 sh:property [ sh:path cdf:budgetKind; sh:name "Budget"; sh:in ("Mass" "Power" "Reliability"); sh:maxCount 1; sh:order 5; ];
 sh:property [ sh:path cdf:limitSense; sh:name "Sense"; sh:in ("AtMost" "AtLeast"); sh:maxCount 1; sh:order 6; ];
 sh:property [ sh:path cdf:limitValue; sh:name "Limit"; sh:datatype xsd:decimal; sh:maxCount 1; sh:order 7; ];
 sh:property [ sh:path cdf:margin; sh:name "Margin"; sh:datatype xsd:decimal; sh:maxCount 1; sh:order 8; ];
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
  sh:message "BR6: A system requirement is derived from a mission requirement, not from a system or subsystem requirement.";
  sh:select """
   PREFIX cdf: <https://www.modelware.io/sierra/cdf#>
   PREFIX req: <https://www.modelware.io/sierra/requirements#>
   SELECT $this WHERE { $this req:derivedFrom ?p . FILTER NOT EXISTS { ?p a cdf:MissionRequirement } }""";
 ] .
```
