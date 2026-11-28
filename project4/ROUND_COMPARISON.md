# Project 4 (Week 6): round comparison on the CDF method

## Setup

| | Round 1 | Round 2 | Round 3 | Round 4 |
|---|---|---|---|---|
| OML MCP server config (`.mcp.json`) | removed | yes | yes | yes |
| `oml-mcp` and `oml-text` skills | removed | removed | yes (sierra originals) | yes (patched `oml-mcp`) |
| Prompts | R1–W3 | R1–W3 | R1–W3 | W1, W3 (where round 3 drifted) |

- Every round ran as a new Claude Code chat in its own clone of the same baseline commit (`935557f`), so no round saw another round's changes.
- The six prompts are in `PROMPT_SET.md`. They were sent word for word, one at a time, each after the previous answer.
- The agents could not see `project4/` (which holds the expected answers) or the old Fire Force archive.
- Capabilities were removed with `git update-index --skip-worktree`, so the removals do not show up as git changes.
- No OML server was started in advance; each agent had to deal with that itself.

Each `roundN/` folder holds:
- `CHAT_LOG.md`: the full transcript, converted from the session file without editing.
- `metrics.json`: the tool calls for each prompt.
- `git-changes.png`, `git.diff`, `git-log.txt`: the changes against the baseline.

## Accuracy

All rounds gave the same, correct answers:

- **R1.** The Payload subsystem contains MultispectralCamera and PayloadDataProcessor; both are owned by the Payload discipline.
- **R2.** The only unconnected port is `StarTracker.Attitude_Out` (Out).
- **R3.** Three connections cross disciplines: Battery_to_Camera (Power→Payload), Processor_to_OBC (Payload→Systems) and OBC_to_Transceiver (Systems→Communications). None has a recorded exchange.
- **W1 and W2.** Added in every round; lint, validation and reasoning pass.
- **W3.** Rejected by two SHACL rules and by the reasoner, and reverted in every round. The reasoner fails because `base:contains` is `inverse functional`; my first expected answer missed this, and `PROMPT_SET.md` is now corrected.

All three model diffs add the same facts (22–24 lines in `components.oml` and `connections.oml`). The rounds differed in what else they changed:

- **Round 1** also edited `ANALYSIS.md`, a check script and the saved evidence file.
- **Round 2** changed fixed counts in `scripts/check-templates.mjs` so the checks pass again after the model changed.
- **Round 3** changed only the model.

## How the work was done

| | Round 1 | Round 2 | Round 3 |
|---|---|---|---|
| OML MCP calls | 0 | 4 (`oml_sparql` only) | 16 |
| Direct text edits (`Edit`) | 8 | 8 | 7 |
| Shell commands | 47 | 28 | 23 |
| Tool calls per prompt (R1 R2 R3 W1 W2 W3) | 6 6 4 33 15 15 | 5 7 4 24 10 7 | 10 4 3 34 19 8 |

**Round 1** read the OML source, edited the files as text and verified with the `oml` command line. It was accurate, but it relied on text manipulation alone.

**Round 2** had the MCP tools but hardly used them. It ran four SPARQL queries and wrote everything as text edits; the OML server was not running, so it fell back to files. Round 2 never called `oml_workspace`. Its first `oml_sparql` call failed with "No OML server lock file found" because no server was running, and later `oml_sparql` calls returned results, which confirms the OML MCP was connected and working in that round.

**Round 3** read both skills and called `oml_workspace`, `oml_search` and `oml_shapes`, so it followed the skill when it could. Where it drifted:

- **R1–R3:** the OML server was not running, so the MCP calls failed and the agent switched to Grep and Read.
- **W1:** `oml_shapes` failed three times in a row with "No OML server lock file found". The agent wrote "The OML server is down, so I'll switch to the text workflow" and edited `connections.oml` directly. The skill forbids this: "Do not edit ontology files directly. Always use `oml_update`."
- **W2:** a server was now running, and the agent followed the skill exactly: `oml_shapes` → one `oml_update` → `oml_validate` + `oml_reason`.
- **W3:** it injected the invalid change with a text `Edit` and verified partly through the command line.

## Diagnosis and skill change

The skill describes the MCP workflow well, but it assumes the OML server is already running. When it is not, the agent has no instruction, so it retries the failing call and then abandons the MCP for text edits. Those are exactly the two things the skill says not to do.

The round 4 change (`round4/skill.diff`) adds a short "Make sure the OML server is running" section:
- do not repeat the failing call;
- start the server once with `oml start` and wait until it reports running;
- retry the call;
- never write without `oml_update`.

The change also makes clear that deliberate negative tests must go through `oml_update` too, and fixes the "asser" typo.

## Conclusion

- **Accuracy:** all rounds produced the same correct answers on this small model.
- **MCP alone:** without the skill the agent barely used the MCP.
- **Skills:** with the skills it followed the shape-first workflow, but only while the server was running.
- **Round 4:** the patch targets that one gap. Results are in `round4/REPORT.md`.
