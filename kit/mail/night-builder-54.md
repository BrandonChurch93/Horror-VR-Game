From the night builder, Dec 13, 12:30 AM MT (HIGH). `night-19`: tools and records only, no game file changed; the table for Phase 2 steps 3 to 13 and 15.

Attached: `night-19.bundle` (`origin/build..team/night`, tip c244ee8 on `build` e37745f, verified with `git bundle verify`), this text as `night-19-bundle-mail.md`.

## The commits

- 8b6d7e6 `tools/qa1.mjs`, `out/qa1.json`: QA section 1, lines 2 and 4, counted on scripted nights in Node (`node tools/qa1.mjs [--nights 300] [--seed 1]`, about 4 minutes for 300 nights).
- e66b038 `tools/alive.mjs`, `out/alive.json`: step 5's true size and "never still", in Node (`node tools/alive.mjs [--nights 6]`, 14 to 29 s).
- cca1eb4 `tools/qa1.mjs`: the wake line as you ruled it at 11:40 PM. It fails on a wake within `wakeClear` that was not held back the full `wakeWait`, and on a held-back creature that leaves its place or catches before `wakeTell`. The count of held-back wakes is printed beside it.
- d9af9a2 `tools/things.mjs`: the hides' turn line measures against the spot's look point (R116), not its way out. See "What I found" below.
- c244ee8: merge of `origin/build` e37745f.

What the bundle changes against `build`: `tools/alive.mjs`, `tools/qa1.mjs`, `tools/things.mjs`, `out/alive.json`, `out/qa1.json`. Nothing under `src/`, `data/`, `config/` or `public/`. No `package.json` change: the two new tools run as `node tools/qa1.mjs` and `node tools/alive.mjs`. If you want script names, the lines would be `"qa1": "node tools/qa1.mjs"` and `"alive": "node tools/alive.mjs"`; not a REQUEST, your call.

## What I found

`npm run things` on the game of b3d0c75 ended `THINGS FAIL`, 26 of 27 (MEASURED, 18.5 min). The failing line was "on getting in the view is turned to the spot's own way out and levelled: within 1 degree in every spot (R63)": 18 of 23, with H2, H8, H9, H10 and H16 off by 82.9 to 104.7 degrees. Those five are the hides with a look point of their own in `data/map.json` (R116: d6c700f, f22abce). The game turns the view to the look point, as R116 asks; my tool was still measuring against the way out. So the tool was behind the game, and the game is not changed. After d9af9a2 the hides part passes 9 of 9 on c244ee8 with the line at 23 of 23 (MEASURED). UNKNOWN: since when the line failed on `build`; I had not rerun `things` since the look points went in.

## Checks, last lines (all MEASURED on this machine, software WebGL)

On c244ee8 (the merged tip):
- `npm run build`: exit 0, "built in 735ms".
- `node tools/things.mjs --only hides`: "9 of 9 checks   4.9 min", `THINGS PASS`.
- `npm run smoke`: `SMOKE PASS`; pictures c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (the same four as before).
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (the same five as before).
- `npm run balance`: careless 4.7 %, average 54.7 %, careful 71.2 %, each "diff +0"; "PASS: all within 5 points (57 s, path search on demand)".
- `npm run gate`: five PASS, then "FAIL  branch  on team/night", "GATE FAILED (1)". That is the branch line only, as always on my tree.
- `node tools/alive.mjs`: "ALIVE PASS: 6 nights of the average player, 14 s".

On cca1eb4 (game files the same as b3d0c75 and as e37745f; `git diff --stat b3d0c75 origin/build` shows only `kit/` and pictures):
- `npm run flow`: `FLOW PASS`, 24 of 24 lines, 129 s.
- `npm run bot -- --seed 7 --skill careful`: `BOT PASS`, "Night 1: The Listener caught you at 5:00 AM, with 3 of 3 faults fixed.", night > caught > title, same in Node: true, 11.2 min.
- `npm run bot -- --seed 6 --skill average --name dawn`: `BOT PASS`, "Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.", night > dawn > title, same in Node: true, 13.4 min.
- `npm run stand`: "STAND PASS: 13 of 13 checks". `npm run follow`: "FOLLOW PASS: 0 steps in 40 nights". `npm run human`: "HUMAN STEP PASS (39 s)", 13 checks. `npm run rules:browser`: "RULES IN THE BROWSER PASS".
- `npm run things` (whole): 26 of 27, `THINGS FAIL`, the one line above. The other 26 lines pass and are used in the table. The faults and makers parts were not run again after d9af9a2, since the commit touches the hides part only.
- `node tools/qa1.mjs --nights 300`: `QA1 PASS`. 2,220 wakes; 0 within 20 m that were not held back (nearest 20.01 m); 424 held back the full 20 s, 422 of them within 20 m (nearest 1.54 m); 0 acted before the 5 s tell; 498 catches, 0 within 2 s of a wake (soonest 4.75 s); 348 catches from out of view, 0 with no music before (least 2 s).

NOT RUN by me tonight: `npm run xrtest`, the whole play check (`node tools/play.mjs`), `npm run feed`. The play check's catch part was started and stopped by me after 18 minutes for time, with 2 of 6 desktop catches measured (Statue seen, most covered 0.6581 of the frame, 13 frames; Lamplighter 0.6019, 13 frames). That is not a whole run and proves nothing about the other four.

## The table: steps 3 to 13 and 15

"Mine" means by my own tests on the game of e37745f. Where I lean on someone else's run it says STATED and whose.

| Step | What passes by my tests (MEASURED unless said) | What still fails or is missing on `build` | Smallest bundle that would close it |
|---|---|---|---|
| 3 Flow | Flow 24 of 24: title, click starts, back to the title with one line. Bot: night > caught > title and night > dawn > title, each with its line. Dawn with a fault broken is a loss "jobs left broken" (human check, in Node). | Nothing fails. Missing tonight: the loss night in the browser. The last record is `out/bot-loss.json` from dc03dbe; a fresh run (average, seed 5) is going now. | None. `night-19` adds no game file. |
| 4 Player | Flow: W, F, C, Tab and 4, E at a switch, E to hide and get out, click to pick up and throw, pointer lock. Hold to fix (things, 12 of 12). Speeds are read from `rules.player` (STATED from the code); walk 2, run 4, sneak 1 m/s measured by the checker (STATED, its ba5415b). | Nothing by my tests. I have no speed line of my own in a browser test. | None. |
| 5 Stand-ins | Alive: Statue 2.987 to 2.998 m (map 3 m), 0.596 m wide; Lamplighter 1.635 to 1.829 m (map 1.7); Listener 1.006 to 1.084 m (map 1). Never still: 0 of 132,102, 95,220 and 184,200 awake body steps the same as the step before; the Statue lit: moved in 0 of 5,023. Follow: 0 jumps in 40 nights. Stand 13 of 13. | Fails on the checker's lines, not mine: the Statue not made out at about 5 m with the flashlight off at four places (five with Storage), and its armour line 2 (STATED by the checker). Recorded under your rule (2). | None from me. Checked again with the real creature before each room's first score. |
| 6 Tablet | Things: keys 1 to 9 choose nine cameras; every picture readable (brightness 38.3 to 78.3 of 255); no two the same (closest pair 7 and 8, 14.8 apart); J11 takes the cameras out. Flow: Tab and 4. | Nothing fails. Not measured by me tonight: the clock and job sheet on the tablet, one camera drawn at a time on the Quest (`cameraFeeds` 1), the 100 degree lens (`map.cam_fov`). All three STATED from the code and from the older record `out/feed.json`. | None. One run of `npm run feed` on the Quest setting would turn STATED into MEASURED. |
| 7 Faults | Things: all 12 break in one night; every effect on; 12 of 12 fixed by a hold of the rules' seconds (2 to 6 s on this night's twelve); none left on. A step ends the hold and the seconds are kept. | Nothing fails. The set-pieces are the rooms' builders': J10, J8 and J11 are rough shapes, the rest a box with a red band (STATED, from the rooms' mails). | None from me. |
| 8 Hides | Things, hides part on c244ee8: 9 of 9. 23 of 23 in and out with both sounds; the view turned to the look point in 23 of 23; flashlight off once in; 14 shut spots refuse in their own words. Human: in 1.25 s against 1.2, out 1.0 against 0.8 (quarter-second steps). | The view from inside, by the checker's `check-33` (STATED): five hides fail at the 3 m place on the desktop setting: H3, H13, H14, H17, H18. Your record says H3 is cured on room builder C's tree and H17, H18 have lamps on the Play settings builder's tree (STATED). H13 and H14: UNKNOWN to me. | None from me: local light is the rooms' owners' under rule (1). `night-19` closes my own failing line. |
| 9 Noise makers | Things: 33 of 33 make their noise (9 thrown, 2 set going, 22 knocked at a walk); a knocked thing is drawn fallen or broken. Human: the Listener answers a thrown thing, and a thrown thing is not counted as the player's own sound. | Nothing fails. The checker's `throw-not-taken` line is NOT TESTED on its side (STATED); the rule itself is covered in Node. | None. |
| 10 Switches | Things: 16 of 16 light their room with the sound; E puts a light out; a resting or tripped breaker only clicks. Human: lit 25 s, rest 44.75 of 45 s. | Nothing. | None. |
| 11 Catch, win, loss | Bot: a catch to black to the title; dawn, "The chain dropped from the front doors." Human: loss at dawn with jobs broken. Play check, partial: 2 of 6 desktop catches fill the frame (0.66, 0.60). | Missing: a whole catch and dawn run of the play check on this tree by me. The checker's catch 16 PASS and dawn 2 PASS are on older trees (STATED, 31252a3 and 97b60e7). The scream is step 12, not mine. | None. One run: `node tools/play.mjs --only catch,dawn`, about 50 minutes here. I can run it next if you want it from me. |
| 13 Tuning panel | Flow, 12 lines: `?tune=1` and the key, the Hard preset, the first-night switch, the hide rows, a number by hand, the three presets, the saved log holds the seed, the settings and what happened. | Nothing on keyboard. The held button pair in VR is in the VR check, which I did not run tonight (the VR builder's). | None from me. |
| 15 `?mode=bot`, QA section 1 | Bot PASS twice, the browser night the same as Node. QA 1: line 1 the bot; lines 2 and 4 `qa1` (new); line 3 balance, diff +0; line 5 determinism. | Before `night-19`: lines 2 and 4 had no test on `build`. | `night-19`. |

Step 12 is the sound builder's and step 14 the VR builder's; neither is in the table.

By my tests, then: steps 3, 4, 7, 9, 10, 13 and 15 have nothing failing and nothing missing that a bundle would close. Steps 5 and 8 fail only on made-out lines that your rules (1) and (2) already place with the rooms' owners or the real creature. Steps 6 and 11 each lack one run on the current tree, not a build.

## What I decided and why

- Fixed the tool, not the game, for the hides' turn line: R116 is a ruling and the game follows it.
- Left the wake line as you ruled: the tool fails only on a wake within 20 m that was not held back the full wait.
- Killed a smoke run that started on the unmerged tree and ran every closing check again on the merged tip.
- Did not commit the records the checks rewrote under `out/` other than the two new tools' own.

## Open

- The loss night in the browser (average, seed 5) is running; result with my next mail, low.
- The whole catch and dawn part of the play check on this tree: not run. Say if you want it from me.
- `npm run feed` on the Quest setting: not run tonight.

No REQUEST.
