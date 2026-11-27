---
ontology: https://cdf.example/mission-analysis/bundle
---
# Space Concurrent Design Facility

Welcome to the CDF workspace. It supports mission analysis the way a concurrent design team works: every discipline records its part of the study in one shared model, and the dashboards show at a glance who owns what, who is waiting for whom and what is still open.

The workspace opens with a reference study of an agricultural Earth observation satellite. Use it to find your way around, then replace its records with your own mission.

## Where to start
1. **[Requirements](cdf/requirements.md)**: what the customer needs and who answers for it.
2. **[Activities](cdf/activities.md)**: the work of each discipline and what it depends on.
3. **[Exchanges](cdf/exchanges.md)**: data handed over between disciplines.
4. **[Decisions](cdf/decisions.md)**: what was decided in each session, and why.
5. **[Satellite components](cdf/components.md)**: subsystems, parts and the team that designs each one.
6. **[Mass budget](cdf/masses.md)**: part masses, with automatic subsystem and system totals.

## Dashboards
- **[Mission analysis dashboard](cdf/dashboard.md)**: everything on one page.
- **[System view](cdf/system.md)**: hardware, interfaces and mass only.
- **[Session review](cdf/review.md)**: the checklist to go through at the end of a session.

## Good to know
- Each discipline keeps its own simulation tools. This workspace records the results the team agrees on and how they connect, not the calculations behind them.
- A prerequisite means "I cannot finish without your result", which is stronger than "you send me data". The power and thermal teams depend on each other, so they show up as an iteration loop.
- No masses or performance numbers are filled in for you. Gaps stay visible until someone enters a real value.
