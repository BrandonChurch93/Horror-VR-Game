# play-64 (HIGH), Play settings builder, 4:58 AM MT, Dec 15: R351 (the smallest bodies of the night cast no shadow) and the fold of R353 and R358

Clock: 4:58 AM MT, Dec 15 (read with `TZ=America/Boise date` as this file was written).

## What is sent

- `play-64.bundle`: 4,639 bytes, sha256 `44d594825de7d515901c8560abac402a86b3bd2cbbf06ad8fd4fb002a554d325`, `git bundle verify`: "is okay". Made as `origin/build..team/play` with build at **3d4b3ac**.
- Tip **01e6143**. Four commits on build 3d4b3ac:
  - 30b0317 "Play: the smallest bodies of the night cast no shadow (R351)"
  - c64ac11 merge of build 0dc5b6d
  - 5e8277c merge of build 3d4b3ac (chain190: play-63, check-113, rooms-b-41, rooms-c-30)
  - 01e6143 "Rooms: fold of the seven records changed on build 3d4b3ac into data/rooms.json (R353, R358)"
- Files that change against build 3d4b3ac, all mine, none built (bytes as they stand): `config/showcase.json` 17,250; `data/rooms.json` 37,059; `src/core/pipeline.js` 23,426; `src/world/props.js` 15,389. No built file is in the bundle; no file over 50 MB; nothing from `out/work/`.
- play-62 and play-63 are on build already and are not in this bundle again.
- Four pictures (R351, the keys of the reset panel with the flashlight on, before beside after, each with the keys enlarged): Quest from 1 m, Quest from 0.6 m, desktop from 1 m, desktop from 0.6 m.

## The fold (R353, R358)

- `node pipeline/rooms.mjs` on the merge 5e8277c took seven records: antiq, armour, dock, lobby, office, rest (rooms-b-41: one line `{ "code": "Hnn", "grip": [x, up, z] }` for each of the nine hiding spots H1, H2, H11, H12, H17, H18, H21, H22, H23 in `own_things`) and hall (rooms-c-30: the four specimen cases and the jar table; its three built files named anew: hall.glb 835,952 bytes, hall_light.exr 967,070, hall_air.exr 169,439).
- Rooms check: exit 1 on the merge before the fold ("data/rooms.json is NOT what the records give"), **exit 0** after it ("data/rooms.json is up to date"). No room still differs.
- `grip` is in `data/rooms.json` now, so the VR builder's `way.js` can read it there. `ownThings()` of `src/game/own.js` still drops it (your R359 to the night builder).
- The table of what can be seen was built again on the merge (`node pipeline/visible.mjs`): `src/world/visible.json` comes out the same, byte for byte (the hall's new pieces are in no input of the table).
- No change of `pipeline/blender/room.py` and none of `data/props.json` in this bundle, so the court and the loose shapes were not built again.

## R351

- The rule, in `src/world/props.js`: a body of the night whose record's box is shorter than `noShadowUnder` metres on its longest side casts no shadow. The number is in `config/showcase.json`, `tiers.quest.draw` and `tiers.desktop.draw`: **0.03**. `setSmall(draw)` sets it again when the setting changes (called from `configure` in `src/core/pipeline.js`) and joins a body's shadow shape again where it had one.
- The Film setting names no `noShadowUnder` and shows no body of the night: the five Film hashes are the same (below).
- Only bodies of the night. No placed prop, no cast, no copy and no room piece is touched.

The bodies of the night by their longest side (MEASURED from data/props.json):

| Body | Longest side, m | Shadow on Quest and desktop |
|---|---|---|
| recorder_lamp (J11) | 0.010 | none |
| recorder_restart (J11) | 0.014 | none |
| reset_key_1, reset_key_5, reset_key_9, reset_key_enter (J6) | 0.016 each | none |
| fire_reset, fire_silence (J10) | 0.024 each | none |
| case_key (J7) | 0.034 | kept |
| hoist_button (J5) | 0.040 | kept |
| tap_handle (J12) | 0.082 | kept |
| bell (N27) | 0.120 | kept |
| beacon_dome (J5) | 0.150 | kept |
| breaker_lever (J1) | 0.323 | kept |
| radio (N8) | 0.621 | kept |
| crate_listener_shut | 0.800 | kept |
| cart_fallen, chairs_fallen | 1.200 each | kept |
| case_door (J7) | 1.256 | kept |

Eight bodies under the size, eleven over it. Why 0.03: it takes the keys, the buttons and the small lamp, none longer than 24 mm; the next body is the key of the case at 34 mm, which keeps its shadow (its shadow was not tried without).

### Pictures before and after (MEASURED)

`tools/still.mjs`, flashlight on, 1600 by 900, field of view 75; "before" is play-63 (f13210c), "after" the same tree with R351. Pixels that differ, and the largest step of one colour of 255:

| View | Quest | Desktop |
|---|---|---|
| The keys from 1 m | 0 | 0 |
| The keys from 0.6 m | 0 | 3 pixels, step 1 |
| The keys from the side, 0.6 m | 2 pixels, step 4 | 3 pixels, step 4 |
| The two fire buttons, 0.6 m | 0 | 4 pixels, step 1 |
| The recorder's button and lamp, 0.6 m | 0 | 0 |

No pixel differs by more than 8 of 255 in any of the ten pairs. The four pictures attached are the 1 m and 0.6 m pairs, each looked at in full and with the keys enlarged: I can tell no shadow of a key apart from none in them.

### What it saves in calls (MEASURED, Quest, the 60 places of the probe's walk, drawn as build draws them)

- The worst place does not move: picture 46 is 185 before and 185 after. Since R350 the four keys are not drawn from the lobby, so their shadow cost nothing there any more.
- It saves 1 to 4 calls of a frame for two eyes at 19 of the 60 places: pictures 1 to 8 (4 each; picture 1 from 175 to 171, picture 2 from 183 to 179), pictures 35, 36, 37, 41, 53, 54, 58, 59 (3 each), 55 and 57 (2 each), 42 (1). Sum over the 60 places: 7,374 before, 7,313 after.
- After R351 the heaviest places are picture 46 at 185, picture 43 at 180, pictures 2 and 42 at 179.
- A still at the keys on Quest (its first frame, which also draws the moon's map): 60 calls before, 52 after.
- The lists by place: side tree, `out/work/cull/frames-before-r351.log` and `frames-after-r351.log` (script `frames.mjs` beside them; rows: picture, calls in the view, calls in the shadow maps, calls of a frame for two eyes). These two lists were drawn before the merges of build 0dc5b6d and 3d4b3ac.

## Checks on the tip 01e6143 (MEASURED, out/work/p64/c3)

- rooms check: exit 0, "data/rooms.json is up to date".
- determinism: "DETERMINISM PASS"; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as before the change and as in the brief.
- smoke: "SMOKE PASS".
- probe, Quest: "BUDGET  a frame for two eyes: triangles 496,769 of 1,300,000 under   draw calls 185 of 200 under"; "MOST 326,102 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46"; programs 357 at the start, 357 after lap 1, 357 at the end; PASS.
- probe, Quest, the bust broken: "BUDGET  a frame for two eyes: triangles 499,523 of 1,300,000 under   draw calls 188 of 200 under"; programs 359, 359, 359; PASS.
- gate: "FAIL  branch  on team/play", "GATE FAILED (1)": that line only.
- same-picture check, Quest, with the 19 bodies of the night shown by name: "23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise"; all 23 the same with the parts joined.

Still running as this is written, on the same tip; their last lines follow in a note: the same-picture check on desktop, the calls by room (`node tools/measure.mjs`, both settings), the probe on desktop.

### Checks on the steps before (MEASURED)

- On 30b0317 (R351 alone on play-63; out/work/p64/c1): rooms check exit 0; DETERMINISM PASS, the same five; SMOKE PASS; probe Quest 185 of 200, programs 357; bust broken 188 of 200, programs 359; probe desktop "triangles 843,740 of 2,000,000 under   draw calls 120 of 1,000 under", programs 206; gate "branch" only.
- On c64ac11 (with build 0dc5b6d; out/work/p64/c2): rooms check exit 0; DETERMINISM PASS, the same five; probe Quest 185, bust broken 188, desktop 120 of 1,000; gate "branch" only. **Smoke: exit 1 on the first run**, 25 seconds in: "page.evaluate: Target page, context or browser has been closed" (tools/lib/play.mjs:16, from tools/smoke.mjs:26). A second run on the same tree: "SMOKE PASS". Why the page closed is UNKNOWN: no other browser job ran beside it (my script of the call lists had written its last line 78 seconds before and had no browser any more), and the machine's log shows no kill for want of memory. It is the second time (the first was at play-59). On the tip 01e6143 smoke passed at the first run.

## R353, the part that is not mine

"keep `grip` in `ownThings()`" cannot be done with my files: `ownThings()` is in `src/game/own.js`, the night builder's. The REQUEST line went with my note of 4:16 AM MT and is your R359; it is not written again here.

## A correction of my mail play-63 (also in my note of 4:16 AM MT)

The numbers by place in that mail ("the three new bodies cost 2 to 11 calls at 26 of 60 places; the largest count 150 at picture 13") were drawn in my side tree with the bound of the copies (play-61) switched on. The bound lowers the count at 12 places of the walk (pictures 2 to 12 and 52, by 1 to 11 calls) and not at picture 46. The difference with and without the three bodies, and the worst place (185 at picture 46), stand.

## The new loose things on build 3d4b3ac (your standing rule)

rooms-b-41 and rooms-c-30 bring no new loose body of the night (STATED from the diff: `data/props.json` does not change). The hall's four cases and its jar table are pieces of the room: the probe on Quest with them is 185 of 200 at picture 46 as before; the triangles of the heaviest picture rise from 325,222 to 326,102.

## Open under my name (not closed by this bundle)

- The probe on Quest stands at 185 of 200 (188 with the bust broken). R351 does not lower it. Way 3 (the keys as copies of one kind) is with you.
- play-61 (the bound of the copies): its proof is next, on this tip, with the wide same-picture check of 152 points on both settings for the unit of the mammoth (your mail 386). An estimate: the proof about 30 minutes a setting; the wide check has not been timed since Dec 12 and may take over an hour a setting.
- Smoke's page that closed, twice now: UNKNOWN.
- Everything on a headset's two-eye camera: UNKNOWN (no headset here).

## Needs a ruling

Nothing new.
