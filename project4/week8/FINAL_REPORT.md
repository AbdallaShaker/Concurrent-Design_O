# Project 4 | Space Concurrent Design Facility

[Methodology repository](https://github.com/AbdallaShaker/Concurrent-Design_O) · [Consumer repository](https://github.com/AbdallaShaker/CDF-Example)

## Week 6 | Improving the modeling assistant

The third round exposed a failure when the OML server was unavailable. The assistant edited model text directly. The [adjusted skill](https://github.com/AbdallaShaker/Concurrent-Design_O/commit/9e7ce19b98b7eac3aa6fda4872f2128d0ee0c8ff) requires a server restart and a checked model update. The fourth round recorded zero direct model edits, down from seven in round three. The update still lost source comments, so reviewers should inspect the diff after saving.

| Round | Conversation | Evidence |
| --- | --- | --- |
| 1 | [Log](../round1/CHAT_LOG.md) | [Git changes](../round1/git-changes.png) |
| 2 | [Log](../round2/CHAT_LOG.md) | [Git changes](../round2/git-changes.png) |
| 3 | [Log](../round3/CHAT_LOG.md) | [Git changes](../round3/git-changes.png) |
| 4 | [Log](../round4/CHAT_LOG.md) | [Rerun report](../round4/REPORT.md) |

## Week 7 | Reusing the CDF method

The [methodology commit](https://github.com/AbdallaShaker/Concurrent-Design_O/commit/07a32887769a2683b42e01f8b0111eb6e4729eac) packages the vocabulary, editors and generators as @abdallashaker/cdf-mission-method 0.2.1. The interface generator follows ports to their owners and governing requirements. The second generator groups requirements and unresolved traces by discipline. The [package and registry evidence](../week7/README.md) documents publication to a local registry.

The [consumer commit](https://github.com/AbdallaShaker/CDF-Example/commit/984ba12f88d584b1594f0658b432a28c2979358e) applies the installed method to NileWQSat. Its [interface document](../week7/generated/NileWQSat-ICD.md) shows 6.45 kg allocated against 8 kg. The first consumer model placed allocations at the subsystem requirement level. The generator missed them. The method now explains the system-level convention and the consumer uses it.

## Week 8 | Verified release 1.0.0

[Local checks](evidence/LOCAL_VERIFICATION.md) · [Current query snapshot](evidence/results/summary.json) · [CI setup evidence](evidence/GITHUB_CI.md) · [Release checklist](README.md)

The released model passed all three CI gates.

**Project:** Space Concurrent Design Facility mission-analysis methodology.

**Approved question baseline:** [SCOPE.md](../../SCOPE.md), approved 22 November 2026. These are the revised Project 1 questions; the repository does not claim they are a recovered historical submission.

**Model boundary:** The CDF coordination records are illustrative. The current mission-analysis bundle also includes the later PILOT1 requirements and system-analysis descriptions. The queries have now been rerun on the expanded bundle.

## Questions and evidence

The release checkout reproduced all query rows and computed groups in the tagged snapshot.

| Question and stakeholder | Released query / analysis | Answer or diagnosed gap |
| --- | --- | --- |
| Q1. Which requirements lack a responsible discipline or supporting activity? Mission customer and systems engineer. | [Allocation query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q1-allocation.rq), [requirement gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/gap-requirements.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q1-allocation.json) | The current query returns 13 mission requirements. Each has Customer, a responsible discipline and an addressing activity; the requirement-gap query returns zero rows. This is recorded allocation completeness, not proof that the requirements are sufficient or verified. |
| Q2. Which activities lack required inputs or an identified supplier? Systems engineer and discipline experts. | [Input-gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q2-input-gaps.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q2-input-gaps.json) | The current query returns five activities with no modeled producer for MissionNeeds: Data Handling, Orbit, Payload, Reliability and Systems. MissionNeeds comes from the customer side of the boundary, so its handoff needs either an external-source statement or a modeled supplier. |
| Q3. If a mission parameter changes, which activities and disciplines are affected? Systems engineer and discipline experts. | [Impact query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q3-impact.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q3-impact.json) | The current query shows direct consumers in Attitude Control, Environment, Power and Propulsion, plus Thermal downstream through Power. This is an impact route, not a quantified power or thermal prediction; numerical effects are outside this model. |
| Q4. Which dependencies create feedback loops requiring coordinated iteration? Session facilitator and project manager. | [Dependency query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q4-dependencies.rq), [graph script](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/scripts/dependencies.mjs), [computed result](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/computed-dependencies.json) | The current computation places PowerAnalysis and ThermalAnalysis in one mutual-dependency group and shows 13 groups and four ordering stages. The group requires a planned Power/Thermal iteration; stages do not predict duration or feasibility. |
| Q5. Which decisions lack accountability, rationale or supporting assumptions? Session facilitator. | [Decision-gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/q5-decisions.rq), [saved results](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/project4/week8/evidence/results/q5-decisions.json) | The current query returns zero decision-gap rows among three recorded decisions. Their owners, sessions, rationale, affected items and assumption dispositions are present. The query checks record completeness, not whether the decisions are sound. |

An additional [exchange gap query](https://github.com/AbdallaShaker/Concurrent-Design_O/blob/v1.0.0/analysis/queries/gap-exchanges.rq) returns nine recipient-input mismatches, including ThermalToPower. These are **process** gaps: the responsible leads should reconcile each exchange with the recipient activity. The method already has the vocabulary and editor field. A missing physical simulation result is **outside the model**. The current questions do not establish a vocabulary gap.

## Release identity and verification

[Release v1.0.0](https://github.com/AbdallaShaker/Concurrent-Design_O/releases/tag/v1.0.0) · [Merge commit 7b6809980abb9085b2b604572b234c845a111a54](https://github.com/AbdallaShaker/Concurrent-Design_O/commit/7b6809980abb9085b2b604572b234c845a111a54) · [Review and merge](https://github.com/AbdallaShaker/Concurrent-Design_O/pull/2) · [Deployment](https://github.com/AbdallaShaker/Concurrent-Design_O/actions/runs/49105148540) · [Live notebook](https://abdallashaker.github.io/Concurrent-Design_O/)

The default branch requires a pull request and a passing build. GitHub rejected the [direct push](evidence/rejection.txt) with GH013. The release review used a comment with zero approvals, as required for individual coursework.

| Commit | Controlled change | Observed CI result |
| --- | --- | --- |
| 49def9bb826a78fc1ce5bca7445c3f96a0dd256e | Referenced a nonexistent activity | [Lint failed](https://github.com/AbdallaShaker/Concurrent-Design_O/actions/runs/49101856829) |
| 43a53b697555e5c74477c1908eb60fa509ff132c | Restored the reference and removed the discipline allocation | [Validation failed at BR1](https://github.com/AbdallaShaker/Concurrent-Design_O/actions/runs/49101992542) |
| b7004ce8110514e446678f7ec5d957adf07b35c7 | Restored allocation and assigned two priorities to one requirement | [Reasoning failed](https://github.com/AbdallaShaker/Concurrent-Design_O/actions/runs/49104291758) |
| a58ec6d5c71731e4a9e4d62d5d6b50c73dbef48c | Restored the original model and set version 1.0.0 | [All gates passed](https://github.com/AbdallaShaker/Concurrent-Design_O/actions/runs/49104940641) |

## Reflection

The method makes dependencies and ownership easier to inspect than separate discipline spreadsheets. A requirement can be traced to a discipline and activity, and an OrbitProfile change can be followed through recorded consumers. The difficult part is collecting trustworthy statements from each team. A complete graph can still be wrong when a discipline has not entered an input or a decision rationale. The ThermalToPower mismatch is a useful example: a query identifies an inconsistency, but the team must decide which record expresses the intended engineering exchange.

The most useful capability is **analysis tied to a shared vocabulary**. The vocabulary gives stable meanings to activity, required input, output, exchange, decision and assumption. Queries then answer specific coordination questions, and the graph script exposes the Power/Thermal loop. Reasoning and SHACL rules help keep the descriptions coherent. The generator and packaged method let another satellite project reuse the same definitions and produce its own documents. CI/CD is valuable because it turns those checks into a repeatable release gate rather than a memory of a local test.

I would next require each data exchange to name an accountable supplier and consumer review state. That would reduce ambiguity around external inputs and the ThermalCase discrepancy. I would also distinguish model version, approved parameter value and evidence source, so change impact could be tied to a controlled baseline. These changes should be added to the pattern and editor, then tried with real discipline leads before being treated as mandatory.

For a real mission, the method would need named owners, a governed repository, an agreed review cadence, traceable source documents, access to actual discipline analysis outputs and a way to approve changes. The present scenario supports coordination and teaching. It does not certify mission feasibility, verify requirements or replace technical review. The release identifies a reproducible baseline for the next engineering review.

## Evidence appendix

### secret

![secret](evidence/secret.png)

### rule

![rule](evidence/rule.png)

### lint

![lint](evidence/lint.png)

### validation

![validation](evidence/validation.png)

### reason

![reason](evidence/reason.png)

### pass

![pass](evidence/pass.png)

### review

![review](evidence/review.png)

### merged

![merged](evidence/merged.png)

### release

![release](evidence/release.png)

### cd

![cd](evidence/cd.png)

### site

![site](evidence/site.png)

### Direct push to main

~~~text
remote: error: GH013: Repository rule violations found for refs/heads/main.
remote: Review all repository rules at https://github.com/AbdallaShaker/Concurrent-Design_O/rules?ref=refs%2Fheads%2Fmain
remote:
remote: - Changes must be made through a pull request.
remote:
remote: - Required status check "build" is expected.
remote:
To https://github.com/AbdallaShaker/Concurrent-Design_O.git
 ! [remote rejected] 2a6a9f42bef37ecf25806975d875c6aca49870a2 -> main (push declined due to repository rule violations)
error: failed to push some refs to 'https://github.com/AbdallaShaker/Concurrent-Design_O.git'
~~~
