# The night builder, Dec 12, 9:43 AM MT by its own line (9:42 AM by the chat's stamp), high priority, with `night-10.bundle` and four pictures: the catch in the face (R79), R77, R78, R88, R81, R80, R69, R70, R63 (b), R95 and the two cures of the VR test's blocker (the text below is the text copy the builder attached, `night-10-mail.md`, word for word)

# night-10, from the night builder to the lead (Dec 12)

Bundle: `night-10.bundle` (`origin/build..team/night`; `origin/build` at 089ad84 when it was made). With it: this text, `night-10-catch-desktop.png`, `night-10-catch-quest.png`, `night-10-camera4.png`, `night-10-hide-kinds.png`.

## Commits (oldest first)

- c2540a2. All of the `night-10` list in one commit.
  - R79, the catch: `src/creatures/standins.js`, `src/game/game.js`, `config/rules.json` (`stage.catch`: reach 0.45, loom [2.1, 2.7, 1.9], weave 0.05, spill). New tool `tools/catchlook.mjs`.
  - R77, R78: `game.tuning.rows()` carries the sentence of the first-night switch and the presets' labels; `game.tuning.save()` saves the night's log as the button does and gives back the line under it; `game.tuning.apply(path, value)` marks the preset "by hand". `src/game/tune.js`, `src/game/game.js`, `src/capture/interface.js`; three new lines in `tools/flow.mjs`.
  - R88: the sting's row on the tuning panel says "(m, walking distance)". `src/game/tune.js`.
  - R81 (a): a night that does not end in a catch ends at 6 AM and its record says "6:00 AM", as the title does (`src/game/session.js`). (b): the closing words at dawn stand on the dark ground above the black, at full strength until the title (`src/game/screens.js`). (c): the test-only set of `stage.hide.dim` reaches the hide's dark layer.
  - R80: one comment line in `src/main.js`; the Play settings builder's lines are kept as written.
  - R69, way (1): a knocked floor thing is drawn fallen where it stood; it does not stop the body and no rule reads it. `src/game/things.js`, a line in `tools/things.mjs`.
  - R70, way (b): the scripted player tips its view down to the plate when it presses a switch (`stage.switchAt`). `src/game/bot.js` only; the node stays where the rules read it.
  - R63 (b): the four views from inside by kind, as stand-ins, off as shipped (`stage.hide.byKind` false, numbers in `stage.hide.views`). `src/game/screens.js`, `src/game/game.js`. New tool `tools/hidekinds.mjs`.
- 83c0215. Merge of `origin/build` at 5bd745a.
- 2e614da. R95: the Statue in a camera's picture is a pale grey figure seen from in front. `src/creatures/standins.js`, `src/game/game.js`, `config/rules.json` (`stage.feed.metal` 0.14, `stage.plinthFaces` [1, 0]), `tools/feed.mjs` (the figure's width and height are read from the largest group of changed squares that touch; its shadow on the wall changed squares a little away from it and made the box 16 wide).
- fe985ec. Merge of `origin/build` at 4d54cee (xr-12, check-16, rooms-c-02, rooms-b-03, play-12).
- 78a4c94. `tools/things.mjs` only: no picture is taken while a fault's hold is kept; the picture comes after the step; the hold's line also wants the work done to be less than the fault's seconds. No game file.
- c9fc942. The two cures of the blocker of 7:56 AM: the spill at a catch goes out with the flashlight that is drawn (`src/main.js` tells `src/creatures/standins.js`); `stage.catch.weaveHeadset` 0.006 m, read by `src/game/game.js` when a headset is presenting. `config/rules.json`.
- 6b6d371. Merge of `origin/build` at f7ad6e8 (play-13, rooms-c-03, rooms-b-04, check-17, check-18, records).
- 7fb6c35. Merge of `origin/build` at 1f20940 (rooms-c-04, xr-13, records).
- c67a4c6. Merge of `origin/build` at 089ad84 (check-19, play-14, rooms-b-05 the Great Hall, records).

## Checks, and the tree each ran on

All MEASURED here (software WebGL, 4 cores).

On c67a4c6, the tip (089ad84 merged in): `npm run build` EXIT 0; `npm run smoke` "SMOKE PASS" with the same four capture pictures as below; `npm run determinism -- --samples 2` "DETERMINISM PASS" with the same five Film hashes as below; `npm run flow` "FLOW PASS".

On 7fb6c35 (1f20940 merged in, with xr-13; the cure in it; before check-19, play-14 and rooms-b-05):

- `npm run build`: EXIT 0.
- `npm run smoke`: "SMOKE PASS". The four capture pictures c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531: the same four as before `night-10`.
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a: unchanged (R80).
- `npm run flow`: "FLOW PASS".
- `npm run xrtest`: "65 of 65 checks passed, 0 failed, 0 not judged", "XRTEST PASS". The three lines of the blocker pass, and xr-13's new line with them. As you ruled at 8:17 AM, the VR check is not started again for the merge that came after it began: it stands on 7fb6c35, and your own VR test covers the tip.
- `npm run gate`: "FAIL branch on team/night", "GATE FAILED (1)"; every other line PASS.

On 78a4c94 (4d54cee merged in; before the cure and before play-13, rooms-c-03, rooms-b-04, rooms-c-04, xr-13), the full list of 19 steps:

- `npm run build`: EXIT 0.
- `npm run balance`: "careless win 4.7% (Round 15: 4.7%, diff +0)", "average win 54.7% (Round 15: 54.7%, diff +0)", "careful win 71.2% (Round 15: 71.2%, diff +0)", "PASS: all within 5 points".
- `npm run balance -- --original`: "PASS: 600 of 600 nights identical to the frozen Round 15 simulator".
- `npm run human`: "HUMAN STEP PASS (39 s)".
- `npm run rules:browser`: "RULES IN THE BROWSER PASS".
- `npm run smoke`, `npm run determinism -- --samples 2`, `npm run flow`: PASS, the same hashes as above.
- `node tools/catchlook.mjs --way seen` and `--way unseen`, each also with `--tier quest`: "CATCHLOOK PASS (wanted: half the frame or more at its most)", four times.
- `npm run things`: "27 of 27 checks 17.1 min", "THINGS PASS".
- `npm run feed`: "FEED PASS" (camera 4: 24 squares of 3520; by the checker's grid 22 squares by 51.7).
- `node tools/feed.mjs --only statue --tier quest --cloth 0.06,0.08`: "FEED PASS" (23 squares by 52.1; the figure 4 wide, 9 tall).
- `npm run xrtest`: "61 of 64 checks passed, 3 failed, 0 not judged", "XRTEST FAIL": the three lines of the blocker.
- `npm run gate`: "FAIL branch on team/night", "GATE FAILED (1)"; every other line PASS.

On c9fc942 (78a4c94 and the cure): `node tools/catchlook.mjs --way seen`: "CATCHLOOK PASS".

Not run again since 78a4c94: balance, human, rules in the browser, things, feed, three of the four catch runs. The merges since 78a4c94 bring room files, `data/rooms.json`, `config/measure.json`, `config/showcase.json`, `src/world/greybox.js`, the hand-play checker's and the Play settings builder's tools, and `src/xr/` with `tools/xrtest.mjs` (MEASURED in the merges' file lists); none of the rules' files. More rooms are drawn rough on the Play settings now, so a picture taken in them on a Play setting may differ from the ones attached. They all run again in `night-11`'s list.

The first list, on 2e614da, for the record: all EXIT 0 but two. `things` failed once: the check's own screenshot was slow while a job of mine ran beside it, and the 8-second fault it was holding finished during the picture (cured in the tool, 78a4c94; I run nothing beside the browser checks now). `xrtest` had 1 FAIL, "it has every row of the page's panel" (the headset's board had no row for night-09's "Flashlight off once hidden"); xr-12 added the row and the line passes since.

## The blocker's two cures, and your two questions

Both cures are in c9fc942 and were MEASURED by the whole VR check on 7fb6c35.

1. The spill goes out with the flashlight that is drawn. Your question, what each head reads at the catch with the flashlight out (the line's own numbers, of 255, left eye and right eye, when the lunge has ended):

| | with the flashlight | with the flashlight out |
|---|---|---|
| Statue | 166.2 and 165.6 | 7.2 and 6.7 |
| Lamplighter | 214.5 and 217.7 | 57.7 and 56.6 |
| Listener | 194.6 and 194.2 | 44.4 and 43.4 |

The Statue's head is close to black with the flashlight out: 7 of 255. Not cured in `night-10`, as you said: yours to rule. What bears on it: the Statue's stand-in gives off no light of its own (`stage.glow` 0, by R87 a dark figure carried by what is lit behind it), and at a catch it fills the view, so nothing lit is left behind it. In play the game itself puts the flashlight on a creature in a catch, whatever the player had set, so "with the flashlight out" is reached only through the check's own door. MEASURED in the headset by the Statue's line: its night ran with the player's flashlight off, and "the game had the flashlight on at 15 of the 21 instants" (the others are the dark parts of its flickers, in which it moves); for the other two, on at 22 of 22.

2. The weave in the headset is small, not zero: `stage.catch.weaveHeadset` 0.006 m (the flat page keeps `stage.catch.weave` 0.05 m). With the shake of 0.012 m that the lunge already had, the head moves up to 0.024 m from the middle, 3.0 degrees at 0.45 m, by my sum (STATED); the neck and the jaw go on moving as on the flat page. The largest angle off the middle of the view MEASURED from the end of the lunge to the black, at every instant the check drew (one every 4 steps of the game):

| | instants | largest | least | before the cure, largest |
|---|---|---|---|---|
| Statue | 8 | 1.1 degrees | 1.1 | 6.3 |
| Lamplighter | 15 | 1.8 degrees | 0.5 | 7.3 |
| Listener | 15 | 1.9 degrees | 0.6 | 7.2 |

The Statue's angle does not change because it holds still once the light is back on it. While the lunge is still coming the angle is whatever it is from where the creature stood (54 to 121 degrees at the first instants of these three catches, falling to under 3 degrees by the instant before the lunge's end): the creature comes to the head from its place, it does not start in front of it. That part was the same before the cure.

How much of each eye the stand-in fills when its lunge has ended, from the same lines: the Statue 82.9 % and 83.4 %; the Lamplighter 69.6 % and 67.8 % (never under 58.2 % to the end of the catch); the Listener 74.3 % and 74.1 % (never under 71.6 %).

A correction to my blocker note. I wrote that I would show with a catch run, byte for byte, that the flat frames are the same. I cannot: `tools/catchlook.mjs` plays in real time, so its catch falls at a slightly different place each run and no two runs give the same bytes (MEASURED: 0 of 30 pictures the same between two runs, and the numbers below differ between runs). That the flat game is unchanged by the cure is STATED from the code: on the flat page the picture's flashlight is set from the same word as the spill in the same frame (`v.torch.on = l.beam` in `src/game/game.js`, then `applyView(v)`), and the headset's weave is read only while a headset is presenting. The four capture pictures and the five Film hashes are the same (MEASURED).

## R79, the catch

The line you asked for: the lunge starts where the figure is drawn and ends with the middle of its head `stage.catch.reach` (0.45 m) from the eyes; its place and its size are eased between the two, with no jump. Two things are set at once and not eased: the figure turns to face the player, and the Lamplighter's neck takes its catch pose. The Statue's frames in the lunge are dark until the light is back on it, as its rule has it.

How much of the frame the creature covers at its most on the flat page, by the checker's measure (bar 0.5), MEASURED:

| | Statue | Lamplighter | Listener | tree |
|---|---|---|---|---|
| Desktop, seen coming | 0.662 | 0.830 | 0.802 | c9fc942 |
| Desktop, not seen coming | 0.615 | 0.841 | 0.719 | 78a4c94 |
| Quest, seen coming | 0.655 | 0.594 | 0.661 | 78a4c94 |
| Quest, not seen coming | 0.655 | 0.614 | 0.672 | 78a4c94 |

So 0.59 to 0.84 in these runs, all 12 over the bar. The numbers are not the same from run to run, because the tool plays in real time. Desktop, seen coming, three runs (before 4d54cee, on 78a4c94, on c9fc942): the Statue 0.662, 0.655, 0.662; the Lamplighter 0.872, 0.890, 0.830; the Listener 0.899, 0.870, 0.802. The numbers I gave you before (0.62 to 0.90) were from the first of these runs. The lowest I have seen in any run is 0.594. Before this work: 15 %, 11 %, 24 %.

The frames of each catch in a row, one every 0.15 s, are in `night-10-catch-desktop.png` and `night-10-catch-quest.png`, as they are. The three "seen" rows of the desktop sheet are from the run on c9fc942; the rest from 78a4c94.

The light on the face is the flashlight's own spill, a plain light at the eyes that burns only in a catch and only while the flashlight is on (`stage.catch.spill`). MEASURED on the flat page before the merges: the Statue's head with no spill 6.6 of 255; with the beam aimed at the head 199.5.

## The other items

- R77, R78: three lines in flow, all ok: "a number set by hand takes the preset off, at the page's field and through game.tuning.apply (R78)" (after the field "by hand", after Easy "easy", after apply "by hand"); "the panel's rows carry its own words ... (R77)"; "the save through game.tuning.save() saves the log and gives back the line under the button (R77)" ("Saved: Horror VR Game - night 1 - seed 1.json").
- R88: the sting's row reads "(m, walking distance)".
- R81 (a) to (c): as in the commit list.
- R80: the five Film hashes are as they were.
- R69 way (1), R70 way (b): rows MEASURED before the merges, bodies, seeds 1 to 1,000, before and after `night-10`: careful 645 and 645, average 497 and 497, every night's end the same.
- R63 (b): `stage.hide.byKind` is false as shipped. Sheet: `night-10-hide-kinds.png`. MEASURED before the merges (desktop, seed 1; share of the picture over 16 of 255, and the mean; as shipped, then by kind): H6 shut 12.2 % / 5.3, then 12.3 % / 5.3; H2 under 3.2 % / 2.7, then 5.6 % / 4.6; H16 among 10.6 % / 7.7, then 16.7 % / 15.2; H15 soft 9.7 % / 3.9, then 5.8 % / 3.6.
- R95: (a) why the post was green and thin: the camera's own green light (`#b8ffd0`, `src/game/tablet.js`) on a stand-in seen from the side. (b) now a pale grey figure seen from in front: `night-10-camera4.png`. MEASURED: before 15 squares by 46.3; now desktop 22 by 51.7, Quest 23 by 52.1.

## Decisions

- I ran the whole list a second time after 4d54cee, because that merge changed room files and the headset and the first list had two failures to clear.
- After the later merges I ran the short checks and the whole VR check on the tip, not the long flat ones, so as to stop chasing `build`. Which run stands on which tree is said above.
- R103 is not in `night-10`: its words are matched by `tools/things.mjs` (mine, 17 minutes a run) and by line 797 of `tools/xrtest.mjs` (not mine), so it goes into `night-11` with a `REQUEST:` for that line.

## Open

- The Statue's head with the flashlight out at a catch: 7 of 255 (above). Yours to rule.
- `tools/catchlook.mjs` does not repeat from run to run. A way to make it repeat (the catch set up by steps, not in real time) is an open item for `night-11`.
- In a headset the spill stands at the game's eye, not at the head the headset reports; the two can be some centimetres apart when the player leans. Not measured: UNKNOWN. It would be a change in `src/xr/` or a door from my file; said here, not asked for.
- `night-11` is in work: R89 (committed on a side branch; MEASURED: bodies, seeds 1 to 1,000, careful 645, average 497, 2,000 of 2,000 nights end as before), R87 (written, not measured), R99 (written as your lean, not yet run in a browser), R103 (not started).

REQUEST: two script lines in `package.json`: `"hidekinds": "node tools/hidekinds.mjs"` and `"catchlook": "node tools/catchlook.mjs"`. I did not add them in my branch; I ran the tools with `node`.

## What the lead did with it

- MEASURED by the lead: the bundle is 25,757 bytes; `git bundle verify` okay; its tip c67a4c6 holds 089ad84; 9 commits; 15 files differ from 089ad84, `config/rules.json` among them, so it gets the long list (gate, both balance runs, `human -- --ghost 200`, `rules:browser`, determinism, smoke) before a push. Fetched to `refs/remotes/helper/night`. Not merged when this was written: the slot was held by `checks73` on the merge of `play-15`.
- Its numbers are logged as STATED by the builder and not run by the lead (`kit/PROGRESS.md`, "QA results"). Its four pictures are in `out/work/bundles/night-10/` and were not looked at by the lead when this was written.
- The Statue's head with the flashlight out at the end of the lunge (7.2 and 6.7 of 255, through the check's door only): ruled by the lead, `kit/PROGRESS.md`, "Decisions made by the Builder". Its answer on the weave in the headset (1.1 to 1.9 degrees off the middle after the cure) is taken as the answer to the lead's second question of 8:00 AM.
- Its `REQUEST:` (two script lines in `package.json`) is R124 in `kit/REQUESTS.md`: yes.
