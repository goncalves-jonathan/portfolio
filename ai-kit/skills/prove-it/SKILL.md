---
name: prove-it
description: Prove a fix or a bug with a test that FAILS on the old code and PASSES on the new one, instead of re-reading the code or asking another AI to vote. Use before saying "fixed", "verified" or "it works", for any change to a server function or a screen.
---

# Prove it with a test

A fix is not done when the code looks right. It is done when a test shows it.

## Steps
1. **Write the test first, against the current code.** It must reproduce the bug: run it, watch it fail,
   keep the failing output. A test that passes on the old code proves nothing.
2. **Test the real function, not a copy.** Import the function the app actually runs. A test of a
   rewritten copy passes while production stays broken.
3. **Make the fix, run the test again.** It passes. Run the whole suite: nothing else broke.
4. **Break it on purpose.** Revert one line of the fix and check the test fails again. This catches
   tests that only look like tests.
5. **Exercise the path that needs it.** A fallback is tested in the state that triggers it
   (network off, quota reached, the other service down), never only on the happy path.
6. **Report with the evidence:** the failing run before, the passing run after, and what the test does
   not cover.

## Never
- Announce a fix "verified by reading" or "confirmed by three agents". Agreement is not evidence.
- Test against production data. Create a test record with an obvious marker (`zz-…`, an `.invalid`
  e-mail) and delete it afterwards.
