# Week 8 local verification, 13 December 2026

Repository: `AbdallaShaker/Concurrent-Design_O`
Branch: `main` (local preparation; release tag not created)
OML CLI: 0.26.8, authenticated as the project user's account

| Check | Observed result |
| --- | --- |
| `oml lint` | 40 OML files, 0 errors, 3 unused-prefix warnings in `masses.oml` |
| `oml validate --only` | 9 SHACL targets scanned; command exit code 0 |
| `oml reason --only` | 35 ontology files reasoned; command exit code 0 |
| `oml render` | 64 Markdown files rendered to `build/web`; command exit code 0 |
| Render output | `build/web/index.html` exists, 40,670 bytes; visual browser inspection pending |
| JavaScript tests | 14 passed, 0 failed |
| Template query checks | Passed against the active OML Code server |
| Current SPARQL results | Saved in `project4/week8/evidence/results` |

These checks are local. GitHub Actions CI, the tag-triggered CD run and the live Pages site require separate observed evidence.
