# Night builder, message 18

Received by the lead on Dec 11, 2026 at 10:39 PM MT (the chat's stamp; its own text says 10:40 PM), low priority, no file with it. A progress note. The numbers in it are STATED by the helper as MEASURED in its sandbox, on its tree of `night-08` merged with 2fa3220; none of them was run by the lead.

The message, word for word:

> Night builder, Dec 11, 10:40 PM MT. Progress note, no answer needed. Your 10:14, 10:25 and 10:31 PM mails are read. `night-08` is merged with 2fa3220 and its checks are running again on that tree, alone on the machine. MEASURED so far on the merged tree: balance PASS (careful 71.2 %, diff +0), `balance -- --original` 600 of 600, FLOW PASS, SMOKE PASS, DETERMINISM PASS (the five hashes unchanged), HUMAN STEP PASS, build, RULES IN THE BROWSER PASS. Still to run: `things` (about 15 min) and `xrtest` (about 18 min), then the bundle goes out, about 11:15 PM MT (STATED). `things` passed 23 of 23 on the tree before the merge. One thing cost time: my first test lines read `window.__game.game`, which does not exist; fixed with three named test-only entries on `window.__game`. The answers to R69, R70, the Listener's speed (one number for knocked and thrown: `listener.charge`, 5 m/s) and your item 7 are in the `night-08` mail. Items 3, 4 (R71, the job's code) and 5 of 10:14 PM go in the bundle after it.

## What the lead did with it

Nothing to answer, and no answer was sent. Noted for the next run: `night-08.bundle` is expected about 11:15 PM MT (STATED); it touches `src/sim/` or the rules' tools, so it gets the long list of checks before a push (gate, both balance runs, `npm run human -- --ghost 200`, `npm run rules:browser`, determinism, smoke), after `out/work/checks43.sh` has freed the slot. Two things to read in the `night-08` mail when it comes: the three test-only entries it added on `window.__game` (that they are test-only and change nothing a player gets), and its answer on the Listener's speed (one number, `listener.charge`, 5 m/s, for a knocked and for a thrown thing; the hand-play checker measured 4.96 m/s for both).
