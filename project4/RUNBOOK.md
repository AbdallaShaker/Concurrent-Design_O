# Project 4 (Week 6) runbook - Put an Agent to Work on Your Method

Source: NSSE-Module6 slide 71 and sie-502 `instructions/Week6.md`, Project 4.
Run in VS Code's integrated terminal inside your fork clone of this repository.

## Baseline
1. `git status` must be clean. Note the baseline commit: `git rev-parse --short HEAD`.
2. `npm install -g @oml/cli@latest`, then `oml -v`.
3. Prompts: `project4/PROMPT_SET.md` (R1-R3, W1-W3). Never edit them between rounds.

## Round 1 - no MCP, no skills
- Move `.mcp.json` and `.claude/skills` outside the repository (for example to `../p4-disabled/`).
- Fresh agent chat. Ask R1, R2, R3, W1, W2, W3.
- Save the full transcript to `project4/round1/CHAT_LOG.md`; screenshot the Source Control view to `project4/round1/git-changes.png`; `git diff > project4/round1/git.diff`.
- Save the evidence outside the repo, then revert: `git restore .` and `git clean -fd` (check `git status` first). Restore `.mcp.json` and the skills.

## Round 2 - OML MCP only
- Keep `.mcp.json`; move only `.claude/skills` out. Confirm the agent makes a successful `oml_workspace` call.
- Same six prompts, same evidence files in `project4/round2/`, then revert.

## Round 3 - OML MCP + oml-mcp + oml-text skills
- Restore `.claude/skills` (unchanged copies from sierra-method).
- Same six prompts, same evidence in `project4/round3/`, then revert.

## Round 4 - adjust the oml-mcp skill
- Compare the round 3 log with `.claude/skills/oml-mcp/SKILL.md`: retrieve
  (`oml_search` -> `oml_about` -> `oml_paths`/`oml_members` -> `oml_sparql`),
  update (context -> `oml_shapes` -> one atomic `oml_update`), verify
  (`oml_validate` and `oml_reason` with `only: true` in one message), no repeated calls.
- Cite the log lines where the agent drifted, change the skill minimally, rerun the drifting prompt in a fresh chat, and save `project4/round4/CHAT_LOG.md` and `REPORT.md`.
- Candidate change already proven on Fire Force (see `Project4_Week6_Archive/round4/skill.diff`):
  classify annotation vs. assertion predicates before `oml_update`. Apply it only if your round 3 log shows the same drift.

## Commit
- Only the round 4 skill change (plus the round 4 report) is committed:
  `git add .claude/skills/oml-mcp/SKILL.md project4/round4 && git commit -m "Adjust oml-mcp skill from Project 4 round analysis"`.
- Push and submit: repository URL + commit hash, round 1-3 logs and screenshots, round 4 report and log.

## Note on the existing archive
`Project4_Week6_Archive/` was produced on the Fire Force model in the
sierra-method-Assignments fork, not on this CDF method. Keep it as reference
(it shows the procedure and a validated skill patch), but the Project 4
submission must use this repository and `project4/PROMPT_SET.md`.
