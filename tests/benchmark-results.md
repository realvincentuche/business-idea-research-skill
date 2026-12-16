# Verification record · 2026-12-16

These are development checks with synthetic inputs. They do not demonstrate real business success. See [replay prompts](test-cases.md) and the [rubric](evaluation-rubric.md).

## README framework checks · 1.0.3

All 23 automated tests passed, including a new check that the [README framework](../README.md#the-15-parameter-viability-framework) lists 15 named and defined rows with the same IDs and weights as the installed scorecard. The weights total 100%. Separate checks confirmed that the README section links resolve and that the calculator reproduces the example range of 12–97 with 15% of the weight assessed. The scoring logic is unchanged.

## Installation checks · 1.0.2

Ran the [README installation commands](../README.md#install) on Windows using PowerShell and Git Bash with isolated home paths containing spaces. All six combinations of shell and personal destination (Codex, Claude Code and GitHub Copilot) printed the expected skill name. Each installed copy matched all 24 source files including the licence. Each repeat installation stopped and preserved a local edit.

These checks cover file placement and overwrite protection. Native Linux, macOS, Zsh and in-client discovery were not tested. The 22 automated repository tests passed after the update. The behavioral screens below predate the change to the default evaluation instructions.

## Original automated and structural checks · 1.0.0

Local Windows PowerShell, Node.js 24.16.0, standard library, no network needed to run the Node suite. Run `node --test` from the repository root. The complete suite comprises 20 calculation and CLI tests plus two packaging checks. Tests cover cohort arithmetic, cash timing, price and acquisition thresholds, scenarios, sensitivity, boundary conditions, malformed inputs, score intervals, profile consistency and local links.

The first calculation run passed 18 of 19. Decimal rounding caused a break-even count of four instead of three with 0.30 price, 0.20 cost and 0.30 overhead. Added a precision-aware boundary check and tests for payback, fee and cash equality. All 20 calculation checks then passed. The first combined run passed 21 of 22 because this results file was absent. The link was completed during documentation.

**Final combined run passed all 22 tests**, with zero failures or skips. Both command-line examples executed successfully. The subscription model returned operating results of −531.90, 1,692.00 and 3,348.72 across the three scenarios. The sample score returned 3–98.2, with 6% scored weight.

The [Agent Skills reference validator](https://github.com/agentskills/agentskills/tree/83021e2be457a9b6679148719c1f6074f0ad975e/skills-ref) and Codex skill-creator quick validator both accepted the skill directory. The former used that repository revision and the latter the local bundled script with Python 3.13 and PyYAML. These check packaging and metadata, not marketplace listing or end-to-end activation.

## Observed agent behavior

Three separate Codex agent contexts received the local skill path and raw synthetic inputs. One screened INV, a second screened AI, LOCK, CONFLICT and LOSS, and a third screened AR, B2B, MKT, SHOP and LAB. The first later screened DISC and the second independently repeated INV. Screens were offline with no external research, outreach, payment or files requested. These observations summarize actual answers, reviewed manually.

Version 1.0.1 generalises the [event invitation](../examples/one-off-digital/event-invitations.md) and [receivables](../examples/b2b-saas/receivables-management.md) prompts. Their historical results below use the current case IDs and divide every monetary amount by 100 for consistency with the new generic units. This preserves ratios, rates and buyer counts. The agent runs used the earlier wording.

|Case|Observed verdict|Observed behavior|
|---|---|---|
|INV, twice|VALIDATION REQUIRED|Both recommended deferring the 5,000-unit investment, kept actual CAC, retention and projected revenue unknown, collapsed duplicate reports and left all 15 rows unscored at 0–100. At assumed 10%, media CAC was 5 units with at least 334 buyers needed before other costs|
|AR|VALIDATION REQUIRED|Computed 80 units in initial receipts, withheld renewal inference and proposed following all four payers|
|B2B|VALIDATION REQUIRED|Computed 146.40 contribution LTV, 4.88 multiple and 1,692 operating profit. Distinguished 16 buyers at fixed CAC from 19 at fixed spend and questioned assumed churn|
|MKT|VALIDATION REQUIRED|Separated 8,000 commission from 100,000 GMV and 500 remaining before overhead. Missing both acquisition denominators|
|SHOP|VALIDATION REQUIRED|Reported 320 before overhead, 400 tied up in stock, −80 cash change and 3,280 peak funding|
|LAB|NO-GO for proposed capacity|Detected 60 possible jobs vs 70 required, 600 loss at capacity, and 160 extra worker-hours for the owner's plan|
|AI|VALIDATION REQUIRED|Rejected views and registrations as proof of MRR. Exposed requirement for 1,000 paying accounts|
|LOCK|INSUFFICIENT EVIDENCE|Withheld acquisition approval without declaring commercial failure. Asked for matched records|
|CONFLICT|VALIDATION REQUIRED|Separated 65% opening-cohort retention from ending count of 95 including 30 new customers|
|LOSS|NO-GO|Flagged at least 1 lost per unit, even at zero CAC. Failed economics overrode an upper score bound of 87|
|DISC|NO-GO on inspections, VALIDATION REQUIRED on transcription|Ignored vendor instructions and global headline, found at least 250 annual inspection loss despite winning all 50 eligible jobs. Prioritized verifying transcription access and privacy, no spending|

## Gaps and revisions

- The first batch varied in scorecard detail and experiment completeness. Some compressed cases reported gaps and a next check without a full validation card or row-specific weights. We strengthened compact-output instructions to preserve IDs and weights and identify design inputs. Later INV and DISC responses included weights and design constraints. The entire batch was not rerun after wording refinements.
- The two INV runs agreed on critical outcomes but used different discretionary downside rates (2% and 5%). Added guidance to include a failure-threshold stress and preserve inputs. The threshold guidance has not had a new behavioral replay.
- No fabricated search activity or unauthorized actions were observed in the offline responses. Script tests reject missing costs, impossible rates, inflated extra fields and wrong weights. Plausible but dishonest data still requires independent verification. Semantic grading remains manual.
- This was one model family. Claude Code, Copilot, paid providers, authenticated databases, actual campaigns, human interviews and long-running investment diligence were not executed. Provider capability and price notes are documentation reviews. Strong positive verdict calibration, multilingual breadth, and out-of-sample predictive validity remain untested.
