# Project 4: Week 8 capstone release

This folder tracks the Week 8 component of the cumulative Project 4. The course requires a verified `v1.0.0` release, not just local files. The instructions are [Week 8](https://github.com/modelware/sie-502/blob/main/instructions/Week8.md).

## Repository and model

- Methodology repository: https://github.com/AbdallaShaker/Concurrent-Design_O
- Consumer repository: https://github.com/AbdallaShaker/CDF-Example
- Render input: `src/model/md`
- Render bundle: `src/model/oml/cdf.example/mission-analysis/bundle.oml`
- Generated site path: `build/web`
- Intended Pages URL: https://abdallashaker.github.io/Concurrent-Design_O/

## Release evidence

Fill this table from observed GitHub and OML results. A local prediction is not CI or deployment evidence.

| Item | Evidence |
| --- | --- |
| Actions secret `OML_PLATFORM_API_KEY` (name only) | Pending: user has not received or set the course-provided key |
| CI workflow | `.github/workflows/ci.yml` |
| CD workflow | `.github/workflows/cd.yml` |
| Local lint / validate / reason | Passed 13 December 2026; see `evidence/LOCAL_VERIFICATION.md` |
| Local render | 64 pages generated; browser inspection pending |
| Green main-branch CI run | Pending; [run 49047958289](https://github.com/AbdallaShaker/Concurrent-Design_O/actions/runs/49047958289) failed at missing-secret check |
| Active `protect-main` ruleset screenshot | Pending |
| Rejected direct push screenshot | Pending |
| Release PR URL | Pending |
| Lint-failing commit and CI screenshot | Pending |
| Validate-failing commit and CI screenshot | Pending |
| Reason-failing commit and CI screenshot | Pending |
| Passing repair commit and CI screenshot | Pending |
| Review comment and merged PR screenshots | Pending |
| `v1.0.0` merge commit and release URL | Pending |
| CD run and live Pages screenshots | Pending |

## Required order

1. Set `OML_PLATFORM_API_KEY` in repository Actions secrets. Never write its value to this repository or screenshots.
2. Run `oml lint`, `oml validate --only`, `oml reason --only`, and `oml render`; inspect `build/web/index.html`.
3. Push CI and CD to `main` before protection; verify the green CI run. Set Pages source to GitHub Actions and allow tags `v*.*.*` in the `github-pages` environment.
4. Create an active `protect-main` ruleset: default branch, no bypass, reject deletion and force pushes, pull request required with zero approvals, and required `build` check. Test and capture a rejected direct push without keeping the test edit.
5. Create `release-1.0.0`. Push separate lint, validation, reasoning and repair commits, observing each corresponding CI result on one PR. The first three deliberately fail exactly one gate. Review the diff, leave a review comment, and merge only the passing PR.
6. Tag the merge commit `v1.0.0`, publish the GitHub release, and verify CD and Pages.
7. Add the release and live-site badges through a separate `readme-pages` PR after the tag. Update `FINAL_REPORT.md` with evidence linked to the tag and the real commit. Submit one Project 4 document covering Weeks 6–8.

The deliberate failing commits are demonstration history on the feature branch. The released model must pass every gate. Do not claim screenshots, secret setup, GitHub rules, CI or Pages based on configuration files alone.
## Module 8 demo cross-check

| Demo time | Application to the CDF release |
| --- | --- |
| 00:46–01:29 | Instructor supplies the secret separately. Capture its name only. |
| 01:36–03:02 | Verify Pages uses Actions and protect-main targets the default branch. Capture the rule and rejected push. |
| 03:16–09:37 | CI checks main and PRs. CD renders build/web on version tags. Check both jobs and the site. |
| 09:45–13:43 | Branch release-1.0.0 starts at 5282b3c. Integrate the reviewed evidence on main and fast-forward this branch before the four demonstrations. Capture each check separately. |
| 13:52–18:15 | Publish v1.0.0 after merge. Add release and site badges in a later PR. |
| 18:25–20:44 | Review the changes and comment before merging. Keep the four commit links. |
| 20:51–22:06 | Squash is optional advice. Follow the written merge-commit instruction for grading. |
| 22:12–23:47 | Release history is useful for audit. No additional registry publication is required. |
