# Sales tools, built in the field with AI

[![tests](https://github.com/goncalves-jonathan/portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/goncalves-jonathan/portfolio/actions/workflows/tests.yml)

I'm a salesperson who builds the tools my team uses every day. This repository is a portfolio of **interactive demos** that mirror tools I designed, built and run in production — rebuilt here on **made-up data** so anyone can click around safely.

**▶ Live site:** [goncalves-jonathan.github.io/portfolio](https://goncalves-jonathan.github.io/portfolio/) · **Start with the 2-minute guided tour** on the home page.

| Demo | The pain it removes | What it shows |
|---|---|---|
| **A quote the customer adjusts and signs** | PDF ping-pong, signatures that drag on, a CRM updated by hand | Customer journey, CRM automation, retry-safe deals |
| **Prospecting desk** | Mornings spent building call lists, generic follow-ups | AI with guardrails, explainable scoring, sales workflow |
| **Trade-show app** | Wi-Fi drops, lost business cards, leads reaching the CRM a week late | Offline-first app, data quality, human review |
| **Sales dashboard** | Recurring revenue rebuilt by hand, CRM and billing never matching | Data reconciliation, business rules, dashboards |
| **Living catalogue** | A PDF nobody reads, prices that depend on the delivery area | Front-end craft, animation, lead signals |
| **One hub for the whole team** | Ten screens, the same number counted four ways | Product thinking, data consistency, change management |
| **An assistant that learns** | Repeated questions, chatbots that invent answers | Applied AI, human in the loop, guardrails |
| **From quote to customer account** | Details retyped after every signature, a supplier site with no API | Automation without an API, idempotency, no silent failure |
| **Onboarding academy** | New hires learning by shadowing, the same questions for every newcomer | Training design, AI enablement, figures read from the tools |
| **How I work with AI agents** | Long AI chats that drift, agents that say "fixed" too soon | Agentic workflows, hooks, tests that fail first, audits |

Each demo page has a **“Behind the scenes”** panel showing what the tool does in the background (CRM updates, team chat, tasks), and a folded **“Full story, 2 min”** section: why I built it, how, and what it runs on.

## How I know it works
The business rules of three demos live in small files that the pages **and** the tests load, so the tests check the code that actually runs:

| Demo | File | What the tests prove |
|---|---|---|
| A quote the customer adjusts and signs | `demos/devis/logic.js` | the price shown is right (plans, commitment discount, VAT, installation); a double click or a replay reuses the same send key instead of creating a second deal |
| Trade-show app | `demos/salon/logic.js` | the same contact typed differently is recognised as a duplicate; the send key depends on the content, not on the time |
| Prospecting desk | `demos/prospection/logic.js` | the priority score is exactly the sum of the reasons shown; the tone guard flags weak openers and nothing else |
| How I run Claude Code | [`ai-kit/hooks/`](ai-kit/) | the guardrail hook refuses 8 risky commands and allows 8 everyday ones, fed the exact JSON Claude Code sends; the syntax hook catches a broken script, inside a page too, at the right line |

```
node --test "tests/*.test.js"
```

They run on every push (badge above). These files are public samples; the 370+ test suites run on the private codebase. Each test was also checked against deliberately broken code: a wrong discount, a time-based key, a case-sensitive duplicate check, an uncapped score... every break makes at least one test fail.

In the demos, the AI is **simulated** (pre-written sentences, no model called) so the site works offline and costs nothing; the prospecting demo explains how the real tool calls Claude through an AI relay with usage caps and human review.

## The AI kit
The [`ai-kit/`](ai-kit/) folder is a sanitized copy of how I run Claude Code at work: the two hooks above, three skills (prove a fix with a failing test, ship safely, close a batch of work) and the project rules the AI follows, each written the day its mistake happened.

## What I do
I find what slows a team down (a blocking step, a repetitive task, data typed twice) and I build the tool that removes it.
1. **Spot the friction** with the team, on real cases. Every tool here started from a real need on the job.
2. **Build the right tool**: small, focused, usable within days, with AI where it genuinely helps.
3. **Make it stick**: tested before it ships, documented, the team trained, real use measured.

I started with sales; the same approach works for any team: admin, finance, HR, support or operations.

## About the code
Plain HTML, CSS and JavaScript — no framework, no build step, no tracking. Open `index.html` through any static server (for example `python -m http.server`) and everything works offline.

```
index.html            Home: skills, demos, guided tour
commun/               Shared frame (navigation, "Behind the scenes" panel, guided tour, design tokens)
demos/<name>/         One self-contained page per demo
```

The company in the demos, **Atelier Lumen** (office plants), and all its customers, people and figures are fictional.

## Contact
jgoncalves77280 (at) gmail.com · [LinkedIn](https://www.linkedin.com/in/jonathan-goncalves-736919170) — open to AI enablement, automation, RevOps and GTM engineering roles, based in Barcelona.
