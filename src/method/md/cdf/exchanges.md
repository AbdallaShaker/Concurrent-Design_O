---
template:
  id: https://cdf.example/method/exchanges
  name: "Engineering data exchanges"
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Engineering data exchanges

One row per hand-over: which activity sends, which receives, and what data. Sending data does not make the receiver wait; that is what prerequisites on activities are for. Fill in both ends, otherwise the row is rejected.

```table-editor
---
stylesheet:
  - selector: header
    style: { background-color: "#00838f", color: "#ffffff" }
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

cdf:ExchangeShape a sh:NodeShape; sh:targetClass cdf:Exchange;
 sh:property [ sh:path base:description; sh:name "Exchange purpose"; sh:datatype xsd:string; sh:minCount 1; sh:maxCount 1; sh:message "Exchange purpose must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:sourceActivity; sh:name "Supplying activity"; sh:class cdf:DesignActivity; sh:minCount 1; sh:maxCount 1; sh:message "Supplying activity must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:targetActivity; sh:name "Receiving activity"; sh:class cdf:DesignActivity; sh:minCount 1; sh:maxCount 1; sh:message "Receiving activity must be recorded with the correct type."; ];
 sh:property [ sh:path cdf:sharedData; sh:name "Exchanged data"; sh:class process:DataProduct; sh:minCount 1; sh:maxCount 1; sh:message "Exchanged data must be recorded with the correct type."; ] .
```
