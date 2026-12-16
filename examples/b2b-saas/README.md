# Synthetic subscription cohort

Run the commands from repository root.

```sh
node business-idea-research/scripts/evaluate.mjs model examples/b2b-saas/model.json
node business-idea-research/scripts/evaluate.mjs score examples/b2b-saas/score.json
```

S1 is a synthetic acquisition ledger with 900 total spend, 200 leads and 30 first payers. S2 is a hypothetical management hurdle of 30 per new buyer with modest flexibility for stronger cohorts. The sample score file demonstrates interval arithmetic for this single row only. A reviewer places CAC at 5–7 with medium confidence due to unknown channel saturation. Revisit the hurdle once retention is observed. All other rows remain blank in this calculator demonstration.

The model uses currency units and monthly periods. All inputs beyond S1 are explicit analyst assumptions in the JSON, including 20% base churn, delayed collections and fixed overhead. Conservative combines poorer conversion, higher churn and direct cost. Optimistic reverses those pressures. Run sensitivity separately from these joint changes.

**VALIDATION REQUIRED.** Base operating profit is 1,692, yet first-month funding falls short by 700. The modeled 4.88 ratio depends on unobserved survival. Verify renewal cohorts and negotiate collection timing before expansion. The financial reference works the base case by hand.
