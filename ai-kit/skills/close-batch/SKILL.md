---
name: close-batch
description: Close a batch of work cleanly so the next session can pick it up - commit only your own files, check the commit, push, update the work queue and the shared memory, and ask whether the same bug exists in the other tools. Use when a batch is done or paused.
---

# Close a batch

Sessions don't talk to each other: what is not written down is lost.

1. **Commit your paths only**: `git add <your files>`, never everything. For a shared file, stage only
   your own changes.
2. **Re-read the commit** (`git show --stat HEAD`, `git log -3`): no file reverted by accident, no
   other session's work swept in. A pre-commit hook refuses a commit that brings a file back to one of
   its recent versions.
3. **Push.** The remote is the only copy outside this computer.
4. **Update the work queue** (what is done, what is live, what is left) and the **shared memory** (one
   fact per file: what was decided and why).
5. **Propagation question, answered in writing:** "Does this bug exist, in the same form, in the other
   tools?" Silent failures, lost input, queues that delete entries and writes without a stable key have
   all turned out to be shared by several tools. Check each one: never copy a fix blindly.
6. Close the conversation. A long conversation re-reads its whole history at every step; the next batch
   starts fresh from the files.
