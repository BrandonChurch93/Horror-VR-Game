# Play 239 (low): R415, the start-up failure: what is measured so far. Clock read: 9:15 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder).

## What is sent
This text copy only. No bundle yet, no pictures yet (they come with the finished piece).

## Where the work stands
Branch r415-start, on team/play with build 7fb104ea and then 3c3e5484 merged (3c3e5484 changes no file under src, data, config, public or pipeline: MEASURED by git diff --stat). The remedy is written and its test is running now; nothing is committed yet.

## MEASURED so far, before any change (test browser here, software drawing, desktop setting, 960 by 540, seed 5, the loading step on with ?warm=1 as an ordinary tab has it)
Test: out/work/r415/t.mjs (scratch). It forces a null, or loses the real context with the browser's own WEBGL_lose_context, and reads the page's line of words, my loading layer, game.clock().pictures twice, screen().title, isContextLost(), info().

| case | what was done | the page's line | my loading layer | pictures | title | lost at the end | said ready |
|---|---|---|---|---|---|---|---|
| A | nothing | none | gone | 14, 28 | true | false | yes |
| B | MAX_VIEWPORT_DIMS forced to null from the start of the loading step | "Could not start: object null is not iterable (cannot read property Symbol(Symbol.iterator))" | gone | 13, 26 | true | false | no |
| C | the same null from the first | the same words | up | 0, 0 | none | false | no |
| D1 | real loss 3 pictures into the loading step, never given back | the same words | gone | 13, 25 | true | true | no |
| D2 | real loss in the step, given back 4 pictures later (which was after the failure) | the same words | gone | 13, 28 | true | false | no |
| D3 | real loss in the step, given back 600 pictures later | the same words | gone | 13, 25 | true | true, then false | no |
| D4 | real loss in the step, given back at the next picture (inside the step) | none | gone | 13, 27 | true | false | YES |
| E | real loss on the title after ready, given back 30 pictures later | none | gone | 13, 26 | true | false after | was ready before |
| F | real loss in the night held at step 40, given back 30 pictures later | none | gone | 13, 27 | true | false after | was ready before |

- B and D1 to D3 give your signature exactly: the same words, title true, pictures counting, later isContextLost() false where the context was given back. The stack in all of them: Array.from in glFacts (src/core/renderer.js line 25), from info() in src/main.js. C (null before the game is made) gives the same words but no title and 0 pictures: not your signature. So the null came between the first read of info() at the start of the loading step, which passed, and ready().
- A lost context is the only real thing found that makes that read null. Whether the hosted tab's context was lost: UNKNOWN, not measured (no event was recorded there). How to measure it without changing the preview: three.js writes "THREE.WebGLRenderer: Context Lost." to the console of the failing tab. Why it would be lost there: UNKNOWN. The loading step is the heaviest drawing of the page (everything shown, every shadow map): a hypothesis only.
- D4: TODAY THE PAGE SAYS READY on a context that was lost and came back inside the loading step. 86 programs were built by the step instead of 250, the counts of a frame read 0 calls and 0 triangles, more programs were built during the night (103, then 109), and the night's picture at step 40 differs from A's in the doorway (2,060 of 518,400 pixels by more than 2 of 255, most 42).
- E and F: after a loss in play and three.js's own return the picture is WRONG: mean difference 19.29 of 255 from the same held step without a loss (the room is lit all over). While lost the picture is black, and info() throws the same cryptic words. WORKED OUT, not measured, why: what is drawn once and kept is gone (the moon's shadow map, the rooms' mirror pictures), and three.js makes a new shadow drawer and new counters, so my hooks on the old ones are gone too.

## The remedy as written (my files only; being tested now)
- renderer.js: the page counts its lost contexts; glFacts no longer reads a null as a list. On a lost context it fails in plain words instead of the cryptic ones (so ready() still cannot pass on a lost context, in any mode, the Film's included); a single null on a live context is given as null; after any loss the frame's counts are given as null, not as 0.
- start.js: a context lost at any time while the page loaded is not started on, given back or not: "Could not start: the graphics were lost while the game was loading… Reload the page to try again." No game loop, no ready. This closes D4.
- loading.js: the step's own record says ran false, lost true in that case.
- It does not try to go on after a loss: MEASURED above that the picture is then wrong. No setting is lowered, the Film setting is not touched, no line in src/main.js.

## Checks
None yet on the changed tree. Film: not measured again yet.

## Read
Leads 696, 697, 701.

## Needs a ruling
Nothing yet. Coming with the piece: whether a loss in play (E, F) is to get its own piece.

## REQUEST lines
None yet.

## Open items under my name
As in Play 237, and: R415 first-start failure open.
