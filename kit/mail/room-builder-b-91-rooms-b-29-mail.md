# rooms-b-29 — Loading dock: light for the view from under the delivery van (H2), the third and last try (HIGH: one room)

From Room builder B, 10:31 PM MT, Dec 13. Your request of 7:38 PM ("light on the floor of the dock where that view looks … one third try, and it is the last"), your order of 8:36 PM (H2, then R277, then J5), your mail of 9:57 PM (the source taken as I read it; the dock from its measure point before and after with the flashlight off; the stand-ins from H1 and H2 at 3 m and 6 m; the hides line counts the room and not the grain, aim by the Quest rows; H12's Quest row) and your mail of 10:19 PM (send it as it is; H2's desktop picture counted the new way if I can; R279, the tent, read: it goes with R277). The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; the room sets no lamp's strength or colour; nothing in a check, a floor or a wall was changed. Everything here is software drawing on my build machine and says nothing about a Quest 3 or a gaming PC. I judge no fault.

## First: what you should know before you look

- The view from under the van as the game leaves it, flashlight off, seed 16, MEASURED two ways. As drawn (the count until today; my `out/work/r263/share.py`: the share of the picture over 16 of 255 in the clear band, counted on the whole picture): Quest 0.0150 to 0.0806, desktop 0.0108 to 0.0654. By the line's new number as your mail of 10:19 PM words it (each pixel by the mean of the 7 by 7 round it; my own `out/work/r29/newcount.py`, NOT the checker's tool): **Quest 0.0143 to 0.0819, desktop 0.0046 to 0.0597**; on the tip itself 0.0819 and 0.0595. Where I could compare, my count gives the checker's numbers within 0.02 in 100 (H1 on the desktop 0.0622 against his 6.22; H12 0.0479 and 0.0575 against his 4.81 and 5.75, his STATED by your mail). So by my count H2 is over 5.1 on both settings; the checker's tool (check-59) rules, and what it reads is UNKNOWN here.
- What you asked, word for word ("at least one eighth of the floor seen from under the van is brighter than 16 of 255"): MEASURED by casting that view onto the room (my `out/work/r29/where.py`, on the picture at half size, inside the clear band): of the floor in the view, the share over 16 is 0.170 on Quest and 0.137 on the desktop setting (before 0.034 and 0.011). One eighth is 0.125: reached on both, on the desktop setting by little.
- The source is neither of the two you named in your request; your mail of 9:57 PM takes it as I read it. MEASURED: no light on a wall reaches that view (the walls are 3.7 m or more from the van's flanks; D1's night light raised to 3.5 m gave 0.0235 and 0.0145, to 4.0 m 0.0342 and 0.0196), and the dock door cannot let light in without a cut in the wall, which is `room.py`'s. So it is **a third night light, hung over the lane south of the van** at (5.2, 3.4, 7.3), the config's night kind (cold `#a9c0ff`, its strength the config's).
- **There is a new shape in the room that the map does not have**: the light's shade and its stem, which my file makes (the builder gives a light this far from a wall no fitting). A square shade, open below, on a thin stem from the ceiling, in the room's `metal`: no part, no material and no draw call more (MEASURED below). Without the shade the same light lit the whole room (the view from the crate rose to 0.54 and 0.42): not sent.
- **The dock is brighter than it was, and by a lot.** MEASURED from the room's measure point, Quest, flashlight off: the mean of the picture 14.31 to 19.19 of 255, the share over 16 of 255 from 0.1781 to 0.3431. From the crate (H1) as left: 0.0659 to 0.1207 (Quest), 0.0803 to 0.1303 (desktop). Whether the dock is still "dark first" is for your eye and Brandon's; pictures 2 and 3 are for that.
- The three stand-ins from under the van (the tool's own line; those from the crate, H1, are under "The three stand-ins"): the Statue at 3 m is now made out on both settings (before: not, in my run); the Statue at 6 m and the Listener at 3 m and 6 m are still not made out on either; the Lamplighter is made out at both, before and after.
- Hides for the hand-play checker to measure again: **H2 and H1**. Neither hide's own piece, outline or opening is changed; what they see is.
- The Film setting: the five hashes of your mail of 8:36 PM (the five of 557bf1e), on e2bb504 folded and on the tip clean, which is e2bb504 merged with `build` 7015d2c (042cec7 with the records of rec147 on it; see "Checks"). The tip does NOT stand on a7436de (play-38, your mail of 10:30 PM: "You need not merge before you send"); I did not fetch it, and the new five of that mail are not measured here.
- H12 (the campaign tent, Armour hall), its Quest row as you asked: see "H12" below. Nothing of the Armour hall is in this bundle.

## What is in the bundle

- `rooms-b-29.bundle`, 891,571 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` db82191.
- `build` in my clone at the cut: 7015d2c (fetched at 10:12 PM MT, Dec 13). The bundle needs ec1cc9e, 4d33d90 and 7015d2c (STATED by `git bundle verify`).
- 4 commits, each with the trailer once (MEASURED, counted in each message):
  - 34d5b79 "Loading dock: a third night light, hung over the lane south of the van in a shade of its own, for the view from under the van (H2)": the Loading dock: `dock.py`, the record and the three built files (the third night light at (5.2, 3.4, 7.3) and its shade and stem).
  - 779f8c5 "Merge origin/build (4d33d90) into team/rooms-b": a merge of `build` 4d33d90 (MEASURED: against 606cd11 it changes `out/hides-held.json`, `out/hides-held.md`, `src/sim/night.js` and `tools/bot.mjs`; no room file, `room.py` the same blob).
  - e2bb504 "Loading dock: the record names the hung light's shade among the room's own pieces": the Loading dock: `dock.py` (one word more in `OWN`) and the record (one line more in `own`: `hung_light_shade`); the three built files are not in this commit, the build gave the same bytes; the long checks ran on this one.
  - db82191 "Merge origin/build (7015d2c) into team/rooms-b": a merge of `build` 7015d2c (MEASURED: against e2bb504 it brings the five files of Storage of room builder C and records under `kit/`, `deliver/` and `out/`; no file of `src/`; `room.py` the same blob; Antiquities' files are the same bytes on both sides); the tip that is sent.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/dock.json`, `pipeline/blender/rooms/dock.py`, `public/rooms/dock.glb`, `public/rooms/dock_air.exr`, `public/rooms/dock_light.exr` (MEASURED).
- The dock's five files: `pipeline/blender/rooms/dock.py` (blob 06c76f1b34e1456e807bae594050e01368733f03), the record `data/rooms/dock.json`, `public/rooms/dock.glb`, `dock_light.exr`, `dock_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- `room.py` on the tip: blob ee13185dc3d9fecaf330556ab5af453c099d2727 (MEASURED), the same as for `rooms-b-28`; R220 needs no new build.
- Build time (MEASURED): 39 s at 9:18 PM (the built files that are sent), and 39 s again at 9:36 PM after the record's one new line (the three built files the same bytes both times: `.glb` sha256 c806b14af72053b6…, light sheet 57de0dbb005c7135…, air 0a3d595cebd99cd3…).

## What was built

- In `dock.py`: `LAMPS` has a third entry, `{'kind': 'night', 'at': HUNG}` with `HUNG = (5.2, 3.4, 7.3)`: x 5.2, 3.4 m up, z 7.3, which is 1.3 m south of the van's south flank (z 6.0, STATED by the map) and 2.55 m north of the south wall's face (z 9.85, STATED by the record's `box`). The record's `lamps` lists it with `"fitting": false`: that is the builder's word that IT made no fitting.
- `hung_light(R)`, called first in `pieces(R)`: a square shade that widens downward, 0.18 m wide at its top (0.09 m over the light), 0.42 m wide at its mouth (0.12 m under the light), open below; an inside skin 8 mm inside the outer one, which takes the lamp's light; a rim; a six-sided stem 2.4 cm thick from the shade's top to the ceiling (4.5 m, STATED by the map's `ceil`). All in `metal`, 40 triangles (MEASURED below). Sizes STATED by the file (`SHADE`).
- The mouth cuts the light off 60 degrees from straight down at the sides of the square (STATED: 0.21 m over 0.12 m; more at its corners), so the ceiling and the upper walls get none of it straight; what they get comes back off the floor.
- The record's `own` names it: `hung_light_shade`, `rough` (commit e2bb504; the game does not read `own`, MEASURED: no hit for it in `src/`).
- The game's own lamp spot of the dock is at (6, 4.0, 5) with its fitting at 4.45 m (STATED by `src/game/things.js` with the span 11 of `config/rules.json`: one spot for a room of 12 by 10 m, 0.5 m under the ceiling): 2.5 m from the hung light, no clash. With the room's lights switched on I took no picture.
- Nothing else of the room is changed: the same furniture, the two night lights on the walls where they were (D1 at 3.0 m, D6 at 3.5 m). The light sheet is laid out anew by the builder, so texels of other pieces differ by a little.

Rough, 4 of 10 at most; not called finished.

## The local tries (not sent; my measuring toward the one try that is sent)

MEASURED, the hides line, the views as the game leaves them, flashlight off; each row is the dock built in my clone and folded locally, on ec1cc9e, 8:45 to 9:18 PM. One try is sent: the last row.

| Local try | H2 as left: Quest | H2: desktop | H1 as left: Quest | H1: desktop |
|---|---|---|---|---|
| as `build` has it | 0.0150 | 0.0108 | 0.0659 | 0.0803 |
| D1's night light on its wall at 3.5 m (in place of 3.0 m), no third light | 0.0235 | 0.0145 | 0.0727 | 0.0873 |
| D1's night light on its wall at 4.0 m, no third light | 0.0342 | 0.0196 | 0.0820 | 0.0953 |
| a third night light, a bare point, at (5.0, 4.2, 7.6) | 0.0963 | 0.0840 | 0.5515 | 0.4662 |
| a third night light, a bare point, at (5.0, 3.4, 7.2) | 0.0921 | 0.0808 | 0.5420 | 0.4187 |
| a third night light at (5.2, 3.4, 7.3) in the shade, the mouth 0.17 m under the light | 0.0758 | 0.0591 | 0.1058 | 0.1153 |
| the same, the mouth 0.12 m under the light | 0.0800 | 0.0641 | 0.1208 | 0.1303 |
| the same as the row above, the inside of the shade in a patch of its own: THE ONE THAT IS SENT | 0.0806 | 0.0655 | 0.1207 | 0.1307 |

- Why a wall light fails, MEASURED by casting the view from under the van onto the room as `build` has it (my `out/work/r29/where.py`; the picture at half size, inside the clear band; it finds 30.8 in 100 of the picture to be floor, your checker 31.1): of the picture 33.2 in 100 is the room's `metal`, all of it the van's own, 23.2 is the floor UNDER the van (mean 5.2 of 255 before), and outside the van there is floor 7.6 (south of the van 3.6, north 3.2, east of the nose 0.9), wood 7.5 (the pallets to the south 3.1, the crates to the north 4.5) and plaster 2.1. A night light gives the floor straight under it 0.063 at any height (the config's `floor`), and light gets under the sill (0.5 m) only as deep as the sill's height times the lamp's distance from the flank divided by its height over the sill (for the sent light 0.5 × 1.3 / 2.9, about 0.22 m: a rim).
- What the sent light lights in that view (the same cast on the pictures of the sent files; in 100 of the picture, over 16 of 255, Quest and then desktop): the floor south of the van 3.56 and 3.31 of 3.57 (before 0.86 and 0.16); the floor under the van 1.18 and 0.46 of 23.19 (before none; its mean 6.2 and 5.8 of 255); the floor east of the nose 0.47 and 0.43 of 0.86; the pallets 1.48 and 0.75 of 3.05; the plaster south of the van 1.03 and 0.95 of 1.45; the van's own metal 0.02 and 0.01 of 33.15; everything north of the van as before. The floor under the van stays dark but for a rim.
- The bare try at (5.0, 3.4, 7.2) for comparison, desktop: floor south of the van 3.52 of 3.57, under the van 0.72 of 23.19, pallets 0.97 of 3.05, plaster 2.02 of 2.11 (the shade takes the light off the north and east walls).
- The shade's mouth at 0.17 m under the light (51 degrees) gave 0.0591 on the desktop setting; at 0.12 m it gave 0.0641 (0.0655 as sent). I took 0.12 m for the room between the line and the bar; it costs the crate's view 0.1307 against 0.1153.

## The hides line, before and after, both settings

MEASURED, the game's own view from inside (live play, 960 by 540, flashlight off, my `out/work/hideview3.mjs`; H2 seed 16, H1 seed 8), the share of the picture over 16 of 255 in the clear band, counted on the whole picture. Before = ec1cc9e folded, the dock as `build` has it, 8:31 to 8:44 PM. After = ec1cc9e with the dock's built files that are sent, folded, 9:19 to 9:32 PM.

| View from inside | Quest: before | Quest: after | Desktop: before | Desktop: after |
|---|---|---|---|---|
| H2, as the game leaves the view (east, to the nose) | 0.0150 | 0.0806 | 0.0108 | 0.0654 |
| H2, turned half round (west, to the tail) | 0.0007 | 0.0417 | 0.0030 | 0.0168 |
| H2, turned south (to the lane and D1) | 0.0206 | 0.2542 | 0.0248 | 0.2166 |
| H2, turned north | 0.0000 | 0.0000 | 0.0028 | 0.0030 |
| H1 (the crate), as the game leaves the view | 0.0659 | 0.1207 | 0.0803 | 0.1303 |
| H1, turned half round | 0.0000 | 0.0000 | 0.0205 | 0.0208 |

- On the tip itself (db82191: e2bb504 merged with `build` 7015d2c; folded; 10:22 PM), the same views once more, because `src/sim/night.js` came in with 4d33d90 after the table's pictures were taken: H2 as left 0.0805 (Quest), 0.0654 (desktop); H1 as left 0.1207, 0.1298.
- The line's new number as your mail of 10:19 PM words it ("the room's pixels, each by the mean of the 7 by 7 round it, counted when over 16 of 255, without the words and the bars"), counted by my own `out/work/r29/newcount.py` on my saved pictures: the mean of 7 by 7 pixels taken inside the clear band (rows 14 to 88 in 100; the words "E: get out" lie under it in my pictures, MEASURED: rows 480 to 540 of 540), the count over the whole picture. It is NOT the checker's tool (check-59 is not here). How near it stands to his, MEASURED: H1 on the desktop with the dock as `build` has it: mine 0.0622, his 6.22; H12 on the desktop: mine 0.0479, his 4.81; H12 on Quest: mine 0.0575, his 5.75 (his STATED by your mail, on the game of 557bf1e; mine on ec1cc9e for H1 and on the tip for H12).

| View, by the new count (mine) | Quest: before | Quest: after | Quest: the tip | Desktop: before | Desktop: after | Desktop: the tip |
|---|---|---|---|---|---|---|
| H2, from under the van, as the game leaves the view | 0.0143 | 0.0819 | 0.0819 | 0.0046 | 0.0597 | 0.0595 |
| H1, from the crate, as the game leaves the view | 0.0693 | 0.1258 | 0.1259 | 0.0622 | 0.1122 | 0.1114 |
| H2, turned half round | 0.0010 | 0.0405 | not taken | 0.0007 | 0.0057 | not taken |

  So, by my count the new way, H2 on the desktop stands at 0.0595 on the tip (0.0597 on the after tree): over 5.1, by 0.85 in 100. You asked for the next small step only if it is under 5.1; it is not by my count, so none is named. Whether the checker's tool reads the same is UNKNOWN until check-59.
- H2 as left: 5 is reached on both settings, as drawn and by my count the new way. Turned half round (to the tail) it is 4.2 in 100 on Quest and 1.7 on the desktop: under 5. Turned north nothing changed: the light is south of the van.
- No hide's own piece, outline or opening is changed. What is seen from inside **H2** and from inside **H1** is changed: named for the hand-play checker.

## The three stand-ins, at 6 m and at 3 m, from under the van (H2) and from the crate (H1)

MEASURED with `tools/madeout.mjs --hides H2 --who statue,lamp,listener --at 6,3 --hold` on both settings (the night held; the places are the tool's own). From under the van (H2): before and after on the same trees as the hides line.

The tool's line for "made out" (STATED by its record): "squares >= 12 and by >= 16".

| Stand-in | Distance, place, off the line of sight | Quest before: squares, by, made out | Quest after | Desktop before | Desktop after |
|---|---|---|---|---|---|
| Statue | 6 m, (9.6, 6.5), 15 degrees | 1, 13.4, no | 1, 16.6, no | 0, 0, no | 1, 13.3, no |
| Lamplighter | 6 m, (9.6, 6.5), 15 degrees | 447, 25.3, yes | 438, 24.7, yes | 389, 25.2, yes | 388, 24.4, yes |
| Listener | 6 m, (9.6, 6.5), 15 degrees | 14, 14.2, no | 12, 14, no | 10, 13, no | 8, 13.1, no |
| Statue | 3 m, (6.26, 6.67), 35 degrees | 10, 15.2, no | 30, 24.3, yes | 0, 0, no | 23, 19.8, yes |
| Lamplighter | 3 m, (6.26, 6.67), 35 degrees | 7115, 34.8, yes | 7090, 33.4, yes | 6117, 31.4, yes | 6095, 30.7, yes |
| Listener | 3 m, (6.26, 6.67), 35 degrees | 130, 15.2, no | 130, 15.1, no | 1, 12.2, no | 16, 13.4, no |

- Read plainly: the light lifts the Statue at 3 m over the line on both settings. It does not lift the Statue at 6 m (one square), and it does not lift the Listener at either distance ("by" stays under 16).
- STATED by your mail of 8:12 PM: the night builder found the Statue at 3 m made out on both settings on dd7fb4c. My "before" run here did not (10 squares by 15.2 on Quest, none on the desktop). I did not look for why the two differ; the place and the night are the tool's.

From the crate (H1), which you asked for at 9:57 PM: the same tool with `--hides H1`, run after the merge of `build` 7015d2c. After = the tip folded; before = the tip with the dock's five files as ec1cc9e has them (`git checkout ec1cc9e --` those five; the tip's files put back after), folded.

| Stand-in | Distance, place, off the line of sight | Quest before: squares, by, made out | Quest after | Desktop before | Desktop after |
|---|---|---|---|---|---|
| Statue | 6 m, (10.9, 7.1), 0 degrees | 5, 19.9, no | 5, 19.9, no | 4, 18.9, no | 4, 18.9, no |
| Lamplighter | 6 m, (10.9, 7.1), 0 degrees | 1369, 30.4, yes | 1337, 30.2, yes | 1277, 29.2, yes | 1251, 29, yes |
| Listener | 6 m, (10.9, 7.1), 0 degrees | 33, 30.6, yes | 31, 31.7, yes | 24, 34, yes | 24, 34, yes |
| Statue | 3 m, (10.9, 4.1), 0 degrees | 162, 24.2, yes | 166, 25.1, yes | 152, 21.3, yes | 154, 22.2, yes |
| Lamplighter | 3 m, (10.9, 4.1), 0 degrees | 726, 34.9, yes | 724, 34.8, yes | 671, 32.5, yes | 669, 32.5, yes |
| Listener | 3 m, (10.9, 4.1), 0 degrees | 158, 26.7, yes | 175, 25.4, yes | 136, 26.4, yes | 142, 25.7, yes |

- Read plainly: from the crate nothing changes in what is made out. The Statue at 6 m is not made out before or after on either setting (5 squares on Quest, 4 on the desktop; the tool's line asks 12); the other five rows are made out before and after on both settings. No stand-in that was made out before is lost.
- The crate looks south along the east wall (the tool's places are (10.9, 7.1) and (10.9, 4.1), 0 degrees off its line of sight); the hung light is at x 5.2, 5.7 m west of that line. The numbers move by little (the table).

## How much brighter the room became

`npm run measure` holds no brightness (its rows are calls, triangles, textures and megabytes; they are under "Measure rows"). So the room from its measure point is MEASURED on stills: `tools/still.mjs`, Quest setting, 1600 by 900, 75 degrees, no game things, luminance of 255, the whole picture (no hiding band). Before and after on the same trees as above.

| Still, Quest setting, 1600 by 900 | Mean before | Mean after | Share over 16 before | Share over 16 after | Darkest pixel before, after | Brightest before, after | Pixels at 250 or more before, after |
|---|---|---|---|---|---|---|---|
| The measure point (eye 11.2, 1.62, 9.2 aimed at 0, 1.5, 0), flashlight off | 14.31 | 19.19 | 0.1781 | 0.3431 | 5.0, 5.0 | 252, 252 | 66, 115 |
| The measure point, flashlight on | 17.00 | 21.82 | 0.2843 | 0.4330 | 5.0, 5.0 | 252, 252 | 66, 115 |
| Along the lane south of the van from the east (eye 11.0, 1.62, 7.3 aimed at 3.5, 0.6, 7.3), flashlight off | 13.71 | 19.88 | 0.1731 | 0.3888 | 4.9, 5.0 | 252, 252 | 118, 201 |
| Along the lane, flashlight on | 17.24 | 23.18 | 0.2790 | 0.4493 | 4.9, 5.0 | 252, 252 | 118, 202 |
| From under the ceiling at the south wall down on the lane (eye 6.0, 4.3, 9.4 aimed at 5.6, 0, 6.4; a view the game never has), flashlight off | 16.16 | 28.17 | 0.3431 | 0.6761 | 4.9, 5.0 | 105, 123 | 0, 0 |
| From the north-east across the van's nose (eye 9.6, 1.62, 2.6 aimed at 4.6, 0.3, 6.6), flashlight off | 13.59 | 17.68 | 0.1772 | 0.2936 | 4.9, 4.9 | 250, 251 | 1, 40 |

- Never fully black: the darkest pixel of every still is 4.9 or 5.0 of 255, before and after (the table).
- White marks (MEASURED on the flashlight-off stills): the pixels at 250 or more are the lit insides of the lamps' shades. From the measure point 66 before (the two wall lights), 115 after. The new one is the mouth of the new shade: a flat pale patch of 53 by 16 pixels in the picture of 1600 by 900, 457 pixels over 150 of 255, 51 of them at 250 or more, the highest 251; there was 12 at most in that place before. Pixels over 200 in the whole still: 601 before, 1,026 after. The only other pixels that are over 150 now and were not before: 36 at the rim of the glow of D1's wall light (146 to 150 before, 151 to 159 now). The lane still and the still across the nose give the same two kinds and no third (the mouth 513 and 439 pixels over 150).

## H12 (the campaign tent, Armour hall): its Quest row

MEASURED on the tip db82191 folded (10:22 PM; live play, seed 16, flashlight off; the Armour hall as `build` has it, nothing of it is in this bundle), in the clear band, counted on the whole picture. "As drawn" is the count until today; "the new count" is my `newcount.py` (above), not the checker's tool:

| View from inside H12 | Quest, as drawn | Quest, the new count (mine) | Desktop, as drawn | Desktop, the new count (mine) |
|---|---|---|---|---|
| as the game leaves the view | 0.0549 | 0.0575 | 0.0668 | 0.0479 |
| turned half round | 0.0000 | 0.0001 | 0.0237 | 0.0001 |

- The checker's numbers for it by the new count (STATED by your mail of 10:19 PM, on 557bf1e): desktop 4.81 and 0.01, Quest 5.75 and 0.01. Mine agree within 0.02 in 100. Your request R279 (the tent's view over 5 on both, 6 or more on the desktop, by the shape first) is read and goes with R277; nothing of it is in this bundle.

- The player was in the spot in both runs (the tool's `in`: true), the eye at 1.62 m, facing (-1, 0) on the map as left.

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before and after: the tool's output is the same, line for line. The shade and stem hang over 3.28 m and touch no outline below 1.75 m.

- `van`: 15,615 lines cast, 125 pass (all of them side to side, none to the level plane at 1.75 m), all 125 more than 3 cm inside the outline, none between 2 mm and 3 cm, the deepest 1.05 m: the lines under the van's sill, as since `rooms-b-26` (your ruling R266 a). Before and after the same.
- `crate_tall`, `crate_b`, `crate_hide`: 16,199 to 16,264 lines each, 0 pass, before and after.
- The tool's last line both times: "SUM of lines that pass, dock: 125; of them more than 3 cm inside an outline: 125" (the 125 under the van, as since `rooms-b-26`).

## What it costs

MEASURED, software drawing, with the records folded in my clone only.

| File | Before (as `build` has it) | After (sent) | Change |
|---|---|---|---|
| `public/rooms/dock.glb` | 322,892 | 326,320 | +3428 |
| `public/rooms/dock_light.exr` | 841,064 | 861,351 | +20287 |
| `public/rooms/dock_air.exr` | 19,889 | 19,991 | +102 |
| the three together | 1,183,845 | 1,207,662 | +23817 |

| Part of `dock.glb` | Triangles before | After |
|---|---|---|
| `dock_floor` | 22 | 22 |
| `dock_metal` | 1,374 | 1,414 |
| `dock_plaster` | 230 | 230 |
| `dock_wood` | 2,076 | 2,076 |
| all | 3,702 | 3,742 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| The dock's measure point (eye 11.2, 1.62, 9.2) | 27, 6, 25,040 | 27, 6, 25,120 | 21 and 6, 21 and 6; the two lists of names are the same | none |

- No draw call, no part and no material more. 40 triangles more in `dock_metal`; 23,817 bytes more in the three built files together, 20,287 of them the light sheet.

## Brightness of the stand-ins from the measure point

MEASURED on stills of 1600 by 900, Quest setting, flashlight off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255).

East of the van's nose (eye 11.2, 1.62, 9.2, aimed at 7.6, 1.0, 4.9; the stand-in at 7.6, 4.9, 5.61 m off):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.67 | 9.38 | 3.71 | 0.846 | 0.179 |
| Statue | after | 6 | 9.58 | 3.57 | 0.725 | 0.163 |
| Lamplighter | before | 25.24 | 8.6 | 16.64 | 0.997 | 0.988 |
| Lamplighter | after | 49.25 | 9.34 | 39.91 | 1 | 0.998 |
| Listener | before | 29.59 | 8.43 | 21.17 | 0.999 | 0.964 |
| Listener | after | 54.96 | 8.86 | 46.1 | 0.998 | 0.989 |

- The Statue stands out no better there than before (the place is east of the van's nose, north-east of the new pool). The Lamplighter and the Listener are about twice as bright as figures as before.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | e2bb504 with the records folded in my clone only | 9:37 PM | "DETERMINISM PASS", the five hashes 4b496024c2b4ef7e, 740343f2ef369621, 7541964eaadaccba, 7765ea60e42ab41a, 8e251fa221742d70 |
| `npm run smoke` | the same | 9:39 PM | "SMOKE PASS" |
| `npm run measure` | the same | 9:49 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 9:58 PM | "PASS" (both settings) |
| `npm run feed` | the same | 10:12 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip db82191, the one sent (nothing folded) | 10:28 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 10:30 PM | "SMOKE PASS" |
| `npm run gate` | the same | 10:30 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1644 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip db82191 (nothing folded) | 10:30 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on e2bb504, 9:37 PM to 10:12 PM, with the records folded in my clone only; e2bb504 is the room's commit 34d5b79, my merge of `build` 4d33d90 (779f8c5) and the record's one line. A first run of the chain on 779f8c5 was stopped by hand at 9:35 PM after its determinism ("DETERMINISM PASS", the same five) because the record did not yet name the shade; nothing else of it is used.
- While they ran, `build` moved twice: your mail of 9:57 PM named 042cec7 (fetched at 9:58 PM), and at 10:12 PM, when the long checks had ended, a fetch gave 7015d2c (042cec7 and the records of rec147 on it); I merged 7015d2c (10:13 PM). 042cec7 alone was never merged. The short checks (determinism, smoke, gate) and `node pipeline/rooms.mjs --check` ran on the clean tip that is sent, db82191.
- `npm run measure` and `npm run feed` are MEASURED on e2bb504 only, as your word of 2:23 PM allows ("my chain checks the merged tree"): Storage's new files (room builder C) are not in those two runs, so rows that see Storage may differ on the tip (not measured by me). Antiquities' files are the same in both trees.
- After the merge, on the tip folded: the stand-ins from the crate (H1) after (ended 10:18 PM), the views from H2, H1 and H12 (ended 10:22 PM); then the stand-ins from the crate before, on the tip with the dock's five files of ec1cc9e in place, folded (ended 10:27 PM); then the tip's files back (MEASURED: `dock.glb` sha256 c806b14af72053b6… again, the tree clean) and the short checks.
- Your mail of 10:30 PM says `build` is a7436de now (play-38) and that I need not merge it before sending. I did not: I have not fetched it, the tip stands on 7015d2c, and the five hashes here are the old five, which your mail says are right on a tree without play-38. What the dock gives with play-38 under it is UNKNOWN here.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new records of the dock and of Antiquities; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before (stills, the views from inside H1 and H2, the stand-ins, the list of things drawn, the standcheck): ec1cc9e folded, 8:31 to 8:44 PM. The local tries: ec1cc9e with each try's files in place, folded, 8:45 to 9:18 PM. After (the same five kinds): ec1cc9e with the dock's files in place, folded, 9:19 to 9:32 PM; the three built files are byte for byte the ones committed in 34d5b79 at 9:22 PM and unchanged in e2bb504 (the `.glb`'s sha256 and the bytes of the three are checked again by the fill of this mail). The record then had one line less than the one sent (`own`: `hung_light_shade`), which the game does not read. The line count: on the built `.glb` files themselves.
- Between ec1cc9e (the tree of the before and after stills and views) and e2bb504 (the tree of the long checks) lie, MEASURED by `git diff --name-only ec1cc9e e2bb504`: the dock's five files and, from the merge of `build` 4d33d90, `out/hides-held.json`, `out/hides-held.md`, `src/sim/night.js`, `tools/bot.mjs`. `src/sim/night.js` is the game's; that is why the views from H2, H1 and H12 were taken once more on the tip (under "The hides line" and "H12").
- Between e2bb504 and the tip db82191 lies the merge of `build` 7015d2c (which holds 042cec7, the one your mail of 9:57 PM named, and after it the records of rec147), MEASURED by `git diff --name-only e2bb504 db82191`: 99 files: the five of Storage (room builder C), 79 under `kit/mail/`, 11 pictures under `deliver/`, and `kit/CLOCK.json`, `kit/PROGRESS.md`, `kit/REQUESTS.md`, `out/determinism.json`. No file of `src/`, of `config/` or of a tool; `room.py` the same blob. Antiquities' five files (my `rooms-b-28`, on `build` since 042cec7) are not among them: `build` has them byte for byte as my branch does (MEASURED: `git diff --name-only e2bb504 7015d2c` names none of them). `out/determinism.json` of 7015d2c holds the same five hashes (MEASURED: read from the file). The stand-ins from the crate (H1), the views on the tip and the short checks were taken after this merge.
- The Film setting: "DETERMINISM PASS" with 4b496024c2b4ef7e, 740343f2ef369621, 7541964eaadaccba, 7765ea60e42ab41a, 8e251fa221742d70 on e2bb504 folded and on the tip clean: the five of your mail of 8:36 PM, which your mail of 9:57 PM gives for 042cec7 too (STATED by it) and which `out/determinism.json` of `build` 7015d2c holds (MEASURED: read from the file). I did not run it on `build` alone.

## Measure rows

MEASURED, `npm run measure`, two trees: after = e2bb504 folded (the tip that is sent, with the records folded in my clone only); before = 69b0501 folded, my last measure (7:31 PM, for `rooms-b-28`). Between the two lie the Loading dock's five files of this bundle and three merges of `build` (557bf1e, 606cd11, 4d33d90): the Sculpture court's four built files, the Workshop's five files, `pipeline/blender/room.py` (the blob ee13185), `data/rooms.json`, `src/sim/night.js`, `tools/bot.mjs`, two records under `out/` and 112 files under `kit/` and `deliver/`: `git diff --name-only 69b0501 e2bb504` names 132 files (MEASURED).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `dock`, quest, before | 27 | 6 | 25,040 | 48 | 39,756 | 32 | 49 | 219.8 | 13.9 |
| `dock`, quest, after | 27 | 6 | 25,120 | 48 | 39,876 | 32 | 49 | 219.8 | 13.9 |
| `dock`, desktop, before | 43 | 6 | 25,056 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.2 |
| `dock`, desktop, after | 43 | 6 | 25,136 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.2 |
| `start`, quest, before | 57 | 14 | 244,652 | 100 | 373,265 | 39 | 53 | 235.9 | 13.9 |
| `start`, quest, after | 57 | 14 | 244,588 | 100 | 373,169 | 39 | 53 | 235.9 | 13.9 |
| `start`, desktop, before | 73 | 14 | 720,670 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |
| `start`, desktop, after | 73 | 14 | 720,606 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-28`: none.
- Fields that differ in any row between the two measures: frameTriangles (19 rows), shadowTriangles (34 rows), triangles (38 rows), trianglesWhole (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, storage desktop, dock quest, hall-air quest, rest quest, storage quest. The `dock` rows there: quest 26 calls, 6 shadow; desktop 42 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on e2bb504 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-28` on 69b0501 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35, 89.3 | 35, 89.3 |
| 3 Armour hall | 74.9, 96.7 | 74.9, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.6, 95.2 |
| 5 Antiquities | 47.2, 91.7 | 47.2, 91.7 |
| 6 Paintings | 47, 94.3 | 47, 94.3 |
| 7 Service corridor | 62.8, 99.7 | 62.8, 99.7 |
| 8 Storage | 76.1, 99.9 | 76.1, 99.9 |
| 9 Loading dock | 51.8, 96.7 | 55.7, 95.4 |

- Camera 9 looks into the Loading dock (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 4 Sculpture court, 9 Loading dock.
- Between the two runs lie: the dock's five files of this bundle and three merges of `build`: 557bf1e (play-36: the Sculpture court's and the Workshop's files, `room.py` as the blob ee13185, `data/rooms.json`), 606cd11 (records) and 4d33d90 (`src/sim/night.js`, `tools/bot.mjs`, two records under `out/`); MEASURED: `git diff --name-only 69b0501 e2bb504` names 132 files.

## The pictures (four; each looked at 480 wide, at full size part by part, and brightened four times)

All JPG, quality 88, 1600 wide. Pictures 1 and 3: the game's own view from inside a hide (live play, 960 by 540, flashlight off, as drawn; "E: get out" and the white dot at the middle are the game's). Pictures 2 and 4: `tools/still.mjs`, Quest setting, 75 degrees (the two small ones in picture 4: 40 degrees), no game things. Before and after on the trees named under "Checks".

1. `rooms-b-29-1-dock-from-under-the-van-H2-before-above-after-below.jpg`: from under the van as the game leaves the view. Upper row before, lower row after; left Quest, right desktop.
   What is wrong in it, said plainly: after, the light is only at the right: a wedge of floor south of the van, the pallets and a strip of wall behind them. Everything left of the front wheel, about two thirds of the picture, is as black as before: the underside, the wheels, and the floor under the van, which the light does not reach. The edge of the lit floor is a hard slanting line (the van's shadow). On the desktop setting the picture is grainy (the game's grain) and the lit floor is weaker. The pale rectangle in the middle with a dark upright in it is the far opening between the wheels; it was there before and is the same. At 480 wide the after row reads as "something pale at the right"; brightened four times the pallets' boards and the wall show, and nothing new that is white.
2. `rooms-b-29-2-dock-measure-point-flashlight-off-before-above-after-below.jpg`: the dock from its measure point, flashlight off; before above, after below.
   What is wrong in it: the room is plainly brighter. The van's south flank and cab, which were a black block, now show as a lit grey box with a sunk panel and a wheel; the floor is lit from the pallets to the van; the south wall beside D1 (at the left) carries a tall pale patch from the floor up to about the foot of D1's light, with a slanting upper edge, and D1 stands in it as a dark upright; that patch is the palest large thing in the picture. The new shade hangs in the upper middle as a small flat white patch on a hair-thin dark stem: no shape of a lamp can be told from here, and its mouth is nearly as white as the wall lights' insides. Brightened four times the ceiling is no longer blue but a dull mauve-grey over the lane: light that comes back off the concrete floor, which is brown-grey. The lamp is cold; what comes back is not as cold. The large flat blue rectangle behind the van is the roller door, the game's own slab (not mine); it looks the same before and after.
3. `rooms-b-29-3-dock-from-the-crate-H1-before-above-after-below.jpg`: from inside the crate (H1) as the game leaves the view; upper row before, lower row after; left Quest, right desktop.
   What is wrong in it: after, the south wall round D1 is lit, which was dark before: a pale wedge with a slanting edge at the left of the door and a pale panel at the right of it, up to about the door's head, with the door in it as a dark upright. It is the brightest new thing in this view. The new shade shows as a short white bar (its mouth seen almost along itself), at the right edge of the Quest picture and at the right in the desktop one. The floor in front of the pallets is brighter. The white shapes at the top left and over the door are the two wall lights' lit insides, the red and green dots and the two pale boxes are the game's things; all were there before.
4. `rooms-b-29-4-dock-the-hung-light-and-its-pool.jpg`: above, the hung light from 2.6 m (eye 7.2, 1.62, 8.6), flashlight on at the left and off at the right; below, the lane from under the ceiling at the south wall (eye 6.0, 4.3, 9.4), flashlight off: a view the game never has, to show the pool.
   What is wrong in it: the mouth of the shade is one flat white square with no bulb, no glass and no shading inside; with the flashlight on, the shade is a plain dark funnel and the stem a thin line with the flashlight's shadow of both on the ceiling. The warm disc with rings on the ceiling is the flashlight's own light, not the lamp's. In the view from above the pool has no sharp rim: it fades over the whole lane and up the van's flank, so from there the lane reads as "lit" more than as "a pool"; the van's flank shows its streaks, and the van's roof stays dark. The pale tubes at the right edge I take to be D1's wall light seen from above, close to the eye. The blue shapes at the left are the roller door's slab and the wall. In an earlier still from the same place, before the inside got a patch of its own on the light sheet, the shade's edges, top and stem carried pale lines; in this one they are gone, but at full size a dotted row of single paler pixels (123 of 255 at most) runs along one slanting edge of the shade seen from above.

## Decisions I took

- The source (your word: "The source is yours"). You named light under or through the dock door, or a low lamp by a wall. I took neither, because neither reaches the view (MEASURED above), and took the plainest thing that does: one night light of the config's kind hung over the lane. A loading dock may have a hung bay light; the map does not say so.
- Its place: over the lane where the view looks (the floor south of the van between the wheels and the pallets), 1.3 m off the flank so that it also lights a rim under the sill, 3.4 m up. A night light's strength is set by the floor straight under it, so a lower one throws a smaller pool. Whether a lower one in a shade would still reach 5 is UNKNOWN: I did not build it.
- A shade and stem of my own, by R191 ("the room draws what never changes, in rough form and joined into a part it has"). It is not a piece of the map; it hangs clear of every outline.
- The mouth at 0.12 m and not 0.17 m: more room over the bar on the desktop setting (0.0655 against 0.0591), paid with a brighter wall beside D1.
- The inside of the shade in a patch of its own on the light sheet (`hung_lit`): in one patch with the outside its light stood on the outside as pale lines.
- `README.md` (Lamps) says "One night light a room; a second only by the lead's ruling". I read your request of 7:38 PM as the ruling for this third one. I did not change the README (it is not among my files).
- I did not raise D1's light: the tries with it are local only; it stays at 3.0 m.

## Open items

- Whether the dock is still dark first with this light, and whether a hung light belongs in it: for your eye and Brandon's (pictures 2, 3, 4). If it does not, the plain way back is to drop the third entry of `LAMPS` and `hung_light(R)`; the view from under the van is then as before (0.0150, 0.0108).
- From under the van, turned half round: 0.0417 (Quest), 0.0168 (desktop): under 5.
- The Statue at 6 m and the Listener at 3 m and 6 m from under the van: still not made out on either setting.
- The floor under the van stays at about 5 of 255: no light of the config's strength reaches it past a rim.
- The shade is a plain funnel with a flat white mouth; no bulb, no glass, no chain, no cable. Rough.
- The pale patch on the south wall beside D1 and the mauve cast of the ceiling when brightened: seen, not tuned (your word of 7:11 PM).
- The record says `"fitting": false` for the third light although the room draws one: the word is the builder's and means its own fitting. If a tool reads that word to decide what to draw, it will read "none". MEASURED: under `src/` a record's `lamps` are read in one place (`src/world/greybox.js`, line 82), for the word `outside` only; whether a tool outside `src/` reads `fitting` is UNKNOWN.
- Not measured: the view with the room's lights switched on; a creature taller than 3.28 m under the shade (the heights of the creatures are not in my files).

## Requests

- No ruling is asked on the source any more: your mail of 9:57 PM takes it as I read it.
- REQUEST: if the README's line on night lights should name this third one, a word to whoever owns `pipeline/blender/rooms/README.md`.

## Next

R277 and with it R279 (your mail of 10:19 PM), counted the new way with my `newcount.py` on both settings: the views from inside H11 (the sentry box) and H12 (the campaign tent) in the Armour hall, H19 (the curtained alcove) and H20 (the confessional) in Paintings: the shape of my piece first; for H11, H19 and H20 then at most one small cold night light a spot, one try each; for H12 no light before a line to you with the numbers of the try. Then J5 (the dock's roller door alarm). I do not wait.
