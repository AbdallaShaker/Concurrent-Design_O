---
template:
  id: https://cdf.example/method/system-analysis/masses
  name: "Mass budget"
  rank: 0
  expose:
    - kind: compose
  params:
    - id: ontology
      type: iri
      defaultValue: ${context.ontology}
      required: true
---
# Mass budget

Enter the mass of each physical part in the **Mass** column (for example `12.5` with unit kg). Subsystem and system totals are calculated for you from the parts below them, so leave those rows empty: a total typed by hand would hide changes made further down the tree.

```tree-editor
---
columns: { this: { label: "Component" } }
stylesheet:
  - selector: header
    style: { background-color: "#37474f", color: "#ffffff" }
  - selector: cell[col === "Total Mass" && value !== ""]
    target: value
    style: { font-weight: 600, color: "#1b5e20", background-color: "#c8e6c9", padding: 2px 8px, border-radius: 8px }
  - selector: cell[col === "Mass" && value !== ""]
    target: value
    style: { color: "#0d47a1", background-color: "#bbdefb", padding: 2px 8px, border-radius: 8px }
---
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix dash: <http://datashapes.org/dash#> .
@prefix base: <https://www.modelware.io/sierra/base#> .
@prefix component: <https://www.modelware.io/sierra/component#> .
@prefix oml: <http://opencaesar.io/oml#> .

component:ComponentShape
    a sh:NodeShape ;
    sh:targetClass component:Component ;
    dash:readOnly true ;
    sh:rule [
        sh:order 0 ;
        a sh:SPARQLRule ;
        sh:construct """
            PREFIX base: <https://www.modelware.io/sierra/base#>
            PREFIX component: <https://www.modelware.io/sierra/component#>
            CONSTRUCT { $this base:hasDescendant ?child }
            WHERE { $this a component:Component . $this base:contains* ?child . }
        """ ;
    ] ;
    sh:rule [
        sh:order 1 ;
        a sh:SPARQLRule ;
        sh:construct """
            PREFIX base: <https://www.modelware.io/sierra/base#>
            PREFIX component: <https://www.modelware.io/sierra/component#>
            PREFIX oml: <http://opencaesar.io/oml#>
            PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
            CONSTRUCT { $this component:totalMass ?formatted }
            WHERE {
                {
                    SELECT $this (SUM(xsd:decimal(?v) * COALESCE(xsd:decimal(?m), 1)) AS ?total) (COUNT(?q) AS ?n)
                    WHERE {
                        $this a component:Component .
                        OPTIONAL {
                            $this base:hasDescendant ?child .
                            ?child component:mass ?q .
                            ?q oml:value ?v .
                            OPTIONAL { ?q oml:unit/oml:multiplier ?m }
                        }
                    }
                    GROUP BY $this
                }
                FILTER(?n > 0)
                BIND(CONCAT(STR(?total), " kg") AS ?formatted)
            }
        """ ;
    ] ;
    sh:sparql [
        sh:message "Only physical parts carry a mass. Subsystem and system masses are the sum of their parts." ;
        sh:select """
            PREFIX base: <https://www.modelware.io/sierra/base#>
            PREFIX component: <https://www.modelware.io/sierra/component#>
            SELECT $this WHERE { $this base:contains ?child . $this component:mass ?m . }
        """ ;
    ] ;
    sh:property [
        sh:path base:isContainedBy ;
        sh:name "Container" ;
        sh:class component:Component ;
        dash:composite true ;
    ] ;
    sh:property [
        sh:path component:totalMass ;
        sh:name "Total Mass" ;
        sh:maxCount 1 ;
        sh:order 2 ;
    ] ;
    .

component:PhysicalPartShape
    a sh:NodeShape ;
    sh:targetClass component:PhysicalPart ;
    sh:property [
        sh:path component:mass ;
        sh:name "Mass" ;
        sh:maxCount 1 ;
        sh:order 1 ;
    ] ;
    .
```
