# Play 241 (HIGH): R415, the start-up piece: bundle, receipts, three pictures. Clock read: 10:07 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder).

## What is sent
1. r415-start.bundle: 5,653 bytes, sha256 starts 7bd928b074c91079. Made with: git bundle create … r415-start --not origin/build ceefaac2. It holds four commits on top of team/play ceefaac2 (play-78):
   - eb83ba96 Merge origin/build (7fb104ea) into team/play
   - 09a4b4cf Merge origin/build (3c3e5484) into team/play
   - c64a31ac Merge origin/build (14928ad7) into team/play (the newest build when the piece was closed; looked at with git fetch and git log origin/build)
   - c0cb5c9e R415: a graphics context lost while the page loads is not started on, and says so in plain words
   Merges, no rebase, trailer once on each. team/play itself now stands at c64a31ac; r415-start is that plus the one commit.
2. r415-receipts.tar.gz: 13,039 bytes: the scratch test (t.mjs), every record.json, every log of the checks, the chain and the commit message.
3. Three pictures, 1,600 px wide, JPG 88, each looked at in full.
4. This text copy.
No built asset in this bundle: 0 bytes of built files. No file under data/, config/, public/ or pipeline/ changed; room.py and data/props.json not touched.

## The piece (31 lines added, 4 taken out, three files, all mine)
- src/core/renderer.js
  - makeRenderer: the page counts how often its graphics context was lost (renderer.contextLosses; one listener on the canvas).
  - glFacts: on a lost context it fails in plain words ("the graphics were lost (the browser took the graphics context away). Reload the page to try again.") instead of reading a null as a list. So ready() in src/main.js still cannot pass on a lost context, in every mode, the Film's capture mode included: nothing is weakened there. One null answer on a context that is alive is given as null (maxViewport: null). info().gl now also says lost (false whenever it answers) and losses (a count). After any loss frame is null, not 0 calls.
- src/core/start.js
  - startPlay: before the loading step and again after it, a context that is lost, or was lost at any time since the page opened, is refused: the start throws, src/main.js's own catch writes "Could not start: the graphics were lost while the game was loading (the browser took the graphics context away). Reload the page to try again." My loading layer stays up under the line, the game's loop is never started, the page never says ready.
- src/core/loading.js
  - the loading step's record (__play.loaded()) says ran false and lost true when the context was lost at any time up to its end.
- Not in it: no recovery after a loss, no reload, no lower setting, no change to what is drawn, nothing for a loss after ready (that is the separate R420 note, which follows low), no line in src/main.js, no file of Night or XR.

## Why no recovery is tried (MEASURED, before the change, desktop, night held at step 40)
After a loss and three.js's own return the picture is wrong: mean difference 19.29 of 255 from the same held step without a loss, 517,114 of 518,400 pixels differ (your 264 reading agrees). On Quest with the piece in (the piece does not touch this): mean 12.89, 320,764 pixels. Two untouched pages differ from each other in 54 to 83 pixels of 518,400 (mean 0.000): that is the spread of this test, so a comparison is never "byte for byte" here.

## MEASURED before the change (09a4b4cf, desktop setting, 960 by 540, seed 5, ?warm=1, test browser here, software drawing)
| case | what was done | the page's line | my loading layer | game.clock().pictures, twice | title | lost at the end | said ready |
|---|---|---|---|---|---|---|---|
| A | nothing | none | gone | 14, 28 | true | false | yes |
| B | MAX_VIEWPORT_DIMS forced to null from the start of the loading step | Could not start: object null is not iterable (cannot read property Symbol(Symbol.iterator)) | gone | 13, 26 | true | false | no |
| C | the same null from the first | the same words | up | 0, 0 | none | false | no |
| D1 | real loss 3 pictures into the loading step, never given back | the same words | gone | 13, 25 | true | true | no |
| D2 | real loss, given back 4 pictures later (that was after the failure) | the same words | gone | 13, 28 | true | false | no |
| D3 | real loss, given back 600 pictures later | the same words | gone | 13, 25 | true | true, later false | no |
| D4 | real loss, given back at the next picture (inside the step) | none | gone | 13, 27 | true | false | YES |
| E | real loss on the title after ready, given back 30 pictures later | none | gone | 13, 26 | true | false after | was ready |
| F | real loss in the night held at step 40, given back 30 pictures later | none | gone | 13, 27 | true | false after | was ready |
- Stack in B, C, D1 to D3: Array.from, in glFacts (src/core/renderer.js line 25), from info() in src/main.js.
- D4 before: the step built 86 programs instead of 250; frame counts read 0 calls, 0 triangles; programs went on being built in the night (103, then 109); the night picture differs from A's in the doorway (2,060 pixels by more than 2 of 255, most 42; mean 0.08).
- The real loss is the browser's own WEBGL_lose_context (loseContext, restoreContext), not a stand-in.

## MEASURED with the piece (the tree of c0cb5c9e; the tests ran on it before the commit, nothing was edited after)
Desktop (A, B, D1, D4, E) and Quest (A, B, C, D1, D3, D4, E, F); desktop C, D2, D3, F were run one merge earlier with the same three files and gave the same.
| case | the page's line | my loading layer | pictures | lost at the end | said ready | loading step's record | info().gl |
|---|---|---|---|---|---|---|---|
| A, both | none | gone | 14, 28 desktop; 13, 27 Quest | false | yes | ran true, 250 programs desktop, 441 Quest | lost false, losses 0, frame 52 calls desktop, 36 Quest |
| B, both; C | none | gone | 14, 28; 13, 27; 13, 26 | false | yes | ran true, 250; 441 | maxViewport null, lost false, losses 0 |
| D1, both | Could not start: the graphics were lost while the game was loading (the browser took the graphics context away). Reload the page to try again. | up | 0, 0 | true | no | ran false | throws the plain words |
| D2 desktop, D3 both | the same | up | 0, 0 | true, false after the return | no | ran false | after the return: lost false, losses 1, frame null |
| D4, both | the same | up | 0, 0 | false | no | ran false (86 programs desktop, 133 Quest) | lost false, losses 1, frame null |
| E, F | none | gone | 14, 28 (E, both); 13, 28 (F, Quest) | false after | was ready | ran true | while lost: throws the plain words; after: losses 1, frame null |
- A's night picture at step 40, before against with the piece: 59 of 518,400 pixels differ, mean 0.000: inside the spread of two untouched pages (54 to 83).
- The record's key lost (true) is written by the code; my test read ran only. STATED, not measured.
- Quest before the change: not measured (the same code runs on both).

## What this says about your failure, and what it does not
- MEASURED here: a null on that read from the loading step on, forced or by a real lost context, gives your signature exactly (the words, title true, pictures counting, isContextLost() false later where the context was given back). A null before the game is made does not (0 pictures, no title). Your 264 readings on the packet agree.
- A lost context is the only real thing found that makes that read null (WORKED OUT from the rule of WebGL: a lost context answers null). Whether the hosted tab's context was lost: UNKNOWN. Why it would be lost there: UNKNOWN. To measure it on the preview as it is, changing nothing: three.js writes "THREE.WebGLRenderer: Context Lost." to the console of the failing tab.
- The piece does not cure the cause. With it the first start still fails in that case, in plain words, before any picture of the game, and the game does not run under the host's layer. tools/lib/private-preview.mjs (not mine, read only) keeps its own layer up on any line that starts "Could not start:", so its words stay as they are.
- No window is left between the last look in startPlay and ready(): nothing waits between them in src/main.js, so no loss can arrive there (WORKED OUT from the code, not measured). No glue is asked for.

## Checks on c0cb5c9e (last line of each)
- cut check: "CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 …", exit 0.
- rooms check: "data/rooms.json is up to date", exit 0.
- determinism (--samples 2): "DETERMINISM PASS"; the five hashes, the same as before the piece: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- smoke: "SMOKE PASS".
- probe on Quest: "PASS"; draw calls 185 of 200, triangles 496,959 of 1,300,000, programs 385 at the start, after lap 1 and at the end. Under 195: nothing to say at once.
- gate: "GATE FAILED (1)", the one line "FAIL branch on r415-start".
- NOT FINISHED: the loading step's own check (node tools/measure.mjs --start). It plays a whole scripted night of 720 s on each setting; I stopped it at 222 s of the Quest night (exit 143) so as not to hold this bundle. Its result is UNKNOWN. It runs now for Quest alone and I say its last line in my next mail.
- Switch 14 (Security office): the piece changes no light; not measured again.
- The tracked out/ files the checks wrote were put back.

## Pictures (plain words)
1. start-with-the-graphics-lost-while-loading.jpg: left today, right with the fix. Top: the graphics are lost while loading and do not come back: today a grey page with the title and a line nobody can read; with the fix the loading page stays and says what happened and what to do. Bottom: the graphics are lost and come back while loading: today the game starts as if nothing had happened; with the fix it does not start and says so.
2. the-night-after-the-graphics-came-back.jpg: all four today, nothing of the fix. The same moment of the night without a loss; after a loss on the title that came back (the room is lit all over: wrong); while the graphics are lost (black, only the aiming dot); after they came back in play (wrong the same way). This is the R420 matter, shown so that it is seen why the fix does not go on after a loss.
3. start-with-a-forced-empty-answer.jpg: a test only, no player meets it: one answer of the graphics card forced empty while the graphics are fine. Today the game runs under a "Could not start" line; with the fix it starts. Below: an untouched page, today and with the fix (the title's view drifts, so the green thing stands a little elsewhere).

## Needs a ruling
1. The words the player reads: "Could not start: the graphics were lost while the game was loading (the browser took the graphics context away). Reload the page to try again." Mine, to be changed as you or Brandon say.
2. Whether the long loading-step check is wanted for the desktop setting too (a second scripted night, slower than the clock here).

## REQUEST lines
None.

## Open items under my name
As in Play 237, and:
- R415: the first-start failure in the hosted tab stays open: cause UNKNOWN; the piece makes it fail honestly, it does not stop it.
- A loss after ready gives a wrong picture after the return and a black one meanwhile (MEASURED; R420 note follows).
- The loading-step check not finished on c0cb5c9e.
- R418 (tube caps) queued after R408, impact note first.
