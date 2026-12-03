---
template:
  id: https://cdf.example/method/system-analysis/findings
  name: "Review findings"
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Review findings

A review finding (RID) records something that looks wrong in the requirements or the model, what it applies to and the correction you propose. The source stays as written until the team decides; then set the status to Resolved and change the requirement itself.

```table-editor
---
stylesheet:
  - selector: header
    style: { background-color: "#6a1b9a", color: "#ffffff" }
  - selector: row[index % 2 === 1]
    style: { background-color: "rgba(106, 27, 154, 0.06)" }
---
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix base: <https://www.modelware.io/sierra/base#> .
@prefix cdf: <https://www.modelware.io/sierra/cdf#> .

cdf:ReviewFindingShape a sh:NodeShape; sh:targetClass cdf:ReviewFinding;
 sh:property [ sh:path base:description; sh:pattern "\\S"; sh:name "What is wrong"; sh:datatype xsd:string; sh:minCount 1; sh:maxCount 1; sh:order 0; sh:message "BR7: Describe what the finding is about."; ];
 sh:property [ sh:path cdf:findingOn; sh:name "Applies to"; sh:class base:Element; sh:minCount 1; sh:order 1; sh:message "BR7: Name the requirement or element the finding is about."; ];
 sh:property [ sh:path cdf:proposedResolution; sh:name "Proposed correction"; sh:datatype xsd:string; sh:maxCount 1; sh:order 2; ];
 sh:property [ sh:path cdf:findingStatus; sh:name "Status"; sh:in ("Open" "Resolved"); sh:minCount 1; sh:maxCount 1; sh:order 3; ] .
```
