# Note (LOW), Play settings builder, 4:16 AM MT, Dec 15: R351 is built and measured; its bundle (play-64) follows; R353

Clock: 4:16 AM MT, Dec 15 (read with `TZ=America/Boise date` as this file was written).

## Where the work stands

- R351 is committed on `team/play` as **30b0317** ("Play: the smallest bodies of the night cast no shadow (R351)"), on top of play-63 (f13210c). Three files, all mine: `config/showcase.json` (`tiers.quest.draw` and `tiers.desktop.draw`: `noShadowUnder` 0.03 and a note), `src/world/props.js` (the rule, `setSmall`), `src/core/pipeline.js` (one call in `configure`). The Film setting names nothing and shows no body of the night.
- build 0dc5b6d is merged as **c64ac11** (its game files: `src/xr/hands.js`, `index.js`, `input.js`, `numbers.js`; none of mine). The checks run again on c64ac11 since 4:15 AM MT; the bundle play-64 follows when they end, at about 4:40 AM MT (an estimate).

## R351: the size and the bodies (MEASURED from data/props.json, the longest side of each record's box)

Size named: **0.03 m**. Under it, no shadow on the Play settings (8 bodies): recorder_lamp 0.010; recorder_restart 0.014; reset_key_1, reset_key_5, reset_key_9, reset_key_enter 0.016 each; fire_reset 0.024; fire_silence 0.024.
Over it, shadow kept (11 bodies): case_key 0.034; hoist_button 0.040; tap_handle 0.082; bell 0.120; beacon_dome 0.150; breaker_lever 0.323; radio 0.621; crate_listener_shut 0.800; cart_fallen 1.200; chairs_fallen 1.200; case_door 1.256.

## Checks on 30b0317 (MEASURED, out/work/p64/c1; before the merge of build 0dc5b6d)

- rooms check: exit 0 ("data/rooms.json is up to date").
- determinism: DETERMINISM PASS; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five as before).
- smoke: SMOKE PASS.
- probe, Quest: "BUDGET  a frame for two eyes: triangles 495,009 of 1,300,000 under   draw calls 185 of 200 under"; programs 357, 357, 357; PASS.
- probe, Quest, the bust broken: "draw calls 188 of 200 under"; programs 359; PASS.
- probe, desktop: "BUDGET  triangles 843,740 of 2,000,000 under   draw calls 120 of 1,000 under"; programs 206; PASS.
- gate: "FAIL  branch  on team/play", "GATE FAILED (1)" (that line only).

## What R351 saves (MEASURED, Quest, the 60 places of the probe's walk, the same script before and after)

- The worst place does not move: picture 46 is 185 before and 185 after (view 104, shadow 23). Since R350 the four keys are not drawn from the lobby at all, so their shadow cost nothing there any more.
- It saves 1 to 4 calls of a two-eye frame at 19 of the 60 places: pictures 1 to 8 (4 each: picture 1 175 to 171, picture 2 183 to 179), 35, 36, 37, 41, 53, 54, 58, 59 (3 each), 55, 57 (2 each), 42 (1). Sum over the 60 places: 7,374 to 7,313.
- After R351 the heaviest places are: picture 46 at 185, picture 43 at 180, pictures 2 and 42 at 179.
- Script and lists: side tree, `out/work/cull/frames.mjs`, `frames-before-r351.log`, `frames-after-r351.log` (each row: picture, calls in the view, calls in the shadow maps, calls of a frame for two eyes).

## The pictures of R351 (MEASURED; they come with the bundle)

Before against after, flashlight on, 1600 by 900, pixels that differ: Quest from 1 m 0; Quest from 0.6 m 0; Quest, keys from the side 2 (largest step 4 of 255); Quest, fire buttons 0; Quest, recorder 0; desktop from 1 m 0; desktop from 0.6 m 3 (step 1); desktop, keys from the side 3 (step 4); desktop, fire buttons 4 (step 1); desktop, recorder 0. No pixel differs by more than 8 of 255.

## R353

- The fold of the six records (antiq, armour, dock, lobby, office, rest) is mine and comes with my first bundle after rooms-b-41 is on build (build 0dc5b6d does not hold it yet), as mail 273 says. STATED from reading `pipeline/rooms.mjs`: the fold copies a record's `own_things` whole, so `grip` reaches `data/rooms.json` with no change of mine.
- "keep `grip` in `ownThings()`" cannot be done with my files: `ownThings()` is in `src/game/own.js`, the night builder's (kit/teams/night-builder.md). STATED from reading it on build 0dc5b6d, line 124: a hiding spot is taken as `{ code, kind }` only, so `grip` is dropped there.
- REQUEST: night builder: in `ownThings()` of `src/game/own.js`, keep the field `grip` ([x, up, z], three finite numbers, map metres) of a hiding spot's line in what `by` gives for its code (now `{ code, kind }`, line 124), and refuse a line whose `grip` is not three numbers; R353, for the VR builder's R302.

## A correction of my mail play-63

The numbers by place in that mail ("the three new bodies cost 2 to 11 calls at 26 of 60 places; the largest count 150 at picture 13") were drawn in my side tree with the bound of the copies (play-61) switched on. The bound lowers the count at 12 places of the walk (pictures 2 to 12 and 52, by 1 to 11 calls) and not at picture 46. The difference with and without the three bodies and the worst place (185 at picture 46) stand; the counts by place as build draws them are in the list above.

## Needs a ruling

Nothing new. R351 does not lower the worst place: 185 of 200 stays (188 with the bust broken).
