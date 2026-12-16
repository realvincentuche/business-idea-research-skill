# Scoring without imputation

## Establish the comparison

Choose profile before reviewing outcomes. In parameter order, weights in percentage points are

- Original `[12,12,7,9,8,6,8,5,7,5,6,5,4,3,3]`.
- Balanced default `[15,15,10,6,6,3,4,4,9,3,7,4,5,5,4]`.

Both total 100. IDs 4, 5, 6, 7, 8 and 10 often reuse the same purchase and cost history. The original grants them 41 points. Balanced caps their combined influence at 26 and moves attention toward buyer need, payment, accessible demand, fulfilment and execution. Assess distinct questions (channel feasibility, durability, value magnitude, return, cadence and timing). Label shared inputs. A calculated ratio adds no independent corroboration. If a row offers no distinct evidence or interpretation, leave it unscored. Never move its weight to observed rows after seeing results.

Optional sector adjustments to balanced, in percentage points. These are reasoned priors based on cost structure, without predictive calibration. Keep both original and chosen results for sensitive decisions.

|Profile|Transfers by ID|Why|
|---|---|---|
|Subscription|8 → 5 transfer 2, 3 → 13 transfer 2|Renewal and contracted revenue dominate repeated usage counts|
|One-off digital|5 → 9 transfer 4, 6 → 4 transfer 2|First-sale margin and distribution must carry the sale|
|Marketplace|6 → 14 transfer 2, 13 → 11 transfer 2|Liquidity, trust and fulfilment constrain both sides|
|Inventory|7 → 10 transfer 2, 12 → 14 transfer 2|Cash cycle and fulfilment dominate stock risk|
|Service|15 → 14 transfer 2, 7 → 9 transfer 2|Staffing and job margins constrain capacity|

Test rank and verdict under the original, balanced and appropriate sector profile. As a dependency stress, remove the derived rows 6, 7 and 10 from evidence support while preserving their uncertainty. If ranking moves, explain reliance on shared inputs and avoid declaring a robust winner.

## Score only supported performance

Set a feasible hurdle and downside before reading evidence. For each row anchor 0 to demonstrated failure, 2 to material shortfall, 5 to just meeting the hurdle, 8 to meaningful headroom under realistic stress and 10 to exceptional resilience across observed conditions. Interpolate only with reasons. Use an interval [low, high] for plausible conflicting readings. Equal endpoints mean a single supported judgment. Avoid false precision. Low complexity earns a high score.

Rate confidence separately. High requires directly applicable measured outcomes with independent corroboration or reconciled records. Medium requires a relevant measurement with bounded limitations. Low denotes weak transfer or unresolved measurement risk. Neither assumptions nor proxy-only or generic peer data score a venture outcome. Calculations need supported inputs. Prefer unknown to an invented neutral value. Unknown means no score and no confidence.

For weights w summing to 100 and scores on 0–10, report on 0–100

- lower = sum(w × low) / 10 across supported rows.
- upper = sum(w × high) / 10 across supported rows + unknown weight.
- scored weight = 100 minus unknown weight. Report high, medium and low weight separately. No conditional average is the overall score. Bounds describe missing-data extremes, not probabilities.

Example with only ID 1 supported at 8–9 under balanced yields 12–98.5, 15% scored weight. All unknown yields 0–100 and no point estimate. A narrower interval does not imply reliable evidence. Use [decision rules](decision-framework.md) independently.

Model choice matters even with the same observations. Suppose the only supported rows are 5 at 2 and 9 at 8. Original gives 7.2–92.2, balanced 8.4–93.4, one-off digital 10.8–95.8 and subscription 8.8–91.8. Each profile preserves the unsupported weight. The first-sale model puts more emphasis on delivery margin and the subscription model on retaining buyers. These overlapping intervals support no confident ranking.

## Optional calculator

Run `node scripts/evaluate.mjs score file.json` from the skill directory. Supply `weights` (15 positive numbers totaling 100) and `rows` (15 positions in order). Each row is `null` for unknown or an object such as `{"low":6,"high":8,"confidence":"medium","evidence":["E4"]}`. The register and human judgment determine relevance and independence. The command computes bounds and confidence weights only. It cannot issue a verdict.
