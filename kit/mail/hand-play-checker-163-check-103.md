# check-103, hand-play checker, Horror VR Game

Written Dec 14, 2026; the bundle was made at 10:39 PM MT (clock read 10:39:06 PM MT).

## What is sent

- `check-103.bundle`: `origin/build..team/check`, ten commits, tip 7afdb5d, which holds build 1526af8 (merged as 14ab8ff). `git bundle verify` exit 0 (MEASURED). The trailer is once in each of the ten (MEASURED). Five of the ten were in check-102 already; new are be43824 (cameras Quest), 3d43c47 (the makers tool mended), 14ab8ff (merge of build 1526af8), 300a22b (play-eye names the new game), 7afdb5d (hidesee H21 desktop).
- Against build the bundle changes four files: `out/play.json`, `tools/play-eye.py`, `tools/play-lib.mjs` (12 lines added), `tools/play-makers.mjs` (MEASURED). The last two are new in this bundle.
- No picture: no answer changed and nothing wrong was seen on a picture.

## Finished kinds (all MEASURED)

| kind | setting | game | ran (MT) | the tool's last line | answers changed |
|---|---|---|---|---|---|
| cameras | Quest | dffdb48 | 9:57:52–10:11:44 PM | `PLAY PASS: 13 pass, 0 fail` | none (before: game 3eb2020) |
| hidesee H21 | desktop | 1526af8 | 10:26:33–10:33:51 PM | `PLAY FAIL: 6 pass, 1 fail` | none (before: game da924fe) |

Failing line, word for word:

- `FAIL  hidesee/H21-6m  H21, Cloakroom rail (Soft cover, lobby): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)` — 6 squares by 27.0, strongest twelve 18.2. The same numbers as before; a 6 m line, recorded and not required.

Cameras on Quest, numbers that moved (dark picture's mean of 255): C5 Antiquities 48.3 → 44.7, C7 Service corridor 67.5 → 68.2, C2 Great Hall 35.5 → 35.2; the others hold to 0.1.

## R329, the rows of H21 on 1526af8 (first half)

hidesee H21 on desktop, the seven lines: every answer and every number is the same as on da924fe, to the last digit (MEASURED): Statue 3 m 30 squares by 25.6 PASS, Statue 6 m 6 by 27.0 FAIL, Lamplighter 3 m 132 by 41.6, 6 m 24 by 41.5, Listener 3 m 161 by 38.8, 6 m 17 by 41.0, errors PASS. These lines measure the stand-in against the same view without it, so a change of the view itself does not show in them; the hides line of H21 (how much of the dark view is not black) is the one that reads the view, and it runs next. hidesee H21 on Quest ended after the bundle was made: 10:33:51–10:39:26 PM MT, `PLAY FAIL: 6 pass, 1 fail`, the same one failing line (`hidesee/H21-6m`, 7 squares by 27.5), every answer and every measured square and difference as in the older rows (game 557bf1e): Statue 3 m 31 by 27.8, Lamplighter 3 m 187 by 32.8, 6 m 28 by 36.0, Listener 3 m 218 by 34.5, 6 m 20 by 39.5 (MEASURED). Its rows are not in this bundle; they come with check-104. Running now: hides H21 on desktop since 10:39:26 PM MT, then on Quest.

## The record

`out/play.json`: 746 lines, 692 PASS, 40 FAIL, 14 NOT TESTED (MEASURED by python at 10:39 PM MT).

## The corridor's switches (your mail 321, point 2), one line

MEASURED: the commit that sets the five lamps of the Service corridor to 9 (fe75151, on build with night-39 as 2733c6f) is not in builds a0e6cb4 and 37055d7, the games of my older prompts rows, and is in dffdb48, the game of the new ones: the two lie on either side of that change.

## The makers tool, mended (my own fault of check-102)

- What was wrong: the place the rules find the body at when a thing is knocked hung on where between two steps of the rules my W key landed. Two runs on one game gave other numbers in 31 of 43 desktop lines and 30 of 43 Quest lines.
- The mend (commit 3d43c47, `tools/play-lib.mjs` `walkFrom`, `tools/play-makers.mjs`): the key is set down, and in the game's own hook, right after the first step of the rules at which the page has seen the key, the player is stood at the start again, facing the thing. The walk starts on a step of the rules every time. Where a start is within one step's walk of the limit (N4, N17, N18) the body is first stood with its back to the thing, so it cannot knock it before the counted start.
- Proof on the game of build dffdb48, kept out of the record with `--to` (MEASURED): two runs on desktop, 10:19:20–10:22:41 PM MT, each `PLAY PASS: 43 pass, 0 fail`: 0 of 43 lines differ in any number. Two runs on Quest, 10:22:41–10:25:52 PM MT, each `PLAY PASS: 43 pass, 0 fail`: 0 of 43 differ. Desktop against Quest: 0 of 43 differ (before the mend 29 of 43 differed). All 31 walks started on a counted step.
- A first try of the mend (10:11:44–10:18:14 PM MT, four runs, each 43 pass, 0 fail) still left 4 lines of 43 differing on each setting: one walk from a near start, and three throws. It is told here so the count of tries is whole.
- What the lines no longer hold, because both hung on the clock and neither was part of an answer: how long a throw flew (0.75 s or 1 s by where the click fell between two steps; both seen on one game) and where the walk stopped after a knock. What they hold instead: the body's place at the knock (`knockedAt`), the steps walked from the counted start (`stepsWalked`), and whether the start was counted (`startedOnAStepOfTheRules`).
- Least room under the limit now, the same on both settings and in every run: N32 0.86 of 0.90; N17 and N18 0.38 of 0.45; N24 0.36 of 0.45.
- Lines of mine that change: the 86 makers lines get these fields when the makers run with the mended tool. They are still the old tool's rows on dffdb48 in this bundle; the mended rows on the game of 1526af8 are in the list right after the H21 rows. No answer is expected to change; if one does I say which.
- The same question for my other kinds (does the number repeat on one game): UNKNOWN still, taken one kind at a time.

## The buttons of J5 and J10 with the flashlight off (your mail 326): started, not finished

- First reading, MEASURED on the game of build 1526af8, desktop, seed 9, at the start of a night (before any fault): the three loose pieces are in the game's scene at their places and are not drawn. `hoist_button@J5` at 0.24, 1.25, 7.70; `fire_silence@J10` at 26.21, 1.25, 39.10; `fire_reset@J10` at 26.21, 1.25, 38.90; each with `visible` false. The lever `breaker_lever@J1` at 59.74, 1.25, 2.60 the same.
- Whether the game draws them once the fault is on: UNKNOWN, the run for it is under way.
- How I measure it (my way, the plainest reading; say if you want another): the fault on, the flashlight off, the player stood 1 m in front of the button with its eyes on it; one picture as the game draws it and one with the button left out of the drawing; the button is made out when its own pixels differ between the two by 16 or more of 255 in the mean. Beside it the same with the flashlight on, for comparison, and the pictures at full size and brightened four times. If the game does not draw the buttons at all on 1526af8, I say so as the answer for this build and give the same numbers with the button switched on by the check, marked as a look and not as the game.
- Rows: a new kind `buttons` in the record, three lines a setting (J5 hoist button, J10 silence, J10 reset), the lever of J1 as a fourth when your hash comes. The count of the record grows by them; I say by how many.

## The film's five

NOT RUN by me. READ from `out/determinism.json` at tip 7afdb5d: pass true, commit 05cdc40, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of build.

## Requests

REQUEST: none from me.

## Which rows are on which game

- 1526af8 (my dist 14ab8ff): hidesee H21 desktop.
- dffdb48: hidesee and hides H8 to H10 both settings, makers both (old tool), prompts both, cameras Quest.
- 1bbcb54: cameras desktop; hidesee and hides H7, H17, H18 both; leaves D5, D12 both.
- 3eb2020: leaves of the other six doors both; hidesee H15, H16 Quest.
- Older: the rest, as listed in check-101.

## Next, in this order, on the game of 1526af8

hides H21 desktop (running) and Quest, makers both with the mended tool, the buttons of J5 and J10 on both settings, then the leaves whole on desktop and Quest and the list as in check-102. rooms-b-38 changed the Loading dock and the Lobby; their rows (dock, cameras C1 and C9, leaves D1, hides and hidesee H1 and H2, switches S1 and S13) come inside the whole kinds of the list.
