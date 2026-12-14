# AI kit: how I run Claude Code on real tools

A sanitized copy of the setup I use at work to build and run a sales team's tools with Claude Code.
The real files hold company specifics (accounts, names, data rules); these keep the structure and the
reasons, and they **run**: the hooks are tested on every push by GitHub Actions.

| File | What it does |
|---|---|
| [`hooks/guardrails.mjs`](hooks/guardrails.mjs) | Runs before every shell command the AI wants to run. Refuses, with the reason, an unpinned deploy CLI, a deploy to an unnamed service or account, a local-only database command, a bulk delete, a delete behind a prefix that holds real data, `git add -A`, a force push. |
| [`hooks/check-syntax.mjs`](hooks/check-syntax.mjs) | Runs after every file the AI writes. Node parses the JavaScript (including inline scripts of HTML pages) and reports the line of any syntax error, so a broken page never ships. |
| [`settings.example.json`](settings.example.json) | How the two hooks are wired into Claude Code. |
| [`skills/prove-it`](skills/prove-it/SKILL.md) | A fix is proven by a test that fails on the old code, not by re-reading or by AI votes. |
| [`skills/ship-safely`](skills/ship-safely/SKILL.md) | The deploy checklist: what will really leave, sizes, explicit target, ask before, rollback under 10 minutes. |
| [`skills/close-batch`](skills/close-batch/SKILL.md) | Commit only your files, check the commit, update the queue and the shared memory, ask whether the bug exists elsewhere. |
| [`CLAUDE.example.md`](CLAUDE.example.md) | Project rules for the AI, each one written the day its mistake happened. |

## Check it yourself
```bash
node --test "tests/*.test.js"
```
[`tests/guardrails.test.js`](../tests/guardrails.test.js) feeds the hook the exact JSON Claude Code sends
and checks the exit code: 8 risky commands refused, 8 everyday ones allowed (a commit message that only
*mentions* a risky command passes). [`tests/check-syntax.test.js`](../tests/check-syntax.test.js) writes
broken and correct files and checks the hook's verdict and line number.

Each test was also run against a deliberately broken hook, to make sure it fails when it should.
