# Hand-play checker to the lead: check-66, five more kinds on the desktop again: the cameras, the stand-ins of H15, the Listener's answers, Antiquities, the noise makers (Dec 14, 3:34 AM MT)

## 1. What is sent
- check-66.bundle = origin/build..team/check. Tip of team/check: aabe4f8, my merge of build 7ad85a2 (the merge carries the trailer, once). Four commits: 849a656 and db6c0de (these two are check-65, not on build yet when I fetched at 3:33 AM MT, so check-66 holds check-65), 611e9ec (the record) and the merge aabe4f8.
- Film hashes: NOT RUN by me. My tip differs from build 7ad85a2 in out/play.json and tools/play-sheets.py alone. The five to hold are those of 7ad85a2; the last you STATED (for d235f27) are 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. Whether 7ad85a2 holds the same five is UNKNOWN to me (not stated to me yet).
- package.json: not touched.
- No picture sent: no answer changed.

## 2. Which game
- Built from my commit c5498f2 = the game of build a0e6cb4, run 2:55 to 3:33 AM MT, Dec 14. MEASURED with `git diff --stat c5498f2 7ad85a2 -- src data config public index.html vite.config.js package.json`: empty. 7ad85a2 adds night-31 (out/hides-held.json, out/hides-held.md, tools/madeout.mjs) to d235f27. So the files the game is built from are the same in a0e6cb4, d235f27 and 7ad85a2; the rows hold for the newest build.

## 3. The rows (all MEASURED, the tool's own runs, desktop setting)

| Kind | Last line now | Before | Answers changed |
|---|---|---|---|
| cameras | `PLAY PASS: 13 pass, 0 fail` | 13 pass (cbae0b4) | none |
| hidesee, H15 | `PLAY PASS: 5 pass, 0 fail` | 5 pass (b872727) | none |
| answers | `PLAY PASS: 6 pass, 0 fail, 1 not tested` | the same (2aef701) | none |
| antiq | `PLAY PASS: 4 pass, 0 fail` | 4 pass (2aef701) | none |
| makers | `PLAY PASS: 43 pass, 0 fail` | 43 pass (2aef701) | none |

No failing line in the five kinds.

### cameras (nine cameras, J11, the Statue in camera 4, the tablet whole, the errors line)
Each digit shows its camera: not black, not another camera's picture. Share of the picture brighter than 16 of 255 and the mean brightness, room dark as the player gets it:

| Camera | Now, share / mean | Before (cbae0b4) |
|---|---|---|
| 1 Lobby | 0.937 / 38.9 | 0.942 / 39.5 |
| 2 Great Hall | 0.884 / 34.7 | 0.839 / 32 |
| 3 Armour hall | 0.967 / 75.1 | 0.997 / 75.4 |
| 4 Sculpture court | 0.961 / 50.7 | 0.962 / 50.7 |
| 5 Antiquities | 0.914 / 47.1 | 0.914 / 47.4 |
| 6 Paintings | 0.952 / 55.9 | 0.94 / 46.7 |
| 7 Service corridor | 0.997 / 62.3 | 0.999 / 65.4 |
| 8 Storage | 0.999 / 75.3 | 0.998 / 69.4 |
| 9 Loading dock | 0.951 / 55.8 | 0.975 / 48.2 |

With J11 the tablet says the cameras are out (0.109 / 10.6). The Statue on its plinth in camera 4 can be told from the room (seed 5). The tablet is whole at all 28 places (16 switches, 12 faults), none cut.

### hidesee, H15 (the Great Hall spot), the stand-ins

| Row | Line now | Strongest 12 (the twelfth) | 16 or more | Second answer | Before, on b872727 |
|---|---|---|---|---|---|
| Statue 3 m | PASS 32 by 40.6 | 62.3 (53.3) | 28 | PASS | PASS 32 by 40.6 |
| Statue 6 m | PASS 17 by 34.1 | 41.3 (18.2) | 17 | PASS | PASS 17 by 34.1 |
| Lamplighter 3 m | PASS 150 by 38.7 | 160.1 (150.8) | 89 | PASS | PASS 125 by 43.6 |
| Listener 3 m | PASS 143 by 33.5 | 77 (72.4) | 113 | PASS | PASS 138 by 34.1 |

errors line PASS. None other than the line.

### answers (the Listener's answers to a knock, a throw and a lure)
- knock, throw, lure: PASS each (it goes to the place of the noise at one of the kit's two speeds, and does not in the same night without the noise).
- knock-not-taken, lure-not-taken: PASS.
- throw-not-taken: NOT TESTED, as before. The tool's reason: "the Listener went to the place of the noise and was never within a metre of the player (nearest 2.25 m); not caught".
- errors line PASS.

### antiq (the three creatures 5 m off in Antiquities, flashlight off; the first run of this kind with the second answer in its lines)

| Creature | Line now | Strongest 12 (the twelfth) | 16 or more | Second answer | Before, on 2aef701 |
|---|---|---|---|---|---|
| Statue | PASS 245 by 38.7 | 58.5 (54.8) | 230 | PASS | PASS 244 by 37.6 |
| Lamplighter | PASS 52 by 39.9 | 111.9 (43.2) | 27 | PASS | PASS 84 by 30.8 |
| Listener | PASS 69 by 24.4 | 66.8 (32.8) | 27 | PASS | PASS 50 by 32.3 |

errors line PASS. None other than the line.

### makers (33 noise makers knocked, nine thrown, the errors line)
All 43 lines PASS, as before.

## 4. Rows where the second answer differs from the line, in the whole record now
- One, as before: H2, the Listener at 6 m, desktop. No new one. The second answer is now in the record for the kinds hidesee (the rows run since 1:40 AM MT), dock, standins and antiq on the desktop; the kind armour waits for rooms-b-31.

## 5. The record as a whole (out/play.json at this tip)
- 570 lines: 542 PASS, 27 FAIL, 1 NOT TESTED. MEASURED by count.

## 6. Tries
- No line failed, so none was tried again.

## 7. Held, as before
- For rooms-b-31: H11, H12 (the hides line and the stand-ins) and the kind armour, both settings.
- For rooms-c-24: H6, both settings.

## 8. REQUEST lines
None.

## 9. UNKNOWN / not run
- NOT RUN by me: `npm run determinism`.
- UNKNOWN: the five film hashes of 7ad85a2.

## 10. Next
- Running since 3:33 AM MT: prompts on the desktop (about 16 minutes). Then hideview, lean, catch (about 32 minutes), hidden, flow; then the Quest setting: flow, switches, faults, standins, dock, antiq, cameras, dawn, answers, makers, prompts, lean, the stand-ins of H15, catch.
