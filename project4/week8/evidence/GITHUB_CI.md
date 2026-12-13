# GitHub CI evidence before the API key is supplied

- Repository: https://github.com/AbdallaShaker/Concurrent-Design_O
- CI workflow commit: `b263e7721fd4edae0d8a64e1e5efbbe5a0112fdd`
- CD workflow commit: `41373b035466650bc03e2df7eb8393f33cd7caed`
- Missing-secret check commit: `5282b3c8b8a97f14275634fcfd1846ace0e8cb74`
- Observed CI run: https://github.com/AbdallaShaker/Concurrent-Design_O/actions/runs/49047958289
- Result: `build` failed at "Check OML secret"; lint, validation and reasoning were skipped.

This is an environment setup failure, not one of the required deliberate lint/validation/reasoning failures. Do not count it among the four release-branch gate commits. After the course key is set as a GitHub Actions secret, rerun CI and require a green baseline before protecting `main`.
The initial setup failure was resolved when the repository secret was added. The new baseline passed. See [the final run table](../FINAL_REPORT.md).
