# Cohort survival and repeat demand

Freeze a start cohort, qualifying paid activity, grace period, currency, observation window and reactivation policy. Track cohort age separately from calendar time. Exclude new accounts from renewal numerators. Report who has had time to renew and how censoring affects estimates.

- Customer retention = starting customers still paying at end / starting customers. Customer churn = lost starting customers / starting customers. These complement only under consistent end-state definitions.
- Gross revenue churn = (lost recurring revenue + contractions) / opening recurring revenue. Gross revenue retention (GRR) = 1 − gross revenue churn. Net revenue retention (NRR) adds expansion from the same cohort divided by opening revenue. Exclude new logos. State treatment of FX, late payment and reactivation.
- Repeat purchase rate by horizon = distinct first buyers with another settled purchase by that age / eligible first buyers with full observation. Also track purchase counts per original buyer, intervals, returns and reorders conditional on genuine opportunities. Distinguish referrals to other payers.
- Expected active periods through H = sum of survival probabilities from age 0 to H−1. Use observed cohorts or a justified survival curve with censored records. Constant period churn q gives survival (1−q)^t only under stable conditions. An unlimited 1/q lifetime needs sustained positive stationary churn and comparable cohorts. Avoid it for immature, seasonal or irregular purchases.

**Synthetic example.** Of 100 opening accounts, 90 remain. Opening revenue 10,000 loses 800 to exits and 200 to downgrades while expansions add 1,500. Customer retention is 90%, churn 10%, GRR 90%, NRR 105%. Separately, 12 reorders by eight of 40 mature first buyers give 20% repeat, not 30%. For one-off events stress no repeat, then measure organizers and planners separately. Do not infer churn from inactivity between occasions.
