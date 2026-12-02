# Sales tools, built in the field with AI

I'm a salesperson who builds the tools my team uses every day. This repository is a portfolio of **five interactive demos** that mirror tools I designed, built and run in production — rebuilt here on **made-up data** so anyone can click around safely.

**▶ Live site:** [goncalves-jonathan.github.io/portfolio](https://goncalves-jonathan.github.io/portfolio/) · **Start with the 2-minute guided tour** on the home page.

| Demo | The pain it removes | What it shows |
|---|---|---|
| **Quote signed online** | PDF ping-pong, signatures that drag on, a CRM never up to date | Customer journey, CRM automation, no duplicate deals |
| **Prospecting desk** | Mornings spent building call lists, generic follow-ups | AI with guardrails, explainable scoring, sales workflow |
| **Trade-show app** | Wi-Fi drops, lost business cards, leads reaching the CRM a week late | Offline-first app, data quality, human review |
| **Sales dashboard** | Recurring revenue rebuilt by hand, CRM and invoicing never matching | Data reconciliation, business rules, dashboards |
| **Living catalogue** | A PDF nobody reads, prices that depend on the delivery area | Front-end craft, animation, lead signals |

Each demo page has a **“Behind the scenes”** panel showing what the tool does in the background (CRM updates, team chat, tasks), and a **“The story”** section: pain points, why I built it, before / after, how, and the gains.

## How I work
1. **Observe** where the team loses time or deals, on real cases.
2. **Build fast** — a first usable version within days, with AI (Claude Code) as a co-pilot.
3. **Test for real** — every screen tried like a real user, on desktop and phone.
4. **Ship safely** — a backup before every release, a rollback in under 10 minutes.

## About the code
Plain HTML, CSS and JavaScript — no framework, no build step, no tracking. Open `index.html` through any static server (for example `python -m http.server`) and everything works offline.

```
index.html            Home: skills, demos, guided tour
commun/               Shared frame (navigation, "Behind the scenes" panel, guided tour, design tokens)
demos/<name>/         One self-contained page per demo
```

The company in the demos, **Atelier Lumen** (office plants), and all its customers, people and figures are fictional.

## Contact
jgoncalves77280 (at) gmail.com · [LinkedIn](https://www.linkedin.com/in/jonathan-goncalves) — open to AI-related roles and freelance projects, based in Barcelona.
