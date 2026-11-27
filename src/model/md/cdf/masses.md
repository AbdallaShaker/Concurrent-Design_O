---
ontology: https://cdf.example/system-analysis/masses
---
# Mass budget

Each discipline enters the mass of the parts it is responsible for. Totals for every subsystem and for the whole satellite update as soon as a value is saved, and the system dashboard shows how much of the budget has been filled in.

```compose
template: https://cdf.example/method/system-analysis/masses
```

## Good practice
- Use the best estimate you have today and refine it later; an estimate is more useful to the team than an empty cell.
- Enter masses only on physical parts. If a subsystem needs a value that is not covered by its parts yet, add a part for it (for example "Harness allowance").
- Note where a value came from in the part description (datasheet, similar mission, engineering judgement).
