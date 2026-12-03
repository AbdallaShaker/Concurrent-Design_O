---
ontology: https://cdf.example/mission-analysis/bundle
---
# Space Concurrent Design Facility

Welcome to the CDF workspace. It supports mission analysis the way a concurrent design team works: every discipline records its part of the study in one shared model, and the dashboards show at a glance who owns what, who is waiting for whom and what is still open.

The workspace opens with a reference study of an agricultural Earth observation satellite for Egypt (PILOT1). Its requirements, budgets and interfaces come from the PILOT1 requirements document: 13 mission, 70 system and 166 subsystem requirements. Use it to find your way around, then replace its records with your own mission.

## Where to start
1. **[Mission requirements](cdf/requirements.md)**: what the customer needs and who answers for it.
2. **[System requirements](cdf/system-requirements.md)** and **[Subsystem requirements](cdf/subsystem-requirements.md)**: how each need is broken down, with the mass, power and reliability allocations.
3. **[Activities](cdf/activities.md)**: the work of each discipline and what it depends on.
4. **[Exchanges](cdf/exchanges.md)**: data handed over between disciplines.
5. **[Decisions](cdf/decisions.md)**: what was decided in each session, and why.
6. **[Satellite components](cdf/components.md)**: subsystems, parts and the team that designs each one.
7. **[Mass budget](cdf/masses.md)**: part masses, with automatic subsystem and system totals.
8. **[Review findings](cdf/findings.md)**: problems found in the requirements and the proposed corrections.

## Dashboards
- **[Mission analysis dashboard](cdf/dashboard.md)**: everything on one page.
- **[System view](cdf/system.md)**: hardware, interfaces and mass only.
- **[Budgets](cdf/budgets.md)**: mass, power and reliability allocations against the system limits.
- **[Traceability](cdf/traceability.md)**: the requirement tree and every broken or open trace.
- **[Session review](cdf/review.md)**: the checklist to go through at the end of a session.

## Generated documents
Run `oml codegen -c icdReference` for an Interface Control Document per system, and `oml codegen -c requirementsReference` for a requirements specification per discipline. Both are written to `build/docs`.

## Good to know
- Each discipline keeps its own simulation tools. This workspace records the results the team agrees on and how they connect, not the calculations behind them.
- A prerequisite means "I cannot finish without your result", which is stronger than "you send me data". The power and thermal teams depend on each other, so they show up as an iteration loop.
- The allocations (how much mass and power each subsystem may use) come from the requirements, but no part masses are filled in for you. The estimates stay empty until a discipline enters a real value, and the Budgets page then compares them with the allocations.
- The requirements are kept exactly as the source document writes them, mistakes included. Problems are recorded as review findings for the team to decide, not corrected silently.
