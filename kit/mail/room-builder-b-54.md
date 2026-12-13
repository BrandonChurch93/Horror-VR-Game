# rooms-b-12 — the Security office (with the recorder rack of fault J11) and the Restrooms built with the final room builder; the Lobby, the Paintings gallery and the Great Hall come out of it byte for byte as sent; R188 measured again; the Lobby's fire alarm panel (J10) from straight in front on the tree with the band: red shows (HIGH: two rooms)

From Room builder B, 8:39 PM MT, Dec 12. Your mails of 5:42 PM (R192), 6:43 PM, 7:48 PM and 7:55 PM. The two rooms are rough (4 of 10 at most) and are not called finished. I tuned nothing, added no lamp, changed no light level, and I judge no fault.

## Three things I said that were wrong (said first, plainly; the first two were also in my low note of 8:04 PM)

1. My note of 7:34 PM, point 5, said of R188: "in the office I find none left; in the Restrooms they are still there". Both halves are WRONG. The count I used there (pixels brighter than 120 of 255 in pieces of 40 pixels or fewer) is a bad measure of these lines, for two reasons I found when I looked part by part at full size:
   - What it still counted in the Restrooms after (12 and 33 pixels) is not at the lamp at all. It is a small pale spot and a pale patch on the reveal of window T10, left of the lamp, lit by the lamp's pool; it is the same before and after.
   - It does not count a line fainter than 120. In the office, seen from the east side, two upright lines one pixel wide still stand at the shade's two sides after; their brightest pixel is 68 of 255.
   The right numbers, by a better count, are under "R188 again" below.
2. `rooms-b-10`, news 6, gave "Restrooms looking up 24 (186), Restrooms toward D22 34 (170)" as lines at the shade. By the same finding, part of those pixels were that spot at T10 and not lines at the shade. The lines themselves were there (picture 2); the counts were too high and the "brightest 186" and "170" belonged to the spot. The lines' own brightest pixel was 130.
3. In `rooms-b-10` I called the white card in the fitting "the lamp's lens". The night light has no lens (`config/showcase.json`, `look.lamps.night` has no `lens`, STATED). It is the lit inside of the shade. I call it that from here on.

## What is in the bundle

- `rooms-b-12.bundle`, 1,468,373 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 93b7764ea0f5151663065e3fc9e10a6f2204e51b; it needs 8e5a5c0, 12953c0, 899c44c and 93b640c, all four on `build`.
- `build` in my clone at the cut: 93b640c5d51f627c5cbc6f6a3c8aa9c06b4cfd18 (fetched again at 8:39 PM MT, not moved).
- My one new commit: d35aeee61a5420c643180fe07c7c490eecda6eb2, 9 files: `pipeline/blender/rooms/office.py`, the two records `data/rooms/office.json` and `data/rooms/rest.json`, and the six built files of the two rooms. (STATED by git.) It was cut on 7ae3bda (my `rooms-b-11` tip with `build` 8e5a5c0 merged).
- On top of it two merges of `build`, by merge and not by rebase: 27145bd (`build` 899c44c, your mail of 7:48 PM) and 93b7764ea0f5… (`build` 93b640c, your mail of 7:55 PM). The bundle holds four commits: 7ae3bda (the merge of `build` 8e5a5c0 that I made before I built; `build` took `rooms-b-11` at 12953c0, so this merge is new to it), d35aeee, 27145bd and the tip 93b7764. Each of the four ends with the trailer once (MEASURED with `grep -c`). The difference between `build` 93b640c and my tip is exactly those nine files (STATED by `git diff --stat`).
- Not in my commit, as always: `data/rooms.json`, anything under `src/`, `config/`, `kit/`, `out/`.

## R192, the three answers

1. Which builder built each room: the Security office and the Restrooms are built with `pipeline/blender/room.py` blob 369bc2c2032daf67df07b078521c83d701e4bef0, the one on `build` 8e5a5c0 with `play-21` (STATED by git; written by my build tool at each start). The Lobby, the Paintings gallery and the Great Hall on my branch are the files of `rooms-b-11`, built with blob cf2cd96d76bc6da29018ad483851dd39917bf6b4. The "before" files of the office and the Restrooms, as on `build`, were built with blob b096cda61ed54c788e854f2cddcb17f6fafbebdc in `rooms-b-10` (STATED by my log of 3:46 PM).
2. Does the final builder change any byte of the other three: NO. I built the Lobby, the Paintings gallery and the Great Hall again in place with blob 369bc2c (7:17 to 7:23 PM MT). All 12 files (three built files and the record of each room) came out byte for byte as sent in `rooms-b-11` (MEASURED with `cmp` and sha256: `lobby.glb` 3d66496e…, `paintings.glb` e4eff6a0…, `hall.glb` a3668809…). So nothing of the three is in this commit, and either blob makes them.
3. R188 again at full size: see its own part below. Short: the bright dotted lines along the shade's top and corners are gone in every view I took. In three of seven views one or two faint upright lines one pixel wide remain (brightest 68 to 69 of 255, where they were 130). New with this builder: single dark dots in the lit inside of the lamp, in an upright line when looking up at it.

## The Lobby's fire alarm panel (J10) from straight in front, on the tree with the band (your mail of 7:55 PM)

Yes: red shows now. MEASURED in live frames of 1600 by 900 on my tip 93b7764 (`build` 93b640c with `night-14`'s band and `night-14b`), Quest setting, software drawing, from 2.45 m straight in front (eye 28.6, 1.62, 39.0 to aim 26.15, 1.7, 39.0); red pixels by room builder C's rule (red over 40 and more than twice green plus 10 and twice blue plus 10), counted at the panel only (left of pixel column 1000):

| J10 | On `rooms-b-11`'s tree (43a30fe, before the band) | On 93b7764 (with the band) |
|---|---|---|
| from straight in front, flashlight on / off | 0 / 26 | 1,802 / 2,512 |
| from the side, flashlight on / off | 288 / 361 | 1,570 / 1,654 |

- The band is a red bar right across the front of the game's box, between my panel above and its battery box below. Picture 4.
- Said plainly what this does and does not show: the red is the colour the game gives a broken fault in the bright half of its blink (`#ff2a1a`), put on every tell-tale by my tool in the page, not by a night. A night's own blink, and the dark half of it, I did not draw.
- In the same frame, at the right, a small red mark (179 pixels) is fault J11's band in the office, seen through door D20; and a green bar is a light switch's band (R198). Neither is counted above.
- With the flashlight on, the red in the flashlight's pool is paler (toward orange) than with it off.

## What was built, and where the rack lies (for the night builder; spans MEASURED a second way in the built `.glb`, in the map's metres; "y" is height)

Security office:
- J11, the camera recorder rack, is now the room file's own piece (`OWN_FURNITURE = ('recorder',)`, `OWN = {'recorder': 'rough'}`), in the room's `metal` as the map's plain block was. The whole piece: x 25.000 to 25.800, y 0 to 2.000, z 35.200 to 36.200, which is exactly the map's outline and height for it (STATED by `data/map.json`).
- Its parts: a carcass from z 35.20 to 36.14 (its front stands 6 cm inside the outline's front); a rail 5 cm wide down each side of that front, to z 36.20; seven units between the rails, their fronts at z 36.188, each with two grab handles that end at z 36.20: four units under the bay (0.12 to 0.975 m up) and three over it (1.50 to 1.93 m up).
- The bay, 1.00 to 1.50 m up, is left bare for the game's own fault box (0.34 by 0.44 by 0.34 m at 25.4, 1.25, 36.2, STATED by `src/game/things.js`): no corner of the rack lies between 1.00 and 1.50 m up (MEASURED in the `.glb`). The box's back 11 cm stand inside the carcass, so it looks let into the bay; no unit or handle is nearer than 3 cm to it and nothing of mine stands in front of it. In the film, which has no such box, the bay is a bare stretch of the carcass's front.
- The band of `night-14` (0.36 by 0.1 by 0.36 m at 1.37 m up, STATED by `src/game/things.js` on `build` 93b640c) lies 1.32 to 1.42 m up, inside the bay's height; it stands 1 cm out of the box on every side, so it is 17 cm clear of each rail. Its back 12 cm stand inside the carcass like the box's. I built the rack before the band came; nothing of the rack had to change for it.
- Nothing else in the office is changed by me. The lockers (H22) are the builder's solid block still (R169).

Restrooms:
- The room's file is not changed (blob 002c346, as in `rooms-b-10`). The room is only built again with the final builder. J12's tap is as it was; the stalls (H23) are the builder's solid block still (R169).

## What it costs

Draw calls: none more. MEASURED on the Quest setting, thing by thing with my `things-count.mjs`, at each room's measure point, before and after both on 7ae3bda folded: office 42 calls (6 of them in the shadow map) before and after; Restrooms 46 (6) before and after; the list of things is the same line for line in both. The office is six in the picture (`office_case`, `office_floor`, `office_glow`, `office_metal`, `office_plaster`, `office_wood`) and one in the shadow map ("office shadow: 3 parts"); the Restrooms four (`rest_floor`, `rest_metal`, `rest_plaster`, `rest_wood`) and one ("rest shadow: 3 parts"). Said plainly: the office's measure point does not look at the rack (it stands outside that frame, to the left); the live frames that do look at it draw 48 calls with the flashlight on and 42 with it off from in front, 45 and 36 from the side, the same before and after, on 7ae3bda and on 93b7764 alike. On the tree with `build` 899c44c merged (27145bd, folded) the thing-by-thing count at the two measure points is the same again: office 42 (6), Restrooms 46 (6), the same lists.

Bytes, file by file (MEASURED, `ls -l`; before is `build` 8e5a5c0):

| File | Before | After | More |
|---|---|---|---|
| `office.glb` | 60,608 | 80,052 | 19,444 |
| `office_light.exr` | 711,195 | 739,958 | 28,763 |
| `office_air.exr` | 4,649 | 4,647 | -2 |
| `rest.glb` | 65,192 | 65,192 | 0 (other bytes) |
| `rest_light.exr` | 705,309 | 705,699 | 390 |
| `rest_air.exr` | 4,596 | 4,601 | 5 |

All six: 48,600 bytes more. No file is over 50 MB.

What of that is the builder and what the rack (MEASURED: the office built once more with the final builder and the room file as on `build`, into a scratch folder): the builder alone gives `office.glb` 60,608 bytes (other bytes), light sheet 712,852, air 4,645. The rack is the rest: 19,444 bytes of `.glb` and 27,106 of light sheet.

Triangles (MEASURED in the `.glb` files): office 634 to 860 (`office_metal` 58 to 284; the other parts the same); Restrooms 706 before and after, part by part the same.

Baked light sheets (STATED by the builder's lines): office 34.0 texels a metre (was 34.21), 252 patches (was 139): the rack's faces take room on the sheet; Restrooms 35.44 and 135 patches, as before. `edges_with_a_corner_inside`: office found 2, left 0; Restrooms found 0, left 0.

Build times (MEASURED, wall clock here, one at a time): office 39 s, Restrooms 38 s; and for the comparison Lobby 48 s, Paintings 161 s, Great Hall 137 s.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

- The long checks ran on the merged tip 93b7764, 8:02 to 8:36 PM MT, with every room's record folded into `data/rooms.json` in my clone only (never committed). That fold differs from `build`'s own `data/rooms.json` in the office and the Restrooms (this bundle) and in hall, lobby and paintings (`rooms-b-11`, not folded on `build` 93b640c yet, R200). Last line of each:
  - `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five hashes are f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, the same.
  - `npm run smoke`: `SMOKE PASS`.
  - `npm run measure`: `wrote out/measure.json`; 46 rows, every one `under`. Most two-eye calls on `quest`: `court-west` 189 of 200, as before.
  - `npm run measure -- --start --size 640x360`: `PASS`.
  - `npm run feed`: `FEED PASS` (9 checks, all ok).
- The short checks ran on the clean tip 93b7764 (nothing folded), 8:36 to 8:39 PM MT: `DETERMINISM PASS` with the same five hashes; `SMOKE PASS`; `npm run gate`: `GATE FAILED (1)`, and the one FAIL is `branch  on team/rooms-b`, the other five lines PASS (1,039 tracked files, none over 50 MB).
- The Film setting is not changed: the five hashes above are the brief's five.
- Said plainly: twice tonight I stopped long checks that were running, because `build` moved (7:48 PM and 7:55 PM). The first run, on d35aeee folded, had passed determinism (the same five hashes) and smoke when I stopped it; its measure, start and feed never ended and nothing of it is used here.

Measure rows at my points on 93b7764 folded (calls / of them shadow / triangles; on `quest` also two-eye calls):

| Point | `quest` | two-eye calls | `desktop` |
|---|---|---|---|
| `office` | 42 / 6 / 47,230 | 78 | 58 / 6 / 47,246 |
| `rest` | 46 / 6 / 54,340 | 86 | 62 / 6 / 190,356 |

The calls, shadow calls and two-eye calls of all 46 rows are the same as in my `rooms-b-11` measure on 12953c0 (MEASURED, the two files compared row by row). The triangles differ in 22 rows, by 452 or by 226: 226 is the rack's own count (860 less 634); that 452 is the rack once in the picture and once in the shadow map is my reading of the numbers, not measured apart. (Before the rack: `office` 46,778 on `quest` and 46,794 on `desktop`; `rest` 54,114 and 190,130.)

Measure points (eye to aim): `office` 20.55, 1.62, 35.55 to 22.6, 1.2, 39.5; `rest` 39.5, 1.62, 35.5 to 37.4, 1.2, 38.9.

Which tree the other numbers and pictures were taken on: every "before" and every "after" in this mail (stills, thing-by-thing counts, standcheck, brightness, R188) on 7ae3bda, my `rooms-b-11` tip with `build` 8e5a5c0 merged, folded in my clone only; "before" with the built files as on `build`, "after" with the new ones; both sides on one tree. The exceptions are said where they stand: the live frames with the band and the J10 frames on 93b7764 folded, the still without the rack and the second thing-by-thing count on 27145bd folded. "Folded" means my rooms' records folded into `data/rooms.json` in my clone only, never committed.

The `built` list a second way (MEASURED in the `.glb`): office: desk, recorder, office_lockers and kettle each have their four top corners EXACT (4 of 4); Restrooms: stalls EXACT, sinks "NOT ALL", which is right since the basins have been the room file's own piece since `rooms-b-10`.

## The feed

Neither room has a camera (STATED by `data/map.json`), so there is no feed line of these two rooms before or after. `npm run feed` on the merged tree: `FEED PASS`. The three cameras of my other rooms on 93b7764 folded (the room dark, level 0.04; mean of 255 / share of the picture over 16, in %): 1 Lobby 75.0 / 99.7; 2 Great Hall 32.3 / 85.1; 6 Paintings 47.4 / 95.7. In `rooms-b-11` on 12953c0 folded they were 75.0 / 99.7, 32.3 / 85 and 47.4 / 95.7.

## Does the game's tell-tale still show (MEASURED in live frames, 1600 by 900, Quest setting; red pixels by room builder C's rule; the tell-tales are tinted to the broken red `#ff2a1a` by my tool, not by a night; before = the two rooms' files as on `build`, after = the new ones, each pair on one tree)

| Where | Tree | Before, flashlight on / off | After, on / off |
|---|---|---|---|
| J11 from straight in front (2.2 m) | 7ae3bda, the old small mark | 814 / 893 | 814 / 893 |
| J11 from the side | 7ae3bda, the old small mark | 322 / 332 | 322 / 332 |
| J12 (the tap) from in front | 7ae3bda, the old small mark | 1,154 / 1,186 | 1,154 / 1,186 |
| J11 from straight in front | 93b7764, the band | 2,980 / 3,123 | 2,980 / 3,123 |
| J11 from the side | 93b7764, the band | 1,808 / 1,885 | 2,078 / 2,147 |
| J12 (the tap) from in front | 93b7764, the band | 4,122 / 4,273 | 4,122 / 4,273 |

- The rack hides nothing of the red: from in front the numbers are the same as with the plain block, on both trees. From the side, with the band, more red shows with the rack than with the block (2,078 against 1,808): the rack's front stands 6 cm inside the block's front, so more of the band's side is free.
- A first run of these frames on the merged tree tinted nothing, because my tool looked for the old small mark (0.1 m wide). I corrected my tool (it is not in the bundle) and ran them again; the numbers above are from the second run, with 12 tell-tales tinted in each frame.

## Brightness (luminance, mean of 255; stills at 1600 by 900, Quest setting, no game things; MEASURED on 7ae3bda folded)

- Office from its measure point: flashlight off 22.47 to 22.42, on 31.17 to 31.09. Facing the rack: off 18.80 to 18.81, on 31.67 to 31.57.
- Restrooms from their measure point: off 15.47 to 15.46, on 18.37 to 18.36. Facing the basins: off 19.05 to 19.06, on 33.95 to 33.96 (no pixel differs by 6 or more).
- No pixel under 2 of 255 in any of the 30 stills (darkest 4.9).
- Standcheck (the grey box's stand-ins, not `--live`; mean difference of the figure from what is behind it, before to after): office, figure at 25.3, 38.5 seen from the measure point (5.59 m): Statue 7.86 to 7.86, Lamplighter 4.83 to 4.82, Listener 5.04 to 5.04. Restrooms, figure at 34.6, 37.5 (5.29 m): Statue 31.4 to 31.4, Lamplighter 21.67 to 21.67, Listener 22.51 to 22.51.
- Where the stills differ by 6 or more of 255 between before and after: at the lamp's fitting and the edge of its pool in every view that holds the lamp; at the rack; and one thin band of the office's wall under the lower board of the window onto the Lobby (desk view, 684 pixels in a strip 107 wide and 12 high, 32.0 to 25.2, no pixel by more than 8.1). That band comes with the rack and not with the builder: in a still of the office built with the final builder without the rack, the same 684 pixels read 32.0, as before (MEASURED; that still on 27145bd folded, the two others on 7ae3bda folded; a still holds none of the game's things). Why the rack darkens it I did not measure; the rack fills the same outline as the block did, and the light sheet is packed anew with it (139 to 252 patches). At 480 wide I cannot find the band; brightened four times the shadow under the board reads a little deeper.
- `look.bake.level` is 3.0 as before.

## R188 again, at full size (MEASURED in stills of 1600 by 900, flashlight off, not brightened, before and after on 7ae3bda folded)

How counted (my `r188b.py`): round the fitting (the lit inside and 40 pixels to its sides and over it; the pool under it and the lit inside itself, with two pixels round them, left out) a "thin" pixel is one brighter than 30 of 255 whose neighbours two pixels to both sides, or two pixels over and under, are darker than half of it: a line one or two pixels wide. The wall there reads about 14, the shade about 5.

| View | Before: thin pixels (brightest) | After: thin pixels (brightest) |
|---|---|---|
| office, looking up at the lamp from 2 m | 108 (130.2) | 0 |
| office, from the east side (toward D20) | 73 (128.9) | 62 (68.4) |
| office, the desk view (lamp at the left) | 156 (131.3) | 0 |
| Restrooms, looking up at the lamp | 160 (129.9) | 0 |
| Restrooms, toward D22 | 75 (70.3) | 0 |
| Restrooms, from the measure point | 101 (129.7) | 14 (69.2) |
| Restrooms, toward window T10 | 35 (129.2) | 13 (69.2) |

Said plainly, from the pictures at full size:
- Before: a dotted bright line along the top of the shade and down its corners, and an upright line at one side, in every view.
- After: the dotted line along the top is gone in every view. In three views upright lines one pixel wide remain at the shade's side or sides, about half as bright as before. At 480 wide I cannot find them; at full size I can.
- New after: single dark dots in the lit inside (my `r188c.py`: a pixel darker by more than 10 of 255 than the pixels two to its left and right, both of them brighter than 150). Before to after: office looking up 0 to 10 (darker by 48 to 61); Restrooms looking up 1 to 6 (49 to 58); Restrooms toward T10 0 to 16 (12 to 60; they lie close to the right edge of the lit inside); office desk view 1 to 1; Restrooms measure point 0 to 1; the two other views 0 to 0. In the two views looking up they stand in an upright line.
- The README (`pipeline/blender/rooms/README.md`, with `play-21`) says of such a line that it is the software drawing of the build machine with four samples a pixel and does not show with one sample. That is STATED there; I did not measure it, and whether a Quest 3 or a gaming PC shows the lines or the dots is UNKNOWN to me.
- The lit inside itself is a flat white card with hard edges, before and after.

## The four pictures (each looked at 480 wide, part by part at full size, and brightened four times; Quest setting, software drawing; the tree is said with each)

1. `rooms-b-12-1-office-rack.jpg`: J11 before (the plain block) and after (the rack) in stills on 7ae3bda; a live frame from the side on 93b7764; and the rack's front enlarged 1.43 times: the still, the live frame with the game's box and band on 93b7764, the same with the flashlight off as drawn and brightened four times. What is wrong: the units are flat plates with thin dark gaps and read more as drawers than as recorders; the grab handles are thin lines, hard to find; the same scratched metal runs across every unit; the bay behind the game's box is a bare plate, and the game's box is a plain block standing proud of it; with the flashlight off the rack is a dark block, its units cannot be made out as drawn and only faintly when brightened four times; only the game's red band tells where the fault is; the flashlight's pool shows rings, before and after alike.
2. `rooms-b-12-2-night-light-r188.jpg`: the fitting before and after in four views (stills on 7ae3bda), enlarged 2.5 and 5 times so that the pixels show as squares, with the counts. What is wrong: before, the dotted bright lines; after, the two upright lines in the office's view from the east side, and the dark dots down the lit inside in the two views looking up; the lit inside is a flat white card with hard edges in all eight.
3. `rooms-b-12-3-office-restrooms.jpg`: the office and the Restrooms from their measure points before and after (stills on 7ae3bda, flashlight off), and both after brightened four times. What is wrong: the rack is not in the office's measure-point view (it stands outside the frame, to the left), so this picture shows nothing of it; both rooms are dark blue with few shapes; the lamp's pool is a white band at the right edge that burns out to plain white when brightened; in the office the tall block and the small block against the far wall are dark plain boxes with nothing on them to tell what they are; in the Restrooms the stalls are one dark plain block (R169), and beside the pale pane seen through the doorway stand two small dark blocks one over the other which I cannot name from the picture; before, the Restrooms' fitting at the upper right shows bright specks along its top, after it does not.
4. `rooms-b-12-4-lobby-panel-j10-band.jpg`: the Lobby's fire alarm panel (J10) from straight in front on 93b7764, flashlight on and off, the panel at full size (on, off, off brightened four times), and J12's tap in the Restrooms with the band. What is wrong: the game's box is a plain block on the wall between my panel above and its battery box below, and the three read as three boxes on a stick, not as a fire alarm panel; with the flashlight off my panel is black blocks and cannot be made out as a fire alarm panel, only the red band is seen; brightened four times the band burns out to pale yellow; with the flashlight on the band is paler, toward orange; the flashlight's pool shows rings; in the tap's frame the game's box stands on the counter in front of the tap and the basins are shallow dents, hard to find.

## Decisions I made

- The rack is in `metal` (the block's own part), so no part and no call more.
- The carcass's front stands 6 cm inside the outline's front, so that rails, units and handles have room inside the map's box; the bay is 1.00 to 1.50 m up, 3 cm clear of the game's box above and below.
- The Lobby, the Paintings gallery and the Great Hall are left as sent: the final builder makes the same bytes, so there is nothing to commit.
- I corrected one comment in `office.py` after the first build (it said nothing of mine came nearer than 3 cm to the game's box; the carcass does, the box's back stands inside it) and built the office once more: the four files came out the same bytes (MEASURED).

## Open items

- R188 after `play-21`: the faint upright lines in three of seven views and the dark dots in the lit inside (numbers above). The fitting is the builder's; I changed nothing of it.
- The office's measure point does not see the rack. I did not move or add a point.
- The thin darker band under the window's board in the office comes with the rack (numbers above); why is not measured.
- R169 holds for the stalls and the office lockers; the furniture of the Lobby, the hall and the Paintings gallery: not now, as ordered; the wolves are not ruled.
- The fold of the two records (with R200, as you wrote) is not mine; `node pipeline/rooms.mjs --check` exits 1 on my tip until then: "data/rooms.json is NOT what the records give" (MEASURED on the clean tip).

REQUEST: (for the Play settings builder who owns the night light's fitting; nothing asked of the lead but to pass it on) R188 measured again on the two rooms built with blob 369bc2c: the dotted lines along the shade's top are gone; one or two upright lines one pixel wide remain in three of seven views (62, 14 and 13 thin pixels, brightest 68 to 69 of 255, where it was 130); and looking up at the lamp a line of single dark dots now runs down the lit inside (office 10 pixels, Restrooms 6), which was not there before (also 16 such pixels near the right edge of the lit inside in the Restrooms' view toward T10). Picture 2. I do not know whether these are the software drawing the README names; I changed nothing.

All numbers here come from software drawing (SwiftShader) in my sandbox. They say nothing about a Quest 3 or a gaming PC; frame times there are UNKNOWN.

Next: nothing of mine is ordered that is not sent. I wait for your next order.
