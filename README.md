# Business Idea Research Skill

**Is your business idea worth pursuing in your target market, and can it make a sustainable profit?**

Give this open-source [Agent Skill](https://agentskills.io/specification) a business idea and a country or target market. It investigates local demand, what customers pay, competing alternatives and the costs of acquiring and serving customers. You get a recommendation, the evidence behind it and the assumptions most likely to change it.

## Evaluate your idea

After [installation](#install), start with a prompt like this. Replace the bracketed text with your market.

> I want to offer a monthly bookkeeping service to independent retailers in [country]. Would this business be viable and sustainably profitable there? Research local competitors and prices, estimate how many paying clients I need to break even, and recommend whether to proceed.

An idea and a market are enough to start. If you know your proposed price, launch budget, customer segment or time horizon, include them. The agent uses the research tools and records available to it. If it cannot verify a critical input, it explains what is unknown and how to test it.

The report answers three questions.

- **Will people pay?** Which buyers have this problem, what do they spend today and why might they switch?
- **Can the business make money?** What do acquisition, delivery and overhead cost? What price, volume and cash reserves would the business need?
- **What should you do next?** Get a verdict, the strongest case against it and the lowest-cost test that could change it.

The same evaluation works for SaaS, AI products, marketplaces, e-commerce, digital and physical goods, subscriptions, services and conventional businesses.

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

## Other ways to use the skill

- **Compare ideas** — Compare a delivery marketplace with a managed courier service in [country] over 12 months. Use the same capital limit and show the cash each would need.
- **Reassess a business** — Revisit my subscription business in [country] using the attached renewal records. Explain whether the new evidence changes your verdict. Work offline.
- **Discover opportunities** — If you want ideas, explicitly request discovery. For example, find underserved needs among independent retailers in [country], verify existing spending and investigate the two strongest candidates within 25 public requests.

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
- [Examples](examples/) cover [one-time digital purchases](examples/one-off-digital/event-invitations.md), [small business receivables](examples/b2b-saas/receivables-management.md), consumer AI, B2B subscriptions, marketplace settlement, e-commerce and labour capacity.
- [Tests](tests/) include automated calculations, offline behavioral cases, a rubric and [observed results](tests/benchmark-results.md).
- [Contributing](CONTRIBUTING.md) explains how to propose a source, experiment, fix or regression. [Changelog](CHANGELOG.md) records releases.

Released under the [MIT License](LICENSE) to permit reuse, modification and commercial distribution with attribution and the licence notice. Third-party content, data and service terms remain separate.
