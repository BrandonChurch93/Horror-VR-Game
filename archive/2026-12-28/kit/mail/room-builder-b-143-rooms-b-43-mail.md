# rooms-b-43 (HIGH), Room builder B: R357, the four keys of J6 (Armour hall) and the restart button of J11 (Security office), found from 1 m while the fault is on, flashlight off and on, both settings

Written 7:53 AM MT, Dec 15. Every number here is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- `rooms-b-43.bundle`: `git bundle create rooms-b-43.bundle origin/build..team/rooms-b`, verified with `git bundle verify`.
- Tip **3adc3ec** ("Armour hall: the four keys of J6 lean forward (R357, try 3)", 6:35 AM; try 3) stands on 0da2b41, my merge of `build` 57a3e01 into my two earlier commits of this request: e731cb5 ("Armour hall and Security office, rough: the four keys of the reset panel and the recorder's restart button stand before their fault's red mark (R357)", 5:21 AM; try 1) and 96b4bfa ("Armour hall and Security office, rough: the four keys the hand presses and the restart button are black against their fault's red mark, for the flashlight too (R357)", 5:46 AM; try 2). They stand on 0053f8b, the tip of `rooms-b-42`, which is on `build`. Every commit carries the trailer once. The bundle holds these four commits and nothing else.
- **Which build it holds: 57a3e01.** The reading I took: your mail 409 (5:52 AM MT) says of build 57a3e01 "Take that as the base of what you send next"; it is later than your mail 391 (do not merge the new tip first), and my six checks had not begun when it came (the run of the rows was eight minutes old). So I stopped the run, merged 57a3e01, built again and began anew: every check and every row of the tip below is of a tree that holds that merge. If `build` moved after that, it is not merged (mail 391). When I looked last (7:04 AM, a fetch that moves nothing in my clone) `build` on GitHub was 6ef84d7; between 57a3e01 and 6ef84d7 0 files of my rooms differ, and each is, on 6ef84d7, byte for byte what one of my own commits has: no file of mine was changed there by anyone else. `pipeline/blender/room.py` is the same blob there.
- No file of mine was changed on `build` 57a3e01 by anyone else: against my commit 9c79f6d of `rooms-b-42` every file of my six rooms (30 files) and `data/props.json` are the same there.
- The 16 files of R357 (the tip against `build` 57a3e01, and no other file; the same 16 as the first two commits against 0053f8b): `data/props.json`, `data/rooms/armour.json`, `data/rooms/office.json`, `pipeline/blender/rooms/armour.py`, `pipeline/blender/rooms/office.py`, `public/props/recorder_restart.glb`, `public/props/reset_key_1.glb`, `public/props/reset_key_5.glb`, `public/props/reset_key_9.glb`, `public/props/reset_key_enter.glb`, `public/rooms/armour.glb`, `public/rooms/armour_air.exr`, `public/rooms/armour_light.exr`, `public/rooms/office.glb`, `public/rooms/office_air.exr`, `public/rooms/office_light.exr`. The commit of try 3 changes 7 of them: `data/props.json`, `data/rooms/armour.json`, `pipeline/blender/rooms/armour.py`, `public/props/reset_key_1.glb`, `public/props/reset_key_5.glb`, `public/props/reset_key_9.glb`, `public/props/reset_key_enter.glb`.
- No lamp, no glow, no new part, no new material, no new piece; no outline and no opening of a piece changes. `look.bake.level` is 3.0 and `config/showcase.json` is the build's. `pipeline/blender/room.py` is blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf, the same on `build` 57a3e01, on 0053f8b and on the tip.

## Records that change (for the fold)

**`data/rooms/armour.json` and `data/rooms/office.json`**, and no other room record of this request (the Lobby's of `rooms-b-42` is on `build` and still waits for its fold, R361). In each, the line of its fault in `own_things` (the tell-tale and the grips) and the bytes and sums of the built files:

`data/rooms/armour.json` (Armour hall, J6):

- `air.bytes`: 63795 then, 63797 now
- `air.room_sha256`: b9b980d43a392f9c… then, 9b058f7ca320af2b… now
- `air.sha256`: 4c82aad87877c381… then, fa7b5a9c2e692d70… now
- `light.bytes`: 1007985 then, 1007814 now
- `light.room_sha256`: b9b980d43a392f9c… then, 9b058f7ca320af2b… now
- `light.sha256`: 5a272aae41e41230… then, 2beceb65ae73c7f4… now
- `own_things[2].move[0].grip[2]`: 0.005 then, 0.026 now
- `own_things[2].move[1].grip[2]`: 0.005 then, 0.026 now
- `own_things[2].move[2].grip[2]`: 0.005 then, 0.026 now
- `own_things[2].move[3].grip[2]`: 0.005 then, 0.026 now
- `own_things[2].tell[0]`: 0.21 then, 0.214 now
- `own_things[2].tell[1]`: 1.37 then, 1.25 now
- `sha256`: b9b980d43a392f9c… then, 9b058f7ca320af2b… now

`data/rooms/office.json` (Security office, J11):

- `air.bytes`: 4697 then, 4700 now
- `air.room_sha256`: 1599f7f7622d56a3… then, 5f5b76b91a7100d4… now
- `air.sha256`: e242d11e9a6c8d30… then, 23128e2a6f3b1b0b… now
- `light.bytes`: 785952 then, 786253 now
- `light.room_sha256`: 1599f7f7622d56a3… then, 5f5b76b91a7100d4… now
- `light.sha256`: 41c31edc32aa8928… then, 228b6fbde713aa44… now
- `own_things[1].move[0].grip[2]`: 0.005 then, 0.02 now
- `own_things[1].tell[0]`: 25.4 then, 25.365 now
- `own_things[1].tell[1]`: 1.37 then, 1.25 now
- `own_things[1].tell[2]`: 36.188 then, 36.18 now
- `sha256`: 1599f7f7622d56a3… then, 5f5b76b91a7100d4… now

`data/props.json` (the exception of your mail 221: a loose thing's own entry), the entries `recorder_lamp`, `recorder_restart`, `reset_key_1`, `reset_key_5`, `reset_key_9`, `reset_key_enter`:

- `recorder_lamp.place[0].z`: 36.188 then, 36.18 now
- `recorder_restart.box[0][0]`: -0.007 then, -0.012 now
- `recorder_restart.box[0][1]`: -0.007 then, -0.012 now
- `recorder_restart.box[1][0]`: 0.007 then, 0.012 now
- `recorder_restart.box[1][1]`: 0.007 then, 0.012 now
- `recorder_restart.box[1][2]`: 0.005 then, 0.02 now
- `recorder_restart.parts[0]`: cap__metal then, cap__print now
- `recorder_restart.place[0].z`: 36.188 then, 36.18 now
- `recorder_restart.sha256`: fec4f0a5bc391a8f… then, 5d0341dc63aebafc… now
- `reset_key_1.box[0][2]`: -0.003 then, -0.015 now
- `reset_key_1.box[1][2]`: 0.005 then, 0.032 now
- `reset_key_1.parts[0]`: key__metal then, key__print now
- `reset_key_1.place[0].y`: 1.283 then, 1.262 now
- `reset_key_1.place[0].z`: 23.322 then, 23.35 now
- `reset_key_1.sha256`: fb86e5de646a9777… then, 8b6ea14451dccd19… now
- `reset_key_5.box[0][2]`: -0.003 then, -0.015 now
- `reset_key_5.box[1][2]`: 0.005 then, 0.032 now
- `reset_key_5.parts[0]`: key__metal then, key__print now
- `reset_key_5.place[0].y`: 1.261 then, 1.262 now
- `reset_key_5.place[0].z`: 23.3 then, 23.27 now
- `reset_key_5.sha256`: 5fd96f3e1050e0dd… then, 9c6fa787ea8153b5… now
- `reset_key_9.box[0][2]`: -0.003 then, -0.015 now
- `reset_key_9.box[1][2]`: 0.005 then, 0.032 now
- `reset_key_9.parts[0]`: key__metal then, key__print now
- `reset_key_9.place[0].y`: 1.239 then, 1.238 now
- `reset_key_9.place[0].z`: 23.278 then, 23.31 now
- `reset_key_9.sha256`: c846e4b6b15ee50f… then, 65a3779e03d541c3… now
- `reset_key_enter.box[0][2]`: -0.003 then, -0.015 now
- `reset_key_enter.box[1][2]`: 0.005 then, 0.032 now
- `reset_key_enter.parts[0]`: key__metal then, key__print now
- `reset_key_enter.place[0].y`: 1.217 then, 1.238 now
- `reset_key_enter.place[0].z`: 23.278 then, 23.25 now
- `reset_key_enter.sha256`: 7089a8d92987ab6e… then, 46e2e7969e69ac2a… now

- REQUEST: Play settings builder: fold the records of the Armour hall and of the Security office into `data/rooms.json`. The tell-tales of J6 and J11 are read from there: until the fold the game draws each mark at its old place, 12 cm over the parts, and the black parts, which come from `data/props.json`, stand under it in the dark as unseen as before.
- REQUEST: hand-play checker: measure J6 and J11 again when the bundle and the fold are on `build`, with its own run, on both settings, and the views from inside the hides H11, H12 (Armour hall) and H22 (Security office).

## The reading I took, and what is built

R357: "the five parts are to be found from 1 m while the fault is on, with the flashlight off and with it on, on both settings, by the checker's bar. The way is yours. … under the flashlight each part needs a tone or a relief of its own against its plate."

- STATED from reading `src/game/things.js` on `build` 57a3e01: the night's tell-tale of a listed fault is a flat mark 12 cm wide, 5 cm high and 1.2 cm thick that glows red and blinks. It throws no light on a plate or a part. So in the dark a part can be seen only **against** it, as the two buttons of the Lobby are since R349. That is the reading I took.
- **Armour hall, J6.** The tell-tale comes down from 1.37 m to 1.25 m (the height of the map's point of the fault) onto the keypad plate's face, and all twelve keys stand before it. For that the keypad is laid out anew: 2 rows of 6 keys in place of four rows of three, because the mark is 5 cm high and four rows of 16 mm keys do not fit before it. A key is 16 mm square, 20 mm from middle to middle along a row, 24 mm from row to row. The eight keys of the room's file have a flat face 20 mm before the keypad plate (5 mm until now), which is 8 mm before the mark's face. The four keys the hand presses lean forward (try 3, below): the bottom edge of the face stands 20 mm and the top edge 32 mm before the plate, so the face is 8 mm or more before the mark's face (6 mm or more pressed home). The keypad plate is 14 by 7 cm in place of 9 by 11 cm. The rows stand for 1 2 3 4 5 6 and 7 8 9 0, a spare key, enter. The four keys of the job: key "1" in row 1, place 1 of 6 from the left, at height 1.262 m, z 23.35; key "5" in row 1, place 5 of 6 from the left, at height 1.262 m, z 23.27; key "9" in row 2, place 3 of 6 from the left, at height 1.238 m, z 23.31; key "enter" in row 2, place 6 of 6 from the left, at height 1.238 m, z 23.25.
- **Security office, J11.** The tell-tale comes down from 1.37 m to 1.25 m onto the recorder's front, behind the restart button; its middle is 3.5 cm to the left of the button, so that its right end stays 1.5 cm clear of the small light `recorder_lamp` (which is dark while the fault is on and is not moved along the rack). The cap is 24 mm square in place of 14 mm and its face stands 20 mm before the recorder's front (5 mm until now). For that the recorder's own front stands at z 36.18 in place of 36.188, 8 mm behind the fronts of the rack's other units, so that the cap ends at the map's outline of the rack (36.2) and not before it. `recorder_lamp` goes back with the front (its place in `data/props.json`, z only); its file holds.
- **Try 1 (commit e731cb5): grey caps, the room's painted metal, as in the Lobby. It failed under the flashlight.** My run of the checker's check on e731cb5, desktop setting only: "PLAY FAIL: 8 pass, 2 fail". All five rows with the flashlight off passed. With it on, key "enter" and key "9" failed: key "enter" 16 of its 36 pixels over 12 of 255 (half is asked), mean 18.6, the part 142.3 of 255 and what is behind it 144.3; key "9" 16 of its 36 pixels over 12 of 255 (half is asked), mean 17.8, the part 140.8 of 255 and what is behind it 144.7. Both pictures fell in the bright half of the mark's blink (t = 42.5 s): there a grey cap under the flashlight is as bright as the bright red mark behind it. The two keys that passed with the flashlight on had their pictures in the dim half (t = 42.25 s). I stopped the run there and did not run the Quest setting on try 1.
- **Try 2 (commit 96b4bfa, in the merge 0da2b41): the five parts black, with flat faces. It failed under the flashlight in the dim half.** "A tone of its own against its plate", as R357 says: they take the loose shapes' surface `print`, which is in `data/materials.json` already (props: {"tint": "#0c0b0a", "gain": 1.0, "rough": 0.7, "metal": 0.0}; STATED from that file: it is the print of the wet-floor sign) and is listed in `NO_SHADOW` in `src/world/props.js`. Nothing is added to the materials and no file outside mine is touched. My run of the checker's check on 0da2b41, desktop setting only: "PLAY FAIL: 8 pass, 2 fail". All five rows with the flashlight off passed. With it on, key "1" and key "5" failed: key "1" 16 of its 42 pixels over 12 of 255 (half is asked), mean 17, the part 80.6 of 255 and what is behind it 92.3; key "5" 16 of its 42 pixels over 12 of 255 (half is asked), mean 16.8, the part 80.7 of 255 and what is behind it 92.4. Both pictures fell in the dim half of the blink (t = 42.25 s). The keys whose pictures fell in the bright half passed there (key "enter" 36 of 36, t = 42.5 s; key "9" 36 of 36, t = 42.5 s).
- **Why the flat black key failed, MEASURED on the pictures of that run** (`out/work/r43/dot.py`, my own script; beside each number the range over the keys named). (1) The flat face looks straight at the flashlight and shines back. Beside the aiming dot, the keys that failed (key1, key5) measure, from the tenth to the ninetieth part of their pixels, 51.0 to 87.7 and 50.6 to 83.3 of 255, and the dim mark behind them 66.3 to 96.6 and 66.3 to 97.0; the mean difference there is 12.4. (2) The game draws a pale aiming dot in the middle of the picture, on the part the eyes are on, in both pictures of a pair. Of a key's 36 to 42 own pixels 10 to 12 lie under it. Under the dot the mean difference is 10.0 to 10.3 with the flashlight on (the two that failed) and 9.3 to 10.9 with it off (all four); beside it 12.4 and 15.3 to 18.8. With the flashlight off none of the pixels under the dot is over 12, on all four keys. So in the dim half a key cannot count more than its pixels beside the dot, and their difference is bounded by the dim mark's own level (24.6 to 31.4 and 24.8 to 31.4 of 255 behind the keys in the dark). The dot and the mark's levels are the game's, not mine; I say it so that the thin margins below are understood. My note of 6:30 AM said the dot covers 12 to 16 pixels of a key; by this script it is 10 to 12.
- **Try 3 (the tip 3adc3ec): the four keys lean forward.** "A relief of its own", as R357 says. The four keys the hand presses stay black, one part each, four bodies and four draw calls. Each is a cap 16 mm wide whose face leans forward and looks down by about 37 degrees: its bottom edge stands 20 mm before the keypad plate, as the faces of the eight grey keys do, its top edge 32 mm. The flashlight of one who stands before the panel then shines off the face downward and not back. MEASURED in quick stills of mine before the commit (`npm run still -- --take spot`, desktop setting, flashlight on, the eye 1 m before key "1" at 1.62 m; neither the mark nor the aiming dot is in such a still, and the key's file is the tip's): the key's pixels (54 and 54 of them, edges with it) measure 27.9 of 255 in the mean with the flat face and 19.8 with the leaning one. The restart button of J11 is left as in try 2, black with a flat face: it passed there. The grip of each key (`move[].grip` in the record) is the middle of the leaning face, 26 mm before the plate (20 mm in try 2). No new part, no new material, no outline of a piece changed: a key is a loose shape of its own.
- The room files stop the build if this does not hold (`assert` in `sensor()` and `recorder()`): every key and the cap wholly before the mark and inside its outline; pressed home a face still more than 4 mm before the mark's; the mark's size as the game has it; the tell-tale at the height of the map's point; button, lens and mark inside the map's outline of the rack.
- What it costs, plainly. STATED from the sizes: the twelve keys hide 51 in 100 of the mark's face in the Armour hall; the restart cap hides 10 in 100 of its mark. The tell-tale no longer stands over the parts but behind them. The keypad is no longer the 3 by 4 keypad of a true alarm panel. The four keys of the job stand out from the other eight by tone and shape (for a ruling, below).

## Needs a ruling

1. **The four keys the hand presses are black and lean forward; the other eight keys are the room's grey painted metal, flat.** Under the flashlight the four are told from the eight at a glance, by tone and by shape (their top edges stand 12 mm further out). Your mail 316 says "add no tell-tale of your own": I add none on purpose, but the tone R357 asks for does the work of one. The eight are in the room's file and have no surface of the loose shapes; making them black too would need a black in the room's materials, which is not mine to add. If the four are not to stand out, say so and say which way.
2. **The Lobby's two fire buttons (R349, `rooms-b-42`) are grey caps of the same kind as try 1.** By what try 1 measured here, they may fail under the flashlight in the bright half of the blink. UNKNOWN: I did not measure the Lobby in the bright half; the checker does (your mail 406). If you rule that the bright half counts, the black of this bundle is the cure I can offer for the two buttons (two loose files and two entries of `data/props.json`, the room's files untouched), with a leaning face if the measure asks for it, as it did for the keys here; I can put it into the bundle of R363 and R364. I do not do it without your word.
3. **The keypad laid out anew** (two rows of six) is a change of a built thing for the sake of the mark's size. If the 3 by 4 keypad is to stay, the mark has to be higher than 5 cm for this fault, which is the night builder's number, not mine.

## Before and after: the hand-play checker's own check, run by me

`npm run play -- --only buttons --who J6,J11 --tier <setting> --to <file> --shots` (`tools/play-buttons.mjs` as it is in my tree; kept out of the record with `--to`), the records folded in my clone only, 960 by 540. Before on 0053f8b, the tip of `rooms-b-42` (the game of build 0dc5b6d; 4:49:16 AM to 5:15:08 AM MT); on the tip 3adc3ec (the game of build 57a3e01; 6:35:36 AM to 7:00:30 AM MT). So between before and after the game moved too, not only my rooms; the checker's three tries on newer games gave the same "0 pass, 10 fail" on the desktop setting (its check-117). Last lines: before desktop "PLAY FAIL: 0 pass, 10 fail", Quest "PLAY FAIL: 0 pass, 10 fail"; **tip desktop "PLAY PASS: 10 pass, 0 fail", Quest "PLAY PASS: 10 pass, 0 fail"**.

The checker's bar, STATED from its own file: "mine, not the kit's: the picture as drawn and the same instant with the part left out are compared pixel by pixel by brightness (Rec. 709 weights); the part's own pixels are those that differ by more than 2 of 255 with the flashlight on; made out with the flashlight off: half of its own pixels or more differ by more than 12 of 255, and those differ by 16 or more in the mean". Its line is the one at 1 m; from the fault's own stand on the map it gives the same measure and no line.

| Tree | Setting | Part | Flashlight | 1 m: its own pixels | 1 m: pixels over 12 of 255 | 1 m: mean difference of those | 1 m: the part, what is behind it (brightness of 255) | 1 m: the checker's line | From the fault's stand: its own pixels | Stand: pixels over 12 | Stand: mean difference | Stand: the part, behind it | Stand: made out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| before: 0053f8b | desktop | key "1" | OFF | 19 | 0 | 0 | -, - | FAIL | 50 | 0 | 0 | 8, 10.2 | NO |
| before: 0053f8b | desktop | key "1" | ON | 19 | 6 | 23.7 | 132.4, 137.1 | FAIL | 50 | 9 | 25.7 | 109.2, 114.2 | NO |
| before: 0053f8b | desktop | key "5" | OFF | 31 | 0 | 0 | 4.3, 6.4 | FAIL | 59 | 0 | 0 | 8.2, 10.6 | NO |
| before: 0053f8b | desktop | key "5" | ON | 31 | 5 | 23.6 | 136, 136 | FAIL | 59 | 9 | 22.6 | 111.5, 111.5 | NO |
| before: 0053f8b | desktop | key "9" | OFF | 22 | 0 | 0 | 36.6, 39.2 | FAIL | 48 | 0 | 0 | 7.4, 10 | NO |
| before: 0053f8b | desktop | key "9" | ON | 22 | 8 | 20.9 | 125.1, 134.6 | FAIL | 48 | 17 | 29.7 | 103.2, 114.9 | NO |
| before: 0053f8b | desktop | key "enter" | OFF | 27 | 0 | 0 | 29.7, 32 | FAIL | 42 | 0 | 0 | 7.8, 10 | NO |
| before: 0053f8b | desktop | key "enter" | ON | 27 | 5 | 23.4 | 130.1, 135 | FAIL | 42 | 8 | 34 | 105.9, 110.8 | NO |
| before: 0053f8b | desktop | restart button | OFF | 14 | 0 | 0 | 51, 53.6 | FAIL | 21 | 0 | 0 | 8.7, 11.5 | NO |
| before: 0053f8b | desktop | restart button | ON | 14 | 2 | 16.2 | 112, 114.7 | FAIL | 21 | 0 | 0 | 22.5, 25.9 | NO |
| before: 0053f8b | quest | key "1" | OFF | 22 | 0 | 0 | 5.7, 7.7 | FAIL | 52 | 0 | 0 | 5.7, 7.7 | NO |
| before: 0053f8b | quest | key "1" | ON | 22 | 6 | 31.8 | 131.2, 137 | FAIL | 52 | 17 | 22.5 | 107.2, 113.3 | NO |
| before: 0053f8b | quest | key "5" | OFF | 33 | 0 | 0 | -, - | FAIL | 63 | 0 | 0 | -, - | NO |
| before: 0053f8b | quest | key "5" | ON | 33 | 6 | 28.6 | 134.2, 134.9 | FAIL | 63 | 9 | 27 | 110.2, 110.5 | NO |
| before: 0053f8b | quest | key "9" | OFF | 24 | 0 | 0 | -, - | FAIL | 49 | 0 | 0 | 5, 7 | NO |
| before: 0053f8b | quest | key "9" | ON | 24 | 10 | 25.3 | 124, 135.6 | FAIL | 49 | 23 | 29.5 | 98.3, 111.8 | NO |
| before: 0053f8b | quest | key "enter" | OFF | 29 | 0 | 0 | -, - | FAIL | 45 | 0 | 0 | 5, 7 | NO |
| before: 0053f8b | quest | key "enter" | ON | 29 | 7 | 26.2 | 127.6, 133.7 | FAIL | 45 | 8 | 39 | 102.7, 107.9 | NO |
| before: 0053f8b | quest | restart button | OFF | 18 | 0 | 0 | -, - | FAIL | 22 | 0 | 0 | -, - | NO |
| before: 0053f8b | quest | restart button | ON | 18 | 5 | 16.2 | 108, 110.3 | FAIL | 22 | 0 | 0 | 26.7, 29.8 | NO |
| **the tip 3adc3ec** | desktop | key "1" | OFF | 42 | 24 | 18 | 45.3, 59 | PASS | 75 | 50 | 21.4 | 24.9, 41.9 | yes |
| **the tip 3adc3ec** | desktop | key "1" | ON | 42 | 36 | 26.1 | 69.1, 92.3 | PASS | 75 | 66 | 29.5 | 41.9, 69 | yes |
| **the tip 3adc3ec** | desktop | key "5" | OFF | 42 | 24 | 17.8 | 41.5, 55.7 | PASS | 80 | 47 | 21.7 | 25, 40.8 | yes |
| **the tip 3adc3ec** | desktop | key "5" | ON | 42 | 36 | 26.3 | 69, 92.3 | PASS | 80 | 66 | 29.8 | 43.6, 69.5 | yes |
| **the tip 3adc3ec** | desktop | key "9" | OFF | 36 | 26 | 18.8 | 39.9, 56.5 | PASS | 82 | 49 | 21.2 | 24.7, 41.8 | yes |
| **the tip 3adc3ec** | desktop | key "9" | ON | 36 | 36 | 58.4 | 86.3, 144.7 | PASS | 82 | 66 | 72.5 | 72, 131.3 | yes |
| **the tip 3adc3ec** | desktop | key "enter" | OFF | 36 | 26 | 18.8 | 40.1, 56.7 | PASS | 88 | 53 | 21.2 | 23.8, 41.5 | yes |
| **the tip 3adc3ec** | desktop | key "enter" | ON | 36 | 36 | 59.7 | 84.6, 144.3 | PASS | 88 | 66 | 77.3 | 70.1, 129.2 | yes |
| **the tip 3adc3ec** | desktop | restart button | OFF | 72 | 52 | 21.9 | 28.2, 46.3 | PASS | 182 | 142 | 21.8 | 15.9, 34.7 | yes |
| **the tip 3adc3ec** | desktop | restart button | ON | 72 | 54 | 19.9 | 44.5, 61.4 | PASS | 182 | 142 | 23 | 18.8, 38.6 | yes |
| **the tip 3adc3ec** | quest | key "1" | OFF | 42 | 26 | 18.9 | 44.5, 59.6 | PASS | 75 | 51 | 22.3 | 24.2, 42.5 | yes |
| **the tip 3adc3ec** | quest | key "1" | ON | 42 | 36 | 31.7 | 55.8, 84.2 | PASS | 75 | 70 | 32.2 | 32.6, 63.4 | yes |
| **the tip 3adc3ec** | quest | key "5" | OFF | 42 | 26 | 18.9 | 44.5, 59.6 | PASS | 80 | 48 | 22.7 | 24.6, 41.7 | yes |
| **the tip 3adc3ec** | quest | key "5" | ON | 42 | 36 | 31.8 | 55.9, 84.3 | PASS | 80 | 68 | 33 | 34, 63.5 | yes |
| **the tip 3adc3ec** | quest | key "9" | OFF | 36 | 28 | 19.8 | 39.5, 57.4 | PASS | 72 | 51 | 21.7 | 24.4, 42.6 | yes |
| **the tip 3adc3ec** | quest | key "9" | ON | 36 | 36 | 86.8 | 54.8, 141.7 | PASS | 72 | 72 | 87.5 | 43.8, 131.3 | yes |
| **the tip 3adc3ec** | quest | key "enter" | OFF | 36 | 28 | 19.8 | 39.5, 57.4 | PASS | 73 | 54 | 21.9 | 23.6, 42.2 | yes |
| **the tip 3adc3ec** | quest | key "enter" | ON | 36 | 36 | 86.8 | 54.9, 141.7 | PASS | 73 | 73 | 89.8 | 41.8, 131.6 | yes |
| **the tip 3adc3ec** | quest | restart button | OFF | 72 | 54 | 22.6 | 27.3, 46.5 | PASS | 182 | 146 | 22.6 | 15.6, 35.6 | yes |
| **the tip 3adc3ec** | quest | restart button | ON | 72 | 54 | 21.4 | 40.3, 58.7 | PASS | 182 | 152 | 23.3 | 16.9, 37.9 | yes |

Plainly:

- **1 m, flashlight OFF**: before 0 of ten lines pass (both settings, five parts), pixels over 12 of 255: 0; on the tip 10 of ten pass, pixels over 12: 24 to 54 of 36 to 72 of its own, mean difference 17.8 to 22.6. The part measures 27.3 to 45.3 of 255 and what is behind it 46.3 to 59.6.
- From the fault's own stand, flashlight OFF: made out before in 0 of ten rows, on the tip in 10 of ten.
- **1 m, flashlight ON**: before 0 of ten lines pass (both settings, five parts), pixels over 12 of 255: 2 to 10; on the tip 10 of ten pass, pixels over 12: 36 to 54 of 36 to 72 of its own, mean difference 19.9 to 86.8. The part measures 40.3 to 86.3 of 255 and what is behind it 58.7 to 144.7.
- From the fault's own stand, flashlight ON: made out before in 0 of ten rows, on the tip in 10 of ten.
- **The margin against the bar on the tip** (bar: half of its own pixels over 12, and a mean of 16 or more). The thinnest in pixels: 24 over 12 where 21 are asked, of 42 of its own. The least mean: 17.8. No line is on the bar: none has exactly the half asked and none a mean within 0.1 of 16. No line fails on the tip.
- A key is a small thing: 36 to 42 pixels of its own at 1 m in a picture of 960 by 540; the restart cap 72. A handful of pixels decide a line.
- The aiming dot on the tip, desktop setting (my script `dot.py` on the pictures of the tip run): key "1": 42 own pixels, 12 under the dot; flashlight OFF 24 over 12 (0 of them under the dot), mean difference 9.3 under the dot and 15.5 beside it; flashlight ON 36 over 12 (10 under the dot), 16.6 and 25.9; key "5": 42 own pixels, 12 under the dot; flashlight OFF 24 over 12 (0 of them under the dot), mean difference 9.3 under the dot and 15.3 beside it; flashlight ON 36 over 12 (10 under the dot), 17.0 and 25.9; key "9": 36 own pixels, 10 under the dot; flashlight OFF 26 over 12 (0 of them under the dot), mean difference 10.9 under the dot and 18.8 beside it; flashlight ON 36 over 12 (10 under the dot), 45.4 and 63.3; key "enter": 36 own pixels, 10 under the dot; flashlight OFF 26 over 12 (0 of them under the dot), mean difference 10.9 under the dot and 18.8 beside it; flashlight ON 36 over 12 (10 under the dot), 46.3 and 64.9.
- The aiming dot on the tip, quest setting (my script `dot.py` on the pictures of the tip run): key "1": 42 own pixels, 12 under the dot; flashlight OFF 26 over 12 (2 of them under the dot), mean difference 10.1 under the dot and 17.1 beside it; flashlight ON 36 over 12 (10 under the dot), 19.3 and 32.0; key "5": 42 own pixels, 12 under the dot; flashlight OFF 26 over 12 (2 of them under the dot), mean difference 10.1 under the dot and 17.1 beside it; flashlight ON 36 over 12 (10 under the dot), 19.3 and 32.1; key "9": 36 own pixels, 10 under the dot; flashlight OFF 28 over 12 (2 of them under the dot), mean difference 11.6 under the dot and 20.3 beside it; flashlight ON 36 over 12 (10 under the dot), 55.6 and 98.9; key "enter": 36 own pixels, 10 under the dot; flashlight OFF 28 over 12 (2 of them under the dot), mean difference 11.6 under the dot and 20.3 beside it; flashlight ON 36 over 12 (10 under the dot), 55.5 and 98.9.
- **The blink.** STATED from `src/game/things.js` (`blink = (t * 2) % 1 < 0.5`, colours `#ff2a1a` and `#400000`): the mark is bright for a quarter of a second and dim for a quarter of a second, by turns. Which half each picture at 1 m of the tip run fell in, from the checker's own t: desktop J6 flashlight OFF: key "1" (t 41.75 s, dim), key "5" (t 41.75 s, dim), key "9" (t 41.75 s, dim), key "enter" (t 41.75 s, dim); desktop J6 flashlight ON: key "1" (t 42.25 s, dim), key "5" (t 42.25 s, dim), key "9" (t 42.5 s, bright), key "enter" (t 42.5 s, bright); desktop J11 flashlight OFF: restart button (t 54.25 s, dim); desktop J11 flashlight ON: restart button (t 54.75 s, dim); quest J6 flashlight OFF: key "1" (t 41.75 s, dim), key "5" (t 41.75 s, dim), key "9" (t 41.75 s, dim), key "enter" (t 41.75 s, dim); quest J6 flashlight ON: key "1" (t 42.25 s, dim), key "5" (t 42.25 s, dim), key "9" (t 42.5 s, bright), key "enter" (t 42.5 s, bright); quest J11 flashlight OFF: restart button (t 54.25 s, dim); quest J11 flashlight ON: restart button (t 54.75 s, dim). So of the twenty lines at 1 m on the tip 4 are of the bright half and 16 of the dim half. A part and a half that no picture has together is UNKNOWN for that pair.
- J6 has the strobe on while it is broken (the checker's own note `effects.strobe`: True): the "dark" of the Armour hall is lit at instants. Whether a picture with the flashlight off fell on a lit instant I did not find out beyond the numbers in the table: UNKNOWN.
- The checker's own note "between the eyes and the part" for the mark is False; False before and True; True on the tip (key "1" and the restart button, desktop setting, flashlight off). STATED: it compares the mark with the part's point on its plate; the part's face stands 8 mm before the mark's face, and the checker counts the run "fair" all the same.
- The game draws the mark at [0.22, 1.25, 23.3] (J6) and [25.36, 1.25, 36.19] (J11) on the tip, STATED from the checker's note; my records say [0.214, 1.25, 23.3] and [25.365, 1.25, 36.18].

Try 1 (e731cb5, desktop setting only, "PLAY FAIL: 8 pass, 2 fail"), for the record:

| Part | Flashlight | Its own pixels | Pixels over 12 | Mean difference | The part, behind it | t, half of the blink | Line |
|---|---|---|---|---|---|---|---|
| key "1" | OFF | 37 | 24 | 17.6 | 45.6, 59 | 41.75 s, dim | PASS |
| key "1" | ON | 37 | 32 | 47.6 | 133.2, 91 | 42.25 s, dim | PASS |
| key "5" | OFF | 36 | 24 | 17.5 | 41.7, 55.7 | 41.75 s, dim | PASS |
| key "5" | ON | 36 | 32 | 45.1 | 131.9, 90.8 | 42.25 s, dim | PASS |
| key "9" | OFF | 36 | 26 | 18.5 | 40.1, 56.5 | 41.75 s, dim | PASS |
| key "9" | ON | 36 | 16 | 17.8 | 140.8, 144.7 | 42.5 s, bright | FAIL |
| key "enter" | OFF | 36 | 26 | 18.5 | 40.3, 56.7 | 41.75 s, dim | PASS |
| key "enter" | ON | 36 | 16 | 18.6 | 142.3, 144.3 | 42.5 s, bright | FAIL |
| restart button | OFF | 69 | 52 | 21.5 | 28.5, 46.3 | 54.25 s, dim | PASS |
| restart button | ON | 69 | 54 | 26.3 | 80.8, 60.2 | 54.75 s, dim | PASS |

Try 2 (0da2b41, desktop setting only, "PLAY FAIL: 8 pass, 2 fail"), for the record:

| Part | Flashlight | Its own pixels | Pixels over 12 | Mean difference | The part, behind it | t, half of the blink | Line |
|---|---|---|---|---|---|---|---|
| key "1" | OFF | 42 | 24 | 18 | 45.3, 59 | 41.75 s, dim | PASS |
| key "1" | ON | 42 | 16 | 17 | 80.6, 92.3 | 42.25 s, dim | FAIL |
| key "5" | OFF | 42 | 24 | 17.8 | 41.5, 55.7 | 41.75 s, dim | PASS |
| key "5" | ON | 42 | 16 | 16.8 | 80.7, 92.4 | 42.25 s, dim | FAIL |
| key "9" | OFF | 36 | 26 | 18.8 | 39.9, 56.5 | 41.75 s, dim | PASS |
| key "9" | ON | 36 | 36 | 47 | 97.7, 144.7 | 42.5 s, bright | PASS |
| key "enter" | OFF | 36 | 26 | 18.8 | 40.1, 56.7 | 41.75 s, dim | PASS |
| key "enter" | ON | 36 | 36 | 47.9 | 96.4, 144.3 | 42.5 s, bright | PASS |
| restart button | OFF | 72 | 52 | 21.9 | 28.2, 46.3 | 54.25 s, dim | PASS |
| restart button | ON | 72 | 54 | 19.9 | 44.5, 61.4 | 54.75 s, dim | PASS |

## Your mail 412: sizes, how far proud, shadows

- Every measure of this mail is of a tree that holds `build` 57a3e01 (the rows on 3adc3ec).
- The four keys (changed in this bundle): the box of each is 16 by 16 by 47 mm (across, up, along the line it slides). **Longest side 47 mm**; of that, 15 mm lie behind the face of the keypad plate, inside the panel's case, and are not seen. **Proud of the keypad plate: 20 mm at the bottom edge of the face, 32 mm at the top edge**; of the mark's face 8 to 20 mm.
- The restart cap (changed in this bundle): its box is 24 by 24 by 22 mm. **Longest side 24 mm**; 2 mm of it lie behind the recorder's front. **Proud of the recorder's front: 20 mm**; of the mark's face 8 mm.
- Shadows. STATED from `src/world/props.js` and `config/showcase.json` of `build` 57a3e01: a part of the surface `print` casts no shadow at any size (`NO_SHADOW`), and all five parts are of that surface alone. So the size rule (no shadow under 0.03 m on the quest setting, 0.03 m on the desktop setting) does not touch them, now or when the size goes down to 0.02 m: there is no shadow of theirs to turn on, and **my rows are with the rule in the tree and would be the same without it** (STATED from the code; I ran no row with a shadow, since giving one would need a change in `src/`, which is not mine). The eight grey keys, the plates and the recorder's front are in the room's file; they are no night bodies.

## The build

`--room <room> --bake 512 --bake-samples 64` and `--room <room> --props 1`, built twice with the room file of try 3 in the tree of 0da2b41 and committed after as the tip 3adc3ec; every file of the second build the same as of the first (6:31:50 AM to 6:35:22 AM MT), and every built file of the tip has the sum of that build. Seconds, first build: Armour hall 72 for the room and 0 for its loose shapes; Security office 33 and 0. Against try 2 only these change: `data/props.json`, `data/rooms/armour.json`, `public/props/reset_key_1.glb`, `public/props/reset_key_5.glb`, `public/props/reset_key_9.glb`, `public/props/reset_key_enter.glb`; the room files of both rooms and the Security office's record keep their bytes. Earlier I had built try 2 twice on e731cb5 before the merge and twice on the merge 0da2b41 (5:56:01 AM to 5:59:31 AM MT): every file came out with the same bytes both times. So what came with `build` 57a3e01 (among it `config/showcase.json`, which the recipe names as an input) does not move my built files.

| File | Bytes | sha256 (first 16) | Against 0053f8b |
|---|---|---|---|
| `public/props/recorder_lamp.glb` | 5,468 | 6330449eca2852c6… | holds |
| `data/props.json` | 28,707 then, 28,702 now | 5ffdf3b69b6e61cc… then, a2f44e15c9a76dff… now | changes |
| `data/rooms/armour.json` | 3,566 then, 3,567 now | a7a9d68f02393169… then, b96c16c339bfb8a5… now | changes |
| `data/rooms/office.json` | 2,330 then, 2,330 now | a2f125a23a4cd61e… then, 809547f983c6085c… now | changes |
| `public/props/recorder_restart.glb` | 1,988 then, 1,988 now | fec4f0a5bc391a8f… then, 5d0341dc63aebafc… now | changes |
| `public/props/reset_key_1.glb` | 1,968 then, 1,968 now | fb86e5de646a9777… then, 8b6ea14451dccd19… now | changes |
| `public/props/reset_key_5.glb` | 1,968 then, 1,968 now | 5fd96f3e1050e0dd… then, 9c6fa787ea8153b5… now | changes |
| `public/props/reset_key_9.glb` | 1,968 then, 1,968 now | c846e4b6b15ee50f… then, 65a3779e03d541c3… now | changes |
| `public/props/reset_key_enter.glb` | 1,980 then, 1,980 now | 7089a8d92987ab6e… then, 46e2e7969e69ac2a… now | changes |
| `public/rooms/armour.glb` | 715,880 then, 715,880 now | b9b980d43a392f9c… then, 9b058f7ca320af2b… now | changes |
| `public/rooms/armour_air.exr` | 63,795 then, 63,797 now | 4c82aad87877c381… then, fa7b5a9c2e692d70… now | changes |
| `public/rooms/armour_light.exr` | 1,007,985 then, 1,007,814 now | 5a272aae41e41230… then, 2beceb65ae73c7f4… now | changes |
| `public/rooms/office.glb` | 253,608 then, 253,608 now | 1599f7f7622d56a3… then, 5f5b76b91a7100d4… now | changes |
| `public/rooms/office_air.exr` | 4,697 then, 4,700 now | e242d11e9a6c8d30… then, 23128e2a6f3b1b0b… now | changes |
| `public/rooms/office_light.exr` | 785,952 then, 786,253 now | 41c31edc32aa8928… then, 228b6fbde713aa44… now | changes |

The room files (`.glb`, `_light.exr`, `_air.exr`) and the Security office's record are byte for byte those of try 1 (7 files): from try 1 to the tip only the five loose files, `data/props.json` and the Armour hall's record (the four grips) change. The baked sheets of both rooms change against 0053f8b, because the keypad, the recorder's front and the plates are other shapes; the room files' sizes in bytes: see the table.

The loose shapes of all six of my rooms built again (`--props 1`) on the clean tip: "PROPS HOLD on 3adc3ec 7:32:08 AM (30 files)". So `data/props.json` and every `public/props/*.glb` of the tip are what the build gives.

## The six checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 3adc3ec with the records folded in my clone only | 7:01 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 7:03 AM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 7:06 AM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 7:17 AM | "PASS" (both settings) |
| `npm run feed` | the same | 7:32 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | **the clean tip 3adc3ec, the one sent** (nothing folded) | 7:33 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 7:35 AM | "SMOKE PASS" |
| `npm run gate` | the same | 7:35 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 2962 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` 57a3e01 by itself, checked out in my clone and back again | 7:36 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 3adc3ec (nothing folded) | 7:35:11 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mails 230 and 331: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 7:35 AM; 7:35 AM | "OWN THINGS PASS"; "OWN THINGS PASS" |
| `npm run play -- --only buttons --who J6,J11` (the hand-play checker's; kept out of the record with `--to`) | 3adc3ec with the records folded in my clone only | 6:51 AM; 7:00 AM | desktop "PLAY PASS: 10 pass, 0 fail"; Quest "PLAY PASS: 10 pass, 0 fail" |

The five Film hashes of the tip are the five of `build` 57a3e01 by itself and the five that have stood until now.

## Measure rows

`npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` on 3adc3ec with the records folded in my clone only. Beside each row the row of the same point from `rooms-b-42` (on the game of build 0dc5b6d). All fourteen rows are "under". The heaviest frame of two eyes is 146 calls (`armour`, Quest setting). Draw calls of one eye at each room's own point, Quest and desktop setting: Restrooms 56 and 72; Security office 48 and 64; Lobby 79 and 95; Armour hall 82 and 98; Antiquities 44 and 60; Loading dock 36 and 52.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rest`, quest, `rooms-b-42`, 0053f8b | 56 | 9 | 98,436 | 103 | 172,506 | 40 | 126 | 54 | 220.6 | 15.3 | under |
| `rest`, quest, 3adc3ec | 56 | 9 | 99,316 | 103 | 174,266 | 40 | 121 | 54 | 220.6 | 15.4 | under |
| `rest`, desktop, `rooms-b-42`, 0053f8b | 72 | 9 | 234,452 | (one eye) | (one eye) | 44 | 129 | 71 | 412.1 | 43.4 | under |
| `rest`, desktop, 3adc3ec | 72 | 9 | 235,332 | (one eye) | (one eye) | 44 | 124 | 71 | 412.1 | 43.5 | under |
| `office`, quest, `rooms-b-42`, 0053f8b | 48 | 9 | 87,838 | 87 | 130,550 | 35 | 123 | 53 | 220.6 | 15.3 | under |
| `office`, quest, 3adc3ec | 48 | 9 | 87,838 | 87 | 130,550 | 35 | 118 | 53 | 220.6 | 15.4 | under |
| `office`, desktop, `rooms-b-42`, 0053f8b | 64 | 9 | 87,854 | (one eye) | (one eye) | 39 | 124 | 70 | 412.0 | 43.4 | under |
| `office`, desktop, 3adc3ec | 64 | 9 | 87,854 | (one eye) | (one eye) | 39 | 119 | 70 | 412.0 | 43.5 | under |
| `lobby`, quest, `rooms-b-42`, 0053f8b | 81 | 23 | 236,174 | 139 | 355,955 | 45 | 132 | 59 | 236.6 | 15.3 | under |
| `lobby`, quest, 3adc3ec | 79 | 20 | 237,964 | 138 | 358,685 | 47 | 129 | 59 | 236.6 | 15.4 | under |
| `lobby`, desktop, `rooms-b-42`, 0053f8b | 97 | 23 | 508,192 | (one eye) | (one eye) | 49 | 137 | 76 | 428.1 | 43.4 | under |
| `lobby`, desktop, 3adc3ec | 95 | 20 | 509,982 | (one eye) | (one eye) | 51 | 134 | 76 | 428.1 | 43.5 | under |
| `armour`, quest, `rooms-b-42`, 0053f8b | 86 | 21 | 226,406 | 151 | 343,536 | 48 | 132 | 59 | 237.0 | 15.3 | under |
| `armour`, quest, 3adc3ec | 82 | 18 | 204,146 | 146 | 310,156 | 48 | 131 | 58 | 236.7 | 15.4 | under |
| `armour`, desktop, `rooms-b-42`, 0053f8b | 102 | 21 | 425,422 | (one eye) | (one eye) | 52 | 136 | 76 | 428.5 | 43.4 | under |
| `armour`, desktop, 3adc3ec | 98 | 18 | 340,162 | (one eye) | (one eye) | 52 | 134 | 75 | 428.2 | 43.5 | under |
| `antiq`, quest, `rooms-b-42`, 0053f8b | 44 | 13 | 78,200 | 75 | 119,564 | 38 | 123 | 53 | 220.6 | 15.3 | under |
| `antiq`, quest, 3adc3ec | 44 | 13 | 79,960 | 75 | 122,204 | 38 | 116 | 53 | 220.6 | 15.4 | under |
| `antiq`, desktop, `rooms-b-42`, 0053f8b | 60 | 13 | 78,216 | (one eye) | (one eye) | 42 | 124 | 70 | 412.1 | 43.4 | under |
| `antiq`, desktop, 3adc3ec | 60 | 13 | 79,976 | (one eye) | (one eye) | 42 | 117 | 70 | 412.1 | 43.5 | under |
| `dock`, quest, `rooms-b-42`, 0053f8b | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 122 | 53 | 220.5 | 15.3 | under |
| `dock`, quest, 3adc3ec | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 115 | 53 | 220.5 | 15.4 | under |
| `dock`, desktop, `rooms-b-42`, 0053f8b | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 123 | 70 | 412.0 | 43.4 | under |
| `dock`, desktop, 3adc3ec | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 116 | 70 | 412.0 | 43.5 | under |
| `start`, quest, `rooms-b-42`, 0053f8b | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 127 | 56 | 236.6 | 15.3 | under |
| `start`, quest, 3adc3ec | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 120 | 56 | 236.6 | 15.4 | under |
| `start`, desktop, `rooms-b-42`, 0053f8b | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 135 | 73 | 428.0 | 43.4 | under |
| `start`, desktop, 3adc3ec | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 128 | 73 | 428.0 | 43.5 | under |

What differs from the rows of `rooms-b-42`: `rest`, quest: frameTriangles 172506 then, 174266 now; geometries 126 then, 121 now; triangles 98436 then, 99316 now; trianglesWhole 306695 then, 308455 now; vertexMB 15.3 then, 15.4 now / `rest`, desktop: geometries 129 then, 124 now; triangles 234452 then, 235332 now; trianglesWhole 991692 then, 993452 now; vertexMB 43.4 then, 43.5 now / `office`, quest: geometries 123 then, 118 now; trianglesWhole 306695 then, 308455 now; vertexMB 15.3 then, 15.4 now / `office`, desktop: geometries 124 then, 119 now; trianglesWhole 991692 then, 993452 now; vertexMB 43.4 then, 43.5 now / `lobby`, quest: calls 81 then, 79 now; frameCalls 139 then, 138 now; frameTriangles 355955 then, 358685 now; geometries 132 then, 129 now; programs 45 then, 47 now; shadowCalls 23 then, 20 now; shadowTriangles 116393 then, 117243 now; triangles 236174 then, 237964 now; trianglesWhole 306695 then, 308455 now; vertexMB 15.3 then, 15.4 now / `lobby`, desktop: calls 97 then, 95 now; geometries 137 then, 134 now; programs 49 then, 51 now; shadowCalls 23 then, 20 now; shadowTriangles 116393 then, 117243 now; triangles 508192 then, 509982 now; trianglesWhole 991692 then, 993452 now; vertexMB 43.4 then, 43.5 now / `armour`, quest: calls 86 then, 82 now; frameCalls 151 then, 146 now; frameTriangles 343536 then, 310156 now; geometries 132 then, 131 now; shadowCalls 21 then, 18 now; shadowTriangles 109276 then, 98136 now; textureMB 237 then, 236.7 now; textures 59 then, 58 now; texturesCounted 57 then, 56 now; triangles 226406 then, 204146 now; trianglesWhole 306695 then, 308455 now; vertexMB 15.3 then, 15.4 now / `armour`, desktop: calls 102 then, 98 now; geometries 136 then, 134 now; shadowCalls 21 then, 18 now; shadowTriangles 109276 then, 98136 now; textureMB 428.5 then, 428.2 now; textures 76 then, 75 now; texturesCounted 74 then, 73 now; triangles 425422 then, 340162 now; trianglesWhole 991692 then, 993452 now; vertexMB 43.4 then, 43.5 now / `antiq`, quest: frameTriangles 119564 then, 122204 now; geometries 123 then, 116 now; shadowTriangles 36836 then, 37716 now; triangles 78200 then, 79960 now; trianglesWhole 306695 then, 308455 now; vertexMB 15.3 then, 15.4 now / `antiq`, desktop: geometries 124 then, 117 now; shadowTriangles 36836 then, 37716 now; triangles 78216 then, 79976 now; trianglesWhole 991692 then, 993452 now; vertexMB 43.4 then, 43.5 now / `dock`, quest: geometries 122 then, 115 now; trianglesWhole 306695 then, 308455 now; vertexMB 15.3 then, 15.4 now / `dock`, desktop: geometries 123 then, 116 now; trianglesWhole 991692 then, 993452 now; vertexMB 43.4 then, 43.5 now / `start`, quest: geometries 127 then, 120 now; trianglesWhole 306695 then, 308455 now; vertexMB 15.3 then, 15.4 now / `start`, desktop: geometries 135 then, 128 now; trianglesWhole 991692 then, 993452 now; vertexMB 43.4 then, 43.5 now. Between the two runs stand my change and the builds from 0dc5b6d to 57a3e01; so I took the two rooms I touched apart (below).

**Taken apart for the two rooms of this bundle**: `npm run measure -- --point armour,office` on the same tree 3adc3ec (the same game, the records folded in my clone only) with the files of the Armour hall and the Security office of `build` 57a3e01 put in for the run and put back after (7:50:57 AM to 7:51:57 AM MT), against the rows of the tip above. What my change alone moves: `armour`, desktop: programs 51 then, 52 now; `office`, desktop: nothing; `armour`, quest: programs 47 then, 48 now; `office`, quest: nothing. Every other number of those four rows is the same before and after, calls, shadow calls, triangles and textures among them: what else differs from the rows of `rooms-b-42` in these two rooms came with the game.
Plainly: **a row rises by my change: one shader program more at the Armour hall's point on both settings** (desktop: 51 then, 52 now; quest: 47 then, 48 now). I add no part and no material; the four keys change from the surface `metal` to the surface `print`, which is in `data/materials.json` already. I take the program for that surface, drawn at this point for the first time; I did not look it up in the game: UNKNOWN. The Security office's rows do not move, though its cap takes the same surface. The rows are "under" all the same. For your ruling whether that is a row that "may rise".

Start check (`npm run measure -- --start --size 640x360`) on 3adc3ec: "PASS" on both settings, no error line, the same pictures; at ready and at dawn: Quest: programs 365 and 365, geometries 183 and 183, textures 65 and 65; desktop: programs 210 and 210, geometries 193 and 193, textures 82 and 82.

## The feed

`npm run feed` on 3adc3ec: "FEED PASS".

| Camera | 3adc3ec: mean of 255; share over 16 of 255, in 100 | 0053f8b (the feed of `rooms-b-42`) |
|---|---|---|
| 1, Lobby | 73.7; 99.4 | 73.8; 99.4 |
| 2, Great Hall | 34.7; 89.3 | 34.2; 88.6 |
| 3, Armour hall | 80.4; 96.5 | 80.4; 96.5 |
| 4, Sculpture court | 48.2; 95.2 | 48.2; 95.2 |
| 5, Antiquities | 44.3; 91.9 | 44.3; 91.9 |
| 6, Paintings | 55.8; 94.8 | 55.8; 94.8 |
| 7, Service corridor | 45.4; 95.5 | 45.4; 95.5 |
| 8, Storage | 79.4; 99.9 | 79.4; 99.9 |
| 9, Loading dock | 72.9; 99.4 | 72.9; 99.4 |

Against the feed of `rooms-b-42`: camera 1 (Lobby): 73.8; 99.4 then, 73.7; 99.4 now; camera 2 (Great Hall): 34.2; 88.6 then, 34.7; 89.3 now.

## Lines of sight, triangles, stand-ins (the two rooms)

- Armour hall, the line measure (`out/work/lines.py`, my own tool) on the tip's `armour.glb`: "SUM of lines that pass, armour: 0; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-41`. Triangles: 715880 bytes {'armour_case': 30, 'armour_floor': 40, 'armour_metal': 4710, 'armour_plaster': 834, 'armour_wood': 2652} sum 8266 (`rooms-b-41`: 715880 bytes {'armour_case': 30, 'armour_floor': 40, 'armour_metal': 4710, 'armour_plaster': 834, 'armour_wood': 2652} sum 8266).
- Security office, the line measure (`out/work/lines.py`, my own tool) on the tip's `office.glb`: "SUM of lines that pass, office: 24; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-41`. Triangles: 253608 bytes {'office_case': 2, 'office_floor': 22, 'office_glow': 2, 'office_metal': 1452, 'office_plaster': 506, 'office_wood': 894} sum 2878 (`rooms-b-41`: 253608 bytes {'office_case': 2, 'office_floor': 22, 'office_glow': 2, 'office_metal': 1452, 'office_plaster': 506, 'office_wood': 894} sum 2878).
- `tools/standcheck.mjs`, the three stand-ins at the places I used before, Quest setting, flashlight off, on 3adc3ec with the records folded in my clone only (7:39:56 AM MT):

| Room | Stand-in (Quest setting, flashlight off) | Stands at; metres from the eye | The figure, of 255 | Behind it | Mean difference | Share differing by 2 or more | by 6 or more | Against my run of `rooms-b-41` |
|---|---|---|---|---|---|---|---|---|
| Armour hall | statue | (12, 18); 5.94 | 6.44 | 10.02 | 3.57 | 0.814 | 0.241 | the same |
| Armour hall | lamplighter | (12, 18); 5.94 | 9.5 | 11.23 | 1.89 | 0.576 | 0 | the same |
| Armour hall | listener | (12, 18); 5.94 | 11.07 | 12.41 | 1.56 | 0.398 | 0 | the same |
| Security office | statue | (25.3, 38.5); 5.59 | 5.55 | 13.41 | 7.86 | 0.983 | 0.874 | the same |
| Security office | lamplighter | (25.3, 38.5); 5.59 | 8.98 | 13.61 | 4.84 | 0.858 | 0.14 | the same |
| Security office | listener | (25.3, 38.5); 5.59 | 9.65 | 14.07 | 5.03 | 0.944 | 0.298 | the same |

What differs from my run of `rooms-b-41`: nothing.

## Light switch 14 (your mail 404, point 4): I touch the Security office

Your mail 404 says the view at switch 14 stands at the bar itself and that a piece of mine that makes the Security office brighter with its room light on fails that check. This bundle changes the Security office's room file and its baked sheets (the recorder's front goes back 8 mm; the cap is larger and black). So I measured the view with the night builder's own tool as it is in my tree (`node tools/switchview.mjs --tier <setting> --switches 14`), on the tip and on the same tree with the Security office's files of `build` 57a3e01 put in for the run and put back after (7:39:57 AM to 7:48:50 AM MT), the records folded in my clone only:

| Setting | Bar | Light on, before (`build` 57a3e01) | Light on, the tip 3adc3ec | Light off, before | Light off, tip | The tool's last line on the tip |
|---|---|---|---|---|---|---|
| quest | 193.8 | 193.8 | 193.8 | 15.2 | 15.2 | "SWITCH VIEW PASS: 4 of 4 checks, switches 14, quest, 1.5 min. Record: out/switchview-r43after-quest.json. Pictures: out/work/switchview/." |
| desktop | 184.5 | 184.5 | 184.5 | 13.3 | 13.3 | "SWITCH VIEW PASS: 4 of 4 checks, switches 14, desktop, 2.0 min. Record: out/switchview-r43after-desktop.json. Pictures: out/work/switchview/." |

- Plainly: with the room light on the view is not brighter on the tip than before on either setting. It is not over the bar on either setting.
- Your mail 404 gives 193.8 of 193.8 on the Quest setting and 184.5 of 184.5 on the desktop setting, from the night builder's run. Mine is on `build` 57a3e01 in my test browser; if my "before" differs from those two numbers, the two runs are not the same tree or machine, and what counts is whether my change moves the view. What the night builder's own check gives on the tip is UNKNOWN until it is run there.

## Hides

The Armour hall has the hides H11, H12 and the Security office H22. No hide's piece, outline or opening is touched. But while J6 or J11 is on, the tell-tale stands 12 cm lower and the parts stand black before it; the keypad plate is another shape and the recorder's front stands 8 mm further back. If the reset panel is in the view from inside H11 or H12, or the recorder in the view from inside H22, that view changes. Whether they are is UNKNOWN: I did not measure it. I name the hides so that the hand-play checker measures them again.

## The pictures

Four pictures, 1600 wide, JPG quality 88. All are the hand-play checker's own pictures of `npm run play -- --only buttons --who J6,J11 --shots` (960 by 540, the game as a player gets it, the fault on), run by me: "before" on 0053f8b, "after" on the tip 3adc3ec, the records folded in my clone only. Sheets 1 to 3 show the piece of 100 by 75 pixels about the middle of the picture (the eyes are on the part) four times as large; sheet 4 shows whole frames at 800 by 450. Only the label bars are drawn on. I looked at each sheet at 480 wide, at full size part by part, and brightened four times. What is wrong in them, plainly, white marks first:

1. `rooms-b-43-1-keys-dark-1m.jpg`: Armour hall, 1 m, flashlight OFF, the four keys from top to bottom; before and after, desktop then Quest.
   - No pixel of 200 or more in all three colours in the pieces shown. The lightest thing is the game's own pale aiming dot; after, it lies on the key the eyes are on and hides the middle of its dark square. It is the dot that makes these rows thin (above).
   - A flaw of my sheet: in the "before" cells the old mark stood 12 cm over the keys, and my label bars lie over most of it; a red strip shows under the third line of the label of key "1" and beside the first line of keys "1" and "5". Before, there is nothing to see where the keys are.
   - After: a red grid with twelve dark squares in it. All twelve keys are dark squares alike: in the dark nothing tells the four keys of the job from the other eight, and no key says which it is.
   - The red is dull: all eight "after" pictures of this sheet fell in the dim half of the blink. The bright half with the flashlight off is in no picture.
   - The upper edge of the red is a lighter line than the rest: the mark's top side, seen from above. In the cells of keys "5", "9" and "enter" the dark square at the left end of the top row (key "1", which stands further out than the grey keys) runs into the dark beside the mark: the red frame is open there, on both settings.
   - Brightened four times: the desktop setting's grain; on the Quest setting, before, a few darker blocks where the old keys are; after, a faint pale upright line at the left edge of the cells of key "1" on both settings. Which edge that is I did not find out: UNKNOWN.
2. `rooms-b-43-2-keys-lit-1m.jpg`: the same with the flashlight ON.
   - **White marks.** In the piece shown of key "enter", after, 1 pixel of 200 or more in all three colours on the desktop setting and 8 on the Quest setting, at the lower right corner of the cell: the middle of a pale blotch with a rust-coloured ring on the face of the panel's case, where the flashlight's spot is hottest. Such blotches with rings stand in every lit cell, before and after, at other places of the cell, because the eyes stand elsewhere; before, none of them reached 200 in all three colours in the pieces shown (the lightest pixel of the piece shown before, key "enter": 181 of 255 in its lowest colour). The case and its surface are the room's file, which this bundle changes only at the keypad; I did not tune the surface or the flashlight. Other pieces shown with such pixels: none.
   - A pale slanted streak lies on one grey key of the bottom row (the fifth, the spare key, left of "enter") in every "after" cell, and on a key of the old keypad in every "before" cell: the white streak beside the keypad carried from earlier bundles, now on a key's face. Not chased, as ruled.
   - After: eight grey keys and four black ones in a red frame. The four black keys are told from the eight grey ones at a glance (for a ruling, above). On the desktop setting a black key is blocky and not quite black; the key under the aiming dot shows the dot as a pale ring on black.
   - The two upper rows of cells (keys "1" and "5") are of the dim half of the blink, the two lower rows (keys "9" and "enter") of the bright half: there the red is a bright orange-red and flat, with no shading.
   - The lean of a black key does not show as a shape at this size: a key is six pixels across. It shows only as a darker square.
   - A thin dark line stands over the keypad plate in every cell (the top edge of the plate, its shadow). The case's face is smeared and blocky at this size.
   - Brightened four times everything but the black keys and the red burns out to white; on the Quest setting a thin dotted pale blue line then shows along the bottom row of keys in the cells of keys "9" and "enter". What it is I did not find out: UNKNOWN.
3. `rooms-b-43-3-restart.jpg`: Security office, the restart button: 1 m flashlight OFF, 1 m ON, from the fault's own stand OFF, ON; before and after, desktop then Quest.
   - No pixel of 200 or more in all three colours in the pieces shown.
   - The same flaw of my sheet: in the "before" cells at 1 m the old mark lies mostly under my label bars. Before, the button is not to be seen at all with the flashlight off, and with it on only as a thin dark line over the dot.
   - After: a black square at the right end of a red strip, with the aiming dot on it. Nothing says that the square is a button. From the fault's own stand the strip is cut by the left edge of the cell (it is whole in the checker's picture).
   - With the flashlight on, a small amber dot stands to the right of the mark: the lens of `recorder_lamp` under the flashlight. With the flashlight off, from the fault's own stand, it is a faint dark dot there on the Quest setting.
   - All "after" cells are of the dim half of the blink; the bright half is in no picture of the restart button.
4. `rooms-b-43-4-whole.jpg`: whole frames after, desktop setting: Armour hall 1 m flashlight OFF and ON (the eyes on key "5"); Security office 1 m flashlight OFF and ON.
   - **A white mark.** A large pale blue-white slab at the lower left of both frames of the Security office: 6,463 pixels of 200 or more in all three colours on the desktop setting and 16,749 on the Quest setting with the flashlight off (before: 6,676 and 17,159). It is in before and after alike; this bundle does not touch it. I take it for the lit face of the screens of the desk; I did not look it up: UNKNOWN. The game's line of words lies over its right end.
   - Armour hall, flashlight ON: the flashlight's disc has its middle to the right of the panel, on the bare wall: 763 to 1,510 pixels of 200 or more in all three colours in the whole frame (the wall under the hot spot, the game's). Brightened four times the whole frame burns out to white but for the keys.
   - The keypad is small in the whole frame: about a twentieth of its width. From 1 m the four black keys are four dots.
   - Armour hall, flashlight OFF: the case is a faintly darker square with the small red grid in it, and a thin dark upright line over it (the conduit). The rest is one dark field.
   - Security office, flashlight ON: the disc falls across the rack's front and the wall beside it, cut by upright edges; the red strip with its black square is small in it.
   - No pixel of exactly 0 in any of the checker's pictures I counted: none.

## What I did not do, and what is UNKNOWN

- I played no night and no hand has pressed the keys or the button where they now stand. Whether a real hand finds them and presses the right key is UNKNOWN.
- Nothing says which key is which, or the order 1, 5, 9, enter: no figure, no word on a key. It was so before; I add none (mail 316). But the four black, leaning keys among the eight grey, flat ones are told apart under the flashlight (for a ruling, above).
- The VR builder's finger pushes a cap in by `travel` 15 mm (STATED from `src/xr/numbers.js`); my records have the parts slide 2 mm (`to`). Which of the two the game uses for these parts in VR, and whether a part pushed in further than mine still stands before the mark, is UNKNOWN. I changed neither number.
- The leaning keys are measured only from 1 m straight before each key with the eye at 1.62 m, and from the fault's own stand. From below, for a crouching or a short player, the face is seen more squarely and shines back more under the flashlight: how a key stands against the mark then is UNKNOWN.
- A finger in VR meets a leaning face; the grip in the record is its middle. Whether the VR builder's push works on it as on a flat face is UNKNOWN.
- The surface `print` is listed in `NO_SHADOW` (STATED from `src/world/props.js`): the five black parts throw no shadow in the game, where the grey ones did. Not measured apart.
- The other half of the blink for each of the twenty lines of the tip (my run has sixteen in the dim half and four in the bright half; with the flashlight off all ten are of the dim half): UNKNOWN in this mail. Your mails 409 and 412 call a part that passes in both halves the safe way; that is not shown here. `build` 6ef84d7 has the checker's `--put` for a look at another instant of the blink; the tool in my tree (of build 57a3e01) has not. I run that look on the tip next, both settings, with the checker's newer tool file put in for the run only and never committed, and send what it gives as a low note. The bundle is not held for it (your mail 391).
- The Lobby's two buttons in the bright half of the blink under the flashlight: UNKNOWN (for a ruling, above).
- The views from inside H11, H12 and H22 while the fault is on: UNKNOWN (above).
- The night builder's check of the view at switch 14 on its own tree: UNKNOWN (above).
- Until the two records are folded the marks stay at their old places in the game: the bundle alone moves and blackens the parts and not the marks.
- R363 (Antiquities, J7) and R364 (Restrooms, J12) of your mail 406: read; they come after this bundle, as you say. Not begun.
- Calls on a real Quest 3: UNKNOWN.
- Carried from `rooms-b-42`: from the Lobby's fault stand with the flashlight ON the two caps are not made out by the checker's measure; the pale fleck on the lit plate; the upright hard edge through the panel; the view from inside H21.
- Not chased, as ruled: the pale panel, the keys, the lens, the clips; H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel on the dock beacon's bracket; the hoist button lighter than its station in the dark; camera 5 darker; the blocky picture of camera 9; the white streak beside the keypad of the Armour hall; of `rooms-b-40`: the pale strip on the open case leaf in the dark, the pane that lightens the flashlight's burnt spot, the shut door and the key not seen in the dark (now R363), the tap handle end on (now R364), no water, the pale dot in H23's mirror; of `rooms-b-41`: the four hiding spots without a built edge (ruled no fault in the rough pass, your mail 388).

