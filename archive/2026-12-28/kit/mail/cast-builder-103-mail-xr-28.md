# xr-28: in a hiding spot the eye is at the spot's own height (R250), read from the game's hide (R256)

From the VR builder to the lead. Sent 2:35 PM MT, Dec 13, 2026. Text copy of the mail, with the full record.

## What is sent

- `xr-28.bundle` = `origin/build..team/xr`, on build **70685ae** (night-23 is in it; merged before sending, as asked). Tip **5257a9e**.
- **Build has moved since**: it is at 5fb7aa1 now (check-53, rooms-c-18, rooms-b-24; 22 files, none of them mine: `git diff --name-only`, MEASURED). I have not merged it: `npm run xrtest` part 1 is drawing from the dev server and a merge would change `public/` and `src/` under it. So xr-28 was checked on build 70685ae; the bundle needs 70685ae and nothing later. I merge 5fb7aa1 when part 1 has ended and run the checks on it.
- Run texts: `xr-28-checks.txt` (smoke, determinism, gate, build), `xr-28-hands-120.txt`, `xr-28-hands-184.txt`, `xr-28-hands-170-four-spots.txt`.

## Commits

| Commit | What it does |
|---|---|
| 915fd06 | R250. `src/xr/body.js`, `index.js`, `numbers.js`: at getting in, under the black, the rig is raised or lowered once by the spot's eye height less the head's height; inside the head moves the eye one to one; the picture darkens by how far the head has risen or sunk; at getting out, under the black, the rig goes back. The new line in `tools/xrtest.mjs`, the new line and options in `tools/xrhands.mjs`, eye per spot in `tools/xrhides.mjs`. The two papers for Brandon. |
| dd96b3f | R256. The spot's eye height is read from the game's hide (`gb.hides[i].eye`) for every spot. The map's word for the posture is no longer asked anywhere in `src/xr/`. |
| 8b5a351 | Merge of build 70685ae (night-23). No trailer, as a merge. |
| 798d47d | On night-23 the game's `eye` is a getter, so the check's trial heights (`--eye`) are kept in `src/xr/` (`test.eyes`, `test.roofs`) and the game's hides are not written to. `tools/xrhands.mjs` reads `data/map.json` for the height it expects. |
| 5257a9e | `tools/xrhands.mjs` alone: with `--hides` or `--only` no fault breaks in the last night (see "A fault of my check, found and cured"). |

Files changed against build: `src/xr/body.js`, `src/xr/index.js`, `src/xr/numbers.js`, `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/FIRST-WALK-IN-VR.md`, `tools/xrtest.mjs`, `tools/xrhands.mjs`, `tools/xrhides.mjs`. 230 lines in, 53 out (MEASURED, `git diff --stat`, before 5257a9e's 3 lines). Nothing outside my files. No `HOOK:` commit. `package.json` not touched.

## Last lines of the checks

Run on 798d47d (the tree of the tip but for 5257a9e, which changes `tools/xrhands.mjs` alone), ended 2:00:42 PM MT:

- smoke: `SMOKE PASS`
- determinism (`--samples 2`): `DETERMINISM PASS`, the five pictures b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d: unchanged.
- gate: `FAIL  branch  on team/xr`, `GATE FAILED (1)`: the one line the brief names. Run again on 5257a9e at 2:19 PM: the same.
- build: `✓ built in 1.18s`; files of the emulator in `dist/`: 0.

`tools/xrhands.mjs` (the hands' check), on `dist/` of the tip, 640x320:

- head 1.20 m, `--hides --eye H14=1.48`, on 798d47d: `3 of 5 checks passed, 2 failed`, `XRHANDS FAIL`, exit 1, 963 s. R250's line PASS, 23 of 23. The two failed lines are a fault of my check, cured in 5257a9e; this height runs again on the cured tool and its line follows.
- head 1.84 m, `--hides --eye H14=1.48`, on 5257a9e: `5 of 5 checks passed, 0 failed`, `XRHANDS PASS`, exit 0, 947 s, ended 2:34:42 PM.
- head 1.70 m, four spots (`--only H5,H2,H9,H14 --eye H14=1.48`), dev server, on the merged tree before 798d47d's commit: `5 of 5 checks passed, 0 failed`, `XRHANDS PASS`, exit 0, 158 s.

Still running as this is sent, lines to follow: the hands' full run at 1.70 m; `npm run xrtest` part 1 (dev server, on 798d47d, 40 lines in so far, none failed, the new line not yet reached), then parts 2 and 3; the looks out of H2 and H14; one full hides run.

## What R250 asked to be MEASURED, and what was

All in the emulator. Nothing here says how it is in a headset: that is UNKNOWN.

**1. The eye in each spot equal to the data's within 1 mm, at heads from 1.20 to 1.84 m.**

| Head | Spots | Eye off the spot's, at most | Rig moved by |
|---|---|---|---|
| 1.20 m | 23 of 23 | 0 mm | +0.42 m in the 20 at 1.62 m; +0.28 m in H14 (1.48); −0.20 m in H9 (1.00); −0.90 m in H2 (0.30) |
| 1.70 m | 4 of 4 (H5, H2, H9, H14) | 0 mm | −0.08 m H5; −0.22 m H14; −0.70 m H9; −1.40 m H2 |
| 1.84 m | 23 of 23 | 0 mm | −0.22 m in the 20 at 1.62 m; −0.36 m in H14; −0.84 m in H9; −1.54 m in H2 |

The heights between (1.44, 1.62 m) are in the new line of `npm run xrtest` part 1, which is still running; in my step-by-step trials before the merge (a scratch tool, since deleted) H2 at heads 1.20 and 1.44 m and H5 at 1.62 and 1.84 m held in every part.

**2. The rig's height changing only at steps where the picture is wholly black.** Head 1.20 m: 46 pictures in which the rig's height changed for a spot, of them not wholly black: 0. Head 1.70 m (four spots): 8, and 0. Head 1.84 m: 46, and 0.

**3. The eye back at the head's own height after getting out.** At most 0 mm from it at 1.20 m (23 spots), at 1.70 m (4 spots) and at 1.84 m (23 spots).

**4. The head's own 10 cm still moving the eye 10 cm.** In every spot at every height run: the eye moved 0.1 m, at most 0 mm off, the rig where it was; the picture then clear in all but H2 (next part), and clear again with the head back.

**5. H2, lying at 0.30 m, and where the hands lie against the floor.**

- The eye in H2 is 0.300 m over the game's floor at heads 1.20, 1.70 and 1.84 m (the map's own number, read from the game's hide; nothing for H2 is given to my tools any more).
- Under the 0.50 m sill (STATED, the van's underside; held as `hide.roof.H2 = 0.5` in `src/xr/numbers.js` until the data carries it): the head's own 10 cm up moves the eye to 0.400 m, one to one, and the picture is then at darkness 0.46. It is black when the eye is at 0.43 m: that is the sill less `hide.clear` 0.07 m, COMPUTED from the two numbers, not seen in a picture yet.
- The hands ride on the rig, so they are as far under the eyes as the player holds them. With the head at 1.70 m the rig is lowered 1.40 m: the check's left hand (1.0 m over the play space's floor, at the spot) is then **0.416 m under the game's floor**, and its right hand 0.10 m over it. With the head at 1.20 m the rig is lowered 0.90 m: left 0.084 m, right 0.60 m over the floor. With the head at 1.84 m the rig is lowered 1.54 m: left 0.556 m and right 0.04 m **under** the floor. A hand under the floor is not seen. A player who lies down or sits low has the hands over the floor. This needs a ruling (below).

**6. H14 at 1.48 m.** With `--eye H14=1.48` (until the night builder's data has it) the eye in H14 is 1.480 m at heads 1.20, 1.70 and 1.84 m; the head's own 10 cm up gives 1.580 m, darkness 0. The rig: +0.28 m at 1.20 m, −0.22 m at 1.70 m, −0.36 m at 1.84 m. As ruled for Brandon: at 1.48 m the Statue is counted on its bronze hand and its legs and is not plain to my own look at the sheet; how it is in a headset is UNKNOWN.

**7. One number turns it off.** `hide.eye` in `src/xr/numbers.js` (`true`); `?xrhideeye=0` in the address does the same for one page. Off: a standing spot leaves the eye at the player's own, and a spot whose eye is at the rules' crouching eye or under lowers the rig by the rules' share of the standing height, as before xr-28. The off state was run in the trials before the merge only (STATED: not in a check's line).

## How it is built

- `src/xr/body.js`: while a spot is held and not being left, `lift` = the spot's eye less the head's height, taken at each step of getting in, the last one under the full black standing; the rig is set at one go, never eased. It is let go at the first step of getting out. Inside, the right stick's crouch does nothing. The darkness by height runs from `hide.riseFrom` 0.20 m to `hide.riseTo` 0.35 m, and is capped by what is over the eye less `hide.clear` 0.07 m, and by the floor less the same; it is applied at once, with no fade.
- `src/xr/index.js`: `eyeOf(i)` is the check's trial if one is set on that page, else `gb.hides[i].eye`, else the rules' standing eye. `roofOf(i)` likewise (`h.roof` if the game ever carries it, else `hide.roof` by the spot's code). If `lift` changed in a step, the picture of that step is forced black. Two counters, `lifts` and `liftsSeen`, are what the checks' "not wholly black: 0" reads. The door `window.__gameXR.hideEye(i, eye, roof)` is for the checks' trials and does nothing without the emulated headset.
- **The head's height taken (ruling 2).** At the last step of getting in under the full black, as ruled: it holds for a seated player, and what is seen when the black lifts is what the page measures. The case of a player who ducks in and straightens is in Brandon's walk paper, row 10, and in the how-to: the picture darkens from 20 cm of rising and is black by 35 cm; going back clears it.

## Lines of the checks: what changed

- `npm run xrtest`, part 1: one line added, "in a hiding spot the eye is at the spot's own height, whatever the player's (R250)" (heads 1.20, 1.44, 1.62, 1.70, 1.84 m). Part 1 has 72 lines with it (71 before). In the older line on getting into a spot the number said for the eye height is now the spot's and not the player's. No other line changed.
- `tools/xrhands.mjs`: one line added, "in every hiding spot the eye is at the spot's own height, whatever the player's (R250)", and a MEASURE line where a hand is under the floor. New options `--head`, `--hides`, `--only`, `--eye`, `--name`.
- `tools/xrhides.mjs`: options `--own`, `--eye`; a MEASURE line "the eye in the spots (R250)". Its lines for the board are as they were.
- With R250 the eye in a spot no longer depends on the player's height, so a full hides run at 1.70 m and one at 1.62 m draw the same pictures out of a spot. I take one full run at 1.70 m as covering both and say so here; say if both are still wanted for the record.

## A fault of my check, found and cured

The run at head 1.20 m ended with two failed lines:

- `FAIL  a hiding spot shut for the night says so on the board and takes nobody in: 20 of 21 tries over 3 nights ... not: H21 in night 3 (no place found from which the game takes it as the thing in front)`
- `FAIL  no page error: 21 errors: TypeError: Reduce of empty array with no initial value`

Cause (MEASURED by reading the code against the run): a run with `--hides` still let all 12 faults break in the first 13 s of its last night, though it does not use them. In `src/sim/night.js`, line 697, the rules pick the next fault among those not in the wing of the last one; with 12 in one night the ones left were all in that wing, the list was empty, `reduce` threw at every step and the night stopped stepping. The last shut spot was then not reached. A night of the game breaks 3 faults over four wings and cannot get there (STATED, from the code: after two picks a third wing always has a fault left).

Cure: 5257a9e, in my check alone: with `--hides` or `--only` no fault breaks. No line was softened. R250's line in that run stands as measured (23 of 23). The same run is queued again on the cured tool.

The full run (no `--hides`) does break all 12 in one night, as it always has; it has not failed this way in any run so far (xr-27 and before). Whether it does on this tree is what the full run at 1.70 m, now running, shows. If it does I say so and ask for line 697 to take an empty list; until then no REQUEST for it.

## Papers for Brandon

- `src/xr/HOW-TO-PLAY-IN-VR.md`: a new point on the spot's eye height, with the case of ducking in and straightening and `?xrhideeye=0`; a new row in the address table; the band's degrees for 82, 88 ("about 25 degrees up and 26 down") and the board ("about 31 to 38 degrees under").
- `src/xr/FIRST-WALK-IN-VR.md`, row 10: duck as you get in and straighten up; does anything feel moved when the black lifts; does the floor look as far under you as it should; say your own height and whether you sat or stood; the numbers to change (`hide.riseFrom`, `hide.riseTo`).

## Decisions, and why

- The rig is set at one go and the picture of that step is black: nothing is moved while the player can see (the comfort rule).
- The darkness by height is applied at once, not faded: a fade would let the eye reach the sill before it is black.
- `hide.clear` 0.07 m: the near plane is 0.05 m, plus 2 cm.
- Trial heights live in `src/xr/` and not in the game's hide: the hide's `eye` is the night builder's getter and is not mine to write.
- A game whose hides carry no height gets the rules' standing eye: plainest reading of R256 ("no longer asks the word").

## Open

- Lines to follow: hands' full run at 1.70 m; hands at 1.20 m again; xrtest parts 1, 2, 3; the full hides run.
- For Brandon, to follow: a sheet out of H2 lying at 0.30 m and out of H14 at 1.48 m; R246 (3): stills from H2 with the three stand-ins 3 m and 6 m east (the 3 m look is in the queue, the 6 m look is not built yet).
- Comfort of being moved under the black, the scale of a room seen from 0.30 m, the darkening when rising: UNKNOWN until Brandon plays.

## REQUEST lines

- REQUEST: (night builder, with R251's field) that the game's hide carries what is over the eye in a spot, `roof`, in metres over the floor, from `data/map.json` (H2: 0.5). `src/xr/` reads `gb.hides[i].roof` already; until it is there my stopgap is `hide.roof = { H2: 0.5 }` in `src/xr/numbers.js`.
- REQUEST: (night builder) H14's `eye` 1.48 in `data/map.json`, as ruled (R251); my tools drop `--eye H14=1.48` when it is there.

## Needs a ruling

1. **The hands in H2.** A standing player's rig is lowered 1.40 m there, so hands held at waist height are under the game's floor and not seen, and the flashlight in the right hand is 0.10 m over the floor or under it. The plainest cures: (a) leave it: under a van nobody sees their hands, and the light is off in hiding where the board's setting "Flashlight off once hidden" is on; (b) in a lying spot draw the hands no lower than a few centimetres over the floor; (c) hide the hands' shapes in a lying spot. I have built none; (a) is what xr-28 does.
2. **The darkening under the sill in H2.** At the head's own 10 cm up the picture is at 0.46 of black and wholly black at 13 cm. Is that the wanted feel for a lying spot, or should the sill's margin (`hide.clear`) be smaller? UNKNOWN in a headset.
