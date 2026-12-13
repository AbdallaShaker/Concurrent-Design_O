# Project 4 final report — release candidate

**Status:** This is a release candidate, based on the checked-in model and the 13 December 2026 query rerun. It must be rerun at the final `v1.0.0` commit before submission. The tag, CI results, Pages site and approval are not yet evidenced here.

**Project:** Space Concurrent Design Facility mission-analysis methodology.  
**Approved question baseline:** [SCOPE.md](../../SCOPE.md), approved 22 November 2026. These are the revised Project 1 questions; the repository does not claim they are a recovered historical submission.  
**Model boundary:** The CDF coordination records are illustrative. The current mission-analysis bundle also includes the later PILOT1 requirements and system-analysis descriptions. The queries have now been rerun on the expanded bundle.

## Questions and evidence

Each link below is intended to resolve at `v1.0.0` after the tag is published. The queries were rerun against the current OML Code server on 13 December 2026 after the Week 7 PILOT1 additions, and the result snapshot is isolated under project4/week8/evidence/results. These are **pre-release findings**. Rerun or verify them at the tagged merge commit before calling them approved release answers.

| Question and stakeholder | Released query / analysis | Candidate answer or diagnosed gap |
| --- | --- | --- |
| Q1. Which requirements lack a responsible discipline or supporting activity? Mission customer and systems engineer. | [Allocation query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q1-allocation.rq), [requirement gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/gap-requirements.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q1-allocation.json) | The current query returns 13 mission requirements. Each has Customer, a responsible discipline and an addressing activity; the requirement-gap query returns zero rows. This is recorded allocation completeness, not proof that the requirements are sufficient or verified. |
| Q2. Which activities lack required inputs or an identified supplier? Systems engineer and discipline experts. | [Input-gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q2-input-gaps.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q2-input-gaps.json) | The current query returns five activities with no modeled producer for MissionNeeds: Data Handling, Orbit, Payload, Reliability and Systems. MissionNeeds comes from the customer side of the boundary, so its handoff needs either an external-source statement or a modeled supplier. |
| Q3. If a mission parameter changes, which activities and disciplines are affected? Systems engineer and discipline experts. | [Impact query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q3-impact.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q3-impact.json) | The current query shows direct consumers in Attitude Control, Environment, Power and Propulsion, plus Thermal downstream through Power. This is an impact route, not a quantified power or thermal prediction; numerical effects are outside this model. |
| Q4. Which dependencies create feedback loops requiring coordinated iteration? Session facilitator and project manager. | [Dependency query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q4-dependencies.rq), [graph script](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/scripts/dependencies.mjs), [computed result](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/computed-dependencies.json) | The current computation places PowerAnalysis and ThermalAnalysis in one mutual-dependency group and shows 13 groups and four ordering stages. The group requires a planned Power/Thermal iteration; stages do not predict duration or feasibility. |
| Q5. Which decisions lack accountability, rationale or supporting assumptions? Session facilitator. | [Decision-gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q5-decisions.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q5-decisions.json) | The current query returns zero decision-gap rows among three recorded decisions. Their owners, sessions, rationale, affected items and assumption dispositions are present. The query checks record completeness, not whether the decisions are sound. |

An additional [exchange gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/gap-exchanges.rq) returns nine recipient-input mismatches, including ThermalToPower. These are **process** gaps: the responsible leads should reconcile each exchange with the recipient activity. The method already has the vocabulary and editor field. A missing physical simulation result is **outside the model**. The current questions do not establish a vocabulary gap.

## Release identity and verification

- Release tag: **pending**
- Tagged merge commit SHA: **pending**
- Release URL: **pending**
- CI PR and four commit hashes: **pending**
- GitHub Pages URL: **pending verification** (expected path: https://abdallashaker.github.io/Concurrent-Design_O/)
- Local gate rerun on the tagged commit: **pending**
- Week 8 evidence index: [README.md](README.md)

## Reflection

The method makes dependencies and ownership easier to inspect than separate discipline spreadsheets. A requirement can be traced to a discipline and activity, and an OrbitProfile change can be followed through recorded consumers. The difficult part is collecting trustworthy statements from each team. A complete graph can still be wrong when a discipline has not entered an input or a decision rationale. The ThermalToPower mismatch is a useful example: a query identifies an inconsistency, but the team must decide which record expresses the intended engineering exchange.

The most useful capability is **analysis tied to a shared vocabulary**. The vocabulary gives stable meanings to activity, required input, output, exchange, decision and assumption. Queries then answer specific coordination questions, and the graph script exposes the Power/Thermal loop. Reasoning and SHACL rules help keep the descriptions coherent. The generator and packaged method let another satellite project reuse the same definitions and produce its own documents. CI/CD is valuable because it turns those checks into a repeatable release gate rather than a memory of a local test.

I would next require each data exchange to name an accountable supplier and consumer review state. That would reduce ambiguity around external inputs and the ThermalCase discrepancy. I would also distinguish model version, approved parameter value and evidence source, so change impact could be tied to a controlled baseline. These changes should be added to the pattern and editor, then tried with real discipline leads before being treated as mandatory.

For a real mission, the method would need named owners, a governed repository, an agreed review cadence, traceable source documents, access to actual discipline analysis outputs and a way to approve changes. The present scenario supports coordination and teaching. It does not certify mission feasibility, verify requirements or replace technical review. A `v1.0.0` label will identify a reproducible model release only after its gates, review and deployed site are observed.
