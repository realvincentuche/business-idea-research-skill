# Business Idea Research Skill

An open-source [Agent Skill](https://agentskills.io/specification) for deciding whether to investigate, test, build, expand, pivot or stop a business idea. It helps distinguish an appealing pitch from a business that can acquire paying customers, deliver value and fund its obligations.

**Adequate research + adequate intelligence = better achievement of purpose.**

The most useful answer can be an unknown with a cheap way to resolve it. In the [Nigerian invitation example](examples/one-off-digital/nigerian-invitations.md), a rival's listed price, ad click cost and guest sharing cannot establish actual CAC, repeat purchasing or profitable demand. The screen identifies what to measure before risking the build budget.

## Install

Clone into a fresh directory. Inspect the skill before enabling it. The installable unit is [business-idea-research](business-idea-research/SKILL.md), one level below the repository root so its directory matches the declared name. Copy that directory intact into one supported skills location. Retain the MIT licence with distributed copies.

```sh
git clone https://github.com/realvincentuche/business-idea-research-skill.git
cd business-idea-research-skill
```

For personal Codex use on Windows with PowerShell, from the cloned repository

```powershell
$skills = Join-Path $HOME '.agents/skills'
$target = Join-Path $skills 'business-idea-research'
if (Test-Path -LiteralPath $target) { throw 'Review the existing installation first.' }
New-Item -ItemType Directory -Force -Path $skills | Out-Null
Copy-Item -LiteralPath ./business-idea-research -Destination $target -Recurse
Copy-Item -LiteralPath ./LICENSE -Destination $target
```

For a POSIX shell

```sh
skills="$HOME/.agents/skills"
mkdir -p "$skills" &&
  mkdir "$skills/business-idea-research" &&
  cp -R business-idea-research/. "$skills/business-idea-research/" &&
  cp LICENSE "$skills/business-idea-research/"
```

Choose the corresponding location for another host. Start a fresh session and check that the skill is discoverable. For upgrades, review changes in the checkout and replace only the files you installed. Keep private findings elsewhere.

|Host|Typical project location relative to the project root|Activation|
|---|---|---|
|[Codex](https://developers.openai.com/codex/skills/)|`.agents/skills/business-idea-research/`|Use `$business-idea-research` or a matching request|
|[Claude Code](https://code.claude.com/docs/en/skills)|`.claude/skills/business-idea-research/`|Use `/business-idea-research` or a matching request. Personal skills can use `$HOME/.claude/skills/`|
|[GitHub Copilot](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)|`.github/skills/business-idea-research/`|Describe the research task on a surface supporting agent skills|
|Other agents|Use the host's documented skill directory|If discovery is unavailable, explicitly ask the agent to read the entry point and linked files|

The skill uses portable Markdown and YAML without provider-specific tool grants. It follows the [Agent Skills format](https://agentskills.io/specification) and progressive disclosure patterns reviewed in [OpenAI's plugin examples](https://github.com/openai/plugins) and [Anthropic's skill examples](https://github.com/anthropics/skills). Host paths and invocation conventions were reviewed on 2026-12-16. See [verification scope](tests/benchmark-results.md) for actual executions. Automatic activation, parallel work, scripts, networking, MCP and storage are host dependent.

## Try it

- `$business-idea-research Screen a ₦2,000 one-time wedding invitation service in Nigeria. Separate posted prices, clicks, actual customer acquisition and repeat purchasing. No external spend.`
- `Discover underserved operating problems among independent retailers in Accra. Find existing spend, screen each candidate, then investigate the strongest two within 25 public requests.`
- `Compare a two-sided delivery marketplace with a managed courier service in Nairobi over 12 months. Use the same capital limit, challenge both and show cash requirements.`
- `Reassess the attached subscription cohort after this month's renewals. Reconcile the founder's retention claim and identify which decision changed. Work offline.`

Use for discovery, market gaps, investment and development decisions, pricing, acquisition, product-market fit, profitability and re-evaluation. Supports SaaS, AI, subscriptions, marketplaces, digital and physical products, e-commerce, services and conventional businesses. Specify country, buyer, currency, time horizon and investment at risk if known.

## What the agent does

1. Defines the transaction and decision. Maps the most consequential unknowns to primary records, independent checks and a bounded research plan.
2. Runs ten research streams, follows promising leads recursively and actively seeks contrary results. Reviews local-language sources, financial filings, public statistics, procurement, customers, competitors and substitutes as relevant.
3. Classifies each claim, records origins and dates, separates observed purchases from interest, and flags conflicting or inaccessible data. Repeated reporting of one measurement counts once.
4. Estimates accessible demand from buyers, frequency and price. Reconciles acquisition, cohorts, margins, break-even, owner labour and working capital. Stresses downside, base and upside with transparent assumptions.
5. Evaluates all 15 parameters. Unknown rows widen the score range. Six independent decision gates protect against a high score hiding a fatal constraint. Reports commercial viability, evidence confidence, sustainability, research completeness and execution risk separately.
6. Recommends **GO**, **CONDITIONAL GO**, **VALIDATION REQUIRED**, **PIVOT**, **NO-GO** or **INSUFFICIENT EVIDENCE**, with a reversal condition and next action.

|Depth|Useful decision|
|---|---|
|Quick screening|Is further investigation warranted?|
|Standard, default|Which commercial experiment is justified?|
|Deep|Can the operation support a build or expansion?|
|Investment-grade due diligence|Are the critical claims reconciled well enough to commit capital?|

Request compact, standard or comprehensive output. [Research modes](business-idea-research/references/research-methodology.md) set suggested request ceilings. A limited investigation remains labeled as such. Standard output follows the [21-section report](business-idea-research/assets/report-template.md).

## Evidence and integrations

The [evidence register](business-idea-research/assets/evidence-register-template.md) distinguishes verified primary evidence, reported commercial data, verified secondary evidence, benchmarks, proxies, calculated estimates, assumptions and unknowns. Store any history privately outside this repository. The skill works from supplied records alone.

The [tool comparison](business-idea-research/references/research-tools.md) covers Exa, GPT Researcher, SearXNG, Firecrawl, Browser Use, Tavily, Brave, OpenAlex, Crossref, MCP, public data and licensed sources. These are optional routes available through the host. No accounts, API keys or paid connectors are bundled. External actions, personal data collection and spending require appropriate authorization. Activity logs must distinguish access attempts from successful retrieval.

## Economics and tests

Read the [financial guide](business-idea-research/references/financial-modelling.md) for formulas, limitations and a worked cohort. The [weights and uncertainty guide](business-idea-research/references/scoring-framework.md) keeps the original 100-point profile and explains a balanced default and sector adjustments. The [decision gates](business-idea-research/references/decision-framework.md) take precedence over arithmetic.

Optional local commands from the repository root use Node.js 20+ and its standard library. No package installation is needed.

```sh
node business-idea-research/scripts/evaluate.mjs model examples/b2b-saas/model.json
node business-idea-research/scripts/evaluate.mjs score examples/b2b-saas/score.json
node --test
```

The calculator models one finite cohort and produces sensitivity deltas or score bounds. It cannot check evidence truth, make investment decisions or model an entire company automatically. For overlapping cohorts, inventory, taxes, step costs and capital investment use the [worksheet](business-idea-research/assets/financial-model-template.md). Unsupported score judgments must stay unknown. Neither the weights nor the verdicts have been calibrated against real business outcomes. Seek qualified local review for material legal, tax and investment questions.

## Repository map

- [SKILL.md](business-idea-research/SKILL.md) is the entry point. [References](business-idea-research/references/) and [templates](business-idea-research/assets/) load on demand. [Scripts](business-idea-research/scripts/) are optional.
- [Examples](examples/) cover invitations, merchant debt tracking, consumer AI, B2B subscriptions, marketplace settlement, e-commerce and labour capacity.
- [Tests](tests/) include automated calculations, offline behavioral cases, a rubric and [observed results](tests/benchmark-results.md).
- [Contributing](CONTRIBUTING.md) explains how to propose a source, experiment, fix or regression. [Changelog](CHANGELOG.md) records releases.

Released under the [MIT License](LICENSE) to permit reuse, modification and commercial distribution with attribution and the licence notice. Third-party content, data and service terms remain separate.
