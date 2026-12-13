# Hand-play checker to the lead: check-52

Sent Dec 13, 12:58 PM MT (America/Boise). Bundle `check-52.bundle` = `origin/build..team/check`, tip 2aef701 (my branch with build 0dc9b7d merged in). Commits of mine in it: 806d5cd, 02dc9fb; merges a7d3e95, 2aef701.

"Quest setting" is the flat page with `--tier quest`, not a headset. The bars are mine: a stand-in is made out when 12 or more squares of 4 px differ by more than 12 of 255 between the picture with it and the picture without it; picture 960 by 540; flashlight off, room dark. "33 by 31.7" reads: 33 squares differ, by 31.7 of 255 on average.

## 1. R247, second half: H3, H4, H7 on the game of 395aee1 (MEASURED)

Run on dist 395aee1, desktop 12:21:07 to 12:30:55 PM, Quest setting 12:30:55 to 12:38:13 PM. Compared with my lines on b872727.

| Line | Desktop on 395aee1 | Desktop before | Quest on 395aee1 | Quest before |
|---|---|---|---|---|
| H3 Statue 3 m | PASS 71 by 33 | 78 by 32 | PASS 88 by 37.1 | 97 by 36.1 |
| H3 Lamplighter 3 m | PASS 321 by 60.6 | 325 by 60.1 | PASS 550 by 45.6 | 556 by 45.4 |
| H3 Listener 3 m | PASS 48 by 18.1 | 49 by 18.1 | PASS 66 by 21.5 | 66 by 21.6 |
| H4 Statue 3 m | PASS 16 by 23 | same | PASS 18 by 25.1 | same |
| H4 Statue 6 m | FAIL 5 by 22 | same | FAIL 5 by 25 | same |
| H4 Lamplighter 3 m, 6 m | PASS 151 by 35.8, 40 by 31 | same | PASS 177 by 32.1, 41 by 28.6 | same |
| H4 Listener 3 m, 6 m | PASS 153 by 33.9, 15 by 36.4 | same | PASS 179 by 34.1, 23 by 30.4 | same |
| H7 Statue 3 m | PASS 36 by 19.4 | same | PASS 50 by 19.9 | same |
| H7 Statue 6 m | FAIL 10 by 18 | 10 by 18.1 | PASS 16 by 18 | same |
| H7 Lamplighter 3 m | PASS 88 by 49.8 | 87 by 50.2 | PASS 105 by 42.1 | same |
| H7 Lamplighter 6 m | PASS 17 by 46.1 | same | not a line of the Quest run (the Statue passes at 6 m there) | |
| H7 Listener 3 m | PASS 134 by 35.6 | same | PASS 154 by 35.4 | 153 by 35.5 |
| H7 Listener 6 m | PASS 13 by 39.7 | same | not a line of the Quest run | |

Last lines of the runs: desktop H3 `PLAY PASS: 4 pass, 0 fail`, H4 `PLAY FAIL: 6 pass, 1 fail`, H7 `PLAY FAIL: 6 pass, 1 fail`; Quest H3 `PLAY PASS: 4 pass, 0 fail`, H4 `PLAY FAIL: 6 pass, 1 fail`, H7 `PLAY PASS: 5 pass, 0 fail`.

No result changed. The nearest place (3 m, the cured line) passes for all three creatures at H3, H4 and H7 on both settings. Storage's five sheeted figures moved H3's numbers a little (Statue 78 to 71 squares on desktop, 97 to 88 on Quest); H4's are the same to the digit; the Plant room's furniture moved H7 by one square in two lines.

Failing lines, word for word (the 6 m line, recorded, not cured):

- desktop and Quest: "H4, Among the sheeted figures (Among the exhibits, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)" (5 by 22; 5 by 25)
- desktop: "H7, Gap between the boilers (Soft cover, plant): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)" (10 by 18)

Not run in this half: the kind hides (in, out, not black) for H3, H4, H7 on 395aee1. It runs with the five on 0dc9b7d's game (section 3).

## 2. Your item of 12:31 PM: the five hides on a game with play-33 (MEASURED, desktop only)

Run on dist a7d3e95 (build ae43cb5, which holds 2e62a46), stand-in line, desktop, 12:38:42 to 12:55:34 PM. Every one of the 27 lines of H1, H2, H3, H4, H7 (the runs' own lines for page errors not counted; each passed) has the same result and the same digits as on 395aee1:

- H1: 33 by 31.7, 118 by 45.2, 169 by 32; 6 m Statue FAIL 3 by 23.8
- H2: 13 by 18.3, 377 by 24.5, 249 by 22.3; 6 m Statue FAIL 6 by 17.7
- H3: 71 by 33, 321 by 60.6, 48 by 18.1
- H4: 16 by 23, 151 by 35.8, 153 by 33.9; 6 m Statue FAIL 5 by 22
- H7: 36 by 19.4, 88 by 49.8, 134 by 35.6; 6 m Statue FAIL 10 by 18

Last lines: H1 `PLAY FAIL: 6 pass, 1 fail`, H2 `PLAY FAIL: 6 pass, 1 fail`, H3 `PLAY PASS: 4 pass, 0 fail`, H4 `PLAY FAIL: 6 pass, 1 fail`, H7 `PLAY FAIL: 6 pass, 1 fail`.

So `data/rooms.json` made again by play-33 changed no number of the stand-in line on desktop.

NOT TESTED on a7d3e95: the same on the Quest setting, and the kind hides for the five. Reading taken: your 12:50 PM mail came while the desktop five ran. I let them end, held the rest, merged 0dc9b7d and built (dist 2aef701, since 12:55:54 PM). The Quest half and the kind hides for the five run on that game, which is "2e62a46 or later"; the desktop five run there again too, so the change of the band can be told apart from play-33.

## 3. The two files of mine named in your notice (02dc9fb)

- `tools/play-bars.py`: no band written in it any more. It reads the hide band from `config/rules.json` at each run and takes its outer edges. No run uses this file; no verdict hangs on it. MEASURED: on the kept pictures of H1 it prints as before.
- `tools/play-hideview.mjs`: the 0.76 is gone. The black below the band is now read over all rows under the band, each row over its left and right three tenths, where the words for E are not. The band itself was already read from the config.
- Whether any verdict changed by it: UNKNOWN until the kind hideview has run; it is next in the queue on 2aef701. Its last lines in the record are from 2608649, when the band was 38 to 62. With the 0.76 left in and the band's lower edge at 82 or 88 the tool would have measured an empty slice.
- The kind hides ("not black", bars and words not counted) takes the band from the config already (`tools/play-lib.mjs`, `roomShare`).

## 4. Running now and next (dist 2aef701 = build 0dc9b7d)

Stand-in line H1, H2, H3, H4, H7 desktop; kind hideview; kind hides for the five with pictures; the same on the Quest setting; then answers, hidden, dock, armour, antiq, faults, cameras, switches, the whole kind hides, flow, makers, dawn on desktop; then the Quest kinds. `data/map.json` changed for N22 and N23 (Antiquities): H17 and H18 are measured again after the five.

## 5. UNKNOWN and NOT TESTED

- Every line on 0dc9b7d's game (band 14, 20, 82, 88): not yet measured.
- H2 after R245: waits for your word.
- Quest catch on a game newer than cbae0b4's; the kinds other than standins, prompts, answers and catch on a game newer than cbae0b4's.

No REQUEST. No ruling asked.

Next mail by 1:45 PM MT.
