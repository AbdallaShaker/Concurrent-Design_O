# Space Concurrent Design Facility methodology

[![Release](https://img.shields.io/github/v/release/AbdallaShaker/Concurrent-Design_O)](https://github.com/AbdallaShaker/Concurrent-Design_O/releases/latest)
[![Live Site](https://img.shields.io/badge/Live-Site-brightgreen)](https://abdallashaker.github.io/Concurrent-Design_O/)

[Project 4 report](project4/week8/FINAL_REPORT.md)

An OML methodology for coordinating mission analysis across Orbit, Space Environment, Power, Communications, Systems Engineering, Payload, Ground Station, Structures and Thermal, extended with Attitude Control, Data Handling, Propulsion and Reliability.

The reference study is PILOT1, an Egyptian agricultural Earth observation satellite. Its 13 mission, 70 system and 166 subsystem requirements, its mass, power and reliability allocations and its interfaces come from the PILOT1 requirements workbook (`Requirements_03_08_2026.xlsx`, not included in this repository). The requirements are kept as the workbook writes them. Problems found in them are recorded as review findings instead of being corrected silently.

## Start here

1. Read SCOPE.md for the approved questions and system boundary.
2. Read METHOD.md for the four patterns, ownership, rules and rationale.
3. Open src/model/md/index.md in OML Code for authoring and analysis pages.
4. Read ANALYSIS.md for executed findings and diagnoses.

## Repository map

- src/method/oml: reusable vocabularies and vocabulary bundle.
- src/method/md/cdf: four editor templates and reusable analysis template.
- src/model/oml/cdf.example/mission-analysis: illustrative CDF scenario and description bundle.
- src/model/oml/cdf.example/system-analysis: satellite product breakdown (subsystems, parts, ports, connections) with responsible disciplines; included in the CDF bundle.
- src/method/md/cdf/system-analysis: components editor and mass budget editor (compose), system dashboard (compose), component-pair analysis (call, two selected components), component overview and discipline workload (navigation). Also the system requirements, subsystem requirements and review findings editors, and the Budgets and Traceability dashboards.
- src/method/oml/cdf.example/method/codegen: two generators, the Interface Control Document (`icd.oml`) and the per-discipline requirements specification (`reqspec.oml`).
- src/model/oml/cdf.example/system-analysis: also holds `system-requirements.oml`, `subsystem-requirements.oml` and `review-findings.oml` (RID-01 to RID-13).
- .mcp.json and .claude/skills: OML MCP server config and the sierra oml-mcp/oml-text skills for Project 4.
- project4: Project 4 Week 6 prompt set and round runbook for this method.
- src/model/md: live authoring/analysis notebook pages.
- analysis/queries: inspectable SPARQL queries.
- scripts/dependencies.mjs: graph computation; scripts/run-analysis.mjs: query execution and evidence export.
- scripts/import-pilot1-requirements.cjs: rebuilds the three PILOT1 requirement files from the workbook.
- tests: computation and notebook checks.
- evidence: actual test/analysis outputs and honest completion status.

## Reproduce checks

Use an existing licensed/working OML installation; no new package installation is required by this project.

```powershell
oml start
# In a second terminal in this folder:
oml lint
oml validate
oml reason --json
node --test tests/*.test.mjs
node scripts/run-analysis.mjs http://127.0.0.1:YOUR_OML_PORT
node scripts/check-business-rules.mjs http://127.0.0.1:YOUR_OML_PORT
node scripts/check-templates.mjs http://127.0.0.1:YOUR_OML_PORT
```

Use the port printed by oml start. The mutation test restores the source in a finally block. Do not edit those same files while it runs. It tests validation, not UI use. The rendered dashboards are kept in `build/qa` (`oml render -b build/qa`) so they can be browsed without OML. Open `build/qa/index.html` through a local web server. JavaScript blocks such as the reliability roll-up only run in the editor.

## Provenance and current limits

Starting archive supplied by the user from https://github.com/emanelemam/Concurrent-Design_O. It contains no Git history, so no upstream commit is invented. Existing vocabulary and satellite descriptions were retained. The CDF extension and new study data are illustrative coursework additions. Preserve original authorship when publishing a derivative repository; no source license was supplied in this archive.

The repository is published at https://github.com/AbdallaShaker/Concurrent-Design_O. The PILOT1 requirement descriptions were imported from the workbook with a script rather than typed in the editors. The editors validate them all the same, but they do not count as editor-use evidence. Query and validation evidence does not establish engineering feasibility. Rendering, skills and the course agent exercise belong to Module 6 and are not submission artifacts here.

## Additional isolated regression checks

The following use dependencies already bundled with the installed OML CLI. Pass its installation folder (the folder containing package.json). They do not modify the live model or install packages.

```powershell
node scripts/check-gap-queries.mjs "PATH_TO_INSTALLED_OML_CLI"
node scripts/check-decision-edges.mjs "PATH_TO_INSTALLED_OML_CLI"
```

The separate business-rule mutation test should only run when nobody is editing the example descriptions. Local QA output is not visual proof or editor-creation evidence.

## System analysis: subsystems and parts

Open `src/model/md/cdf/system.md`. The same view is also added at the end of `cdf/dashboard.md`.

- **Compare two elements (call template).** Select two components in the breakdown tree or the component table (Ctrl+click), right-click and choose *Component pair analysis*. It shows how they are related, the interfaces between them, the teams that own them and whether those teams already exchange data.
- **Open one element (navigation templates).** Clicking a component opens its overview (parts, ports, what each port is wired to). Clicking a discipline shows what that team designs, the activities it runs and its interfaces with other teams.
- **Mass budget.** Disciplines enter part masses on `cdf/masses.md`. Subsystem and system totals and a completeness percentage update automatically. No masses are entered in the reference study, so `oml lint` shows three "prefix declared but not used" warnings for `masses.oml` until the first value is saved.
- **Colours.** Red means something needs attention, green means it is in place, and amber is worth a look. In the Q4 graph each activity has its own colour, and the dashed red arrows mark an iteration loop.
- `scripts/check-templates.mjs` runs every query and script on these pages against a running server; the latest output is in `evidence/system-template-checks.txt`.

## Generator and package (Project 4, Week 7)

- **Interface Control Document.** `src/method/oml/cdf.example/method/codegen/icd.oml` turns the model into one ICD per system. `oml codegen -c icdReference` writes `build/docs/AgriculturalSatellite-ICD.md` and `GroundSegment-ICD.md`, with the mass limit, the allocations per subsystem, and the protocol and governing requirement of each interface.
- **Requirements specification.** `reqspec.oml` writes one `build/docs/requirements/<Discipline>-Requirements.md` per discipline (`oml codegen -c requirementsReference`). It lists that discipline's mission, system and subsystem requirements with parents and budget limits, then its open points and review findings.
- **Package.** The method is packaged as `@abdallashaker/cdf-mission-method` (`oml pack`, `oml publish -r http://localhost:4873`). The consumer uses version 0.2.1.
- **Consumer.** The separate example project `CDF-Example` installs the package and generates its own ICD.
- **Details.** See `project4/week7/README.md`.
