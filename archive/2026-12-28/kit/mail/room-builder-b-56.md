rooms-b-13 from Room builder B, Dec 12, 10:49 PM MT. Answer to your orders of 9:01 PM and 10:10 PM (R195's rule in my five rooms; R208).

IN SHORT
- Step 1 (MEASURED, tree 60a8968 = the files of `build` de36298, flashlight off, both settings, the Statue's stand-in at about 5 m, 15 places): 12 places made out on every reading the tool could take (two of the hall's gave "not measured" on the gaming-PC setting in some runs). NOT made out: the Paintings gallery's north wall at the arch D17, and the Great Hall's south-east corner. At the bar: the Lobby's north-east corner (Quest setting 11, 13, 12 squares in three readings against the bar of 12; gaming-PC setting 9, 10: not made out).
- Restrooms: all three places made out on both settings (22 squares or more).
- Security office: all three places made out on both settings; the south-east corner by the kettle shelf sits on the bar (13, 12; 12).
- Step 2, five TRIES, none in the tip: a night light cures each of the three places only where it lights the wall or floor behind the figure. Over the nearest door it cures the Paintings place and neither of the other two; on the wall 1.55 m from the corner it cures the Lobby's and the hall's.
- R208: the try at D17 does NOT cure H19. `notBlack` turned round is 0.0005 before and 0.0005 after.
- The bundle holds three merge commits and no file change: the tip's tree is `build` 8226028 byte for byte.

WHAT THE NUMBERS ARE
The tool is the night builder's `tools/madeout.mjs`, copied to `out/work/madeout-b.mjs` (not committed) with one thing added: it takes my list of places. Its bar, STATED in the tool: 12 squares of 4 by 4 pixels (picture 960 by 540) that differ by more than 12 of 255 between the picture with the figure and the one without, and a mean difference of 16 or more. A cell reads "squares by mean difference". "not measured" is the tool's own word when the picture without the figure changed by itself (the count is under "dust"). Every number below is MEASURED on my build machine's software drawing; it says nothing about a Quest 3 or a gaming PC. I tuned nothing; `look.bake.level` is untouched (3.0); I judge no fault.
`data/rooms.json` on `build` does not hold the records of rooms-b-12 (R204), so for measuring only I folded it in my clone (`node pipeline/rooms.mjs`), not committed. "folded" below means that.

STEP 1: THE TABLE (tree 60a8968 folded; Quest setting read twice)

| room | place (stand-in at; eye at; metres) | quest, run 1 | quest, run 2 | desktop | figure / behind it (quest run 1, of 255) |
|---|---|---|---|---|---|
| rest | east end, at door D23, seen from the west end (39.4, 37.5; 34.6, 37.5; 4.8) | 40 by 21.3, made out | 39 by 21.6, made out | 44 by 26.7, made out | 8.87 / 13.72 |
| rest | north-east corner, beside the sinks (39.3, 36.4; 34.6, 37.9; 4.93) | 24 by 30, made out | 23 by 29.9, made out | 22 by 26.7, made out | 9.33 / 14.94 |
| rest | west end, under the night light, seen from the east end (34.6, 37.5; 39.4, 37.5; 4.8) | 30 by 27.4, made out | 30 by 28.1, made out | 35 by 22.8, made out | 10.1 / 13.23 |
| office | east end, at door D21, seen from the west end (25.4, 37.5; 20.6, 37.5; 4.8) | 18 by 20.8, made out | 17 by 21.9, made out | 19 by 19.9, made out | 9.35 / 12.91 |
| office | south-east corner, by the kettle shelf (25.4, 38.7; 20.6, 37.3; 5) | 13 by 38.1, made out | 12 by 40.4, made out | 12 by 40.1, made out | 8.83 / 14.41 |
| office | west end, at door D20 beside the night light, seen from the east end (20.6, 37.5; 25.4, 37.5; 4.8) | 39 by 22.9, made out | 44 by 22, made out | 52 by 20, made out | 9.19 / 14.16 |
| lobby | north-east corner (39.3, 30.6; 34.3, 30.6; 5) | 11 by 21.6, NOT made out | 13 by 20.2, made out | 9 by 20.5, NOT made out | 8.1 / 14.41 |
| lobby | north-west corner, behind the ticket desk (20.7, 30.6; 25.7, 30.6; 5) | 15 by 30.5, made out | 15 by 31.6, made out | 13 by 30.9, made out | 8.93 / 14.43 |
| lobby | south-west corner of the bay before the front doors (26.6, 39.4; 31.4, 38.0; 5) | 14 by 29.8, made out | 14 by 29.5, made out | 12 by 30, made out | 8.82 / 13.64 |
| paintings | north-west corner (40.6, 30.6; 45.6, 30.6; 5) | 15 by 30.6, made out | 13 by 33.9, made out | 15 by 27.5, made out | 8.67 / 14.47 |
| paintings | south-west, at door D23 (40.7, 38.3; 45.7, 37.9; 5.02) | 12 by 35.4, made out | 14 by 31.3, made out | 16 by 26.9, made out | 9.01 / 14.4 |
| paintings | north wall, at the arch D17 (51.5, 30.7; 46.5, 31.0; 5.01) | 8 by 26.2, NOT made out | 8 by 26.1, NOT made out | 6 by 26, NOT made out | 10.06 / 13.69 |
| hall | north-west corner (17.6, 15.6; 22.6, 15.6; 5) | 19 by 26.5, made out | 17 by 28.6, made out | 41 by 23.7, not measured (dust 13076); the hall alone: 27 by 20.9, made out | 8.77 / 15.32 |
| hall | north door D11 (30.0, 13.7; 30.0, 18.7; 5) | 102 by 24, made out | 100 by 24, made out | 114 by 20.9, not measured (dust 1668); the hall alone: 106 by 21.8, not measured (dust 1619) | 10.4 / 19.3 |
| hall | south-east corner (42.3, 29.5; 37.3, 29.5; 5) | 7 by 25, NOT made out | 9 by 22.5, NOT made out | 8 by 21.8, NOT made out; the hall alone: 8 by 22.8, NOT made out | 8.04 / 13.93 |

Said plainly: in the dark corners only the stand-in's pale head crosses the tool's bar (6 to 15 squares). Its body is 8 to 9 of 255 against about 14 of 255 behind it, 5 or 6 apart, under the tool's 12. Brightened four times the figure is a clear dark man with a pale head in the three pictures sent; as drawn it is a dark shape on a dark wall. I did not look again at all 15 for this mail. Whether that counts as "can be seen" is yours and Brandon's to say, not mine.
A first run on 2322682 (before `night-15` changed the stand-in) gave the same three places, and on the gaming-PC setting also the office's south-east corner (10 squares by 50.4, NOT made out; on 60a8968 it is 12, made out).
The hall's north door D11 and north-west corner on the gaming-PC setting: "not measured" in some runs (dust 1,619 to 13,076). Cause UNKNOWN; the hall has the glass roof with the live moon and that setting draws dust.

STEP 2: THE TRIES (each room built and measured alone, its three places in the same order; tree 60a8968 folded; `room.py` 369bc2c untouched)

Each try is ONE line in the room's own file, the kind `night` as the builder has it (STATED: `#a9c0ff`, floor 0.063), its own colour and strength. "before" was measured again after all tries, with every room back as committed.

TRY Lobby 1: `LAMPS = [{'kind': 'night', 'door': 'D19'}]` (over the arch to the Paintings gallery; the light at 39.69, 4.4, 32.5; built in 67 s). No cure: the floor is lit, the arch and its opening behind the figure are not.
TRY Lobby 2: `LAMPS = [{'kind': 'night', 'at': (38.3, 3.0, 30.31)}]` (on the north wall, 1.55 m from the corner, 3.0 m up; 67 s). Cure on both settings.
TRY Paintings 1: `{'kind': 'night', 'door': 'D17'}` added after the yard lantern (over the arch D17; the light at 51.5, 4.4, 30.31; 166 s). Cure on both settings. It stands against your ruling "Paintings gets no more light"; it is here because you asked for the numbers.
TRY hall 1: `LAMPS = [{'kind': 'night', 'door': 'D14'}]` (over the arch D14 in the east wall; the light at 42.69, 4.4, 21.5, 8 m from the place; 167 s). No cure.
TRY hall 2: `LAMPS = [{'kind': 'night', 'at': (41.3, 3.0, 29.69)}]` (on the south wall, 1.55 m from the east wall, 3.0 m up; 166 s). Cure on both settings.

| lobby | before: quest | before: desktop | try 1: quest | try 1: desktop | try 2: quest | try 2: desktop |
|---|---|---|---|---|---|---|
| north-east corner | 12 by 21.3, made out | 10 by 20.1, NOT made out | 14 by 19.4, made out | 8 by 21.9, NOT made out | 56 by 19.4, made out | 44 by 18.1, made out |
| north-west corner, behind the ticket desk | 15 by 33.3, made out | 16 by 26.6, made out | 15 by 32.1, made out | 13 by 32.1, made out | 15 by 31.1, made out | 16 by 26.6, made out |
| south-west corner of the bay before the front doors | 15 by 31.3, made out | 13 by 30.4, made out | 15 by 31.4, made out | 12 by 31.2, made out | 15 by 31.3, made out | 13 by 28.1, made out |

  figure / behind, before, quest: 8.1 / 14.4; 8.7 / 14.43; 9.04 / 13.64
  figure / behind, before, desktop: 8.85 / 13.89; 9.49 / 13.96; 9.58 / 13.58
  figure / behind, try 1, quest: 8.11 / 14.5; 8.71 / 14.43; 8.87 / 13.64
  figure / behind, try 1, desktop: 9.28 / 14.56; 9.34 / 14.02; 9.95 / 13.67
  figure / behind, try 2, quest: 9.01 / 17.07; 9.04 / 14.43; 8.84 / 13.64
  figure / behind, try 2, desktop: 10.28 / 16.85; 9.31 / 13.95; 9.72 / 13.64

| paintings | before: quest | before: desktop | try 1 (the Lobby then held its try 2): quest | try 1 (the Lobby then held its try 2): desktop | try 1 again (every other room as committed): quest | try 1 again (every other room as committed): desktop |
|---|---|---|---|---|---|---|
| north-west corner | 14 by 31.7, made out | 16 by 28, made out | 14 by 31.5, made out | 14 by 29, made out | 14 by 31.3, made out | 13 by 30.4, made out |
| south-west, at door D23 | 13 by 34.4, made out | 14 by 27.1, made out | 19 by 27.9, made out | 43 by 33.7, made out | 22 by 27.8, made out | 45 by 33.4, made out |
| north wall, at the arch D17 | 6 by 29.6, NOT made out | 7 by 25.2, NOT made out | 53 by 24.6, made out | 53 by 21.8, made out | 53 by 24.7, made out | 52 by 21.8, made out |

  figure / behind, before, quest: 8.07 / 14.44; 8.69 / 14.22; 10.43 / 13.7
  figure / behind, before, desktop: 9 / 13.74; 9.38 / 13.73; 10.51 / 13.6
  figure / behind, try 1 (the Lobby then held its try 2), quest: 8.07 / 14.44; 8.86 / 14.4; 11.55 / 17.8
  figure / behind, try 1 (the Lobby then held its try 2), desktop: 9.34 / 13.98; 9.82 / 16.7; 11.55 / 16.83
  figure / behind, try 1 again (every other room as committed), quest: 8.08 / 14.44; 8.65 / 14.41; 11.58 / 17.83
  figure / behind, try 1 again (every other room as committed), desktop: 9.28 / 13.96; 9.39 / 16.56; 11.94 / 16.82

| hall | before: quest | before: desktop | try 1: quest | try 1: desktop | try 2: quest | try 2: desktop |
|---|---|---|---|---|---|---|
| north-west corner | 18 by 26, made out | 24 by 21.6, made out | 43 by 18.4, made out | 37 by 18.6, made out | 44 by 18.3, made out | 31 by 19.7, made out |
| north door D11 | 100 by 24, made out | 107 by 21.5, made out | 100 by 24.5, not measured (dust 3679) | 100 by 22.8, made out | 100 by 24.6, made out | 1835 by 14.8, not measured (dust 1669) |
| south-east corner | 9 by 22.6, NOT made out | 7 by 24.3, NOT made out | 9 by 21.9, NOT made out | 8 by 20.3, NOT made out | 66 by 20, made out | 54 by 18.6, made out |

  figure / behind, before, quest: 8.54 / 15.27; 11.05 / 19.49; 8.4 / 13.89
  figure / behind, before, desktop: 10.81 / 16.62; 17.74 / 26.66; 8.66 / 13.44
  figure / behind, try 1, quest: 8.62 / 15.69; 11.27 / 19.78; 8.52 / 13.89
  figure / behind, try 1, desktop: 10.67 / 16.98; 17.88 / 26.88; 8.66 / 13.5
  figure / behind, try 2, quest: 8.36 / 15.7; 11.14 / 19.72; 9.99 / 18.49
  figure / behind, try 2, desktop: 10.85 / 17.1; 18.4 / 27.71; 10.92 / 18.6

To weigh with the tries:
- Lobby 2 and hall 2 are not at a door. The README places a night light over a door ("One a room; choose the door by where a creature comes in"). The builder takes `'at'` for `night`, but the README does not name it. The place and the height (3.0 m = a 2.1 m door's head + the kind's 0.9) are my choice, not a rule.
- The Lobby has no metal part, so its fitting is made in `plaster` (the builder's own rule). No try adds a part (MEASURED: the parts' list the same; glb +3,268 bytes each).
- The hall's north-west corner reads 18; 24 before and 43; 37 and 44; 31 with the tries, though the lamps are 25 m and more away (behind the figure 15.27 before, 15.69 and 15.70 with them). I do not know that the lamp is the cause.
- Paintings at D23 on the gaming-PC setting goes from 14 to 45 with the try at D17, 13 m away (behind the figure 13.73 to 16.56; on the Quest setting 13 to 22). I take it that the lamp's light reaches that far; not proven.

R208: H19, the Curtained drawings alcove (MEASURED, tree 60a8968 folded, `node tools/play.mjs --only hides --who H19 --tier quest --dev`; this tree is not `night-16`)
| | `notBlack` as left | turned round | the line | mean |
|---|---|---|---|---|
| before (Paintings as committed) | 0.0117 | 0.0005 | FAIL (bar 0.05) | 6.3 |
| after (TRY Paintings 1, night light over D17) | 0.0141 | 0.0005 | FAIL | 6.4 |
Both end `PLAY FAIL: 1 pass, 1 fail`. The alcove is at (47.6, 39.3) on the south wall, 9.8 m from the try's light. This lamp does not change the turned-round number. I did not look into why it is that dark.

THE PICTURES (three, one a place; each is the tool's own pictures on the Quest setting: top row as drawn, middle row brightened four times, bottom row the figure enlarged as drawn; tree 60a8968 folded). I looked at each at 480 wide, full size part by part, and brightened four times.
1. `rooms-b-13-1-lobby-north-east-corner.jpg`: before | try 1 | try 2. Before: as drawn I can find the figure only by its pale head and the pale dot at its waist; brightened it is plain. Try 1: the wall at the left and the floor are lit, the arch opening behind the figure stays dark, so the figure is no plainer. Try 2: the light sits on the wall between the eye and the figure and is seen edge-on, so it reads as a white slanted stroke with a hard white streak down the wall under it, not as a lamp; a thin white line stands above it (it may be the one-pixel line of the software drawing that the README tells of; not checked). Brightened four times the floor burns out to white in tries 1 and 2. A small red point shows in the room beyond the arch; I do not know what it is.
2. `rooms-b-13-2-paintings-arch-d17.jpg`: before | try 1. Before: the figure is nearly lost against the pier; head and waist dot only. Try 1: the legs stand out against the lit floor; the wall behind the upper body stays dark. The lamp is half hidden by the pier and reads as a white stroke. The wash on the east wall at the right has a hard upper edge with a purple fringe, and burns out when brightened. The small orange box at the rope posts is not my room's; I take it for one of the game's own boxes, not checked.
3. `rooms-b-13-3-hall-south-east-corner.jpg`: before | try 1 | try 2. Before and try 1 look the same: a dark figure, pale head, on a dark wall. Try 2: a pool of light on the east wall behind the figure and on the floor at its feet; the fitting again reads as a white stroke with a hard streak under it; the pool's edge above the black block at the left looks like smoke. That block stands nearer the eye; I take it for a piece of the hall's furniture, not checked. It is flat black with no shading in all three. Brightened four times the far wall at the left burns out in all three.

THE BUNDLE AND THE CHECKS
- `rooms-b-13.bundle` (1,527 bytes, `origin/build..team/rooms-b`): 2322682 (merge of b2ae2ee), 60a8968 (merge of de36298), 325bb33 (merge of 8226028). `git diff origin/build 325bb33` is empty: no file of mine changes. The tries are out of the tip, as you ruled; each try's five files are kept in my sandbox.
- `room.py` blob 369bc2c2032daf67df07b078521c83d701e4bef0, unchanged.
- MEASURED on 325bb33, clean tree: `npm run determinism -- --samples 2`: DETERMINISM PASS, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. `npm run smoke`: SMOKE PASS. `npm run gate`: GATE FAILED (1), on "branch" only.
- NOT run: `npm run measure`, `npm run measure -- --start --size 640x360`, `npm run feed` (about 34 minutes). My decision, because the tip's tree is `build`'s own tree. Say the word and I run them.
- `node pipeline/rooms.mjs --check` on 325bb33: "data/rooms.json is NOT what the records give". That is R204, still open on `build`.

DECISIONS I MADE
- The places: the three farthest from a window's or a lamp's light in each room, plus one near the light in the Restrooms and the office to compare. The hides' views are left to the hand-play checker, as ordered.
- Two tries where the first did not cure (Lobby, hall); one where it did (Paintings).
- Each room measured alone for the tries, and "before" measured last, so that before and after are like for like.

OPEN
- Three places wait for your ruling. On a ruling I put the one line in, build (67 s Lobby, 166 s Paintings or hall), run all six checks and send it as a bundle with the stand-in sheet.
- The office's south-east corner and the Lobby's north-east corner sit on the tool's bar; the Lobby's flips between runs on the Quest setting.

REQUEST: rule on TRY Lobby 2 (night light on the north wall, not at a door), TRY Paintings 1 (against "Paintings gets no more light"), TRY hall 2 (night light on the south wall, not at a door); or say that a dark figure with a pale head, plain when brightened, is enough.
REQUEST: R208 needs another cure than a lamp in my room's file; whose it is, is yours to say.

I am stopped and waiting for your ruling or the next order.
