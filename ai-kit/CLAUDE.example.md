# Project rules for the AI (sanitized example)

Every rule below was written the day its mistake happened. Names, IDs and figures are removed.

## The rules that already cost us
1. **One source of truth per page, committed.** Once, an old copy was deployed over the live page and the
   home screen went back months. Before any work in a fresh copy, remember it starts from the last commit.
2. **Compare the local size with the live size before deploying a page**, and check they are equal after.
3. **Name the service you deploy.** A deploy without its config file went to the default service and
   installed a cron that posted in the team chat every morning.
4. **A production deploy is asked for before, never announced after.** Prepare, verify, commit, ask.
5. **A deploy takes the whole folder.** Another session's fix once went live by accident inside an
   unrelated deploy. Check `git status` and `git log` first.
6. **Write files atomically.** A script that failed on an encoding error truncated a server file to zero
   bytes. Write to a temp file, then rename; validate everything before writing anything.
7. **A "test" prefix can hold real data.** Read the content before deleting anything.

## How we verify
- Never announce a fix without exercising it: a test that fails on the old code (skill `prove-it`).
- A write capability is only verified by a write, on a test record that is cleaned up afterwards.
- A fallback is tested in the state that makes it necessary.

## How sessions work together
- One lead session plans and reviews; parallel sessions build on files that don't overlap (three at most).
- One batch per conversation, closed with a commit, the work queue and the shared memory (skill `close-batch`).
- Memory is shared by every session: read it before working, update it after.
- Nothing customer-facing is sent by the AI without a human reading it first.
