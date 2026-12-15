# rooms-b-44 (HIGH), Room builder B: R363 (Antiquities, J7: the case door and its key) and R364 (Restrooms, J12: the tap handle), found from 1 m while the fault is on, both settings, both halves of the blink

Written 10:59 AM MT, Dec 15. Every number here is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## A correction first

My two notes of this morning (`rooms-b-44-note-1.md`, `rooms-b-44-note-2.md`) called every row of theirs "bright half". **That was wrong for J7.** I had taken the half from the tool's step and not from the picture. Read from the pictures themselves (the red of the mark in the picture with the part left out: 255 in the bright half, about 100 in the dark half; `out/work/r44/half.py`, my own script), the tool's own step puts the pictures of **J7 (door and key) in the dark half** of the mark's blink and those of **J12 (handle) in the bright half**. The numbers of the notes stand; the name of the half beside the J7 numbers was wrong. In this mail the half of every row is read from its own picture.

## What is sent

- `rooms-b-44.bundle`: `git bundle create rooms-b-44.bundle origin/build..team/rooms-b`, verified with `git bundle verify`.
- Tip **0f2a728** ("rooms-b-44: R363 and R364, the case door and key of J7 and the tap handle of J12 found from 1 m", 9:25 AM). It stands on 31e7c89, my merge of `build` 27ce6f6 into 3adc3ec, the tip of `rooms-b-43`. Every commit carries the trailer once. The bundle holds 6 commits: this one, the merge, and the commits of `rooms-b-43` (they are not on 27ce6f6).
- **Which build it holds: 27ce6f6** (your mail 431). By your mail 391 I did not merge a later build. When I looked last (10:59 AM MT, Dec 15, a fetch that moves nothing in my clone) `build` on GitHub was 618d7ff; between 27ce6f6 and 618d7ff 16 files of my rooms differ, and each is, on 618d7ff, byte for byte what one of my own commits has (`rooms-b-43` is on it): no file I build was changed there by anyone else. `pipeline/blender/room.py` is the same blob there.
- The 11 files of this request (the tip against 31e7c89): `data/props.json`, `data/rooms/antiq.json`, `data/rooms/rest.json`, `pipeline/blender/rooms/antiq.py`, `pipeline/blender/rooms/rest.py`, `public/props/case_door.glb`, `public/props/case_key.glb`, `public/props/tap_handle.glb`, `public/rooms/rest.glb`, `public/rooms/rest_air.exr`, `public/rooms/rest_light.exr`. Against `build` 27ce6f6 the bundle carries these and the 16 files of `rooms-b-43`, 26 files in all, every one of them mine.
- No lamp, no glow, no new material, no new piece; no outline and no opening of a piece changes. One part is new in a body that exists: the panel of the door's leaf (`frame__boards`, below). `look.bake.level` is 3.0 and `config/showcase.json` is the build's. `pipeline/blender/room.py` is blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf, the same on `build` 27ce6f6 and on the tip.

## Records that change (for the fold)

**`data/rooms/antiq.json` and `data/rooms/rest.json`**, and no other room record. In each, the line of its fault in `own_things` (the tell-tale, the angles, the grips); in the Restrooms' also the bytes and sums of the built room files. The Antiquities' room files keep their bytes.

`data/rooms/antiq.json` (Antiquities, J7):

- `own_things[2].move[0].from`: -100.0 then, -50.0 now
- `own_things[2].move[0].grip[0]`: -0.0945 then, 0.3761 now
- `own_things[2].move[0].grip[2]`: 0.5703 then, 0.4389 now
- `own_things[2].move[1].grip[2]`: 0.025 then, 0.0312 now
- `own_things[2].tell[1]`: 1.37 then, 1.25 now

`data/rooms/rest.json` (Restrooms, J12):

- `air.bytes`: 4629 then, 4621 now
- `air.room_sha256`: c79370627c63f21a… then, a320e81107d2c216… now
- `air.sha256`: 375191d635e614cc… then, a31615e48d66f156… now
- `bytes`: 95816 then, 98916 now
- `light.bytes`: 673199 then, 676641 now
- `light.room_sha256`: c79370627c63f21a… then, a320e81107d2c216… now
- `light.sha256`: e67395810e340720… then, 68b69cecc85eb6fe… now
- `own_things[1].move[0].from`: -90.0 then, 0.0 now
- `own_things[1].move[0].grip[0]`: 0.0 then, 0.06 now
- `own_things[1].move[0].grip[2]`: 0.060000000000000005 then, 0.0 now
- `own_things[1].move[0].to`: 0.0 then, -90.0 now
- `own_things[1].tell[0]`: 37.9 then, 37.93 now
- `own_things[1].tell[1]`: 0.95 then, 0.82 now
- `own_things[1].tell[2]`: 35.15 then, 35.195 now
- `sha256`: c79370627c63f21a… then, a320e81107d2c216… now

`data/props.json` (the exception of your mail 221: a loose thing's own entry), the entries `case_door`, `case_key`, `tap_handle`:

- `case_door.bytes`: 5336 then, 7044 now
- `case_door.parts`: ['frame__wood', 'pane__glass'] then, ['frame__boards', 'frame__wood', 'pane__glass'] now
- `case_door.quads`: 22 then, 28 now
- `case_door.sha256`: 33f5ae8db8a8f323… then, 5e85c2dcc27c8734… now
- `case_key.box[0][0]`: -0.003 then, -0.009 now
- `case_key.box[0][1]`: -0.011 then, -0.015 now
- `case_key.box[0][2]`: 0.0 then, -0.026 now
- `case_key.box[1][0]`: 0.003 then, 0.009 now
- `case_key.box[1][1]`: 0.011 then, 0.015 now
- `case_key.box[1][2]`: 0.034 then, 0.0425 now
- `case_key.bytes`: 3624 then, 1964 now
- `case_key.parts[0]`: key__metal then, key__print now
- `case_key.quads`: 17 then, 5 now
- `case_key.sha256`: eb70dcf4827f5860… then, 4e6779aad8ff11b2… now
- `tap_handle.bytes`: 3216 then, 3220 now
- `tap_handle.parts[0]`: handle__metal then, handle__print now
- `tap_handle.sha256`: 3e7b0c00dce5555a… then, cfe841cfa309d166… now

- REQUEST: Play settings builder: fold the records of Antiquities and of the Restrooms into `data/rooms.json`, as R371 (your mail 437, point b). The marks of J7 and J12 have moved: until the fold the game draws each at its old place (J7 1.37 m up, over the key; J12 on the wall at 0.95 m), and the black key and the black handle, which come from `data/props.json`, have nothing lit behind them.
- REQUEST: hand-play checker: measure J7 and J12 again when the bundle and the fold are on `build`, with its own run, on both settings, and the views from inside the hides H17, H18 (Antiquities) and H23 (Restrooms).

## For a hand (your mail 437, point a)

The names of the three parts and their pivots are as they were. What a hand has to know, read from `data/props.json` and the two records of the tip:

| Part | Name, piece | Pivot (map metres: x, up, z), axis | Angle while the fault is on, angle when done | Grip, in the part's own built frame | What changed |
|---|---|---|---|---|---|
| Case door | `case_door`; pieces `frame`, `pane` | (59.194, 0.882, 22.9), the hinge line, upright (`y`); placed turned -90 | -50, 0 | [0.3761, 0.368, 0.4389] | the open angle: -100 then, -50 now. The grip moved with the new lock rail: [-0.0945, 0.368, 0.5703] then. The hand pushes the leaf shut. |
| Case key | `case_key`; piece `key` | (59.2, 1.25, 23.545), its own line out of the post's front (`z`); placed turned -90 | 0, 90 | [0.0, 0.0, 0.0312] | the angles are as they were. The shape is a block now, 18 mm wide and 30 mm high; the grip is the middle of its face, 31.2 mm before the post's front (25 mm then). The red mark stands behind it. |
| Tap handle | `tap_handle`; piece `handle` | (37.9, 0.822, 35.225), the upright through the top of the tap's body (`y`); placed turned 0 | 0, -90 | [0.06, 0.017, 0.0] | **the two angles change places**: -90 while the fault is on and 0 when done then; 0 and -90 now. While the fault is on the lever points east, along the wall; shut, it lies over the spout, towards the room. The grip is 60 mm out along the lever as before, now along the part's own x (then along its z). |

Where the key and the handle sit: the key on the front of the post beside the doorway of the case, 1.25 m up, at the place it had; the handle on the east tap of the counter, at the place it had. Where the marks sit now: J7 at (59.2, 1.25, 23.545), behind the key (then 1.37 m up); J12 at (37.93, 0.82, 35.195), on the face of the counter's new upstand behind the tap (then at (37.9, 0.95, 35.15) on the wall).

## The reading I took, and what is built

R363 and R364 (your mail 406): the key, the door leaf and the tap handle are to be found from 1 m with the flashlight off while the fault is on, "by the light of the tell-tale of its own fault … no new lamp of the room and no change of the level of the room"; the leaf also with the flashlight on, "so the leaf itself is to read as a door under the flashlight".

- STATED from reading `src/game/things.js` on `build` 27ce6f6: the tell-tale of a listed fault is a flat mark 12 cm wide, 5 cm high and 1.2 cm thick that glows red and blinks, and throws no light. So in the dark a part can be seen only **against** it. That is the way I took for the key and the handle, as for the Lobby's buttons (R349) and the Armour hall's keys (R357): the part black, before the mark.
- **The key (J7).** A black block 18 mm wide and 30 mm high, the loose shapes' surface `print`, which is in `data/materials.json` already ({"tint": "#0c0b0a", "gain": 1.0, "rough": 0.7, "metal": 0.0}). Its face leans forward by about 37 degrees: the bottom edge stands 20 mm and the top edge 42.5 mm before the post's front, so the flashlight does not shine back from it (MEASURED on the Armour hall's keys in `rooms-b-43`). It is no flat key with a bow any more. The mark comes down from 1.37 m to 1.25 m, the key's own height, and stands behind it. One part, one body, one draw call, 5 quads (17 then).
- **The handle (J12).** The same shape as before, now black (`print`) and the other way round: the lever points east, along the wall, while the tap runs, and lies over the spout when it is shut. From 1 m before the tap a lever that points at the eye is seen over its own tap and spout, with nothing lit behind it; a lever along the wall is seen from its side, before the mark. For the mark to stand behind it the counter has a low upstand along the wall, 4.5 cm thick, from the counter's top to the map's height of the sinks, in the counter's own plaster: it is part of the piece `sinks`, inside the map's outline and under the map's height of that piece. The mark lies on the upstand's face. The handles of the other two taps are the room's dark metal as before, shut: **the one the hand turns is told from the other two by its tone** (for a ruling, below).
- **The leaf (J7), flashlight on.** Before, the leaf was four thin lines of oak round one pane of glass. Now: an oak frame with a lock rail 8 cm high whose middle is at the key's height, under it a sunk panel of the rough rooms' pale boards (`rough.boards` in `data/materials.json`: {"tex": "old_planks_02", "tint": "#ffffff", "gain": 2.0, "rough": 1.0, "normal": 1.0}), over it the glass. The leaf stands half open, **50 degrees in place of 100**. Why both, MEASURED in the trials below: an oak panel does not read, it stands before the oak base of the case; and the flashlight's spot lies to the right of and below where the eye looks, so a leaf swung past 90 degrees, which stands to the left of the hinge, is mostly outside it. The panel is a third surface on the door: the body is three draw calls in place of two, 28 quads in place of 22.
- **The leaf (J7), flashlight off: not met.** See "Needs a ruling".
- The room files stop the build if this does not hold (`assert`): the key inside the outline of the mark behind it and its face 8 mm or more before the mark's face; the mark's size as the game has it; the handle's whole lever before the mark; the mark on the upstand's face between the counter's top and the map's height of the sinks; taps, handle and upstand inside the map's outline and height of the sinks.

## Needs a ruling

1. **The door leaf in the dark (J7-door-dark-1m): the bar cannot be met within the limit of R348 and R349.** On the tip the leaf with the flashlight off has 368 / 420 / 374 / 451 of its own pixels over the level 12 where 11,460 / 11,937 / 11,892 / 11,904 are wanted (the four runs: desktop, dark half: 368 of 22,920 over 12 (wanted 11,460) by 19.3 in the mean; desktop, bright half: 420 of 23,874 over 12 (wanted 11,937) by 89.4 in the mean; Quest, dark half: 374 of 23,784 over 12 (wanted 11,892) by 22.9 in the mean; Quest, bright half: 451 of 23,807 over 12 (wanted 11,904) by 87.7 in the mean). The leaf's own brightness is 8.9 / 20.3 / 10.7 / 21.2 of 255 and what is behind it 11.9 / 36 / 13.3 / 40. The mark is 12 cm by 5 cm and lights nothing; the leaf at 1 m is 22,920 / 23,874 / 23,784 / 23,807 pixels. In the 28 trials by stills, whatever surface the leaf had (oak, boards, plaster, painted metal, the pale pottery of the vases) and whatever its angle, the leaf was 5.6 to 8.3 of 255 against 5.8 to 6.6 behind it with the flashlight off, and 0 to 5 pixels were over 12. No surface that exists makes a leaf seen in a room that dark; only light on it does. My ways, for your ruling:

- **Way A: the night builder's small light of R356, named for J7 as well.** Counted as a way with what it would need, not as the answer (your mail 437). What it would need:
  - "J7" in `stage.tellLight.codes` of `config/rules.json`: the night builder's file, not mine. The rule as it is on `build` 27ce6f6: {"codes": ["J1"], "color": "#ff2a1a", "candela": 2, "low": 0.5, "reach": 2.5, "out": 0.3} (its long note left out here).
  - The game stands that light 0.3 m before the mark, out into the room. The mark of J7 is on the post south of the doorway; the leaf is hinged at the doorway's north side and stands half open. Worked out from the files' numbers: the light then stands at (58.9, 23.545), which is 0.31 m from the leaf's plane **on its inner side**; the checker's eye at 1 m sees the leaf's outer side. So for the side the eye sees the light needs a place of its own, the field `light` in the fault's line, which the game reads already (`src/game/own.js`). I add no field without a numbered request (your mail 316).
  - It is one more lamp alight in the room while the fault is on. What it costs in measure rows: UNKNOWN, not measured by me.
  - At J1 the light alone did not make the lever made out (your mail 437, STATED).
  - **My measure of it** (in my clone only, the Quest setting, nothing of it in the bundle) had not ended when this mail was written. Its numbers follow in a short note: UNKNOWN until then.
- **Way B: a ruling, nothing built.** The leaf's row in the dark is taken as met by two rows that pass on the tip: the key is found in the dark against the mark (desktop, dark half: 48 of 66 over 12 (wanted 33) by 20.9 in the mean / desktop, bright half: 60 of 66 over 12 (wanted 33) by 79.8 in the mean / Quest, dark half: 48 of 66 over 12 (wanted 33) by 22.1 in the mean / Quest, bright half: 66 of 66 over 12 (wanted 33) by 84.5 in the mean), and the leaf is found under the flashlight (desktop, dark half: 16,952 of 22,920 over 12 (wanted 11,460) by 72.1 in the mean / desktop, bright half: 16,997 of 23,874 over 12 (wanted 11,937) by 73.7 in the mean / Quest, dark half: 17,178 of 23,784 over 12 (wanted 11,892) by 76 in the mean / Quest, bright half: 17,255 of 23,807 over 12 (wanted 11,904) by 77.5 in the mean). The player is led to the place by the mark and the key; the leaf, 0.6 m wide beside them, is then found with the flashlight. This is the plainest way and the one I would take; it is yours to rule.
- **Way C: the leaf as a dark shape before the mark, as the key and the handle are: not possible.** MEASURED in the checker's own pictures: the mark is 678 / 757 / 678 / 678 pixels in the picture of the leaf from 1 m, and 11,460 / 11,937 / 11,892 / 11,904 of the leaf's pixels are wanted. A leaf can be dark against no more than the mark's own area. A larger mark, a second mark or a glow of the leaf are the night builder's and the game's, not mine.

2. **From the map's standing point of J7 the half-open leaf stands close before the eye.** Worked out from the files' numbers (the hinge line, the leaf's width 0.598 m, the map's point of J7 at (58.5, 23.2)): the leaf's nearest point is 0.25 m from that point at 50 degrees; it was 0.42 m at 100 degrees. In the checker's pictures from that point the leaf's dark edge crosses the view (picture 3). The key and the mark show past it, and the leaf is made out from there under the flashlight. I took 50 because the leaf then has its face before the flashlight and the hand pushes it shut. If it is to stand further from the eye, say so: a smaller angle does that (at 40 degrees it would be 0.35 m), and in the trials the leaf with its board panel read under the flashlight at 40, 45, 50 and 55 degrees (the table of trials below); under 40 I did not try this panel.
3. **The black handle of the east tap is told from the grey handles of the other two taps by its tone**, as the four black keys of the Armour hall are (your mail 427 took those as built). The other two are in the room's file and have no surface of the loose shapes.
4. **The tap handle now turns the other way**: along the wall while the tap runs, over the spout when shut. The record's two angles change places (above, "For a hand"). A true quarter-turn tap can be either way; this way the lever is seen from its side before the mark.
5. **The key is a black block now, no key with a bow.** It has to hide little of the mark, stand before it, and not shine back; a flat bow did none of that.
6. **My change takes away the small shadows of the key and of the handle** (the surface `print` casts none in the game; "Your mail 412" below).
7. **A new part in a body that exists, and rows that rise.** Your word of Dec 13 was "no new part and no new material". The leaf's panel is a third surface on the body `case_door` (`frame__boards`; the surface itself is in `data/materials.json` already): one more draw call while the door is in the picture (worked out from the body's three parts; what the room's measure point shows is in the rows named at the end of this point). R363 asks that the leaf read as a door under the flashlight, and in my tries no leaf of oak and glass alone did (try 1, oak panel: 3,598 of 12,448 over 12 (wanted 6,224) by 24.7, NOT made out; before: 3,135 of 12,121 over 12 (wanted 6,061) by 19.4, NOT made out). If the part is not to be, say so: the leaf then goes back to oak and glass and its row under the flashlight fails. The upstand of the Restrooms' counter is new faces in the room's own plaster mesh, no new part and no new draw call. Rows that rise by my change: `antiq`, desktop: geometries 119 then, 120 now; `antiq`, desktop: trianglesWhole 995,076 then, 995,188 now; `rest`, desktop: shadowTriangles 25,178 then, 25,214 now; `rest`, desktop: triangles 236,956 then, 237,028 now; `rest`, desktop: trianglesWhole 995,076 then, 995,188 now; `antiq`, Quest: frameCalls 75 then, 76 now; `antiq`, Quest: geometries 118 then, 119 now; `antiq`, Quest: trianglesWhole 310,079 then, 310,191 now; `rest`, Quest: frameTriangles 176,702 then, 176,810 now; `rest`, Quest: shadowTriangles 25,178 then, 25,214 now; `rest`, Quest: triangles 100,940 then, 101,012 now; `rest`, Quest: trianglesWhole 310,079 then, 310,191 now ("Measure rows" below).
8. **The mark of J7 is wider than the post it lies on.** Seen in the pictures of the key (picture 2 and the checker's own): its end towards the doorway stands over the post's edge. It did so before my change (I did not move it along the wall, only down). The mark's size is the night builder's; the post is the bay's upright of the room's piece `wall_cases`, built by my room file. I did not widen the post.

## The rows: the hand-play checker's own check, run by me

`npm run play -- --only buttons --who J7,J12` (`tools/play-buttons.mjs` of `build` 27ce6f6), kept out of the record with `--to`, on 0f2a728 with the records folded in my clone only; once with the tool's own step and once with `--put 1.25`, a quarter of a second later, so that each part is seen in both halves of the blink, on both settings. The eye is 1 m from the part, 1.62 m up. A part's own pixels are those that differ by more than 2 of 255 with the flashlight on between the picture and the same picture without the part; it passes where half of them or more differ by more than 12 and those differ by 16 or more in the mean. The last lines: desktop "PLAY FAIL: 5 pass, 1 fail"; desktop with `--put 1.25` "PLAY FAIL: 5 pass, 1 fail"; Quest "PLAY FAIL: 5 pass, 1 fail"; Quest with `--put 1.25` "PLAY FAIL: 5 pass, 1 fail".

| Tree | Setting | Part | Flashlight | Half of the mark's blink (read from the picture) | 1 m: its own pixels | 1 m: pixels over 12 of 255 | 1 m: wanted | 1 m: mean difference of those (bar 16) | 1 m: the part, what is behind it (brightness of 255) | 1 m: the checker's line | From the fault's stand: its own pixels | Stand: pixels over 12 | Stand: mean difference | Stand: made out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **the tip 0f2a728** | desktop | case door, the leaf | OFF | dark | 22,920 | 368 | 11,460 | 19.3 | 8.9, 11.9 | FAIL | 30,733 | 62 | 17.3 | NO |
| **the tip 0f2a728** | desktop | case door, the leaf | OFF | bright | 23,874 | 420 | 11,937 | 89.4 | 20.3, 36 | FAIL | 30,905 | 86 | 71.5 | NO |
| **the tip 0f2a728** | Quest | case door, the leaf | OFF | dark | 23,784 | 374 | 11,892 | 22.9 | 10.7, 13.3 | FAIL | 30,133 | 68 | 21.1 | NO |
| **the tip 0f2a728** | Quest | case door, the leaf | OFF | bright | 23,807 | 451 | 11,904 | 87.7 | 21.2, 40 | FAIL | 30,133 | 94 | 77.9 | NO |
| **the tip 0f2a728** | desktop | case door, the leaf | ON | dark | 22,920 | 16,952 | 11,460 | 72.1 | 65.9, 13.3 | PASS | 30,733 | 17,380 | 30.9 | yes |
| **the tip 0f2a728** | desktop | case door, the leaf | ON | bright | 23,874 | 16,997 | 11,937 | 73.7 | 64.8, 15.7 | PASS | 30,905 | 17,423 | 31.1 | yes |
| **the tip 0f2a728** | Quest | case door, the leaf | ON | dark | 23,784 | 17,178 | 11,892 | 76 | 64.4, 10.4 | PASS | 30,133 | 15,199 | 31.7 | yes |
| **the tip 0f2a728** | Quest | case door, the leaf | ON | bright | 23,807 | 17,255 | 11,904 | 77.5 | 65.2, 12.7 | PASS | 30,133 | 15,225 | 32 | yes |
| **the tip 0f2a728** | desktop | case key | OFF | dark | 66 | 48 | 33 | 20.9 | 29.3, 46.7 | PASS | 149 | 112 | 20.7 | yes |
| **the tip 0f2a728** | desktop | case key | OFF | bright | 66 | 60 | 33 | 79.8 | 44.3, 117.6 | PASS | 164 | 127 | 80.8 | yes |
| **the tip 0f2a728** | Quest | case key | OFF | dark | 66 | 48 | 33 | 22.1 | 28.8, 47.3 | PASS | 149 | 112 | 21.9 | yes |
| **the tip 0f2a728** | Quest | case key | OFF | bright | 66 | 66 | 33 | 84.5 | 34.2, 118.7 | PASS | 149 | 149 | 83.7 | yes |
| **the tip 0f2a728** | desktop | case key | ON | dark | 66 | 60 | 33 | 27.2 | 36.2, 61.5 | PASS | 149 | 124 | 28 | yes |
| **the tip 0f2a728** | desktop | case key | ON | bright | 66 | 60 | 33 | 80.8 | 52.1, 126.4 | PASS | 164 | 127 | 83.4 | yes |
| **the tip 0f2a728** | Quest | case key | ON | dark | 66 | 60 | 33 | 28.9 | 32.3, 59.4 | PASS | 149 | 127 | 29.5 | yes |
| **the tip 0f2a728** | Quest | case key | ON | bright | 66 | 66 | 33 | 89 | 37.5, 126.5 | PASS | 149 | 149 | 88.4 | yes |
| **the tip 0f2a728** | desktop | tap handle | OFF | bright | 174 | 135 | 87 | 77.9 | 36.3, 84.8 | PASS | 167 | 109 | 90.1 | yes |
| **the tip 0f2a728** | desktop | tap handle | OFF | dark | 170 | 105 | 85 | 22.2 | 13, 29.9 | PASS | 162 | 103 | 22.1 | yes |
| **the tip 0f2a728** | Quest | tap handle | OFF | bright | 170 | 156 | 85 | 81.9 | 25.3, 106.7 | PASS | 162 | 150 | 78.3 | yes |
| **the tip 0f2a728** | Quest | tap handle | OFF | dark | 170 | 105 | 85 | 23.1 | 10, 28.3 | PASS | 162 | 103 | 23 | yes |
| **the tip 0f2a728** | desktop | tap handle | ON | bright | 174 | 144 | 87 | 69.3 | 62.8, 121.4 | PASS | 167 | 114 | 80.3 | yes |
| **the tip 0f2a728** | desktop | tap handle | ON | dark | 170 | 139 | 85 | 24.6 | 39.3, 60.5 | PASS | 162 | 112 | 26.9 | yes |
| **the tip 0f2a728** | Quest | tap handle | ON | bright | 170 | 166 | 85 | 80.2 | 40, 118.5 | PASS | 162 | 157 | 77.4 | yes |
| **the tip 0f2a728** | Quest | tap handle | ON | dark | 170 | 144 | 85 | 27.5 | 26.9, 51.3 | PASS | 162 | 115 | 30.1 | yes |

Error lines of the runs themselves, not hidden: desktop: "J12: The AudioContext encountered an error from the audio device or the WebAudio renderer." / "J7: The AudioContext encountered an error from the audio device or the WebAudio renderer.". Each is the test browser's sound device. My three runs before the commit had none; I changed no sound. Why it came: UNKNOWN.

Plainly, by the worse half of each setting:

- case door, the leaf, flashlight OFF: desktop, worse half (dark): 368 of 22,920 over 12 (wanted 11,460) by 19.3 in the mean, **NOT made out**; Quest, worse half (dark): 374 of 23,784 over 12 (wanted 11,892) by 22.9 in the mean, **NOT made out**.
- case door, the leaf, flashlight ON: desktop, worse half (bright): 16,997 of 23,874 over 12 (wanted 11,937) by 73.7 in the mean, made out; Quest, worse half (dark): 17,178 of 23,784 over 12 (wanted 11,892) by 76 in the mean, made out.
- case key, flashlight OFF: desktop, worse half (dark): 48 of 66 over 12 (wanted 33) by 20.9 in the mean, made out; Quest, worse half (dark): 48 of 66 over 12 (wanted 33) by 22.1 in the mean, made out.
- case key, flashlight ON: desktop, worse half (dark): 60 of 66 over 12 (wanted 33) by 27.2 in the mean, made out; Quest, worse half (dark): 60 of 66 over 12 (wanted 33) by 28.9 in the mean, made out.
- tap handle, flashlight OFF: desktop, worse half (dark): 105 of 170 over 12 (wanted 85) by 22.2 in the mean, made out; Quest, worse half (dark): 105 of 170 over 12 (wanted 85) by 23.1 in the mean, made out.
- tap handle, flashlight ON: desktop, worse half (dark): 139 of 170 over 12 (wanted 85) by 24.6 in the mean, made out; Quest, worse half (dark): 144 of 170 over 12 (wanted 85) by 27.5 in the mean, made out.

- Rows that fail: case door, the leaf, desktop, flashlight off, dark half (368 of 22,920 over 12 (wanted 11,460) by 19.3 in the mean); case door, the leaf, desktop, flashlight off, bright half (420 of 23,874 over 12 (wanted 11,937) by 89.4 in the mean); case door, the leaf, Quest, flashlight off, dark half (374 of 23,784 over 12 (wanted 11,892) by 22.9 in the mean); case door, the leaf, Quest, flashlight off, bright half (451 of 23,807 over 12 (wanted 11,904) by 87.7 in the mean).
- Rows that pass ON THE BAR (within 0.1 of the mean 16, or with exactly the pixels wanted), which is no pass: none.
- The thinnest passing row, the door in the dark set aside: 105 of 170 own pixels over 12 where 85 are wanted. The least mean of a passing row: 20.9 (bar 16).
- From the fault's own standing point of the map, not made out (the door in the dark set aside): none.

Before, and the two tries before the commit (desktop setting, the tool's own step only; the Quest setting and the other half of these: UNKNOWN, not run):

| Tree | Setting | Part | Flashlight | Half of the mark's blink (read from the picture) | 1 m: its own pixels | 1 m: pixels over 12 of 255 | 1 m: wanted | 1 m: mean difference of those (bar 16) | 1 m: the part, what is behind it (brightness of 255) | 1 m: the checker's line | From the fault's stand: its own pixels | Stand: pixels over 12 | Stand: mean difference | Stand: made out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| before: 31e7c89 | desktop | case door, the leaf | OFF | dark | 12,121 | 0 | 6,061 | 0 | 6.3, 9.3 | FAIL | 30,565 | 1 | 12 | NO |
| before: 31e7c89 | desktop | case door, the leaf | ON | dark | 12,121 | 3,135 | 6,061 | 19.4 | 12.1, 19.6 | FAIL | 30,565 | 810 | 22.7 | NO |
| before: 31e7c89 | desktop | case key | OFF | dark | 24 | 0 | 12 | 0 | -, - | FAIL | 37 | 0 | 0 | NO |
| before: 31e7c89 | desktop | case key | ON | dark | 24 | 15 | 12 | 24.5 | 68.6, 57.1 | PASS | 37 | 19 | 29.1 | yes |
| before: 31e7c89 | desktop | tap handle | OFF | bright | 186 | 2 | 93 | 12.4 | 11, 15.8 | FAIL | 171 | 1 | 12.4 | NO |
| before: 31e7c89 | desktop | tap handle | ON | bright | 186 | 147 | 93 | 65.3 | 53.1, 99.4 | PASS | 171 | 133 | 68.2 | yes |
| try 1 (not committed) | desktop | case door, the leaf | OFF | dark | 12,448 | 8 | 6,224 | 13.1 | 8.7, 8.7 | FAIL | 20,430 | 0 | 0 | NO |
| try 1 (not committed) | desktop | case door, the leaf | ON | dark | 12,448 | 3,598 | 6,224 | 24.7 | 8.9, 18.9 | FAIL | 20,430 | 1,233 | 17.7 | NO |
| try 1 (not committed) | desktop | case key | OFF | dark | 66 | 48 | 33 | 20.9 | 29.3, 46.7 | PASS | 149 | 112 | 20.7 | yes |
| try 1 (not committed) | desktop | case key | ON | dark | 66 | 60 | 33 | 27.2 | 36.2, 61.5 | PASS | 149 | 124 | 28 | yes |
| try 1 (not committed) | desktop | tap handle | OFF | bright | 174 | 135 | 87 | 77.9 | 36.3, 84.8 | PASS | 166 | 109 | 90.1 | yes |
| try 1 (not committed) | desktop | tap handle | ON | bright | 174 | 144 | 87 | 69.3 | 62.8, 121.4 | PASS | 166 | 115 | 79.8 | yes |
| try 2 (the built files of the tip, before the commit) | desktop | case door, the leaf | OFF | dark | 22,920 | 368 | 11,460 | 19.3 | 8.9, 11.9 | FAIL | 30,733 | 62 | 17.3 | NO |
| try 2 (the built files of the tip, before the commit) | desktop | case door, the leaf | ON | dark | 22,920 | 16,952 | 11,460 | 72.1 | 65.9, 13.3 | PASS | 30,733 | 17,380 | 30.9 | yes |
| try 2 (the built files of the tip, before the commit) | desktop | case key | OFF | dark | 66 | 48 | 33 | 20.9 | 29.3, 46.7 | PASS | 149 | 112 | 20.8 | yes |
| try 2 (the built files of the tip, before the commit) | desktop | case key | ON | dark | 66 | 60 | 33 | 27.2 | 36.2, 61.5 | PASS | 149 | 124 | 28 | yes |

- Before (31e7c89, the files of `rooms-b-43`), by the rows above: the leaf not made out with the flashlight off nor on; the key and the handle not made out with it off, made out with it on. That is what your mail 406 says the checker found (STATED there; the checker's own numbers I have not seen).
- Try 1, not committed: the key and the handle as in the tip; the leaf with an oak panel up to the shelf's height, open 135 degrees (read from my patch file of that try). The leaf under the flashlight was not made out.
- Try 2 is the tip's own built files, measured before I committed them (J7 only).

## The trials of the leaf (stills of mine; nothing of them kept)

`npm run still -- --take spot`, desktop setting, 960 by 540, the eye where the checker's eye is (1 m west of the hinge line, 1.62 m up, looking at the leaf's origin), with the flashlight on and off, with and without the leaf; counted as the checker counts. No mark of the night is in a still. For each trial the loose shape was built again with another surface or another lock rail and put at another angle, and the room file and the built shape were put back after. "all" is frame and panel in the surface named; "panel" the panel only; "low" a panel that ends under a lock rail whose top is at the height named; "wood" the oak. "crock" is the pale pottery of the vases, "mopwood" the wood of the mop's handle: surfaces of the loose shapes.

| Trial (my tag) | Hinge line z; turn given to the still, degrees; open angle | Flashlight ON: own pixels | over 12 | share, in 100 | mean of those | the leaf, behind it | Flashlight OFF: over 12 | the leaf, behind it |
|---|---|---|---|---|---|---|---|---|
| wood (surf.log) | 22.9; -225; 135 | 14,827 | 4,426 | 29.9 | 25.0 | 9.0, 19.4 | 0 | 5.6, 6.6 |
| crock (surf.log) | 22.9; -225; 135 | 15,497 | 8,316 | 53.7 | 53.4 | 44.1, 19.3 | 0 | 5.8, 6.4 |
| plaster (surf.log) | 22.9; -225; 135 | 15,351 | 8,407 | 54.8 | 56.6 | 46.6, 19.5 | 0 | 5.7, 6.4 |
| metal (surf.log) | 22.9; -225; 135 | 15,140 | 6,291 | 41.6 | 24.3 | 21.5, 19.2 | 0 | 5.6, 6.5 |
| boards (surf.log) | 22.9; -225; 135 | 14,840 | 7,003 | 47.2 | 33.7 | 28.8, 19.1 | 0 | 5.6, 6.4 |
| crock (surfp.log) | 22.9; -225; 135 | 14,243 | 5,897 | 41.4 | 43.5 | 32.6, 19.6 | 0 | 5.7, 6.4 |
| l45-low-1.30 (trial-l45.log) | 22.9; -135; 45 | 34,068 | 22,443 | 65.9 | 86.1 | 76.5, 23.5 | 3 | 7.0, 5.8 |
| l45-low-1.15 (trial-l45.log) | 22.9; -135; 45 | 26,312 | 11,639 | 44.2 | 85.8 | 62.9, 25.6 | 3 | 6.5, 5.8 |
| m40-low-1.29-boards (trial-m40.log) | 22.9; -130; 40 | 32,329 | 21,173 | 65.5 | 56.1 | 54.7, 22.0 | 0 | 6.2, 5.8 |
| m45-low-1.29-crock (trial-m45.log) | 22.9; -135; 45 | 33,602 | 21,761 | 64.8 | 86.7 | 75.9, 23.7 | 3 | 7.0, 5.8 |
| m45-low-1.29-boards (trial-m45.log) | 22.9; -135; 45 | 33,450 | 21,195 | 63.4 | 55.4 | 54.0, 23.4 | 3 | 6.3, 5.8 |
| m45-low-1.29-plaster (trial-m45.log) | 22.9; -135; 45 | 33,724 | 21,786 | 64.6 | 90.0 | 78.0, 23.8 | 3 | 7.1, 5.8 |
| m45-low-1.29-mopwood (trial-m45.log) | 22.9; -135; 45 | 33,705 | 20,233 | 60.0 | 33.3 | 38.8, 23.2 | 3 | 6.0, 5.8 |
| m50-low-1.29-boards (trial-m50.log) | 22.9; -140; 50 | 34,079 | 20,916 | 61.4 | 54.1 | 53.1, 25.2 | 0 | 6.3, 5.8 |
| m55-low-1.29-boards (trial-m55.log) | 22.9; -145; 55 | 34,568 | 20,272 | 58.6 | 50.9 | 50.9, 27.4 | 0 | 6.3, 5.8 |
| mir-wood (trial-mir.log) | 23.5; -135; hung on the other side | 35,643 | 20,873 | 58.6 | 33.3 | 18.0, 37.6 | 3 | 5.6, 6.1 |
| mir-all-crock (trial-mir.log) | 23.5; -135; hung on the other side | 51,378 | 30,227 | 58.8 | 74.1 | 75.7, 32.7 | 0 | 7.9, 6.2 |
| mir-panel-crock (trial-mir.log) | 23.5; -135; hung on the other side | 39,245 | 25,387 | 64.7 | 62.6 | 72.5, 35.4 | 3 | 7.6, 6.2 |
| s120-all-crock (trial-s120.log) | 22.9; -210; 120 | 19,415 | 9,422 | 48.5 | 46.7 | 34.6, 18.3 | 5 | 5.8, 6.3 |
| s150-all-crock (trial-s150.log) | 22.9; -240; 150 | 13,062 | 7,075 | 54.2 | 59.1 | 50.6, 20.4 | 0 | 5.7, 6.4 |
| s170-all-crock (trial-s170.log) | 22.9; -260; 170 | 10,901 | 6,386 | 58.6 | 57.4 | 54.7, 21.6 | 0 | 5.7, 6.5 |
| s35-panel-crock (trial-s35.log) | 22.9; -125; 35 | 38,596 | 23,286 | 60.3 | 86.2 | 69.8, 18.3 | 0 | 7.5, 6.0 |
| s35-all-crock (trial-s35.log) | 22.9; -125; 35 | 49,891 | 28,351 | 56.8 | 92.6 | 72.7, 19.4 | 0 | 7.8, 6.1 |
| s45-wood (trial-s45.log) | 22.9; -135; 45 | 28,550 | 6,497 | 22.8 | 21.2 | 19.3, 24.0 | 3 | 5.8, 5.9 |
| s45-panel-crock (trial-s45.log) | 22.9; -135; 45 | 44,521 | 24,713 | 55.5 | 83.6 | 65.4, 19.6 | 3 | 8.0, 6.0 |
| s45b-all-crock (trial-s45b.log) | 22.9; -135; 45 | 63,535 | 29,603 | 46.6 | 92.5 | 63.5, 19.2 | 0 | 8.3, 6.1 |
| s55-panel-crock (trial-s55.log) | 22.9; -145; 55 | 45,138 | 24,826 | 55.0 | 75.1 | 62.5, 23.0 | 1 | 8.2, 5.9 |
| s60-wood (trial-s60.log) | 22.9; -150; 60 | 38,558 | 12,372 | 32.1 | 27.8 | 18.3, 27.3 | 0 | 5.8, 5.8 |

What I took from them: (1) with the flashlight off nothing is over the bar in any trial; (2) oak before oak does not read; (3) a leaf to the right of the hinge with a pale panel reads; (4) a panel that ends at the key's height reads better than one up to the shelf, because the upper part of the leaf is outside the flashlight's spot; (5) hung on the other side of the doorway the leaf would read as well, but that changes the pivot and the room's piece, so I did not take it.

## Your mail 412: sizes, how far proud, shadows

- The key: its box in `data/props.json` is [[-0.009, -0.015, -0.026], [0.009, 0.015, 0.0425]]; the longest side is 0.0685 m (0.034 m then). Its face stands 20 to 42.5 mm proud of the post's front, which is 8 to 30.5 mm before the mark's face.
- The handle: its box is [[-0.012, 0.0, -0.008], [0.07, 0.024, 0.008]], unchanged; the longest side is 0.082 m. The lever's side stands 10 mm before the mark's face (worked out from the files' numbers: the tap stands 75 mm off the wall, the upstand is 45 mm thick, the mark 12 mm, half the lever's width 8 mm).
- **Shadows, plainly.** Both parts are 0.02 m and more, so by size they would cast a shadow on both Play settings (`noShadowUnder` 0.02 on the Quest setting and 0.02 on the desktop setting). But both are now of the surface `print`, and `src/world/props.js` (`NO_SHADOW`: 'print', 'water', 'glass') lets a part of that surface cast no shadow at any size. Until this bundle both were the room's painted metal and did cast one. **So my change takes away the small shadow of the key and of the handle.** Every row above is measured as the game draws them: without a shadow of theirs. With a shadow: UNKNOWN; it cannot be had without a change of the game's file, which is not mine. The door's oak frame and its board panel cast a shadow as before; the glass does not.

## The build

`--room <room> --bake 512 --bake-samples 64` and `--room <room> --props 1`, in the tree of 31e7c89, committed after as the tip 0f2a728. Both rooms were built twice with the first edits (8:18:26 AM to 8:22:10 AM MT), then Antiquities twice again with the leaf as it is now (9:09:54 AM to 9:12:21 AM MT); each time every file of the second build was the same as of the first, and every built file of the tip has the sum of those builds. Seconds: Antiquities 73 and 72 for the room, 1 and 1 for its loose shapes; Restrooms 36 and 35 for the room, 1 and 1 for its loose shape.

| File | Bytes | sha256 (first 16) | Against 31e7c89 |
|---|---|---|---|
| `public/rooms/antiq.glb` | 570,080 | 167edeb6cedce7ad… | holds |
| `public/rooms/antiq_air.exr` | 64,561 | 9f94dcc1bb06c0be… | holds |
| `public/rooms/antiq_light.exr` | 988,908 | e8055b520d0b3cc7… | holds |
| `data/props.json` | 28,702 then, 28,725 now | a2f44e15c9a76dff… then, 469d125003124a9b… now | changes |
| `data/rooms/antiq.json` | 3,457 then, 3,456 now | 817d939e0b4d999f… then, 26e64e65717e6ecb… now | changes |
| `data/rooms/rest.json` | 2,156 then, 2,142 now | 662672e86ae613d9… then, 514410f95f1f6d1d… now | changes |
| `public/props/case_door.glb` | 5,336 then, 7,044 now | 33f5ae8db8a8f323… then, 5e85c2dcc27c8734… now | changes |
| `public/props/case_key.glb` | 3,624 then, 1,964 now | eb70dcf4827f5860… then, 4e6779aad8ff11b2… now | changes |
| `public/props/tap_handle.glb` | 3,216 then, 3,220 now | 3e7b0c00dce5555a… then, cfe841cfa309d166… now | changes |
| `public/rooms/rest.glb` | 95,816 then, 98,916 now | c79370627c63f21a… then, a320e81107d2c216… now | changes |
| `public/rooms/rest_air.exr` | 4,629 then, 4,621 now | 375191d635e614cc… then, a31615e48d66f156… now | changes |
| `public/rooms/rest_light.exr` | 673,199 then, 676,641 now | e67395810e340720… then, 68b69cecc85eb6fe… now | changes |

**The three room files of Antiquities keep their bytes**: the door and the key are loose shapes, and the mark is the night's. The Restrooms' room files change, because the counter has its upstand and the two fixed handles are built by the same function as the loose one; its baked sheets are built again.

The loose shapes of all six of my rooms built again (`--props 1`) on the clean tip: "PROPS HOLD on 0f2a728 10:46:22 AM (30 files)". So `data/props.json` and every `public/props/*.glb` of the tip are what the build gives.

## The six checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 0f2a728 with the records folded in my clone only | 10:15 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 10:17 AM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 10:21 AM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 10:31 AM | "PASS" (both settings) |
| `npm run feed` | the same | 10:46 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | **the clean tip 0f2a728, the one sent** (nothing folded) | 10:47 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 10:49 AM | "SMOKE PASS" |
| `npm run gate` | the same | 10:49 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 3007 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` 27ce6f6 by itself, checked out in my clone and back again | 10:50 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 0f2a728 (nothing folded) | 10:49:23 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mails 230, 331 and 437: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 10:49 AM; 10:49 AM | "OWN THINGS PASS"; "OWN THINGS PASS" |
| `npm run play -- --only buttons --who J7,J12 --tier desktop` (the hand-play checker's; kept out of the record with `--to`) | 0f2a728 with the records folded in my clone only | 9:42 AM | "PLAY FAIL: 5 pass, 1 fail" (the run's own error lines: J12: The AudioContext encountered an error from the audio device or the WebAudio renderer.; J7: The AudioContext encountered an error from the audio device or the WebAudio renderer.) |
| `npm run play -- --only buttons --who J7,J12 --tier desktop --put 1.25` (the hand-play checker's; kept out of the record with `--to`) | 0f2a728 with the records folded in my clone only | 9:57 AM | "PLAY FAIL: 5 pass, 1 fail" |
| `npm run play -- --only buttons --who J7,J12 --tier quest` (the hand-play checker's; kept out of the record with `--to`) | 0f2a728 with the records folded in my clone only | 10:06 AM | "PLAY FAIL: 5 pass, 1 fail" |
| `npm run play -- --only buttons --who J7,J12 --tier quest --put 1.25` (the hand-play checker's; kept out of the record with `--to`) | 0f2a728 with the records folded in my clone only | 10:14 AM | "PLAY FAIL: 5 pass, 1 fail" |

The five Film hashes of the tip are the five of `build` 27ce6f6 by itself and the five that have stood until now.

## Measure rows

`npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` on 0f2a728 with the records folded in my clone only. Beside each row the row of the same point from `rooms-b-43` (on the game of build 57a3e01). All fourteen rows are "under". The heaviest frame of two eyes is 148 calls (`armour`, Quest setting). Draw calls of one eye at each room's own point, Quest and desktop setting: Restrooms 56 and 72; Security office 48 and 64; Lobby 81 and 97; Armour hall 84 and 100; Antiquities 44 and 60; Loading dock 36 and 52.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rest`, quest, `rooms-b-43`, 3adc3ec | 56 | 9 | 99,316 | 103 | 174,266 | 40 | 121 | 54 | 220.6 | 15.4 | under |
| `rest`, quest, 0f2a728 | 56 | 9 | 101,012 | 103 | 176,810 | 40 | 119 | 54 | 220.6 | 15.5 | under |
| `rest`, desktop, `rooms-b-43`, 3adc3ec | 72 | 9 | 235,332 | (one eye) | (one eye) | 44 | 124 | 71 | 412.1 | 43.5 | under |
| `rest`, desktop, 0f2a728 | 72 | 9 | 237,028 | (one eye) | (one eye) | 44 | 122 | 71 | 412.1 | 43.6 | under |
| `office`, quest, `rooms-b-43`, 3adc3ec | 48 | 9 | 87,838 | 87 | 130,550 | 35 | 118 | 53 | 220.6 | 15.4 | under |
| `office`, quest, 0f2a728 | 48 | 9 | 88,686 | 87 | 132,246 | 35 | 116 | 53 | 220.6 | 15.5 | under |
| `office`, desktop, `rooms-b-43`, 3adc3ec | 64 | 9 | 87,854 | (one eye) | (one eye) | 39 | 119 | 70 | 412.0 | 43.5 | under |
| `office`, desktop, 0f2a728 | 64 | 9 | 88,702 | (one eye) | (one eye) | 39 | 117 | 70 | 412.0 | 43.6 | under |
| `lobby`, quest, `rooms-b-43`, 3adc3ec | 79 | 20 | 237,964 | 138 | 358,685 | 47 | 129 | 59 | 236.6 | 15.4 | under |
| `lobby`, quest, 0f2a728 | 81 | 22 | 239,190 | 140 | 360,269 | 47 | 128 | 59 | 236.6 | 15.5 | under |
| `lobby`, desktop, `rooms-b-43`, 3adc3ec | 95 | 20 | 509,982 | (one eye) | (one eye) | 51 | 134 | 76 | 428.1 | 43.5 | under |
| `lobby`, desktop, 0f2a728 | 97 | 22 | 511,208 | (one eye) | (one eye) | 51 | 133 | 76 | 428.1 | 43.6 | under |
| `armour`, quest, `rooms-b-43`, 3adc3ec | 82 | 18 | 204,146 | 146 | 310,156 | 48 | 131 | 58 | 236.7 | 15.4 | under |
| `armour`, quest, 0f2a728 | 84 | 20 | 204,166 | 148 | 310,176 | 48 | 129 | 58 | 236.7 | 15.5 | under |
| `armour`, desktop, `rooms-b-43`, 3adc3ec | 98 | 18 | 340,162 | (one eye) | (one eye) | 52 | 134 | 75 | 428.2 | 43.5 | under |
| `armour`, desktop, 0f2a728 | 100 | 20 | 340,182 | (one eye) | (one eye) | 52 | 132 | 75 | 428.2 | 43.6 | under |
| `antiq`, quest, `rooms-b-43`, 3adc3ec | 44 | 13 | 79,960 | 75 | 122,204 | 38 | 116 | 53 | 220.6 | 15.4 | under |
| `antiq`, quest, 0f2a728 | 44 | 12 | 81,550 | 76 | 124,594 | 38 | 119 | 53 | 220.6 | 15.5 | under |
| `antiq`, desktop, `rooms-b-43`, 3adc3ec | 60 | 13 | 79,976 | (one eye) | (one eye) | 42 | 117 | 70 | 412.1 | 43.5 | under |
| `antiq`, desktop, 0f2a728 | 60 | 12 | 81,566 | (one eye) | (one eye) | 42 | 120 | 70 | 412.1 | 43.6 | under |
| `dock`, quest, `rooms-b-43`, 3adc3ec | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 115 | 53 | 220.5 | 15.4 | under |
| `dock`, quest, 0f2a728 | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 115 | 53 | 220.5 | 15.5 | under |
| `dock`, desktop, `rooms-b-43`, 3adc3ec | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 116 | 70 | 412.0 | 43.5 | under |
| `dock`, desktop, 0f2a728 | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 116 | 70 | 412.0 | 43.6 | under |
| `start`, quest, `rooms-b-43`, 3adc3ec | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 120 | 56 | 236.6 | 15.4 | under |
| `start`, quest, 0f2a728 | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 120 | 56 | 236.6 | 15.5 | under |
| `start`, desktop, `rooms-b-43`, 3adc3ec | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 128 | 73 | 428.0 | 43.5 | under |
| `start`, desktop, 0f2a728 | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 128 | 73 | 428.0 | 43.6 | under |

What differs from the rows of `rooms-b-43`: `rest`, quest: frameTriangles 174266 then, 176810 now; geometries 121 then, 119 now; shadowTriangles 24366 then, 25214 now; triangles 99316 then, 101012 now; trianglesWhole 308455 then, 310191 now; vertexMB 15.4 then, 15.5 now / `rest`, desktop: geometries 124 then, 122 now; shadowTriangles 24366 then, 25214 now; triangles 235332 then, 237028 now; trianglesWhole 993452 then, 995188 now; vertexMB 43.5 then, 43.6 now / `office`, quest: frameTriangles 130550 then, 132246 now; geometries 118 then, 116 now; triangles 87838 then, 88686 now; trianglesWhole 308455 then, 310191 now; vertexMB 15.4 then, 15.5 now / `office`, desktop: geometries 119 then, 117 now; triangles 87854 then, 88702 now; trianglesWhole 993452 then, 995188 now; vertexMB 43.5 then, 43.6 now / `lobby`, quest: calls 79 then, 81 now; frameCalls 138 then, 140 now; frameTriangles 358685 then, 360269 now; geometries 129 then, 128 now; shadowCalls 20 then, 22 now; shadowTriangles 117243 then, 118111 now; triangles 237964 then, 239190 now; trianglesWhole 308455 then, 310191 now; vertexMB 15.4 then, 15.5 now / `lobby`, desktop: calls 95 then, 97 now; geometries 134 then, 133 now; shadowCalls 20 then, 22 now; shadowTriangles 117243 then, 118111 now; triangles 509982 then, 511208 now; trianglesWhole 993452 then, 995188 now; vertexMB 43.5 then, 43.6 now / `armour`, quest: calls 82 then, 84 now; frameCalls 146 then, 148 now; frameTriangles 310156 then, 310176 now; geometries 131 then, 129 now; shadowCalls 18 then, 20 now; shadowTriangles 98136 then, 98156 now; triangles 204146 then, 204166 now; trianglesWhole 308455 then, 310191 now; vertexMB 15.4 then, 15.5 now / `armour`, desktop: calls 98 then, 100 now; geometries 134 then, 132 now; shadowCalls 18 then, 20 now; shadowTriangles 98136 then, 98156 now; triangles 340162 then, 340182 now; trianglesWhole 993452 then, 995188 now; vertexMB 43.5 then, 43.6 now / `antiq`, quest: frameCalls 75 then, 76 now; frameTriangles 122204 then, 124594 now; geometries 116 then, 119 now; shadowCalls 13 then, 12 now; shadowTriangles 37716 then, 38506 now; triangles 79960 then, 81550 now; trianglesWhole 308455 then, 310191 now; vertexMB 15.4 then, 15.5 now / `antiq`, desktop: geometries 117 then, 120 now; shadowCalls 13 then, 12 now; shadowTriangles 37716 then, 38506 now; triangles 79976 then, 81566 now; trianglesWhole 993452 then, 995188 now; vertexMB 43.5 then, 43.6 now / `dock`, quest: trianglesWhole 308455 then, 310191 now; vertexMB 15.4 then, 15.5 now / `dock`, desktop: trianglesWhole 993452 then, 995188 now; vertexMB 43.5 then, 43.6 now / `start`, quest: trianglesWhole 308455 then, 310191 now; vertexMB 15.4 then, 15.5 now / `start`, desktop: trianglesWhole 993452 then, 995188 now; vertexMB 43.5 then, 43.6 now. Between the two runs stand my change and the builds from 57a3e01 to 27ce6f6; so I took the two rooms I touched apart (below).

**Taken apart for the two rooms of this bundle**: `npm run measure -- --point antiq,rest` on the same tree 0f2a728 (the same game, the records folded in my clone only) with the 11 files of my commit as they were before it (31e7c89) put in for the run and put back after (10:50:26 AM to 10:51:22 AM MT), against the rows of the tip above. What my change alone moves: `antiq`, desktop: geometries 119 then, 120 now, shadowCalls 13 then, 12 now, shadowTriangles 38528 then, 38506 now, triangles 81600 then, 81566 now, trianglesWhole 995076 then, 995188 now; `rest`, desktop: geometries 124 then, 122 now, shadowTriangles 25178 then, 25214 now, triangles 236956 then, 237028 now, trianglesWhole 995076 then, 995188 now; `antiq`, quest: frameCalls 75 then, 76 now, frameTriangles 124640 then, 124594 now, geometries 118 then, 119 now, shadowCalls 13 then, 12 now, shadowTriangles 38528 then, 38506 now, triangles 81584 then, 81550 now, trianglesWhole 310079 then, 310191 now; `rest`, quest: frameTriangles 176702 then, 176810 now, geometries 121 then, 119 now, shadowTriangles 25178 then, 25214 now, triangles 100940 then, 101012 now, trianglesWhole 310079 then, 310191 now. Every other number of those four rows is the same before and after.
Plainly: **rows rise by my change**: `antiq`, desktop, geometries: 119 then, 120 now; `antiq`, desktop, trianglesWhole: 995076 then, 995188 now; `rest`, desktop, shadowTriangles: 25178 then, 25214 now; `rest`, desktop, triangles: 236956 then, 237028 now; `rest`, desktop, trianglesWhole: 995076 then, 995188 now; `antiq`, quest, frameCalls: 75 then, 76 now; `antiq`, quest, geometries: 118 then, 119 now; `antiq`, quest, trianglesWhole: 310079 then, 310191 now; `rest`, quest, frameTriangles: 176702 then, 176810 now; `rest`, quest, shadowTriangles: 25178 then, 25214 now; `rest`, quest, triangles: 100940 then, 101012 now; `rest`, quest, trianglesWhole: 310079 then, 310191 now. The door's leaf has a third surface (the panel of boards), which is one draw call more for that body wherever it is drawn, and the counter's upstand adds quads to the Restrooms. I add no material: the boards are in `data/materials.json`. The rows are "under" all the same. For your ruling whether these are rows that "may rise".

Start check (`npm run measure -- --start --size 640x360`) on 0f2a728: "PASS" on both settings, no error line, the same pictures; at ready and at dawn: Quest: programs 365 and 365, geometries 185 and 185, textures 65 and 65; desktop: programs 210 and 210, geometries 195 and 195, textures 82 and 82.

## The feed

`npm run feed` on 0f2a728: "FEED PASS".

| Camera | 0f2a728: mean of 255; share over 16 of 255, in 100 | 3adc3ec (the feed of `rooms-b-43`) |
|---|---|---|
| 1, Lobby | 73.7; 99.4 | 73.7; 99.4 |
| 2, Great Hall | 34.7; 89.3 | 34.7; 89.3 |
| 3, Armour hall | 80.4; 96.5 | 80.4; 96.5 |
| 4, Sculpture court | 48.2; 95.2 | 48.2; 95.2 |
| 5, Antiquities | 44.3; 91.9 | 44.3; 91.9 |
| 6, Paintings | 55.8; 94.8 | 55.8; 94.8 |
| 7, Service corridor | 45.4; 95.5 | 45.4; 95.5 |
| 8, Storage | 79.4; 99.9 | 79.4; 99.9 |
| 9, Loading dock | 72.9; 99.4 | 72.9; 99.4 |

Against the feed of `rooms-b-43`: every camera the same.

## Lines of sight, triangles, stand-ins (the two rooms)

- Antiquities, the line measure (`out/work/lines.py`, my own tool) on the tip's `antiq.glb`: "SUM of lines that pass, antiq: 218; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-41`. Triangles: 570080 bytes {'antiq_case': 36, 'antiq_floor': 40, 'antiq_metal': 286, 'antiq_plaster': 4666, 'antiq_wood': 1544} sum 6572 (`rooms-b-41`: 570080 bytes {'antiq_case': 36, 'antiq_floor': 40, 'antiq_metal': 286, 'antiq_plaster': 4666, 'antiq_wood': 1544} sum 6572).
- Restrooms, the line measure (`out/work/lines.py`, my own tool) on the tip's `rest.glb`: "SUM of lines that pass, rest: 0; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-41`. Triangles: 98916 bytes {'rest_floor': 10, 'rest_metal': 246, 'rest_plaster': 520, 'rest_wood': 322} sum 1098 (`rooms-b-41`: 95816 bytes {'rest_floor': 10, 'rest_metal': 246, 'rest_plaster': 484, 'rest_wood': 322} sum 1062).
- `tools/standcheck.mjs`, the three stand-ins at the places I used before, Quest setting, flashlight off, on 0f2a728 with the records folded in my clone only (10:54:44 AM MT):

| Room | Stand-in (Quest setting, flashlight off) | Stands at; metres from the eye | The figure, of 255 | Behind it | Mean difference | Share differing by 2 or more | by 6 or more | Against my run of `rooms-b-41` |
|---|---|---|---|---|---|---|---|---|
| Antiquities | statue | (47.3, 17.3); 4.95 | 7.43 | 14.26 | 6.92 | 0.886 | 0.715 | the same |
| Antiquities | lamplighter | (47.3, 17.3); 4.95 | 14.35 | 17.33 | 3.59 | 0.551 | 0.342 | the same |
| Antiquities | listener | (47.3, 17.3); 4.95 | 19.51 | 20.39 | 2.15 | 0.374 | 0.112 | the same |
| Restrooms | statue | (34.6, 37.5); 5.29 | 5.96 | 37.35 | 31.39 | 0.868 | 0.652 | the same |
| Restrooms | lamplighter | (34.6, 37.5); 5.29 | 20.59 | 25.16 | 21.7 | 0.969 | 0.842 | differs |
| Restrooms | listener | (34.6, 37.5); 5.29 | 31.27 | 8.88 | 22.52 | 0.927 | 0.829 | the same |

What differs from my run of `rooms-b-41`: Restrooms, lamplighter: figureMeanLuminance 20.58 then, 20.59 now; meanDifference 21.69 then, 21.7 now; shareOfFigureDifferingBy6OrMore 0.841 then, 0.842 now.

## Hides

Hides of the two rooms (`data/map.json`): H17 and H18 in Antiquities, H23 in the Restrooms. No piece of a hide is touched by my change: every outline and every opening is as it was. In Antiquities the room's three built files keep their bytes. In the Restrooms the room file changes only where it builds the counter (the piece `sinks`: the upstand; the stalls' lines are not in the diff). The built room there is one mesh a surface, corners then and now: `rest_floor` 20 and 20; `rest_metal` 492 and 492; `rest_plaster` 968 and 1,040; `rest_wood` 644 and 644; the bytes of those that keep their count change too, which I take for the light map laid out again: STATED, I did not compare them corner by corner.

What may have changed in the view from inside them, so that the hand-play checker measures again:

- H17 and H18 (Antiquities): the door's leaf stands at 50 degrees in place of 100 and has a pale panel; the key is a black block; the mark of J7 is 12 cm lower. Whether any of it is in the view from inside either hide: UNKNOWN, I measured no view from a hide in this bundle.
- H23 (Restrooms): the counter has an upstand along the wall; the east tap's handle is black and points along the wall while the fault is on; the mark of J12 lies on the upstand. Whether any of it is in the view from inside the stalls: UNKNOWN, not measured.

## The pictures

Four pictures, 1600 wide, JPG quality 88. All are the hand-play checker's own pictures of `npm run play -- --only buttons --who J7,J12 --shots` (960 by 540, the game as a player gets it, the fault on), run by me on the tip 0f2a728 with the records folded in my clone only. The half of the blink named on a tile is read from that picture. Sheets 1, 3 and 4 show whole frames at 800 by 450; sheet 2 shows the piece of 100 by 75 pixels about the middle of the picture four times as large. Only the label bars are drawn on; one tile of sheet 1 is brightened by me and says so. There is no "before" in the sheets: before, the key and the handle were not found in the dark (the rows above, and your mail 406). I looked at each sheet at 480 wide, at full size part by part, and brightened four times. What is wrong in them, plainly, white marks first:

- **White marks, counted in the checker's own pictures** (the 48 pictures with the part in them, of the four runs on the tip; pixels of 200 or more in all three colours): none in any picture but one. **The one: a round white glint of 21 pixels at (517 to 521, 180 to 184) on the glass beside the doorway, at the pane's upper left corner, 1 m before the key with the flashlight on, on the desktop setting**, in both halves (21 and 21 pixels). It was there before my change, same place, same count (21, on the tree before). On the Quest setting the same place comes to 136 and 136 of 255 in its least colour: a pale patch, not white. I take it for the flashlight in the glass; I did not prove it: UNKNOWN. The glass is the room's, which this bundle does not change. It is in sheet 3, last tile.
- No pixel of exactly 0 in any of those pictures (0 pictures with one).

1. `rooms-b-44-1-door-1m.jpg`: Antiquities, 1 m before the hinge line, the eyes on the leaf, Quest setting: flashlight ON with the leaf and without it; flashlight OFF as drawn and four times as bright.
   - **Flashlight OFF the leaf is not seen at all.** The tile shows the red mark, the game's aiming dot and the game's line of words, nothing else. Four times as bright the leaf is a faintly lighter slanted panel.
   - Flashlight ON the leaf is a pale panel of boards in a dark oak frame, slanted across the middle of the picture. **Nothing says that it is a door**: there is no handle on it, and its upper half, the glass, is not seen at all, so it reads as a board leaning in the case. The eye looks down on it; the flashlight's disc lies low, its brightest part is on the floor under the game's line of words.
   - **From this place the half-open leaf hides the key and most of the mark**: with the leaf 301 pixels of the mark show, without it 678, and the key shows as a dark spot in the mark only in the picture without the leaf.
   - In the picture without the leaf a black shape with slanted edges stands where the leaf was. Whether it is the case's dark inside or the leaf's shadow left behind I did not find out: UNKNOWN.
   - Left of the leaf a pale grey-green patch: the glass of the next bay under the flashlight's edge.
   - Pixels of 200 or more in all three colours in my sheet, outside the label bars and the line of words, tile by tile: 0 / 0 / 0 / 20; those of the last tile are my brightening (the mark).
2. `rooms-b-44-2-key-handle-1m.jpg`: the key (two upper rows) and the handle (two lower rows) from 1 m, Quest then desktop; flashlight OFF bright half, OFF dark half, ON bright half, ON dark half.
   - The key is a black upright block on the red, 66 pixels in the checker's picture. **The game's pale aiming dot lies on it and hides its upper half.** Nothing says that it is a key: no bow, no keyhole.
   - **The mark is wider than the post**: with the flashlight on its end towards the doorway stands over the post's edge, before the doorway's dark (about 15 mm by the files' numbers; it did so before my change).
   - On the Quest setting a thin dark upright line stands in the lower right of the mark, in line with something behind or under it, in all four cells. What draws it I did not find out: UNKNOWN. On the desktop setting it does not show; there the upper corners of the mark look notched.
   - In the dark half with the flashlight off the red is dull and the black parts stand before it with little to spare (the rows: a mean difference of about 21 to 23 where 16 is the bar).
   - The handle is a black bar along the wall with a red frame round it; the aiming dot lies on its pivot; the tap's body hangs under it as a dark column, hardly seen in the dark. With the flashlight on, the wall, the upstand and the counter are three pale bands and the tap casts a small dark notch to its left on the desktop setting.
   - My label bars cover the upper fifth of each cell.
   - Brightened four times: the lit cells of the handle burn out to white but for the tap and the mark; the desktop cells are grainy and the mark of the key has a reddish rim.
3. `rooms-b-44-3-antiq.jpg`: Antiquities, Quest setting, from the map's standing point of J7: eyes on the leaf, flashlight ON; eyes on the key, flashlight ON; eyes on the key, flashlight OFF; and, desktop setting, 1 m before the key, flashlight ON.
   - **From the standing point the leaf is a tangle of dark slanted bars close before the eye** (first tile): its frame crosses the view from the upper left to the lower middle, the boards are seen nearly edge on. It does not read as a door from there. The mark is seen past it as a slanted red patch with the key as a black blot.
   - Eyes on the key (second tile): the leaf is a dark upright bar left of the mark; right of the mark the glass under the flashlight is a large pale area, the lightest thing in the picture.
   - Flashlight OFF (third tile): the red mark with the black key in it and nothing else. A faint pale smudge stands near the top of the second and third tiles, over a faintly mottled upright strip. What it is I did not find out: UNKNOWN.
   - **Last tile: the white glint** named above, at the upper left corner of the pale pane; the pane is a large pale grey-green area cut by the flashlight's disc; left of the mark the leaf's panel is a dull brown shape.
   - Pixels of 200 or more in all three colours in my sheet, tile by tile: 0 / 0 / 0 / 12 (the last is the glint).
4. `rooms-b-44-4-rest.jpg`: Restrooms, Quest setting: 1 m before the tap, flashlight ON; from the map's standing point, flashlight ON; 1 m, flashlight OFF, bright half and dark half.
   - **The counter under the flashlight is a large pale disc, close to white**: its lightest pixel is 196 of 255 in its least colour on the Quest setting (196 desktop), and 3,615 pixels are 180 or more (desktop 2,902; before my change, desktop, 2,902, lightest 196). By that count on the desktop setting the upstand adds nothing. Rings show in the disc (bands of the flashlight's fall-off). Brightened four times the whole disc is white.
   - In my sheet 74 / 33 / 0 / 0 pixels come to 200 or more beside the black edge of the basin in the two lit tiles: they are made by my making the picture smaller (the checker's pictures have none).
   - The mark with its black bar is small: about 30 pixels wide of 960. From 1 m it is found as a red frame; that the black bar is a handle is not said by anything.
   - **The middle tap, to the left, shows a dark handle too**, and a second dark shape stands at the left edge of the second tile (the west tap). With the flashlight off they stand before a paler part of the counter (light from the left), so a dark handle is seen there without any mark. They are the room's own, unchanged.
   - The basin has heavy black lines along its front and right edges under the flashlight (its own shadow). A small dark dot stands on the counter's front under the basin in both lit tiles: UNKNOWN.
   - The upstand shows with the flashlight off as a thin paler line along the wall, running the counter's whole length under the mirror.

## What I did not do, and what is UNKNOWN

- **The door leaf in the dark is not met** (above). It is an open item until you rule.
- With a shadow of the key and of the handle: UNKNOWN (the game draws none for the surface `print`).
- Before my change on the Quest setting and in the other half: UNKNOWN by me, not run; the checker's rows are STATED in your mail 406.
- The views from inside H17, H18, H23: UNKNOWN, not measured in this bundle.
- The run's own error lines: desktop setting, step 1: ["J12: The AudioContext encountered an error from the audio device or the WebAudio renderer.", "J7: The AudioContext encountered an error from the audio device or the WebAudio renderer."]. The other runs have none; "before" and the tries had none. I changed no sound; the cause is UNKNOWN.
- The light of R356 tried for J7 is a measure in my clone only; `config/rules.json` is as on `build` in the tip and in the bundle. Its numbers follow in a short note. While this text was written that measure was running: the working tree of my clone had `config/rules.json` and the folded `data/rooms.json` changed for it. Neither is committed; the bundle is made from the commits alone, and no number of this text is read from those two files.
- `build` on GitHub is 618d7ff (fetched 10:59 AM MT, Dec 15); the tip holds 27ce6f6 and is not merged with what came after (your mail 391).
- Not chased, by your word: the pale panel, the keys, the lens, the clips. Carried open items, unchanged: H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel at the dock beacon's bracket; the hoist button; camera 5 darker; camera 9 blocky; the Armour keypad's streak; of `rooms-b-43`: the white pixels at the key "enter", the Security office's pale slab.
- Draw calls, frame times and the look on a real Quest 3 or a gaming PC: UNKNOWN. All of this is software drawing.
- I judge no fault.

