# Financial modelling

Use the [model sheet](../assets/financial-model-template.md). Define currency, accounting period, unit, payer, cohort vintage, forecast horizon, collection timing, target return and source IDs. One cost belongs in one line only. Keep tax and accounting treatment provisional until local verification. Unknown is not zero.

## From sale to profit

1. Bookings are contract commitments. Recognize revenue as performance is delivered under the applicable policy. Separate invoices, cash received, deferred amounts, refunds, discounts and indirect taxes collected on behalf of authorities. Net revenue here excludes pass-through tax and reversals. Document whether delivery fees are revenue.
2. For an agency marketplace, GMV is the underlying transaction value. Platform revenue is earned commission on eligible GMV plus earned fees, net of rebates. Verify principal versus agent treatment. Model payment fees on the amount actually processed, seller settlements, fraud and subsidies. E.g. synthetic 10,000 GMV × 8% yields 800 commission. Processing at 3% of GMV costs 300, leaving 500 before other costs.
3. COGS covers direct delivery under a stated policy. Include materials, freight, spoilage, direct labour, hosting, inference per completed job including retries and direct support where applicable. Gross profit = net revenue − COGS. Gross margin = gross profit / net revenue. Show unused capacity and returns separately where relevant.
4. Subtract remaining volume-linked payment fees, fulfilment, support, chargebacks and commissions for **pre-acquisition contribution**. Contribution margin = contribution / net revenue. Post-acquisition contribution subtracts acquisition spend once. Avoid counting sales commissions twice.
5. Operating profit = contribution − acquisition expense − remaining operating expenses including overhead, fixed payroll, rent, insurance, depreciation, fixed infrastructure and ongoing marketing. Include fair owner pay in an economic view. Bridge to net profit via financing, non-operating items and applicable income tax. Do not apply a generic tax percentage to revenue.
6. Working capital here = receivables + inventory + other operating current assets − payables − other operating current liabilities. An increase uses cash. Operating cash approximation = net income + noncash expenses − change in operating working capital adjusted for local cash classifications. Alternatively schedule actual collections and payments directly, never both. Deduct capital expenditure, add financing inflows and deduct repayments to get ending cash change.
7. Required starting liquidity = maximum cumulative unfunded deficit including setup and intra-period payment peaks plus safety reserve. Additional capital = excess over available cash. Runway ends at first uncovered obligation. Cash / constant positive monthly burn is only a stable-burn approximation. Cash ROI = (distributions + realizable ending equity value − invested cash) / invested cash over a named period. Show liquidation assumptions and avoid counting retained cash twice. Compare discounted cash flows and opportunity cost for long horizons.

## Customer economics and thresholds

For accounting context, check [IFRS 15 on revenue](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/), [IAS 7 on cash flows](https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/) and the [SBA break-even guide](https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point). Confirm which rules apply locally.

Use [acquisition](customer-acquisition.md) and [retention](retention-and-churn.md). Let u_t be paid units per **original payer** at age t, already including attrition. For subscriptions multiply survival by units per survivor. For transactions use observed orders per original buyer by age. Never apply survival twice.

- Revenue LTV through H = sum(u_t × net price_t). Gross-profit LTV subtracts corresponding direct costs. Contribution LTV V subtracts all variable servicing costs before acquisition. For discounted values divide each term by (1 + period discount rate)^t. Label which LTV, horizon and cohort every ratio uses.
- LTV:CAC = V / matched loaded CAC. Undefined with zero CAC. Economic payback is first age when cumulative contribution covers CAC. Check subsequent reversals. Cash payback uses actual collections less payouts. Report unrecovered by H where applicable.
- Single-cohort hurdle with N acquired buyers, acquisition spend A, fixed costs F over H and target operating profit T gives profit = N × V − A − F. Maximum CAC = V − (F + T) / N. A negative ceiling means even zero acquisition cost falls short. At constant CAC c, minimum buyers = ceiling((F + T) / (V − c)) if V > c. Set T = 0 for break-even. For fixed A use (F + A + T) / V instead. Check capacity steps and market bounds.
- For L eligible leads at fixed spend, required paid conversion = (A + F + T) / (L × V). Above 100% is infeasible. With U total units per buyer, variable cost k per unit, refund fraction r and proportional fee f on list price, minimum list price = (k + (A + F + T) / (N × U)) / (1 − r − f). Use only positive denominators and re-test demand at this price.
- For two periods with contribution m per active period, required second-period survival = (c + (F + T)/N) / m − 1, floored at zero. Above one is infeasible. For longer periods solve the finite survival sum at the target, testing zero and full retention first. With irregular purchases solve required cumulative orders instead.
- For a continuing operation sum overlapping new and surviving cohorts by calendar month, charge common overhead once, and recalculate marginal cost, replenishment, receivables and capacity at each step. A profitable first cohort alone does not prove a sustainable business.

**Worked synthetic cohort.** 200 leads × 15% = 30 new buyers, A = 900, three months, monthly price 100, direct cost 30, other variable cost 10, no fees or refunds, 20% monthly churn, fixed 600/month. Expected units per original payer = 1 + 0.8 + 0.64 = 2.44. Revenue LTV 244, gross-profit LTV 170.80, V 146.40, CAC 30, ratio 4.88, first-month recovery. Revenue 7,320, gross profit 5,124, operating profit 1,692. At target zero the CAC ceiling is 86.40, required conversion about 9.22%, minimum price about 76.89 and break-even 16 buyers at constant CAC. With collections delayed one month the first month requires 900 + 600 + 30 × 40 = 2,700 in cash before any receipts.

## Scenarios, sensitivity and local calculator

Preserve the original input set for reruns. Prefer observed low, central and high values from comparable cohorts over invented bands. When those are missing, anchor at least one stress to the failure threshold, label added values as analyst choices and show why they discriminate. For example, if media alone consumes price at 2.5% conversion, include a case below 2.5%. Keep scenario inputs fixed across repeat runs unless new evidence or a changed objective justifies a documented revision.

Build coherent conservative, base and optimistic cases. Document sources or explicit assumptions per field and correlations (price vs conversion, churn vs usage, FX vs landed cost). A forecast without credible inputs remains illustrative. Stress one driver at a time around the same base, holding a clearly stated quantity fixed. Rank absolute profit changes, then stress jointly at credible bounds and check gate reversals. Vary CAC, conversion, price, churn, purchase frequency, customer volume, overhead and gross margin. Use order schedules instead of churn for non-subscriptions.

Run `node scripts/evaluate.mjs model file.json` from the skill directory. Supply one complete case object for each of `conservative`, `base`, `optimistic`. All amounts use one currency. All fields are required except the mutually exclusive purchase paths. Rates are fractions. The script is a finite single-cohort operating screen, using expected fractional buyers. It does not forecast ongoing cohorts, step costs, taxes, discounting, inventory, capital expenditure, residual value or financing. Build those separately in the sheet.

```json
{
  "months": 3, "leads": 200, "conversion": 0.15, "spend": 900,
  "price": 100, "refund": 0, "fee": 0, "direct": 30, "variable": 10,
  "fixed": 600, "churn": 0.2, "frequency": 1,
  "cash": 2000, "lag": 1, "target": 0
}
```

Spend is fully loaded upfront acquisition. Price is pre-refund per unit, fee is charged on original price, direct and variable are per attempted unit and unrecovered on refund. Fixed is monthly cash overhead. Cash is starting liquidity and lag is whole months to receive net sales. Monthly netting can understate intra-month needs. Replace churn and frequency together with `"orders":[1,0,0.2]` for expected units by month per original payer. Target is total desired operating profit. Null outputs mean undefined, infeasible denominator or no observed recovery by horizon. Examine ratios above one and negative CAC ceilings as explicit warnings.

Automatic sensitivity changes one input by 10% relatively, rates capped at one, and stresses gross margin by five percentage points via direct cost, capped at zero direct cost. CAC changes spend at fixed conversions. Volume changes leads and spend together at fixed CAC. Conversion changes buyers at fixed spend. Transaction frequency scales the whole order path as a units stress. Zero baselines may show no movement, so add realistic absolute shocks manually. Outputs use floating-point estimates, unsuitable for posting accounting entries.
