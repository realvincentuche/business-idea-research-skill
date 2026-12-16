# Buy information before committing capital

For binomial decision thresholds see the [NIST Wilson interval method](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm). With x successes in n independent trials, p = x/n and z = 1.96, use (p + z²/(2n) ± z × sqrt(p(1−p)/n + z²/(4n²))) / (1 + z²/n) for an approximate 95% interval.

Design only. Obtain explicit approval for the specific audience, privacy terms, actions, spend cap, dates and stop rules before contacting anyone, collecting private information, placing orders or launching ads. No deceptive checkout or unauthorized payment. Define delivery and refund commitments. Minimize data, obtain informed consent and plan deletion.

Prioritize tests by potential to reverse a gate, expected reduction in uncertainty, cost and elapsed time. Start with existing aggregates. Use the [experiment card](../assets/validation-plan-template.md) for **each** selected design. Provide actual estimated budget in local currency or a cost expression with missing quotes, sample, duration and thresholds. Do not promise results.

|Test|Design and useful denominator|Bias or limitation|
|---|---|---|
|Customer and competitor customer interviews|Recruit recent buyers, nonbuyers, churners and switchers independently. Reconstruct the last purchase and ask for voluntarily redacted proof|Recall, recruiter and politeness bias. Stop discovery after repeated themes across strata, never infer prevalence|
|Structured survey|Pilot neutral questions on last spend. Sample from a defined frame and weight by segment where justified|Nonresponse and hypothetical intent. Compare respondent mix to frame|
|Landing page|Randomize message on comparable traffic. Count unique eligible visitors and deliberate next steps|Clicks show interest. Disclose availability|
|Pricing experiment|Randomize fair, fulfillable offers, compare realized contribution per eligible exposure after refunds|Channel mix, seasonality and selection. Hold delivery terms constant|
|Paid advertising and channel test|Separate spend and first settled buyers by channel, with holdout or matched region|Attribution overlap and delayed conversion. Include labour|
|Preorder|Transparent terms, delivery date and refunds. Track deposits and retained orders after cancellation window|Novelty and cancellations. Verify ability to deliver before launch|
|Paid pilot and concierge MVP|Charge agreed terms, log operator time, delivery failures and renewal commitments|Founder-led service may hide automation costs or unsustainable effort|
|Retention cohort and repeat tracking|Lock identity and eligibility. Observe a full renewal or next genuine occasion|Right censoring, holidays and survivorship. Track lost and refunded accounts|
|Referral test|Randomize invitations or incentives by independent group. Count incremental first payers net of reward costs|Spillover and cannibalized organic traffic|

For a proportion with desired margin e, rough independent sample n = ceiling(1.96² × p × (1−p) / e²) at 95% confidence, with p = 0.5 for a conservative planning variance. Adjust for clustering, attrition and multiple comparisons. For A/B tests specify minimum commercially important effect, power, significance and baseline before launch. Use exact or Wilson intervals for sparse outcomes. Set an inconclusive zone. Avoid repeated peeking or generalizing small convenience samples.

**Hypothetical card.** Test whether one-off buyers can be acquired within a 1,000 currency-unit CAC ceiling. After authorization, offer one deliverable at fixed terms to 400 independently eligible prospects in one channel over 14 days plus the refund window. Budget at most 20,000 including labour. At full spend the hurdle is 20/400 = 5% settled first purchases. Pass if the lower 95% Wilson bound exceeds 5% and actual loaded CAC and service margin meet the ceiling. Fail this channel if the upper bound is below 5% at full spend. Otherwise inconclusive. Record spend, eligible count, unique settlements, refunds, costs and time. Stop for cap, safety or delivery failure. The sample is a capped pilot, not guaranteed power. Check channel selection and holiday effects. This cannot establish repeat purchases.
