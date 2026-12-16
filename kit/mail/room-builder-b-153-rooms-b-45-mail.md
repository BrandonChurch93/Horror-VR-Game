# rooms-b-45 (HIGH), Room builder B: the Loading dock, piece 449-1 (the Statue 6 m from the crate, H1); with it my answers to 449-3, to 462-1 and the list of the six rooms

Written 6:08 PM MT, Dec 15. Every number here is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- `rooms-b-45.bundle`: `git bundle create rooms-b-45.bundle origin/build..team/rooms-b`, verified with `git bundle verify`. Three commits (one of them my merge), each with the trailer once.
- **ec5beef** (3:33 PM): "Loading dock: a night light over the packing bench under a hood, so that the Statue's stand-in 6 m south of the crate (H1) is made out with the flashlight off (449-1)". Made on `build` 6a7d364.
- **cf1c47b** (3:38 PM): my merge of `build` 624d9f7 into it (your mail 469).
- **256aed3**, the tip (4:08 PM): "Loading dock: the hood round the bench light is made last, so no other piece's pattern moves". Found while I looked at my own after picture of the bench: the pallet stack showed another stretch of its wood pattern than before, though I had not meant to touch it (and with it every piece of the room's `wood` that my file shapes). Cause: my first commit made the hood second among the room's own pieces, and the room's file sets each patch's pattern off by the patch's number, so every piece made after the hood moved along its pattern. The hood is now made last. MEASURED in the built file: the pattern coordinates (TEXCOORD_0) of `dock_wood`, `dock_plaster` and `dock_floor` are byte for byte those of `build` 624d9f7; `dock_metal` holds the hood, so its bytes differ: "dock_metal corners (place and pattern coordinate, to 5 places) of build: 1602 different; found in the first commit: 1602; found in the tip: 1602; in the tip and not in build: 116". The checks I had begun on cf1c47b were stopped at 4:05 PM and begun again on the tip; every "after" number in this mail is of the tip.
- **Which build it holds: 624d9f7.** When I looked last (6:00 PM MT, a fetch that moves nothing in my clone) `build` on GitHub was c7a1fcf; none of my rooms' files differs between the two (your mail 391: I did not merge it and did not run the checks again).
- The tip against `build` 624d9f7: five files, all of the Loading dock and all mine: `data/rooms/dock.json`, `pipeline/blender/rooms/dock.py`, `public/rooms/dock.glb`, `public/rooms/dock_air.exr`, `public/rooms/dock_light.exr`.
- `pipeline/blender/room.py` is blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf on 6a7d364, on `build` 624d9f7 and on the tip. `look.bake.level` is 3.0 and `config/showcase.json` is the build's. No new part, no new material; the hood is in the room's `metal`, which the room has.

## 449-1, what was built

One thing: a fourth night light, over the packing bench on the south wall, under a hood (your ruling in mail 469).

- The light: the shared builder's own night light (`{'kind': 'night', 'at': (10.65, 2.4, 9.69)}`), its scoop on the south wall over the middle of the bench, the light itself 2.4 m up and 0.16 m before the wall's face. Its colour and strength are the kind's in `config/showcase.json` (`look.lamps.night`: floor 0.063; nothing set by the room). The record says `fitting: true`.
- The hood, shaped by `dock.py` (`bench_hood`), in the room's `metal`: a front and two sides of sheet metal on the wall round the scoop, open below and above; 0.6 m wide, its front 0.13 m before the light, its lower edge 0.45 m under the light (1.95 m up), its upper edge 0.09 m over it. It is made as the hung light's shade is: the inside is a skin of its own 8 mm inside the outer one with a patch of the light sheet of its own.
- What the hood is for: the front cuts the light off where the bench's top ends and the sides where the bench ends (the bench: x 9.6 to 11.7, z 9.2 to 9.85, 0.9 m high; the file stops the build if the light would pass the bench's top). So the light falls on the bench's top and on the wall behind the bench, and on no floor. The reason in the room: a work light over the packing bench.
- Why there: from inside the crate (H1, eye at 10.9, 1.1, looking south) the stand-in at 6 m stands at (10.9, 7.1), all but black, and what stood behind it was the dark south wall over the bench. Now the wall behind it is lit and the Statue is a dark shape against it.
- The dock now has four night lights: over D1, beside D6 (your ruling of Dec 13), the hung one, and this one (your ruling of mail 469). The README says "One night light a room; a second only by the lead's ruling"; the README is not mine and I did not change it.

## 449-1, the rows: the view from inside H1 and H2 (the checker's own check, run by me)

The bar of the row, read in the row itself: 12 squares of 4 by 4 pixels or more that differ by more than 12 of 255, by 16 or more in the mean. Before: on `build` e1fe076 (the dock's files there are the ones of `build` 624d9f7, byte for byte). After: on the tip 256aed3 with the records folded in my clone only.

| Row | Setting | Before: `build` e1fe076 | After: the tip 256aed3 | Share of the view over 16 of 255, before; after |
|---|---|---|---|---|
| H1-3m | Quest | PASS: 155 squares by 22.9 (it 7.1, behind it 23.9) | PASS: 250 squares by 29.8 (it 6.5, behind it 32.4) | 0.1204; 0.121 |
| H1-3m | desktop | PASS: 146 squares by 20.5 (it 7.4, behind it 22.7) | PASS: 240 squares by 27.3 (it 6.7, behind it 30.9) | 0.1064; 0.1069 |
| H1-listener-3m | Quest | PASS: 144 squares by 26.8 (it 38.9, behind it 28.2) | PASS: 141 squares by 27.1 (it 39.5, behind it 28.1) | 0.1243; 0.128 |
| H1-listener-3m | desktop | PASS: 112 squares by 28.3 (it 41.3, behind it 26.5) | PASS: 109 squares by 28.7 (it 42.2, behind it 26.7) | 0.11; 0.1138 |
| H1-lamplighter-3m | Quest | PASS: 105 squares by 42.6 (it 52.1, behind it 13.7) | PASS: 130 squares by 37.6 (it 42.9, behind it 31.4) | 0.1652; 0.166 |
| H1-lamplighter-3m | desktop | PASS: 102 squares by 45.1 (it 54.6, behind it 12.2) | PASS: 124 squares by 39 (it 44.7, behind it 28.1) | 0.1446; 0.1463 |
| **H1-6m** | Quest | FAIL: 4 squares by 22.7 (it 33.4, behind it 10.7) | PASS: 70 squares by 37.9 (it 13.3, behind it 48.5) | 0.1249; 0.1269 |
| **H1-6m** | desktop | FAIL: 3 squares by 23.2 (it 33.3, behind it 10.1) | PASS: 68 squares by 35.2 (it 13.1, behind it 46.2) | 0.1113; 0.1133 |
| H1-listener-6m | Quest | PASS: 26 squares by 29 (it 36.8, behind it 7.9) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.126; - |
| H1-listener-6m | desktop | PASS: 15 squares by 37.5 (it 46.8, behind it 9.3) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.1119; - |
| H1-lamplighter-6m | Quest | PASS: 30 squares by 31.8 (it 41.4, behind it 9.6) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.142; - |
| H1-lamplighter-6m | desktop | PASS: 26 squares by 36.1 (it 46.6, behind it 10.5) | no row (the checker stands these two at 6 m only where the Statue fails there) | 0.128; - |
| H2-3m | Quest | PASS: 29 squares by 19 (it 3.9, behind it 22.9) | PASS: 29 squares by 19 (it 3.9, behind it 22.9) | 0.0805; 0.0807 |
| H2-3m | desktop | PASS: 27 squares by 17.2 (it 4.4, behind it 21.6) | PASS: 27 squares by 17.3 (it 4.4, behind it 21.7) | 0.0584; 0.0587 |
| H2-listener-3m | Quest | PASS: 51 squares by 18.9 (it 24.2, behind it 15.1) | PASS: 51 squares by 19 (it 24.2, behind it 15.1) | 0.0839; 0.0841 |
| H2-listener-3m | desktop | PASS: 47 squares by 17.3 (it 22.6, behind it 15) | PASS: 47 squares by 17.4 (it 22.6, behind it 15) | 0.0618; 0.0621 |
| H2-lamplighter-3m | Quest | PASS: 80 squares by 19.6 (it 27.5, behind it 8.4) | PASS: 80 squares by 19.6 (it 27.5, behind it 8.3) | 0.3364; 0.3367 |
| H2-lamplighter-3m | desktop | PASS: 63 squares by 19.6 (it 29.4, behind it 10.4) | PASS: 63 squares by 19.6 (it 29.4, behind it 10.4) | 0.3017; 0.3018 |
| H2-6m | Quest | FAIL: 6 squares by 18.8 (it 7.7, behind it 26.5) | FAIL: 6 squares by 18.8 (it 7.7, behind it 26.5) | 0.0814; 0.0816 |
| H2-6m | desktop | FAIL: 4 squares by 19 (it 5.2, behind it 24.1) | FAIL: 4 squares by 19 (it 5.2, behind it 24.2) | 0.0593; 0.0595 |
| H2-listener-6m | Quest | PASS: 36 squares by 18.3 (it 22.8, behind it 4.5) | PASS: 36 squares by 18.3 (it 22.8, behind it 4.5) | 0.083; 0.0832 |
| H2-listener-6m | desktop | PASS: 32 squares by 16.3 (it 21.8, behind it 5.5) | PASS: 32 squares by 16.3 (it 21.8, behind it 5.5) | 0.0607; 0.061 |
| H2-lamplighter-6m | Quest | PASS: 22 squares by 20.3 (it 27.7, behind it 7.4) | PASS: 21 squares by 20.7 (it 27.2, behind it 6.5) | 0.1108; 0.111 |
| H2-lamplighter-6m | desktop | PASS: 19 squares by 18.8 (it 25.6, behind it 6.7) | PASS: 19 squares by 18.8 (it 25.6, behind it 6.7) | 0.0865; 0.0868 |

- **H1-6m, Quest: FAIL: 4 squares by 22.7 (it 33.4, behind it 10.7) then, PASS: 70 squares by 37.9 (it 13.3, behind it 48.5) now.** It passes and is not on the bar.
- **H1-6m, desktop: FAIL: 3 squares by 23.2 (it 33.3, behind it 10.1) then, PASS: 68 squares by 35.2 (it 13.1, behind it 46.2) now.** It passes and is not on the bar.
- H2-6m, Quest: FAIL: 6 squares by 18.8 (it 7.7, behind it 26.5) then, FAIL: 6 squares by 18.8 (it 7.7, behind it 26.5) now. By your ruling in mail 469 nothing was built for it; see "H2-6m, for room builder C" below.
- H2-6m, desktop: FAIL: 4 squares by 19 (it 5.2, behind it 24.1) then, FAIL: 4 squares by 19 (it 5.2, behind it 24.2) now. By your ruling in mail 469 nothing was built for it; see "H2-6m, for room builder C" below.
- Rows that passed before and do not pass now: none.
- Rows that were in the record before and are no rows now: H1-listener-6m on Quest, H1-listener-6m on desktop, H1-lamplighter-6m on Quest, H1-lamplighter-6m on desktop. The checker stands the Lamplighter and the Listener at 6 m only where the Statue fails there (STATED by `tools/play-hidestood.mjs`), so with H1-6m cured it measures those two no more. I measured them my own way, below.
- Rows that pass now with a number on the bar (within 0.1 of 16, or just 12 squares): none.

The Lamplighter and the Listener 6 m from H1 on the tip, by my own count (`tools/madeout.mjs --hides H1 --who statue,lamp,listener --at 6,3 --hold`, the checker's tool with the night held; not the checker's row):

| Stand-in, metres | Setting | Squares over 12 | by, in the mean | Made out, by the tool |
|---|---|---|---|---|
| lamp, 6 m | Quest | 1363 | 30.1 | yes |
| listener, 6 m | Quest | 25 | 29 | yes |
| statue, 6 m | Quest | 71 | 37.5 | yes |
| lamp, 3 m | Quest | 744 | 34.2 | yes |
| listener, 3 m | Quest | 173 | 25.5 | yes |
| statue, 3 m | Quest | 245 | 29.9 | yes |
| lamp, 6 m | desktop | 1278 | 28.9 | yes |
| listener, 6 m | desktop | 18 | 32.6 | yes |
| statue, 6 m | desktop | 69 | 34.7 | yes |
| lamp, 3 m | desktop | 686 | 31.9 | yes |
| listener, 3 m | desktop | 142 | 25.7 | yes |
| statue, 3 m | desktop | 233 | 27.5 | yes |

## 449-1, dark first: how much lighter the room is

My own stills (`npm run still -- --take spot`), with the records folded in my clone only: before = my merge cf1c47b with the dock's five files of `build` 624d9f7 put into the tree (the tip differs from the merge in those five files only), after = the tip 256aed3 as it is. `python3 out/work/r45/pic.py` reads them (brightness by Rec. 709).

| View (1600 by 900, 75 degrees) | Setting | Flashlight | Mean of 255: before; after | Share over 16 of 255: before; after | Darkest pixel: before; after | Brightest pixel: before; after | Pixels of 250 or more: before; after |
|---|---|---|---|---|---|---|---|
| the room's measure point (eye 11.2, 1.62, 9.2, aim 0, 1.5, 0) | Quest | off | 19.19; 19.52 | 0.3440; 0.3594 | 5.0; 5.0 | 251.7; 251.7 | 116; 120 |
| the room's measure point (eye 11.2, 1.62, 9.2, aim 0, 1.5, 0) | Quest | on | 21.82; 22.15 | 0.4339; 0.4496 | 5.0; 5.0 | 251.7; 251.7 | 116; 120 |
| the room's measure point (eye 11.2, 1.62, 9.2, aim 0, 1.5, 0) | desktop | off | 15.47; 15.67 | 0.3438; 0.3548 | 2.1; 2.1 | 253.9; 253.9 | 231; 231 |
| the room's measure point (eye 11.2, 1.62, 9.2, aim 0, 1.5, 0) | desktop | on | 22.08; 22.28 | 0.4572; 0.4681 | 2.1; 2.1 | 253.9; 253.9 | 231; 231 |
| in the room, 4.4 m from the bench (eye 7.6, 1.62, 6.6, aim 10.65, 1.5, 9.8) | Quest | off | 20.28; 20.88 | 0.3135; 0.3288 | 4.9; 4.9 | 108.5; 189.0 | 0; 0 |
| in the room, 4.4 m from the bench (eye 7.6, 1.62, 6.6, aim 10.65, 1.5, 9.8) | Quest | on | 30.77; 30.79 | 0.4838; 0.4853 | 4.9; 4.9 | 194.2; 200.9 | 0; 0 |
| in the room, 4.4 m from the bench (eye 7.6, 1.62, 6.6, aim 10.65, 1.5, 9.8) | desktop | off | 15.50; 16.08 | 0.3459; 0.3573 | 2.1; 2.1 | 66.8; 185.8 | 0; 0 |
| in the room, 4.4 m from the bench (eye 7.6, 1.62, 6.6, aim 10.65, 1.5, 9.8) | desktop | on | 27.70; 27.70 | 0.4946; 0.4950 | 2.9; 2.9 | 207.7; 208.4 | 0; 0 |
| along the east wall to the bench (eye 10.9, 1.62, 3.2, aim 10.9, 1.3, 9.8) | Quest | off | 24.89; 25.25 | 0.4241; 0.4332 | 5.0; 5.0 | 251.4; 251.4 | 148; 148 |
| along the east wall to the bench (eye 10.9, 1.62, 3.2, aim 10.9, 1.3, 9.8) | Quest | on | 31.38; 31.52 | 0.5568; 0.5585 | 5.0; 5.0 | 251.4; 251.4 | 148; 148 |
| along the east wall to the bench (eye 10.9, 1.62, 3.2, aim 10.9, 1.3, 9.8) | desktop | off | 19.94; 20.27 | 0.4343; 0.4417 | 2.9; 2.9 | 254.6; 254.6 | 232; 235 |
| along the east wall to the bench (eye 10.9, 1.62, 3.2, aim 10.9, 1.3, 9.8) | desktop | on | 29.18; 29.28 | 0.5432; 0.5451 | 2.9; 2.9 | 254.6; 254.6 | 232; 235 |

- The measure point, Quest, flashlight off: mean 19.19 then, 19.52 now (+0.33 of 255); share over 16: 0.3440 then, 0.3594 now. Flashlight on: 21.82 then, 22.15 now.
- The measure point, desktop, flashlight off: mean 15.47 then, 15.67 now (+0.20 of 255); share over 16: 0.3438 then, 0.3548 now. Flashlight on: 22.08 then, 22.28 now.
- The measure point stands at the bench's front edge (eye 11.2, 1.62, 9.2; the bench reaches from z 9.2 to 9.85), looking away from it: the lamp is beside and behind the eye and is not in its picture. The rise is in the lower left of the picture (that quarter holds 85 in 100 of the whole rise on the Quest setting and 82 in 100 on the desktop setting, flashlight off; pixels that differ by more than 3 of 255: 21,037 and 17,436 of 1,440,000): the pallet stack there, 0.8 m west of the bench's end, reads lighter on its top and on the side that faces the bench. I did not measure whether that is the lamp's own light past the hood's side or light thrown back by the lit wall and bench. The view from 4.4 m in the room (`side-bench`) and along the east wall (`side-east`) show the lamp itself and rise more; they are in the table so that nothing is hidden.
- The darkest pixel of any of the twelve stills after is 2.1 of 255: none is fully black.
- Whether the room is "plainly lighter" is yours and Brandon's to say; I give the numbers and the pictures.

## 449-1, the other rows of the room

| Row (the hand-play checker's check, run by me, kept out of the record) | Setting | Before | After: the tip 256aed3 with the records folded in my clone only |
|---|---|---|---|
| buttons, J5-hoist-dark-1m | Quest | on my merge cf1c47b with the dock's files of `build` put in: PASS: 130 pixels over 12 of 255, differing by 27.8 in the mean of its own 149; the other half (the dim half): 133 pixels over 12 of 255, differing by 29.7 in the mean (on 6a7d364, before the checker's change in 624d9f7: PASS) | PASS: 132 pixels over 12 of 255, differing by 29.4 in the mean of its own 153; the other half (the dim half): 136 pixels over 12 of 255, differing by 31 in the mean |
| buttons, J5-hoist-lit-1m | Quest | on my merge cf1c47b with the dock's files of `build` put in: PASS: 92 pixels over 12 of 255, differing by 16.1 in the mean of its own 150; the other half (the first picture): 108 pixels over 12 of 255, differing by 18.3 in the mean (on 6a7d364, before the checker's change in 624d9f7: PASS) | PASS: 96 pixels over 12 of 255, differing by 18 in the mean of its own 150; the other half (the first picture): 109 pixels over 12 of 255, differing by 20 in the mean |
| buttons, J5-hoist-dark-1m | desktop | on my merge cf1c47b with the dock's files of `build` put in: PASS: 116 pixels over 12 of 255, differing by 27 in the mean of its own 149; the other half (the dim half): 123 pixels over 12 of 255, differing by 28.2 in the mean (on 6a7d364, before the checker's change in 624d9f7: PASS) | PASS: 121 pixels over 12 of 255, differing by 28.2 in the mean of its own 150; the other half (the dim half): 125 pixels over 12 of 255, differing by 29.6 in the mean |
| buttons, J5-hoist-lit-1m | desktop | on my merge cf1c47b with the dock's files of `build` put in: FAIL: 71 pixels over 12 of 255, differing by 15 in the mean of its own 149 (not made out); the other half (the dim half): 91 pixels over 12 of 255, differing by 16.9 in the mean (on 6a7d364, before the checker's change in 624d9f7: FAIL) | PASS: 86 pixels over 12 of 255, differing by 16.3 in the mean of its own 147; the other half (the dim half): 97 pixels over 12 of 255, differing by 18.2 in the mean |
| hides, H1 | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on 65d4b3b | PASS |
| hides, H2 | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on 65d4b3b | PASS |
| hides, H1 | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on 2ac1927 | PASS |
| hides, H2 | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on 2ac1927 | PASS |
| faults, J5 | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on a0154ac | PASS |
| faults, J5-pull | Quest | in `build`'s record `out/play.json` (STATED by the record): PASS on a0154ac | PASS |
| faults, J5 | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on 2fe0816 | PASS |
| faults, J5-pull | desktop | in `build`'s record `out/play.json` (STATED by the record): PASS on 2fe0816 | PASS |
| dock, statue | Quest | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |
| dock, lamp | Quest | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |
| dock, listener | Quest | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |
| dock, errors | Quest | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |
| dock, statue | desktop | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |
| dock, lamp | desktop | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |
| dock, listener | desktop | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |
| dock, errors | desktop | on 6a7d364, run by me: PASS; in `build`'s record `out/play.json` (STATED by the record): PASS on 651dde4 | PASS |

- Rows that passed before and do not pass now: none.
- Rows that do not pass now: none.
- Rows that pass now with a number within 0.1 of the bar (ON THE BAR, no pass by your rule): none.
- **The hoist button under the flashlight (J5-hoist-lit-1m, your piece 477-1) reads otherwise with this bundle, though I changed nothing at the button** (the new light is 10.6 m from it on the map, the button at 0.24, 7.7). The worse half of the blink, pixels over 12 of its own and the mean: Quest 92 of 150 by 16.1 then (my merge cf1c47b with the dock's files of `build`), 96 of 150 by 18.0 now; desktop 71 of 149 by 15.0 then (my merge cf1c47b with the dock's files of `build`), 86 of 147 by 16.3 now. The cause is not measured; the plainest reading is that the button, a loose body, takes its soft light from the room's air, which the new light changes, and the station behind it from the light sheet. With 5 in 100 to spare (your mail 477: half of its own pixels times 1.05, and 16.8 in the mean) in both halves: Quest yes; desktop NO. So piece 477-1 still stands; it did not ride with this bundle (it needs a build and its own checks) and comes as its own bundle after the Lobby, measured against these numbers.
- The kind `hideview` of the checker holds no row of H1 or H2 (its rows are `dim`, `band`, `errors`); the view out of each hiding spot is its kind `hides`, which is what I ran.

The stand check of the room (`tools/standcheck.mjs --unit room:dock --tier quest`, the three stand-ins at one place, flashlight off; before and after as in the stills):

| Stand-in (Quest setting, flashlight off; eye 11.2, 1.62, 9.2) | Stands at; metres from the eye | Figure, of 255: before; after | Behind it: before; after | Mean difference: before; after | Share differing by 2 or more: before; after | by 6 or more: before; after |
|---|---|---|---|---|---|---|
| statue | (7.6, 4.9); 5.61 | 6; 6.02 | 9.58; 9.57 | 3.57; 3.55 | 0.725; 0.722 | 0.163; 0.162 |
| lamplighter | (7.6, 4.9); 5.61 | 49.25; 49.74 | 9.34; 9.32 | 39.91; 40.42 | 1; 1 | 0.998; 0.998 |
| listener | (7.6, 4.9); 5.61 | 54.96; 55.22 | 8.86; 8.86 | 46.1; 46.35 | 0.998; 0.999 | 0.989; 0.989 |

- The numbers differ as the table says.

The views from inside, my own pictures (`out/work/hideview3.mjs`, live play, flashlight off, 960 by 540; `left` is as the game leaves the view, `round` half a turn from it):

| Hide, view | Setting | Mean of 255: before; after | Share over 16 of 255: before; after | Pixels that differ by more than 2 of 255 between the two, of 518,400 | by more than 12 |
|---|---|---|---|---|---|
| H1, `left` (facing south on the map) | Quest | 9.36; 9.50 | 0.1206; 0.1242 | 3,125 | 1,525 |
| H1, `round` (facing north on the map) | Quest | 6.65; 6.65 | 0.0007; 0.0007 | 0 | 0 |
| H2, `left` (facing east on the map) | Quest | 5.89; 5.89 | 0.0812; 0.0812 | 355 | 39 |
| H2, `north` (facing north on the map) | Quest | 4.11; 4.11 | 0.0007; 0.0007 | 0 | 0 |
| H2, `round` (facing west on the map) | Quest | 4.77; 4.77 | 0.0420; 0.0427 | 177 | 0 |
| H2, `south` (facing south on the map) | Quest | 11.02; 11.04 | 0.2618; 0.2633 | 621 | 89 |
| H1, `left` (facing south on the map) | desktop | 8.18; 8.30 | 0.1112; 0.1146 | 211,262 | 1,529 |
| H1, `round` (facing north on the map) | desktop | 5.60; 5.59 | 0.0007; 0.0007 | 215,363 | 0 |
| H2, `left` (facing east on the map) | desktop | 4.93; 4.94 | 0.0634; 0.0633 | 184,319 | 49 |
| H2, `north` (facing north on the map) | desktop | 3.79; 3.79 | 0.0007; 0.0007 | 183,852 | 0 |
| H2, `round` (facing west on the map) | desktop | 4.12; 4.13 | 0.0107; 0.0111 | 185,971 | 3 |
| H2, `south` (facing south on the map) | desktop | 9.44; 9.45 | 0.2161; 0.2162 | 192,350 | 87 |

- On the desktop setting about two pixels in five differ by more than 2 of 255 in every one of these views, also where the new light does not reach (H2 looking north: none by more than 12). The cause is not measured (UNKNOWN); the column "by more than 12" is the one that shows what the light changes.
- **Hides whose view changes: H1** (the crate: its view south holds the bench, the lit wall and the hood). **H2** (under the van): its view east shows the doorway D6; the table says how much of it changes. REQUEST: hand-play checker: measure H1 and H2 again when the bundle and the fold are on `build`.

## Lines, triangles, draw calls, bytes, build time

- Lines (`out/work/lines.py dock`, my own check that nothing I shaped stands outside the map's outlines): before "SUM of lines that pass, dock: 125; of them more than 3 cm inside an outline: 125"; after "SUM of lines that pass, dock: 125; of them more than 3 cm inside an outline: 125". The two outputs are the same line for line. The hood is not a piece of the map (as the hung light's shade is not); it hangs on the wall over the bench, from 1.95 to 2.49 m up, inside the bench's outline in x and 0.29 m out from the wall.
- Triangles of `dock.glb` (`out/work/tris.py`): before 369320 bytes {'dock_floor': 22, 'dock_metal': 1914, 'dock_plaster': 230, 'dock_wood': 2076} sum 4242; after 374652 bytes {'dock_floor': 22, 'dock_metal': 1976, 'dock_plaster': 230, 'dock_wood': 2076} sum 4304.
- Draw calls of the frame the game counts, Quest, from the measure point (`out/work/things-count.mjs`): before 26 in the picture and 10 in the shadow map, 54,918 triangles; after 26 and 10, 55,042 triangles. The dock's own things in that frame: before 1  joined / dock shadow: 3 parts; 1  rooms / dock / dock_floor; 1  rooms / dock / dock_metal; 1  rooms / dock / dock_plaster; 1  rooms / dock / dock_wood; after 1  joined / dock shadow: 3 parts; 1  rooms / dock / dock_floor; 1  rooms / dock / dock_metal; 1  rooms / dock / dock_plaster; 1  rooms / dock / dock_wood. From 4.4 m before the bench: before 38 and 14; after 38 and 14.
- The room draws as before: no part more, no call more.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dock`, Quest, my merge cf1c47b with the dock's files of `build` 624d9f7 put in (before) | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 117 | 53 | 220.5 | 15.5 | under |
| `dock`, Quest, **the tip 256aed3** (after) | 36 | 10 | 55,042 | 62 | 84,772 | 37 | 117 | 53 | 220.5 | 15.5 | under |
| `dock`, desktop, my merge cf1c47b with the dock's files of `build` 624d9f7 put in (before) | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 118 | 70 | 412.0 | 43.6 | under |
| `dock`, desktop, **the tip 256aed3** (after) | 52 | 10 | 55,058 | (one eye) | (one eye) | 41 | 118 | 70 | 412.0 | 43.6 | under |

- What differs in the dock's row: Quest: frameTriangles 84586 then, 84772 now, shadowTriangles 25250 then, 25312 now, triangles 54918 then, 55042 now, trianglesWhole 310501 then, 310625 now; desktop: shadowTriangles 25250 then, 25312 now, triangles 54934 then, 55058 now, trianglesWhole 995498 then, 995622 now.

| File | Bytes on `build` 624d9f7 | Bytes on the tip | sha256 on the tip (first 16) |
|---|---|---|---|
| `public/rooms/dock.glb` | 369,320 | 374,652 | d4627b971562c6d5… |
| `public/rooms/dock_light.exr` | 866,198 | 871,690 | e9c064916bb05c74… |
| `public/rooms/dock_air.exr` | 19,993 | 20,010 | d355450db151a7d4… |
| `data/rooms/dock.json` | 2,644 | 2,790 | 783542c079304a47… |
| `pipeline/blender/rooms/dock.py` | 36,827 | 41,587 | e3e53afb72b841d4… |

- The three built files are 10,841 bytes larger together. Built twice on cf1c47b with `blender --background --factory-startup --python pipeline/blender/room.py -- --room dock --bake 512 --bake-samples 64`: 43 s and 40 s (ended 4:07:25 PM and 4:08:05 PM), the two builds the same byte for byte. `--room dock --props 1` after it: "PROPS HOLD (32 files)". The two builds were made on my merge cf1c47b of `build` 624d9f7, with its `room.py`; the tip is their commit.
- Blender 4.5.3 LTS; no file over 50 MB in the tree.

## Record that changes (for the fold)

**`data/rooms/dock.json`**, and no other room record:

- `air.bytes`: 19993 then, 20010 now
- `air.room_sha256`: 7fc9b3fc959c3257… then, d4627b971562c6d5… now
- `air.sha256`: 203aa4e04ddeaf0b… then, d355450db151a7d4… now
- `bytes`: 369320 then, 374652 now
- `lamps`: [{"at": [6, 3.0, 9.69], "door": "D1", "fitting": true, "kind": "night", "outside": false}, {"at": [11.69, 3.5, 5.0], "fitting": true, "kind": "night", "outside": false}, {"at": [5.2, 3.4, 7.3], "fitting": false, "kind": "night", "outside": false}] then, [{"at": [6, 3.0, 9.69], "door": "D1", "fitting": true, "kind": "night", "outside": false}, {"at": [11.69, 3.5, 5.0], "fitting": true, "kind": "night", "outside": false}, {"at": [5.2, 3.4, 7.3], "fitting": false, "kind": "night", "outside": false}, {"at": [10.65, 2.4, 9.69], "fitting": true, "kind": "night", "outside": false}] now
- `light.bytes`: 866198 then, 871690 now
- `light.room_sha256`: 7fc9b3fc959c3257… then, d4627b971562c6d5… now
- `light.sha256`: 0d83ce2b57700567… then, e9c064916bb05c74… now
- `own.bench_light_hood`: not there then, rough now
- `sha256`: 7fc9b3fc959c3257… then, d4627b971562c6d5… now

- REQUEST: Play settings builder: fold the record of the Loading dock into `data/rooms.json`. Until then `build` draws the dock with the old record; `node pipeline/rooms.mjs --check` says so on my clean tip (the checks table).

## The checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 256aed3 with the records folded in my clone only | 4:37 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 4:39 PM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 4:43 PM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 4:53 PM | "PASS" (both settings) |
| `npm run feed` | the same | 5:08 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | **the clean tip 256aed3, the one sent** (nothing folded) | 5:09 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 5:11 PM | "SMOKE PASS" |
| `npm run gate` | the same | 5:11 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 3211 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` 624d9f7 by itself, checked out in my clone and back again | 6:00 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 256aed3 (nothing folded) | 5:11:34 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mail 230: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 5:11:34 PM; 5:11:34 PM | "OWN THINGS PASS"; "OWN THINGS PASS" |
| `npm run play -- --only hidesee --who H1,H2 --tier quest` (the hand-play checker's; kept out of the record with `--to`) | 256aed3 with the records folded in my clone only | 4:24 PM | "PLAY FAIL: 10 pass, 1 fail" |
| `npm run play -- --only hidesee --who H1,H2 --tier desktop` (the hand-play checker's; kept out of the record with `--to`) | 256aed3 with the records folded in my clone only | 4:31 PM | "PLAY FAIL: 10 pass, 1 fail" |
| `npm run play -- --only buttons --who J5 --tier quest` (the same way) | the same | 5:15 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only buttons --who J5 --tier desktop` (the same way) | the same | 5:38 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only hides --who H1,H2 --tier quest` (the same way) | the same | 5:18 PM | "PLAY PASS: 3 pass, 0 fail" |
| `npm run play -- --only hides --who H1,H2 --tier desktop` (the same way) | the same | 5:42 PM | "PLAY PASS: 3 pass, 0 fail" |
| `npm run play -- --only faults --who J5,J5-pull --tier quest` (the same way) | the same | 5:22 PM | "PLAY PASS: 3 pass, 0 fail" |
| `npm run play -- --only faults --who J5,J5-pull --tier desktop` (the same way) | the same | 5:46 PM | "PLAY PASS: 3 pass, 0 fail" |
| `npm run play -- --only dock --tier quest` (the same way) | the same | 5:31 PM | "PLAY PASS: 4 pass, 0 fail" |
| `npm run play -- --only dock --tier desktop` (the same way) | the same | 5:59 PM | "PLAY PASS: 4 pass, 0 fail" |

- The five Film hashes of the tip are the five of its build 624d9f7: 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e.
- The loading step (`--start`): Quest: programs 365 at ready and 365 at dawn, geometries 189 and 189, textures 66 and 66; desktop: programs 210 at ready and 210 at dawn, geometries 199 and 199, textures 83 and 83.

## The measure rows of the seven points

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dock`, Quest, `rooms-b-44` (0f2a728) | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 115 | 53 | 220.5 | 15.5 | under |
| `dock`, Quest, the tip 256aed3 | 36 | 10 | 55,042 | 62 | 84,772 | 37 | 117 | 53 | 220.5 | 15.5 | under |
| `dock`, desktop, `rooms-b-44` (0f2a728) | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 116 | 70 | 412.0 | 43.6 | under |
| `dock`, desktop, the tip 256aed3 | 52 | 10 | 55,058 | (one eye) | (one eye) | 41 | 118 | 70 | 412.0 | 43.6 | under |
| `armour`, Quest, `rooms-b-44` (0f2a728) | 84 | 20 | 204,166 | 148 | 310,176 | 48 | 129 | 58 | 236.7 | 15.5 | under |
| `armour`, Quest, the tip 256aed3 | 84 | 20 | 204,242 | 148 | 310,290 | 48 | 131 | 58 | 236.7 | 15.5 | under |
| `armour`, desktop, `rooms-b-44` (0f2a728) | 100 | 20 | 340,182 | (one eye) | (one eye) | 52 | 132 | 75 | 428.2 | 43.6 | under |
| `armour`, desktop, the tip 256aed3 | 100 | 20 | 340,258 | (one eye) | (one eye) | 52 | 134 | 75 | 428.2 | 43.6 | under |
| `antiq`, Quest, `rooms-b-44` (0f2a728) | 44 | 12 | 81,550 | 76 | 124,594 | 38 | 119 | 53 | 220.6 | 15.5 | under |
| `antiq`, Quest, the tip 256aed3 | 49 | 14 | 81,914 | 84 | 125,140 | 39 | 123 | 54 | 220.7 | 15.5 | under |
| `antiq`, desktop, `rooms-b-44` (0f2a728) | 60 | 12 | 81,566 | (one eye) | (one eye) | 42 | 120 | 70 | 412.1 | 43.6 | under |
| `antiq`, desktop, the tip 256aed3 | 65 | 14 | 81,930 | (one eye) | (one eye) | 43 | 124 | 71 | 412.1 | 43.6 | under |
| `rest`, Quest, `rooms-b-44` (0f2a728) | 56 | 9 | 101,012 | 103 | 176,810 | 40 | 119 | 54 | 220.6 | 15.5 | under |
| `rest`, Quest, the tip 256aed3 | 56 | 9 | 101,018 | 103 | 176,860 | 40 | 121 | 54 | 220.6 | 15.5 | under |
| `rest`, desktop, `rooms-b-44` (0f2a728) | 72 | 9 | 237,028 | (one eye) | (one eye) | 44 | 122 | 71 | 412.1 | 43.6 | under |
| `rest`, desktop, the tip 256aed3 | 72 | 9 | 237,034 | (one eye) | (one eye) | 44 | 124 | 71 | 412.1 | 43.6 | under |
| `office`, Quest, `rooms-b-44` (0f2a728) | 48 | 9 | 88,686 | 87 | 132,246 | 35 | 116 | 53 | 220.6 | 15.5 | under |
| `office`, Quest, the tip 256aed3 | 48 | 9 | 88,686 | 87 | 132,246 | 35 | 118 | 53 | 220.6 | 15.5 | under |
| `office`, desktop, `rooms-b-44` (0f2a728) | 64 | 9 | 88,702 | (one eye) | (one eye) | 39 | 117 | 70 | 412.0 | 43.6 | under |
| `office`, desktop, the tip 256aed3 | 64 | 9 | 88,702 | (one eye) | (one eye) | 39 | 119 | 70 | 412.0 | 43.6 | under |
| `lobby`, Quest, `rooms-b-44` (0f2a728) | 81 | 22 | 239,190 | 140 | 360,269 | 47 | 128 | 59 | 236.6 | 15.5 | under |
| `lobby`, Quest, the tip 256aed3 | 81 | 22 | 239,228 | 140 | 360,345 | 47 | 130 | 59 | 236.6 | 15.5 | under |
| `lobby`, desktop, `rooms-b-44` (0f2a728) | 97 | 22 | 511,208 | (one eye) | (one eye) | 51 | 133 | 76 | 428.1 | 43.6 | under |
| `lobby`, desktop, the tip 256aed3 | 97 | 22 | 511,246 | (one eye) | (one eye) | 51 | 135 | 76 | 428.1 | 43.6 | under |
| `start`, Quest, `rooms-b-44` (0f2a728) | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 120 | 56 | 236.6 | 15.5 | under |
| `start`, Quest, the tip 256aed3 | 61 | 17 | 268,872 | 105 | 408,187 | 40 | 122 | 56 | 236.6 | 15.5 | under |
| `start`, desktop, `rooms-b-44` (0f2a728) | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 128 | 73 | 428.0 | 43.6 | under |
| `start`, desktop, the tip 256aed3 | 77 | 17 | 744,890 | (one eye) | (one eye) | 44 | 130 | 73 | 428.0 | 43.6 | under |

- Heaviest frame of two eyes on Quest among the seven: 148 calls at `armour` (the working budget is 200). Every row says "under".
- Against the rows of `rooms-b-44`: `dock`, Quest: frameTriangles 84586 then, 84772 now; geometries 115 then, 117 now; shadowTriangles 25250 then, 25312 now; textureWholeMB 248.5 then, 248.6 now; texturesWhole 67 then, 68 now; triangles 54918 then, 55042 now; trianglesWhole 310191 then, 310625 now; `dock`, desktop: geometries 116 then, 118 now; shadowTriangles 25250 then, 25312 now; textureWholeMB 440 then, 440.1 now; texturesWhole 85 then, 86 now; triangles 54934 then, 55058 now; trianglesWhole 995188 then, 995622 now; `armour`, Quest: frameTriangles 310176 then, 310290 now; geometries 129 then, 131 now; shadowTriangles 98156 then, 98194 now; textureWholeMB 248.5 then, 248.6 now; texturesWhole 67 then, 68 now; triangles 204166 then, 204242 now; trianglesWhole 310191 then, 310625 now; `armour`, desktop: geometries 132 then, 134 now; shadowTriangles 98156 then, 98194 now; textureWholeMB 440 then, 440.1 now; texturesWhole 85 then, 86 now; triangles 340182 then, 340258 now; trianglesWhole 995188 then, 995622 now; `antiq`, Quest: calls 44 then, 49 now; frameCalls 76 then, 84 now; frameTriangles 124594 then, 125140 now; geometries 119 then, 123 now; programs 38 then, 39 now; shadowCalls 12 then, 14 now; shadowTriangles 38506 then, 38688 now; textureMB 220.6 then, 220.7 now; textureWholeMB 248.5 then, 248.6 now; textures 53 then, 54 now; texturesCounted 51 then, 52 now; texturesWhole 67 then, 68 now; triangles 81550 then, 81914 now; trianglesWhole 310191 then, 310625 now; `antiq`, desktop: calls 60 then, 65 now; geometries 120 then, 124 now; programs 42 then, 43 now; shadowCalls 12 then, 14 now; shadowTriangles 38506 then, 38688 now; textureWholeMB 440 then, 440.1 now; textures 70 then, 71 now; texturesCounted 68 then, 69 now; texturesWhole 85 then, 86 now; triangles 81566 then, 81930 now; trianglesWhole 995188 then, 995622 now; `rest`, Quest: frameTriangles 176810 then, 176860 now; geometries 119 then, 121 now; shadowTriangles 25214 then, 25176 now; textureWholeMB 248.5 then, 248.6 now; texturesWhole 67 then, 68 now; triangles 101012 then, 101018 now; trianglesWhole 310191 then, 310625 now; `rest`, desktop: geometries 122 then, 124 now; shadowTriangles 25214 then, 25176 now; textureWholeMB 440 then, 440.1 now; texturesWhole 85 then, 86 now; triangles 237028 then, 237034 now; trianglesWhole 995188 then, 995622 now; `office`, Quest: geometries 116 then, 118 now; textureWholeMB 248.5 then, 248.6 now; texturesWhole 67 then, 68 now; trianglesWhole 310191 then, 310625 now; `office`, desktop: geometries 117 then, 119 now; textureWholeMB 440 then, 440.1 now; texturesWhole 85 then, 86 now; trianglesWhole 995188 then, 995622 now; `lobby`, Quest: frameTriangles 360269 then, 360345 now; geometries 128 then, 130 now; textureWholeMB 248.5 then, 248.6 now; texturesWhole 67 then, 68 now; triangles 239190 then, 239228 now; trianglesWhole 310191 then, 310625 now; `lobby`, desktop: geometries 133 then, 135 now; textureWholeMB 440 then, 440.1 now; texturesWhole 85 then, 86 now; triangles 511208 then, 511246 now; trianglesWhole 995188 then, 995622 now; `start`, Quest: frameTriangles 408111 then, 408187 now; geometries 120 then, 122 now; textureWholeMB 248.5 then, 248.6 now; texturesWhole 67 then, 68 now; triangles 268834 then, 268872 now; trianglesWhole 310191 then, 310625 now; `start`, desktop: geometries 128 then, 130 now; textureWholeMB 440 then, 440.1 now; texturesWhole 85 then, 86 now; triangles 744852 then, 744890 now; trianglesWhole 995188 then, 995622 now.
- Why rows of rooms I did not touch differ: the rows of `rooms-b-44` were taken on 0f2a728, and `build` has moved since with other builders' work (253 files differ between 0f2a728 and my merge cf1c47b). What my change alone does to the dock's row is the table of before and after under "Lines, triangles, draw calls, bytes, build time": triangles only.

## The feed

Camera C9 looks into the dock from (11.5, 9.5), 4.0 m up, in the corner of the south and east walls; the hood hangs on the south wall 0.85 m west of it, its upper edge 1.51 m lower.

| Camera | The tip 256aed3: mean of 255; share over 16 of 255, in 100; picture | 0f2a728 (the feed of `rooms-b-44`) |
|---|---|---|
| 1, Lobby | 73.8; 99.4; 8fd22a2e7d9e5eb6 | 73.7; 99.4; 27e874c3638a0348 |
| 2, Great Hall | 35.7; 89.6; 46c6da3740045267 | 34.7; 89.3; b4c7b37f29d1aa6d |
| 3, Armour hall | 80.4; 96.5; 88c2345ff72a8d62 | 80.4; 96.5; 876c47e62f5b12b2 |
| 4, Sculpture court | 48.2; 95.2; 99ceb3b7c11db068 | 48.2; 95.2; 009f69086703e85f |
| 5, Antiquities | 44.3; 91.9; 13c908aacd371090 | 44.3; 91.9; 13c908aacd371090 |
| 6, Paintings | 55.8; 94.8; fa897d68b8690436 | 55.8; 94.8; bfc14b2948db4518 |
| 7, Service corridor | 45.4; 95.5; 3a4c558d13949e4f | 45.4; 95.5; 3a4c558d13949e4f |
| 8, Storage | 79.4; 99.9; 4ad7c6646fed4d90 | 79.4; 99.9; 4ad7c6646fed4d90 |
| 9, Loading dock | 72.8; 99.4; 3e23814c3053110b | 72.9; 99.4; 662f04d9b24ca54a |

- Camera 9 (Loading dock): mean 72.9 and 99.4 in 100 over 16 with `rooms-b-44`; 72.8 and 99.4 now. Pictures that differ from the feed of `rooms-b-44`: camera 1, camera 2, camera 3, camera 4, camera 6, camera 9.
- Cameras other than camera 9 look into rooms this bundle does not touch: their pictures differ by the move of `build` since `rooms-b-44` (0f2a728). I took no feed on my merge without my change, so for camera 9 I cannot say how much of its change is mine and how much the build's; the numbers are the two above.

## H2-6m, for room builder C (465-1)

Nothing is built for this row in the dock (your mail 469). So that room builder C can measure the same view:

- The row: `npm run play -- --only hidesee --who H2` (the hand-play checker's check; I ran it with `--to` and `--shots`, kept out of the record). On the tip 256aed3: Quest FAIL, 6 squares by 18.8 (the Statue 7.7, behind it 26.5); desktop FAIL, 4 squares by 19 (the Statue 5.2, behind it 24.2). All MEASURED.
- The eye: under the delivery van, hiding spot H2 (the map's point 3.8, 4.95), looking east; `h2.py` reckons with the eye 0.3 m up at that point and its doorway lines fall where the picture has them. The Statue's stand-in stands at 9.8, 4.95 in the dock, facing the spot (the row's own record).
- What is behind it: the doorway D6 in the dock's east wall, into Storage. It has no leaf (the leaves stand only at the eight fire doors). Of the stand-in only the legs are in view under the van, and behind the legs is the dark of the doorway; the dock's lit wall is beside the doorway, not behind the legs. Picture 4 shows it.
- Where things are in the checker's picture of 960 by 540, and what they read (`python3 out/work/r45/h2.py <folder of the pictures> <setting>`; brightness by Rec. 709, of 255; places reckoned from the map, upright view 70 degrees). On the tip 256aed3, MEASURED:

```
quest 960x540: pair differs by more than 2 in 161 px, rows 277 to 287, columns 471 to 488; there with 7.8, without 22.9; more than 12: 96 px
  doorway D6 in the picture: columns 449 to 515, rows 184 to 284 (its floor line at row 284); the Statue's middle 24 cm: columns 473 to 487
  without the Statue, the doorway, mean of each 8 rows from its head down: 184-191: 4.4, 192-199: 4.4, 200-207: 4.3, 208-215: 4.2, 216-223: 4.4, 224-231: 4.3, 232-239: 4.2, 240-247: 7.7, 248-255: 8.5, 256-263: 7.4, 264-271: 11.8, 272-279: 8.3, 280-284: 27.0
  the Statue's middle columns, without it, mean of each 8 rows: 232-239: 4.3, 240-247: 4.1, 248-255: 3.9, 256-263: 3.9, 264-271: 16.1, 272-279: 5.7, 280-284: 27.2; with it: 4.3, 4.1, 3.9, 3.9, 16.1, 4.3, 9.3
  rows 247 to 276 (the 30 rows over the rows that differ): doorway without 8.9, the same place with 8.9; the Statue's middle columns with 7.1, without 7.2; the wall north of the doorway (columns 409 to 443) 15.9, south of it (columns 521 to 555) 16.2

desktop 960x540: pair differs by more than 2 in 160 px, rows 277 to 287, columns 471 to 488; there with 7.8, without 21.2; more than 12: 96 px
  doorway D6 in the picture: columns 449 to 515, rows 184 to 284 (its floor line at row 284); the Statue's middle 24 cm: columns 473 to 487
  without the Statue, the doorway, mean of each 8 rows from its head down: 184-191: 4.6, 192-199: 4.7, 200-207: 4.6, 208-215: 4.5, 216-223: 4.7, 224-231: 4.7, 232-239: 4.6, 240-247: 8.4, 248-255: 9.2, 256-263: 8.0, 264-271: 12.2, 272-279: 8.9, 280-284: 24.6
  the Statue's middle columns, without it, mean of each 8 rows: 232-239: 4.6, 240-247: 5.0, 248-255: 4.8, 256-263: 5.1, 264-271: 17.2, 272-279: 6.4, 280-284: 24.9; with it: 4.6, 4.8, 4.5, 4.7, 16.8, 4.9, 9.2
  rows 247 to 276 (the 30 rows over the rows that differ): doorway without 9.5, the same place with 9.4; the Statue's middle columns with 7.8, without 8.2; the wall north of the doorway (columns 409 to 443) 14.9, south of it (columns 521 to 555) 15.4
```

- Read plainly (Quest): the two pictures differ only in rows 277 to 287, at the feet, where the Statue stands before the dock's own floor at the threshold. In the 30 rows over them the legs read 7.1 and the same place without the Statue 7.2; the doorway there reads 8.9: nothing to tell them apart. Rows 264 to 271 read 16.1 in the middle columns in both pictures; what that pale band is I did not find out.
- A try of mine, not sent (try C in "What I tried": one more bare night light in the dock before D6). Its picture read, on the Quest setting:

```
quest 960x540: pair differs by more than 2 in 161 px, rows 277 to 287, columns 471 to 488; there with 10.3, without 33.6; more than 12: 104 px
  doorway D6 in the picture: columns 449 to 515, rows 184 to 284 (its floor line at row 284); the Statue's middle 24 cm: columns 473 to 487
  without the Statue, the doorway, mean of each 8 rows from its head down: 184-191: 4.4, 192-199: 4.4, 200-207: 4.3, 208-215: 4.2, 216-223: 4.4, 224-231: 4.3, 232-239: 4.2, 240-247: 10.8, 248-255: 13.2, 256-263: 11.6, 264-271: 15.5, 272-279: 12.0, 280-284: 37.3
  the Statue's middle columns, without it, mean of each 8 rows: 232-239: 4.3, 240-247: 4.1, 248-255: 3.9, 256-263: 3.9, 264-271: 16.1, 272-279: 5.7, 280-284: 35.5; with it: 4.3, 4.1, 3.9, 3.9, 16.1, 4.3, 11.2
  rows 247 to 276 (the 30 rows over the rows that differ): doorway without 13.1, the same place with 13.0; the Statue's middle columns with 7.1, without 7.2; the wall north of the doorway (columns 409 to 443) 55.1, south of it (columns 521 to 555) 55.0
```

- So a light on the dock's side lights the wall beside the doorway and the floor, and the legs stay dark against a dark doorway. What the row needs is something that is not dark seen through D6 at leg height: that lies in Storage.

## The tries that were not kept (449-1)

Both were built in place in my clone, measured and taken out again; nothing of them is in the bundle. Quest setting for the checker's row; the stills at the room's measure point as in the table above.

| Try | Built on | H1-6m (the checker's row, Quest) | H2-6m | Measure point, flashlight off: mean of 255; share over 16. Quest | desktop |
|---|---|---|---|---|---|
| the dock as it was | e1fe076 | (the "before" row above) | (the same) | 19.19; 0.3440 | 15.47; 0.3438 |
| A: the same night light over the bench, bare (no hood) | e1fe076 (41 s) | PASS, 92 squares by 46.6 (it 11.9, behind it 56.5) | FAIL, 6 squares by 18.9 (it 7.7, behind it 26.6) | 20.58; 0.3799 | 16.50; 0.3751 |
| B: with the hood. **This is what is sent** (the same built bytes: glb 374652, light 872303, air 20007) | e1fe076 (42 s) | PASS, 69 squares by 38 (it 13.1, behind it 48.4) | FAIL, 6 squares by 18.8 (it 7.7, behind it 26.5) | 19.42; 0.3579 | 15.60; 0.3522 |
| C: B and one more bare night light before the doorway D6, at (10.45, 2.4, 5.0). A measure only, to see the most a night light can give H2-6m | 6a7d364 (42 s) | not run | FAIL, 8 squares by 27 (it 12.9, behind it 39.9) | 36.81; 0.8570 | 27.99; 0.7729 |

- A against B: bare, the light's pool lay on the floor north of the bench, in front of the measure point (the mean there rose by 1.39 of 255 on Quest; with the hood by 0.23), and its lens was a white bar in the view from the crate. The hood keeps the light on the bench and the wall, and H1-6m passes with it too (69 squares by 38 against the bar of 12 by 16). So B. What of the lens is still seen is said under the pictures.
- C: H2-6m still fails with a light right before the doorway, and the room is far lighter from its measure point (36.81 against 19.42 in the mean on Quest). This is the measure behind my note of 3:36 PM and your ruling of mail 469; it is not kept.

## 449-3, the Security office: rows H22-6m and H22-listener-6m (no build)

MEASURED on e1fe076 with the checker's own check (`npm run play -- --only hidesee --who H22`, kept out of the record), and in its pictures (960 by 540, brightness by Rec. 709):

| row | Quest | desktop |
|---|---|---|
| H22-6m (the Statue) | 9 squares by 12.8, FAIL | 1 square by 12.0, FAIL |
| H22-listener-6m | 3 squares by 18.8, FAIL | 3 squares by 15.1, FAIL |
| H22-lamplighter-6m | 12 squares by 79.7, PASS with the bar's own count of 12 | 13 squares by 79.7, PASS |
| H22-3m, H22-lamplighter-3m, H22-listener-3m | PASS (479, 386, 311 squares) | PASS (463, 372, 276 squares) |

What I see as the cause, from inside the locker:

- It is the frame of the opening first, then the dark of the court. The lit panel takes no part.
- The office is 5 m deep, so the checker has no place 6 m straight ahead in it and stands the stand-in in the Sculpture court at 17.34, 34.9, 40 degrees left of the middle of the view, seen through the doorway D20. Reckoned from the map (not measured in the game): the line from the eye at 21.2, 39.5 to the middle of the stand-in crosses the office face of the west wall (x 20.15) at z 38.25, and the opening of D20 ends at z 38.2. So the wall beside the door stands before the middle and the left of the stand-in.
- MEASURED in the Quest pair: the two pictures differ by more than 2 of 255 only in a strip 9 pixels wide and 123 tall (columns 204 to 212, rows 204 to 326; 794 pixels) at the left edge of the opening. In that strip the Statue reads 7.2 and the court's wall behind it 13.7; 233 pixels differ by more than 12. Desktop: 8 wide, 677 pixels, 6.1 against 14.3, 128 pixels over 12. A strip 9 pixels wide holds two squares side by side at most, and the difference is 6.5 in the mean where the bar asks 16.
- The Listener at the same place: a box 20 pixels wide and 80 tall (510 pixels), 19.0 against 14.0 on Quest, 99 pixels over 12; it is lower and a little lighter than the wall behind it, and the same door frame cuts it.
- The lit panel of the desk is in both pictures of each pair alike, so it adds nothing to the count and takes nothing from it. Whether it dazzles an eye in a headset is UNKNOWN to me; the checker's count does not measure that.

Whether a cure lies in the office: I see none. The stand-in stands in the court and what is behind it is the court's wall; the one night light of the office (beside D20) throws its pool inside the office and does not reach the court. The office's own part is the door frame, and the map sets where the door and the locker stand. Ways that are not mine, for your ruling: (a) the checker takes a 6 m place that the doorway shows whole (straight through D20 from the locker there is none: the locker looks north, the door is in the west wall); (b) the row is recorded as a view cut by the door frame; (c) light on the court's wall behind the place: the court is not mine. I build nothing for it until you rule.

## 462-1, the thin dark line on the Staff room's ceiling at D8b/away (no build)

What I ran, MEASURED on the tip 256aed3 with the records folded in my clone only (it holds `build` 624d9f7): the Play settings builder's own measure, `node tools/measure.mjs --same --grid --point D8b/away --why`, on both settings (eye 43.0, 1.62, 5.0, looking east, flashlight on, 1280 by 720), and `python3 out/work/r45/462tri.py`, which reads the built file `public/rooms/antiq.glb`.

- The two pictures (what is behind walls left out, against everything drawn) differ in 3,632 bytes on the Quest setting, largest step 45, inside the box of columns 859 to 1257 and rows 0 to 230; on the desktop setting in 5,685 bytes, largest step 23, columns 642 to 1279, rows 0 to 637. The same picture taken twice differs in 0 bytes on both. Last lines: "1 rows: 0 the same byte for byte, 0 drawn through a wall and passed (0 bytes), 1 differ otherwise: quest D8b/away" and the same for desktop. The tool asks its lines of sight only up to 400 pixels that differ, so it gave no word on whether the thing is seen or let through.
- **(a) Which piece draws the line: the mesh `antiq_plaster` of Antiquities, and of it the roof strip over the south wall.** Of the 69 things left out at that eye, `rooms / antiq / antiq_plaster` is the only one that changes a byte when it alone is drawn after all, and drawn alone it gives the whole difference (0 bytes left to the picture with everything drawn), on both settings. In the built file the strips over the south wall are four pairs of triangles, each 15 cm wide: at 6.0 m (the lid on the wall) and at 6.3 m (the roof, the lid made once more 0.3 m higher), z 12.85 to 13.0 from x 42.85 to 60.15 and z 13.0 to 13.15 from x 43.0 to 60.15, so 17.15 and 17.3 m long. The line of the strips at 6.3 m, z 13.0, reckoned into the picture from that eye, runs from column 1266 at the top edge (x 49) to column 859, row 232 at its east end (x 60.15): the box of the Quest setting to within 2 pixels.
- **Why it shows over the Staff room's ceiling: not proven; the plainest reading, said as a reading.** The strip stands 8 m further south and 3.3 m higher than that ceiling, on the same lines of sight from the eye; the Staff room's ceiling and roof and the corridor's roof stand before it, and it stands in none of them (no corner of `antiq_plaster` lies south of z 12.85; the Staff room ends at z 10). The half of the strips that lies z 13.0 to 13.15 begins at x 43.0, which is the eye's own x at D8b/away (1 m from door D8 at x 42): one corner of a triangle 17 m long and 15 cm wide lies in the plane through the eye across the view, where a picture has no depth to give it. That fits your numbers (STATED by the Play settings builder): strongest at 42.99, weaker at 43.00 and 43.01, nothing at 43.10. The tool's own head names the same kind ("a very thin face seen edge-on, on software drawing: MEASURED Dec 14, 2026, hall-arch"). I did not measure whether the strip is drawn through the ceiling or throws a shadow of the flashlight on it; the strip faces down (STATED by `src/world/visible.js`), so from below it is drawn. UNKNOWN: whether a Quest 3 or a gaming PC draws it; all of this is software drawing.
- **(b) Whose it is: not a cure in the room; I built nothing.** The strip is in my room's built file, but `antiq.py` does not make it: the lid and the roof over every wall are made by the shared builder `pipeline/blender/room.py` (README, "What is never seen and keeps the moon out"), and every rough room has them. It stands through no ceiling and I found no edge that does not close. As far as I can see the cause lies in how the picture with everything drawn is drawn from an eye that stands in the plane of the strip's end, so it is the Play settings builder's (the shared builder and the drawing). If you want it proven, I can take the same two pictures from eyes at 43.0 with other z and at 44.0: say so.
- **(c) Views of the game that draw every room**, STATED by the head of `src/world/visible.js` and read by me in the code: a setting that does not name `hideUnseen` (the Film setting; it loads no rough room, so no strip of a rough room is in a Film picture, and the capture of the film on that setting draws the grey box of every room: STATED by `config/showcase.json` and the README); a room's reflection picture (the six faces of a cube); a frame in which the moon's shadow map is drawn again; an eye outside the floor plan; the warm-up while the game loads (`src/core/loading.js`, `unseenFacts.test(false)`); and the checks that switch it by hand, `window.__play.unseen.test(false)` (`tools/measure.mjs --same`, `tools/play-seen.mjs`, `tools/play-popin.mjs`). Of those, as I read line 210 of `src/world/visible.js`, only the frame in which the moon's shadow map is drawn again is a picture shown to a player; UNKNOWN to me how often the game draws that map again in play.

## One line per room: what is still a plain block of the game or a plain solid of the map (asked in mail 449)

Read from the six room files, the six records and `data/props.json` on 6a7d364 (Dec 15). MEASURED: in each of the six rooms the record's `own_furniture` holds every piece that `data/map.json` (`furn`) has for the room, so no piece of the map's furniture is left as the shared builder's plain solid. STATED by `data/props.json` and the head of `src/game/things.js`: a noise maker is drawn by the game as a copy of its kind (clang: a pail; clatter: a tray of rods; shatter: a jar), whatever the map calls it. On a night when a shut hiding spot is shut, what boards it up is the game's boxes.

- Restrooms: the stalls (H23) are one closed body with the three doors as a relief 2.8 cm deep, no door opens and nothing is inside (no partitions, no pans); the mirror is a plain pale pane (stand-in); the hand dryer (N32) is the room's plain box with a spout; the bin (N33) is the game's pail. Made: the tap's handle (J12); the water is the game's.
- Security office: the lockers (H22) are one closed body with three door panels in relief, no door opens; the desk has the lit panel where the monitors would stand (no monitor is made); the recorder rack (J11) is a rough set-piece. The chair on wheels (N30) is the game's tray of rods, the mugs (N31) the game's jar; no chair and no kettle or mug is built. Made: the restart button and the recorder's small light.
- Lobby: of the cloakroom rail (H21) only the rail, its posts and foot bars are built; the coats are the game's plain boxes; the fire panel (J10) is blocks (display plate, eight zone lamps, battery box, gong, conduit). The bell (N27) is the game's own bell; the brochure stand (N28) and the donation box (N29) are the game's trays of rods, neither is built. The front doors are the grey-box's flat slab, with two panes cut in the wall behind them for the sky (STATED by `room.py`, windows). Made: the two fire buttons.
- Armour hall: the eleven suits and the knight are stand-ins of plain blocks (the knight a closed block to 1.75 m, the horse below its neck not made); the sentry box (H11) and the tent (H12) have plain standing faces, no door and no flap, and the tent is the wall's plaster, not cloth; swords and helmets in the cases are stand-ins. The rack of halberds (N15), the table of helmets (N16) and the shield (N17) are the game's pails: no rack, table or shield is built. The sensor and reset panel (J6) are rough. Made: the four keys.
- Antiquities: the colossal head, the winged bull, the two jackals, the mummy and what lies in the cases are stand-ins of plain blocks; the relief wall has sunk panels and no carving; the sarcophagus (H17) and the shrine (H18) have plain faces to 1.75 m, no lid and no door; the chamber's two south walls are plain blocks. The amphora (N22) and the pots (N23) are the game's jars on the room's stand and table. Made: the case door and its key (J7).
- Loading dock: the crate with a loose side (H1) is closed all round, its loose side is not shown; the van (H2) has its windows sunk in painted metal, no glass, no door; the pallet jack (N1) and the oil drum (N2) are the game's pails, the crate of bottles (N3) the game's jar: none of the three is built. The roller door is the grey-box's flat slab on the west wall (STATED by `pipeline/blender/room.py`, slabs); of J5 the room has the alarm's station, siren and bracket, rough. Made: the hoist button and the beacon's dome.

Doors and leaves: STATED by `config/rules.json` (`stage.leaf.stands`), leaves stand only at the eight fire doors of the Service corridor, and they are the game's (`public/props/leaf.glb`, not mine; a picture only). Three of those are doors of my rooms: D1 (Loading dock), D10 (Armour hall), D12 (Antiquities). The other doors of my rooms (D6, D20, D21, D22, D23) are open doorways with a frame and no leaf, and the arches have none.

## Pictures

Four, JPG at quality 88, 1600 wide, made by `python3 out/work/r45/sheets.py`. Each looked at three ways (480 wide, full size tile by tile, brightened four times). Only the label bars are drawn on, and the yellow outline in the one tile of picture 4 that says so. All on the Quest setting, flashlight off, in software drawing. The numbers here are MEASURED in the pictures' source files (brightness by Rec. 709, of 255).

1. **`rooms-b-45-1-bench-lamp.jpg`**: my own stills of the packing bench, before and after, the lamp at full size, and the after brightened four times. What is wrong, said plainly:
   - The hood is a plain dark box with no detail and no thickness to see; it reads 7.7 where the bare wall read 13.5 before. It is open above, which the eye at 1.62 m does not see.
   - Under the hood's front edge the scoop's lens shows as a short pale bar: 55 pixels over 150, 22 wide and 4 high, the brightest 189.0; no pixel of the picture is over 200. It is the brightest thing in this view and the kind of mark Brandon sees first.
   - The light on the wall is a wedge with fairly hard, straight edges where the hood's sides cut it, and it ends in a hard line at the bench's top. Brightened four times the wedge is a flat white patch.
   - The bench's top is lit and its legs stay dark; the floor before the bench takes no pool, as meant.
   - Elsewhere: 19,523 pixels read more than 3 lighter and 16,435 more than 3 darker than before (the darker ones: the hood itself and patches of the east wall and of the pallet stack's side, at most 8.7). The mean of the view rose from 20.28 to 20.88. The darkest pixel reads 4.9, not black.
   - Already there before and unchanged: the pale strip along the foot of the west wall at the left edge.
2. **`rooms-b-45-2-H1-6m.jpg`**: the hand-play checker's own picture of the row H1-6m from inside the crate, before (on e1fe076) and after (on the tip 256aed3), as drawn and brightened four times. What is wrong:
   - After, the Statue's body and legs stand dark before the lit wedge and the lit bench; its head and shoulders are above the wedge, before the dark hood and the dark wall, and are no easier to make out than before.
   - White marks, all there before as well: the lens and scoop of the night light over D6 (a pale slanted bar at the left, upper part), the lens of the light over D1, the mouth of the hung light. Brightest pixel 210.3 before and after; 94 pixels over 200 in both; none at 250 or more. These are the carried item "the lens", not chased.
   - The small pale dot at the Statue's middle is the game's own aim dot at the middle of the view (it reads 117.3 in both pictures), not a thing of the room.
   - The new lamp's own lens is behind the Statue in this view. In the checker's second picture, without the Statue (not on the sheet), the hood is a small dark box over the wedge and the lens a thin dim line under it, 71.6 at most: no white bar from inside the crate.
   - The slats of the crate are wide dark bars over a large part of the view, as before.
3. **`rooms-b-45-3-measure-point.jpg`**: my own stills from the room's measure point, before and after, as drawn and brightened four times. The bench and its light are beside and behind this eye, so the lamp is not in the view. What is wrong:
   - The two can hardly be told apart by eye. MEASURED: 20,273 pixels more than 3 lighter (columns 0 to 709, rows 314 to 899: the pallet stack at the lower left, 0.8 m west of the bench's end; whether it takes the lamp's own light past the hood's side or light thrown back by the lit wall and bench I did not measure), 764 more than 3 darker; largest rise 60.8, largest fall 10.2.
   - White marks, there before as well: the lens of the night light over D6 (the slanted white bar at the upper left) and the mouth of the hung light: 116 pixels at 250 or more before, 120 after.
   - The roller door is still the game's flat slab and reads as a plain blue panel when brightened; the van and the crates are plain solids with a pattern. Darkest pixel after 5.0.
4. **`rooms-b-45-4-H2-6m-doorway.jpg`**: the checker's picture of the row H2-6m on the tip, from under the van, for room builder C: as drawn; brightened four times with the doorway D6 outlined in yellow (drawn on; the outline is the whole doorway as reckoned from the map, and the van's underside hides its upper part); the piece about the doorway 2.5 times as large, with and without the Statue. What is wrong:
   - As drawn, nearly the whole view is the dark underside of the van; the Statue is two dark legs in a dark doorway, and only its feet show against the lit floor at the threshold. This is the row that fails.
   - The white square at the middle is the game's aim dot again, enlarged with the piece.
   - Pale bars at the wall's foot left and right of the doorway (the skirting in the light of the lamp over D6) and a pale upright line at the doorway's left side: there before, not chased.

## Open

- **H2-6m fails as before on both settings** (the table above). By your mail 469 no light in the dock is built for it; it is with room builder C as piece 465-1. The facts for the same view are under "H2-6m, for room builder C".
- **H22-6m and H22-listener-6m (Security office)**: nothing built; what I see as the cause is under "449-3". It waits for your ruling.
- **462-1 (the dark line on the Staff room's ceiling)**: nothing built; see "462-1".
- **The hoist button, J5-hoist-lit-1m** (your piece 477-1): FAIL on the desktop setting and ON THE BAR on the Quest setting before this bundle; with it the row passes on both settings in both halves, but not with the 5 in 100 to spare that mail 477 asks (the numbers are under "449-1, the other rows of the room"). I built nothing at the button, and no light stands at a button (your mail 331). Piece 477-1 comes as its own bundle after the Lobby.
- **The new lamp, said plainly** (pictures 1 and 2): the hood is a plain dark box of sheet metal with no detail; under its front edge the scoop's lens shows as a short bright bar when the eye is lower than the hood's foot; the light on the wall is a wedge with fairly hard edges where the hood's sides cut it; the bench's top is lit, its front edge is the brightest line of wood in the room. Rough, not finished.
- **Small changes elsewhere in my own stills**: beside the new light, single patches of the east wall and of the pallet stack's side read up to 9 of 255 darker or lighter than before. STATED by the README (Lamps, the lens): a lamp's place on the light sheet moves the other pieces by parts of a texel. I did not prove that this is the whole cause.
- **The comment in `dock.py`** names 69 squares by 38.0 and 19.42 at the measure point for the hood: those were MEASURED on the try of 2:52 PM, before the hood was made last. The tip's own numbers are the ones in the tables of this mail.
- Not chased, by your word: the pale panel, the keys, the lens, the clips. Carried open items, unchanged: H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel at the dock beacon's bracket; camera 5 darker; camera 9 blocky; the Armour keypad's streak; of `rooms-b-43`: the white pixels at the key "enter", the Security office's pale slab; of `rooms-b-44`: the door leaf of J7 in the dark, the 0.25 m at the case door.
- Draw calls, frame times and the look on a real Quest 3 or a gaming PC: UNKNOWN. All of this is software drawing.
- I judge no fault.

## Next

449-2, the Lobby (H21-6m): measured first on the newest build, then cured in the room; `rooms-b-46`.

Then piece 477-1 (the hoist button of J5 under the flashlight), the Loading dock again, as a bundle of its own: it did not ride with `rooms-b-45`, because it needs a build of the loose shape and the six checks of its own, which would have held this bundle back.

