# Hand-play checker, check-71, Dec 14, 5:35 AM MT

Horror VR Game. The hiding spots of the Armour hall (H11 the sentry box, H12 the campaign tent), the hides line, on both settings, on the game of build 17ef3d5. Asked by the lead's mail 208 (the tip that holds rooms-b-31 and its fold).

## What is sent

- check-71.bundle: origin/build..team/check, four commits, verify ok. Tip 12ee23a = my merge of build 340d72c (records alone on 17ef3d5), trailer once. The two commits of check-70 (f4c9b19, ba9cc62) are in it again because check-70 is not on build yet; the new ones are badd056 (the record) and 12ee23a (the merge).
- It differs from build 340d72c in out/play.json alone. MEASURED (git diff --stat).
- The game the rows ran on: built from my commit ba9cc62 = merge of build 17ef3d5. No game file differs between 17ef3d5 and 340d72c. MEASURED (git diff --stat over src, data, config, public, index.html, vite.config.js, package.json: empty).
- Film hashes: NOT RUN by me. The five of 17ef3d5 are STATED by the lead (mail 209) as the five as before; MEASURED by me only that out/determinism.json on 340d72c names commit 17ef3d5 and holds those five.
- Two sheets, because the answers changed: sheet-rough-hides-p50-armour.jpg (desktop), sheet-rough-hides-p50-armour-quest.jpg (Quest setting). Each 1,600 by 1,464, JPG 88, looked at three ways (480 wide, part by part, brightened four times): the words read, nothing is cut off.

## The rows (all MEASURED, game of build 17ef3d5)

The line's number is the share of the view over 16 of 255 with the room dark and the grain averaged away, without the bars and the words; first the view as left, then turned half round; the bar is 5 in 100 in the better of the two. In square brackets the picture as drawn, a side number.

| setting | spot | before | now | answer |
|---|---|---|---|---|
| desktop | H11, sentry box | FAIL 0.62 / 0.01 [2.22 / 1.95] (game of 3dbdd21) | PASS 13.27 / 0.01 [15.66 / 2.02] | CHANGED to PASS |
| desktop | H12, campaign tent | FAIL 4.8 / 0.01 [6.75 / 2.35] (game of 3dbdd21) | PASS 10.94 / 0.01 [12.43 / 2.36] | CHANGED to PASS |
| Quest | H11, sentry box | FAIL 0.85 / 0.01 [0.97 / 0] (game of 327e68a) | PASS 19.18 / 0.12 [19.1 / 0.1] | CHANGED to PASS |
| Quest | H12, campaign tent | PASS 5.76 / 0.01 [5.49 / 0] (game of 327e68a) | PASS 11.61 / 0.01 [11.24 / 0] | as before, PASS |

- None is ON THE BAR (the nearest is 10.94, 5.94 above it).
- Every part of each line holds in all four rows: gets in within 1.2 s (1.25 measured), the noise of a quiet spot, gets out within 0.8 s (0.75 measured), not black, shows the room, turned to the way out, shut never traps.
- Last line of each run, first try: desktop `PLAY PASS: 3 pass, 0 fail` (5:27:42 to 5:30:36 AM MT); Quest `PLAY PASS: 3 pass, 0 fail` (5:30:36 to 5:33:23 AM MT). The third line of each is "no page errors in the nights of the hiding spots".
- Failing lines: none.

## The lines that changed after a merge

Three lines of mine changed after I merged build 17ef3d5: hides/H11 desktop, hides/H11 Quest, hides/H12 desktop, each from FAIL to PASS. hides/H12 Quest keeps its answer with another number.

## Room builder B's three named faults

No row fails, so none fails by one of them. What the pictures show, by eye, for the quality rounds only:
- H11, as left: a broad pale pool fills the right third of the view from the top down, with a hard upright left edge (the fault B names). A small lit lamp with its cone stands far off on the left. The room turned half round stays black (0.01 desktop, 0.12 Quest).
- H12, as left: a lamp on the left wall with a white bar at its head (the patch at the lens B names) and its cone down the wall to a lit strip of floor; two pale boxes on the floor; a second small lamp far right. Turned half round: black (0.01).
- The cloudy face of the tent: not seen from inside either spot; UNKNOWN from these pictures.

## The record

out/play.json at 12ee23a: 570 lines, 545 PASS, 24 FAIL, 1 NOT TESTED (before: 542, 27, 1). MEASURED.
FAIL rows left: armour desktop, the Statue 5 m off (run on the old game of 3b98de3; its run on 17ef3d5 began 5:33 AM MT); hidesee at 6 m: the Statue at H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 and the Listener at H2 (desktop) and H22: recorded, not cured, as ruled. No hides line fails in the record any more: all 23 spots read PASS on both settings. The rows of H15 and H16 are of older games (desktop 3dbdd21, Quest 327e68a) and stay held for the Great Hall trunk.
Second answer: no made-out row was run in this bundle; the only row that differs stays hidesee H2, the Listener at 6 m, desktop.

## UNKNOWN

- Whether the hides line of H11 and H12 would hold with the pictures' clock stopped (R290 is next after the Armour hall rows; the four numbers above are 5.94 in 100 or more above the bar; the run-to-run difference room builder C gives for H15 is 0.14 in 100 at most, STATED, not measured by me).
- The stand-ins seen from inside H11 and H12, and the Armour hall's stand-ins 5 m off, on this game: running, in the next bundle.

## Next

armour desktop (running since 5:33 AM MT), then the stand-ins from inside H11 and H12 on both settings, armour Quest: check-72, HIGH. Then R290. Then the Quest list.

REQUEST: none. Ruling needed: none.
