# rooms-b-31 — the Armour hall: one night light for the view from inside the sentry box (H11, R277) and one for the view from inside the campaign tent (H12, R279), each in a commit of its own; with R280 (HIGH: one room)

From Room builder B, 4:32 AM MT, Dec 14. Your request R277 of Dec 13, 8:12 PM ("at most one more night light a spot, small, where the view the game leaves looks; cold, never amber, never even; no change of the level, of a texture or of the grade … the shape first … One try a spot"), your count of 10:19 PM (each pixel by the mean of the 7 by 7 round it, over 16 of 255, the better of the two directions, the bar 5 in 100, within 0.1 of the bar no pass; "No stand-in that is made out today may be lost by it; show the tent from the hall before and after"), your ruling of 11:18 PM (R279: the light for the tent at (11.0, 2.8, 29.69); "each of the two lamps in a commit of its own, so that one can be left out; the still of the hall from its measure point with the flashlight off, before and after, with the mean and the share over 16 of 255 … the stand-ins from the tent and the tent from the hall … your count for H11 and H12 on both settings"), your mail of 12:11 AM (R280), your mails of 1:15, 1:16 and 1:29 AM (builds 17502ad and 394bc3a, merged) and your mails of 2:32 and 2:39 AM (build edaa18e, to be merged before sending; one line on my two named faults; one line on the dark side of the upright sarcophagus H17 in Antiquities; the baseline of check-64) and your mails of 3:41 and 3:52 AM (build a823942; I merged `build` as I found it at 4:26 AM, 9bf7b37, two commits past it; the Great Hall and the Paintings gallery are room builder C's now: my word on the hall went with my note 4 at 3:48 AM; "the hall" below is the Armour hall). The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; the room sets no lamp's strength or colour; no texture, no grade, no check was changed. Everything here is software drawing on my build machine and says nothing about a Quest 3 or a gaming PC. I judge no fault.

## First: what you should know before you look

1. The line of the hides, by my count, as the game leaves the view, before to after: H11 0.61 to 13.43 (desktop), 0.85 to 19.18 (Quest); H12 4.84 to 10.96, 5.76 to 11.61. The bar is 5. Both hides stand over the bar on both settings with both lights (the files that are sent). **With H11's light alone (the first commit without the second) H12 is 4.99 on the desktop setting: ON THE BAR, no pass.** The tent's light alone was not built: UNKNOWN.
2. No stand-in is lost. From inside H11 and H12 at 6 m and 3 m: 24 rows on two settings, all hold their word (none lost, none won). 5 m off in the hall, by the tool: lost none, won none; by the checker's own check run here: lost none, won none (on the desktop setting the tool held the night at other steps after than before, and two of the checker's pairs stood at other places: see "The three stand-ins 5 m off in the room"). Not cured by this bundle: the Statue at 6 m from H11 on the desktop setting, not made out before or after.
3. **What Brandon sees first, I think: the lens of the tent's new light is a white patch from the hall** (309 pixels at 250 or more of 255 in the still of the tent from the hall; 0 before), with a pale pool under it, close beside the small light over the arch (your point 4 of 11:18 PM). Then: from inside the sentry box the pool on the west wall is the largest and brightest thing in the view and has a hard, nearly upright left edge; the tent's west face carries a cloudy pale patch; from the measure point the first wall suit's pillar is now a flat red-brown panel at the right edge. Pictures 1 to 3 show them. I tuned nothing for them.
4. What the two lights together do to the hall from its measure point, flashlight off (stills, Quest setting): the mean 10.12 to 12.50 of 255, the share over 16 of 255 1.14 to 10.68 in 100 (with H11's light alone 12.43 and 10.59: nearly all of it is H11's light, which hangs on the wall 1.5 m from where the measure point stands). The tent from the hall: 14.72 to 18.98 and 19.72 to 29.93.
5. Your line on my two named faults (what the rough pass can cure, what I would leave): **both are the builder's own fitting, which a room does not shape or set: the lens's white and the cut-off of its scoop are for the quality round.** What the rough pass could do is move a light, by your word only (one try a spot is used): the tent's light higher on the same wall (at 4.4 m, as the light over the arch, the lens is smaller and further from the eye in the hall; what H12's count is then is UNKNOWN), and H11's light about 0.3 m further south, so that the pool's left edge falls behind the first wall suit's pillar as seen from the box (count UNKNOWN). Each is one build (77 s) and the views (about 7 minutes); I would leave both as they are until you have seen the pictures.
6. Your line on the dark side of the upright sarcophagus H17 in Antiquities (nothing built, nothing planned through; worked out from the map): the place at plus 40 degrees, (48.73, 27), lies 5.8 m from H17's light on the west wall (43.31, 4.4, 24.8), outside its pool; behind it, as seen from the spot, stand the unlit colossal stone head about 9 m off and the tomb chamber's south wall about 11 m off. **What I would do: one night light of the builder's kind on the south wall east of the sarcophagus, at about x 48.7, 3.4 m up**, behind the eye, so that it lights the figure's front and the floor at that place and its lens is never in the view as left. It would be the room's fourth night light and H17's second, so it needs your ruling beyond R277. **What it costs: no draw call, no part, 38 triangles (as each fitting here); one build (about 73 s), the views about 7 minutes, the stand-ins before and after about 24 minutes, the long checks about 37 minutes; one bundle.** Whether it carries the row is UNKNOWN until built. Moving H17's present light instead I would not do: the minus side, which is made out today, stands in its pool.
7. R280: the flat blue face is the game's night sky pane behind the hall's west wall, shown by the software drawing at exactly 45 degrees. No piece of mine; nothing cured (see "R280").
8. Cost: no draw call, no part, no material more; `armour_metal` 4,020 to 4,096 triangles; the three built files 5,500 bytes more. Lines that pass: 0, as before; the sentry box and the tent are not changed.
9. The five Film hashes are the five of your mail of Dec 13, 10:30 PM on d6f3ab5 folded (the long checks) and on the clean tip e750803, which is my merge of `build` 9bf7b37: edaa18e (your mail of 2:32 AM) with eight commits more on it: the six your mails of 3:41 and 3:52 AM name (the records rec153 (9cc7271), check-64 (d235f27), night-31 (7ad85a2), check-65 (365ce3c), rooms-c-24 (97d156f: the Staff room's five files) and check-66 (a823942: `out/play.json` alone)) and two newer ones that I found at my fetch: the records rec154 (3d7ea83) and play-43 (9bf7b37: the fold of the Staff room into `data/rooms.json`, with `out/determinism.json`) (MEASURED: `git log --first-parent edaa18e..9bf7b37`). `room.py` is unchanged (blob eed09c67).
10. Hides whose view changes, for the hand-play checker: **H11 and H12**. The fold of the Armour hall's new record into `data/rooms.json` is the Play settings builder's.

## What is in the bundle

- `rooms-b-31.bundle`, 2,226,734 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` e750803.
- `build` in my clone at the cut: 9bf7b37 (fetched at 4:32 AM, Dec 14 MT). The bundle needs 17502ad, 394bc3a, 2dd6b06, 7ad85a2 and 9bf7b37 (STATED by `git bundle verify`).
- 6 commits, each with the trailer once (MEASURED, counted in each message):
  - 38cc7aa "Merge build 17502ad into team/rooms-b": a merge of `build` 17502ad (your mail of 1:15 AM; no file of my rooms; `room.py` the same blob).
  - 20af15b "Merge build 394bc3a into team/rooms-b": a merge of `build` 394bc3a (your mail of 1:29 AM; no file of my rooms; `room.py` the same blob); the views, the stills and the before side of the stand-ins were taken on this one.
  - 29ba121 "Armour hall, rough: one more night light on the west wall, 3.4 m up, between the sentry box and the first wall suit, for the view from inside the hiding spot H11 (R277); built on room.py eed09c6; the five files of the Armour hall only": the Armour hall with **H11's light alone**: `armour.py`, the record and the three built files (R277); a state that can be taken by itself.
  - d6f3ab5 "Armour hall, rough: one more night light on the south wall, 2.8 m up, between the arch D15 and the campaign tent, for the view from inside the hiding spot H12 (R279); built on room.py eed09c6; the five files of the Armour hall only": the Armour hall with **the tent's light as well**: `armour.py`, the record and the three built files (R279); the files that are sent; the long checks ran on this one.
  - 2fd99c8 "Merge build 7ad85a2 into team/rooms-b": a merge of `build` 7ad85a2 (fetched 3:11 AM; no file of my rooms, none of `src/` or `config/`; `room.py` the same blob); R280 once more and the stand-ins 5 m off in the hall were taken on this one.
  - e750803 "Merge build 9bf7b37 into team/rooms-b": a merge of `build` 9bf7b37 (edaa18e (your mail of 2:32 AM) with eight commits more on it: the six your mails of 3:41 and 3:52 AM name (the records rec153 (9cc7271), check-64 (d235f27), night-31 (7ad85a2), check-65 (365ce3c), rooms-c-24 (97d156f: the Staff room's five files) and check-66 (a823942: `out/play.json` alone)) and two newer ones that I found at my fetch: the records rec154 (3d7ea83) and play-43 (9bf7b37: the fold of the Staff room into `data/rooms.json`, with `out/determinism.json`); MEASURED: against d6f3ab5 the two merges change 129 files, none of `src/` or `config/`, none of my rooms; `room.py` the same blob); the tip that is sent; the short checks ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/armour.json`, `pipeline/blender/rooms/armour.py`, `public/rooms/armour.glb`, `public/rooms/armour_air.exr`, `public/rooms/armour_light.exr` (MEASURED).
- The room's five files: `pipeline/blender/rooms/armour.py` (blob e9d0c83b4fe2247ca6b97e3e1ce0026f5aae9518), the record `data/rooms/armour.json`, `public/rooms/armour.glb`, `armour_light.exr`, `armour_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- `room.py` on the tip: blob eed09c677170ba539de3014b5c406f03029fe99f (MEASURED). It is the blob that came with `build` a7436de (play-38) and has not changed since; so R220 asks for no building again (it was measured on afd8d94, Dec 13, 10:33 to 10:43 PM: all eight rooms hold).
- Build time (MEASURED): 76 s for the hall of the first commit (H11's light alone; Dec 14, within 1:54 to 2:00 AM) and 77 s for the hall of the tip (both lights; within 2:00 to 2:07 AM), both on 20af15b; 512 by 512, 64 samples. Both were built from the file before its measured numbers stood in its comments. So each commit's hall was built once more in place from the committed file (2:32 to 2:34 AM: 77 s for d6f3ab5, 75 s for 29ba121) and gave the committed bytes both times (MEASURED: `git diff --quiet` against the commit, and sha256): the first commit `armour.glb` 30d70c26caed6af5…, `armour_light.exr` cf86180a891ae651…, `armour_air.exr` 891d40fa2ad27ff3…, the record 0cdc986c291d1780…; the tip 5466ebb8765226a3…, e057887567bb35ad…, da404becfa38652b…, be51a1317285a6ad….

## What was built

- In `armour.py`: `LAMPS` has two entries more, both of the config's night kind (cold `#a9c0ff`, STATED by the README; the strength is the config's, the file sets none): `{'kind': 'night', 'at': (0.31, 3.4, 15.2)}` (the first commit, 29ba121) and `{'kind': 'night', 'at': (11.0, 2.8, 29.69)}` (the second, d6f3ab5). The light over the arch D15 is as it was (the record gives it at (8.5, 4.4, 29.69)). The hall has three night lights now.
- For H11, the first: on the west wall, the light itself 16 cm in front of the wall's inner face (x 0.15), 3.4 m up, at z 15.2. That is 0.70 m south of the sentry box's south face (z 14.5), 0.65 m north of the niche of the first wall suit (z 15.85), and 1.0 m over the box's top (2.4 m); places STATED by the map, the differences worked out. The spot is at (0.9, 13.9) and the game leaves the view looking south; the light hangs 1.3 m further south on the wall at the right of the view, above what the view shows.
- For H12, the second: on the south wall, the light 16 cm in front of the wall's inner face (z 29.85), 2.8 m up, at x 11.0: your first place, as ruled. That is 2.0 m west of the tent's west face (x 13.0), 1.0 m east of the arch's east side (the arch D15 is 3.0 m wide round x 8.5, STATED by the map), and 2.5 m east of and 1.6 m lower than the light over the arch.
- Both fittings are the builder's own (the scoop shade and its wall plate, in the room's `metal`); the record lists both with `"fitting": true`. No shape of mine was made or changed.
- Nothing else of the room is changed: the same furniture, the sentry box and the tent as they were (outline and opening the same). The light sheet is laid out anew by the builder, so texels of other pieces differ by a little.

Rough, 4 of 10 at most; not called finished.

## The shape first (your word: "cure it by the shape first")

- H11, the sentry box. My piece is the box (closed to its outline to 2.05 m, a pitched roof above). Seen in the before pictures (as left): nothing of the box is in its own view; its faces are drawn from the outside only. The dark bars above and below are the game's. What the view shows: the north face of the first wall suit's pillar straight ahead (my piece, 1.95 m off; MEASURED in the picture: it fills the width from 0.49 to 0.62), the west wall at its right, the hall at its left. The pillar keeps the wall behind it out of the view, but it is a piece that stops sight and stays closed to its outline (your rule of Dec 13); what was dark is the wall and the floor beside it, on which no light fell. No change of shape.
- H12, the campaign tent. Seen in the before pictures (as left): nothing of the tent is in its own view; the whole clear band is the hall: the south wall at the left, the arch D15 with its light, the floor, the far west wall. Before, the view stood at 4.84 (desktop) and 5.76 (Quest): the arch's light alone carried it. So the shape of the tent keeps nothing dark, and no change of shape was made.

## The hides line: before, with H11's light alone, with both lights; both settings

MEASURED, the game's own view from inside (live play, 960 by 540, flashlight off, my `out/work/hideview3.mjs`; H11 seed 8, H12 seed 16), counted with my `out/work/r29/newcount.py`: the luminance of each pixel of the clear band (rows 14 to 88 in 100 of the height; the bars and the words "E: get out" lie outside it) replaced by the mean of the 7 by 7 round it, counted when over 16 of 255, divided by all the pixels of the picture; given in 100. It is MY reading of your words of 10:19 PM, not the checker's tool: on his pictures of H1 and H12 it gave his stated numbers within 0.03 in 100. All three columns were taken one after the other on 20af15b folded (my merge of `build` 394bc3a; Dec 14, 1:49 to 2:07 AM), each with the room's built files of that column in the tree: before = the files `build` has; H11's light alone = the files of the first commit; both = the files of the tip (the same bytes, MEASURED by sha256; see "Build time").

| View from inside | Desktop: before | Desktop: H11's light alone (the first commit) | Desktop: both lights (the tip) | Quest: before | Quest: H11's light alone | Quest: both lights (the tip) |
|---|---|---|---|---|---|---|
| H11 (the sentry box), as the game leaves the view (south) | 0.61 | 13.02 | **13.43** | 0.85 | 18.76 | **19.18** |
| H11, turned 30 degrees to the right | 0.04 | 10.06 | **10.08** | 0.11 | 11.09 | **11.11** |
| H11, turned 45 degrees to the right | 0.01 | 10.30 | **10.34** | 0.01 | 11.31 | **11.33** |
| H11, turned 60 degrees to the right | 0.01 | 11.85 | **11.88** | 0.01 | 13.81 | **13.82** |
| H11, turned half round | 0.01 | 0.01 | **0.01** | 0.01 | 0.28 | **0.12** |
| H12 (the campaign tent), as the game leaves the view (west) | 4.84 | 4.99 | **10.96** | 5.76 | 5.90 | **11.61** |
| H12, turned half round | 0.01 | 0.01 | **0.01** | 0.01 | 0.01 | **0.01** |

The same pictures counted as drawn (each pixel by itself, the grain in; not the line's number, given for comparison with my earlier mails):

| View from inside | Desktop: before | Desktop: H11's light alone | Desktop: both | Quest: before | Quest: H11's light alone | Quest: both |
|---|---|---|---|---|---|---|
| H11 | 2.27 | 15.43 | 15.68 | 0.97 | 18.75 | 19.10 |
| H11, turned 30 degrees to the right | 2.02 | 11.89 | 11.88 | 0.16 | 11.04 | 11.06 |
| H11, turned 45 degrees to the right | 1.90 | 12.07 | 12.04 | 0.01 | 11.23 | 11.23 |
| H11, turned 60 degrees to the right | 1.99 | 13.74 | 13.73 | 0.00 | 13.70 | 13.70 |
| H11, turned half round | 1.95 | 2.01 | 2.00 | 0.00 | 0.25 | 0.10 |
| H12 | 6.75 | 6.86 | 12.42 | 5.49 | 5.59 | 11.24 |
| H12, turned half round | 2.39 | 2.36 | 2.36 | 0.00 | 0.00 | 0.00 |

- On the tip, as the game leaves the view, both hides stand over the bar of 5 on both settings; the lowest is H12 on the desktop setting, 10.96. As left is the better of the two directions in both hides; turned half round both look at their own back and stay where they were (0.01). One thing is new there: turned half round in the sentry box on Quest, a pale cloudy patch stands at the upper right edge of the view, on the hall's north wall above the box (0.28 in 100 with H11's light alone, 0.12 on the tip, 0.01 before; on the desktop setting 0.01 all three times). The two builds differ there because the builder lays the light sheet out anew each time.
- **With H11's light alone (the first commit without the second) H12 is 4.99 on the desktop setting: within 0.1 of the bar, ON THE BAR, no pass** (5.90 on Quest). So the first commit taken alone cures H11 and not H12.
- The other way round, the tent's light without H11's, is no state of the bundle's history and was not built or measured by me: UNKNOWN. To leave H11's light out, the hall must be built once more from the file with that entry taken out (77 s here).
- What one light does to the other spot's view, MEASURED: H11's light adds 0.15 (desktop) and 0.14 (Quest) to the tent's view (4.84 to 4.99, 5.76 to 5.90): it is seen from the tent across the hall as a small white mark at the right (42 pixels over 150 of 255 on Quest, 48 on the desktop setting). The tent's light adds 0.41 and 0.42 to the sentry box's view (13.02 to 13.43, 18.76 to 19.18): its pool is seen far off beside the arch (25 pixels over 150 on Quest, 38 on the desktop setting).
- What is lit, H11 (picture 2, rows 1 and 2): the stretch of the west wall between the box and the first wall suit, which fills the view from 0.62 of its width to the right edge (MEASURED in the picture): a pale wedge-shaped pool, brightest at the upper edge of the clear band, **with a hard, nearly upright left edge**; it is the largest and brightest thing in the view. The north face of the suit's pillar turns from black to dim red-brown wood. On the floor at the left of the pillar lies a pale strip with straight edges.
- The hard edge is the cut-off of the fitting's scoop shade (looked at in the view turned 45 degrees to the right, where the whole pool is in the picture: a wedge that widens downward from the fitting, hard on both sides). As left, only its south side is in the picture.
- What is lit, H12 (picture 2, rows 3 and 4): the south wall at the left of the arch carries the new fitting and under it a pale wedge-shaped pool down to the skirting, whose top edge is a bright line; the floor before it is paler. The far wall and the ceiling look as before.
- White in the views, MEASURED in the clear band on Quest: no pixel at 250 or more, before or after; the brightest is 176 of 255 from H11 (before and after) and 188 before, 189 after from H12. Pixels over 150: from H11 17 before, 42 after (the 25 new ones are the tent's light far off); from H12 98 before, 558 after: **the lens of the new fitting is 420 of them, one mark of 28 by 39 pixels**, more than four times the lens over the arch beside it (93 to 95 pixels). H11's own fitting is not in H11's view.
- H11 turned 30, 45 and 60 degrees to the right (flat play; taken for R280): 10.08, 10.34 and 11.88 on the desktop setting and 11.11, 11.33 and 13.82 on Quest; before 0.04 or less (0.11 at 30 degrees on Quest). In flat play there is no blue face at 45 degrees, before or after: the wall is whole (see "R280").

## The three stand-ins, at 6 m and at 3 m, from inside H11 and H12

MEASURED with `tools/madeout.mjs --hides H11,H12 --who statue,lamp,listener --at 6,3 --hold` on both settings (the night held; the places are the tool's own). Before = 20af15b folded, the room as `build` has it (Dec 14, 2:07 to 2:19 AM). After = d6f3ab5 folded, the files that are sent (Dec 14, 2:20 to 2:32 AM). "Squares" and "by" are the tool's.

The tool's line for "made out" (STATED by its record): "squares >= 12 and by >= 16".

| Hide | Stand-in | Distance, place, off the line of sight | Desktop before: squares, by, made out | Desktop after | Quest before | Quest after |
|---|---|---|---|---|---|---|
| H11 | Statue | 6 m, (2.95, 19.54), -20 degrees | 25, 15.9, no | 26, 15.7, no | 14, 18.1, yes | 14, 18.1, yes |
| H11 | Lamplighter | 6 m, (2.95, 19.54), -20 degrees | 1274, 32.1, yes | 1275, 31.6, yes | 1344, 36.2, yes | 1337, 35.4, yes |
| H11 | Listener | 6 m, (2.95, 19.54), -20 degrees | 81, 22.6, yes | 81, 22.6, yes | 90, 25.6, yes | 90, 25.6, yes |
| H11 | Statue | 3 m, (1.68, 16.8), -15 degrees | 145, 17.7, yes | 145, 17.8, yes | 162, 20.2, yes | 162, 20.2, yes |
| H11 | Lamplighter | 3 m, (1.68, 16.8), -15 degrees | 1187, 28, yes | 1179, 27.7, yes | 1309, 29.7, yes | 1269, 29.4, yes |
| H11 | Listener | 3 m, (1.68, 16.8), -15 degrees | 378, 30.3, yes | 372, 29.5, yes | 397, 33.4, yes | 385, 32.5, yes |
| H12 | Statue | 6 m, (8.6, 28), 0 degrees | 20, 18.8, yes | 20, 19.2, yes | 23, 20.7, yes | 25, 20.4, yes |
| H12 | Lamplighter | 6 m, (8.6, 28), 0 degrees | 1408, 25.8, yes | 1289, 24.1, yes | 1590, 26.4, yes | 1434, 24.7, yes |
| H12 | Listener | 6 m, (8.6, 28), 0 degrees | 19, 40.9, yes | 19, 40.9, yes | 26, 36.3, yes | 26, 36.2, yes |
| H12 | Statue | 3 m, (11.6, 28), 0 degrees | 144, 18.5, yes | 203, 23.5, yes | 163, 20.8, yes | 216, 26.5, yes |
| H12 | Lamplighter | 3 m, (11.6, 28), 0 degrees | 219, 37.3, yes | 193, 37.3, yes | 241, 35.7, yes | 235, 33.1, yes |
| H12 | Listener | 3 m, (11.6, 28), 0 degrees | 91, 42.3, yes | 221, 24, yes | 98, 43, yes | 242, 25.3, yes |

- 12 rows on two settings are 24. **All 24 hold the tool's word they had: none is lost, none is won.** From the tent (H12) all 12 are made out before and after; so no stand-in made out from the tent is lost by its light.
- Not made out, before or after: the Statue at 6 m from H11 on the desktop setting, 25 squares by 15.9 before and 26 by 15.7 after (the line asks by 16; 15.9 was within 0.1 of it). On Quest it is made out both times (14 by 18.1). The tool stands it at (2.95, 19.54), 4.3 m south and 2.6 m east of H11's light, outside its pool. This bundle does not cure that row; see the open items.
- From H11 the rows hardly move (the tool stands the stand-ins at (1.68, 16.8) and (2.95, 19.54), south of the pool): the largest change is the Lamplighter at 3 m on Quest, 1,309 to 1,269 squares.
- From H12 at 3 m the tool stands them at (11.6, 28), 0.6 m east of the new light and 1.85 m north of the south wall's face, in its pool. The Statue: 144 squares by 18.5 to 203 by 23.5 (desktop), 163 by 20.8 to 216 by 26.5 (Quest). The Listener: 91 by 42.3 to 221 by 24.0, and 98 by 43.0 to 242 by 25.3: more squares differ, each by less, so the mean falls; it stays over the line of 16.
- The Lamplighter from H12 differs in fewer squares than before (at 6 m 1,408 to 1,289 and 1,590 to 1,434, by 25.8 to 24.1 and 26.4 to 24.7; at 3 m 219 to 193 and 241 to 235). My reading, not measured: the light it carries shows less on a lit floor. All stay far over the line.
- At 5 m in the room (the place of check-64, which you named as the baseline): see the table that follows.

### The three stand-ins 5 m off in the room (the place of the room-by-room check)

MEASURED with `node tools/madeout.mjs --only armour --hold` on both settings, on 2fd99c8 folded (my merge of `build` 7ad85a2, one merge under the tip that is sent; 3:24:01 AM to 4:26:08 AM): after = the files that are sent; before = the room's four built files as `build` has them, put into the tree for the run and taken out again (MEASURED: the same bytes as `build`'s; the tree clean afterwards). The tool stands each stand-in at (8.5, 19.5) and the eye 5 m off at (3.5, 19.5), facing it, flashlight off, the night held (the tool's `heldAt`; **not the same steps before and after for the Statue on the desktop setting ([40, 48] before, [40, 56] after); the Lamplighter on the desktop setting ([56, 64] before, [64, 72] after); the Listener on the desktop setting ([72, 80] before, [80, 88] after): why the tool held the night at other steps in that run is UNKNOWN to me, and those pairs differ by that as well as by the lights**; the other rows were held at the same steps). "Squares", "by" and the line ("squares >= 12 and by >= 16") are the tool's, and so are the second number (the mean of the 12 squares that differ most) and the second answer made of it ("squares >= 12 and strongest12 >= 16", night-31); "its own" and "behind it" are the tool's mean brightness of 255 of the figure's squares with it and without it.

| Stand-in, 5 m off | Desktop before: squares, by, made out; the strongest 12, the second answer | Desktop after | Quest before | Quest after | Its own, behind it: desktop before, after; Quest before, after |
|---|---|---|---|---|---|
| The Statue | 28, 32.9, yes; 44.8, yes | 24, 36.5, yes; 46.3, yes | 36, 17.6, yes; 24.9, yes | 36, 17.7, yes; 24.9, yes | 10.9, 12.9; 10.71, 12.94; 10.24, 11.02; 10.24, 11.02 |
| The Lamplighter | 3199, 37.5, yes; 201.7, yes | 2927, 39.6, yes; 207.6, yes | 3844, 38.6, yes; 209.1, yes | 3844, 38.6, yes; 209.1, yes | 49.31, 9.08; 45.06, 8.92; 50.59, 9.02; 50.59, 9.02 |
| The Listener | 90, 28.2, yes; 80.1, yes | 94, 26.3, yes; 73.1, yes | 102, 29.7, yes; 86.9, yes | 102, 29.7, yes; 86.9, yes | 25.55, 8.36; 26.57, 8.26; 26.41, 7.51; 26.41, 7.51 |

- By the tool's line, of the six rows: lost by the two lights: **none**; won: none. All six are made out before and after.
- The place is the tool's (free floor nearest the middle of the hall). It lies 9.3 m from H11's light and 10.5 m from the tent's light over the floor (worked out from the places).

The hand-play checker's own check of the hall, run by me (`node tools/play.mjs --only armour --tier <setting> --dev --shots --to <a file of mine>`, from the dev server, records folded; the record `out/play.json` is not touched): the night's own walk brings each creature into the hall and the player is stood 5 m from it, flashlight off; "squares" are the checker's (4 by 4 pixels, differing by more than 12 of 255) and "by" their mean difference; his line is the same (12 squares, by 16). After = the files that are sent, before = the files `build` has, as above. Where each creature stands is the night's, not the tool's, so these are other places than the table above.

| Stand-in | Desktop before | Desktop after | Quest before | Quest after |
|---|---|---|---|---|
| The Statue | made out: 62 squares by 17.9; the strongest 12 28.2, second answer PASS | made out: 64 squares by 19.6; the strongest 12 32.4, second answer PASS | made out: 60 squares by 19; the strongest 12 33, second answer PASS | made out: 59 squares by 22.5; the strongest 12 37.9, second answer PASS |
| The Lamplighter | made out: 102 squares by 28.3; the strongest 12 113.5, second answer PASS | made out: 109 squares by 27.2; the strongest 12 108.8, second answer PASS | made out: 132 squares by 27; the strongest 12 110.3, second answer PASS | made out: 129 squares by 26.3; the strongest 12 103.5, second answer PASS |
| The Listener | made out: 95 squares by 27.2; the strongest 12 78.1, second answer PASS | made out: 51 squares by 31.5; the strongest 12 72.3, second answer PASS | made out: 63 squares by 32.1; the strongest 12 80, second answer PASS | made out: 63 squares by 32.1; the strongest 12 80.1, second answer PASS |

- By the checker's line, of the six rows: lost by the two lights: **none**; won: none.
- Your baseline of check-64 (STATED by your mail of 2:32 AM, on the game of 394bc3a, Quest): the Statue 56 squares by 19.9, the Lamplighter 121 by 27.2, the Listener 63 by 28.4. My before row on Quest (the same room files, the game of 7ad85a2, run here) reads 60 squares by 19, 132 by 27 and 63 by 32.1: near it, not the same digits; why they differ is UNKNOWN to me (another machine, I take it; not measured).
- The desktop row you say is run again: here the Statue on the desktop setting reads 62 squares by 17.9 before and 64 by 19.6 after (made out and made out).
- Where each stood (the creature; the eye), after on Quest: the Statue (8.18, 26.81); (6.12, 22.26); the Lamplighter (7.89, 15.69); (12.42, 17.8); the Listener (9.23, 15.55); (13.06, 18.76). **Not the same place before and after: the Lamplighter on the desktop setting (before at (8.41, 16.16), after at (7.89, 15.69)); the Listener on the desktop setting (before at (9.42, 15.96), after at (9.23, 15.55)): the night's own walk brought it elsewhere in that run, so that pair is two views and not one view before and after.** The other pairs stand at the same place to the centimetre.
- The Statue stands before the south wall here, under the arch's light and beside the tent's new one, and the eye looks south at it. Looked at (the Quest pair), as drawn and brightened four times: the arch's lens is a small pale mark before and after; after, the tent's new lens is a second one, with its cone of light on the wall close to the left of the figure, and the tent's near face is cloudy (no pixel at 250 or more of 255 in either picture). The pictures are kept, not sent.
- The line "no page errors": before desktop PASS, before quest PASS, after desktop PASS, after quest PASS.

## How much brighter the hall became (the two lights together, and the first alone)

`npm run measure` holds no brightness. So the room is MEASURED on stills: `tools/still.mjs`, Quest setting, 1600 by 900, 75 degrees, no game things, luminance of 255, the whole picture; taken on the same three trees as the views above.

| Still, Quest setting, 1600 by 900 | Mean of 255: before, H11's light alone, both | Share over 16 of 255, in 100: before, H11's light alone, both | Darkest pixel: before, both | Brightest: before, both | Pixels over 150: before, H11's light alone, both | Pixels at 250 or more: before, both |
|---|---|---|---|---|---|---|
| The measure point (eye 0.8, 1.62, 13.8 aimed at 17, 1.5, 30), flashlight off | 10.12, 12.43, **12.50** | 1.14, 10.59, **10.68** | 4.9, 5.0 | 233, 233 | 86, 86, 156 | 0, 0 |
| The measure point, flashlight on | 10.48, 12.79, **12.86** | 2.54, 12.00, **12.09** | 4.9, 5.0 | 233, 233 | 86, 86, 156 | 0, 0 |
| The campaign tent from the hall (eye 9.0, 1.62, 24.5 aimed at 14.6, 1.0, 28.0), flashlight off | 14.72, 14.73, **18.98** | 19.72, 19.73, **29.93** | 4.9, 4.9 | 86, 253 | 0, 0, 2922 | 0, 309 |
| The campaign tent from the hall, flashlight on | 22.10, 22.10, **26.11** | 36.68, 36.68, **42.85** | 4.9, 4.9 | 194, 253 | 21768, 21769, 25875 | 0, 309 |

- **What the two lights together do to the hall from its measure point, flashlight off: the mean rises from 10.12 to 12.50 of 255 and the share over 16 of 255 from 1.14 to 10.68 in 100.** Nearly all of it is H11's light (alone: 12.43 and 10.59): the measure point stands 0.14 m from the sentry box's spot and looks over the lit floor before the box and past the lit pillar. The tent's light adds 0.07 to the mean and 0.09 in 100 from there.
- Seen there (picture 1): the pillar of the first wall suit at the right edge turns from a black block to red-brown wood, the largest lit thing in the picture; the floor before it is pale, with the hard slanting edge of the pillar's shadow across it; far off, left of the arch, the tent's light is a white stroke (67 pixels over 150, the brightest 227; the lens over the arch beside it 85 to 86 pixels, the brightest 233) with a pale pool under it. The rest of the hall looks as dark as before.
- The tent from the hall, flashlight off: the mean rises from 14.72 to 18.98 and the share over 16 from 19.72 to 29.93 in 100 (with H11's light alone 14.73 and 19.73: it does not reach there).
- **White marks, MEASURED: in the still of the tent from the hall 309 pixels are at 250 or more of 255 after, none before** (the brightest pixel 86 before, 253 after). They are the lens of the new fitting: one mark of 47 by 58 pixels with 2,008 pixels over 150. Under it on the wall the top of the pool is a second pale patch of 914 pixels over 150 (the brightest 171). From the measure point no pixel is at 250 or more, before or after.
- Never fully black: the darkest pixel is 4.9 or 5.0 of 255 in every still, before and after.
- With the flashlight on, the measure point: 10.48 to 12.86, share 2.54 to 12.09; the tent from the hall: 22.10 to 26.11, share 36.68 to 42.85.

## R280: the flat bright blue face from inside the sentry box at 45 degrees to the right

- What the face is (my note of 1:50 AM, attached to that note in full; MEASURED there): the game's night sky pane of the Corridor window (the grey-box part "sky", `src/world/greybox.js`), which stands 1.6 m outside the west wall line. It shows in the emulated headset with the head turned exactly 45 degrees to the right, because the eye's own plane then runs through the hall's inner north-west corner (0.15, 13.15) (H11 at (0.9, 13.9) stands 0.75 m east and 0.75 m south of it), and the software drawing does not draw the triangles of the wall that hang on that corner rightly. The wall is the room's shell, made by `pipeline/blender/room.py` from the map; the pane is the game's; the turn of exactly 45 degrees is the tool's. **It is no piece of mine and I cured nothing.** Whether a Quest 3 or a gaming PC shows it is UNKNOWN: software drawing says nothing about them.
- Once more on 2fd99c8 (my merge of `build` 7ad85a2, one merge under the tip that is sent; the tip differs from it by the Staff room's five files, their fold into the room list, one tool of the checker and records, none of them a file of this view), with both lights and the VR builder's tool (`node tools/xrhides.mjs --only H11 --sides 44.9,45,45.1 --prompt`, records folded, 3:24:01 AM; last lines "8 of 8 checks passed, 0 failed", "XRHIDES PASS"). The left eye's mean of 255 and its pixels over 100 of 255, then the right eye's:
  - 44.9 degrees to the right: 5.56 and 444; 4.96 and 473
  - 45 degrees to the right: **18.51 and 80,664**; 16.38 and 71,859
  - 45.1 degrees to the right: 5.56 and 459; 4.96 and 472
  - to the left, 44.9, 45 and 45.1 degrees: 2.63 and 572; 2.62 and 557; 2.62 and 571 (the left eye)
- Before the two lights (on 2dd6b06, Dec 14, 1:13 to 1:22 AM) the left eye at 45 degrees to the right gave 18.04 and 80,664, the right eye 15.94 and 71,860. So the face is there at 45 degrees alone, with the two lights as before them: a tenth of a degree to either side it is gone. The means at 44.9 and 45.1 degrees are higher than those I took at 42 and 48 degrees before the lights (2.83 and 2.62, my note of 1:50 AM); looked at, brightened four times: at 44.9 degrees the wall is whole and carries the new pool, a pale wedge with a hard left edge beside the dark pillar; at 45 degrees the same place is the flat bright face with slanted fields above it that are no shape of the room.
- In flat play (the game's own view on a screen, turned 45 degrees to the right) there is no blue face, before or after: the wall is whole (looked at; its counts are in "The hides line").
- A picture of it went with my note of 1:50 AM (42 degrees, 45 degrees, 45 degrees with the pane left out). None of the four pictures here shows it.

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before (the files `build` has) and after (the files that are sent): the tool's output is the same, line for line. Both fittings hang on walls, 2.8 m and 3.4 m up, and touch no outline below 1.75 m.

- The 14 pieces of the hall that stop sight (`horse`, `suit0`, `suit1`, `suit2`, `suit3`, `suit4`, `suit5`, `wsuit0`, `wsuit1`, `wsuit2`, `wsuit3`, `wsuit4`, `sentry`, `tent`): between 16,126 and 16,302 lines cast each, 0 pass, before and after.
- `sentry` (H11): 16,255 lines cast, 0 pass; `tent` (H12): 16,197 lines cast, 0 pass. Neither piece was changed: outline and opening as they were.
- None between 2 mm and 3 cm inside an outline, none deeper: no line passes at all. The tool's last line both times: "SUM of lines that pass, armour: 0; of them more than 3 cm inside an outline: 0".

## What it costs

MEASURED, software drawing, with the records folded in my clone only.

| File | Before (as `build` has it) | H11's light alone (the first commit) | Both lights (the tip) | Change, before to the tip |
|---|---|---|---|---|
| `public/rooms/armour.glb` | 557,964 | 561,232 | 564,500 | +6536 |
| `public/rooms/armour_light.exr` | 1,026,647 | 1,031,189 | 1,025,525 | -1122 |
| `public/rooms/armour_air.exr` | 63,778 | 63,816 | 63,864 | +86 |
| the three together | 1,648,389 | 1,656,237 | 1,653,889 | +5500 |

| Part of `armour.glb` | Triangles before | After |
|---|---|---|
| `armour_case` | 30 | 30 |
| `armour_floor` | 40 | 40 |
| `armour_metal` | 4,020 | 4,096 |
| `armour_plaster` | 834 | 834 |
| `armour_wood` | 1,506 | 1,506 |
| all | 6,430 | 6,506 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| The Armour hall's measure point (eye 0.8, 1.62, 13.8) | 68, 13, 174,578 | 68, 13, 174,730 | 55 and 13, 55 and 13; the two lists of names are the same | none |

- No draw call more, no part more, no material more (your word of Dec 13, 10:12 AM): the two fittings are joined into `armour_metal`, which exists; it grows by 76 triangles (4,020 to 4,096), 38 a fitting. The other four parts are the same.
- The names of the things drawn at the measure point are the same list before and after; 152 triangles more are drawn in that frame (174,578 to 174,730: the 76 in the picture and in the shadow pass).
- The three built files together are 5,500 bytes larger than before; `armour.glb` is 6,536 bytes larger.
- `npm run measure`'s rows: see "Measure rows".

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | d6f3ab5 with the records folded in my clone only | 2:35 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 2:37 AM | "SMOKE PASS" |
| `npm run measure` | the same | 2:48 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 2:57 AM | "PASS" (both settings) |
| `npm run feed` | the same | 3:11 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip e750803, the one sent (nothing folded) | 4:27 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 4:29 AM | "SMOKE PASS" |
| `npm run gate` | the same | 4:29 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1887 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip e750803 (nothing folded) | 4:29 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on d6f3ab5, 2:35 AM to 3:11 AM, with the records folded in my clone only; d6f3ab5 is the hall's second commit, the one whose built files are sent.
- While they ran, your mail of 2:32 AM named `build` edaa18e. At a fetch of 2:41 AM `build` was 9cc7271 (my note 3 said I would merge that one). When the long checks had ended I fetched again (3:11 AM, Dec 14): `build` was 7ad85a2 (against 9cc7271 it changes eight files: five tools of the checker and of the night builder and three records, none of the game, none of a room). I merged it (3:11:39 AM; 2fd99c8), ran the short checks on that merge (3:12 AM to 3:14 AM: the same last lines, the five hold), then R280 once more and the stand-ins 5 m off in the hall, before and after, on it.
- Your mail of 3:41 AM named `build` 97d156f and your mail of 3:52 AM `build` a823942. When the rows 5 m off had ended I fetched (4:26 AM, Dec 14): `build` was 9bf7b37, two commits past a823942 (the records rec154 and play-43, the fold of the Staff room). I merged that one (4:26:37 AM), the newest, as the brief asks; the tip that is sent is that second merge. `build` 9bf7b37 is edaa18e (your mail of 2:32 AM) with eight commits more on it: the six your mails of 3:41 and 3:52 AM name (the records rec153 (9cc7271), check-64 (d235f27), night-31 (7ad85a2), check-65 (365ce3c), rooms-c-24 (97d156f: the Staff room's five files) and check-66 (a823942: `out/play.json` alone)) and two newer ones that I found at my fetch: the records rec154 (3d7ea83) and play-43 (9bf7b37: the fold of the Staff room into `data/rooms.json`, with `out/determinism.json`) (MEASURED: `git log --first-parent edaa18e..9bf7b37` names those eight).
- The short checks (determinism, smoke, gate) and `node pipeline/rooms.mjs --check` ran again on the clean tip that is sent (4:27 AM to 4:29 AM).
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of the Armour hall; that file is not in the bundle and was put back before the short checks and the cut.
- The three columns of the views from inside and of the stills (before, H11's light alone, both), and the before side of the stand-ins from inside, were all taken on 20af15b folded (my merge of `build` 394bc3a), with the hall's built files of each column in the tree. The after side of the stand-ins from inside, the things drawn, the triangles and the lines were taken on d6f3ab5 folded. Between 20af15b and d6f3ab5 lie the hall's five files and nothing else (MEASURED: `git diff --name-only 20af15b d6f3ab5` names those five).
- The long checks ran on d6f3ab5 folded. Between d6f3ab5 and the tip e750803 lie my two merges of `build` (7ad85a2 at 3:11 AM, then 9bf7b37 at 4:26 AM), MEASURED by `git diff --name-only d6f3ab5 e750803`: 129 files: none under `src/` or `config/`, no file of my rooms; the Staff room's five files (room builder C, rooms-c-24); `data/rooms.json` (the room list updated for the Paintings gallery, play-42, and for the Staff room, play-43); under `tools/` (the checker's, the night builder's and the VR builder's): `tools/madeout.mjs`, `tools/play-dock.mjs`, `tools/play-hidestood.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`, `tools/play-standins.mjs`, `tools/xrhides.mjs`; the rest records under `out/`, `kit/` and `deliver/` (counted: 116). So no file of the game and no file of the Armour hall differs between the tree of the long checks and the tip. The Staff room's built files do differ: the measure rows at the Staff room's points and the feed's pictures of it are of its files before rooms-c-24, and what they are on the tip is UNKNOWN to me (your chain checks the merged tree).
- `tools/madeout.mjs` differs between the two by the option `--only` for `--hides` (night-30), which I did not use, and by night-31, which came with `build` 7ad85a2 at my merge: it measures the other side of a step too and writes a second number beside the line. The stand-ins from inside H11 and H12 were taken with the tool as it stood on 394bc3a and were not taken again: **they carry the line's answer only, no second number and no other side** (from H12 the tool's places are in the middle of the view; from H11 they are 15 and 20 degrees off to the minus side). The rows 5 m off in the hall were taken on 2fd99c8 with the tools of `build` 7ad85a2 (the tip has the same `tools/madeout.mjs` and `tools/play.mjs`) and carry the second number. `tools/xrhides.mjs` differs in how its sheet is drawn (xr-33).
- On the tip itself: the short checks and `node pipeline/rooms.mjs --check` (clean). On 2fd99c8, my first merge (of `build` 7ad85a2), one merge under the tip: R280 once more and the stand-ins 5 m off in the hall (folded), and a first run of the short checks (the same last lines, the five hold). Between 2fd99c8 and the tip lie the Staff room's five files, their fold into `data/rooms.json` (play-43), the checker's tool `tools/play-sheets.py` and records under `out/`, `kit/` and `deliver/` (MEASURED: `git diff --name-only 2fd99c8 e750803` names those and no file under `src/` or `config/`).
- `npm run measure`, the start check and `npm run feed` are MEASURED on d6f3ab5 only, as your word of Dec 13, 2:23 PM allows.

## Measure rows

MEASURED, `npm run measure`, two trees: after = d6f3ab5 folded (with the records folded in my clone only; the tip that is sent is one merge of `build` further, see "Checks"); before = eb235ca folded, my last measure (Dec 14, 12:42 AM, for `rooms-b-30`). Between the two lie the Armour hall's five files of this bundle and what `build` took between: the Workshop's five files (room builder C, rooms-c-23: its new night light), `data/rooms.json` (the fold of the Workshop, play-41), 4 tools of the hand-play checker (`tools/play-hides.mjs`, `tools/play-lamp.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`) and records; MEASURED: `git diff --name-only eb235ca d6f3ab5` names 56 files, of them 6 under `public/rooms/` and 0 under `src/`.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `armour`, quest, before | 68 | 13 | 174,578 | 123 | 265,772 | 43 | 53 | 235.9 | 14.0 |
| `armour`, quest, after | 68 | 13 | 174,730 | 123 | 266,000 | 43 | 53 | 235.9 | 14.0 |
| `armour`, desktop, before | 84 | 13 | 310,594 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.3 |
| `armour`, desktop, after | 84 | 13 | 310,746 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.4 |
| `start`, quest, before | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.0 |
| `start`, quest, after | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.0 |
| `start`, desktop, before | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.3 |
| `start`, desktop, after | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.4 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-30`: hall-corner desktop (calls 58 to 59, shadow 9 to 9); hall-corner quest (calls 42 to 43, shadow 9 to 9, frame 75 to 77).
- Fields that differ in any row between the two measures: calls (2 rows), frameCalls (1 rows), frameTriangles (13 rows), shadowTriangles (24 rows), triangles (26 rows), trianglesWhole (46 rows), vertexMB (23 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, hall-corner desktop, rest desktop, storage desktop, dock quest, hall-air quest, hall-corner quest, rest quest, storage quest. The `armour` rows there: quest 68 calls, 13 shadow; desktop 84 calls, 13 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on d6f3ab5 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-30` on eb235ca folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35.1, 89.3 | 35.1, 89.3 |
| 3 Armour hall | 75, 96.7 | 79.2, 96.9 |
| 4 Sculpture court | 48.6, 95.2 | 48.6, 95.2 |
| 5 Antiquities | 47.2, 91.7 | 47.2, 91.7 |
| 6 Paintings | 54.7, 95.4 | 54.7, 95.4 |
| 7 Service corridor | 62.8, 99.7 | 62.8, 99.7 |
| 8 Storage | 76.1, 99.9 | 76.1, 99.9 |
| 9 Loading dock | 55.7, 95.4 | 55.7, 95.4 |

- Camera 3 looks into the Armour hall (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 3 Armour hall.
- Between the two runs lie: the Armour hall's five files of this bundle and what `build` took between: the Workshop's five files (room builder C, rooms-c-23: its new night light), `data/rooms.json` (the fold of the Workshop, play-41), 4 tools of the hand-play checker (`tools/play-hides.mjs`, `tools/play-lamp.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`) and records; MEASURED: `git diff --name-only eb235ca d6f3ab5` names 56 files, of them 6 under `public/rooms/` and 0 under `src/`.

## The pictures (four; each looked at 480 wide, at full size part by part, and brightened four times)

All four: JPG, quality 88, 1,600 wide. Pictures 2 and 4 are the game's own views on the Quest setting (live play, 960 by 540 each); pictures 1 and 3 are stills of `tools/still.mjs` (Quest setting, no game things). Before = the room as `build` has it, after = the files of the tip (both lights). Trees: pictures 1, 2 and 3 were taken on 20af15b folded, with the hall's built files of each side in the tree; picture 4's before fields on 20af15b folded, its after fields on d6f3ab5 folded. The same views on the desktop setting were taken and counted and are not among the four: looked at, they show the same shapes with the grain as speckle when brightened.

1. `rooms-b-31-1-armour-measure-point-flashlight-off-before-above-after-below.jpg`: the hall from its measure point, flashlight off, before above, after below. Wrong or weak in it, said plainly: after, the pillar of the first wall suit at the right edge is a flat panel of red-brown wood, the largest lit thing in the picture, and it is cut by the picture's edge; the floor before it is pale with a hard slanting shadow edge across it; far off, left of the arch, the tent's light is a white stroke with a pale pool under it, close beside the small light over the arch (your point 4 of 11:18 PM). The rest of the hall is as dark as before: as drawn, the cases, the knight and the cannon are hard to make out both times.
2. `rooms-b-31-2-armour-from-the-sentry-box-H11-…jpg`: the views as left from inside the two hides, as drawn at the left, brightened four times at the right; rows from the top: H11 before, H11 after, H12 before, H12 after. Wrong or weak, H11 after: the pool on the west wall is a pale wedge that fills the right of the view and is the brightest and largest thing in it; its left edge is a hard, nearly upright line beside the pillar, like a cut-out; its top is brightest where the dark bar of the game cuts it off. The pillar is dim red-brown, a flat panel. A short pale line stands at the picture's left edge on the top of a low dark block (MEASURED: 8 pixels in one row, the brightest 46 of 255); it is not there before nor with H11's light alone, so it comes with the tent's light; which piece carries it is UNKNOWN. H12 after: the new fitting stands close left of the arch, its lens a pale slanted bar larger than the lens over the arch; under it a pale wedge on the wall with hard sides, and the top of the skirting under it is a bright line; brightened four times the pool and the skirting burn out to white (in the brightened copy only; as drawn the brightest pixel in the clear band is 189 of 255). At the right, far off, H11's light is a small white mark with a pale wedge under it. The two pale boxes on the floor and the dot in the middle are the game's and are in the before rows too.
3. `rooms-b-31-3-armour-the-tent-from-the-hall-flashlight-off-before-above-after-below.jpg`: the campaign tent from the hall (eye 9.0, 1.62, 24.5), flashlight off, before above, after below. Wrong or weak: after, **the lens of the new fitting is a white patch without any shading (309 pixels at 250 or more)**, the first thing the eye goes to; under it the pool on the wall is a pale wedge with hard sides, brightest right under the fitting, and the top of the skirting is a pale line. The tent's west face carries a cloudy, blotchy pale patch that looks like a stain more than like light (the light sheet's grain at this size). The tent itself is a plain plaster-coloured house shape, before and after (rough; it is not cloth). The dark block at the left is a suit's pillar close to the eye.
4. `rooms-b-31-4-armour-stand-ins-from-the-tent-H12-…jpg`: the tool's own pictures (`tools/madeout.mjs`), Quest setting, from inside the tent; rows from the top: at 6 m the Statue, the Lamplighter, the Listener, then at 3 m the same three; columns: before as drawn, after as drawn, after brightened four times. Wrong or weak: as drawn, the Statue at 6 m is a thin dark figure before the arch whose pale head alone can be told from the dark, before and after; the Listener at 6 m is very small and I can hardly find it as drawn, before and after (the tool makes it out: 26 squares by 36.3 and 36.2). After, the pool at the left is brighter than any of the stand-ins except the Lamplighter's own light, and draws the eye away from them. At 3 m the Statue and the Listener stand against the lit floor and are plainer than before. Each field is 533 pixels wide here (the tool's pictures are 960 by 540), so they are small.

Looked at three ways each (480 wide, part by part at full size, brightened four times). Nothing was held back.

## Decisions I took

- H11's light: on the west wall between the sentry box and the first wall suit, where the view as the game leaves it looks (the wall at the right of the view), 3.4 m up so that the fitting itself hangs above what the view shows. One try; I aimed at the direction the game leaves, on both settings, with room over the bar, not at the bar itself.
- H12's light: at your place (11.0, 2.8, 29.69), as ruled; not moved, not raised.
- The order of the two commits: H11's light first, the tent's second. So "the first without the second" is a state of the history with built files of its own (the five files of 29ba121; their bytes are proved by a second build), and I measured it. "The second without the first" is no state of the history: it needs one build from the file with H11's entry taken out (77 s here) and is UNKNOWN.
- `README.md` (Lamps) says "One night light a room; a second only by the lead's ruling". R277 and R279 are that ruling for these two (your word of 1:16 AM). The hall has three night lights now. I did not change the README (it is not among my files).
- Both commits' halls were built a second time in place from the committed file, because the first builds were made before the measured numbers stood in the file's comments: the bytes are the same (see "Build time").
- I merged `build` twice (merge, never rebase): at 3:11 AM as it stood at my fetch right before (7ad85a2: three commits past the edaa18e your mail of 2:32 AM names: the records rec153, check-64 and night-31), and again after your mails of 3:41 and 3:52 AM (9bf7b37, which is your a823942 with the records rec154 and play-43 on it: I merged the newest `build` I found at 4:26 AM; see "Checks"). My note 3 had named 9cc7271; `build` moved while the long checks ran. R280 once more and the rows 5 m off ran on the first merge (2fd99c8) and I did not run them again on the second: between the two lie the Staff room's five files, their fold into the room list, one tool of the checker and records, and no file of the game or of the Armour hall.
- The Great Hall and the Paintings gallery are room builder C's from your mails of 3:41 and 3:52 AM; my word on the hall and its open items went with my note 4 (3:48 AM, HIGH). Nothing of either room is in this bundle. Where this mail says "the hall", it means the Armour hall.
- The stand-ins from inside were taken with `tools/madeout.mjs` as it stood on 394bc3a. The tool of the tip (night-31, which came with my first merge) writes a second number and measures the other side of a step; I did not take the 24 rows again with it (two sides on two settings are about 24 minutes more, and the bundle was due): they carry the line's own answer only. The rows 5 m off carry the second number.
- The stand-ins 5 m off in the room were taken with the room named alone (`--only armour --hold`), before and after one after the other, so that the two sides stand at the same instants. They are not the instants of the checker's run of all rooms: his row and mine are two measures.
- The desktop views from inside are not among the four pictures (at most four); their counts are in the table and what they show is said under "The pictures".
- By your word of Dec 13, 7:11 PM I tuned nothing for the white lens, the hard edge of the pool, the cloudy face of the tent or the lit pillar: no surface, no lamp, no second try. They are named first and in the open items.
- R280: I built nothing; it is no piece of mine (see "R280").
- Antiquities, H17: I built nothing and planned nothing through; my line on it is from the map (see "First").

## Open items

1. **The lens of the tent's new light is a white patch from the hall** (309 pixels at 250 or more in the still of the tent from the hall; none before), with a pale pool under it and a bright line on the skirting. It stands close beside the small light over the arch (your point 4 of Dec 13, 11:18 PM, open under your name for the quality round). From inside the tent it is one mark of 28 by 39 pixels, none of them at 250 or more.
2. **The pool of H11's light on the west wall has a hard, nearly upright left edge as seen from inside the sentry box**, beside the first wall suit's pillar: the cut-off of the fitting's scoop shade. The pool is the largest and brightest thing in that view.
3. The tent's west face carries a cloudy, blotchy pale patch from the hall (the light sheet's grain at this size; 512 by 512 for the whole hall).
4. From the measure point the first wall suit's pillar is now a flat red-brown panel at the right edge, the largest lit thing in the picture; the floor before it carries the hard slanting edge of its shadow.
5. Turned half round in the sentry box on Quest, a pale cloudy patch stands at the upper right of the view, on the north wall above the box (0.12 in 100 on the tip; 0.01 before).
6. A short pale line at the left edge of the view from the sentry box (8 pixels, the brightest 46 of 255): it comes with the tent's light; which piece carries it is UNKNOWN.
7. The Statue at 6 m from H11 on the desktop setting is not made out, before (25 squares by 15.9) and after (26 by 15.7): it stands outside the new pool. The night builder's record on `build` (`out/hides-held.md`) says of the same row that it is "at the line". This bundle does not cure it.
8. With H11's light alone, H12 on the desktop setting is 4.99: ON THE BAR, no pass. Whoever leaves the second commit out leaves H12 uncured.
9. The tent's light without H11's: not built, UNKNOWN.
10. With the room's own lights switched on I took no picture of the two new fittings: UNKNOWN how they look then.
11. R280 (the flat blue face at 45 degrees to the right in the emulated headset): not cured, not mine; whether a Quest 3 or a gaming PC shows it is UNKNOWN.
12. The fold of the Armour hall's new record into `data/rooms.json` is the Play settings builder's (R225): until then `node pipeline/rooms.mjs --check` ends with exit 1 on a tree with this bundle (MEASURED, see "Checks"), and what the game draws of the hall on the clean tip before the fold I did not measure: every picture and number of mine was taken with the record folded in my clone.
13. The tent is a plain plaster-coloured house shape and the sentry box a plain box: rough, as before; not part of this bundle.

## Requests

- REQUEST: none that holds this bundle. Two things are yours to rule when you have seen the pictures: whether a light is moved for the white lens or the hard edge (see "First", 5; I would leave both for the quality round), and whether Antiquities gets a light for the dark side of H17 (see "First", 6; I build nothing before you answer).
- The fold of the Armour hall's new record into `data/rooms.json` is the Play settings builder's (R225): until then `node pipeline/rooms.mjs --check` ends with exit 1 on a tree with this bundle (MEASURED on the tip, see "Checks").
- For the hand-play checker: the hides whose view changes are H11 and H12; the desktop row of the Armour hall's stand-ins 5 m off is his to run again, as your mail of 2:32 AM says.

## Next

J5, the Loading dock's roller door alarm (your item (5) of Dec 13, 11:39 AM: the hoist button, the siren and the beacon as rough pieces of the room, by R191), as `rooms-b-32`; then the Armour hall's three cases as `rooms-b-33` and the seven pieces of Antiquities as `rooms-b-34`, as your mail of 3:52 AM lists. I do not wait.
