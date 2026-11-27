# CDF mission-analysis findings

## Evidence and boundary

The approved questions are in SCOPE.md. All results below come from the illustrative CDF description bundle https://cdf.example/mission-analysis/bundle. Queries are executable SPARQL in analysis/queries. Actual results are saved in evidence/results. The original agricultural satellite hardware descriptions are outside this analysis context.

The source model contains 3 mission requirements, 9 discipline activities, 6 exchanges and 3 decisions. It is an illustrative teaching scenario, not measured facility data. Rerun analysis after editing; this document describes the seed baseline before the separate editor exercise.

## Diagnosis table

| Question | Query / evidence | Finding | Diagnosis and next action |
|---|---|---|---|
| Q1: Which requirements lack responsibility or supporting work? | q1-allocation.rq: 3 rows; gap-requirements.rq: 0 rows | All three requirements have a stakeholder, discipline, addressing activity and concern trace. | Answered for these records. This does not prove requirements are sufficient, feasible or verified. A missing allocation is a process gap because the vocabulary and pattern already require it. |
| Q2: Which activities lack input suppliers? | q2-input-gaps.rq: 4 rows | Systems, Orbit and Payload consume MissionNeeds without an internal producer. Structures consumes MassEnvelope without a producer. | MissionNeeds: outside the modeled internal process; customer input is described in prose. MassEnvelope: process gap in the illustrative scenario; Structures/Systems leads must identify and record the supplying activity. If the source is actually external, document that boundary instead. The query cannot determine this by itself. |
| Q3: What is affected by OrbitProfile change? | q3-impact.rq: 3 rows | Environment and Power are direct consumers; Thermal is a downstream prerequisite-dependent activity. | Answered for recorded paths. Outside-model limitation: no quantified orbital, thermal or power effects are calculated. A missing actual dependency would be a process gap if the existing pattern should capture it. |
| Q4: Which dependencies require iteration? | q4-dependencies.rq and computed-dependencies.json | PowerAnalysis and ThermalAnalysis form one strongly connected feedback group. The graph has 8 groups and 4 ordering stages. | Answered for explicit prerequisites. Coordinate the Power/Thermal iteration. Their group has no external prerequisite in this seed graph: this is not permission to ignore required inputs or a claim they can begin immediately. |
| Q5: Which decisions lack accountability, rationale or assumptions? | q5-decisions.rq: 0 rows | Three decisions have owners, sessions, rationale, affected elements and linked recorded assumptions. | Answered for recorded completeness. An empty gap table is not proof the decisions or assumptions are correct. Unreviewed or Recorded-without-links would appear as a process gap. |
| Exchange pattern cross-check | gap-exchanges.rq: 1 row | ThermalToPower delivers ThermalCase, but PowerAnalysis does not declare it as required input. | Process gap: the vocabulary and editor support needsInput. Confirm the intent with Power/Thermal leads and add the assertion or correct the exchange. This mismatch is intentionally retained in the illustrative dataset as a diagnosed gap. |

## Four diagnosis categories

| Category | Meaning | Appropriate action |
|---|---|---|
| Vocabulary | A needed concept/relation cannot be expressed | Module 2 vocabulary extension |
| Pattern | The language supports the information but the method does not require/organize it | Module 4 pattern revision |
| Process | The method supports/requires the record but people have not supplied or reconciled it | Resolve ownership, populate/correct the model, review with the team |
| Outside the model | Judgment, external evidence or calculations exceed the model boundary | Explain the limitation in prose; do not invent facts |

Not every category must occur in the current findings. For example, answering a different question about which parameter version was approved would require a vocabulary extension for versions/baselines and a pattern revision to require them. It is not an unanswered part of the current Q3, which explicitly concerns recorded dependency paths.

## Gap query coverage

- Requirement allocation: gap-requirements.rq.
- Discipline activity: gap-activities.rq (four missing-producer rows in this seed).
- Data exchange: gap-exchanges.rq (one inconsistent recipient declaration).
- Session decision: gap-decisions.rq, identical to Q5 by design.

Missing producer does not mean an activity has no input requirement: it means a declared input has no producing activity in this model. Inputs not declared at all cannot be discovered from nothing; discipline review is still required. Explicit coverage zeros likewise need interpretation.

## Dashboard and reuse

src/model/md/cdf/dashboard.md composes the reusable analysis template. It includes table, matrix and graph views. The matrix has 27 cells (3 requirements by 9 disciplines): three ones and 24 zeros. Zeros indicate absent addressing activity links, not automatic defects. src/model/md/cdf/review.md invokes the same template again. Query results drive the views; no chart values are manually copied into the dashboard.

## Computation that requires a script

scripts/dependencies.mjs computes mutual reachability, groups strongly connected activities and topologically layers the condensation graph. The notebook embeds the same implementation and consumes live Q4 query rows before writing its result. SPARQL extracts relationships; JavaScript performs graph decomposition and ordering. This is more than a simple count or percentage. For the small teaching graph the reachability algorithm is intentionally simple; it is not designed as a large scheduling engine.

Tests cover chains, cycles, isolated nodes, duplicate edges, empty graphs, invalid endpoints and self-loops. The actual notebook script is also executed in a JavaScript harness with saved query rows and a captured document.write output; it matches the tested computation. This is execution evidence, not a visual UI inspection. Stages are graph constraints, not durations, resource feasibility or a full project schedule. Activities need their declared inputs even if they have no incoming prerequisite edge.

## Validation limits

Lint, SHACL checks, OWL consistency, query execution and graph unit tests have observed results in evidence. Temporary source-mutation checks demonstrate BR1 and BR2 diagnostics and restore clean validation. The installed OML 0.26.7 server derives result column names from returned rows, so valid zero-row results have an empty schema. The runner checks HTTP errors and the expected CDF context, validates result structure, and writes evidence only after all queries succeed. Mixed-record in-memory tests verify that each gap query detects an incomplete record even when another record is complete. A local QA compilation checks compose/view payloads; it is not a Module 6 rendering deliverable. Visual/editor-use evidence remains separate and pending until actually exercised.

## System analysis findings (subsystems and parts)

| Question | Evidence | Finding | Diagnosis |
| --- | --- | --- | --- |
| Which interfaces cross discipline boundaries, and are they coordinated? | System dashboard "Cross-discipline interfaces" table; pair analysis verdict | Battery_to_Camera (Power to Payload), Processor_to_OBC (Payload to Systems), OBC_to_Transceiver (Systems to Communications): none has a recorded exchange | Pattern: add exchanges between the owning disciplines' activities |
| Which components have no owner? | System-pattern gaps | AOCSSubsystem, StarTracker, ReactionWheel | Process: the CDF roster has no AOCS discipline |
| Which ports are unconnected? | System-pattern gaps | StarTracker.Attitude_Out | Pattern: the attitude consumer is not modeled |
| Can the mass be rolled up? | "No mass recorded" gaps for all 9 parts | No | Outside the model until a verified mass budget exists |

Template reuse: `component-pair` is a call template (selection of exactly two components), `component` and `discipline` are navigation templates, and `dashboard` is a compose template reused by `cdf/system.md` and `cdf/dashboard.md`.
