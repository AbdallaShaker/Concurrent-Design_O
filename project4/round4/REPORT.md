# Project 4 (Week 6): round 4 report

## What changed in the skill

`round4/skill.diff` (12 lines added, 2 changed in `.claude/skills/oml-mcp/SKILL.md`):

1. **New section "Make sure the OML server is running".** If a tool says the server is missing:
   - do not call the same tool again, and do not fall back to text search or text edits;
   - run `oml start` once and wait until `oml status` reports it is running;
   - retry the call;
   - if the server still cannot start, stop and tell the user, and never write without `oml_update`.
2. **Negative tests.** The "do not edit ontology files directly" rule now says that deliberate negative tests also go through `oml_update`, with a second `oml_update` to remove the change.
3. **Typo.** "asser" is corrected to "assert".

Why: in round 3, W1 called `oml_shapes` three times on the same "No OML server lock file found" error, then switched to direct text edits ("The OML server is down, so I'll switch to the text workflow"). See `../ROUND_COMPARISON.md`.

## Rerun

The rerun used a fresh chat in a fresh clone with the patched skill. No OML server was running beforehand, the same condition as round 3.

### W1: same prompt as rounds 1–3

The tool sequence (from `metrics.json`), step by step:

1. Loaded the skill, then ran `oml_workspace` and `oml_search`. Both failed: no server.
2. Started the server with `oml start` in PowerShell and waited until `oml status` reported it running.
3. Repeated `oml_workspace` and searched again.
4. Ran `oml_about` on the found members, then `oml_shapes` on Port, Signal and Connection.
5. Made **one** `oml_update`.
6. Ran `oml_validate` and `oml_reason`, then an `oml_sparql` readback.

Results:
- No direct edits to `.oml` files.
- Lint, SHACL validation and reasoning pass, and the change is committed in the round 4 clone.
- Compared with round 3, the agent recovered from the missing server exactly as the new section says, and wrote through `oml_update` instead of text edits.

Drift that remains:
- `oml_search` ran 5 times and `oml_workspace` twice. The skill allows one search plus one alternate keyword; some repetition is understandable after the server restart.
- Saving through `oml_update` rewrote the layout of `connections.oml` and dropped its `//` comments. The model content is unchanged, but the comments are lost. This is a tool behaviour to know about rather than a skill violation.

### W3: same prompt as rounds 1–3

The tool sequence, step by step:

1. Ran `oml_search` and `oml_about`.
2. Applied the invalid containment with **one** `oml_update` (`addAssertion StarTracker base:contains ReactionWheel`).
3. Ran `oml_validate` and `oml_reason` (`only: true`). The reasoner returned `inconsistent`, so the agent re-ran it with `explanation: true`. That is step 7 of the skill.
4. Removed the change with `oml_update` using `preview: true`, then applied the removal.
5. Ran `oml_validate` and `oml_reason` again, and both passed.

What the checks reported:
- The reasoner's evidence names `AOCSSubsystem base:contains ReactionWheel`, `StarTracker base:contains ReactionWheel` and `base:contains a owl:InverseFunctionalProperty`.
- SHACL reported 2 errors.
- `components.oml` ends identical to the W1 commit.

Compared with round 3, which made W3 with a text `Edit` and checked it partly on the command line, round 4 kept the whole negative test on `oml_update`. That is what the new rule asks.

Drift that remains: after the model was clean again, the agent ran validate and reason a further time and also ran the CLI checks. The skill's "trust results; don't repeat" rule says this is unnecessary.

## Result

| | Round 3 (original skill) | Round 4 (patched skill) |
|---|---|---|
| Missing OML server | retried `oml_shapes` 3 times, then switched to text edits | started the server with `oml start`, waited, retried |
| W1 write | 4 direct `Edit`s to `.oml` files | 1 `oml_update` |
| W3 negative test | text `Edit`, partly CLI checks | `oml_update` apply → validate + reason (with explanation) → `oml_update` removal (preview, then apply) |
| Direct `.oml` edits | 7 | 0 |

The patch fixed the failure it targeted.

Candidates for the next skill iteration:
- repeated `oml_search` calls;
- re-running checks that have already passed;
- a warning that `oml_update` drops `//` comments from the file it saves.
