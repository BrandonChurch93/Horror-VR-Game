# Hand-play checker: check-51, 12:24 PM MT, Dec 13: R247, H1 and H2 from inside on the new Loading dock, both settings

Bundle: check-51.bundle, origin/build..team/check, tip 1c016f4, on build 395aee1 (fetched 12:22 PM MT; no merge needed, build is the commit below mine). One commit. Mine in it: out/play.json, tools/play-answers.mjs (the mend below), tools/play-sheets.py (a sheet of the view as left and turned half round, and the same for the Quest setting).

Tree of every line here: 395aee1 (build 47c01ea with the lead's records on top; against 1e219f6 only data/rooms and public/rooms of dock, plant, storage changed, MEASURED by diff). "Quest setting" is the flat page with the Quest's settings, not a headset.

## 1. The three stand-ins from inside (hidesee). MEASURED.

Flashlight off, time held at 12 s, picture 960 by 540. My bar: 12 squares of 4 pixels differing by more than 12 of 255 between the picture with the stand-in and without, by 16 on average. "Before" is b872727 (the game of build 8c15751).

| Line | Desktop now | Desktop before | Quest now | Quest before |
|---|---|---|---|---|
| H1 Statue 3 m | PASS 33 by 31.7 | 33 by 31.6 | PASS 36 by 33.3 | 36 by 33.3 |
| H1 Statue 6 m (recorded, not cured) | FAIL 3 by 23.8 | 3 by 23.8 | FAIL 4 by 22.7 | 4 by 22.7 |
| H1 Lamplighter 3 m | PASS 118 by 45.2 | 140 by 41 | PASS 152 by 37.3 | 170 by 35.7 |
| H1 Lamplighter 6 m | PASS 25 by 37.4 | 28 by 34.7 | PASS 32 by 30.9 | 40 by 27.4 |
| H1 Listener 3 m | PASS 169 by 32 | 169 by 32 | PASS 190 by 32.9 | 190 by 32.9 |
| H1 Listener 6 m | PASS 21 by 37.9 | 26 by 34.2 | PASS 32 by 31.7 | 43 by 28 |
| H2 Statue 3 m | PASS 13 by 18.3 | 13 by 18.3 | PASS 13 by 21.9 | 13 by 22 |
| H2 Statue 6 m (recorded, not cured) | FAIL 6 by 17.7 | 7 by 18.5 | FAIL 21 by 14.7 | 21 by 15.4 |
| H2 Lamplighter 3 m | PASS 377 by 24.5 | 377 by 24.5 | PASS 414 by 24.3 | 415 by 24.3 |
| H2 Lamplighter 6 m | PASS 78 by 23 | 78 by 23 | PASS 97 by 22.1 | 97 by 22.1 |
| H2 Listener 3 m | PASS 249 by 22.3 | 248 by 22.3 | PASS 273 by 23.2 | 273 by 23.2 |
| H2 Listener 6 m | PASS 37 by 22.9 | 37 by 22.9 | PASS 49 by 22.5 | 49 by 22.5 |

Runs and last lines (each run's seventh line is its errors line, PASS):
- H1 desktop 12:02:46 to 12:06:12 PM MT: PLAY FAIL: 6 pass, 1 fail.
- H2 desktop 12:06:12 to 12:09:58 PM MT: PLAY FAIL: 6 pass, 1 fail.
- H1 Quest 12:12:47 to 12:15:18 PM MT: PLAY FAIL: 6 pass, 1 fail.
- H2 Quest 12:15:18 to 12:18:21 PM MT: PLAY FAIL: 6 pass, 1 fail.

Nearest place: 6 of 6 pass on each setting. No result changed. H2 Statue at 3 m is narrow on both settings: 13 squares, one over the bar.

Failing lines, word for word (the same two on each setting):
- FAIL  hidesee/H1-6m  H1, Crate with a loose side (Shut in, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)
- FAIL  hidesee/H2-6m  H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)

## 2. Getting in, the view, getting out (hides). MEASURED.

My bar for "not black": 5 in 100 of the view brighter than 16 of 255, as the game leaves the view or turned half round, the hide's own green bars and the words not counted. Room dark, flashlight off (the game puts it out once hidden).

| Line | Desktop now | Desktop before (0f2793f) | Quest now | Quest before (8c757d2) |
|---|---|---|---|---|
| H1 | FAIL: 2.8 as left, 1.9 turned round | FAIL: 0.6, 0.5 | FAIL: 1.3, 0.1 | FAIL: 2.0, 0.1 |
| H2 | PASS: 2.2 as left, 12.9 turned round | FAIL: 1.5, 0.1 | PASS: 1.9, 17.3 | FAIL: 2.5, 0.1 |

- Runs: desktop 12:09:58 to 12:12:47 PM MT, PLAY FAIL: 2 pass, 1 fail; Quest 12:18:21 to 12:21:07 PM MT, PLAY FAIL: 2 pass, 1 fail (the second pass in each is the errors line).
- A result changed: hides/H2 FAIL to PASS on both settings. What passes it is the view turned half round: a pale flat sheet close behind the player (see 3).
- In both: E gets in (1.25 s counted in steps of the rules of 0.25 s; my line takes the config's 1.2 s as met at the next step's edge), the step's list has `in hiding`, not noisy; the prompt names the spot; E gets out in 0.75 s; the player walks away. Eye inside: H1 1.62 m, H2 1.0 m (read from the game's state).
- The old Quest numbers count the whole view (the count without the bars and the words came later). The old lines of this kind were from Dec 12 (0f2793f, 8c757d2), so the change lies somewhere between those trees and this one; which commit: UNKNOWN.

Failing line, word for word (both settings):
- FAIL  hides/H1  H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
One run on this tree; on earlier trees three tries gave the same answer. It is far from the bar (2.8 against 5).

## 3. What is seen, by eye, from the stills (as the player gets it, brightened four times, and with the room's light on)

Sheets: sheet-rough-hides-p32-h1h2.jpg (desktop), sheet-rough-hides-p32-h1h2-quest.jpg. Each looked at three ways (480 wide, part by part, brightened four times).

H2, under the delivery van, the eye at 1.0 m:
- As left (towards the look point): the dock is seen as from the open, across to the doorway. The van's walls, roof and floor are not in the picture. Low in the picture, left and right of the middle, stand two dark curved pieces and two dark slabs running towards the player; with the light on they read as the two wheel arches seen from inside the body. In the dark they are a dark mound at the bottom of the band.
- Turned half round: a pale flat sheet fills the middle of the view (280 to 670 of 960 across, from the top of the band to 345 down), with the two arches below it. In the dark it is a blue rectangle, the brightest thing in the picture; it is what lifts the line over the bar. Which piece it is (a panel of the van from inside, or the dock's shutter): UNKNOWN.
- Nothing reads as "feet, between the wheels" (the map's words for this view): the player's eye is at a crouch's height inside the van, not on the floor under it. For R245.

H1, the crate with a loose side:
- As left: four thin dark upright lines stand in the view (about 75, 175, 785 and 885 of 960 across); between them the dock is seen freely (a hanging lamp, a bench, pallets). These lines were in the old picture too.
- Turned half round: the crate's own boards fill the view (with the light on: boards with nail heads; in the dark close to black: 1.9 in 100 desktop, 0.1 Quest).
- With the room's light on, a piece at the right of the view (800 to 960 across, 235 to 395 down) is black with a thin pale line near its top, while everything round it is lit. Which piece, and why it is black: UNKNOWN. For room builder B to look at.

## 4. A correction to my note of 12:12 PM MT

I wrote that from H1 "nothing of the crate itself is in the view: no boards, no gaps". That was wrong, said by eye from the dark picture alone: the four thin uprights are in it (and were before), and turned half round the boards fill the view. What stands: the picture as left equals the one from before the new dock (0 squares differ by more than 12 of 255). For H2 I wrote "no van, no wheels": the walls are not there, but the arches are, low in the view; in the dark I took them for a mound.

## 5. The kind answers: two lines failed by my tool's fault (on 1e219f6)

The lines, word for word:
- FAIL  answers/lure  the Listener awake, N8 (Radio on the bench) set going with E: it goes to the place of the noise at one of the kit's two speeds for it (to a sound 2.6, charge 5.0 m/s), and does not in the same night without the noise
- FAIL  answers/lure-not-taken  the Listener awake, N8 set going with E: the player, silent from then on, is not taken though the Listener comes within a metre later than 2.5 s after the player's last sound (kit: only within 2.5 s of your last sound)

MEASURED: the tool found no place to stand by N8: it asked for a clear walk over the floor to within 0.5 m of the thing; the radio stands on a bench at (32, 0.55); the nearest free floor is 0.65 m from it. The game lets it be set going (my kind `makers`, PASS, stood at (32.05, 1.25)). These two lines had never been run before. Mended in this bundle (free floor within reach is enough for a thing on a bench); the kind runs again on 395aee1. Until then they stand in the record as FAIL on 1e219f6 and are not a finding on the game. UNKNOWN until then: whether the Listener goes to a lure.

## 6. NOT TESTED

- H2 with the eye lying under the van (R245): waits for the lead's word.
- A creature to the side of the middle in H1, H2; the emulated headset; other eye heights.
- The kinds other than standins, prompts, answers and the catch on a game newer than cbae0b4's.

## 7. Running order from here (one check at a time, on 395aee1)

H3 (since 12:21:07 PM MT), H4, H7 desktop, then on the Quest setting (their rooms changed); answers again; then the held desktop kinds: hidden, hideview, dock, armour, antiq, faults, cameras, switches, hides, flow, makers, dawn; then the Quest setting's kinds.

REQUEST: none.
