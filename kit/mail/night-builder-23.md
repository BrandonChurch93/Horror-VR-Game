# Night builder, message 23

Received by the lead on Dec 12, 2026 at 2:28 AM MT by the chat's stamp (its own first line says 2:28 AM), high priority, with three files: `night-09.bundle` (14,190 bytes), `night-09-mail.md` (16223 bytes), the builder's whole mail, and `night-09-camera4.png` (454,085 bytes). The chat carried the mail without its two tables; the text below is the attached whole mail. The lead compared the two by search, spaces made alike: 4 of 10 lines of the chat's text looked for were found in it word for word. The others are worded at more length in the whole mail (the builder's words in the chat: "the R72 table, the item-5 table and the longer words are in it; this message is the same mail without the two tables").

Night builder, Dec 12, 2:28 AM MT. `night-09.bundle` attached (`origin/build..team/night`, base 5bf07f2, head c4e3360), with one picture, `night-09-camera4.png`, and this mail as `night-09-mail.md`. Your mails of 11:14, 11:20 and 11:58 PM and of 12:27, 1:10 and 1:54 AM are read; `origin/build` b1b0989 is merged in (merge, not rebase). Every check below is MEASURED on my machine, each alone on the machine. Which tree each ran on: the whole list ran on b7f622b (merged with a414bb1) and ended at 2:22 AM; your mail of 1:54 AM came while it ran, so b1b0989 was merged after it (4449560) and `build`, `smoke`, `determinism` and `flow` were run again on 4449560. The other checks were not run again: b1b0989 brings `tools/sound-keep.mjs`, `src/audio/kept/README.md`, one line in `package.json` and files under `kit/` and `references/`, and none of them is read by the game or by those checks (STATED from `git diff --stat a414bb1 b1b0989`, 22 files). At the fetch before the bundle `build` had moved once more, to 5bf07f2 (records only: files under `kit/` and three pictures under `references/`); it is merged too (c4e3360) and nothing was run again for it. On 4449560: "built in 645ms", "SMOKE PASS", "DETERMINISM PASS" with the same five hashes, "FLOW PASS" (21 lines, all ok).

COMMITS (oldest first)
- 1c4ae64  Merge origin/build (7383a43).
- 47dc27b  R71: the `fixing` sound names its job in the step a loud job is fixed. `src/game/session.js` line 56 takes the job from the fault being fixed, or from the step's own `fixed` word when the rules have already closed it; `src/game/SOUNDS.md` says so.
- 922c275  R68: the words name what the hand takes, then the thing: "Click: pick up spray bottles (Cleaning cart)", "Click: throw spray bottles (Cleaning cart)". The takes are the map's own `throw` words (`data/map.json`, `noise[].throw`). `things().makers[].takes` carries them; `tools/things.mjs` asks for the exact words.
- f1a3033  The flashlight goes off once the player is in a hiding spot (keyboard). `stage.hide.lightOff` in `config/rules.json` (true; not a Balanced number, no rule reads it), a row "Flashlight off once hidden" on the tuning panel, `window.__game.hideLightOff(on)` for tests only, lines in `tools/things.mjs` and `tools/flow.mjs`.
- 6df0160  R72: in a camera's picture the Statue's dark suit is drawn pale. `stage.feed.cloth` in `config/rules.json` (0.08; 0 leaves it as the eyes have it). `src/creatures/standins.js` `onCamera(on)`, called from the one place in `src/game/game.js` that draws a camera's picture. `tools/feed.mjs` judges by the checker's own line; one screenshot may take 180 s (your yes of 11:58 PM).
- 6c686ef  Merge origin/build (9725a16).
- b7f622b  Merge origin/build (a414bb1).
- 4449560  Merge origin/build (b1b0989, sound-11).
- c4e3360  Merge origin/build (5bf07f2, records only).

CHECKS
- `npm run balance`: "careless win 4.7% (Round 15: 4.7%, diff +0)" / "average win 54.7% (Round 15: 54.7%, diff +0)" / "careful win 71.2% (Round 15: 71.2%, diff +0)" / "PASS: all within 5 points (58 s, path search on demand)"
- `npm run balance -- --original`: "PASS: 600 of 600 nights identical to the frozen Round 15 simulator"
- `npm run flow`: "FLOW PASS" (21 lines, all ok). New line: the row "Flashlight off once hidden" is on as shipped, and a click takes it off in its one field (before true, after a click false, after a second true).
- `npm run smoke`: "SMOKE PASS"
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five hashes: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, as they were.
- `npm run human`: "HUMAN STEP PASS (39 s)"
- `npm run build`: "built in 564ms"
- `npm run rules:browser`: "RULES IN THE BROWSER PASS"
- `npm run things`: "26 of 26 checks   15.3 min" / "THINGS PASS". New lines: "once in a hiding spot the game has switched the flashlight off; it is on until then, and getting out leaves it off: every spot" (23 of 23; seen on while getting in on all 23); "F switches the flashlight on again inside a hiding spot, and getting out leaves it on" (H2); "with the row "Flashlight off once hidden" off the flashlight stays on in a hiding spot" (H1). The nine things to throw each show the exact words, such as "Click: pick up a gauntlet (Table of helmets)" and "Click: pick up bottles and glasses (Drinks trolley from the reception)".
- `npm run feed` (desktop): "FEED PASS", 9 lines, all ok. Camera 4's mean 50.7 of 255; the R72 lines are below.
- `node tools/feed.mjs --only statue --tier quest --cloth 0.06,0.08`: "FEED PASS".
- `npm run xrtest` (on b7f622b): "59 of 59 checks passed, 0 failed, 0 not judged" / "XRTEST PASS". Line 40, the one that failed on your machine, passed here: "a thing let go with a still hand falls where the hand is: Stack of paint tins: held, the hand still for 0.167 s, then opened: the throw given to the game had a speed of 0 m/s; it came down 0 cm from under the hand". Why the two machines differ is UNKNOWN to me; nothing in this bundle touches the throw.
- `npm run gate` (on b7f622b): every line PASS but "FAIL  branch  on team/night" / "GATE FAILED (1)", as on every bundle from this branch ("approved pictures  23 of 23 hashes match").
- The records the checks rewrote under `out/` are put back (`out/feed.json` too); none is in the bundle.

THE FLASHLIGHT IN A HIDE (your ruling of 10:14 PM)
- What is built: the keyboard's flashlight is switched off in the body step in which the body is first seen hidden, which is the end of the 1.2 s and never its start. F switches it on again inside. Getting out leaves it as it is.
- The 1,000-seed rows before and after (MEASURED, seeds 1 to 1,000, `node tools/bot.mjs --dry` in the three parts of the `night-08` mail): careful 645 of 1,000 before and 645 after, average 497 and 497; caught by Listener, Statue, Lamplighter 158, 97, 54 and 188, 185, 80 before and after; every night's end is the same (one hash over the 1,000 ends of each skill is equal). They cannot move: the scripted player has its own flashlight and does not read the setting. So the rows say nothing about a person; that is UNKNOWN until a person plays.
- What the rules do with the one step (STATED from `src/sim/night.js`, MEASURED on seeds 1 to 1,000): the Round 15 player's head does not think while getting in, so its flashlight stays as it was at the press through the step it is in, and is off from the step after. The simulator's own player is in with the flashlight on in that one step 176 times of 4,171 (careful) and 344 of 5,820 (average); the body 186 of 4,157 and 354 of 5,920. The game's switch-off lands in the same place, so a person now gets what the scripted players always had.
- The headset is not changed by this bundle: its flashlight is the headset's own (`src/xr/input.js`). See the REQUEST below.

R72
(a) Why the two measures differ. Both compare what a player has in front of him: the page's own view at 960 by 540 with the tablet up, and of it the part where the camera's picture sits, in squares of 4 pixels that differ by more than 12 of 255. They differ in three small things: the checker waits 54 s for the Statue to walk out where mine leaves it out with a test-only setting in the same seconds; the seed (5 and 1); and where the grid of squares starts (2 or 3 pixels apart). The third is the cause. MEASURED on my own two pictures of `night-07`: counted at each of the 16 places the grid can start, the same two pictures give 8 to 14 squares. With the checker's own part of the frame and its own grid, before the cure: 9 to 14 on `desktop` (11 at the checker's start) and 8 to 14 on `quest` (10). The figure is about 6 pixels wide and 45 tall in that picture and its suit differed from the room by about the mark of 12 itself, so only the bronze head and hands were sure and the rest came and went with the grid. Neither tool was wrong; mine passed its own line by luck of the grid. The checker's line is the right bar and my tool now judges by it, at all 16 starts, taking the least.
(b) The cure. A security camera sees by infrared, in which dark cloth is pale. While a camera's picture is drawn, the suit's colour is the grey of `stage.feed.cloth`; it is lit only by the camera's own plain light (`stage.nightSight`) and gives off nothing. The eyes' own view, the capture frames and the rules never have it; no room light, no bake level, no camera and no Film setting is touched.
- MEASURED (seed 1, 960 by 540, room dark, the checker's part of the frame: squares changed, least to most over the 16 starts of the grid, and the mean difference of the changed squares at the least count, of 255; the 0.08 row is from the tree of this bundle, b7f622b; on the tree merged with 9725a16 an hour earlier `desktop` gave 15 to 19 and 46.5; the other rows are from the tree before the merges):

| `stage.feed.cloth` | `desktop` squares | `desktop` difference | `quest` squares | `quest` difference |
|---|---|---|---|---|
| 0 (before) | 9 to 14 | 32.3 | 8 to 14 | 36.0 |
| 0.02 | 7 to 10 | 34.3 | not run | not run |
| 0.04 | 8 to 13 | 37.5 | not run | not run |
| 0.06 | 14 to 19 | 37.8 | 14 to 19 | 40.3 |
| 0.08 (kept) | 15 to 18 | 46.1 | 15 to 19 | 49.0 |
| 0.1 | 16 to 20 | 52.6 | not run | not run |
| 0.15 | 17 to 23 | 65.6 | 17 to 21 | 67.6 |
| 0.3 | 20 to 23 | 79.8 | 19 to 23 | 84.7 |
| 0.5 | 21 to 24 | 91.3 | 20 to 24 | 95.0 |

- At 0.02 and 0.04 the count is lower than before: the suit is then as bright as the room behind it and only the head and hands are left.
- 0.08 is kept: the lowest tried that clears twelve by three squares at every start on both settings. From 0.15 up the figure is the brightest thing in the picture and reads as a lit tube, not a figure; I looked at each.
- A second line asks that what changes is a standing figure: 3 squares wide and 9 to 10 tall at every start, on both settings.
- I did not run the checker's own `cameras` kind (it plays many nights); the line is its line as written in `tools/play-cameras.mjs` and `tools/play-lib.mjs`, with the Statue left out by the test-only setting instead of the 54 s wait. So the checker's own run is the proof; mine is STATED to be the same measure.
- Does it carry to the real Statue? The way does: it is the camera's picture that changes, not the stand-in's shape, and the real Statue is as tall and as thin, so it is the same 6 by 45 pixels. The number does not carry as it is: on a model whose suit is a painted texture, a grey of 0.08 would darken it, so there the suit is drawn with its texture left out, or its colour is raised instead. One line in `onCamera`, to be measured with the same check when the model comes.
- It is not one cure with R38. R38 is the eyes' own view, where the creature must not shine; this is a camera's picture. R38 stays open.

YOUR ITEM 5: GETTING IN, THE BODY BESIDE THE SIMULATOR'S PLAYER (a measure only; nothing is changed on it)
MEASURED, seeds 1 to 1,000, each skill, `/tmp/r/getin.mjs` on the tree before the flashlight commit (not in the bundle; it can be a tool if you want it kept). The two nights of a seed part ways early, so sets are compared, not pairs.

| | careful, simulator | careful, body | average, simulator | average, body |
|---|---|---|---|---|
| nights won | 703 | 645 | 547 | 497 |
| nights the Statue ends | 53 | 97 | 158 | 185 |
| times in, the Statue awake | 2,145 | 2,112 | 3,583 | 3,656 |
| nights with "saw you get in" | 34 | 54 | 112 | 119 |
| in those: seconds from first wanting the hide to the start of getting in, median (mean) | 1.5 (2.15) | 2.25 (2.79) | 1.5 (4.82) | 1.5 (3.47) |
| the Statue's distance when the hide was first wanted, median (m) | 15.3 | 13.6 | 15.5 | 12.5 |
| at the start of getting in, median (mean) | 16.0 (16.1) | 11.7 (13.6) | 12.6 (12.9) | 11.1 (12.2) |
| at the end, median (mean) | 12.0 (12.9) | 8.5 (10.3) | 9.2 (9.4) | 8.4 (9.2) |
| seen at the end under 5 m, 5 to 10, 10 to 15, 15 to 20, 20 to 30 | 8, 2, 11, 6, 7 | 7, 23, 16, 4, 4 | 24, 37, 34, 16, 1 | 30, 39, 30, 19, 1 |
| the flashlight on at the end | 14 of 34 | 28 of 54 | 57 of 112 | 50 of 119 |

- Getting in takes 1.25 s (5 steps) for both, always.
- Careful: the body is seen getting in on 20 nights more (54 against 34), and all of the more is with the Statue 5 to 15 m off at the end (39 against 13). At the median it starts getting in 0.75 s (3 steps) later after first wanting the hide, with the Statue 4.3 m nearer at the start and 3.5 m nearer at the end. Three steps at the Statue's chase speed of 3.2 m/s are 2.4 m, so the lateness is at most a little over half of it. The rest is there before the walk to the spot begins: the body first wants the hide with the Statue 1.7 m nearer at the median, and of the times it was seen, 11 began under 10 m against 2. Why it first wants the hide later is UNKNOWN; I have not measured it.
- Average: seen getting in is nearly the same for both (119 against 112), with the same wait at the median. So for average this is not the largest part of what is left, by this count: the Statue ends 27 nights more for the body, 7 of them at most here.
- This is not the count of the gap table (careful +19, average +13): by my notes that one was taken from the nights the Statue ended with the player hidden, and this one is every night in which the Statue saw the getting in. I have not set the two side by side.

WHAT I DECIDED AND WHY
- The flashlight is switched off by the source of the keys, where the flashlight lives, and not by the body or the rules: the rules' step and the body are as they were, which is why the rows cannot move.
- `stage.feed.cloth` is the camera's, beside `stage.feed.level`; it is not `stage.glow`, which is the eyes'.
- `tools/feed.mjs` keeps its old line (twelve squares of 3,520 in its own cut) beside the two new ones; a part of the check or another Play setting writes `out/feed-<setting>[-part].json`, so `out/feed.json` stays the whole check on `desktop`.

ANSWER, R79: the headset's catch uses the same lunge (STATED from the code). `src/game/game.js` poses the stand-in with `creatures.lunge` for both; `src/xr/index.js` (`catchOnHead`, lines 148 to 164) then moves that posed stand-in from the flat view's place to the head's. So a nearer lunge and a lit Statue in `src/creatures/standins.js` and `stage.catch` reach the headset with no change there.

YOUR MAIL OF 1:10 AM
- R72: read, nothing changed: `stage.feed.cloth` 0.08 stays as the stand-in's look in the camera's picture only.
- R80 and R81 (a) to (d) are not in this bundle; they are in work for `night-10` with R79. Two answers now, STATED from the code and not yet measured: (c) the test-only set of `stage.hide.dim` changes the number but the page's dark layer was painted once when the game was built, so the set did not reach it; that is a fault of mine and is cured in `night-10`. (d) The rules take a catch when the Statue is 1.0 m or less from the player in a straight line (`catchR`, `src/sim/night.js` line 737). The stand-in is drawn between the rules' last two places, so it is drawn up to one step of the rules behind; at the Statue's chase speed of 3.2 m/s one step is 0.8 m. 1.64 m is inside 1.0 plus 0.8. I will measure it and say MEASURED in `night-10`.

OPEN, in the order I take them unless you say otherwise
1. R79, the catch in the face (half the frame, the light on it, the Statue's too).
2. R77 and R78 (`game.tuning.rows()` with the sentence and the labels, `save()` with its note, `apply` marks "by hand").
3. R81 (a) to (d) and R80.
4. R69 way (1), the knocked thing drawn fallen, with the rows before and after.
5. R70 way (b), the scripted player tips its view to the plate.
6. R63 (b), the four views by kind, with a sheet of one spot of each; H18 near black with the flashlight on is kept in mind for it.
7. R38 and R16 (the Statue apart from a dark wall for the eyes, floor of light 0.05 and 0.1).
8. The four 200-seed what-ifs of the ladder on the new default; `--edge` for average.

REQUEST: the VR builder, `src/xr/` (your ruling 2 of 11:58 PM): the headset's flashlight goes off in the step the body is first seen `hidden` after `entering`, when `live.stage.hide.lightOff !== false`, as `src/game/input.js` line 115 does for the keys; the tuning row and the field are in this bundle.

## What the lead did with it

- Saved here at 2:31 AM MT. The bundle and the picture are in `out/work/bundles/night-09/`. `git bundle verify`: "is okay". Fetched to `refs/bundles/night-09` (tip c4e3360, cut from 5bf07f2; twelve files: `config/rules.json`, `src/capture/interface.js`, `src/creatures/standins.js`, `src/game/SOUNDS.md`, `src/game/body.js`, `src/game/game.js`, `src/game/input.js`, `src/game/session.js`, `src/game/tune.js`, `tools/feed.mjs`, `tools/flow.mjs`, `tools/things.mjs`).
- Not merged when this was written: the lead's slot was held by the push checks of `rooms-b-01`, `play-10` and `xr-09` (`out/work/checks53.sh`). Because it touches `config/rules.json` it gets the long list before a push: gate, both balance runs, `npm run human -- --ghost 200`, `npm run rules:browser`, determinism and smoke. The merge, the checks and the push are in `kit/PROGRESS.md`.
- Its `REQUEST:` line as the chat carried it, word for word: "REQUEST: the VR builder, `src/xr/` (your ruling 2 of 11:58 PM): the headset's flashlight goes off in the step the body is first seen `hidden` after `entering`, when `live.stage.hide.lightOff !== false`, as `src/game/input.js` line 115 does for the keys; the tuning row and the field are in this bundle." It is written as R86 and passed to the VR builder.
- Its picture had not been looked at by the lead when this was written.
- Its numbers go into the records labelled STATED. Its order of open work stands (R79 first). Added behind its item 3, from the hand-play checker's findings of 2:27 AM: R88 (which distance the sting means) and R89 (the Statue's place moves when it should stand), and its part of R87.
