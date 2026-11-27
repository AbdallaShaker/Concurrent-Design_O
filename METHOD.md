# CDF coordination methodology

## Purpose and prescription

Start with stakeholder needs during mission analysis. Record requirement ownership and addressing activities. Discipline experts declare required and produced data, then document exchanges. Only assert a prerequisite when an activity cannot finalize its output without another result. Record session decisions with rationale, accountable ownership and assumption disposition. Iterate when a dependency cycle requires coordinated work.

## Four description patterns

| Pattern / focal type | Structure and expected content | Owner | Editor/template |
|---|---|---|---|
| Requirement allocation / cdf:MissionRequirement | Statement, stakeholder, concern, at least one responsible discipline and addressing activity | Systems/requirements engineer | src/model/md/cdf/requirements.md; https://cdf.example/method/requirements |
| Discipline activity / cdf:DesignActivity | Description, accountable expert, discipline, declared input/output data and optional prerequisites | Discipline lead | src/model/md/cdf/activities.md; https://cdf.example/method/activities |
| Data exchange / cdf:Exchange | Exactly one source activity, recipient activity and data product, with purpose | Supplying and receiving engineers | src/model/md/cdf/exchanges.md; https://cdf.example/method/exchanges |
| Session decision / cdf:DesignDecision | Session, owner, nonempty rationale, affected elements, assumption disposition and relevant assumption links | Session facilitator | src/model/md/cdf/decisions.md; https://cdf.example/method/decisions |

## Layout and ownership rationale

- src/method/oml holds reusable vocabularies, including the CDF extension and vocabulary bundle. Existing domain vocabularies are reused rather than replaced.
- src/method/md/cdf holds four reusable SHACL editor templates and the analysis template. Templates accept an ontology parameter, so another project can invoke them with its own descriptions.
- src/model/oml/cdf.example/mission-analysis/context.oml holds shared disciplines, expert roles, input/output data identifiers, customer concern, review session and assumption. Systems engineering curates shared identifiers.
- requirements.oml is owned by the requirements lead; activities.oml by discipline leads; exchanges.oml jointly by supplying/receiving leads; decisions.oml by the session facilitator. The description bundle gives analyses a deliberate shared context.
- src/model/md contains the authoring notebook and review pages. Satellite hardware is described in the system-analysis descriptions inside the CDF bundle.

This separation follows concerns and responsibility. It avoids one monolithic file while keeping shared reference data stable. Alternatives considered were one file per discipline (duplicates shared data and fragments exchanges) and one universal element/editor (loses task focus).

## Business rules and validation

BR1: Every mission requirement has at least one responsible discipline. The requirement editor emits an allocation message when missing.

BR2: Every design activity has an accountable domain expert. The activity editor emits an accountability message when missing.

BR3: Every decision has a non-whitespace rationale, session, accountable expert, affected element and assumption disposition. NoneRequired means explicitly reviewed and no assumptions required. Recorded requires linked assumptions for a complete decision; the decision gap query checks this cross-field condition. Unreviewed remains a diagnosed gap. NoneRequired with linked assumptions is contradictory and is flagged by the decision query. Requirement statements must also contain non-whitespace text.

Exchange fields have exact cardinality one. Analysis additionally checks that the source declares producing the shared data and the target declares needing it. This separates editor structural completeness from semantic coordination review. It is permitted to save a structurally valid draft with an analysis finding, but the team must review that finding.

SHACL cardinality/typing checks apply to known records. OWL reasoning consistency is different: missing facts do not automatically contradict an open-world ontology. Two business-rule negative tests temporarily remove assertions, observe diagnostics and restore the source. They are backend tests, not a claim of editor interaction.

## Example and traceability

Customer expresses CoverageConcern; CoverageRequirement satisfies that concern, is allocated to Orbit, and is addressed by OrbitAnalysis. OrbitAnalysis produces OrbitProfile, which is delivered to EnvironmentAnalysis and PowerAnalysis. This is a chain across more than three levels. SystemsAnalysis contains subactivities; OrbitAnalysis in turn contains EnvironmentAnalysis, demonstrating a recursive activity hierarchy.

The compact CDF extension adds four focal concepts with specializations that add required method fields through SHACL. It reuses the inherited discipline, expert, stakeholder, concern, data-product, session and assumption types. The legacy vocabularies remain available. Module 2 counts describe initial scope, not a reason to delete cumulative work; this completed scenario is larger than the initial 15-30-instance example. Annotation text is not counted as scalar assertions.

## Uncertainty and open issues

The example intentionally preserves an unassigned MassEnvelope producer and an incomplete ThermalToPower input declaration to exercise diagnosis. MissionNeeds comes from outside the modeled internal activities. These are illustrative review findings, not observations about a real facility. Data version/baseline control and numeric parameter/unit modeling would be necessary before answering questions about latest approved values or physical sensitivity. Do not claim the current impact query answers those different questions.

## Adoption and dogfooding

Import the vocabulary bundle, create project descriptions, invoke each template with its ontology, and use the editors to populate records. At least ten instances must actually be created through these editors. Use the editor pages under src/model/md/cdf to add the entries. Seed records were generated as OML source and do not count. Current status is recorded honestly in evidence/editor-use.json; the methodology is not submission-complete until this exercise is evidenced.

## System-analysis pattern (subsystems and parts)

Prescription: record the product breakdown with `base:contains` only, give every component one responsible discipline with `cdf:responsibleDiscipline`, give parts ports, and record each interface as a `component:Connection` that transfers a named item. Rationale: the CDF question for hardware is not only "what is inside what" but "which interfaces cross a discipline boundary, and is that crossing backed by a recorded exchange". The pair analysis (call template) answers this for any two selected elements; the dashboard answers it for every connection.

Business rules (SHACL, `src/method/md/cdf/system-analysis/components.md`): a component has at most one container across all three containment forms; a physical part is a leaf. Both were confirmed by a seeded mutation (`evidence/system-rule-tests.txt`), which also exposed that a `maxCount` on `base:isContainedBy` alone does not see `base:contains` assertions.

Open issues: AOCS has no responsible discipline because the CDF roster has none (process gap); no masses are asserted until a verified budget exists (outside the model); all three cross-discipline interfaces lack a recorded exchange (pattern gap to close in the next session).
