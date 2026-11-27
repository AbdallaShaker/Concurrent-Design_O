---
template:
  id: https://cdf.example/method/system-analysis/components
  name: "Satellite components"
  rank: 0
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Satellite components

Add or move subsystems and parts, and pick the discipline that designs each one. Each element sits under exactly one parent, and physical parts cannot contain anything.

```tree-editor
---
columns: { this: { label: "Component" } }
stylesheet:
  - selector: header
    style: { background-color: "#37474f", color: "#ffffff" }
---
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix dash: <http://datashapes.org/dash#> .
@prefix base: <https://www.modelware.io/sierra/base#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix component: <https://www.modelware.io/sierra/component#> .
@prefix entity: <https://www.modelware.io/sierra/entity#> .
@prefix cdf: <https://www.modelware.io/sierra/cdf#> .

component:ComponentShape
    a sh:NodeShape ;
    sh:targetClass component:Component ;
    sh:sparql [
        sh:message "A component has at most one container (checked across base:contains, base:isContainedBy and component:belongsToSubsystem)." ;
        sh:select """
            PREFIX base: <https://www.modelware.io/sierra/base#>
            PREFIX component: <https://www.modelware.io/sierra/component#>
            SELECT $this WHERE {
                $this (^base:contains|base:isContainedBy|component:belongsToSubsystem) ?p1 .
                $this (^base:contains|base:isContainedBy|component:belongsToSubsystem) ?p2 .
                FILTER(?p1 != ?p2)
            }
        """ ;
    ] ;
    sh:property [
        sh:path base:isContainedBy ;
        sh:name "Container" ;
        sh:class component:Component ;
        sh:maxCount 1 ;
        sh:message "A component has at most one container." ;
        dash:composite true ;
    ] ;
    sh:property [
        sh:path cdf:responsibleDiscipline ;
        sh:name "Responsible discipline" ;
        sh:class entity:Discipline ;
        sh:maxCount 1 ;
        sh:message "Exactly one discipline should own a component; contributors are recorded as activities." ;
    ] ;
    sh:property [
        sh:path base:description ;
        sh:name "Description" ;
        dash:editor dash:TextAreaEditor ;
        sh:maxCount 1 ;
    ] ;
    .

component:PhysicalPartShape
    a sh:NodeShape ;
    sh:targetClass component:PhysicalPart ;
    sh:sparql [
        sh:message "A physical part is a leaf of the breakdown and must not contain other components." ;
        sh:select """
            PREFIX base: <https://www.modelware.io/sierra/base#>
            PREFIX component: <https://www.modelware.io/sierra/component#>
            SELECT $this WHERE { $this base:contains ?child . ?child a component:Component . }
        """ ;
    ] ;
    .
```
