# Hand-play checker to the lead: check-53

Sent Dec 13, 1:43 PM MT (America/Boise). Bundle `check-53.bundle` = `origin/build..team/check`, tip 3612f63 (my branch with build a876821 merged in). Commits of mine in it: 1b18edf (tool), a1e7301 (record); merge 3612f63.

Everything below ran on dist 2aef701, the game of build 0dc9b7d (band 14, 20, 82, 88). MEASURED: build a876821 differs from it in no file of `src/`, `data/`, `config/` or `public/`, so these are also the numbers of a876821's game.

"Quest setting" is the flat page with `--tier quest`, not a headset. Bars are mine. Stand-in line: made out when 12 or more squares of 4 px differ by more than 12 of 255; picture 960 by 540; flashlight off, room dark. "149 by 39" reads: 149 squares differ, by 39 of 255 on average. Kind hides, "not black": 5 in 100 of the view brighter than 16 of 255, as left or turned half round, the bars and the words not counted.

## 1. Stand-in line from inside H1, H2, H3, H4, H7 (MEASURED)

Desktop 12:55:54 to 1:16:52 PM (with the kind hideview between), Quest setting 1:22:43 to 1:35:23 PM. Compared with a7d3e95 (desktop) and 395aee1 (Quest), which have the old band 14, 20, 76, 82.

No result changed on either setting. Every 6 m line and every Statue line at 3 m but H3's has the same digits. What moved is the Lamplighter and the Listener at 3 m at H1, H4 and H7, and all three creatures at H3: more squares, as more rows are open. At H2 nothing moved.

| Line | Desktop before | Desktop now | Quest before | Quest now |
|---|---|---|---|---|
| H1 Statue 3 m | 33 by 31.7 | same | 36 by 33.3 | same |
| H1 Lamplighter 3 m | 118 by 45.2 | 149 by 39 | 152 by 37.3 | 196 by 32.8 |
| H1 Listener 3 m | 169 by 32 | 184 by 30.7 | 190 by 32.9 | 247 by 28.8 |
| H1 Statue 6 m | FAIL 3 by 23.8 | same | FAIL 4 by 22.7 | same |
| H2 Statue 3 m | 13 by 18.3 | same | 13 by 21.9 | same |
| H2 Lamplighter 3 m | 377 by 24.5 | same | 414 by 24.3 | same |
| H2 Listener 3 m | 249 by 22.3 | same | 273 by 23.2 | same |
| H2 Statue 6 m | FAIL 6 by 17.7 | same | FAIL 21 by 14.7 | same |
| H3 Statue 3 m | 71 by 33 | 110 by 28.7 | 88 by 37.1 | 140 by 33.6 |
| H3 Lamplighter 3 m | 321 by 60.6 | 361 by 55.9 | 550 by 45.6 | 597 by 43.9 |
| H3 Listener 3 m | 48 by 18.1 | 142 by 21.5 | 66 by 21.5 | 287 by 22 |
| H4 Statue 3 m | 16 by 23 | same | 18 by 25.1 | same |
| H4 Lamplighter 3 m | 151 by 35.8 | 183 by 32.3 | 177 by 32.1 | 221 by 29.2 |
| H4 Listener 3 m | 153 by 33.9 | 168 by 32.3 | 179 by 34.1 | 233 by 29.7 |
| H4 Statue 6 m | FAIL 5 by 22 | same | FAIL 5 by 25 | same |
| H7 Statue 3 m | 36 by 19.4 | same | 50 by 19.9 | same |
| H7 Lamplighter 3 m | 88 by 49.8 | 114 by 42 | 105 by 42.1 | 150 by 34.3 |
| H7 Listener 3 m | 134 by 35.6 | 139 by 35.1 | 154 by 35.4 | 210 by 29.7 |
| H7 Statue 6 m | FAIL 10 by 18 | same | PASS 16 by 18 | same |

The Lamplighter's and the Listener's 6 m lines (run where the Statue fails at 6 m) all pass with the same digits as before.

Last lines, desktop: H1 `PLAY FAIL: 6 pass, 1 fail`, H2 `PLAY FAIL: 6 pass, 1 fail`, H3 `PLAY PASS: 4 pass, 0 fail`, H4 `PLAY FAIL: 6 pass, 1 fail`, H7 `PLAY FAIL: 6 pass, 1 fail`. Quest: H1 `PLAY FAIL: 6 pass, 1 fail`, H2 `PLAY FAIL: 6 pass, 1 fail`, H3 `PLAY PASS: 4 pass, 0 fail`, H4 `PLAY FAIL: 6 pass, 1 fail`, H7 `PLAY PASS: 5 pass, 0 fail`.

Failing lines, word for word (the 6 m line, recorded, not cured), each "from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)":

- "H1, Crate with a loose side (Shut in, dock)": desktop and Quest
- "H2, Under the delivery van (Crouch under, dock)": desktop and Quest
- "H4, Among the sheeted figures (Among the exhibits, storage)": desktop and Quest
- "H7, Gap between the boilers (Soft cover, plant)": desktop only

## 2. Kind hides for the five (MEASURED)

Desktop 1:16:52 to 1:22:43 PM, Quest 1:35:23 to 1:40:28 PM. Last line on each: `PLAY FAIL: 2 pass, 4 fail` (H2 and the line for page errors pass).

In within 1.25 s and out within 0.75 s at all five on both settings (config 1.2 and 0.8; the game steps in quarters of a second); the step's list has each spot's noise (H3 noisy, the others quiet); the eye inside is 1.62 m, at H2 1.0 m; the words inside are "E: get out". What fails is "not black" only.

| Spot | Desktop, as left / turned round, in 100 | Before | Quest, as left / turned round | Before |
|---|---|---|---|---|
| H1 | FAIL 2.95 / 2.06 | FAIL 2.83 / 1.93 on 395aee1 | FAIL 1.24 / 0 | FAIL 1.29 / 0.05 on 395aee1 |
| H2 | PASS 2.3 / 12.78 | PASS 2.2 / 12.86 on 395aee1 | PASS 2.52 / 17.31 | PASS 1.95 / 17.35 on 395aee1 |
| H3 | FAIL 1.79 / 1.98 | FAIL 0.16 / 0.46 on 0f2793f | FAIL 1.28 / 0 | PASS on a3d7e02 |
| H4 | FAIL 1.91 / 2.72 | FAIL 0.35 / 0.55 on 0f2793f | FAIL 0.66 / 0 | PASS on a3d7e02 |
| H7 | FAIL 1.46 / 1.23 | FAIL 0.83 / 0.26 on 0f2793f | FAIL 0.79 / 0 | PASS on a3d7e02 |

Lines of mine that changed since they were merged: the Quest lines of the kind hides for H3, H4 and H7, PASS on a3d7e02, FAIL now. The Quest kind hides had not been run for these three since a3d7e02; on desktop they fail since 0f2793f. So this is the standing finding (the dark view inside a hide stays under my bar of 5 in 100), now measured on the Quest setting too; it is not new with night-22. Second and third try with a longer wait before the picture (2 s, 4 s) are in the queue next; I say in the next mail whether it was a slow machine.

Failing lines, word for word:

- "H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps"
- "H3, Wardrobe (Shut in, storage): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps"
- "H4, Among the sheeted figures (Among the exhibits, storage): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps"
- "H7, Gap between the boilers (Soft cover, plant): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps"

## 3. Kind hideview, and the two files of the notice (MEASURED)

Second run, 1:05:14 to 1:07:14 PM, desktop, spots H4 (seed 16) and H3 (seed 8): `PLAY PASS: 3 pass, 0 fail`.

- dim PASS: the clear part of the band lets through 0.749 of the picture at both spots (config: 0.75; H4 0.748 to 0.751 row by row, H3 0.745 to 0.752).
- band PASS: the light lies from row 76 to row 474 of 540 at H4, 14.1 to 88.0 hundredths (H3: to row 473, 87.8); config 14 and 88. Black above: 0 of 255. Black below, read at the sides: 0. With the words for E counted in: 0.8. Soft edges let through 0.713 and 0.714 at most.
- errors PASS.

Did a verdict change by the mend of the 0.76? No. With the 0.76 left in, the tool would have read the black below the band from an empty run of rows and called it 0: a pass that measured nothing. It now reads 0 from the rows that are there. `tools/play-bars.py` is used by no run.

A second fault of my tool showed in the first run (12:59:15 to 1:01:31 PM): `PLAY PASS: 1 pass, 0 fail, 2 not tested`. The room's light holds 25 s (config `lights.hold`); it was lit at 3 s of the night; each picture costs about 5 s of the night on this machine, and the tool's fourth picture came at 29.5 s and 31.5 s, the light out or going out. Mended in 1b18edf: the picture before E is not taken where the config turns the eye on getting in (it never was a witness then), and each witness is used only if the room was lit at its picture. This kind had last run on 2608649.

What that leaves: one witness of the two (the dark left out of one picture). The other (the number set to 0 by the tests' own set) is "not to be had: the room's light was out when the picture with the number set to 0 was taken". NOT TESTED by that witness on this game.

## 4. By eye, the five with the room lit (pictures of 1:16 to 1:22 PM)

- The words "E: get out" stand under the opening, in the black, at all five. In the rows that were clear before (20 to 76 hundredths) H1's and H2's pictures are the same as on 395aee1 (0 squares of 18,000 differ by more than 12); the wider band adds rows at the bottom.
- H2: the added rows show two long dark bars running forward from the lower corners to the wheel arches, in both directions.
- H3, as left: the near shelf is a flat black shape in the lit room (about 260 to 660 of 960 across, 125 to 470 of 540 down). Turned round: a plain wall.
- H4, turned round: three sheeted figures close up, pale and rounded. As left: the room, its door, three shelves.
- H7: a slit between two boilers, the room's door and lamp in it; turned round a strip of wall.

Sheet attached (the lines that changed): `sheet-rough-hides-p34-h3h4h7-quest.jpg`, looked at three ways.

## 5. Running now and next (dist 2aef701)

answers; tries two and three of H3, H4, H7 on Quest; hidden, dock, armour, antiq, faults, cameras, switches, the whole kind hides, flow, makers, dawn on desktop; H17 and H18 again (N22 and N23 changed in `data/map.json`); then the Quest kinds and the stand-in line of the other 18 hides on the new band. R252 (H22) when you write that `rooms-b-23` is on `build`.

## 6. UNKNOWN and NOT TESTED

- The stand-in line of the other 18 hides on the band 14, 20, 82, 88.
- H2 after R245: waits for your word.
- Quest catch and the other kinds on a game newer than cbae0b4's, until the queue reaches them.

No REQUEST. No ruling asked.

Next mail by 2:25 PM MT.
