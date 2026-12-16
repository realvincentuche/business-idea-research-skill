# Business Idea Research Skill

**Is your business idea worth pursuing in your target market, and can it make a sustainable profit?**

Give this open-source [Agent Skill](https://agentskills.io/specification) a business idea and a country or target market. It investigates local demand, what customers pay, competing alternatives and the costs of acquiring and serving customers. You get a recommendation, the evidence behind it and the assumptions most likely to change it.

[How it works](#how-it-works) · [15 parameters and weights](#the-15-parameter-viability-framework) · [Scoring and decisions](#scoring-and-decisions) · [Install](#install)

## How it works

1. **Check demand.** Identify the buyer, the problem and what customers already spend on alternatives. Look for evidence that they would switch and pay.
2. **Test profitability.** Estimate reachable demand, acquisition costs, delivery costs and cash needs. Calculate the price and volume required to break even under conservative, base and optimistic scenarios.
3. **Decide what to do next.** Evaluate [all 15 parameters](#the-15-parameter-viability-framework), look for reasons the idea could fail and recommend a course of action. The report explains what would change the verdict and how to test the most important uncertainty.

## Evaluate your idea

After [installation](#install), start with a prompt like this. Replace the bracketed text with your market.

> I want to offer a monthly bookkeeping service to independent retailers in [country]. Would this business be viable and sustainably profitable there? Research local competitors and prices, estimate how many paying clients I need to break even, and recommend whether to proceed.

An idea and a market are enough to start. If you know your proposed price, launch budget, customer segment or time horizon, include them. The agent uses the research tools and records available to it. If it cannot verify a critical input, it explains what is unknown and how to test it.

The same evaluation works for SaaS, AI products, marketplaces, e-commerce, digital and physical goods, subscriptions, services and conventional businesses.

## The 15-parameter viability framework

**Pain point severity and willingness to pay carry the most weight** because the business needs both a problem worth solving and a buyer willing to pay for the solution. The first column matches the [scorecard](business-idea-research/assets/viability-scorecard-template.md). The last column shows each factor's share of the score under the balanced default.

| # | Parameter | What the skill evaluates | Default weight |
|---:|---|---|---:|
| 1 | Pain point severity | How urgent, frequent or costly is the problem for the customer? | 15% |
| 2 | Willingness to pay | Do actual purchases show that buyers will pay a sustainable price? | 15% |
| 3 | Addressable market size | Can the business reach enough paying customers to cover costs and meet its goals? | 10% |
| 4 | Customer acquisition cost (CAC) | How much does it cost to win a new paying customer, including sales labour and marketing? | 6% |
| 5 | Customer churn and retention | How many customers stay, renew or buy again when the next opportunity arises? | 6% |
| 6 | Customer lifetime value (LTV) | How much does a customer contribute after variable costs and before acquisition costs over the assessed period? | 3% |
| 7 | LTV:CAC ratio | How many times does a customer's expected contribution cover the cost of winning that customer? | 4% |
| 8 | Usage or purchase frequency | How often do customers use or buy the product, and can a single purchase be enough? | 4% |
| 9 | Gross profit margin | What percentage of net revenue remains after direct production or delivery costs? | 9% |
| 10 | CAC payback period | How long does cumulative customer contribution take to recover acquisition costs? | 3% |
| 11 | Competitive advantage | Why would customers choose this offer, and how easily could competitors copy the advantage? | 7% |
| 12 | Organic growth potential | Can referrals and unpaid channels bring in new paying customers at a sustainable cost? | 4% |
| 13 | Revenue predictability | How reliably can the business forecast revenue given renewals, seasonality and dependence on major buyers? | 5% |
| 14 | Operational complexity | Can the team meet staffing, supply, compliance and delivery requirements? Easier operations score higher. | 5% |
| 15 | Scalability | Can revenue grow faster than costs as the business adds capacity? | 4% |
| | **Total** | | **100%** |

- [Detailed definitions, evidence requirements, warning signs and validation methods](business-idea-research/references/viability-parameters.md)
- [Scoring rules, weighting rationale and business model adjustments](business-idea-research/references/scoring-framework.md)
- [Financial formulas and a worked customer example](business-idea-research/references/financial-modelling.md)
- [Decision gates and verdict criteria](business-idea-research/references/decision-framework.md)

## Scoring and decisions

**Weights depend on the business model.** A subscription business relies on renewals. A one-time sale may need to recover acquisition costs on the first order. The skill chooses a profile before reviewing results and checks whether alternative weights change the conclusion. The balanced profile reduces double-counting by limiting six related metrics (rows 4–8 and 10) to 26% combined, down from 41% in the original profile.

**Missing evidence stays visible.** Each supported parameter receives a score or range from 0 to 10 and a separate confidence rating. Unknowns remain unscored and widen the overall range. If pain severity scores 8/10 and everything else is unknown, it contributes 12 points out of 100. The remaining 85 points are unresolved, so the report shows **12–97 with 15% of the weight assessed**.

The weights reflect commercial judgment. They have not been statistically calibrated against real business outcomes. A score of 80 does not mean an 80% chance of success.

**A high score cannot override a critical failure.** The skill checks six conditions independently of the total. The problem must matter, buyers must pay, unit economics must work, operations must be feasible and lawful, the accessible market must be large enough and acquisition must be sustainable. If every sale loses money even at the best feasible price, strong demand makes the loss worse. If costs are simply unknown, the next step is to measure them.

The report separates commercial viability, evidence confidence, financial sustainability, research completeness and execution risk. It concludes with **GO**, **CONDITIONAL GO**, **VALIDATION REQUIRED**, **PIVOT**, **NO-GO** or **INSUFFICIENT EVIDENCE**.

## Evidence and integrations

The agent investigates ten areas, follows important claims back to their sources and actively looks for contrary evidence. It checks local-language sources, public statistics, filings, procurement records, customers, competitors and substitutes where relevant. Multiple reports of one measurement count as one source.

The [evidence register](business-idea-research/assets/evidence-register-template.md) distinguishes verified primary evidence, reported commercial data, verified secondary evidence, benchmarks, proxies, calculated estimates, assumptions and unknowns. Store any history privately outside this repository. The skill works from supplied records alone.

The [tool comparison](business-idea-research/references/research-tools.md) covers Exa, GPT Researcher, SearXNG, Firecrawl, Browser Use, Tavily, Brave, OpenAlex, Crossref, MCP, public data and licensed sources. These are optional routes available through the host. No accounts, API keys or paid connectors are bundled. External actions, personal data collection and spending require appropriate authorization. Activity logs must distinguish access attempts from successful retrieval.

## Install

Use Git to download the repository, or extract the [source ZIP](https://github.com/realvincentuche/business-idea-research-skill/archive/refs/heads/main.zip) and open the extracted folder in your terminal. The Markdown skill works without Node.js. Only the optional calculators and tests require Node.js 20+.

```sh
git clone https://github.com/realvincentuche/business-idea-research-skill.git
cd business-idea-research-skill
```

Inspect [the skill](business-idea-research/SKILL.md) before enabling it. Run the following steps from the repository root, where you can see `LICENSE` and the `business-idea-research` folder.

### 1. Choose your agent

For a personal installation, run **one command** from the table in your terminal. Keep that terminal open for step 2.

|Agent|Windows · PowerShell|macOS · Zsh or Linux · Bash|
|---|---|---|
|[Codex](https://developers.openai.com/codex/skills/)|`$skills = Join-Path $HOME '.agents/skills'`|`skills="$HOME/.agents/skills"`|
|[Claude Code](https://code.claude.com/docs/en/skills)|`$skills = Join-Path $HOME '.claude/skills'`|`skills="$HOME/.claude/skills"`|
|[GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)|`$skills = Join-Path $HOME '.copilot/skills'`|`skills="$HOME/.copilot/skills"`|

For a project-only installation, copy the entire `business-idea-research` folder into the target project's `.agents/skills/` for Codex, `.claude/skills/` for Claude Code or `.github/skills/` for Copilot. Copy `LICENSE` into the installed folder and skip to step 3. For other compatible agents, use their documented skills location.

### 2. Copy and verify the files

The commands stop if the destination already exists. For upgrades, review the new files before replacing an existing installation. Keep private research outside the skill folder.

#### Windows · PowerShell

```powershell
& {
    $ErrorActionPreference = 'Stop'
    if (-not $skills) { throw 'Choose an agent in step 1 first.' }
    $target = Join-Path $skills 'business-idea-research'
    New-Item -ItemType Directory -Force -Path $skills | Out-Null
    New-Item -ItemType Directory -Path $target | Out-Null
    Copy-Item -Path ./business-idea-research/* -Destination $target -Recurse
    Copy-Item -LiteralPath ./LICENSE -Destination $target
    Get-Content -LiteralPath (Join-Path $target 'SKILL.md') -TotalCount 2
}
```

#### macOS (Zsh) and Linux (Bash)

Run this block once in the same terminal as step 1. Use Terminal with Zsh on macOS or a Bash terminal on Linux.

```sh
(
  set -e
  : "${skills:?Choose an agent in step 1 first}"
  target="$skills/business-idea-research"
  mkdir -p "$skills"
  mkdir "$target"
  cp -R business-idea-research/. "$target/"
  cp LICENSE "$target/"
  head -n 2 "$target/SKILL.md"
)
```

### 3. Check activation

The file check should print `---` followed by `name: business-idea-research`. Start a fresh agent session and try the evaluation prompt above.

- **Codex** — Prefix the prompt with `$business-idea-research`.
- **Claude Code** — Prefix the prompt with `/business-idea-research`.
- **GitHub Copilot** — Ask a skill-enabled Copilot client to use the `business-idea-research` skill for the evaluation.

If the agent cannot find the skill, check that `business-idea-research/SKILL.md` sits directly under its skills directory. You can also ask the agent to read that file and its linked references explicitly.

The skill uses portable Markdown and YAML without provider-specific tool grants. It follows the [Agent Skills format](https://agentskills.io/specification) and patterns reviewed in [OpenAI's plugin examples](https://github.com/openai/plugins) and [Anthropic's skill examples](https://github.com/anthropics/skills). Host paths and invocation conventions were reviewed on 2026-12-16. See [verification scope](tests/benchmark-results.md) for actual executions. Automatic activation, parallel work, scripts, networking, MCP and storage depend on the host.

## Advanced usage

- **Compare ideas** — Compare a delivery marketplace with a managed courier service in [country] over 12 months. Use the same capital limit and show the cash each would need.
- **Reassess a business** — Revisit my subscription business in [country] using the attached renewal records. Explain whether the new evidence changes your verdict. Work offline.
- **Discover opportunities** — If you want ideas, explicitly request discovery. For example, find underserved needs among independent retailers in [country], verify existing spending and investigate the two strongest candidates within 25 public requests.

|Depth|Useful decision|
|---|---|
|Quick screening|Is further investigation warranted?|
|Standard, default|Which commercial experiment is justified?|
|Deep|Can the operation support a build or expansion?|
|Investment-grade due diligence|Are the critical claims reconciled well enough to commit capital?|

Request compact, standard or comprehensive output. [Research modes](business-idea-research/references/research-methodology.md) set suggested request ceilings. A limited investigation remains labeled as such. Standard output follows the [21-section report](business-idea-research/assets/report-template.md).

## Examples and tests

Explore [one-time digital purchases](examples/one-off-digital/event-invitations.md), [small business receivables](examples/b2b-saas/receivables-management.md), [subscription economics](examples/b2b-saas/README.md), [marketplaces](examples/marketplace/README.md), [e-commerce](examples/ecommerce/README.md) and [service capacity](examples/service-business/README.md). See the [test cases](tests/test-cases.md) and [observed results](tests/benchmark-results.md) for what has been verified.

Optional local commands from the repository root use Node.js 20+ and its standard library. No package installation is needed.

```sh
node business-idea-research/scripts/evaluate.mjs model examples/b2b-saas/model.json
node business-idea-research/scripts/evaluate.mjs score examples/b2b-saas/score.json
node --test
```

## Limitations and contributions

The calculator models one finite customer cohort and produces sensitivity estimates or score bounds. It cannot verify evidence or make an investment decision. For overlapping cohorts, inventory, taxes, step costs and capital investment, use the [worksheet](business-idea-research/assets/financial-model-template.md). Seek qualified local review for material legal, tax and investment questions.

- [SKILL.md](business-idea-research/SKILL.md) is the entry point. [References](business-idea-research/references/) and [templates](business-idea-research/assets/) load on demand. [Scripts](business-idea-research/scripts/) are optional.
- [Contributing](CONTRIBUTING.md) explains how to propose a source, experiment, fix or regression. [Changelog](CHANGELOG.md) records releases.

Released under the [MIT License](LICENSE) to permit reuse, modification and commercial distribution with attribution and the licence notice. Third-party content, data and service terms remain separate.
