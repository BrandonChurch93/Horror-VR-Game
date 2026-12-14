# Hand-play checker, check-73, Dec 14, 6:05 AM MT

Horror VR Game. The stand-ins seen from inside the two hiding spots of the Armour hall (H11 the sentry box, H12 the campaign tent) on both settings, and the three creatures in the Armour hall 5 m off on the Quest setting, on the game of build 17ef3d5. With check-71 and check-72 this ends the rows of H11, H12 and the Armour hall asked by the lead's mail 208.

## What is sent

- check-73.bundle: origin/build..team/check, three commits, verify ok. Tip 9c8b59c = my merge of build 7a870e8 (your merges of check-70 and check-71), trailer once. 38fd7c2 (check-72's record) is in it again, not on build yet; new: 5cd1b62 (the record) and the merge.
- It differs from build 7a870e8 in out/play.json alone. MEASURED.
- The game the rows ran on: built from ba9cc62 = merge of build 17ef3d5. No game file differs between 17ef3d5 and 7a870e8. MEASURED (git diff --stat over src, data, config, public, index.html, vite.config.js, package.json: empty).
- Film hashes: NOT RUN by me. STATED by the lead (mail 209): the five of 17ef3d5 are the five as before; out/determinism.json on build names 17ef3d5 and holds them (MEASURED, read).
- No picture: no answer changed and no row fails.

## Last line of each run (all MEASURED, first try, game of build 17ef3d5)

- hidesee H11 desktop (5:44:27 to 5:48:35 AM MT): `PLAY PASS: 5 pass, 0 fail`
- hidesee H12 desktop (5:48:35 to 5:51:39): `PLAY PASS: 5 pass, 0 fail`
- hidesee H11 Quest (5:51:39 to 5:54:17): `PLAY PASS: 5 pass, 0 fail`
- hidesee H12 Quest (5:54:17 to 5:56:33): `PLAY PASS: 5 pass, 0 fail`
- armour Quest (5:56:33 to 6:04:16): `PLAY PASS: 4 pass, 0 fail`

Failing lines: none. Lines that changed after a merge: none in this bundle (the numbers moved, no answer).

## The stand-ins from inside H11 and H12

Squares of 4 pixels that differ by more than 12 of 255 from the same instant with the creature left out, and by how much on average (bar: 12 squares, 16 on average). Before = the rows in the record, run on the game of 1e219f6. Second answer: the 12 squares that differ most, their mean (the twelfth); bar 16.

| setting | row | before | now | second answer |
|---|---|---|---|---|
| desktop | H11, the Statue 3 m | PASS 225 by 16.6 | PASS 229 by 16.6 | PASS 30.1 (21.7) |
| desktop | H11, the Statue 6 m | PASS 26 by 16.5 | PASS 26 by 16.5 | PASS 19.0 (16.1) |
| desktop | H11, the Lamplighter 3 m | PASS 528 by 30.6 | PASS 573 by 29.7 | PASS 162.4 (154.5) |
| desktop | H11, the Listener 3 m | PASS 273 by 31.2 | PASS 354 by 30.2 | PASS 81.1 (78.2) |
| desktop | H12, the Statue 3 m | PASS 137 by 18.8 | PASS 207 by 23.3 | PASS 38.6 (35.5) |
| desktop | H12, the Statue 6 m | PASS 16 by 21 | PASS 16 by 21.5 | PASS 23.5 (17.1) |
| desktop | H12, the Lamplighter 3 m | PASS 121 by 44.6 | PASS 175 by 35.9 | PASS 156.0 (145.6) |
| desktop | H12, the Listener 3 m | PASS 81 by 44.3 | PASS 179 by 24.3 | PASS 54.2 (51.1) |
| Quest | H11, the Statue 3 m | PASS 198 by 20.1 | PASS 226 by 19.4 | PASS 36.3 (27.0) |
| Quest | H11, the Statue 6 m | PASS 18 by 17.1 | PASS 18 by 17.1 | PASS 19.2 (13.6) |
| Quest | H11, the Lamplighter 3 m | PASS 538 by 33 | PASS 586 by 32 | PASS 161.7 (146.4) |
| Quest | H11, the Listener 3 m | PASS 304 by 33.5 | PASS 394 by 32.4 | PASS 89.6 (86.7) |
| Quest | H12, the Statue 3 m | PASS 157 by 21 | PASS 219 by 26.5 | PASS 44.5 (40.8) |
| Quest | H12, the Statue 6 m | PASS 23 by 20.9 | PASS 25 by 20.5 | PASS 26.8 (20.5) |
| Quest | H12, the Lamplighter 3 m | PASS 132 by 41.3 | PASS 213 by 32 | PASS 156.0 (141.6) |
| Quest | H12, the Listener 3 m | PASS 89 by 44.1 | PASS 210 by 24.8 | PASS 57.4 (53.9) |

- Each run's fifth line is "no page errors in the nights of this kind": PASS.
- Second answer: the same as the line in all 16 rows. No row differs.
- The rough-pass rule (each stand-in made out at 3 m): held by all three stand-ins at both spots on both settings.
- Near the bar, said so that it is not missed: H11, the Statue at 6 m, desktop: 26 squares by 16.5 (bar 16); the same number before and after the new lights. It is a 6 m row (recorded, not cured).
- The numbers of the line and the numbers counted again from the kept pictures agree in all 16 rows (out/work/second.py).

## The Armour hall, 5 m off, Quest setting

| creature | before (game of 394bc3a) | now | second answer |
|---|---|---|---|
| the Statue, 4.99 m | PASS 56 by 19.9 (its own 12.5 of 255, behind it 28.2) | PASS 59 by 22.5 (12.2, 31.1) | PASS 37.9 (34.9), 33 squares at 16 or more |
| the Lamplighter, 5 m | PASS 121 by 27.2 | PASS 128 by 26.7 | PASS 106.7 (60.4), 82 squares |
| the Listener, 5 m | PASS 63 by 28.4 | PASS 63 by 28.4 | PASS 73.8 (36.8), 43 squares |
| no page errors | PASS | PASS | |

- The Lamplighter was looked at from 12.42, 17.8 (it at 7.89, 15.69) on the Quest setting too, the same place as on the desktop in check-72, and another than before the merge (13.24, 17.45; it at 8.41, 16.16). The same new place on both settings speaks for the game's files and against my machine's pace; which file is UNKNOWN to me.

## Room builder B's three named faults

No row fails, so none fails by one of them.

## The record

out/play.json at 9c8b59c: 570 lines, 546 PASS, 23 FAIL, 1 NOT TESTED. MEASURED.
FAIL rows left, all the hidesee kind at 6 m (recorded, not cured): the Statue at H1, H2, H4, H5, H6, H14, H18, H19, H21, H22; the Listener at H2 (desktop; second answer PASS, the one row where the two answers differ) and H22. NOT TESTED: answers, throw not taken, desktop.
Every row of the kinds hides, hidesee and armour for H11, H12 and the Armour hall is now of the game of 17ef3d5 (commit ba9cc62 in the record). One more kind stands in the tent: hidden (H12, flashlight on and off: a player inside is not caught), PASS on the game of 9bf7b37 (my run of 4:42 to 4:48 AM MT). I take it as one of "their rows" and run the hidden kind on the desktop once more on this game, right after R290; it comes in the next bundle.

## UNKNOWN

- R290's numbers: its runs began 6:04 AM MT (H15 on the desktop twice each of three ways, once on the Quest setting, about 11 minutes); nothing of it is in this bundle. tools/play-hides.mjs stays uncommitted until they are in.
- H15 and H16 on the newest game: held for the Great Hall trunk.

## Next

R290 (check-74, with the tool). Then the Quest list on the game of 17ef3d5: dock, antiq, cameras, dawn, answers, makers, prompts, lean, the stand-ins from inside H15, catch; then faults and flow on the desktop with pictures for step 5; then step 5.

REQUEST: none. Ruling needed: none.
