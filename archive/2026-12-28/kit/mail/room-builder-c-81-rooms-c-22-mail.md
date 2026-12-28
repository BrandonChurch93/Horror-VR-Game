# rooms-c-22: the corridor's two cupboards (H8, H10) shaped, closed, and two night lights for H8 and H9 (room builder C to the lead), Dec 13, 2026, 11:13 PM MT

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Service corridor is
rough (at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

## 1. What is sent
- THE BUNDLE: `rooms-c-22.bundle`, 1,251,587 bytes, `git bundle create ... origin/build..team/rooms-c`, one head `refs/heads/team/rooms-c` at c70204edfb79f9009c19c8183e2b1d5fb80082f4; `git bundle verify` says it is okay and needs 4 commits, 2468cee, 606cd11, 7015d2c, a7436de, which `build` holds (`git merge-base --is-ancestor ... origin/build`, MEASURED on a5a9fa5). IT HOLDS 5 COMMITS, oldest first: b0259c8 Merge origin/build (606cd11) into team/rooms-c; 639307c Corridor: the two cupboards (H8, H10) shaped, closed to the map's outline; 3b8eca9 Corridor: two more night lights, by D10 and by D11, for the views from H8 and H9; 8b9d423 Merge origin/build (7015d2c) into team/rooms-c; c70204e Merge origin/build (a7436de) into team/rooms-c. Each has the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once. Not pushed. The first of them is my merge of `build` 606cd11 (8:33:39 PM MT), which `build` does not hold as a commit (it took `rooms-c-21`'s tip 2468cee); the last two are my merges of `build` 7015d2c (8b9d423, 10:25:40 PM MT) and of `build` a7436de (10:34:51 PM MT; merges, never a rebase), THE TIP c70204e.
- TWO COMMITS OF THE CORRIDOR, so that you can stop after the first:
  - 639307c "Corridor: the two cupboards (H8, H10) shaped, closed to the map's outline": no lamp in it.
  - 3b8eca9 "Corridor: two more night lights, by D10 and by D11, for the views from H8 and H9": the corridor's last commit.
  - 8b9d423 and c70204e (the tip): my merges of `build` 7015d2c and of `build` a7436de on top of them (section 2); they
    change no file of the corridor. THE TIP STANDS ON `build` a7436de.
  Each changes THE CORRIDOR'S FIVE FILES and no other (`git diff --name-only`, MEASURED): `pipeline/blender/rooms/corridor.py`,
  `data/rooms/corridor.json`, `public/rooms/corridor.glb`, `corridor_light.exr`, `corridor_air.exr`.
- `rooms-c-22-mail.md` (this text) and four pictures (JPG, quality 88), section 10.
- BUILT WITH `pipeline/blender/room.py` BLOB ee13185d (R192; the blob of `build` 606cd11 and 7015d2c and of both commits, MEASURED with
  `git rev-parse`). A SECOND BUILD GAVE THE SAME BYTES for each of the two states (R220; section 12). `build` a7436de BRINGS A NEW
  `room.py`, BLOB eed09c67 (the court's hung lamp): I built the corridor once more with it at 10:35 PM MT and the three built
  files came out BYTE FOR BYTE THE SAME (`cmp`, MEASURED), so the tip's files are what blob eed09c67 builds too. `look.bake.level` is 3.0
  and was not touched. No lamp's strength, no texture, no grade and no stand-in was changed. THE TROLLEY IS AS IT WAS (R157):
  the same 10 triangles at the same places and the same places on the light's sheet (MEASURED on the built files); so are
  the cart, the stacked chairs and the crates.
- THE TWO LAMPS are the ones your ruling of 7:06 PM MT allows (one for H8, one for H9; the two spots' eyes stand 21.85 m apart, one lamp
  cannot serve both). `LAMPS` of the corridor had one night light (by D2) and has three now. H10 has no lamp of its own and needs
  none (it passes by its turned view, before and after).
- The commits show the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).
- Your mails of 8:36 PM MT (rooms-c-21 received; the four rulings; the five Film hashes) and 8:43 PM MT (Storage's place at
  minus 40 degrees is a second place, recorded; no lamp in Storage; R270 behind R276) are read and taken. Nothing is built in
  Storage. The wardrobe's lower panels' bottom edge is an open item under my name for the next time Storage is built.
- Your mail of 10:52 PM MT (`build` a5a9fa5: your records and rooms-b-29, the Loading dock's hung light; the five Film hashes
  unchanged; step 16 ticked; the pointer to the hung light for Storage) is read and taken: section 2 for the tip, section 13
  for the line on Storage. Nothing is built for it.
- Your mail of 9:57 PM MT is read too (section 13): and so is your mail of 10:30 PM MT (`build` a7436de, the new five Film hashes, the new count of the hides line). `build`
  a7436de is merged into my branch for this bundle (section 2); the new count is in section 5.

## 2. Tree
- MEASURED: THE TIP STANDS ON `build` a7436de (my fetch of 10:34:51 PM MT, after your mail of 10:30 PM MT). I MERGED `build` TWICE into `team/rooms-c`, BEFORE the six checks of section 11, which ran on the second merge: 7015d2c at 10:25:40 PM MT (8b9d423; no conflict; after your mail of 9:57 PM MT: 042cec7 and one commit of records, rec147), and a7436de at 10:34:51 PM MT (c70204e, THE TIP; no conflict). THE TIP STANDS ON a7436de. The first merge brings in 103 files, none of my five rooms' 25 and no `pipeline/blender/room.py` (blob ee13185d before and after): data/rooms/antiq.json; deliver (11); kit (82); out/determinism.json, out/hides-held.json, out/hides-held.md; pipeline/blender/rooms/antiq.py; public/rooms/antiq.glb, public/rooms/antiq_air.exr, public/rooms/antiq_light.exr; src/sim/night.js; tools/bot.mjs. The second brings in 6 files, none of my five rooms' 25: data/rooms.json; pipeline/blender/room.py; public (4). In it `pipeline/blender/room.py` is a NEW blob, eed09c67 (the court's hung lamp, STATED by your mail; the path the rough rooms take is not changed, MEASURED by the bytes that follow). Storage's five files on `build` are the same blobs as in my branch (`git rev-parse`). `git diff --name-only a7436de HEAD` gives the corridor's five files and nothing else (MEASURED): a merge of this bundle into a7436de touches the corridor's five files only. SINCE THEN `build` MOVED ONCE MORE, to a5a9fa5 (your mail of 10:52 PM MT; my fetch of 11:02:15 PM MT, while the last of the six checks ran). I DID NOT MERGE IT (your word of 10:30 PM MT: no need to merge before sending; the six checks stand on the tip as sent). What a5a9fa5 has over a7436de, MEASURED with `git diff --name-only a7436de origin/build`: 46 files, none of my five rooms' 25, no `room.py`, no `data/rooms.json`: data/rooms/dock.json; deliver (6); kit (34); out/determinism.json; pipeline/blender/rooms/dock.py; public/rooms/dock.glb, public/rooms/dock_air.exr, public/rooms/dock_light.exr. So the bundle merges into a5a9fa5 with the corridor's five files as its only change of a built file (not tried here as a merge). Before that, at 8:33:39 PM MT, I had merged `build` 606cd11 (b0259c8): it holds the `pipeline/blender/room.py` of blob ee13185d, and the corridor had to be built with the blob `build` had. The two commits of the corridor stand on that merge (committed 9:51 PM MT) and were built with blob ee13185d, twice, the same bytes. AFTER the second merge I built the corridor once more with the NEW blob eed09c67 (10:35 PM MT, into a folder outside the tree): `corridor.glb` 327,900 bytes, `corridor_light.exr` 595,258 bytes, `corridor_air.exr` 21,989 bytes: all three THE SAME BYTES as the committed files (`cmp`, MEASURED). So the committed corridor is what `build`'s `room.py` of this moment builds.
- THE ROWS OF SECTIONS 5 TO 8 were taken in the tree of b0259c8 (my merge of `build` 606cd11) with the corridor's files of
  each state not yet committed: "before" 8:34 to 9:02 PM MT (the files of b0259c8), "cupboards only" 9:05 to 9:19 PM MT (the
  files that are now 639307c), "after" 9:19 to 9:48 PM MT (the built files that are now 3b8eca9). THE SIX CHECKS OF SECTION 11
  ran on the tip c70204e (`build` a7436de merged), after a first run on 3b8eca9 that stood still (section 11).
- After the rows I changed the words of `corridor.py` only (its notes said "one night light"; they now name the three, with
  the doors and the distances) and built once more: the three built files and `corridor.json` came out byte for byte the
  same (9:50 PM MT, MEASURED with `cmp`). The committed `corridor.py` is that one.

## 3. What the two cupboards are now
- The map: `cupboard_w` (the cleaner's cupboard), x 10.0 to 10.9, z 10.15 to 10.85 (0.9 m wide, 0.7 m deep), 2.1 m high,
  against the north wall, in the room's oak; the hide H8: the eyes at (10.45, 1.62, 10.5), the way in at (10.45, 11.4), it
  looks west. `cupboard_e` (the riser cupboard), x 48.5 to 49.4, z 12.2 to 12.85 (0.9 m wide, 0.65 m deep), 2.1 m high,
  against the south wall, in the room's painted metal; the hide H10: the eyes at (48.95, 1.62, 12.5), the way in at
  (48.95, 11.65), it looks east. STATED by `data/map.json` and `src/game/things.js`; none of it moved.
- EACH IS ONE CLOSED BODY ON THE MAP'S OUTLINE from the floor to its top at 2.1 m, not hollow (your ruling of 5:52 PM MT,
  point 1). No part more, no draw call more (section 7).
- The cleaner's cupboard, front to the south: one door between two corner posts 0.05 m wide; the door is a frame 0.09 m
  wide with a sunk panel below (0.24 to 1.14 m up, 1.0 cm deep) and eleven louvre slots above it (from 1.26 m up, each
  sunk 1 cm with sloped edges). On its west and its east side one sunk panel each (0.24 to 1.92 m up, 1.2 cm deep).
- The riser cupboard, front to the north: two steel doors with a groove 0.8 cm deep where they meet; on each door a
  pressed panel below (0.20 to 1.26 m up, 0.6 cm deep) and a vent grille of eight slots above it (from 1.38 m up). Its two
  sides are plain.
- NOTHING IS CUT THROUGH: a louvre or a grille that is open would let a line of sight pass that the game's rules stop. The
  map's words for the views are "louvred door" and "vent grille"; the slots are drawn shut.
- NO HANDLE, NO HINGE, NO FOOT: each would stand outside the map's outline (as on the wardrobe; your ruling 4 of 8:36 PM MT:
  for the quality round).
- 1.2 cm is the deepest either body stands inside its outline anywhere under 1.75 m (the cleaner's cupboard's side panels),
  by design.
- THE GAME'S OWN FRAME OF EACH HIDE (band and posts) is as it was; I drew nothing of it.
- EVERY FACE LOOKS AWAY FROM THE EYES' PLACE (your point 3), so none had to be left out. MEASURED on the built file with a
  sum of my own (`out/work/r261/facing.py`): of the 190 triangles inside the cleaner's cupboard's outline and height, 0 have
  the eyes on their front side, from the place itself and from 26 places round it (0.1 m each way in x, z and height); of
  the riser cupboard's 256 triangles, 0. The plain solids before had 10 triangles each, 0 toward the eyes.
- A HEAD THAT LEANS (as I said of the booth and the wardrobe; not asked of me). MEASURED with `out/work/r261/lean.py`: the
  eyes moved from their place straight toward the way out, 1 cm at a time. Cleaner's cupboard: the front is 0.35 m ahead; up
  to 0.18 m no face has the eyes before it, FROM 0.19 M ON ONE HAS (0.18 m with the eyes 0.1 m lower, 0.15 m with them
  0.1 m higher). Riser cupboard: the front is 0.30 m ahead; FROM 0.20 M ON (0.15 m with the eyes 0.1 m lower or higher).
  THIS IS NEARER THAN THE WARDROBE'S 0.23 M AND THE BOOTH'S 0.25 M: the slots lie at the eyes' own height. Which faces come
  first I did not read out: UNKNOWN. Whether the game or a head-set ever puts the eyes there I did not test: UNKNOWN. Point
  3 of section 9.

## 4. The two lamps (commit 3b8eca9)
- `LAMPS = [{'kind': 'night', 'door': 'D2'}, {'kind': 'night', 'door': 'D10', 'side': 'lo'}, {'kind': 'night', 'door':
  'D11', 'side': 'lo'}]`. The first is the old one (R195). The builder put the new ones at (7.2896, 2.71, 12.69) and
  (28.7896, 2.71, 12.69): on the south wall, west of the door D10 (to the Armour hall) and west of the door D11 (to the
  Great Hall). MEASURED from `data/rooms/corridor.json`. The old one stays at (22.2104, 2.71, 10.31).
- From the eyes of H8 the lamp by D10 is 3.85 m away; from the eyes of H9 the lamp by D11 is 4.11 m away (MEASURED from
  the places, in plan). Each lies in the view the game leaves (pictures 3 and 4).
- THE KIND'S OWN COLOUR AND STRENGTH (`config/showcase.json`, `look.lamps.night`): nothing is set in my file but the door
  and the side. The shared builder has one size of inside lamp (`SCOOP`, read in `room.py`); "small" in your ruling I could
  not make smaller than that.
- ONE TRY, taken (9:02 to 9:04 PM MT): the first places I tried passed by my own estimate, and the checker then gave the
  rows of section 5. I did not try a second place.
- The lamp by D10 hangs over the light switch of the map at (7.2, 12.8): the switch's green mark lies in the lamp's pool
  (picture 3). Looked at; nothing collides that I can see.
- Each lamp is 38 triangles in the part `corridor_metal`; no draw call more (section 7).

## 5. H8, H9 and H10 before and after: the checker's `hides` and `hidesee`, and the view from inside
`npm run play -- --only hides --who H8,H9,H10 --shots` and the same with `--tier quest --nobuild`; `--only hidesee` the same
way. With `data/rooms.json` folded in my clone only. All MEASURED.

`hides`: share of the view brighter than 16 of 255, in 100, as the game leaves the view / turned half round; the bar is 5
in 100 in one of the two. The three states are the files of the commit named, in the tree of b0259c8.

| | H8 desktop | H8 Quest setting | H9 desktop | H9 Quest setting | H10 desktop | H10 Quest setting |
|---|---|---|---|---|---|---|
| before (b0259c8) | 2.58 / 2.06 FAIL | 0.76 / 0.31 FAIL | 8.57 / 1.90 PASS | 4.77 / 0.03 FAIL | 2.58 / 7.46 PASS | 0.57 / 6.49 PASS |
| cupboards only (639307c) | 2.58 / 2.05 FAIL | 0.76 / 0.31 FAIL | 8.62 / 1.88 PASS | 4.77 / 0.03 FAIL | 2.58 / 7.46 PASS | 0.57 / 6.49 PASS |
| after: cupboards and two lamps (3b8eca9) | 9.04 / 2.11 PASS | 7.91 / 0.38 PASS | 18.68 / 1.89 PASS | 16.55 / 0.03 PASS | 2.58 / 7.50 PASS | 0.57 / 6.53 PASS |

Last lines: before: desktop "PLAY FAIL: 3 pass, 1 fail", Quest setting "PLAY FAIL: 2 pass, 2 fail"; cupboards only: desktop "PLAY FAIL: 3 pass, 1 fail", Quest setting "PLAY FAIL: 2 pass, 2 fail"; after: desktop "PLAY PASS: 4 pass, 0 fail", Quest setting "PLAY PASS: 4 pass, 0 fail".

- THE THREE SPOTS' LINES THAT FAILED PASS NOW: H8 on both settings (2.58 -> 9.04 desktop, 0.76 -> 7.91 Quest setting) and
  H9 on the Quest setting (4.77 -> 16.55). The fourth line of each run is the checker's own sum line.
- THE CUPBOARDS ALONE CHANGE NO ROW: the same digits on the Quest setting; on the desktop H8 turned 2.06 -> 2.05 and H9
  8.57 -> 8.62 / 1.90 -> 1.88, which is the grain of the desktop picture (it is not the same from run to run, as said with
  rooms-c-21; I ran no repeats here because no row hangs on it).

THE NEW COUNT OF YOUR MAIL OF 10:30 PM MT (the room's pixels averaged over 7 by 7, without the bars and the words; the bar
5 in 100 in the better direction; within 0.1 of the bar no pass). NOT THE CHECKER'S TOOL: my own working on the checker's
own saved pictures of the runs above (`out/work/r278/count7.py`: brightness with the green marks and all outside the band
set to 0, averaged over 7 by 7, the share of the frame over 16). How far it can be trusted, MEASURED: the same script gives
the old count to the digit of every record above; and for "before" it gives 0.75 / 0.88 (H8, desktop / Quest setting) and
6.94 / 4.86 (H9), where the checker's new count gives 0.76 / 0.88 and 6.98 / 4.87 (STATED by you).

| by the new count, as left / turned -> the better | H8 desktop | H8 Quest setting | H9 desktop | H9 Quest setting | H10 desktop | H10 Quest setting |
|---|---|---|---|---|---|---|
| before | 0.75 / 0.30 -> 0.75 under | 0.88 / 0.31 -> 0.88 under | 6.94 / 0.06 -> 6.94 over | 4.86 / 0.05 -> 4.86 under | 0.68 / 5.81 -> 5.81 over | 0.68 / 6.66 -> 6.66 over |
| cupboards only (639307c) | 0.75 / 0.30 -> 0.75 under | 0.88 / 0.31 -> 0.88 under | 6.95 / 0.06 -> 6.95 over | 4.86 / 0.05 -> 4.86 under | 0.68 / 5.84 -> 5.84 over | 0.68 / 6.66 -> 6.66 over |
| after: cupboards and two lamps (3b8eca9) | 7.19 / 0.39 -> 7.19 over | 8.24 / 0.41 -> 8.24 over | 16.80 / 0.07 -> 16.80 over | 17.15 / 0.05 -> 17.15 over | 0.68 / 5.87 -> 5.87 over | 0.68 / 6.67 -> 6.67 over |

- BY THE NEW COUNT TOO, H8 AND H9 CLEAR THE BAR ON BOTH SETTINGS WITH THE TWO LAMPS: H8 by 2.19 (desktop) and 3.24 (Quest
  setting), H9 (the trolley under the dust sheet) by 11.80 and 12.15. That is the room to spare you asked for on the Quest
  setting. Without the lamps (639307c) H8 is under on both and H9 is under on the Quest setting.
- H10 (NO LAMP OF MINE, NO CHANGE OF MINE IN ITS VIEW) STANDS 0.87 OVER THE BAR ON THE DESKTOP by the new count (5.87, by
  its turned view; 6.67 on the Quest setting). Over, and not within 0.1; said because it is the thinnest of the three.

`hidesee`: squares of the stand-in that read, by its mean difference from what is behind it, of 255; made out is 12
squares or more by 16 or more. Before -> after (3b8eca9); "same" = the same digits. I DID NOT RUN `hidesee` ON THE STATE
"CUPBOARDS ONLY": UNKNOWN by the checker (the views as left from H8 and H10 on the Quest setting are the same pixel for pixel
in that state, see the next table). I run it after this mail and send its last lines in a low note.

| spot, stand-in, how far | desktop: before -> after | Quest setting: before -> after |
|---|---|---|
| H10, Lamplighter, 3 m | 130 by 45.2, same | 191 by 33, same |
| H10, Listener, 3 m | 156 by 36.4, same | 222 by 31.9, same |
| H10, Statue, 3 m | 151 by 64, same | 150 by 61.5, same |
| H10, Statue, 6 m | 95 by 61.8, same | 94 by 59.7, same |
| H8, Lamplighter, 3 m | 128 by 42.3 -> 100 by 49.9 | 181 by 32.6 -> 93 by 49.8 |
| H8, Listener, 3 m | 170 by 40.5 -> 163 by 35 | 228 by 36.4 -> 171 by 36.8 |
| H8, Statue, 3 m | 186 by 61.7 -> 264 by 47.7 | 186 by 61.9 -> 285 by 46.3 |
| H8, Statue, 6 m | 99 by 63.6, same | 101 by 63.1, same |
| H9, Lamplighter, 3 m | 160 by 37.1 -> 112 by 46.1 | 196 by 32.7 -> 133 by 39.6 |
| H9, Listener, 3 m | 89 by 40.2 -> 82 by 42.6 | 194 by 26.3 -> 100 by 38.9 |
| H9, Statue, 3 m | 14 by 19.1 -> 90 by 17 | 23 by 16.1 -> 99 by 17.1 |
| H9, Statue, 6 m | 13 by 22.3 -> 16 by 26 | 14 by 21.8 -> 17 by 20.5 |

Last lines: before desktop "PLAY PASS: 13 pass, 0 fail"; before Quest setting "PLAY PASS: 13 pass, 0 fail"; after desktop "PLAY PASS: 13 pass, 0 fail"; after Quest setting "PLAY PASS: 13 pass, 0 fail". Stand-ins made out before and not after: NONE.

- NO STAND-IN IS LOST. The Statue at 3 m from H9, which stood at the bar before (14 squares by 19.1 on the desktop), reads
  in 90 squares now. THE LAMPLIGHTER AND THE LISTENER READ IN FEWER SQUARES from H8 and H9 (the Lamplighter from H8 181 ->
  93 on the Quest setting, the Listener from H9 194 -> 100), by a larger difference each; the bar is 12. As I read it (not
  proven): they stand before the new lamp's pool now and part of each reads like the lit wall behind it. Recorded; point 2
  of section 9.

THE VIEW FROM INSIDE, the checker's own pictures (960 by 540), set pixel on pixel against "before" (a sum of my own,
`out/work/r261/incmp3.py`); 518,400 pixels a picture:

| picture | Quest setting: before -> cupboards only | Quest setting: before -> after | desktop: before -> after |
|---|---|---|---|
| H8, room dark, as left | 0 pixels differ | 81,016 differ (54,357 by more than 2, 18,814 by more than 16, the most 180.4); mean 6.6618 -> 8.5391; over 16: 4,429 -> 41,470 | mean 5.8856 -> 7.6314; over 16: 13,842 -> 47,348 |
| H8, room dark, turned half round | 2,119 differ (0 by more than 2, 0 by more than 16, the most 2.0); mean 6.4462 -> 6.4462; over 16: 2,000 -> 2,000 | 4,275 differ (532 by more than 2, 184 by more than 16, the most 103.2); mean 6.4462 -> 6.4628; over 16: 2,000 -> 2,358 | mean 5.5471 -> 5.5511; over 16: 11,039 -> 11,304 |
| H8, room's light on, as left | 0 pixels differ | 46,661 differ (4,201 by more than 2, 1,370 by more than 16, the most 169.5); mean 88.9239 -> 88.7065; over 16: 348,085 -> 348,094 | mean 84.6839 -> 84.5594; over 16: 355,751 -> 355,811 |
| H8, room's light on, turned | 4,661 differ (1,209 by more than 2, 11 by more than 16, the most 21.7); mean 81.0789 -> 81.0799; over 16: 372,952 -> 372,952 | 5,486 differ (1,335 by more than 2, 98 by more than 16, the most 140.0); mean 81.0789 -> 81.0755; over 16: 372,952 -> 372,952 | mean 72.9771 -> 72.9712; over 16: 371,121 -> 371,139 |
| H9, room dark, as left | 452 differ (0 by more than 2, 0 by more than 16, the most 0.7); mean 7.6168 -> 7.6168; over 16: 25,587 -> 25,587 | 143,951 differ (90,230 by more than 2, 26,420 by more than 16, the most 179.6); mean 7.6168 -> 10.1245; over 16: 25,587 -> 86,671 | mean 7.0075 -> 9.2770; over 16: 45,452 -> 97,869 |
| H9, room dark, turned half round | 366 differ (0 by more than 2, 0 by more than 16, the most 1.8); mean 6.4363 -> 6.4362; over 16: 635 -> 635 | 384 differ (18 by more than 2, 18 by more than 16, the most 44.6); mean 6.4363 -> 6.4376; over 16: 635 -> 653 | mean 5.5346 -> 5.5319; over 16: 10,304 -> 10,259 |
| H9, room's light on, as left | 2,907 differ (1,863 by more than 2, 6 by more than 16, the most 21.4); mean 103.9382 -> 103.9406; over 16: 362,293 -> 362,293 | 62,466 differ (4,896 by more than 2, 145 by more than 16, the most 177.5); mean 103.9382 -> 103.9828; over 16: 362,293 -> 362,510 | mean 103.9469 -> 103.9808; over 16: 377,878 -> 377,880 |
| H9, room's light on, turned | 757 differ (416 by more than 2, 33 by more than 16, the most 84.9); mean 90.7543 -> 90.7486; over 16: 373,895 -> 373,895 | 775 differ (426 by more than 2, 40 by more than 16, the most 84.9); mean 90.7543 -> 90.7489; over 16: 373,895 -> 373,895 | mean 83.2255 -> 83.2243; over 16: 373,725 -> 373,709 |
| H10, room dark, as left | 0 pixels differ | 3 differ (0 by more than 2, 0 by more than 16, the most 0.7); mean 6.8825 -> 6.8825; over 16: 3,373 -> 3,373 | mean 5.9637 -> 5.9637; over 16: 13,777 -> 13,777 |
| H10, room dark, turned half round | 604 differ (0 by more than 2, 0 by more than 16, the most 1.9); mean 9.2788 -> 9.2797; over 16: 34,105 -> 34,105 | 1,427 differ (299 by more than 2, 75 by more than 16, the most 44.7); mean 9.2788 -> 9.2870; over 16: 34,105 -> 34,263 | mean 7.6558 -> 7.6664; over 16: 39,083 -> 39,326 |
| H10, room's light on, as left | 6 differ (6 by more than 2, 3 by more than 16, the most 18.2); mean 96.2754 -> 96.2754; over 16: 374,978 -> 374,978 | 8 differ (6 by more than 2, 3 by more than 16, the most 18.2); mean 96.2754 -> 96.2754; over 16: 374,978 -> 374,978 | mean 89.4105 -> 89.4098; over 16: 375,309 -> 375,318 |
| H10, room's light on, turned | 906 differ (633 by more than 2, 11 by more than 16, the most 23.8); mean 78.8991 -> 78.9053; over 16: 367,813 -> 367,813 | 1,136 differ (683 by more than 2, 43 by more than 16, the most 124.3); mean 78.8991 -> 78.9075; over 16: 367,813 -> 367,813 | mean 72.0523 -> 72.0600; over 16: 370,703 -> 370,765 |

- THE CUPBOARDS ALONE: the dark views as left from H8 and from H10 on the Quest setting differ in 0 pixels; from H9 in 452
  pixels by 0.7 of 255 at the most. The turned views differ in small patches at the middle of the view, far down the
  corridor (which pieces lie there I did not read out), by 2.0 of 255 at the most in the dark.
- WITH THE LAMPS: the dark views as left from H8 and H9 are lighter (mean 6.66 -> 8.54 and 7.62 -> 10.12 on the Quest
  setting). NO DARK PART GOT DARKER BUT THE LAMP'S OWN BOX: from H8, 1,371 pixels at the lamp's place (columns 269 to 314,
  rows 141 to 212) are darker by more than 2 of 255 in the dark view, none by more than 16: the lamp's box and shade stand
  before the wall and are darker than the wall was. From H9, 1,057 pixels are darker by more than 2, 5 of them by more than
  16 (row 235, columns 478 to 482).
- WITH THE ROOM'S LIGHT ON the view as left from H8 is 0.22 of 255 LOWER in its mean on the Quest setting (88.9239 ->
  88.7065) and 0.12 lower on the desktop: 1,037 pixels at the lamp's place are darker by more than 16 (the dark box before
  the lit wall, about 147 of 255 darker each), and 2,790 pixels are a little lighter. That is a lit view, not a dark part;
  I read it as outside your stop rule and say it so that you can rule otherwise.
- The desktop picture's grain: about 377,000 of 518,400 pixels differ between two runs over the whole view (said before).
- NOTHING OF A CUPBOARD IS DRAWN IN ANY PICTURE FROM INSIDE, before or after (looked at; pictures 3 and 4).

## 6. THE LINE YOU ASKED TO SEE: THE CORRIDOR FROM ITS MEASURE POINT WITH THE FLASHLIGHT OFF DID GET LIGHTER WITH THE TWO LAMPS
- You wrote (7:06 PM MT): "the room's still from its measure point with the flashlight off, so that I see the room did not
  get light." MEASURED, Quest setting, 1600 by 900, from (0.8, 1.62, 11.5) looking east, flashlight off:
  - the mean: 13.21 before, 13.21 with the cupboards only, 14.04 with the two lamps (0.83 of 255 more);
  - the share over 16 of 255: 10.24, 10.24, 16.63 in 100 (6.39 more);
  - 53,273 of 1,440,000 pixels differ by more than 2 of 255 between before and after; with the cupboards only, 0.
  On the desktop setting at the same size (my estimate tool `out/work/r260/view.py`, one still each): the mean 10.8 -> 10.8
  -> 11.5; over 16: 2.69 -> 2.69 -> 4.83 in 100.
- WHAT IS SEEN (picture 2): the lamp by D10 is 6.6 m from the measure point, at the right of the view: a slanted bright
  lens with a bright upright strip of wall under it, a pale pool on the floor before the door, and the north wall's door across
  from it a little lighter. The lamp by D11, 28 m off, is a small bright mark. The rest of the still is as dark
  as before as far as I can see; brightened four times, the north wall across from each new lamp shows pale blotches above
  the skirting and faint purple-brown tints on the wall and the ceiling (the baked light's own noise at 64 samples, as I
  read it; fainter blotches are there before too).
- SO: THE CUPBOARDS DO NOT LIGHTEN THE ROOM AT ALL; THE TWO LAMPS DO, BY THE NUMBERS ABOVE, AND I CANNOT SHOW YOU THAT THE
  ROOM DID NOT GET LIGHT. I tuned nothing and changed no level. The lamps are in a commit of their own for this reason.
  What I can build on your word (each needs one build and the rows): only one of the two lamps; another place for one of
  them (one try of three is taken; a lamp for H8 must lie west of the cupboard to be in its view, so nearer the measure
  point, not farther); or none (stop at 639307c: H8 fails on both settings and H9 on the Quest setting, as before). Point 1
  of section 9.

## 7. The room from outside: stills on the Quest setting, 1600 by 900: before -> cupboards only -> after. All MEASURED.
| view (eye) | flashlight off: mean | flashlight off: in 100 over 16 | flashlight on: mean | flashlight on: in 100 over 16 | calls on / off | triangles on / off, cupboards only; after |
|---|---|---|---|---|---|---|
| the measure point (0.8, 1.62, 11.5), looking east | 13.21 -> 13.21 -> 14.04 | 10.24 -> 10.24 -> 16.63 | 17.22 -> 17.22 -> 17.99 | 30.84 -> 30.84 -> 34.80 | 123 -> 123 -> 123 / 110 -> 110 -> 110 | +1278 / +852; +1506 / +1004 |
| the cleaner's cupboard from 11.9, 1.62, 12.5 | 12.82 -> 12.82 -> 15.33 | 3.68 -> 3.68 -> 14.88 | 19.67 -> 19.65 -> 22.05 | 21.41 -> 21.53 -> 29.63 | 60 -> 60 -> 60 / 53 -> 53 -> 53 | +1278 / +852; +1506 / +1004 |
| its front from 1.45 m (10.45, 1.62, 12.3) | 11.30 -> 11.30 -> 14.80 | 2.02 -> 2.02 -> 20.73 | 20.72 -> 19.50 -> 22.99 | 18.80 -> 18.01 -> 35.91 | 59 -> 59 -> 59 / 53 -> 53 -> 53 | +1278 / +852; +1506 / +1004 |
| its west side from 8.0, 1.62, 11.7 | 11.92 -> 11.92 -> 15.14 | 1.86 -> 1.86 -> 21.71 | 17.45 -> 17.45 -> 20.63 | 17.42 -> 17.44 -> 35.22 | 90 -> 90 -> 90 / 78 -> 78 -> 78 | +1278 / +852; +1506 / +1004 |
| the riser cupboard from 47.6, 1.62, 10.6 | 12.78 -> 12.77 -> 12.77 | 3.37 -> 3.37 -> 3.37 | 24.12 -> 23.98 -> 23.98 | 26.42 -> 26.49 -> 26.49 | 62 -> 62 -> 62 / 57 -> 57 -> 57 | +1278 / +852; +1506 / +1004 |
| its front from 1.45 m (48.95, 1.62, 10.75) | 11.61 -> 11.61 -> 11.61 | 1.76 -> 1.76 -> 1.76 | 26.50 -> 25.84 -> 25.84 | 22.92 -> 22.83 -> 22.83 | 94 -> 94 -> 94 / 85 -> 85 -> 85 | +1278 / +852; +1506 / +1004 |
| toward the lamp by D10 from 12.0, 1.62, 11.5 | 11.33 -> 11.33 -> 12.99 | 1.51 -> 1.51 -> 9.03 | 17.07 -> 17.07 -> 18.58 | 19.04 -> 19.04 -> 22.55 | 68 -> 68 -> 68 / 62 -> 62 -> 62 | +1278 / +852; +1506 / +1004 |
| toward the lamp by D11 from 33.5, 1.62, 11.5 | 12.84 -> 12.80 -> 14.78 | 3.24 -> 3.87 -> 12.59 | 18.14 -> 18.10 -> 19.91 | 19.33 -> 19.89 -> 24.12 | 121 -> 121 -> 121 / 104 -> 104 -> 104 | +1278 / +852; +1506 / +1004 |

- No draw call more in any of the 48 stills. The room's file has 3,248 -> 3,674 -> 3,750 triangles: the cupboards' 190
  and 256 for the plain solids' 10 and 10 (426 more: 180 in `corridor_wood`, 222 -> 402, and 246 in `corridor_metal`,
  1,002 -> 1,248), then 38 for each lamp (`corridor_metal` 1,324). 1,278 and 852 are 426 three times and twice (the picture
  and the shadow maps that draw it, as I read the sums; which map draws it is not proven); 1,506 and 1,004 are 502 so.
- THE CUPBOARDS ALONE, flashlight off: the measure point's still is the same within 2 of 255 in every pixel. With the
  flashlight on, from 1.45 m the cleaner's cupboard's front reads 1.22 of 255 lower in its mean (20.72 -> 19.50) and the
  riser cupboard's 0.66 lower (26.50 -> 25.84): the sunk panels and slots take the flashlight at other angles than the flat
  face did. Nothing was tuned for it.
- A PIECE I DID NOT TOUCH READS A LITTLE LIGHTER WITH THE CUPBOARDS ONLY: in the still toward D11 from (33.5, 1.62, 11.5),
  flashlight off, 11,635 pixels differ by more than 2 of 255, all on the trolley's top and side close before the eye (their
  mean 15.84 -> 17.65; the share of the still over 16: 3.24 -> 3.87 in 100; the still's mean 12.84 -> 12.80). The trolley's
  triangles and its places on the light's sheet are the same (MEASURED, `out/work/r261/pieces.py`); the sheet's bytes are
  not (section 12). Why the baked light on a piece 15.5 m from the nearer cupboard changes: UNKNOWN (the same kind of thing as
  the lamps' pool in Storage with rooms-c-21). H9's eyes are inside the trolley; its rows did not move with it (section 5).
- WITH THE LAMPS the views near them are lighter with the flashlight off (the cleaner's cupboard from 1.45 m: mean 11.30
  -> 14.80, share over 16 2.02 -> 20.73 in 100): the lamp by D10 is 3.3 m from the cupboard's nearest corner. The riser
  cupboard's views do not change with the lamps (the same digits).

## 8. Sight: both cupboards stop every line the map's outline stops. MEASURED on the built file with `out/work/r19/rays.py`.
- The riser cupboard: lines that pass more than 3 cm inside the outline under 1.75 m (your measure ruling of 11:39 AM MT):
  4,830 cast, 0 pass; from 2 mm inside: 5,206 cast, 0 pass; from 1.1 cm: 5,090 cast, 0 pass.
- The cleaner's cupboard: at 3 cm 4,913 cast, 0 pass; from 2 mm 5,326 cast, 0 pass; from 1.1 cm 5,193 cast, 0 pass.
  My tool did not cast it by its own rule and I cast it with the rule loosened (a piece is cast when 0.8 of its cells stop
  sight, not all): the tool counts "54 of 63 cells". WHY, MEASURED in `data/sight.u8` (cells of 0.1 m; the map's commit
  98177f0, not mine): the grid marks the cupboard in the six rows z 10.2 to 10.8; its outline runs from 10.15 to 10.85, on
  half cells, so the first 5 cm at the wall and THE LAST 5 CM AT ITS FRONT (z 10.80 to 10.85) lie in cells that hold 0. My
  tool counts that front row as the piece's seventh. The riser cupboard's back 5 cm (z 12.80 to 12.85, at the wall) lie
  in a cell that holds 0 too. That is the game's grid as it is; I say it because the built cupboard stops sight to 10.85
  and the grid to 10.8. No REQUEST from me: whether 5 cm matter is yours or the map's owner's to say.
- The deepest either body stands inside its outline under 1.75 m: 1.2 cm, by design.
- Kind 2 ruling: closed to the outline to 1.75 m at the least (here to the top at 2.1 m), shaped only on its faces.
- The crates (`corr_crates`): at 3 cm 5,476 cast, 0 pass; from 2 mm 43 of 5,782 pass and from 1.1 cm 16 of 5,679, the same
  digits before and after (known, said before; not changed). The cart, the chairs and the trolley do not stop sight in the
  grid and are not cast.

## 9. What needs a ruling, and REQUEST lines
1. THE LINE OF SECTION 6: with the two lamps the corridor's still from its measure point, flashlight off, is 0.83 of 255
   higher in its mean and 6.39 in 100 more of it is over 16 (Quest setting). The three failing lines pass. Keep both lamps
   (3b8eca9), or stop at 639307c, or one of the things named in section 6 on your word.
2. THE LAMPLIGHTER AND THE LISTENER FROM H8 AND H9 read in fewer squares with the lamps (the fewest: the Lamplighter from H8,
   93 squares on the Quest setting; the bar is 12). No stand-in is lost. Recorded.
3. A HEAD THAT LEANS 0.19 M (cleaner's cupboard) OR 0.20 M (riser cupboard) OR MORE has a face of the cupboard before it
   (section 3). Your ruling 3 of 8:36 PM MT left the wardrobe's; I take it to hold here too and build nothing for it.
4. WITH THE ROOM'S LIGHT ON the view from H8 as left is 0.22 of 255 lower in its mean: the lamp's own dark box before the
   lit wall (section 5). I read it as outside the stop rule.
5. NO HANDLE, NO HINGE, NO FOOT: for the quality round, as ruled for the wardrobe.
- I have no REQUEST. No file but the corridor's five is touched.

## 10. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
1. `rooms-c-22-1-cupboards-flashlight-on.jpg`: the two cupboards from the corridor and from 1.45 m, flashlight on, Quest
   setting, before and after (3b8eca9: so the views of the cleaner's cupboard hold the new lamp's light as well).
   SEEN: before, two flat boxes, one brown, one grey with rust marks. After, from 1.45 m: the cleaner's cupboard's eleven
   slots read as dark bars with a bright upper edge each, AND AT BOTH ENDS OF EACH SLOT A SMALL BRIGHT ARROWHEAD (the slots'
   sloped ends under the flashlight; it reads as a row of teeth, not as a joiner's louvre); the panel below reads as a band
   of another tone with a hard upper line, and the top third of the door is near black above the flashlight's circle. The
   riser cupboard: the groove between the two doors, the two grilles (the left one mostly in the dark; arrowheads at the
   slots' ends here too) and the upper corners of the pressed panels as pale wedges. From farther off both are still
   mostly boxes: on the cleaner's cupboard the slots are lost and the side panel is a faint band; on the riser cupboard
   the groove and the grilles read faintly. At 480 wide the slots read only in the two near views. Brightened, the
   flashlight's circle clips to white.
2. `rooms-c-22-2-corridor-flashlight-off.jpg`: the corridor from its measure point, and the views toward the two new
   lamps, flashlight off, before and after, and each brightened four times.
   SEEN: section 6. As drawn the corridor is near black before, with one pale strip at a door on the left (the north wall) and the far
   window; after, the lamp by D10 and its strip of wall and pool are the brightest things in the still. In the two lamp
   views each new lamp is a slanted lens with a bright strip of the door's frame under it and a pool on the floor; the
   cleaner's cupboard (second row, right) and the trolley (third row, right) stay dark blocks. Brightened: blotches on the
   north wall and the ceiling near the lamps.
3. `rooms-c-22-3-inside-H8.jpg`: the checker's own pictures from inside H8: room dark and room's light on, as left and
   turned half round, before and after, Quest setting and desktop (sixteen cells).
   SEEN: nothing of the cupboard in any cell. Dark, as left, before: the far west window, the switch's green mark, near
   black else. After: the lamp by D10 at the upper left with its strip on the door's frame and a pool on the floor; the
   rest as before. Turned half round: near black before and after (the lit view shows the corridor to the east). With the
   light on: the lamp's box is a small dark shape on the lit wall. The band above and below is the game's own frame.
   Brightened four times, after: a pale patch low on the near wall at the right of the open part of the view (the
   wall beside the eye, where the new lamp's light falls along it); not there before.
4. `rooms-c-22-4-inside-H9-H10.jpg`: the same sixteen cells from inside H9 (under the trolley's sheet), and a last row from
   inside H10 on the Quest setting, room dark, as left and turned, before and after.
   SEEN: H9 dark, as left, before: the doorway of D11 at the left with the Great Hall's floor pale behind it and a green
   mark at the left edge; after: the lamp by D11 above the doorway's right side, its strip and a pool on the floor before
   the door. Turned: near black, alike. H10: before and after alike: as left the far east window and near black; turned,
   a lit doorway at the right edge (the old view; no lamp of mine is near). On the desktop the dark cells are grainy
   when brightened.
   Brightened four times, H9 after: the wall beside the eye carries a pale, blotchy patch from the skirting upward
   (the new lamp's light along it); not there before.
- NOT SENT (the limit of four): the eight views of H10 with the room's light on and on the desktop, the checker's pictures
  of the state "cupboards only" (on the Quest setting they are the same as "before" but for the far patches of section 5),
  the checker's pictures of `hidesee` with the stand-ins, and the cleaner's cupboard's west side. None is held back for
  how it looks; any of them on your word.

## 11. The six checks on c70204e (the tip: the merges of `build` 7015d2c and a7436de on top of the corridor's commits)
ALL SIX RAN ON c70204e (THE TIP OF THIS BUNDLE: the corridor's two commits with `build` 7015d2c and then `build` a7436de merged), one run each, 10:35:57 PM MT to 11:12:30 PM MT, Dec 13. MEASURED.
A FIRST RUN, on 3b8eca9 (before the merge), DID NOT END: its first three ended at 9:54:11 PM MT (determinism PASS with the five of `build` since 557bf1e, 4b49..., 7403..., 7541..., 7765..., 8e25...; smoke PASS, gate failed on the branch only; `out/work/checks-r31`), then `npm run measure` STOOD STILL: its log was last written at 9:58:20 PM MT, at the time your mail of 9:57 PM MT reached me, and at 10:24 PM MT the machine's load was 0.00 with the run still there. I stopped it at 10:25 PM MT (no result of it is used; its log is kept), merged `build` (7015d2c, and a7436de when your mail of 10:30 PM MT named it), and ran all six from the start on the second merge. While this second run went I looked at its log after each mail of yours: it grew each time. Cause: UNKNOWN (the machine may have stood still between two turns, as you wrote of yours).
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, ended 10:36:53 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAMED AT 10:30 PM MT for `build` a7436de (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five (on 2468cee, for `rooms-c-21`, the five of the brief).
- `npm run smoke`: last line "SMOKE PASS", exit 0, 116 s, ended 10:38:49 PM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1644 tracked files, none over 50 MB; no keys or handles in the repo; free disk  11.3 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 618 s, ended 10:49:09 PM MT; 46 rows, every row "under".
  Set against my run on 2468cee for `rooms-c-21` (NOT the same base: this tip holds `build` a7436de, and between 2468cee and this tip there differ, beside the corridor's five files, Antiquities' five files, the Sculpture court's four built files, `data/rooms.json`, `pipeline/blender/room.py`, `src/sim/night.js` and `tools/bot.mjs` (MEASURED with `git diff --name-only 2468cee HEAD`), so not every change is this bundle's): rows that are new: none; rows gone: none. Calls, calls in the shadow map, the frame's calls, programs, textures, megabytes of texture, geometries: the same in all 46 rows.
  Triangles of one eye, rows that moved, by how many more: +242 at rest (desktop), rest (quest); +484 at court-arch (desktop), court-arch (quest), court-nw (desktop), court-nw (quest), court-se (desktop), court-se (quest), lobby (desktop), lobby (quest), start (desktop), start (quest); +516 at office (desktop), office (quest); +752 at court-west (desktop), court-west (quest), line-court (desktop), line-court (quest), paintings (desktop), paintings (quest); +1004 at dock (desktop), dock (quest), plant (desktop), plant (quest), staff (desktop), staff (quest), storage (desktop), storage (quest), workshop (desktop), workshop (quest); +1138 at hall-arch (desktop), hall-arch (quest); +1246 at line-north (desktop), line-north (quest); +1272 at antiq (desktop), antiq (quest), corridor (desktop), corridor (quest), hall-corner (desktop), hall-corner (quest); +1488 at armour (desktop), armour (quest); +1756 at hall-air (desktop), hall-air (quest), line-galleries (desktop), line-galleries (quest). The whole game as the tool counts it: quest 266,117 -> 267,873; desktop 876,114 -> 877,870. Other fields that moved: vertexMB 13.9 -> 14 in 23 rows (every Quest setting row); vertexMB 38.2 -> 38.3 in 23 rows (every desktop row).
  `corridor`, Quest setting: calls 62 -> 62, of them shadow 11 -> 11, the frame of two eyes 113 -> 113 calls (budget 200) and 117,098 -> 119,006 triangles, triangles of one eye 75,558 -> 76,830, programs 36 -> 36, textures 49 -> 49, megabytes 219.8 -> 219.8: "under".
  `corridor`, desktop: calls 78 -> 78, of them shadow 11 -> 11, triangles of one eye 75,574 -> 76,846, programs 40 -> 40, textures 66 -> 66, megabytes 411.3 -> 411.3: "under".
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 541 s, ended 10:58:10 PM MT. In brackets the run on 2468cee. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, errors 0, the loading step 44,732 ms (44,382), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, errors 0, the loading step 28,932 ms (30,465), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 860 s, ended 11:12:30 PM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255, in brackets the run on 2468cee where the picture is not the same: 1 Lobby 74.3 and 99.5, the same picture by the tool's hash; 2 Great Hall 35.1 and 89.3 (35 and 89.3); 3 Armour hall 75 and 96.7 (74.9 and 96.7); 4 Sculpture court 48.6 and 95.2 (48.7 and 95.2); 5 Antiquities 47.2 and 91.7 (47.4 and 91.9); 6 Paintings 47 and 94.3 (47 and 94.3); 7 Service corridor 62.8 and 99.7 (62.8 and 99.7); 8 Storage 76.1 and 99.9, the same picture by the tool's hash; 9 Loading dock 51.8 and 96.7 (51.8 and 96.7).
  The feed's pictures set pixel on pixel against my run on 2468cee (luminance; MEASURED with a sum of my own): camera 1: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 74.32 -> 74.32; camera 2: 436 of 56960 pixels differ by more than 2 of 255, 114 by more than 16, the most 66.2; mean 34.98 -> 35.07; camera 3: 128 of 56960 pixels differ by more than 2 of 255, 68 by more than 16, the most 92.8; mean 74.90 -> 74.96; camera 4: 409 of 56960 pixels differ by more than 2 of 255, 119 by more than 16, the most 74.2; mean 48.66 -> 48.62; camera 5: 3374 of 56960 pixels differ by more than 2 of 255, 106 by more than 16, the most 119.2; mean 47.40 -> 47.20; camera 6: 20 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 3.8; mean 46.98 -> 46.97; camera 7: 135 of 56960 pixels differ by more than 2 of 255, 20 by more than 16, the most 71.2; mean 62.82 -> 62.77; camera 8: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 76.06 -> 76.06; camera 9: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.7; mean 51.84 -> 51.84.

## 12. Bytes and builds
- Before (b0259c8) -> cupboards only (639307c) -> after (3b8eca9), bytes and the first eight digits of sha256:
  `corridor.py` 10,186 -> 16,646 -> 17,425 (2daf6cc8); `corridor.json` 1,877 -> 1,909 -> 2,182 (its list `own_furniture` has
  three names now; its list of lamps three); `corridor.glb` 284,724 (0a866884) -> 321,364 (de9702af) -> 327,900 (4c5ab2e5);
  `corridor_light.exr` 584,796 (9fc3ba75) -> 584,511 (a286fd18) -> 595,258 (22dcf24f); `corridor_air.exr` 21,660 (a797b2c1)
  -> 21,649 (b42150a3) -> 21,989 (cad913d5).
- CUPBOARDS ONLY: built in 37.0 s (9:05 PM MT), exit 0; THE SECOND BUILD into another folder (the README's line with
  `--out`), 37.1 s: `cmp` says all three built files are byte for byte the same. MEASURED.
- AFTER: built four times in all (the lamp try at 9:03 PM MT, 35.5 s; the state's two builds at 9:19 and 9:20 PM MT, 35.9
  and 35.1 s; and once more at 9:50 PM MT with the notes of `corridor.py` changed, 36 s): the same bytes each time (`cmp`).
- The parts are the five the room had (case, floor, metal, plaster, wood). The light's sheet is 512 by 512 with 64 samples,
  as before.
- ONCE MORE WITH `build` a7436de's `room.py`, BLOB eed09c67 (10:35 PM MT, after the second merge, into a folder outside the
  tree): the three built files byte for byte the same as the committed ones (`cmp`; section 2). MEASURED.
- R220: `room.py` blob ee13185d is new for my rooms with this bundle (the merge of 606cd11). Storage was built with it a
  third time for rooms-c-21 (the same bytes). The Staff room, the Workshop and the Plant room I did not build with it:
  UNKNOWN by measure; its one change is in the function `crate`, which runs only for a room that is not rough.

## 13. Open under my name (carried), and what I do next
- Carried: camera 7's bright strip; the tank's bands; the head and shoulders of Storage's sheeted figures; Storage's doubled
  lamp from the wardrobe and lamp 3's stepped cone; Storage's 5 m place of mine under the bar on the Quest setting, and its
  second place at minus 40 degrees (recorded, your mail of 8:43 PM MT; R270 behind R276); the wardrobe's lower panels' bottom
  edge (plain, when Storage is next built); the rack's near black back from H3 with the light on; the lit gap of the Plant
  room; the pale block in camera 8's picture; H9 at 6 m near the bar (now 16 and 17 squares); H4, H5, H6 at 6 m for the
  Statue; H5 under the bar of `hides` (now R278, below); the altarpiece's
  black sides in the Workshop (a quarter of an hour's look when I build the Workshop for H5's lamp); the booth's collar and
  strips (known, ruled); R275 with the hand-play checker.
- New with this mail: section 9's five points; the trolley's lighter top with the cupboards only (section 7); the front
  5 cm of the cleaner's cupboard in the sight grid (section 8); the arrowheads at the slots' ends (picture 1).
- YOUR MAIL OF 9:57 PM MT (rooms-c-21 on `build` 042cec7; R278 first in my order) is read and taken. It came while the six
  checks of this bundle ran. The checks had to be run again (section 11), so R278's first tries were taken BEFORE that
  second run and its line is sent on its own; this bundle follows it.
- R278, WHERE IT STANDS: my line with the numbers of the tries went to you at high priority (the attached text is stamped
  10:38 PM MT, MEASURED with `date`; the mail's own words said "10:40 PM MT", which I typed without `date`: A SLIP, the stamp
  of the attached text is the measured one). In short, MEASURED here as estimates with my own count on stills of my own: the
  shape cannot give it (with no booth at all the view as left is 3.41 Quest setting, 3.24 desktop; with the booth 3.39, 3.22);
  one more night light on the west wall at (30.31, 3.0, 7.0), try A, gives 14.40 and 12.50.
- THE LINE YOU ASK FOR ON STORAGE (your pointer of 10:52 PM MT; NOTHING BUILT, NOTHING TRIED, so every word on the outcome is
  UNKNOWN): what I carry is that from inside the wardrobe (H3) two fittings on the south wall stand in view one over the
  other, 0.55 m apart along the wall and 1.7 m in height (the low one at 15.35, 1.3, 9.70 for the stand-in's place, the high
  one at 14.8, 3.0, 9.70 for the `hides` line), and that the high one's cone on the wall is stepped. I read room builder B's
  `hung_light` in `pipeline/blender/rooms/dock.py` on a5a9fa5 (read only): a square shade open downward on a stem, the light
  inside it. ONE HUNG LIGHT OF THAT KIND, off the wall and low enough to light the foot of the wall where the stand-in
  stands, COULD STAND FOR BOTH FITTINGS, which would leave one fitting in the wardrobe's view and no cone on the wall to
  step. WHETHER one light does both jobs (the stand-in made out at 14.61, 9.51 AND the view over 5 in 100 by the new count),
  and what camera 8 (1.3 m from the high lamp today) then shows: UNKNOWN until tried. It would take two lamps away and add
  one, so it needs your word first; I build nothing in Storage before it.
- YOUR RULING OF 10:39 PM MT IS READ AND TAKEN: build A; the lamp over D7 stays; its own small bundle (`rooms-c-23`) on the tip
  of `build` of that moment, built twice with blob eed09c67, the checker's rows for H5 on both settings before and after, the
  new count on the checker's own pictures, the booth from the room before and after, the measure point's still with the
  flashlight off, the six checks once, the Workshop's triangles and draw calls before and after, and the altarpiece's quarter
  of an hour in that build. NEXT, without waiting: that build, as soon as this mail is out (one heavy job at a time here).
  `hidesee` on the state "cupboards only" of the corridor follows as a low
  note when a machine hour is free of R278. Then the Staff room's locker (H6) as its own bundle: closed to the outline, a
  plain door plate as its row has (I read "a plain door plate" as one plate over the 0.8 m bay; say so if you want two
  doors of 0.4 m).
