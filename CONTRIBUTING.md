# Contributing

Open an issue with a reproducible decision error or submit a focused pull request. Explain the earlier behavior, affected model and geography, expected improvement and trade-offs. Use only synthetic or redistributable material. Never post private customer records, restricted exports, credentials, session logs or unredacted business data.

- For sources, include an accessible primary URL, as-of date, measurement window, sample, metric definition, limitations and licence considerations. Recheck provider prices and permissions before editing the tool table.
- For methodology, show a case that changes the decision. Preserve all 15 rows, the original weights and explicit uncertainty handling. Document correlated metrics and retest affected examples.
- For code, keep execution offline and optional. Prefer the Node standard library. Add a hand-calculated example and regression test. Test invalid and missing values as well as ordinary inputs.
- For skill changes, keep only routing and essential constraints in the entry point. Keep links inside the installable directory. Update templates, README and changelog where appropriate.

Run `node --test` from the root with Node.js 20+. When available, run `skills-ref validate business-idea-research` with the [reference library](https://github.com/agentskills/agentskills/tree/main/skills-ref). Replay relevant [cases](tests/test-cases.md) without revealing expected answers to the evaluator. Apply the [rubric](tests/evaluation-rubric.md), disclose failed attempts and distinguish automated checks, manual review and agent runs. Never replace an actual result with an expected result.

Contributions are provided under the project's [MIT licence](LICENSE). Credit earlier work and confirm the right to contribute it.
