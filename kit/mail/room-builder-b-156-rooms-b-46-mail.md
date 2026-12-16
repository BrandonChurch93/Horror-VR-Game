# rooms-b-46 (HIGH), Room builder B: the Lobby, piece 449-2 (the Statue 6 m from the cloakroom rail, H21)

Written 8:47 PM MT, Dec 15. Every number here is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- `rooms-b-46.bundle`: `git bundle create rooms-b-46.bundle origin/build..team/rooms-b`, verified with `git bundle verify`. `origin/build` in my clone is 52b4663, which does not hold `rooms-b-45` yet, so the bundle holds six commits: the three of `rooms-b-45` as sent (the last of them 256aed3) and three new ones. Each has the trailer once.
- **09aa003** (6:09 PM): my merge of `build` c7a1fcf on top of `rooms-b-45`. The tries and the two builds were made on it.
- **4cd7f07** (6:34 PM): "Lobby: a night light on the pier beside the office door, so that the Statue 6 m from the cloakroom rail is seen (piece 449-2)".
- **7e76ee0**, the tip (6:34 PM): my merge of `build` 52b4663 (your mail 493). All rows, checks and pictures of this mail are of this tip unless a line says otherwise.
- **Which build it holds: 52b4663.** When I looked last (8:46 PM MT, a fetch that moves nothing in my clone) `build` on GitHub was 507d42a; none of my rooms' files differs between the two (your mail 391: I did not merge it and did not run the checks again).
- The tip against `build` 52b4663: ten files. Five are the Lobby's and are this bundle's: `data/rooms/lobby.json`, `pipeline/blender/rooms/lobby.py`, `public/rooms/lobby.glb`, `public/rooms/lobby_air.exr`, `public/rooms/lobby_light.exr`. Five are the Loading dock's as `rooms-b-45` sent them, untouched since.
- `pipeline/blender/room.py` is blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf on 09aa003, on `build` 52b4663 and on the tip. `look.bake.level` is 3.0 and `config/showcase.json` is the build's. No new part, no new material, no piece of my own: the room's file gains one line, `LAMPS`, and a comment.

## 449-2, what was built

One thing: the Lobby's one night light, the shared builder's own (`LAMPS = [{'kind': 'night', 'at': (26.31, 2.6, 35.9)}]`, the README's night light at a place).

- Where: on the bay's west wall (x 26), on the pier between the bay's corner (z 35) and the door D21 of the Security office (its middle at z 37.5, 1.4 m wide), the light itself 2.6 m up and 0.16 m before the wall's face (the face stands at x 26.15, 0.15 m inside the map's line x 26). The builder hangs the scoop on the nearest wall and makes it in `plaster`, since the Lobby has no `metal` part (README). The record says `fitting: true`. Colour and strength are the kind's in `config/showcase.json` (`look.lamps.night`: floor 0.063); the room sets none.
- The reason in the room: a night light beside the office door, near the light switch (the switch of the map at 26.2, 36.5: 0.61 m from the light on the map).
- Why there: from the cloakroom rail (H21, at 33.4, 35.85, looking west across the bay) the stand-in at 6 m stands at (27.4, 35.85), 1.25 m before the face of that pier and 0.05 m to the side of the light along the wall. Before, the Statue was a dark body before a dark wall, and only its head differed from the wall. Now the wall behind it is lit and the Statue is a dark shape against it.
- The README says "One night light a room". The Lobby had none; this is its one.
- The fire panel of J10 (the map's wall point 26.15, 39.0) is 3.10 m from the light along the same wall, on the other side of the door D21. Your mail 331 says no light at a button for finding it in the dark: this light is not placed for the buttons. What the buttons' rows read before and after is in "the other rows" below.
- New corners in the built file: only in `lobby_plaster`, 68 of them, all within x 26.150 to 26.430, 2.090 to 2.790 m up, z 35.740 to 36.060 (the fitting). Every corner of `build`'s `lobby_plaster` (3939 different ones by place and pattern coordinate) is in the tip with the same pattern coordinate; `lobby_wood`, `lobby_floor` and `lobby_case` hold their places and pattern coordinates byte for byte (`python3 out/work/r46/tex.py`). Their places on the light sheet moved, as the README says a lamp's lens does.

## 449-2, the rows: the view from inside H21 (the checker's own check, run by me)

The bar of the row, read in the checker's tool (`tools/madeout.mjs`, `madeOut`): 12 squares of 4 by 4 pixels or more that differ by more than 12 of 255, by 16 or more in the mean. Before: the tip 7e76ee0 with the Lobby's five files of `build` 52b4663 put into the tree. After: the tip as it is. Both with the records folded in my clone only.

| Row | Setting | Before: the tip with the Lobby's files of `build` 52b4663 put in  | After: the tip 7e76ee0 | Share of the view over 16 of 255, before; after |
|---|---|---|---|---|
| H21-3m | Quest | PASS: 31 squares by 27.8 (it 31.8, behind it 13.9) | PASS: 361 squares by 36.5 (it 8, behind it 40.5) | 0.0705; 0.0817 |
| H21-3m | desktop | PASS: 30 squares by 25.6 (it 29.4, behind it 14.2) | PASS: 431 squares by 33.9 (it 7.2, behind it 38.3) | 0.0717; 0.0791 |
| H21-listener-3m | Quest | PASS: 218 squares by 34.5 (it 41.3, behind it 6.8) | PASS: 107 squares by 48.8 (it 60.2, behind it 13) | 0.078; 0.099 |
| H21-listener-3m | desktop | PASS: 161 squares by 38.8 (it 45.4, behind it 6.7) | PASS: 96 squares by 49 (it 60.1, behind it 12.2) | 0.0784; 0.0998 |
| H21-lamplighter-3m | Quest | PASS: 187 squares by 32.8 (it 41.7, behind it 8.9) | PASS: 184 squares by 31.9 (it 37.8, behind it 33) | 0.0796; 0.0936 |
| H21-lamplighter-3m | desktop | PASS: 132 squares by 41.6 (it 51.1, behind it 9.5) | PASS: 149 squares by 35.5 (it 43.6, behind it 32.2) | 0.0811; 0.0972 |
| **H21-6m** | Quest | FAIL: 7 squares by 27.5 (it 39, behind it 11.5) | PASS: 186 squares by 46.2 (it 9.9, behind it 54.1) | 0.07; 0.0885 |
| **H21-6m** | desktop | FAIL: 6 squares by 27 (it 37.9, behind it 10.9) | PASS: 230 squares by 43.1 (it 9, behind it 50.8) | 0.0713; 0.0858 |
| H21-listener-6m | Quest | PASS: 20 squares by 39.5 (it 50, behind it 10.4) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.0709; - |
| H21-listener-6m | desktop | PASS: 17 squares by 41 (it 51.9, behind it 11) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.0719; - |
| H21-lamplighter-6m | Quest | PASS: 28 squares by 36 (it 46.9, behind it 10.9) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.1148; - |
| H21-lamplighter-6m | desktop | PASS: 24 squares by 41.5 (it 52.3, behind it 10.9) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.1122; - |

- **H21-6m, Quest: FAIL: 7 squares by 27.5 (it 39, behind it 11.5) then, PASS: 186 squares by 46.2 (it 9.9, behind it 54.1) now.** It passes and is not on the bar.
- **H21-6m, desktop: FAIL: 6 squares by 27 (it 37.9, behind it 10.9) then, PASS: 230 squares by 43.1 (it 9, behind it 50.8) now.** It passes and is not on the bar.
- Rows that passed before and do not pass now: none.
- Rows that were rows before and are no rows now: H21-listener-6m on Quest, H21-listener-6m on desktop, H21-lamplighter-6m on Quest, H21-lamplighter-6m on desktop. The checker stands the Lamplighter and the Listener at 6 m only where the Statue fails there (STATED by `tools/play-hidestood.mjs`), so with H21-6m cured it measures those two no more. I measured them my own way, below.
- Rows that pass now with a number on the bar (within 0.1 of 16, or just 12 squares): none.
- H21-3m: Quest PASS: 31 squares by 27.8 (it 31.8, behind it 13.9) then, PASS: 361 squares by 36.5 (it 8, behind it 40.5) now; desktop PASS: 30 squares by 25.6 (it 29.4, behind it 14.2) then, PASS: 431 squares by 33.9 (it 7.2, behind it 38.3) now.
- H21-lamplighter-3m: Quest PASS: 187 squares by 32.8 (it 41.7, behind it 8.9) then, PASS: 184 squares by 31.9 (it 37.8, behind it 33) now; desktop PASS: 132 squares by 41.6 (it 51.1, behind it 9.5) then, PASS: 149 squares by 35.5 (it 43.6, behind it 32.2) now.
- H21-listener-3m: Quest PASS: 218 squares by 34.5 (it 41.3, behind it 6.8) then, PASS: 107 squares by 48.8 (it 60.2, behind it 13) now; desktop PASS: 161 squares by 38.8 (it 45.4, behind it 6.7) then, PASS: 96 squares by 49 (it 60.1, behind it 12.2) now.

The three stand-ins 6 m and 3 m from H21 on the tip, by my own count (`tools/madeout.mjs --hides H21 --who statue,lamp,listener --at 6,3 --hold`, the checker's tool with the night held; not the checker's row):

| Stand-in, metres | Setting | Squares over 12 | by, in the mean | Made out, by the tool |
|---|---|---|---|---|
| lamp, 6 m | Quest | 1423 | 32.1 | yes |
| listener, 6 m | Quest | 27 | 28.8 | yes |
| statue, 6 m | Quest | 189 | 45.6 | yes |
| lamp, 3 m | Quest | 310 | 35 | yes |
| listener, 3 m | Quest | 100 | 50.4 | yes |
| statue, 3 m | Quest | 361 | 36.1 | yes |
| lamp, 6 m | desktop | 1291 | 30.9 | yes |
| listener, 6 m | desktop | 25 | 27.4 | yes |
| statue, 6 m | desktop | 228 | 43.3 | yes |
| lamp, 3 m | desktop | 287 | 34.7 | yes |
| listener, 3 m | desktop | 96 | 48 | yes |
| statue, 3 m | desktop | 426 | 33.9 | yes |

- Not made out by that count: none.

## 449-2, dark first: how much lighter the room is

My own stills (`npm run still -- --take spot`), with the records folded in my clone only: before = the tip 7e76ee0 with the Lobby's five files of `build` 52b4663 put into the tree, after = the tip as it is. `python3 out/work/r46/pic.py` reads them (brightness by Rec. 709).

| View (1600 by 900, 75 degrees) | Setting | Flashlight | Mean of 255: before; after | Share over 16 of 255: before; after | Darkest pixel: before; after | Brightest pixel: before; after | Pixels of 250 or more: before; after |
|---|---|---|---|---|---|---|---|
| the room's measure point (eye 39.5, 1.62, 30.5, aim 28.6, 1.8, 35.6) | Quest | off | 12.16; 12.30 | 0.0100; 0.0145 | 5.0; 5.0 | 87.7; 238.4 | 0; 0 |
| the room's measure point (eye 39.5, 1.62, 30.5, aim 28.6, 1.8, 35.6) | Quest | on | 14.44; 14.55 | 0.1157; 0.1181 | 5.0; 5.0 | 95.0; 238.4 | 0; 0 |
| the room's measure point (eye 39.5, 1.62, 30.5, aim 28.6, 1.8, 35.6) | desktop | off | 10.20; 10.37 | 0.0799; 0.0851 | 2.1; 2.1 | 85.5; 254.6 | 0; 77 |
| the room's measure point (eye 39.5, 1.62, 30.5, aim 28.6, 1.8, 35.6) | desktop | on | 17.02; 17.10 | 0.2551; 0.2555 | 2.1; 2.1 | 166.6; 254.6 | 0; 77 |
| in the bay, 4.6 m from the new light (eye 30.6, 1.62, 37.6, aim 26.2, 2.0, 36.0) | Quest | off | 12.54; 15.46 | 0.0207; 0.1421 | 5.0; 5.0 | 245.6; 253.1 | 0; 664 |
| in the bay, 4.6 m from the new light (eye 30.6, 1.62, 37.6, aim 26.2, 2.0, 36.0) | Quest | on | 20.97; 23.16 | 0.1683; 0.2543 | 5.0; 5.0 | 245.6; 253.1 | 0; 691 |
| in the bay, 4.6 m from the new light (eye 30.6, 1.62, 37.6, aim 26.2, 2.0, 36.0) | desktop | off | 10.52; 13.29 | 0.1102; 0.2138 | 2.1; 2.1 | 253.9; 254.6 | 31; 800 |
| in the bay, 4.6 m from the new light (eye 30.6, 1.62, 37.6, aim 26.2, 2.0, 36.0) | desktop | on | 21.48; 23.35 | 0.2591; 0.3192 | 2.1; 2.1 | 253.9; 254.6 | 31; 854 |
| from the middle of the Lobby into the bay (eye 30.0, 1.62, 31.2, aim 28.0, 1.7, 37.5) | Quest | off | 12.69; 13.93 | 0.0849; 0.1422 | 5.0; 5.0 | 166.6; 252.1 | 0; 312 |
| from the middle of the Lobby into the bay (eye 30.0, 1.62, 31.2, aim 28.0, 1.7, 37.5) | Quest | on | 18.08; 19.25 | 0.2080; 0.2365 | 5.0; 5.0 | 181.0; 252.1 | 0; 313 |
| from the middle of the Lobby into the bay (eye 30.0, 1.62, 31.2, aim 28.0, 1.7, 37.5) | desktop | off | 10.79; 12.06 | 0.1407; 0.1893 | 2.1; 2.1 | 171.0; 254.4 | 0; 392 |
| from the middle of the Lobby into the bay (eye 30.0, 1.62, 31.2, aim 28.0, 1.7, 37.5) | desktop | on | 19.15; 20.23 | 0.2733; 0.2810 | 2.1; 2.1 | 178.5; 254.4 | 0; 393 |

- The measure point, Quest, flashlight off: mean 12.16 then, 12.30 now (+0.14 of 255); share over 16: 0.0100 then, 0.0145 now. Flashlight on: 14.44 then, 14.55 now.
- The measure point, desktop, flashlight off: mean 10.20 then, 10.37 now (+0.17 of 255); share over 16: 0.0799 then, 0.0851 now. Flashlight on: 17.02 then, 17.10 now.
- Where the measure point's picture changes, Quest, flashlight off: 7,622 of 1,440,000 pixels read more than 3 of 255 lighter and 96 more than 3 darker, within columns 690 to 1099 and rows 357 to 566 of 1600 by 900; largest rise 225.7, largest fall 6.6. Pixels of 250 or more: 0 then, 0 now; of 200 or more: 0 then, 108 now; the brightest pixel 87.7 then, 238.4 now.
- Where the measure point's picture changes, desktop, flashlight off: 9,577 of 1,440,000 pixels read more than 3 of 255 lighter and 51 more than 3 darker, within columns 690 to 1099 and rows 359 to 566 of 1600 by 900; largest rise 246.9, largest fall 5.9. Pixels of 250 or more: 0 then, 77 now; of 200 or more: 0 then, 157 now; the brightest pixel 85.5 then, 254.6 now.
- The measure point stands in the north-east corner of the Lobby and looks across the room into the bay, so the new light is in its picture, 14.3 m away on the map: its lens is a small bright mark there and the lit pier a pale wedge under it (picture 3).
- The darkest pixel of any of the twelve stills after is 2.1 of 255: none is fully black.
- Whether the room is "plainly lighter" is yours and Brandon's to say; I give the numbers and the pictures.

## 449-2, the other rows of the room

| Row (the hand-play checker's check, run by me, kept out of the record) | Setting | Before | After: the tip 7e76ee0 with the records folded in my clone only |
|---|---|---|---|
| buttons, J10-reset-dark-1m | Quest | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 52 pixels over 12 of 255, differing by 22.6 in the mean of its own 64; the other half (the bright half): 72 pixels over 12 of 255, differing by 84.2 in the mean | PASS: 52 pixels over 12 of 255, differing by 22.5 in the mean of its own 65; the other half (the bright half): 72 pixels over 12 of 255, differing by 84.1 in the mean |
| buttons, J10-reset-lit-1m | Quest | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 56 pixels over 12 of 255, differing by 26 in the mean of its own 64; the other half (the bright half): 72 pixels over 12 of 255, differing by 41.7 in the mean | PASS: 56 pixels over 12 of 255, differing by 26.1 in the mean of its own 65; the other half (the bright half): 72 pixels over 12 of 255, differing by 41.6 in the mean |
| buttons, J10-silence-dark-1m | Quest | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 52 pixels over 12 of 255, differing by 22.6 in the mean of its own 64; the other half (the bright half): 72 pixels over 12 of 255, differing by 84.2 in the mean | PASS: 52 pixels over 12 of 255, differing by 22.5 in the mean of its own 65; the other half (the bright half): 72 pixels over 12 of 255, differing by 84.1 in the mean |
| buttons, J10-silence-lit-1m | Quest | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 56 pixels over 12 of 255, differing by 27.4 in the mean of its own 64; the other half (the bright half): 72 pixels over 12 of 255, differing by 40.6 in the mean | PASS: 56 pixels over 12 of 255, differing by 27.6 in the mean of its own 65; the other half (the bright half): 72 pixels over 12 of 255, differing by 40.4 in the mean |
| buttons, J10-reset-dark-1m | desktop | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 52 pixels over 12 of 255, differing by 21.6 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 81.8 in the mean | PASS: 52 pixels over 12 of 255, differing by 21.4 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 81.7 in the mean |
| buttons, J10-reset-lit-1m | desktop | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 51 pixels over 12 of 255, differing by 24.9 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 37.3 in the mean | PASS: 51 pixels over 12 of 255, differing by 25 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 37.2 in the mean |
| buttons, J10-silence-dark-1m | desktop | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 52 pixels over 12 of 255, differing by 21.5 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 81.7 in the mean | PASS: 52 pixels over 12 of 255, differing by 21.3 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 81.5 in the mean |
| buttons, J10-silence-lit-1m | desktop | on the tip with the Lobby's files of `build` 52b4663 put in, run by me: PASS: 54 pixels over 12 of 255, differing by 25.6 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 36.3 in the mean | PASS: 54 pixels over 12 of 255, differing by 25.7 in the mean of its own 70; the other half (the bright half): 64 pixels over 12 of 255, differing by 36.1 in the mean |
| hides, H21 | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on 14ab8ff | PASS |
| hides, H21 | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on 14ab8ff | PASS |
| faults, J10 | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on a0154ac | PASS |
| faults, J10 | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on 2fe0816 | PASS |
| switches, S13 | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on fc994ca | PASS |
| switches, S13 | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on c5498f2 | PASS |
| prompts, light-off-S13 | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on b35e903 | PASS |
| prompts, light-off-S13 | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on b35e903 | PASS |
| hidden, H21-light-off | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on 25e0a0a | PASS |
| hidden, H21-light-off | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on ba9cc62 | PASS |

- Rows that passed before and do not pass now: none.
- Rows that do not pass now: none.
- Rows that pass now with a number within 0.1 of the bar (ON THE BAR, no pass by your rule): none.
- The two buttons of the fire panel, the worse half of the blink, pixels over 12 of its own and the mean, before then after: J10-reset-dark-1m on desktop 52 of 70 by 21.6 then, 52 of 70 by 21.4 now; J10-reset-dark-1m on Quest 52 of 64 by 22.6 then, 52 of 65 by 22.5 now; J10-reset-lit-1m on desktop 51 of 70 by 24.9 then, 51 of 70 by 25.0 now; J10-reset-lit-1m on Quest 56 of 64 by 26.0 then, 56 of 65 by 26.1 now; J10-silence-dark-1m on desktop 52 of 70 by 21.5 then, 52 of 70 by 21.3 now; J10-silence-dark-1m on Quest 52 of 64 by 22.6 then, 52 of 65 by 22.5 now; J10-silence-lit-1m on desktop 54 of 70 by 25.6 then, 54 of 70 by 25.7 now; J10-silence-lit-1m on Quest 56 of 64 by 27.4 then, 56 of 65 by 27.6 now.
- Before values of the kinds `hides`, `faults`, `switches`, `prompts` and `hidden` are those of `build`'s record, STATED by it on the commits it names; I ran those kinds on the tip only.

The stand check of the room (`tools/standcheck.mjs --unit room:lobby --tier quest`, the three stand-ins at one place, flashlight off; before and after as in the stills):

| Stand-in (Quest setting, flashlight off; eye 39.5, 1.62, 30.5) | Stands at; metres from the eye | Figure, of 255: before; after | Behind it: before; after | Mean difference: before; after | Share differing by 2 or more: before; after | by 6 or more: before; after |
|---|---|---|---|---|---|---|
| statue | (34.5, 32.5); 5.39 | 5.56; 5.81 | 12.22; 22.8 | 6.67; 16.99 | 0.953; 0.963 | 0.689; 0.752 |
| lamplighter | (34.5, 32.5); 5.39 | 5.8; 6.51 | 9.08; 19.04 | 3.28; 12.53 | 0.811; 0.866 | 0.18; 0.319 |
| listener | (34.5, 32.5); 5.39 | 5.79; 5.99 | 8.03; 9.46 | 2.24; 3.47 | 0.682; 0.742 | 0.014; 0.097 |

- The numbers differ as the table says: what is behind each stand-in reads lighter now. The line from the eye through the place of the stand check (34.5, 32.5) meets the face of the bay's west wall at z 35.84 on the map; the new light hangs at z 35.9. So the lit pier lies behind the stand-ins in that view. I did not choose the place for it: it is the place of the Lobby's stand check as before.

The views from inside, my own pictures (`out/work/hideview3.mjs`, live play, flashlight off, 960 by 540; `left` is as the game leaves the view, `round` half a turn from it):

| Hide, view | Setting | Mean of 255: before; after | Share over 16 of 255: before; after | Pixels that differ by more than 2 of 255 between the two, of 518,400 | by more than 12 |
|---|---|---|---|---|---|
| H21, `left` (facing west on the map) | Quest | 11.32; 12.07 | 0.0666; 0.0898 | 31,646 | 8,147 |
| H21, `round` (facing east on the map) | Quest | 6.70; 6.70 | 0.0007; 0.0007 | 0 | 0 |
| H21, `left` (facing west on the map) | desktop | 9.37; 10.18 | 0.0688; 0.0964 | 194,156 | 9,129 |
| H21, `round` (facing east on the map) | desktop | 5.57; 5.56 | 0.0007; 0.0007 | 215,844 | 0 |

- The view `round` holds nothing of the new light. On Quest 0 pixels of it differ by more than 2 between before and after; on the desktop setting 215,844 pixels differ by more than 2 and 0 by more than 12: I take that to be the grain of the desktop setting and did not prove it. So of the pixels that differ by more than 2 in `left` on the desktop setting only a part is the light's; the count by more than 12 is the plainer one.
- **Hide whose view changes: H21** (the cloakroom rail: its view west holds the lit pier, the light and the door D21). REQUEST: hand-play checker: measure H21 again when the bundle and the fold are on `build`, and with it the rows at the light: the switch S13, the prompt at it, the two buttons of J10.

## Lines, triangles, draw calls, bytes, build time

- Lines (`out/work/lines.py lobby`, my own check that nothing I shaped stands outside the map's outlines): before "SUM of lines that pass, lobby: 1809; of them more than 3 cm inside an outline: 1357"; after "SUM of lines that pass, lobby: 1809; of them more than 3 cm inside an outline: 1357". The two outputs are the same line for line.
- Triangles of `lobby.glb` (`out/work/tris.py`): before 523196 bytes {'lobby_case': 2, 'lobby_floor': 140, 'lobby_plaster': 4332, 'lobby_wood': 1560} sum 6034; after 526464 bytes {'lobby_case': 2, 'lobby_floor': 140, 'lobby_plaster': 4370, 'lobby_wood': 1560} sum 6072.
- Draw calls of the frame the game counts, Quest, from the measure point (`out/work/things-count.mjs`): before 59 in the picture and 22 in the shadow map, 239,228 triangles; after 59 and 22, 239,304 triangles. The Lobby's own things in that frame: before 1  joined / lobby shadow: 2 parts; 1  rooms / lobby / lobby_floor; 1  rooms / lobby / lobby_plaster; 1  rooms / lobby / lobby_wood; after 1  joined / lobby shadow: 2 parts; 1  rooms / lobby / lobby_floor; 1  rooms / lobby / lobby_plaster; 1  rooms / lobby / lobby_wood. From inside the bay, 4.6 m from the light: before 53 and 18; after 53 and 18.
- The room draws as before: no part more, no call more.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `lobby`, Quest, the tip 7e76ee0 with the Lobby's files of `build` 52b4663 put in (before) | 81 | 22 | 239,228 | 140 | 360,345 | 47 | 130 | 59 | 236.6 | 15.5 | under |
| `lobby`, Quest, **the tip 7e76ee0** (after) | 81 | 22 | 239,304 | 140 | 360,459 | 47 | 130 | 59 | 236.6 | 15.5 | under |
| `lobby`, desktop, the tip 7e76ee0 with the Lobby's files of `build` 52b4663 put in (before) | 97 | 22 | 511,246 | (one eye) | (one eye) | 51 | 135 | 76 | 428.1 | 43.6 | under |
| `lobby`, desktop, **the tip 7e76ee0** (after) | 97 | 22 | 511,322 | (one eye) | (one eye) | 51 | 135 | 76 | 428.1 | 43.6 | under |

- What differs in the Lobby's row: Quest: frameTriangles 360345 then, 360459 now, shadowTriangles 118111 then, 118149 now, triangles 239228 then, 239304 now, trianglesWhole 310625 then, 310701 now; desktop: shadowTriangles 118111 then, 118149 now, triangles 511246 then, 511322 now, trianglesWhole 995622 then, 995698 now.

| File | Bytes on `build` 52b4663 | Bytes on the tip | sha256 on the tip (first 16) |
|---|---|---|---|
| `public/rooms/lobby.glb` | 523,196 | 526,464 | b11e9920cfa6d9fe… |
| `public/rooms/lobby_light.exr` | 934,076 | 934,586 | db0111c9c9e2501c… |
| `public/rooms/lobby_air.exr` | 43,807 | 43,770 | 32d91b5eb65ec061… |
| `data/rooms/lobby.json` | 2,340 | 2,470 | 3787df5e2900a7eb… |
| `pipeline/blender/rooms/lobby.py` | 32,600 | 33,407 | bbf635921620f323… |

- The three built files are 3,741 bytes larger together. Built twice on 09aa003 with `blender --background --factory-startup --python pipeline/blender/room.py -- --room lobby --bake 512 --bake-samples 64`: 67 s and 67 s (ended 6:32:50 PM and 6:33:57 PM), the two builds the same byte for byte. `--room lobby --props 1` after it: "PROPS HOLD (32 files)". The builds were made on 09aa003 (`build` c7a1fcf), with `room.py` blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf; `build` 52b4663, merged after, changes no room file and not `room.py`, and the tip holds the built files as built.
- Blender 4.5.3 LTS; no file over 50 MB in the tree.

## Record that changes (for the fold)

**`data/rooms/lobby.json`**, and no other room record (the dock's is the one of `rooms-b-45`):

- `air.bytes`: 43807 then, 43770 now
- `air.room_sha256`: b7d8315d32de00af… then, b11e9920cfa6d9fe… now
- `air.sha256`: 3753d1414f29d148… then, 32d91b5eb65ec061… now
- `bytes`: 523196 then, 526464 now
- `lamps`: not there then, [{"at": [26.31, 2.6, 35.9], "fitting": true, "kind": "night", "outside": false}] now
- `light.bytes`: 934076 then, 934586 now
- `light.room_sha256`: b7d8315d32de00af… then, b11e9920cfa6d9fe… now
- `light.sha256`: 8f8a190b1b0e7a18… then, db0111c9c9e2501c… now
- `sha256`: b7d8315d32de00af… then, b11e9920cfa6d9fe… now

- REQUEST: Play settings builder: fold the record of the Lobby into `data/rooms.json`. Until then `build` draws the Lobby with the old record; `node pipeline/rooms.mjs --check` says so on my clean tip (the checks table).

## The checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 7e76ee0 with the records folded in my clone only | 8:11 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 8:13 PM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 8:16 PM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 8:27 PM | "PASS" (both settings) |
| `npm run feed` | the same | 8:41 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | **the clean tip 7e76ee0, the one sent** (nothing folded) | 8:42 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 8:44 PM | "SMOKE PASS" |
| `npm run gate` | the same | 8:44 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 3292 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` 52b4663 by itself, checked out in my clone and back again | 8:45 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 7e76ee0 (nothing folded) | 8:44:58 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mail 230: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 8:44:58 PM; 8:44:58 PM | "OWN THINGS PASS"; "OWN THINGS PASS" |
| `npm run play -- --only hidesee --who H21 --tier quest` (the hand-play checker's; kept out of the record with `--to`) | 7e76ee0 with the records folded in my clone only | 7:21 PM | "PLAY PASS: 5 pass, 0 fail" |
| `npm run play -- --only hidesee --who H21 --tier desktop` (the hand-play checker's; kept out of the record with `--to`) | 7e76ee0 with the records folded in my clone only | 7:25 PM | "PLAY PASS: 5 pass, 0 fail" |
| `npm run play -- --only buttons --who J10 --tier quest` (the same way) | the same | 7:40 PM | "PLAY PASS: 4 pass, 0 fail" |
| `npm run play -- --only buttons --who J10 --tier desktop` (the same way) | the same | 8:00 PM | "PLAY PASS: 4 pass, 0 fail" |
| `npm run play -- --only hides --who H21 --tier quest` (the same way) | the same | 7:42 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only hides --who H21 --tier desktop` (the same way) | the same | 8:03 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only faults --who J10 --tier quest` (the same way) | the same | 7:44 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only faults --who J10 --tier desktop` (the same way) | the same | 8:05 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only switches --who S13 --tier quest` (the same way) | the same | 7:46 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only switches --who S13 --tier desktop` (the same way) | the same | 8:07 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only prompts --who light-off-S13 --tier quest` (the same way) | the same | 7:47 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only prompts --who light-off-S13 --tier desktop` (the same way) | the same | 8:08 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only hidden --who H21-light-off --tier quest` (the same way) | the same | 7:49 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only hidden --who H21-light-off --tier desktop` (the same way) | the same | 8:10 PM | "PLAY PASS: 2 pass, 0 fail" |

- The five Film hashes of the tip are the five of its build 52b4663: 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e.
- The loading step (`--start`): Quest: programs 365 at ready and 365 at dawn, geometries 189 and 189, textures 66 and 66; desktop: programs 210 at ready and 210 at dawn, geometries 199 and 199, textures 83 and 83.

## The measure rows of the seven points

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dock`, Quest, `rooms-b-45` (256aed3) | 36 | 10 | 55,042 | 62 | 84,772 | 37 | 117 | 53 | 220.5 | 15.5 | under |
| `dock`, Quest, the tip 7e76ee0 | 34 | 9 | 51,042 | 59 | 78,772 | 37 | 117 | 53 | 220.5 | 15.5 | under |
| `dock`, desktop, `rooms-b-45` (256aed3) | 52 | 10 | 55,058 | (one eye) | (one eye) | 41 | 118 | 70 | 412.0 | 43.6 | under |
| `dock`, desktop, the tip 7e76ee0 | 50 | 9 | 51,058 | (one eye) | (one eye) | 41 | 118 | 70 | 412.0 | 43.6 | under |
| `armour`, Quest, `rooms-b-45` (256aed3) | 84 | 20 | 204,242 | 148 | 310,290 | 48 | 131 | 58 | 236.7 | 15.5 | under |
| `armour`, Quest, the tip 7e76ee0 | 84 | 20 | 204,318 | 148 | 310,404 | 48 | 131 | 58 | 236.7 | 15.5 | under |
| `armour`, desktop, `rooms-b-45` (256aed3) | 100 | 20 | 340,258 | (one eye) | (one eye) | 52 | 134 | 75 | 428.2 | 43.6 | under |
| `armour`, desktop, the tip 7e76ee0 | 100 | 20 | 340,334 | (one eye) | (one eye) | 52 | 134 | 75 | 428.2 | 43.6 | under |
| `antiq`, Quest, `rooms-b-45` (256aed3) | 49 | 14 | 81,914 | 84 | 125,140 | 39 | 123 | 54 | 220.7 | 15.5 | under |
| `antiq`, Quest, the tip 7e76ee0 | 49 | 14 | 81,914 | 84 | 125,140 | 39 | 123 | 54 | 220.7 | 15.5 | under |
| `antiq`, desktop, `rooms-b-45` (256aed3) | 65 | 14 | 81,930 | (one eye) | (one eye) | 43 | 124 | 71 | 412.1 | 43.6 | under |
| `antiq`, desktop, the tip 7e76ee0 | 65 | 14 | 81,930 | (one eye) | (one eye) | 43 | 124 | 71 | 412.1 | 43.6 | under |
| `rest`, Quest, `rooms-b-45` (256aed3) | 56 | 9 | 101,018 | 103 | 176,860 | 40 | 121 | 54 | 220.6 | 15.5 | under |
| `rest`, Quest, the tip 7e76ee0 | 56 | 9 | 101,094 | 103 | 176,974 | 40 | 121 | 54 | 220.6 | 15.5 | under |
| `rest`, desktop, `rooms-b-45` (256aed3) | 72 | 9 | 237,034 | (one eye) | (one eye) | 44 | 124 | 71 | 412.1 | 43.6 | under |
| `rest`, desktop, the tip 7e76ee0 | 72 | 9 | 237,110 | (one eye) | (one eye) | 44 | 124 | 71 | 412.1 | 43.6 | under |
| `office`, Quest, `rooms-b-45` (256aed3) | 48 | 9 | 88,686 | 87 | 132,246 | 35 | 118 | 53 | 220.6 | 15.5 | under |
| `office`, Quest, the tip 7e76ee0 | 48 | 9 | 88,762 | 87 | 132,360 | 35 | 118 | 53 | 220.6 | 15.5 | under |
| `office`, desktop, `rooms-b-45` (256aed3) | 64 | 9 | 88,702 | (one eye) | (one eye) | 39 | 119 | 70 | 412.0 | 43.6 | under |
| `office`, desktop, the tip 7e76ee0 | 64 | 9 | 88,778 | (one eye) | (one eye) | 39 | 119 | 70 | 412.0 | 43.6 | under |
| `lobby`, Quest, `rooms-b-45` (256aed3) | 81 | 22 | 239,228 | 140 | 360,345 | 47 | 130 | 59 | 236.6 | 15.5 | under |
| `lobby`, Quest, the tip 7e76ee0 | 81 | 22 | 239,304 | 140 | 360,459 | 47 | 130 | 59 | 236.6 | 15.5 | under |
| `lobby`, desktop, `rooms-b-45` (256aed3) | 97 | 22 | 511,246 | (one eye) | (one eye) | 51 | 135 | 76 | 428.1 | 43.6 | under |
| `lobby`, desktop, the tip 7e76ee0 | 97 | 22 | 511,322 | (one eye) | (one eye) | 51 | 135 | 76 | 428.1 | 43.6 | under |
| `start`, Quest, `rooms-b-45` (256aed3) | 61 | 17 | 268,872 | 105 | 408,187 | 40 | 122 | 56 | 236.6 | 15.5 | under |
| `start`, Quest, the tip 7e76ee0 | 61 | 17 | 268,948 | 105 | 408,301 | 40 | 122 | 56 | 236.6 | 15.5 | under |
| `start`, desktop, `rooms-b-45` (256aed3) | 77 | 17 | 744,890 | (one eye) | (one eye) | 44 | 130 | 73 | 428.0 | 43.6 | under |
| `start`, desktop, the tip 7e76ee0 | 77 | 17 | 744,966 | (one eye) | (one eye) | 44 | 130 | 73 | 428.0 | 43.6 | under |

- Heaviest frame of two eyes on Quest among the seven: 148 calls at `armour` (the working budget is 200). Every row says "under".
- Against the rows of `rooms-b-45`: `dock`, Quest: calls 36 then, 34 now; frameCalls 62 then, 59 now; frameTriangles 84772 then, 78772 now; shadowCalls 10 then, 9 now; shadowTriangles 25312 then, 23312 now; triangles 55042 then, 51042 now; trianglesWhole 310625 then, 310701 now; `dock`, desktop: calls 52 then, 50 now; shadowCalls 10 then, 9 now; shadowTriangles 25312 then, 23312 now; triangles 55058 then, 51058 now; trianglesWhole 995622 then, 995698 now; `armour`, Quest: frameTriangles 310290 then, 310404 now; shadowTriangles 98194 then, 98232 now; triangles 204242 then, 204318 now; trianglesWhole 310625 then, 310701 now; `armour`, desktop: shadowTriangles 98194 then, 98232 now; triangles 340258 then, 340334 now; trianglesWhole 995622 then, 995698 now; `antiq`, Quest: trianglesWhole 310625 then, 310701 now; `antiq`, desktop: trianglesWhole 995622 then, 995698 now; `rest`, Quest: frameTriangles 176860 then, 176974 now; shadowTriangles 25176 then, 25214 now; triangles 101018 then, 101094 now; trianglesWhole 310625 then, 310701 now; `rest`, desktop: shadowTriangles 25176 then, 25214 now; triangles 237034 then, 237110 now; trianglesWhole 995622 then, 995698 now; `office`, Quest: frameTriangles 132246 then, 132360 now; shadowTriangles 45126 then, 45164 now; triangles 88686 then, 88762 now; trianglesWhole 310625 then, 310701 now; `office`, desktop: shadowTriangles 45126 then, 45164 now; triangles 88702 then, 88778 now; trianglesWhole 995622 then, 995698 now; `lobby`, Quest: frameTriangles 360345 then, 360459 now; shadowTriangles 118111 then, 118149 now; triangles 239228 then, 239304 now; trianglesWhole 310625 then, 310701 now; `lobby`, desktop: shadowTriangles 118111 then, 118149 now; triangles 511246 then, 511322 now; trianglesWhole 995622 then, 995698 now; `start`, Quest: frameTriangles 408187 then, 408301 now; shadowTriangles 129557 then, 129595 now; triangles 268872 then, 268948 now; trianglesWhole 310625 then, 310701 now; `start`, desktop: shadowTriangles 129557 then, 129595 now; triangles 744890 then, 744966 now; trianglesWhole 995622 then, 995698 now.
- The rows of `rooms-b-45` were taken on 256aed3, which held `build` 624d9f7; `build` has moved since with other builders' work (105 files differ between 256aed3 and the tip). What my change alone does to the Lobby's row is the table of before and after under "Lines, triangles, draw calls, bytes, build time".
- The Loading dock's row differs in its calls (the line above). No file of the dock, no loose shape and not `data/props.json` differs between 256aed3 and the tip, so it is not of this bundle; what differs under `src/` and `config/` between the two is the build's: `config/rules.json`, `src/core/probe.js`, `src/game/game.js`, `src/game/things.js`, `src/world/copies.js`, `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/numbers.js`. Which of them takes the calls I did not measure.

## The feed

Camera C1 looks into the Lobby from (25.5, 30.5), 5.0 m up, turned 45 degrees; the new light is 5.5 m from it on the map.

| Camera | The tip 7e76ee0: mean of 255; share over 16 of 255, in 100; picture | 256aed3 (the feed of `rooms-b-45`) |
|---|---|---|
| 1, Lobby | 74.7; 99.4; 900070c0a02ff716 | 73.8; 99.4; 8fd22a2e7d9e5eb6 |
| 2, Great Hall | 35.7; 89.6; 46c6da3740045267 | 35.7; 89.6; 46c6da3740045267 |
| 3, Armour hall | 80.4; 96.5; be56673f0b392c8f | 80.4; 96.5; 88c2345ff72a8d62 |
| 4, Sculpture court | 48.2; 95.2; 707a1cf1a53259f6 | 48.2; 95.2; 99ceb3b7c11db068 |
| 5, Antiquities | 44.3; 91.9; 13c908aacd371090 | 44.3; 91.9; 13c908aacd371090 |
| 6, Paintings | 55.8; 94.8; 4ecbd084860df6f0 | 55.8; 94.8; fa897d68b8690436 |
| 7, Service corridor | 45.4; 95.5; 3a4c558d13949e4f | 45.4; 95.5; 3a4c558d13949e4f |
| 8, Storage | 79.4; 99.9; 4ad7c6646fed4d90 | 79.4; 99.9; 4ad7c6646fed4d90 |
| 9, Loading dock | 72.8; 99.4; 2afadf8d3bf6d81b | 72.8; 99.4; 3e23814c3053110b |

- Camera 1 (Lobby): mean 73.8 and 99.4 in 100 over 16 with `rooms-b-45`; 74.7 and 99.4 now. Pictures that differ from the feed of `rooms-b-45`: camera 1, camera 3, camera 4, camera 6, camera 9.
- The feed of `rooms-b-45` was taken on 256aed3. I took no feed on the tip without my change, so for a camera whose picture differs I cannot say from the feed alone how much is mine and how much the build's; only camera 1 looks into the room this bundle touches.

## The tries (449-2)

Both were built in place in my clone on 09aa003 (my merge of `build` c7a1fcf), measured and taken out again; the one taken was then built twice more for the commit. Only the Quest setting was run for the tries' rows of the checker; the tip's rows on both settings are in the tables above.

| Try | `LAMPS` | Built | H21-6m (the checker's row, Quest) | H21-3m | H21-lamplighter-3m | H21-listener-3m | Measure point, flashlight off, Quest: mean of 255; share over 16; brightest pixel | the same, desktop; pixels of 250 or more |
|---|---|---|---|---|---|---|---|---|
| the Lobby as it was | (none) | not built: the files of `build` (0 s), glb b7d8315d32de00af… 523,196 bytes | FAIL, 7 squares by 27.5 (it 39, behind it 11.5) | PASS, 31 squares by 27.8 (it 31.8, behind it 13.9) | PASS, 187 squares by 32.8 (it 41.7, behind it 8.9) | PASS, 218 squares by 34.5 (it 41.3, behind it 6.8) | 12.16; 0.0100; 87.7 | 10.20; 0.0799; 85.5; 0 |
| B: a night light on the pier of the bay's west wall, behind the stand-in. **This is what is sent** | `[{'kind': 'night', 'at': (26.31, 2.6, 35.9)}]` | 6:22:47 PM (69 s), glb b11e9920cfa6d9fe… 526,464 bytes | PASS, 186 squares by 46.2 (it 9.9, behind it 54.1) | PASS, 361 squares by 36.5 (it 8, behind it 40.5) | PASS, 184 squares by 31.9 (it 37.8, behind it 33) | PASS, 107 squares by 48.8 (it 60.2, behind it 13) | 12.30; 0.0145; 238.4 | 10.37; 0.0851; 254.6; 77 |
| A: the night light over the office door D21, placed by the builder | `[{'kind': 'night', 'door': 'D21'}]` | 6:27:38 PM (70 s), glb 14b752ad999a1d78… 526,464 bytes | FAIL, 6 squares by 30 (it 41.5, behind it 11.6) | PASS, 53 squares by 21.9 (it 20.3, behind it 15.5) | PASS, 126 squares by 41.9 (it 52.2, behind it 10.3) | PASS, 117 squares by 44.7 (it 58.2, behind it 13.5) | 12.23; 0.0126; 237.1 | 10.32; 0.0846; 254.4; 90 |

- A is the plainest reading of the README ("over a door"; the door a creature comes in by from the office). Its pool lies before the door (the door's middle is at z 37.5 on the map, the stand-in's line at z 35.85): the wall behind the stand-in stays dark and the row fails as before. Not kept.
- B hangs the same light on the next piece of the same wall, right behind where the stand-in stands as seen from the rail, and the row passes. Taken. A third try was not needed.
- Before the tries, on the same tree and on the desktop setting too: H21-6m FAIL, 6 squares by 27 (it 37.9, behind it 10.9).
- In both tries the lens of the light is in the measure point's picture: the brightest pixel and the pixels of 250 or more in the table say how. It is the open item "lens" you carry; I did not tune for it.

## Pictures

Four, JPG at quality 88, 1600 wide, made by `python3 out/work/r46/sheets.py`. Each looked at three ways (480 wide, full size tile by tile, brightened four times). Only the label bars are drawn on. Flashlight off, software drawing. The numbers here are MEASURED in the pictures' source files by `python3 out/work/r46/pictures.py` (brightness by Rec. 709, of 255). Before = the tip with the Lobby's five files of `build` put into the tree; after = the tip.

1. **`rooms-b-46-1-night-light.jpg`**: my own stills in the bay, 4.6 m from the new light on the map (Quest setting): before, after, the light at full size, and the after brightened four times. What is wrong, said plainly:
   - **A white mark: the lens.** It is a flat white slanted four-sided patch with no shading: 664 pixels of 250 or more, 1305 of 200 or more and 1485 of 150 or more that were under that before (the 200s lie within 36 by 50 pixels), the brightest 253.1. It is the brightest thing in the view and the kind of mark Brandon sees first. On the desktop setting, the same view: 769 pixels of 250 or more, 1431 of 200 or more and 1499 of 150 or more that were under that before (the 200s lie within 38 by 70 pixels), the brightest 254.6. It is the shared builder's lens of the night light (the item "lens" you carry); I tuned nothing for it.
   - The shade is made in `plaster` (the Lobby has no `metal`) and does not read as a shade from here: one thin pale upright line above the lens is all of it that shows.
   - The light on the wall is a wedge with fairly straight, fairly hard sides, and the skirting at its foot is a pale bar (8,362 pixels of 60 or more that were under 60 before, the brightest 234.2). Brightened four times the wedge, the skirting and the floor before it are one flat white patch.
   - The picture changes by more than 3 of 255 in 195,721 of 1,440,000 pixels, all within columns 404 to 1599 and rows 281 to 899; no pixel reads more than 3.7 darker.
   - Through the open door D21 the Security office's own night light is in the picture, before and after: two lamps of the same make in one view, the new one the larger in it.
   - The rest as before: plain walls, a plain dark box for the fire panel with its bell, a plain dark slab for the ticket desk on the right. Rough, not finished.

2. **`rooms-b-46-2-H21-6m.jpg`**: the hand-play checker's own pictures of the row H21-6m (960 by 540, Quest setting), from `npm run play -- --only hidesee --who H21`: before and after as drawn, the after brightened four times, and the piece about the light out of the checker's second picture of the same row, the one without the Statue, 2.5 times as large. What is wrong, said plainly:
   - **A white mark, and it stands right behind the Statue.** From the rail the lens lies at the height of the stand-in's chest, so in the row's picture the Statue covers it. Without the Statue (tile 4) it is a flat pale square with the two side edges of the shade as thin prongs above it: 209 pixels of 150 or more and 0 of 200 or more that were under that before, the brightest 187.5 (Quest); on the desktop setting 246 of 150 or more, 0 of 200 or more, 0 of 250 or more, the brightest 190.5. So part of what the row counts is the Statue covering the lens; the rest is its body and legs against the lit wedge of wall. I did not measure how many of the row's squares are the lens alone.
   - After, the Statue is a dark shape against the lit wall from the knees to the shoulders; its head stands above the wedge, against the dark wall, and reads as it did before.
   - The wedge has straight sides and the skirting under it is a pale bar; brightened four times the wedge is flat white.
   - Not mine and the same before and after: the two panes of the front doors on the left are flat pale shapes (white when brightened); the small pale dot at the middle of the picture is the game's own mark at the middle of the view; the words "E: get out" are the game's; the green upright line in the doorway D21 and the small red mark on the fire panel are the game's; the small box with a pale top left of the wedge stands where the map has the light switch.
   - The switch (S13) and the door D21 now stand at the edge of the wedge: they read a little clearer than before. I did not place the light for them.

3. **`rooms-b-46-3-measure-point.jpg`**: my own stills from the room's measure point (Quest setting), before and after, as drawn and brightened four times. What is wrong, said plainly:
   - **A white mark:** the new light is in the middle distance of this view and at 480 wide it is the one bright point of the picture: 0 pixels of 250 or more, 108 of 200 or more and 128 of 150 or more that were under that before (the 200s lie within 11 by 15 pixels), the brightest 238.4. Under it the lit wedge and the pale bar of the skirting.
   - Away from that the two pictures read the same to my eye, as drawn and brightened; the numbers of the change are under "dark first".
   - Most of the view is the plain east wall on the right and the plain bench on the left: the measure point shows little of the Lobby's middle. That is the point as it was set; I did not move it.

4. **`rooms-b-46-4-white-mark.jpg`**: the same measure point on the desktop setting after; the light out of that still at full size on both settings; and my own still from the middle of the Lobby into the bay (Quest setting), as drawn and brightened four times. What is wrong, said plainly:
   - **The white mark on the desktop setting:** 77 pixels of 250 or more, 157 of 200 or more and 160 of 150 or more that were under that before (the 200s lie within 13 by 22 pixels), the brightest 254.6. The desktop picture is grainy all over (the setting's grain), before and after.
   - In the view from the middle of the Lobby: 312 pixels of 250 or more, 648 of 200 or more and 704 of 150 or more that were under that before (the 200s lie within 35 by 40 pixels), the brightest 252.1 (Quest). The lens is a flat white slanted bar; one thin pale line of the shade stands above it.
   - **My view is badly chosen:** the eye stands 1.4 m from the urn on its pedestal in the middle of the round settee (the map's `settee_post`), which fills the left half of the picture as a plain faceted drum. The two pale shapes behind its neck are there before and after; I take them to be the glass of the front doors seen past it and did not check that.
   - Through the office window on the right the Security office's own night light shows, before and after; with the new one that is two lit wedges in one view.
   - The floor before the pier is lit in a patch whose far edge is soft; the skirting is a pale bar; brightened four times the patch on the wall is flat white.

## Open

- **The lens is a white mark** in every view that holds the new light, on both settings (the numbers are under the pictures). From the measure point: the brightest pixel 87.7 then, 238.4 now on Quest; pixels of 250 or more on the desktop setting 0 then, 77 now. It is the shared builder's lens of the night light, the item "lens" that you carry and that is not chased now; I tuned no surface and no lamp for it. Your mail 449 says a lamp that shows as a flat white patch is recorded with a picture and not hidden: pictures 1, 2 and 4.
- **In the row's own picture the Statue stands right in front of the lens** (picture 2, tile 4). I did not measure what the row would read if the lens were not there.
- **The light is 0.61 m from the light switch S13 on the map** and the switch's wall is at the edge of the lit wedge; the fire panel of J10 is 3.10 m from it. Your mail 331: no light at a button for finding it in the dark until the hand-play checker has its numbers. The light is placed for the view from H21 and its place is forced by where the stand-in stands (the pier runs from z 35 to z 36.8 on the map; the stand-in stands at z 35.85). The rows of S13 and of the two buttons before and after are under "the other rows". If a light this near the switch is not wanted, say so.
- **The shade does not read as a shade**: made in `plaster` (the builder's rule for a room without `metal`), it shows as thin pale lines above the lens. The wedge of light on the wall has fairly hard straight sides and the skirting under it is a pale bar. Rough, not finished.
- **How much lighter the room is**: from the measure point the mean rises by 0.14 of 255 on Quest and by 0.17 on the desktop setting, flashlight off; the change lies in the part of the picture the tables name. Whether that is "plainly lighter" is not mine to say.
- **The Lamplighter and the Listener 6 m from H21** are no rows of the checker now (it stands them there only where the Statue fails). My own count with the checker's tool is in the table under the rows.
- **The comment in `lobby.py`** names no number but the place of the light and of the stand-in. The tries were measured on 09aa003; the tip's own numbers are the ones in the tables.
- Two night lights are now in one view where the office door D21 stands open or the office window is in the picture: the Security office's own (over D20, there before) and the Lobby's new one.
- Not chased, by your word: the pale panel, the keys, the lens, the clips. Carried open items, unchanged: H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel at the dock beacon's bracket; camera 5 darker; camera 9 blocky; the Armour keypad's streak; of `rooms-b-43`: the white pixels at the key "enter", the Security office's pale slab; of `rooms-b-44`: the door leaf of J7 in the dark, the 0.25 m at the case door; of `rooms-b-45`: the bench lamp's plain hood, pale bar of lens and hard-edged wedge (noted for the quality rounds by your mail 486); H2-6m (room builder C, 465-1); the two rows of H22 (they stand as FAIL until the checker has its new place); 462-1 (the Play settings builder's 485-1); the hoist button (477-1, next).
- Switch 14 (the Security office) stands at the bar by your mail 404; I did not touch that room.
- Draw calls, frame times and the look on a real Quest 3 or a gaming PC: UNKNOWN. All of this is software drawing.
- I judge no fault.

## Next

Piece 477-1 (the hoist button of J5 under the flashlight), the Loading dock, as `rooms-b-47`.
