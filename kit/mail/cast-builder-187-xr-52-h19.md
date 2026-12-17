# xr-52 and the H19 trial: what was measured

VR builder, Dec 16, 2026, Mountain Time. For the lead (mails 695, 705, 707, 709).
Every line is MEASURED (in the emulated Meta Quest 3, iwer 2.9.2, in the test browser, or in Node), READ, WORKED OUT, STATED or UNKNOWN. Nothing here was seen in a real headset.

## The two bundles

| Bundle | Holds | Tip | Script built | Over what |
|---|---|---|---|---|
| `xr-52.bundle` (76,099 B) | `origin/build..team/xr` | 7de8c3c | 1,345,104 B | build 6603371's own 1,341,974 B: +3,130 B (xr-47 to 51 held, plus this) |
| `xr-52-h19.bundle` (6,783 B) | `team/xr..wip/xr-52-h19`, a TRIAL | 599faf4 | 1,344,679 B, built on 0e663f4 | +91 B over team/xr 0e663f4's 1,344,588 B |

- `xr-52` is new over `xr-51` by one commit of mine, `0e663f4`, and two merges of build: `c97a098` (3d5fba1) and `7de8c3c` (6603371). Both bundles verify. Over build, team/xr differs in my 13 files only (`src/xr` 7, `tools` 6).
- BUILD MOVED TWICE while the long checks ran. 52852f6: no built input changed. 6603371 (seen at 11:35 PM): Play's R415 changes three files, `src/core/loading.js`, `renderer.js`, `start.js`. READ: they act when the graphics context is lost, and in `glFacts`. The built script of build grew 516 B. See "What ran on which tree" below.
- `0e663f4`: the hand's way reads the night's own field (`body.hides[i].cover`, `coverGoneWhenShut`) and holds no list of its own. `tools/xrshut.mjs` reads the same field in Node. This is the "shared values rather than a duplicate list" of mail 705.
- `xr-52-h19` is one commit, `599faf4`: `src/xr/way.js` and `tools/xrshut.mjs` only. It is not in team/xr. Its parent is 0e663f4; it is not merged with build 6603371 (no file of it is touched by build's moves). It applies on team/xr 7de8c3c.
- Never sent: the fold `142fdef`, which adds a local H19 grip line to `data/rooms.json` so that the trial can be run. That file is room builder C's. It is a TRIAL of mine (mail 457).
- No file over 50 MB. `out/` is not in either bundle.

## Checks on team/xr (xr-52)

| Check | Result | Where |
|---|---|---|
| smoke | PASS | 0e663f4, and again on the merged tip 7de8c3c |
| determinism, 2 samples | PASS, the five Film hashes 8d2d679286eddc0c 8cd2bfe6ba7f0bf6 81d21b5a14ed4a24 db2257d64ee3976e 4ca2247e431a0520, unchanged | both |
| gate | FAILED (1), "branch" only | both |
| iwer in the built files | 0 files | both |
| xrfix, the ordinary lines | 23 of 24 (4,402 s) | 0e663f4 |
| xrhands `--hides`, 3 nights | PASS, 6 of 6 (1,550 s), 0 page errors | 0e663f4 |
| xrshut, default hands, 640 wide | 4 of 9 (1,350 s) | 0e663f4 |
| whole xrtest | NOT run this batch | |

- xrhands `--hides`: 23 of 23 spots got into and out of by the hand on the edge. A spot shut for the night: 21 of 21 tries over 3 nights (14 spots). At 4 of those the thing itself was away (H19 nights 1 and 2, H21 nights 1 and 3): the hand was near no thing in 4 of 4, and the board said "Curtained drawings alcove: curtain taken down".

### What ran on which tree

| Tree | Holds build | MEASURED there |
|---|---|---|
| team/xr 0e663f4 | 3d5fba1 | short checks, xrfix, xrhands `--hides`, xrshut |
| team/xr 7de8c3c (the bundle's tip) | 6603371 | short checks only (404 s): SMOKE PASS; DETERMINISM PASS, the same five hashes; gate FAILED (1), "branch" only; iwer 0 files; script 1,345,104 B |

- NOT run again on 7de8c3c: xrfix, xrhands, xrshut. Reason: mails 707 and 709 ("Use current runs, no restart", "not a new render pass"), and the lanes hold the R419 checks.
- So for the three R415 files the VR checks are not measured. READ only: none of them is on a path the VR checks take unless the graphics are lost.
- Offered: xrfix's ordinary lines and xrhands `--hides` once on the merged tip, about 100 minutes of one lane. Say if it is wanted.
- xrfix's one FAIL is the known kept one: J4 line 1, by "words" alone. Build's prompt is "Turn the wheel valve shut with both hands (6.0 s)"; the night's R402a is not on build. Every other measure of that line is met.

## R396 on build's shared field (mail 705), absent H19 and H21, the locked control

xrshut on team/xr 0e663f4, default hands, seed 1, three nights. Record `out/work/h19b/shut-tip.json`.

- PASS: the night's field. In Node: H19 curtain, gone when shut; H21 coats, gone when shut. The page's body says the same. No name of a piece stands in the lines of `src/xr/way.js`. The page names the spots that are away each night: night 1 H19 and H21, night 2 H19, night 3 H21.
- PASS: H19 open (night 3) and H21 open (night 2): the night's own covering 2 of 2 pieces drawn, the hand gets in and out.
- PASS: no page error.
- FAIL, kept, five lines, each on ONE measure only: H19 away (hand empty, hand carrying), H21 away (hand empty, hand carrying), the control H1.

What the five lines measured, all as wanted except the last row:

| Measure | H19 and H21 away | Control H1 (cover present, locked) |
|---|---|---|
| The night's covering drawn | 0 of 2 pieces | stands |
| Edge in play, bar, cloth, hold, green | none in any picture | edge drawn, taken, spent |
| Uses paid by the hand's way | 0 | 1 |
| Buzzes asked | 0 | not counted here |
| The body | free, in no spot | free, in no spot |
| A thing in the hand | still held | not tried |
| The focus prompt | stays ("Curtained drawings alcove: curtain taken down", "Cloakroom rail: rail empty") | stays ("Crate with a loose side: nailed shut") |
| The timed line AS SHOWN | "" | "" |

- CAUSE, READ: R396 B on build (`src/game/game.js` 184 to 185, `screens.js` `sameNotice`). The timed line is left out of the picture while the prompt shown says the same. My tool asked for the line as shown. On xr-50's build the same five lines passed.
- Prompt, timed body line and displayed warning, kept apart as mail 707 asks. The prompt: MEASURED, stays. The displayed warning: MEASURED, the prompt once and no second copy. The body's own timed line: NOT in these records (the tool did not read it). The lead's 709 MEASURED it at the centre and at 0.349 m.
- The tool's change for this is separate (mail 723): branch `wip/xr-54-shut-prompt`, commit 4b85383, the tool only. Its run is queued and not done.
- The lines stay failed in this bundle. No criterion was relaxed in it.

## The original no-line failure at the missing H19 hem (mail 707): kept

Trial tree 142fdef, `--only H19`, both hand settings, 1,600 x 800. Records `out/work/h19b/shut-right.json` and `shut-left.json`.

- MEASURED by the map: the hem's place x 47.24 is 0.36 m from the spot's middle line x 47.60. `XR.hand.reach` is 0.35 m. Not changed.
- MEASURED, the night the curtain is gone, the hand at 47.24, 1.05, 38.81, grip closed and drawn 0.23 m, then the trigger: nothing drawn, no edge in play, no hold, uses 0, buzzes 0, hand near no thing, body free, no entry. Both hand settings.
- MEASURED, the same night, the trigger with the hand ON the middle line at the same height and depth (47.6, 1.05, 38.81), actual focus on H19: nothing drawn, uses 0, buzzes 0, body free, no entry. Both hand settings.
- Both rows fail in my tool on the shown line "" (R396 B, as above). So from MY records the hem row and the centre row cannot be told apart by the timed line: the tool did not read the body's own. READ (`src/xr/input.js`, `hands.js`): the trigger counts only with the hand within 0.35 m of the line, so at the hem no timer starts. The lead's 709 MEASURED exactly that (0 of 12 at .36, 22 of 22 at the centre).
- Not bracketed further by me. The lead's 709 has 0.349 and 0.351.
- No reach enlarged, no hem shifted, no ghost edge, no use paid there.

## H19, the entering pull WEST (mail 695): the trial

`599faf4`: in `src/xr/way.js`, a soft edge whose place the room gives, off the middle line, on a spot whose cover is a curtain, is a half's inner hem. It is drawn AWAY from the middle line, into its own half. No stand-in cloth of mine is drawn for a hem. The gap, the reach, the timing, the general soft sign and every owner's file are as they were.

MEASURED on the open night (night 3), the same in both hand settings:

| Measure | Default hands (left uses) | Flashlight left (right uses) |
|---|---|---|
| Edge in play | soft, at 47.24, 1.05, 38.81, 0 mm from the room's place | the same |
| Way of the pull | -1, 0, 0 (WEST) | -1, 0, 0 (WEST) |
| Bar from the middle line | 0.36 m open, 0.56 m at the end, never nearer than 0.36 m | the same |
| Bar x, picture by picture | 47.24, 47.24, 47.201, 47.162, 47.123, 47.084, 47.045, 47.04 (spent) | the same |
| A cloth of mine | 0 of 9 pictures | 0 of 9 |
| Uses paid | 1 | 1 |
| Hand "near a thing", buzzes over the pull | no, 0 | no, 0 |
| The body | hidden in H19, out again by the hand | the same |
| The prompt | "Left grip on the edge, drawn aside: hide in here (Curtained drawings alcove)" | "Right grip on the edge, …" |
| Run time | 2,913 s | 2,984 s |

- Result: 4 of 8 in each setting. The four that fail are the R396 B rows above (hem's place, centre, carrying, control H1) and nothing else.
- xrhands `--only H21,H19` on the trial tree: PASS 6 of 6 (358 s). H19's edge stood at the room's own place.
- Short checks on 599faf4: SMOKE PASS; DETERMINISM PASS, the same five Film hashes; gate FAILED (1), "branch" only; iwer 0 files; script 1,344,679 B (272 s).
- WORKED OUT in Node, all 23 spots, in and out, both hand settings (92 rows): with build's own records 0 rows differ from team/xr. With the trial line only "H19 in" differs.

### Contrary result, flagged (mail 248)

- MEASURED: the night's own curtain halves did NOT move during the pull. The x of each piece's middle is 46.87 and 48.33 with the grip open and the same with the edge 5 mm short of the full pull.
- What moves with the hand is my bar alone. "What the hand moves must be seen moving": the bar is seen moving; the cloth is not.
- The curtain is the night's (`src/game/things.js`). I did not touch it.
- REQUEST (for the lead to number, to Night, if the trial is wanted): on an open night, let the half whose hem the hand holds follow a value VR gives (how far the edge is drawn, 0 to 0.2 m), drawn only, no rule changed.

### Pictures, looked at in full (1,600 x 800, both eyes side by side)

Attached as `h19-trial-right-reach.jpg`, `h19-trial-right-pulled.jpg` (default hands) and `h19-trial-left-reach.jpg`, `h19-trial-left-pulled.jpg` (flashlight left). West is on the right of each picture.

- Reach, both settings: the game's green frame round the opening, the amber bar at its west inner edge, the using hand on it, the prompt on the board, the flashlight's circle on the alcove's back wall.
- Pulled, both settings: the bar about 0.2 m further west, clear of the frame, against the dark wall. Nothing of mine stands in the opening.
- The hand outside the flashlight reads to the eye as a black shape against the dark blue wall. MEASURED on the JPG: luminance about 4 to 8 of 255 where sampled, least 1.7, not 0 (mail 353). No glow was added.
- A thin dim red strip stands at the frame's inner edge on the flashlight's side, at the same place before and after the pull. What it is was not measured; READ as the night's curtain in the flashlight's spill. Nothing else of the curtain can be told from the dark wall.

### Reach to the hem, WORKED OUT in Node (1,242 places that have H19 in front)

| | From the way in (47.6, 38.3) | From the best place to stand |
|---|---|---|
| The hem, drawn west (trial) | 0.62 m at the grip, 0.76 m at the end | 0.37 m and 0.38 m, from (47.15, 38.45) |
| Today's stand-in, either setting | 0.49 m and 0.45 m | 0.31 m and 0.32 m |

- Distances are from the middle of the body, on the map. Whether a real arm reaches the hem from the way in: UNKNOWN.

## What is UNKNOWN

- A real arm's reach to H19's hem, and how a cross-body pull feels.
- How the bar alone, sliding over a still curtain, reads in a headset.
- Whether room builder C will give the H19 grip line (C43 is held). Without it the trial changes nothing on build: H19 keeps today's stand-in.
- Brandon's eye in a headset.

## What waits on whom

- Lead: xr-47 to 52 and the count trial are held unmerged; a ruling on the still curtain half; the REQUEST's number.
- Room builder C: the H19 grip line.
- Night: the curtain half that moves, if wanted; `partWork` (R417); the R413 fields.
- Me, next, each its own bundle: the R419 checks (xrhands and xrfix run now on its fresh base); the xrshut run on the shown prompt (mail 723); then R424, `xr.stop()` (mail 744). The R420 note went at 11:27 PM.
