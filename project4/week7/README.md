# Project 4, Week 7: Generate, Publish and Reuse the CDF method

| | Repository | Role |
|---|---|---|
| Methodology | `https://github.com/AbdallaShaker/Concurrent-Design_O` | the CDF method, its two generators and the PILOT1 reference study |
| Consumer | `https://github.com/AbdallaShaker/CDF-Example` | an independent satellite study that installs the published method |

The package is `@abdallashaker/cdf-mission-method`. It is published to the local registry (`http://localhost:4873`) as versions 0.1.0, 0.1.1, 0.2.0 and 0.2.1. The consumer uses 0.2.1.

## What changed in 0.2

The reference study is now PILOT1, the Egyptian agricultural Earth observation satellite. Its requirements come from the PILOT1 requirements workbook (`Requirements_03_08_2026.xlsx`). The workbook is not in the repository, and `scripts/import-pilot1-requirements.cjs` rebuilds the requirement files from it.

- **Vocabulary** (`cdf.oml`):
  - three requirement levels: `MissionRequirement`, `SystemRequirement`, `SubsystemRequirement`;
  - source identifiers and traces;
  - budget limits: `budgetKind`, `limitValue`, `limitSense`, `margin`;
  - what a requirement `constrains`;
  - the protocol and governing requirement of a connection;
  - `ReviewFinding` for problems in the requirements.
- **Model:**
  - 13 mission, 70 system and 166 subsystem requirements;
  - 12 satellite subsystems with 19 parts and a ground segment;
  - 24 interfaces with their protocols;
  - four new disciplines: Attitude Control, Data Handling, Propulsion and Reliability;
  - 13 review findings, RID-01 to RID-13.

  The requirements are kept as the workbook writes them. Wrong traces, swapped values and reused identifiers are recorded as findings, not corrected silently.
- **New editor templates:**
  - System requirements and Subsystem requirements, with rules BR4 (statement), BR5 (complete budget) and BR6 (correct parent level);
  - Review findings, with rule BR7.
- **New dashboards:**
  - **Budgets:** mass, power and reliability against the system limits, allocations per subsystem, and subsystem requirements that disagree with their allocation.
  - **Traceability:** the requirement tree, a discipline × level matrix, and every broken or open trace.

## 1. Generators

### Interface Control Document (`icd.oml`)

| Part | File |
|---|---|
| Spec (SPARQL CONSTRUCT, parameter `path`) | `src/method/oml/cdf.example/method/codegen/icd.oml` → `IcdSpec` |
| Template (Nunjucks) | same file → `IcdTemplate` |
| Config for the reference study | `src/model/oml/cdf.example/codegen/configs.oml` → `icdReference` |

`oml codegen -c icdReference` writes one `build/docs/<System>-ICD.md` for every top-level system. For PILOT1 that is `AgriculturalSatellite-ICD.md` and `GroundSegment-ICD.md`.

The document contains:
- a summary;
- the mass limit and how much of it is allocated (350 kg, 343 kg allocated);
- one section per subsystem with its owner, its allocations (mass, power, reliability) and its parts, with masses and ports;
- one row per interface, with protocol, governing requirement, owners and coordination status;
- the open points.

### Requirements specification (`reqspec.oml`)

| Part | File |
|---|---|
| Spec and template | `src/method/oml/cdf.example/method/codegen/reqspec.oml` → `RequirementsSpec`, `RequirementsTemplate` |
| Config for the reference study | `configs.oml` → `requirementsReference` |

`oml codegen -c requirementsReference` writes one `build/docs/requirements/<Discipline>-Requirements.md` for every discipline that answers for a requirement. PILOT1 has 12 of them. Each document contains:
- the discipline lead and a count table;
- the discipline's mission, system and subsystem requirements in order, with parent, component and budget limit;
- its open points: values still TBD or TBR, broken traces, reused identifiers, and the review findings with their proposed correction.

**Why these generators are non-trivial.** They follow the model's structure rather than listing triples:
- The ICD walks subsystems → parts → ports and joins each connection to its parts, owners and governing requirement. It checks every pair of disciplines against the exchanges between their activities, and sums masses with unit conversion and allocations from the budget requirements.
- The specification sorts requirements by level, family and number. It resolves parents to their source identifiers, and finds trace problems that need several joins: duplicates, missing parents, and parents written in the source that do not exist.

Generated examples are in `generated/`:
- `AgriculturalSatellite-ICD.md` and `GroundSegment-ICD.md`: the reference study;
- `requirements/*.md`: the 12 PILOT1 discipline specifications;
- `NileWQSat-ICD.md`: the consumer's satellite. Its five discipline specifications are in the consumer repository.

## 2. Package and publish

`.oml/settings.yml` packs `src/method`, which is hoisted to the package root. Everything the consumer needs is inside (`evidence/14-archive-listing-0.2.0.txt`, 33 files):
- the vocabularies;
- the 16 editor, dashboard and analysis templates;
- both generators;
- the README.

Model data and the generator *configs* stay in the model folder and are not shipped.

| Step | Evidence |
|---|---|
| 0.1.0: pack, list, dry run, publish, versions | `evidence/01`–`05` |
| 0.1.1: gates, pack, list, dry run, publish, versions | `06`–`11` |
| 0.2.0: gates (lint, validate, reason, template checks, business-rule mutation test) | `12-method-gates-0.2.0.txt` |
| 0.2.0: pack, list, dry run, publish | `13`–`16` |
| 0.2.0: registry versions | `17-registry-versions.txt` |
| 0.2.1: gates | `18-method-gates-0.2.1.txt` |
| 0.2.1: pack with listing | `19-pack-0.2.1.txt` |
| 0.2.1: publish with versions | `20-publish-0.2.1.txt` → `[ '0.1.0', '0.1.1', '0.2.0', '0.2.1' ]` |

## 3. Independent consumer

`CDF-Example` models a different satellite: a Nile water-quality monitor with 5 subsystems and 8 parts. It:

1. **Declares the dependency** in `.oml/settings.yml` (`"@abdallashaker/cdf-mission-method": "^0.2.1"`) and installs it into `deps/`.
2. **Writes new descriptions** with the method's vocabularies:
   - disciplines and experts;
   - activities and exchanges;
   - components with owners, ports and connections;
   - masses;
   - its own requirements: an 8 kg mass limit and a 20 W power limit, each split over the subsystems.
3. **Uses the method's editor templates** in `src/md`:
   - Components, Mass budget and Exchanges editors;
   - the mission, system and subsystem requirement editors;
   - the system dashboard and the Budgets dashboard.

   The requirement rules work there too. The consumer's `evidence/11-requirement-rules.txt` shows BR1 and BR5 catching a broken requirement.
4. **Generates with the installed generators.** `codegen.oml` points at `icd:IcdSpec` and `reqspec:RequirementsSpec` in `deps/`:
   - `oml codegen -c icd` writes `NileWQSat-ICD.md` (8 kg limit, 6.45 kg allocated);
   - `oml codegen -c reqspec` writes five discipline specifications.

## What the consumer exposed, and the fixes

- **A gate rejected the consumer's data (0.1.0).** The method's exchanges editor requires an "Exchange purpose". The fix was in the consumer's data.
- **The ICD had no totals (0.1.0 → 0.1.1).** The generator was fixed to add subsystem and system mass totals, and the method was republished.
- **An unwritten rule (0.2.0 → 0.2.1).** The consumer first wrote its subsystem allocations as subsystem requirements. They passed every rule, but the ICD and the Budgets page did not count them, because the method only adds up system requirements, as the PILOT1 document does. The rule is now stated in the System requirements editor, the method was republished as 0.2.1, and the consumer moved its allocations to system level.

## How the checks were run

The VS Code extension keeps its own OML server for the method folder, and that server did not pick up the new files. All method gates were therefore run with a command-line server in a clean copy of the repository (`git ls-files`, nothing else). Packing and publishing also ran from that copy. The copy is not part of the submission.
