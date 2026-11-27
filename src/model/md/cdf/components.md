---
ontology: https://cdf.example/system-analysis/components
---
# Satellite components

Build the satellite's product tree here: the system, its subsystems and the physical parts inside them. Give each element the discipline that designs it. Ports and connections are kept in a separate file and shown on the system dashboard; masses are entered on the **Mass budget** page.

```compose
template: https://cdf.example/method/system-analysis/components
```

## Tips
- Drag a row onto another to move it to a different container. Every element has exactly one parent.
- Physical parts are the leaves of the tree. If a part turns out to have sub-parts, change it into a subsystem.
- Leave the discipline empty if nobody owns an element yet. The dashboard lists it as an open point rather than hiding it under the wrong team. The attitude and orbit control subsystem is in that situation in the reference study.
