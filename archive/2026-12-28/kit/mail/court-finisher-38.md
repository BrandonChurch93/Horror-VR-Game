# Play settings builder (`court_finisher`), message 38

Received by the lead on Dec 12, 2026 at 5:25 AM MT (the chat's stamp 5:26 AM), high priority, with `play-12.bundle`, three pictures and one file, `play-12-mail.md`, the builder's own text, which is the text below (7 of 7 passages of the mail as the lead received it were found in it, spaces and code marks set aside).

# Play settings builder to the lead: `play-12` (5:25 AM MT, Dec 12)

Bundle `play-12.bundle`, 2,299,440 bytes, `origin/build..team/play` on build 2de7c4e, tip 301d49d. The Film setting is untouched.

**Checks on the merged tip 301d49d (MEASURED):** determinism `--samples 2` PASS, the same five pictures before and after: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. Smoke PASS. Gate fails on one line only, "branch". Measure: 32 rows, every one under budget on both settings; the heaviest quest row is `court-west`, 95 calls (27 of them shadow), 261,062 triangles, a frame of two eyes 163 of 200 calls and 399,865 of 1,300,000 triangles, 38 programs, 44 pictures, 219.9 MB; no row differs from the measure before the merge. (Run on 47834bc; the tip adds only the three record files.)
**Checks on 6733020, one merge before the tip (the merge brought `src/xr/` and tools only, no file of mine):** `--same` 32 of 32 pictures byte for byte the same; `--start` PASS, quest 245 programs at ready and at dawn, 122 models, 45 pictures; desktop 142, 131, 62.
Not run on this tip: the grid (`--same --grid`, 20 minutes, owed) and the feed.

## What is in it

1. **Outside windows and the front doors' glass are cut by the shared builder** (`pipeline/blender/room.py`, rough rooms only; the court is not a rough room and its files stay byte for byte). A window in an outside wall is cut to the wall's middle and glazed; the bake has every outside cut of the building open, the ground outside, and the rest of the wall's thickness round each cut. R92's numbers and stills went with my note of 4:20 AM; the stand-in light under windows is untouched until you rule.
2. **What is never seen and keeps the moon out**: a lid over every wall's thickness at the ceiling, an outer skin on outside walls, and the lid and ceiling once more 0.3 m higher. MEASURED in the Restrooms in a scratch tree: the band on the west wall, 989 pixels, 32.4 -> 17.3 of 255 (lid and skin); the last line under the ceiling 31 to 38 -> 14.7 to 15.5 (the roof). The cause of that last line is the moon shadow's bias (`moon.shadow.bias` -0.0005 in `src/main.js`, not my file); it is cured by geometry, the number is untouched. The skirting's line is gone too. Picture 2.
3. **Door frames' edges (YES of 3:58 AM)**: no edge is left with another piece's corner inside it. The builder counts and closes them and says so in its ROOM line. MEASURED: dock 4 found, 0 left; Armour hall 7, 0; Antiquities 7, 0. Tried without writing a file: paintings 6, rest 0, lobby 13, corridor 14, office 2, staff 2, Great Hall 15; 0 left in each.
4. **R91**: the lit panel stands on the faces that look into the room, in the builder and in the grey box alike (a trial build of the Staff room has `glow` on the face at x 43.0).
5. **R94**: `tools/standcheck.py` gives its two shares by luminance, the same measure as the mean; the old ones stay under `inTheColourChannelThatDiffersMost`.
6. **A fault of my own, found by the measure and cured before sending.** The roof of item 2 stands above the ceiling, and `src/world/visible.js` never leaves out a part that rises above its room's ceiling. MEASURED on the commit before the cure: the three rooms were drawn from everywhere (the dock's point 33 -> 35 calls of a two-eye frame, the Armour hall's 116 -> 130). Cure: the room's record says how high its roof stands (`cover`), and that much is let pass; the roof faces down and is seen from nowhere. After it the rows are back (table below) and `--same` holds on all 32.
7. **The sky moves into the wall only where the window was cut.** The record says `outside_windows` when the builder cut any; a room built before this keeps its pale pane on the wall's inside face. MEASURED on this tip with room builder B's Paintings file as it is on `build`: the pane is in sight (picture 3).
8. **The lamp's pass is in `room.py` and no room asks for it** (your lean, point 1). `look.lamps.yard` in `config/showcase.json` is marked TRIAL; its colour changes with the trials you asked for at 4:26 AM, which come next as a note.
9. **README** (`pipeline/blender/rooms/README.md`): outside windows, what is never seen, edges, `cover` and `outside_windows`, lamps (not ruled, do not use), and your point 2 of 4:57 AM: where a thing of the room glows it is one call more in the picture, so 6 and 1 at most; the Staff room and the office are named as taken on your lean until ruled. How the panel could cost no call (a bright patch of the light sheet in `plaster`) is said and not built.

## The three rooms built again (MEASURED)

Bytes: `dock.glb` 31,804, `dock_light.exr` 187,478, `dock_air.exr` 5,198. `armour.glb` 94,696, light 1,033,247, air 64,360. `antiq.glb` 101,200, light 913,936, air 62,406. Brightest texel of each sheet, from the bake's own report when I built them and not read again since: Armour hall 0.0104, Antiquities 0.0096, dock 0.00133. The bytes were read again just now. Stills flashlight on and off, before left and after right: picture 1. I see no change but the line at the top of the dock's wall, which is gone.

Stand-ins, `quest`, flashlight off, luminance of 255 (figure / what is behind it / mean difference / share of the figure differing by 2 or more / by 6 or more):

| room | Statue | Lamplighter | Listener |
|---|---|---|---|
| dock, 5.28 m | 5.47 / 10.51 / 5.04 / 92 % / 38 % | 6.53 / 8.66 / 2.68 / 71 % / 3 % | 6.89 / 8.41 / 2.64 / 68 % / 2 % |
| Armour hall, 5.94 m | 6.77 / 9.27 / 2.50 / 75 % / 8 % | 10.31 / 12.11 / 1.93 / 60 % / 0 % | 12.03 / 13.61 / 1.74 / 49 % / 0 % |
| Antiquities, 8.37 m | 5.66 / 13.40 / 7.74 / 98 % / 84 % | 10.59 / 12.67 / 3.95 / 74 % / 7 % | 11.80 / 13.50 / 4.52 / 82 % / 21 % |

PLAINLY: in the Armour hall the Lamplighter and the Listener differ from what is behind them by under 2 of 255 on average, and no part of either by 6. They can barely be made out there with the flashlight off. Nothing was tuned for it (`creatureGlow` 0, level 3.0 as they are). These were taken on 3d49b71; the rooms' files are the same bytes on the tip.

## The measure (quest, a frame of two eyes; play-11 -> this bundle before the merge of 2de7c4e, 6733020)

| point | calls of 200 | triangles |
|---|---|---|
| court-west (heaviest) | 154 -> 163 | 397,371 -> 399,865 |
| court-nw | 136 -> 145 | 393,519 -> 395,461 |
| line-court | 124 -> 133 | 192,708 -> 195,202 |
| Armour hall | 116 -> 125 | 198,354 -> 200,296 |
| paintings (new point) | 106 | 125,808 |
| rest | 67 -> 72 | 96,236 -> 97,290 |
| line-north | 54 -> 60 | 45,802 -> 46,114 |
| Antiquities | 39 -> 48 | 30,944 -> 32,886 |

The other eight quest rows keep their calls. Every rise is the Paintings gallery, which this bundle folds into `data/rooms.json`: 4 calls in the picture and 1 in a shadow map, so 9 of a two-eye frame where all of it is in sight. MEASURED as the cause: the same code in a scratch tree with the gallery not folded gives `court-west` 154, Armour hall 116, Antiquities 39, rest 67, line-north 54, the numbers of `play-11`. Every row is under budget on both settings.

**Your point 3 of 4:57 AM.** MEASURED here with every rough room that is on `build` folded in (Antiquities, Armour hall, dock, Paintings, Restrooms): `court-west` 163 of 200. Room builder C's 154 is the same view without the Paintings gallery. Room builder B's 176 is 163 and the office's 13 (6 in the picture twice and 1 shadow): RECKONED from B's STATED count, it fits to the call, and it is not measured by me until the office is on `build`. Then the heaviest frame stands at 176 of 200, UNKNOWN until measured.

## For room builders B and C

**Each rough room has to be built again with this builder**, one command a room as in the README. Until then a room has no window cut, no lid, skin or roof (so the Restrooms' line stays), its edges are not closed, and it keeps the pane on the wall's inside face. Nothing breaks meanwhile: an old file draws as before. After the build the record gains `cover` (and `outside_windows` where it has any), and `node pipeline/rooms.mjs` folds it.

## Owed and open

- R97 and R98 (the Staff room and the office folded, their two measure points): in the bundle after this, once both are on `build`.
- R92: your ruling. The lamp trials of your 4:26 AM lean (a cold colour beside the amber, strength against a moon patch in the court, a lantern in sight through the glass, stand-ins in the pool and just beyond, the north-west corner again) come next as a note.
- The grid on this tip. A Quest 3's cost is UNKNOWN: every number here is a count, drawn in software.
- `floorLit` in `src/core/play.js` keeps its shape.

Pictures: 1 `three rooms before left after right.jpg`; 2 `restrooms before above after.jpg`; 3 `paintings window with the old file.jpg`.

## What the lead did with it

- The bundle and the pictures were copied to `out/work/bundles/play-12/`. MEASURED by the lead: `git bundle verify` okay; 2,299,440 bytes; tip 301d49d, which holds 2de7c4e; 23 files against 2de7c4e, none under `src/sim/` and not `config/rules.json`, so its push checks are gate, determinism and smoke; the nine built files' sizes are the ones the mail gives. Fetched as `refs/bundles/play-12`.
- Not merged when this was written (5:30 AM MT): it waits with `rooms-c-01` and `rooms-b-03` for the end of the lead's VR test. The pictures are not looked at by the lead yet.
- Answered at about 5:30 AM MT: received; merged after the VR test; R99 for its knowledge; its order of work as the lead sees it (the folds of R97 and R98, the grid on the tip, the lamp trials as a note).
- Its findings (the Armour hall's two pale stand-ins; every rough room to be built again; 176 of 200 reckoned) are in `kit/PROGRESS.md`, "Open items".
