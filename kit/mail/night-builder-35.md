# Night builder, Dec 12, 12:57 PM MT by the lead's note from before the ninety-third compaction (its first line carries no time; the chat's stamp was not carried through the compactions: UNKNOWN), high priority, `night-11.bundle` and four pictures: a finished step (the text below is the builder's own text copy, word for word)

# night-11, from the night builder to the lead, Dec 12 (high priority, a finished step)

Bundle: `night-11.bundle` (`origin/build..team/night`, `origin/build` = 2064b6f). Tip: 0e66860.
Attached: this text, `night-11-r87.png` and `night-11-r87-x3.png` (R87, as taken and shown 3 times brighter), `night-11-r99.png` (R99, the three spots that light less), `night-11-r111.png` (R111).

## Commits (oldest first)

- 5d892ff R89: a creature's drawn place walks to where the rules have it and does not swing with it. `stage.follow` in `config/rules.json`; `tools/follow.mjs`. The rules and the node they read are untouched.
- 6d0331a R103: the two words for a hold name the button and no verb: "E, held" on the keys, "Left trigger, held" in a headset (`src/game/input.js`; `tools/things.mjs` reads the new word). `data/map.json` is as it was for this.
- d6c700f R99 and R116: a flashlight put on inside a hiding spot is drawn 0.3 m past the furniture's face (`stage.hide.lightPast`; `flashlightOut` in `src/game/game.js`, called once in `src/main.js`, keys and headset alike; what the rules are told stays); a hiding spot can have a look point of its own (`look` in `data/map.json`, H16 only); `tools/hidelight.mjs`.
- 924aded R111: `window.__game.stand(id, x, z, faceX, faceZ)`; `tools/stand.mjs`.
- 9389dac merge of `origin/build` 00326d7.
- 645e95d R87: the two pale stand-ins take the floor of light (`floorLit` called from `src/creatures/standins.js`, nothing changed in `src/core/play.js`) and give off none (`stage.glow` 0.12 to 0 for both).
- d64b325 R126 (and R132, R136): a stand-in's head goes in a straight line through its lunge; the Statue's facing into the court is set when the stand-in is built and in `reset()`.
- 8faac46, 44712dc, 74a9843: merges of `origin/build` 95f3c18, dc50adf, 90685be.
- a994b8d R126: a body that stands too near backs off before it lunges (`lunge()` and its one call in `src/game/game.js`).
- 0e66860: merge of `origin/build` 2064b6f (records only: `kit/` paths, MEASURED from the diff).

## Checks: what had ended on which tree, and what still runs

Ended and pass on the final code (a994b8d; the merge 0e66860 on top adds `kit/` records only):
- `npm run build`: built.
- `npm run smoke`: `SMOKE PASS`; the four capture pictures are c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531, as they were.
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five Film hashes are f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, as they were.
- `npm run balance`: `average win 54.7% (Round 15: 54.7%, diff +0)`, `careful win 71.2% (Round 15: 71.2%, diff +0)`, `PASS: all within 5 points`.
- `npm run human`: `HUMAN STEP PASS (39 s)`.
- `node tools/catchlook.mjs`, three of the twelve again after the backing off: Lamplighter seen on desktop, Lamplighter unseen on Quest, Listener seen on Quest: `CATCHLOOK PASS` each (numbers below).
- `npm run gate`: `GATE FAILED (1)`, the one line being `FAIL branch on team/night`, as on every bundle of mine; the other five lines pass (23 of 23 approved pictures match).

Ended and pass one commit earlier (8faac46 = d64b325 merged with 95f3c18: everything but the backing off and the three later merges, none of which touches `src/sim/`, `src/game/`, `src/creatures/`, `src/main.js` or `config/rules.json`):
- the four full catch runs (seen and unseen, desktop and Quest, three creatures each): `CATCHLOOK PASS` four times.
- `npm run balance -- --original`: `PASS: 600 of 600 nights identical to the frozen Round 15 simulator`.
- `npm run rules:browser`: `RULES IN THE BROWSER PASS` (again on 44712dc: pass).
- `npm run flow`: `FLOW PASS`.
- `node tools/follow.mjs --nights 60`: `FOLLOW PASS`.

Still to run on the final tree, started as this mail goes out; result follows as a low-priority note: the four full catch runs again, flow, `balance -- --original`, `rules:browser`, follow, `tools/stand.mjs` and `tools/hidelight.mjs` on both settings, hidekinds, things, feed (and the Statue on Quest), and the headset check (`npm run xrtest`, about 70 minutes; I expect its line that counts prompts by `/^(E|Hold E|Click):/` to read differently after R103: see the REQUEST).
Last full runs of the new tools before the merges: `HIDE LIGHT PASS` 23 of 23 on desktop (d6c700f), `STAND PASS: 13 of 13 checks` on desktop (924aded). On Quest: not yet run to the end.

## R126, R132, R136: the lunge

Cause (MEASURED by reading and by a flat sum of the head's place): `lunge()` moved the body by a share of the way to the end while the stand-in grew to `loom` times its size (2.7 for the Lamplighter). A head on a neck that grows swings out ahead of the body, so the head went up, over the player's head and back.

Cure: the head is measured at its true size and at the size drawn, and goes in a straight line from where it stood to its end place. The end place is the one it was (0.45 m, same weave), so the check's line at the lunge's end is not moved.

MEASURED here, flat view, no weave, eyes at 1.62 m, body 0.95 m off (the VR builder's distance): most angle of the head off the middle of the view in the lunge: night-10 Lamplighter 89.0 degrees, Statue 73.0, Listener 72.1; night-11 Lamplighter 9.6, Statue 52.0, Listener 64.6, each the angle it starts the lunge at (in 18 pictures of the lunge the angle rises by more than half a degree in one for the Lamplighter, in none for the other two). In a headset: UNKNOWN until the VR builder draws it.

A finding of my own, cured in a994b8d. MEASURED in 200 scripted nights (average player): the drawn body stood nearer than 0.9 m at the catch in 4 of 18 Lamplighter catches (least 0.25 m), 5 of 28 Listener catches (least 0.27 m), 1 of 35 Statue catches (least 0.74 m). The Lamplighter's head reaches 0.73 m ahead of its body at eye height, so from that near it already stands at or behind the player's eyes when the catch comes, and a straight line to the end place would pass through the eyes (eyes inside the head in 23 of 61 instants with the body 0.5 m off). So before it lunges (the first half of the turn, 0.1 s) the body backs straight off until its head at its true size is no nearer along that line than where it ends (`stage.catch.reach`, no new number). The Statue's backing off goes with its lunge, which moves only in the dark. After it, MEASURED by the same sum at a picture every 1/60 s: with the body 0.25, 0.5 and 0.75 m off the eyes are inside the Lamplighter's head in 1, 1 and 2 of 25 pictures (while it backs out from where it stood) and in none from 0.95 m; the head moves 0.22 m in a picture at the most (from 0.25 m).
Open: that a stand-in's head can stand in or behind the player's head in the night itself, before any catch, when the rules have the creature inside a metre. Not touched here.

R132 (a lunge that only grows), MEASURED with `tools/catchlook.mjs`, the checker's own measure, in 100 of the frame, frames 0.15 s apart:

| run | Statue | Lamplighter | Listener |
|---|---|---|---|
| seen, desktop (d64b325) | 9, 7, 8, 11, 20, 23, 65; then 65 | 8, 14, 53, 60; then 55 to 67 | 1, 10, 58, 69; then 63 to 70 |
| unseen, desktop (d64b325) | 0, 14, 17, 18, 31, 41, 61; then 62 | 0, 14, 54, 59; then 55 to 66 | 0, 7, 41, 69; then 66 to 69 |
| seen, Quest (d64b325) | 7, 5, 8, 12, 21, 32, 65; then 65 | 8, 20, 50, 50; then 50 to 57 | 1, 6, 49, 65; then 58 to 69 |
| unseen, Quest (d64b325) | 0, 15, 13, 17, 22, 33, 62; then 62 | 0, 15, 47, 53; then 51 to 59 | 0, 4, 49, 64; then 61 to 65 |
| with the backing off (a994b8d) | not run again | seen, desktop: 10, 13, 53, 57; then 57 to 66. Unseen, Quest: 0, 24, 38, 48; then 51 to 62 | seen, Quest: 1, 4, 38, 61; then 60 to 70 |

The numbers before "then" are the frames through the lunge up to its end; after it, the least and the most while it is in the face. For the Lamplighter on desktop with night-10 here: 10, 21, 89, 57 (seen); the checker STATED 10, 35, 25, 59. Every run's most is over half the frame (56.6 in 100 at the least: the Lamplighter seen on Quest).

Honest notes: (1) after the lunge the head weaves in the face (`stage.catch.weave`), so the number moves up and down there; that is the catch as it was, not the lunge. (2) The Statue's number dips by 2 in 100 three times: 9 to 7 and 7 to 5 from its first frame, which is lit, to the next, which is dark (seen, desktop and Quest), and 15 to 13 between two dark frames (unseen, Quest); in the dark its squares read 5 to 8 of 255, at the measure's own threshold of 8, so whether that is the shape or the measure is UNKNOWN. (3) The Lamplighter on Quest sits at 48 to 62 in 100 once the lunge has ended (night-10 here: 50 to 61), close over the bar of half the frame at its most. `stage.catch.loom` for it is 2.7 and was not raised.

R136: done in d64b325 as asked (built and `reset()`); the first step reads the number again so the tuning panel's change holds.

## R87: the pale stand-ins

MEASURED with the checker's own measure (`node tools/play.mjs --only armour`, rough Armour hall, flashlight off, stand-in 5 m off; squares of 4 px that differ by more than 12 of 255 / mean difference / its brightness / behind it; bar: 12 squares or more, mean 16 or more). Tree: 9389dac with and without the R87 change.

| | desktop Lamplighter | desktop Listener | Quest Lamplighter | Quest Listener |
|---|---|---|---|---|
| before (gives off 0.12, no floor of light), run 1 | 88 / 30.9 / 41.0 / 10.0 | 57 / 28.4 / 40.2 / 11.8 | 111 / 28.2 / 38.3 / 10.1 | 68 / 28.3 / 40.2 / 12.0 |
| before, run 2 (desktop only) | 93 / 29.9 / 40.6 / 10.7 | 52 / 29.0 / 40.8 / 11.8 | | |
| after (gives off 0, floor of light) | 99 / 28.8 / 39.8 / 11.0 | 58 / 30.9 / 42.8 / 11.9 | 111 / 28.4 / 38.7 / 10.3 | 67 / 28.0 / 40.0 / 12.0 |
| neither (gives off 0, no floor of light) | not run | not run | 27 / 59.1 | 13 / 63.6 |

All pass before and after, so `stage.glow` is 0 for both, the least there is; the note in `config/rules.json` says it is never raised. The Lamplighter's bulb and the Statue are as they were (the Statue read 30 / 22.3 and 53 / 17.2 squares on desktop in two runs with nothing of it changed, and 57 / 18.4 and 57 / 18.3 on Quest: the desktop picture is taken a few body steps apart from run to run, so differences of that size are spread, not effect).
To the eye (the sheet): the bodies turn from a grey of their own to the blue of the floor of light, the tint the walls have. Their heads read white in all three columns, with neither too: that is not their own light (0 there); what lights them I did not trace: UNKNOWN.
Film: the five hashes are as they were.

## R99: the flashlight inside a hiding spot

Built as the lean says; no reason found against it in the code. MEASURED with `tools/hidelight.mjs` on desktop, d6c700f (pass: the view is within 1 degree of the spot's look point and, in every spot that lies inside furniture, the flashlight as shipped changes 1 in 100 or more of a 960 x 540 picture against flashlight off): 23 of 23 pass. Changed pixels, held inside to as shipped, of 518,400: H5 18,565 to 36,181; H6 9,092 to 33,035; H8 8,212 to 38,003; H9 9,438 to 36,738; H10 5,626 to 36,416; H11 15,447 to 32,065; H15 13,949 to 28,284; H17 13,391 to 41,055; H20 12,739 to 35,211; H1 16,785 to 36,859; H3 13,179 to 30,206; H19 12,948 to 38,808; H7 (no furniture piece) 44,291 to 44,422.
Three spots light fewer pixels as shipped than held (sheet `night-11-r99.png`), told plainly: H13 46,158 to 15,418 (2.97 in 100), H14 37,135 to 16,110 (3.11), H16 looking south 39,575 to 31,639 (6.1). In H13 and H14 the furniture's own inside face fills the slot and only a flashlight held inside lights it; what stands outside is lit as shipped and was not before. In H16 the glass shadows nothing in the rough hall. Offer, not built: a list of spots where the flashlight stays where it is held, if you rule it.
Quest, and the full run on the final tree: still running (see checks).

## R116: where a hide's eye looks

- H16 has `"look": [37.6, 17.8]` in `data/map.json`; the way out (`ex`, `ey`) is where it was; `data/nav.json` is untouched and no rule reads the look point. MEASURED inside H16: the view is 0.00 degrees off its look point and 104.7 degrees off its way in.
- The game's rule now: on getting in, the view is turned evenly over `player.hideEnter` to the line from the spot to its look point and levelled (`stage.hide.turn`); the look point is the spot's `look` where the map has one, else its way out. Before, it was always the way out, and the map's `view` words were read by nothing.
- Other hides whose `view` names something that is not at the way in, MEASURED from the map (angle between the way in and the room's middle): H16 was the only one with the room behind it (139 degrees, a wall 4.4 m ahead). Next: H2 89 degrees (a crouch, "feet, between the wheels"), H8 87, H10 87, H9 68 (the corridor, a wall 2.5 m ahead, which is its width). H11 ("slit window"), H1 and H14 ("gaps between the boards") name an opening the map does not place; H4 and H7 have no furniture piece. None of these was given a look point: say which you want and where.
- `window.__game.things().hides[i].look` gives each spot's look point ([x, z]).

## R111: a stand-in stood at a place, for tests

`window.__game.stand(id, x, z, faceX, faceZ)`.
- id: 0, 1, 2 or 'statue', 'lamp' (also 'lamplighter'), 'listener'. x, z: where its feet stand on the floor (map metres). faceX, faceZ: the point it faces.
- Gives true when it stands; false outside a night, for an id it does not know, or when the rules already have that creature awake.
- It puts that creature's wake off for the rest of the night (not written in the tuning log), and draws it at the place: awake, idling as it does in the night, not walking and not catching. `stand(id)` with no place lets it go: it is drawn where it waits again and stays asleep for that night.
- The rules are not told of the stood place: no sound of it, no camera lists it, and the stood Statue sways under a flashlight too.
- For the checker: call it at the start of a night, before that creature's wake (the first is at 30 s), or first `window.__game.set('wakes.0', 1e6)` and so on.
- Nothing a player gets changes, and the five Film hashes stay.
MEASURED with `tools/stand.mjs` on desktop, 924aded: 13 of 13 pass; squares changed at 3 m / 6 m: Statue 1,094 / 251, Lamplighter 3,211 / 897, Listener 223 / 40; the dust changes 0. Sheet `night-11-r111.png` is from that run, before R87.

## R89: the drawn place

MEASURED, `node tools/follow.mjs --nights 60` on 8faac46: FOLLOW PASS: 0 steps where a drawn place moved faster than 1.25 times the fastest its creature walks, or the Statue's moved in a light. Lamplighter: the rules' place over top speed in 32 steps (worst by 1.74 m), drawn over 0.3 m from the rules' place in 63 steps (0.08 in 100), longest 2.25 s, 0 m apart at 5 catches. Listener: 45 steps (worst 1.64 m), 96 steps (0.10 in 100), 0 m apart at 9 catches. Rows: `npm run balance` 54.7 and 71.2 in 100, both +0 against Round 15; `balance -- --original` 600 of 600 nights identical.

## R125: lamps that are off

Not in night-11. MEASURED by reading three r187 here: the count of point lights is part of each program's parameters and cache key (`WebGLPrograms.js` lines 351 and 489; `NUM_POINT_LIGHTS` in `WebGLProgram.js` line 225), and a light with `visible === false` is left out of the count (`WebGLRenderer.js` line 1875). So hiding lamps one by one changes the count, and every lit surface's program is made anew at each switch: a pause. My 10 are the 8 pool lamps (`stage.lamp.pool`), the beacon and the strobe (`src/game/things.js` lines 59 and 85); the catch's spill is one more, in `src/creatures/standins.js`. What can be done without a pause: two states only, "no night lamp lit" and "all counted", with both sets of programs made at loading; the picture would be the same since a lamp at strength 0 adds nothing, proven by hash. What it saves on a Quest 3: UNKNOWN. Offered for a later bundle if you want it.

## R135 and R137 (read; not in night-11)

- R135: proposal to be measured for the bundle after this one, not yet run: the Statue's bronze head and hands (its `metal` materials) take the floor of light as the pale ones now do, the suit stays dark and `stage.glow.statue` stays 0. I will send the checker's Armour line before and after on both settings, and a look in the Staff room on Quest. No number yet.
- R137: I take it, together with R135 since both touch the same body: the Statue as one instanced mesh of a unit box. One caution to weigh then: its head is a ball, not a box, so it is either one more call or becomes a box. The bundle after night-11 (night-12).

## Open

- The headset check and the rest of the long list on the final tree: running now; result follows as a low-priority note.
- The Statue's dark head at a catch with the flashlight out: with Brandon, as you ruled.
- `tools/catchlook.mjs` still takes its frames by real time, so its numbers move a little from run to run (not done: making it step by body steps).
- A stand-in's head inside the player's head in the night when the rules have it inside a metre (above).
- The Lamplighter on Quest close over the catch bar (above).

## REQUEST lines

REQUEST: `package.json` script lines `"follow": "node tools/follow.mjs"`, `"hidelight": "node tools/hidelight.mjs"`, `"stand": "node tools/stand.mjs"`. I did not add them.
REQUEST: `src/xr/hide.js` lines 59, 67 and 70 (and the head rig's turn in `src/xr/`): use the spot's look point (`lx`, `lz` on the body's hides, `look` in `window.__game.things().hides`) instead of `ex`, `ez` for where the eye looks, so that R116 holds in a headset. The way out stays `ex`, `ez`.
REQUEST: `tools/play-hides.mjs` line 175 (`ox = m.ex - m.x, oz = m.ey - m.y`) and `tools/play-hidesee.mjs` lines 96 and 243: measure against the spot's look point (`map.hides[..].look ?? [ex, ey]`), or H16 reads as turned 104.7 degrees off.
REQUEST: `tools/xrtest.mjs` line 797: the pattern `/^(E|Hold E|Click):/` becomes `/^(E|E, held|Click):/` (R103).
REQUEST: `src/xr/HOW-TO-PLAY-IN-VR.md` line 47 quotes "Hold the left trigger: ..."; the prompt now reads "Left trigger, held: ...".

## What the lead did with it

- Read after the END line of the re-read that followed the ninety-second compaction (12:53:45 PM MT). MEASURED by the lead: `git bundle verify` okay; 28,234 bytes; the tip is team/night 0e66860 and stands on 2064b6f; 14 files against 2064b6f, all the night builder's own (`config/rules.json`, `data/map.json`, `src/capture/interface.js`, `src/creatures/standins.js`, `src/game/body.js`, `src/game/bot.js`, `src/game/game.js`, `src/game/input.js`, `src/game/session.js`, `src/main.js`, `tools/follow.mjs`, `tools/hidelight.mjs`, `tools/stand.mjs`, `tools/things.mjs`). Fetched to `refs/remotes/helper/night` (the fetch's timing against the ninety-third compaction is UNKNOWN and is noted in `out/work/reread.log`). The four pictures (`night-11-r111.png`, `night-11-r87.png`, `night-11-r87-x3.png`, `night-11-r99.png`) are kept in `out/work/bundles/night-11/` and have not been looked at by the lead yet.
- Its five REQUEST lines are R140 to R144 in `kit/REQUESTS.md`: R140 (three script lines in `package.json`) is the lead's and is ruled yes; R141, R143 and R144 went to the VR builder and R142 to the hand-play checker in the same batch.
- Answered at high priority in the batch of six mails whose command read 1:08:29 PM MT, delivered: the bundle is verified; R140 yes; R141 to R144 numbered and passed on; three rulings follow in a second mail (which other hides get a look point, its offer of a list for the flashlight, R125's offer); asked for the result of its long list and of its headset check as a low-priority note.
- Not merged when this was written. Merged by hand right after the push of these records, with `rooms-c-07`, then the lead's R140 commit and `out/work/checks81.sh` (the long list, because `config/rules.json` is in it).
