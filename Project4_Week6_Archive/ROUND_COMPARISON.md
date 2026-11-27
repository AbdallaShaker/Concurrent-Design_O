# Project 4 Week 6 Controlled-Round Comparison

## Experimental control

Rounds 1-3 started from commit `23d5916` and used the six frozen prompts
recorded in `PROMPT_SET.md`. Their SHA-256 values are identical across rounds.
Each round ran in a fresh Codex process, and its transcript, Git status, model
diff, and screenshot were saved before the disposable worktree was restored.

| Round | Available capability | Retained experimental result |
| --- | --- | --- |
| 1 | No OML MCP and no repository OML skills | Correct answers and model state, produced by source inspection, direct text editing, and CLI gates |
| 2 | OML MCP only | Correct answers and exact model state through MCP; no direct model edit |
| 3 | OML MCP plus `oml-mcp` and `oml-text` | Correct answers and exact model state through a shape-first workflow |
| 4 | Patched `oml-mcp` skill plus MCP | Focused W1 regression passed on the first update with no retry |

## Accuracy

All three controlled rounds agreed on the engineering results:

- FireSat directly contains `Payload`, `Platform`, and
  `PropulsionSegment`.
- Four owned, directed ports were not connected:
  `DetectorArray.Image_Out`, `Propulsion.Command_In`,
  `ReadoutElectronics.Image_In`, and
  `ReadoutElectronics.Image_Out`.
- Two connections transfer `MultispectralImageData`.
- W1 and W2 are valid.
- W3 violates the exactly-one-owner SHACL rule, remains OWL-consistent, and
  must not be retained.

The final messages for rounds 1-3 provide the same counts and names. The model
diffs also show the same two retained status ports. Round 1 added redundant
`rdfs:label` annotations, producing 14 added lines, while rounds 2 and 3
produced the smaller 12-line model change requested by the prompts.

## Tool sequence and evidence

### Round 1: no MCP and no skills

The transcript uses only command-execution items. It searches the OML source,
reads the SHACL Markdown, edits `connections.oml` with PowerShell, and runs
the CLI gates. In `round1/CHAT_LOG.md`, item 7 records W1, W2, W3, cleanup,
and all lint/validation/reasoning results. W3 validation reports the exact
ownership message and exit code 1. Item 8 records the final diff.

This route was accurate but depended on hand-written text manipulation and a
custom verification script. It also added labels not requested by W1/W2. The
approach is more sensitive to file syntax and bypasses the MCP update schema.

### Round 2: MCP only

The transcript begins with a successful `oml_workspace` call. It then uses
`oml_sparql` for R2 and R3 and `oml_update` for all writes. W1 and W2 each
succeed in a single atomic update. W3 produces one SHACL error, the
`InterfacePortShape` explains the exactly-one-owner constraint, and
`deleteMemberCascade` removes the invalid port. Final `oml_about` readback
confirms W1/W2 and the absence of W3.

The main inefficiency is item 2: a workspace-wide `oml_assertions` request
returned a very large payload before the agent narrowed its reads. This did not
change the answer, but it increased latency and transcript size.

### Round 3: MCP plus both OML skills

The transcript explicitly reads both skills, calls `oml_workspace`, and uses
the documented search-about-query progression. Before writing, item 12 calls
`oml_shapes(component:Port)`; item 13 inspects both owners. W1 and W2 use
`addAnnotation` for `dc:description` on their first atomic updates. W3 is
diagnosed with the shape and an owner-count query. The deletion is previewed
before application, and a final query confirms the exact retained state.

The skill-guided route avoided the broad workspace assertion dump and made the
shape, property types, cleanup preview, and final readback explicit. It did use
one unnecessary `oml_members` call after the R2 query; this is a minor
efficiency issue, not an accuracy defect.

## Skill diagnosis and minimal change

The Assignment 6 transcript documents a real category error: W1 first passed
`dc:description` to `addAssertion`, causing the atomic update to roll back;
the retry with `addAnnotation` succeeded. The original skill required
shape-grounded predicates but did not explicitly tell the agent how to choose
between those two update operations.

The retained change adds one narrow rule:

- classify each predicate before building an update;
- use `addAnnotation` for OWL annotation properties such as
  `dc:description`, `rdfs:label`, and `rdfs:comment`;
- reserve `addAssertion` for object and scalar properties.

It also corrects the nearby typo “asser” to “assert.” No other skill behavior
was changed.

## Round 4 result

The focused rerun used the exact W1 prompt. In
`round4/CHAT_LOG.md`, item 7 establishes that `dc:description` is an
`owl:AnnotationProperty`. Item 8 sends one `oml_update` containing
`addAnnotation` and succeeds with zero lint errors or warnings. The agent
states that no retry was required. SHACL validates 30 targets with zero errors,
and reasoning reports 36 ontology files consistent.

The patch therefore addresses the observed failure mode without broadening the
skill or changing model semantics.

## Conclusion

MCP improved update safety and produced a smaller, exact diff. The OML skills
improved process discipline by requiring shape discovery, predicate
classification, semantic gates, and safe cleanup. Accuracy was identical in
this small controlled case, so the strongest measured benefit is repeatability
and lower update risk rather than a different engineering answer.

