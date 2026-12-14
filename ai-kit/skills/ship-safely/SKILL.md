---
name: ship-safely
description: Put a tool in production without breaking it for the team using it right now. Use BEFORE any deploy, and when someone says "ship it", "deploy", "publish", "push to prod".
---

# Ship safely

The tools are used all day by a sales team: a bad deploy is seen by a customer within minutes.

## Before
1. **Know what will actually leave.** `git status` and `git log -5`: a deploy sends the whole folder,
   including another session's unfinished work. If something that isn't yours is there, say so first.
2. **Commit before deploying**, so what runs online can always be found in the history.
3. **Compare sizes.** The local page and the live page should be consistent before, and identical after.
   A big unexpected difference means the wrong folder.
4. **Name the target explicitly**: the config file, the account, the pinned CLI version. The guardrail
   hook refuses a deploy that leaves any of them implicit.
5. **Ask the owner before a production deploy, never after.** Prepare, verify, commit, then ask.

## After
6. Check the live version, not the local one: size identical, the changed screen opened as a real user
   would, on desktop and phone, with no console error.
7. Write down the version id and the previous one, with the one-line rollback command. A rollback must
   take under ten minutes.
