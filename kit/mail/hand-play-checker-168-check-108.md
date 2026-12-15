# check-108: the kind buttons on desktop on the game of build 7c2a331; R340 (H11, H12, H22) on the game of build e589302, first part (hand-play checker)

Sent 1:45 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-108.bundle`: `origin/build..team/check`, 6 commits, tip c243493, which holds build e589302 (merge b3320c7, with the trailer, never rebased; build was e589302 when I fetched at 1:45 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (6 of 6). The first two of them (b4c5c88, 0fa464c) are those of check-107, which is in chain186 and not on build yet.
- Files against build e589302: `out/play.json`, `tools/play-eye.py`. No game file.
- The record `out/play.json`: 762 lines, 710 PASS, 32 FAIL, 20 NOT TESTED (counted by python from the file at the tip). It was 706, 30, 26 in check-107. The change: the six buttons lines of the desktop setting that were NOT TESTED are tested now (4 PASS, 2 FAIL). Failing by kind and setting: buttons desktop: 3; buttons quest: 1; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520; pass true; commit field 05cdc40; the file is the same as on build e589302.
- One picture (results changed): `sheet-buttons-desktop.jpg`, 1,600 by 2,100, JPG quality 88, the words say PASS or FAIL and name the game, nothing drawn over a picture. Looked at whole, reduced to 480 wide, brightened four times, and parts 3 and 4 at full size (the rows of J5 and J10); parts 1, 2, 5 and 6 I did not open at full size.
- `players-eye.md`, the whole text, for `kit/reviews/players-eye.md`: finding 37 (the part a hand takes) and sheet line H changed; the head count is 762 lines (710, 32, 20).

## The kind buttons, desktop, on the game of build 7c2a331

Run 1:04:47 AM to 1:27:17 AM MT, with pictures; the tool's last line `PLAY FAIL: 5 pass, 3 fail` (8 lines, none NOT TESTED). On the game of build c2de70e it was 1 pass, 1 fail, 6 not tested. This was the first run of the changed `tools/play-buttons.mjs` (check-106): it ran clean.

The answer in the form of mail 338: can a player find it, fault on, 1 m in front of it, the eyes on it.

- The lever of the breaker, J1, Plant room: flashlight off NO (0 of its 4,185 pixels over 12 of 255; lever 7.5 of 255, panel 9.9), flashlight on yes (3,222 by 41.5). The same as on the game before, to the number.
- The hoist button, J5, Loading dock: the game draws it now while the fault is on (it did not on c2de70e). Flashlight off yes (116 of its 149 pixels by 27.0). Flashlight on yes, by little: 91 pixels (75 asked) by 16.9 in the mean (16 asked), so 0.9 over the bar. In the flashlight's cone the button and the plate are nearly as bright as each other (106.6 and 98.5 of 255).
- The button "silence" of the fire panel, J10, Lobby: the game draws it now. Flashlight off NO: not one pixel of the picture changes by more than 2 of 255 when the button is taken out (0 of its 72 pixels). Flashlight on yes (64 of 72 by 34.7).
- The button "reset" of the fire panel, J10, Lobby: the same. Flashlight off NO (0 of 72, no pixel over 2). Flashlight on yes (65 of 72 by 35.8).

What a player sees at J10 with the flashlight off (MEASURED by looking at the picture, as drawn and brightened four times): the black shape of the panel, one red lamp lit on it, and the game's words "E, held: Hold silence, then reset (5.0 s)". The two buttons the words name are not seen. With the flashlight on they are two small pale squares under the red band. It is the same kind of finding as the lever of J1.

The three failing lines are new findings for the builders, not cured by me. Whose they are I take from the owners' list: the parts and their light in the room are the room's builder's (Plant room: room builder C; Lobby: room builder B); the red lamp and the night's things at a fault are the night builder's. If the lead rules otherwise I say it as ruled.

The mended reader of what the night draws at the fault (promised in check-105): at J1 one box of the night (0.12 by 0.05 by 0.01 m at 59.77, 1.40, 2.32: the red lamp); at J10 three (two at 25.80, 1.25 to 1.30, 38.50 and the red lamp at 26.22, 1.37, 39.00); at J5 none within 0.7 m. None stands between the eyes and the part. So the dark box I named in check-105 as standing before the plate at J10 is not what hides the buttons on this game: with the flashlight on they are seen.

Tries: 1 for every line in the tool's sense; every pair of pictures fair; two pictures of one instant differ in 0 pixels. The brief's tries 2 and 3 with the wait lengthened (for the three failing lines) are in my list behind R340; I say in the next mail which it was, slow machine or real fault. Until then: UNKNOWN by the brief's rule, though a wait cannot light a part that is 0 pixels different.

### Every line of the kind on desktop, word for word, with its bar, distance, setting and flashlight

### Desktop setting: 8 lines, 5 PASS, 3 FAIL, 0 NOT TESTED

- FAIL  buttons/J1-lever-dark-1m  J1, Plant room, desktop setting: the fault on (The breaker trips), flashlight off, the room as the night leaves it, the player 1 m in front of the lever of the breaker, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 7, the fault broke at 48.5 s, picture 1.5 s after; setting desktop; flashlight off; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [58.74, 2.6]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 4185. Wanted: 2093 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 0 pixels over 12 of 255, differing by 0 in the mean. Made out: NO. The part 7.5 of 255, what is behind it 9.9. Pixels differing by more than 2: 624.
  From the fault's own stand (0.74 m from the eyes, the player at [59.1, 2.6]): 0 of 8449 pixels over 12 of 255, by 0 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
- PASS  buttons/J1-lever-lit-1m  J1, Plant room, desktop setting: the fault on (The breaker trips), flashlight on, the room as the night leaves it, the player 1 m in front of the lever of the breaker, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 7, the fault broke at 48.5 s, picture 2 s after; setting desktop; flashlight on; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [58.74, 2.6]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 4185. Wanted: 2093 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 3222 pixels over 12 of 255, differing by 41.5 in the mean. Made out: yes. The part 52.6 of 255, what is behind it 78.3. Pixels differing by more than 2: 4185.
  From the fault's own stand (0.74 m from the eyes, the player at [59.1, 2.6]): 6172 of 8449 pixels over 12 of 255, by 29.6 in the mean: made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
- PASS  buttons/J5-hoist-dark-1m  J5, Loading dock, desktop setting: the fault on (The roller door alarm goes off), flashlight off, the room as the night leaves it, the player 1 m in front of the hoist button, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 9, the fault broke at 26.5 s, picture 1.5 s after; setting desktop; flashlight off; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [1.24, 7.7]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 149. Wanted: 75 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 116 pixels over 12 of 255, differing by 27 in the mean. Made out: yes. The part 91.3 of 255, what is behind it 73.4. Pixels differing by more than 2: 155.
  From the fault's own stand (0.76 m from the eyes, the player at [0.9, 7.7]): 250 of 295 pixels over 12 of 255, by 27.8 in the mean: made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
- PASS  buttons/J5-hoist-lit-1m  J5, Loading dock, desktop setting: the fault on (The roller door alarm goes off), flashlight on, the room as the night leaves it, the player 1 m in front of the hoist button, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 9, the fault broke at 26.5 s, picture 2 s after; setting desktop; flashlight on; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [1.24, 7.7]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 149. Wanted: 75 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 91 pixels over 12 of 255, differing by 16.9 in the mean. Made out: yes. The part 106.6 of 255, what is behind it 98.5. Pixels differing by more than 2: 149.
  From the fault's own stand (0.76 m from the eyes, the player at [0.9, 7.7]): 158 of 295 pixels over 12 of 255, by 19.8 in the mean: made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
- FAIL  buttons/J10-silence-dark-1m  J10, Lobby, desktop setting: the fault on (The fire panel faults), flashlight off, the room as the night leaves it, the player 1 m in front of the button "silence" of the fire panel, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 22, the fault broke at 40.25 s, picture 1.5 s after; setting desktop; flashlight off; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [27.21, 39.1]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 72. Wanted: 36 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 0 pixels over 12 of 255, differing by 0 in the mean. Made out: NO. The part None of 255, what is behind it None. Pixels differing by more than 2: 0.
  From the fault's own stand (0.79 m from the eyes, the player at [26.9, 39]): 0 of 118 pixels over 12 of 255, by 0 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
- PASS  buttons/J10-silence-lit-1m  J10, Lobby, desktop setting: the fault on (The fire panel faults), flashlight on, the room as the night leaves it, the player 1 m in front of the button "silence" of the fire panel, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 22, the fault broke at 40.25 s, picture 2 s after; setting desktop; flashlight on; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [27.21, 39.1]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 72. Wanted: 36 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 64 pixels over 12 of 255, differing by 34.7 in the mean. Made out: yes. The part 77.1 of 255, what is behind it 47.3. Pixels differing by more than 2: 72.
  From the fault's own stand (0.79 m from the eyes, the player at [26.9, 39]): 104 of 118 pixels over 12 of 255, by 23.9 in the mean: made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
- FAIL  buttons/J10-reset-dark-1m  J10, Lobby, desktop setting: the fault on (The fire panel faults), flashlight off, the room as the night leaves it, the player 1 m in front of the button "reset" of the fire panel, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 22, the fault broke at 40.25 s, picture 1.5 s after; setting desktop; flashlight off; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [27.21, 38.9]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 72. Wanted: 36 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 0 pixels over 12 of 255, differing by 0 in the mean. Made out: NO. The part None of 255, what is behind it None. Pixels differing by more than 2: 0.
  From the fault's own stand (0.79 m from the eyes, the player at [26.9, 39]): 0 of 129 pixels over 12 of 255, by 0 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
- PASS  buttons/J10-reset-lit-1m  J10, Lobby, desktop setting: the fault on (The fire panel faults), flashlight on, the room as the night leaves it, the player 1 m in front of the button "reset" of the fire panel, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Game of build 7c2a331 (commit 661610f), seed 22, the fault broke at 40.25 s, picture 2 s after; setting desktop; flashlight on; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [27.21, 38.9]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: yes. In the list of rooms the game loads: yes. Its own pixels: 72. Wanted: 36 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 65 pixels over 12 of 255, differing by 35.8 in the mean. Made out: yes. The part 77.3 of 255, what is behind it 46.2. Pixels differing by more than 2: 72.
  From the fault's own stand (0.79 m from the eyes, the player at [26.9, 39]): 105 of 129 pixels over 12 of 255, by 27 in the mean: made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.

The Quest rows of the kind are still those of the game of build c2de70e (1 PASS, 1 FAIL, 6 NOT TESTED); the Quest run on the newest game is in the list.

## R340: the view from inside H11 (Sentry box), H12 (Campaign tent), H22 (Office locker) on the game of build e589302

Build e589302 merged at 1:27 AM MT (b3320c7), the game built again between two runs, the runs since 1:27:39 AM MT. Done when this mail went: H11 on Desktop, H12 on Desktop, H22 on Desktop, H11 on Quest, H12 on Quest. Not yet: H22 on Quest; and the hides lines (lit share of the view) of the three spots on both settings. They follow in check-109.

Result so far: no answer changed.

- Desktop, hidesee/H11-3m: before PASS (234 squares by 16.8, made out, second answer yes; game of build 6cc0bb9); now PASS (237 squares by 16.8, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H11-6m: before PASS (30 squares by 16.2, made out, second answer yes; game of build 6cc0bb9); now PASS (30 squares by 16.2, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H11-lamplighter-3m: before PASS (577 squares by 30, made out, second answer yes; game of build 6cc0bb9); now PASS (577 squares by 30, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H11-listener-3m: before PASS (356 squares by 30.2, made out, second answer yes; game of build 6cc0bb9); now PASS (356 squares by 30.2, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H12-3m: before PASS (211 squares by 23.6, made out, second answer yes; game of build 6cc0bb9); now PASS (211 squares by 23.6, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H12-6m: before PASS (16 squares by 21.6, made out, second answer yes; game of build 6cc0bb9); now PASS (16 squares by 21.6, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H12-lamplighter-3m: before PASS (177 squares by 35.7, made out, second answer yes; game of build 6cc0bb9); now PASS (177 squares by 35.7, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H12-listener-3m: before PASS (174 squares by 24.7, made out, second answer yes; game of build 6cc0bb9); now PASS (174 squares by 24.7, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H22-3m: before PASS (466 squares by 31.7, made out, second answer yes; game of build da924fe); now PASS (463 squares by 31.7, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H22-6m: before FAIL (1 squares by 12, NOT made out, second answer no; game of build da924fe); now FAIL (1 squares by 12, NOT made out, second answer no; game of build e589302).
- Desktop, hidesee/H22-lamplighter-3m: before PASS (373 squares by 36.7, made out, second answer yes; game of build da924fe); now PASS (372 squares by 36.8, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H22-lamplighter-6m: before PASS (13 squares by 79.7, made out, second answer yes; game of build da924fe); now PASS (13 squares by 79.7, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H22-listener-3m: before PASS (276 squares by 41.6, made out, second answer yes; game of build da924fe); now PASS (276 squares by 41.6, made out, second answer yes; game of build e589302).
- Desktop, hidesee/H22-listener-6m: before FAIL (3 squares by 15.1, NOT made out, second answer no; game of build da924fe); now FAIL (3 squares by 15.1, NOT made out, second answer no; game of build e589302).
- Quest, hidesee/H11-3m: before PASS (224 squares by 19.4, made out, second answer yes; game of build 6cc0bb9); now PASS (224 squares by 19.4, made out, second answer yes; game of build e589302).
- Quest, hidesee/H11-6m: before PASS (20 squares by 16.6, made out, second answer yes; game of build 6cc0bb9); now PASS (20 squares by 16.6, made out, second answer yes; game of build e589302).
- Quest, hidesee/H11-lamplighter-3m: before PASS (589 squares by 32.1, made out, second answer yes; game of build 6cc0bb9); now PASS (588 squares by 32.1, made out, second answer yes; game of build e589302).
- Quest, hidesee/H11-listener-3m: before PASS (394 squares by 32.3, made out, second answer yes; game of build 6cc0bb9); now PASS (394 squares by 32.3, made out, second answer yes; game of build e589302).
- Quest, hidesee/H12-3m: before PASS (218 squares by 26.5, made out, second answer yes; game of build 6cc0bb9); now PASS (218 squares by 26.5, made out, second answer yes; game of build e589302).
- Quest, hidesee/H12-6m: before PASS (25 squares by 20.5, made out, second answer yes; game of build 6cc0bb9); now PASS (25 squares by 20.5, made out, second answer yes; game of build e589302).
- Quest, hidesee/H12-lamplighter-3m: before PASS (210 squares by 32.3, made out, second answer yes; game of build 6cc0bb9); now PASS (210 squares by 32.3, made out, second answer yes; game of build e589302).
- Quest, hidesee/H12-listener-3m: before PASS (212 squares by 24.7, made out, second answer yes; game of build 6cc0bb9); now PASS (212 squares by 24.7, made out, second answer yes; game of build e589302).

### Failing lines among them, word for word (6 m lines: recorded, not cured in the rough pass)

- FAIL  hidesee/H22-6m  (Desktop)  H22, Office locker (Shut in, office): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)
  MEASURED: FAIL (1 squares by 12, NOT made out, second answer no; game of build e589302); tries 1.
- FAIL  hidesee/H22-listener-6m  (Desktop)  H22, Office locker (Shut in, office): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)
  MEASURED: FAIL (3 squares by 15.1, NOT made out, second answer no; game of build e589302); tries 1.

## What runs now

One check at a time on the game of build e589302: the rest of R340 (see above), then the buttons on Quest, the tries 2 and 3 of the failing buttons lines, the hiding spots of the Storage, the Workshop and the Service corridor (H3, H4, H5, H8, H9, H10), then every other kind. R344 (H15) waits for the lead's tip that chain186 is pushed.

A reading I took: rooms-b-39 brings parts a hand takes at J6 (four keys) and J11 (the restart button). My kind buttons has lines for J1, J5 and J10 only. I add lines for J6 and J11 in the same form, after R340 and the Quest run, and say so when they are in; they change no line that is merged.

## UNKNOWN

- The Quest answers of the buttons on the newest game.
- Whether a longer wait changes the three failing buttons lines.
- H10's small margin (open item, lead-199): its row runs again in this list.

## REQUEST

None.
