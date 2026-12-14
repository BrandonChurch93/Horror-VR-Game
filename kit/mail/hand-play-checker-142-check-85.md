check-85 of the hand-play checker, Horror VR Game, Dec 14, 2026, 12:03 PM MT. Bundle check-85.bundle (origin/build..team/check): 5 commits, tip ea54579, merged with build 88e4839 (one of the five is that merge; each carries the trailer once; git bundle verify exit 0). Film hashes: `npm run determinism` NOT RUN by me; out/determinism.json on this tree names commit 05cdc40, pass true, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (unchanged).

## What was done since check-84 (11:23 AM)

1. The cameras on the desktop setting, game of build 5d5c694 (before: a0e6cb4), 11:22:24 to 11:38:35 AM: `PLAY PASS: 13 pass, 0 fail`. MEASURED, no result changed. Mean of 255 / share over 16, now (before): camera 1 Lobby 38.9 / 0.938 (38.9 / 0.937); 2 Great Hall 34.8 / 0.883 (34.7 / 0.884); 3 Armour hall 79.5 / 0.969 (75.1 / 0.967); 4 Sculpture court 50.6 / 0.961 (50.7 / 0.961); 5 Antiquities 47.1 / 0.913 (47.1 / 0.914); 6 Paintings 55.9 / 0.953 (55.9 / 0.952); 7 Service corridor 62.3 / 0.997 (the same); 8 Storage 75.3 / 0.999 (the same); 9 Loading dock 55.8 / 0.952 (55.8 / 0.951). So the fold of play-49 moved nothing that I can measure in cameras 2 and 9 on the desktop setting. J11 (cameras out) PASS, the Statue in camera 4 PASS, the whole tablet PASS (28 of 28 places), errors none in 14 nights.
2. Build moved to 88e4839 at 11:39:40 AM with game files changed (17 files, MEASURED with git diff). Reading taken (mail 203: nothing waits on the old game): the cameras on the Quest setting, one minute into their run on the old game, were stopped by hand and are not counted; the record was not touched by them. Merged with the trailer (d76849b), built, and the list goes on the game of build 88e4839 since 11:40:49 AM.
3. The lines from the hiding spots, desktop setting, game of build 88e4839, the narrow ones of finding 4 first. MEASURED; squares of 4 pixels that differ by more than 12 of 255, by the mean difference; bar 12 squares by 16.

| spot | row | before (game) | now on 88e4839 | result |
|---|---|---|---|---|
| H2 | Statue 3 m | 23 by 17.7 (8992768) | 27 by 17.3 | PASS, as before |
| H2 | Statue 6 m | 4 by 18.7 | 4 by 19.1 | FAIL, as before |
| H2 | Lamplighter 3 m | 63 by 19.4 | 63 by 19.6 | PASS |
| H2 | Lamplighter 6 m | 19 by 18.3 | 19 by 18.9 | PASS |
| H2 | Listener 3 m | 43 by 17.4 | 47 by 17.3 | PASS |
| H2 | Listener 6 m | 31 by 15.9 | 32 by 16.3 | **PASS, was FAIL** |
| H4 | Statue 3 m | 22 by 20.5 (0f85955) | 27 by 19.3 | PASS |
| H4 | Statue 6 m | 5 by 21.9 | 5 by 21.8 | FAIL, as before |
| H4 | Lamplighter 3 m / 6 m | 143 by 37.1 / 40 by 31 | 151 by 36 / 40 by 31.1 | PASS |
| H4 | Listener 3 m / 6 m | 142 by 34.5 / 15 by 36.4 | 145 by 34.2 / 16 by 34.8 | PASS |
| H9 | Statue 3 m | 90 by 17 (32afd8d) | 90 by 17.1 | PASS |
| H9 | Statue 6 m | 16 by 26 | 15 by 23.4 | PASS |
| H9 | Lamplighter 3 m | 112 by 46.1 | 119 by 43.8 | PASS |
| H9 | Listener 3 m | 82 by 42.6 | 84 by 42 | PASS |
| H11 | Statue 3 m | 229 by 16.6 (17ef3d5) | 235 by 16.8 | PASS |
| H11 | Statue 6 m | 26 by 16.5 | 29 by 16.3 | PASS |
| H11 | Lamplighter 3 m | 573 by 29.7 | 573 by 29.9 | PASS |
| H11 | Listener 3 m | 354 by 30.2 | 356 by 30.2 | PASS |
| H14 | Statue 3 m | 149 by 17.6 (557bf1e) | 154 by 17.7 | PASS |
| H14 | Statue 6 m | 0 by 0 | 0 by 0 | FAIL, as before |
| H14 | Lamplighter 3 m / 6 m | 185 by 40.9 / 40 by 32.5 | 181 by 41.5 / 40 by 32.5 | PASS |
| H14 | Listener 3 m / 6 m | 150 by 41.8 / 22 by 34.7 | 150 by 41.9 / 23 by 33.9 | PASS |

Runs, each one process, first try: H2 11:40:49 to 11:44:55 `PLAY FAIL: 6 pass, 1 fail`; H4 to 11:48:51 `PLAY FAIL: 6 pass, 1 fail`; H9 to 11:53:00 `PLAY PASS: 5 pass, 0 fail`; H11 to 11:56:26 `PLAY PASS: 5 pass, 0 fail`; H14 to 12:02:38 `PLAY FAIL: 6 pass, 1 fail`. H14's rows are in the record on disk but not in this bundle (the bundle was cut at 12:02, before its end); they come with check-86.

What moved: every count moved by 0 to 8 squares and every mean by at most 2.6; the narrow passes are still narrow (H2 Statue 27 by 17.3, H4 Statue 27 by 19.3, H9 Statue 90 by 17.1, H11 Statue 235 by 16.8 and 29 by 16.3 at 6 m, H14 Statue 154 by 17.7, H2 Listener 47 by 17.3). No pass was lost. One row crossed the bar upward and by little: the Listener 6 m from H2, 16.3 against a bar of 16.

The second answer on these rows: PASS wherever the line passes and FAIL where it fails; no row is left where the two answers differ (the one that was, the Listener 6 m from H2, now passes by both). The before rows of H4, H9 and H14 were made before the second answer existed, so for them it is new, not changed.

## Failing lines of these runs, word for word

- FAIL hidesee/H2-6m (desktop): "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". MEASURED: 4 squares by 19.1; second answer FAIL.
- FAIL hidesee/H4-6m (desktop): "H4, Among the sheeted figures (Among the exhibits, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". MEASURED: 5 squares by 21.8; second answer FAIL.
- FAIL hidesee/H14-6m (desktop): "H14, The crate the bronze came in (Shut in, sculpture): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". MEASURED: 0 squares; second answer FAIL.
The same three failed before. One run each; these lines have no wait to lengthen (the creature is stood and the picture is taken with it and without it at the same instant). MEASURED in each row: the same instant drawn twice differs in 0 squares, so the answer is the game's drawing and not a slow machine.

## One of my lines changed

hidesee H2-listener-6m, desktop: FAIL on the game of build 8992768 (31 squares by 15.9), PASS on 88e4839 (32 squares by 16.3). Picture: sheet-two-h2-listener-6m-p59.jpg (looked at three ways). By eye: the Listener is a small pale blue shape in the lit slot under the van, in the middle of the picture; it can be picked out once brightened, and as drawn it is faint. Which change of the build moved it I cannot say (UNKNOWN): play-52's grain is the likely one by its builder's word, and I did not test that.

## The record now (with H14, on disk)

600 lines: 576 PASS, 22 FAIL, 2 NOT TESTED (before: 575, 23, 2). The 22: the Statue at 6 m from H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 on both settings (20) and the Listener at 6 m from H22 on both (2). NOT TESTED: answers throw-not-taken on both settings.

## Sent to the builders at your word (mail 236, point 4), 11:44 AM, each with the sheets and a text copy

- room builder B (finding 6): sheet-dock.jpg, sheet-antiq-quest.jpg. Text: to-room-builder-b-1.md (attached).
- room builder C (finding 15, Workshop and Paintings): sheet-rough-hides-p44-h5-h4.jpg, sheet-rough-hides-p46-h19-h20.jpg. Text: to-room-builder-c-1.md (attached).
- Play settings builder (finding 15, the court; finding 31): sheet-lamp-aside.jpg, sheet-lamp-aside-quest.jpg, sheet-switches.jpg. Text: to-play-settings-builder-1.md (attached).
I asked nothing of them; each text says the answer goes to you. This is the one time I wrote to anyone but you; I take mail 236 as the leave for these three mails and no more.

New, MEASURED while placing the marks (it changes the words of findings 6, 15 and 31):
- Finding 6: in the Loading dock the red points are there with the flashlight off as well as on, and in the same pictures with the creature left out. In Antiquities they show only with the flashlight on (both settings). My text said "with the flashlight on" for both rooms; that was too narrow for the dock.
- Finding 15: the pale block in the Sculpture court is on the desktop setting too (brightest 128 of 255; Quest 161).
- Finding 31: while a room's light rests the game's words are "E: light switch (the breaker is resting)"; how long is left is still not told.

## players-eye.md

Changed in findings 6, 15, 31, 33 (the cameras' desktop numbers), 34 (two pillars on the desktop sheet of the Great Hall; the mint-green shape in camera 9) and the last bullet of group 8. Not attached now: findings 4 and 14 change again within the hour (H14 above, the hides line of H5 for the grain), and I mail the whole text once, with check-86, so that you replace the file once.

## Running and next

Since 12:02:38 PM: the hides line of H5 on the desktop setting with pictures (finding 14, the grain). Then: the lines from the other 18 spots on the desktop setting; the whole hides kind on the desktop setting; cameras both settings; switches both; the faults J7 to J12 at the full look; prompts, stand-ins, dawn, answers both settings; catch desktop. To add at the end, because their games changed on 88e4839: the noise makers both settings (night-35), the dock both settings (the beacon dome), the flow both, catch Quest. H11 and H12 again when rooms-b-35 is on build.

## UNKNOWN

- Whether the Quest setting's rows moved on 88e4839 (not run yet; by play-52's builder it keeps its bytes).
- Which change moved the Listener 6 m from H2 over the bar.
- The cameras on the Quest setting on any game after 2cbb1f1.

## REQUEST lines

None.
