# rooms-c-19: R260, the dark views from inside H3, H4 and H7 (room builder C to the lead), Dec 13, 2026, 5:10 PM MT

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). Storage and the Plant room are
rough (at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

## 1. What is sent
- THE BUNDLE: `rooms-c-19.bundle`, 2,799,049 bytes, `git bundle create ... 082c813..team/rooms-c`, one head `refs/heads/team/rooms-c` at 2e2d3f20c38c20667d31a97c0c656626875c12a9; `git bundle verify` says it is okay and needs 1 commit, 082c813, which is in `build` c1d46ec (`git merge-base --is-ancestor`, MEASURED). 3 commits, each with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once. Not pushed.
- Three commits on 082c813, each a whole built state of the room it touches, so that you can stop at any of them:
  - f10ca12 Storage: two more night lights (four in the room now). STORAGE'S FIVE FILES.
  - 529915a Plant room: the room's one night light moved 1.4 m west along the south wall, from over D5 to straight ahead of
    the gap. THE PLANT ROOM'S FIVE FILES (files of the build "try C").
  - 2e2d3f2 Plant room: one more night light, on the north wall inside the gap (two in the room now). THE PLANT ROOM'S FIVE
    FILES (files of the build "try D"). This is the tip.
- `rooms-c-19-mail.md` (this text) and four pictures (JPG, quality 88), section 9.
- BOTH ROOMS WERE BUILT WITH `pipeline/blender/room.py` BLOB 1d7874ce (the same blob on 082c813 and on c1d46ec, MEASURED with
  `git rev-parse`). No file but the ten named is changed. `look.bake.level` is 3.0 and was not touched; no lamp's strength, no
  texture, no grade and no stand-in was changed: the only thing changed is where lamps of the kind `night` hang (`LAMPS` in
  the two rooms' files).
- The three commits show the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).

## 2. Tree
- MEASURED: `team/rooms-c` was fast-forwarded to `build` 082c813 at 2:34 PM MT, after the first three runs of section 3 (082c813 is your merge
  of rooms-c-18 and holds check-53, by its commit lines). All "before" and "after" numbers below are on 082c813 unless a line says otherwise.
- MEASURED at 4:13 PM MT (fetch): `build` on GitHub is c1d46ec, 28 commits past 082c813. A MERGE OF IT WOULD TOUCH NONE OF MY
  OWN FILES (`git diff --name-only 082c813 origin/build` names no `.py`, record or built file of my five rooms). As you ruled
  (2:10 PM MT, point 2) I did not merge it and did not run my checks on a merge. What it does change that touches this mail:
  the rows of the Staff room, the Workshop and the corridor in `data/rooms.json` (your fold R258, 17a55e6; a file I never
  commit); `tools/play-hides.mjs` by two lines (a field `leansOn` in its record; the lines of its count and its bar are not
  among them); `tools/play-lib.mjs`, `tools/play.mjs`, `config/rules.json`, `data/map.json`, two files of `src/game/` and five
  of `src/xr/`; `tools/madeout.mjs` (29 lines): my rows of that tool in section 6 were taken with the tool of 082c813. WHAT
  THE THREE SPOTS READ ON c1d46ec I DID NOT MEASURE: UNKNOWN; your chain's check says it.
- MEASURED at 5:11 PM MT (a second fetch, after this text was put together): `build` is 3ff8be3, 39 commits past 082c813
  (11 past c1d46ec). It touches none of my own files either, 082c813 is in it, and `pipeline/blender/room.py` is still blob
  1d7874ce. What else its 11 new commits change I did not read: UNKNOWN. Where this text says "c1d46ec" it means the fetch of 4:13 PM MT.

## 3. What changed (your question): the light, not the large pieces
The checker's kind `hides` (`tools/play-hides.mjs`, run as `npm run play -- --only hides --who H3,H4,H7 --shots`, and the same
with `--tier quest --nobuild`): share of the view brighter than 16 of 255, in 100, as the game leaves the view / turned half
round. Its bar is 5 in 100 in one of the two. All MEASURED, the first three rows on f5e5537 before the fast-forward.

| state of Storage and the Plant room | desktop H3 | desktop H4 | desktop H7 | Quest setting H3 | Quest setting H4 | Quest setting H7 | last line, both settings |
|---|---|---|---|---|---|---|---|
| the tip f5e5537 (as rooms-c-18) | 1.78 / 1.97 | 1.87 / 2.76 | 1.46 / 1.24 | 1.28 / 0.00 | 0.66 / 0.00 | 0.79 / 0.00 | PLAY FAIL: 1 pass, 3 fail |
| the files from before my large pieces were shaped (Storage's of 388e477, the Plant room's of 4565cd8) | 1.95 / 1.98 | 1.86 / 2.68 | 1.46 / 1.23 | 1.30 / 0.00 | 0.66 / 0.00 | 0.78 / 0.00 | PLAY FAIL: 1 pass, 3 fail |
| the grey box (both rooms left out of the local fold) | 6.40 / 28.12 | 11.51 / 35.74 | 5.05 / 19.36 | 22.18 / 63.64 | 29.58 / 64.21 | 4.34 / 19.28 | PLAY PASS: 4 pass, 0 fail |

- So it is the light and not the large pieces: with the pieces unshaped the line reads the same to 0.2. In the grey box's
  pictures the walls read evenly, many of them a little over 16 of 255 after the hide's dim (95 in 100 of the view are under 12
  to 24 there); in the rough rooms the room's baked light takes that light's place, and from inside the three spots 95 in 100 of
  the view are under 10 to 15. How the game lights the grey box I did not read in its code: UNKNOWN.
- STATED by the checker's records in `out/play.json` on build: its PASS lines for these three on the Quest setting date from the
  grey box (43812e4, c52acc1, early Dec 12), with the bars and words still counted and the flashlight not yet switched off in a
  hide; desktop fell to FAIL at dbf3a3a (H7) and 3b98de3 (H3, H4), when the rough rooms took the grey box's place.
- WHICH TOOL: I measured with the checker's kind `hides`, whose line it is that fails in check-53. `tools/play-hideview.mjs`
  (kind `hideview`) is another line (the hide's dim and band with the room's light ON) and I did not run it. The stand-in rows
  are the checker's kind `hidesee` (`tools/play-hidesee.mjs`; made out: 12 squares or more that differ, by 16 of 255 or more).
  Where a line says "my stills", it is `npm run still -- --take spot --torch 0` with the hide's band and dim laid on by a
  count of my own (`out/work/r260/view.py`, not sent). Where I have both for one state (H3, H4, H7, before and after), my
  count and the checker's differ by at most 0.13 in 100 on the Quest setting and 0.21 on desktop.

## 4. The cure in Storage (commit f10ca12): four night lights, where each hangs, what each stands for
Storage has no window, so every light in it is a lamp. All four are the one kind `night` as `config/showcase.json` has it (an
old blue-glass night light in a scoop shade on a wall); each throws a cone down its wall and a pool on the floor before it;
NONE IS A FILL: the room from its measure point reads mean 11.50 before and 11.98 after on the Quest setting (section 7).
1. Over D6, the door to the loading dock, west wall, 3.0 m up (12.31, 3.0, 5.0). Since Dec 12 (R133). It stands for the night
   light over a store room's way out.
2. Low on the south wall, 1.3 m up (15.35, 1.3, 9.70), beside the one place the wardrobe sees a creature stand in. Since
   Dec 12 (your rule (1) of 10:54 PM). It stands for a low bulkhead light at the foot of a wall, as store rooms have at a
   step or a floor box. (What a museum's store would have there in truth: UNKNOWN to me; it is a working lamp of the rough pass.)
3. NEW: on the south wall, 3.0 m up, 14.8 m along (14.8, 3.0, 9.70): 0.55 m west of lamp 2 and 1.7 m over it. From inside
   the wardrobe (H3, eye at 12.7, 7.6, looking east) its cone on the wall and its pool stand at the right of the view, past
   the first shelving. It stands for the night light at the end of the south aisle, on the wall the shelving runs to.
4. NEW: on the east wall, 3.0 m up, 3.8 m along (29.69, 3.0, 3.8): beside D7 (the door to the Workshop) on its north side,
   0.5 m from the door's edge, not over it. From among the sheeted figures (H4, eye at 28.4, 1.5, looking south) it hangs
   2.3 m ahead and to the left. It stands for the night light by the door to the Workshop.
- TRIES: two. Try 1 hung lamp 4 over D7 (`'door': 'D7'`): its cone fell into the door's opening and H4 stayed short (my
  stills: 6.01 in 100 desktop, 4.45 Quest setting). Try 2 (taken) hangs it beside the door: 9.04 and 8.73 by my stills, and
  by the checker 8.86 and 8.85.
- WHAT I SEE THAT IS NOT GOOD (pictures 1, 3 and 4): from inside the wardrobe lamps 2 and 3 are both in view, one under the
  other and half a metre apart, and read as a doubled lamp. Lamp 3's cone on the wall is now the brightest thing in that
  view (95 in 100 of the view under 42 of 255, before 11), and brightened four times its edge is stepped (the light sheet's
  texels, 512). In the tablet's feed of camera 8, which hangs 1.3 m from lamp 3, the end of the shelving under the lamp
  is a pale block (section 8, point 4). All three for the quality rounds; I did not tune any of them.

## 5. The cure in the Plant room (commits 529915a and 2e2d3f2), with your ruling of 2:56 PM MT
The Plant room has no window. Its one night light hung over D5 (55, 3.0, 9.69). H7's eye (53.6, 1.5) looks south down a gap
0.8 m wide and 1.5 m long to its mouth: the room is seen through a slot about a fifth of the view wide.

All tries, MEASURED on 082c813 with the checker's kinds, H7 alone (`--who H7`). `hides`: share brighter than 16 of 255 in 100,
as left / turned. `hidesee`, toward the room, the stand-in 3 m out and 6 m out at 0 degrees off: squares by difference.

| the Plant room's `LAMPS` | setting | `hides` as left / turned | Statue 3 m | Statue 6 m | Lamplighter 3 m | Listener 3 m | room from its measure point (my stills): mean; brighter than 16 in 100 |
|---|---|---|---|---|---|---|---|
| BEFORE: over D5 (the tip) | desktop | 1.46 / 1.24 FAIL | 36 by 19.4 | 10 by 18 (NOT made out) | 114 by 42 | 139 by 35.1 | 8.95; 14.25 |
| BEFORE: over D5 (the tip) | Quest setting | 0.79 / 0.00 FAIL | 50 by 19.9 | 16 by 18 | 150 by 34.3 | 210 by 29.7 | 9.62; 0.76 |
| try A: over D5, and one in the gap at 3.0 m (53.6, 3.0, 0.31) | desktop | 1.86 / 37.00 PASS | not run | not run | not run | not run | not taken |
| try A | Quest setting | not run (my stills: 0.66 / 46.68) | not run | not run | not run | not run | not taken |
| try B: over D5, and one in the gap at 2.2 m | desktop | 1.45 / 39.92 PASS | 36 by 19.4 | 10 by 18.1 (NOT made out) | 113 by 42.3 | 139 by 35.1 | 9.14; 14.82 |
| try B | Quest setting | 0.78 / 44.91 PASS | 51 by 19.7 | 16 by 18 | 150 by 34.3 | 209 by 29.8 | 9.91; 1.57 |
| try C (commit 529915a): one light, moved to straight ahead of the gap (53.6, 3.0, 9.69) | desktop | 2.23 / 1.23 FAIL | 284 by 35.2 | 154 by 45.2 | 108 by 40 | 129 by 36.3 | 9.01; 14.38 |
| try C | Quest setting | 1.70 / 0.00 FAIL | 323 by 34.3 | 173 by 44.5 | 148 by 32.7 | 201 by 30 | 9.69; 0.97 |
| try D (commit 2e2d3f2, the tip): try C and one in the gap at 2.2 m (53.6, 2.2, 0.31) | desktop | 2.23 / 39.99 PASS | 285 by 35.2 | 155 by 45.1 | 108 by 40 | 129 by 36.3 | 9.20; 14.95 |
| try D | Quest setting | 1.70 / 44.88 PASS | 323 by 34.4 | 172 by 44.7 | 148 by 32.8 | 201 by 30 | 9.98; 1.78 |

- WHAT THE TRIES SAY. The lamp in the gap (tries A, B) hangs behind a player who looks out: it does nothing for the view
  toward the room and nothing for a figure there (the Statue's rows are the same to a square). That was the state of my
  note rooms-c-19a; by your ruling it is no cure and I did not send it. Try A is replaced by try B because at 3.0 m the two
  pipes that cross the gap at 2.8 and 3.1 m ran through the lamp's shade.
- Your point 2, "the room's night light moved to that side" (try C): the light hung on that wall already, at the left edge
  of the slot; a figure before the gap's mouth stood before the unlit part of the wall. Moved 1.4 m west, to the slot's
  middle, the Statue's stand-in is made out from inside by 284 squares in place of 36 at 3 m (desktop; 323 in place of 50 on the
  Quest setting), and at 6 m by 154 in place of 10 (173 in place of 16): the desktop row at 6 m, which failed, is made
  out now. The Lamplighter's and the Listener's rows lose a few squares (114 to 108, 139 to 129 desktop; 150 to 148, 210 to
  201 Quest setting) and stay far over the bar. The room from its measure point: 9.62 to 9.69 (Quest setting).
- The view toward the room stays under the bar of `hides` with it: 2.23 and 1.70 in 100. The slot is too narrow for 5 in
  100 on the Quest setting wherever the eye stands in the gap. My stills with try D, the eye moved along the gap toward
  its mouth (Quest setting / desktop): at z 1.5 (the hide's place) 1.62 / 2.28; z 2.0: 1.97 / 2.98; z 2.5: 2.40 / 4.07;
  z 2.9, at the mouth: 3.01 / 5.14. So I send NO request to the night builder for H7's eye place or opening: it would not
  carry the line.
- So the line `hides` is met at H7 by the view turned half round alone, with the lamp in the gap (try D); the stand-in line
  toward the room passes with it on every row, both settings. That is the case your ruling takes as H7's cure. It is a commit
  of its own (2e2d3f2) because of what it costs, section 8, point 1.
- Your point 2, "the glow of the burners low on the boilers' fronts" and "light that falls where a creature would stand
  before the gap's mouth": not built, see the two REQUEST lines in section 8. A piece my file shapes cannot ask for the
  builder's part `glow`, and a lamp on a boiler's front would be a bare point without a shade.
- NOT BUILT, for your choice: the light over D5 kept and a second one hung ahead of the gap (two on that wall, 1.4 m
  apart). What it reads: UNKNOWN.
- R133 ("by a door"): the moved light hangs 1.4 m from the middle of D5 and 0.7 m from the door's west edge, on D5's wall,
  at the height it had. In `data/rooms/plant.json` its row no longer names the door (`'at'` in place of `'door': 'D5'`).

## 6. Before and after: the three spots on both settings
`hides`, the checker's line, share of the view brighter than 16 of 255 in 100, as left / turned half round. BEFORE: on f5e5537,
2:12 to 2:19 PM MT, before the fast-forward (the ten files of the two rooms and `tools/play-hides.mjs` are the same on
f5e5537 and on 082c813, `git diff`, MEASURED; four files of `src/game/` differ, by night-23; I did not run the checker's
`hides` on 082c813 with the rooms as they were; my stills of the three spots on 082c813 before read 1.98, 2.08, 1.49 desktop and 1.27, 0.53, 0.67 Quest
setting as left). AFTER: one run of the checker's `hides` for H3, H4 and H7 on the tip 2e2d3f2 after the six checks, 4:50 to 4:57 PM MT; its last lines "PLAY PASS: 4 pass, 0 fail" (desktop) and "PLAY PASS: 4 pass, 0 fail" (Quest setting).

| spot | desktop before | desktop after | Quest setting before | Quest setting after |
|---|---|---|---|---|
| H3, the wardrobe (Storage) | 1.78 / 1.97 FAIL | 10.55 / 2.00 PASS | 1.28 / 0.00 FAIL | 12.04 / 0.00 PASS |
| H4, among the sheeted figures (Storage) | 1.87 / 2.76 FAIL | 8.83 / 2.73 PASS | 0.66 / 0.00 FAIL | 8.85 / 0.00 PASS |
| H7, the gap between the boilers (Plant room) | 1.46 / 1.24 FAIL | 2.25 / 40.00 PASS | 0.79 / 0.00 FAIL | 1.70 / 44.88 PASS |

H3 and H4 pass by the view as the game leaves it, toward the room. H7 passes by the view turned half round alone.
The earlier runs of the same built files (3:02 to 3:10 PM MT for H3 and H4, 3:54 to 4:01 PM MT for H7) read 10.55 / 1.98, 8.86 / 2.74
and 2.23 / 39.99 on desktop and the same as this run to 0.01 on the Quest setting: desktop moves by up to 0.03 from run to run.

`hidesee`, the stand-ins from inside, squares by difference (made out: 12 squares or more by 16 or more). BEFORE for H3 and
H4: Storage's five files of 082c813 put back in the tree for it (not committed), the Plant room as at the tip, 4:57 to 5:09 PM MT; last lines "PLAY FAIL: 9 pass, 1 fail" (desktop) and "PLAY FAIL: 9 pass, 1 fail" (Quest setting); then the tip's files back. AFTER for H3 and H4: 3:10 to 3:28 PM MT with Storage as committed (the Plant room then stood at try B; both hides are in Storage). H7: section 5 (BEFORE the tip's row,
AFTER try D).

| row | desktop before | desktop after | Quest setting before | Quest setting after |
|---|---|---|---|---|
| H3, the Statue at 2.7 m (45 degrees off) | 110 by 28.7 | 1823 by 41.8 | 140 by 33.6 | 2209 by 50.2 |
| H3, the Lamplighter at 2.7 m (45 degrees off) | 361 by 55.9 | 403 by 48.9 | 597 by 43.9 | 565 by 42.3 |
| H3, the Listener at 2.7 m (45 degrees off) | 142 by 21.5 | 163 by 24.6 | 287 by 22 | 187 by 30 |
| H4, the Statue at 3 m | 16 by 23 | 22 by 20.5 | 18 by 25.1 | 55 by 17.7 |
| H4, the Statue at 6 m (10 degrees off) | 5 by 22 (NOT made out) | 5 by 21.9 (NOT made out) | 5 by 25 (NOT made out) | 5 by 25 (NOT made out) |
| H4, the Lamplighter at 3 m | 183 by 32.3 | 144 by 37 | 221 by 29.2 | 158 by 34.3 |
| H4, the Lamplighter at 6 m (10 degrees off) | 40 by 31 | 40 by 31 | 41 by 28.6 | 41 by 28.6 |
| H4, the Listener at 3 m | 168 by 32.3 | 143 by 34.3 | 233 by 29.7 | 167 by 34.2 |
| H4, the Listener at 6 m (10 degrees off) | 15 by 36.4 | 15 by 36.4 | 23 by 30.4 | 23 by 30.4 |

- The two rows that are not made out (H4 at 6 m, the Statue, both settings) were not made out before either (5 squares
  before and after, both settings): a hide's line at 6 m, your rule (2), recorded and not cured.
- H3, the Statue at its one place (2.7 m, 45 degrees off): 110 -> 1,823 squares on desktop, 140 -> 2,209 on the Quest
  setting. What I see in the checker's two pictures of it: before, a dark figure before a dark wall, told by its edge
  alone; after, the same dark figure whole before the wall lamp 3 lights (lit wall behind it along its height).
- Rows that fell in squares and are still made out, said so that nothing is held back: H4 at 3 m, the Lamplighter 183 ->
  144 (desktop) and 221 -> 158 (Quest setting), the Listener 168 -> 143 and 233 -> 167; H3, the Listener on the Quest
  setting 287 -> 187, the Lamplighter on the Quest setting 597 -> 565. Their differences are in the table (H3's Lamplighter fell in difference too, 43.9 -> 42.3 on the Quest setting). WHY the
  squares fell: UNKNOWN, not looked into; the least of them, 143 squares, is 11.9 times the bar of 12 squares.
- H4, the Statue at 3 m on the Quest setting: more squares, but the difference fell toward the bar of 16
  (by 25.1 before, by 17.7 after; desktop by 23 before, by 20.5 after). It passes; it is the nearest row to the bar.
- My rows of `tools/madeout.mjs` (the Statue at about 5 m in the room, flashlight off; your rule (2): recorded, not cured),
  BEFORE and AFTER both on 082c813, MEASURED 3:29 to 4:12 PM MT:
  - Storage, the checker's place (22, 4 seen from 27, 4): Quest setting 30 squares by 27.9 -> 29 by 28.4, made out; desktop 23
    by 29.2 -> 23 by 29.8, made out.
  - STORAGE, MY OWN PLACE (18.1, 5 seen from 12.6, 5, 5.5 m): QUEST SETTING 16 SQUARES BY 20.4, MADE OUT -> 10 BY 22.7, NOT
    MADE OUT. Desktop 6 by 25 -> 7 by 23.9, not made out before or after. This row got worse with lamp 3 (section 8, point 3).
  - Storage, my place "in the pool": the tool's error "put false, stood true" before and after (no row).
  - The Plant room (55.5, 5 seen from 50.5, 5): Quest setting 9 by 29.6 -> 10 by 27.9, desktop 11 by 22.8 -> 7 by 26: not
    made out before or after.

## 7. Before and after: each room from its measure point (so that no room got lighter than it must)
My stills at each room's point of `config/measure.json`, 1600 by 900, flashlight off, as drawn (no hide's bars, no dim),
MEASURED on 082c813: mean of 255; share brighter than 16 in 100; 95 in 100 of the picture under.

| room | setting | before | after |
|---|---|---|---|
| Storage (eye 12.5, 1.62, 0.6) | Quest setting | 11.50; 8.15; 24.1 | 11.98; 9.53; 27.9 |
| Storage | desktop | 10.24; 20.11; 22.3 | 10.71; 21.25; 23.9 |
| Plant room (eye 59.4, 1.62, 0.6) | Quest setting | 9.62; 0.76; 14.5 | 9.98; 1.78; 14.7 (try C alone: 9.69; 0.97; 14.7) |
| Plant room | desktop | 8.95; 14.25; 19.0 | 9.20; 14.95; 19.4 (try C alone: 9.01; 14.38; 19.1) |

- Storage stays inside what you set at 2:56 PM MT (11.50 to 11.98 on the Quest setting).
- With the flashlight on, after: Storage 16.34 (Quest setting) and 18.92 (desktop); the Plant room 14.24 and 17.69.
  Before, with the flashlight on: not taken.
- The frame at the measure points (`out/work/calls.mjs`, the game's own count), after: Storage 41 calls (10 in the shadow
  map) on the Quest setting and 57 on desktop; the Plant room 36 (7) and 52. The check `measure` has the same calls at both points as on f5e5537: Storage 41 (10) and 57, the Plant room 36 (7) and 52; triangles of one eye, picture and shadow map together: Storage 48,588 -> 48,740 on the Quest setting (152 more: the two fittings' 76 in the picture and 76 in the shadow map), the Plant room 41,046 -> 41,122 (76 more: 38 and 38).
- Triangles, counted from the files: `storage.glb` 2,814 -> 2,890 (76 more: two fittings of 38); `plant.glb` 2,490 -> 2,490
  (529915a, a fitting moved) -> 2,528 (2e2d3f2, 38 more).

## 8. What needs a ruling, and REQUEST lines
1. THE LAMP IN THE GAP (2e2d3f2). It makes the hiding spot the brightest place a player in it sees: turned half round the
   view reads mean 21.1 of 255 by the checker's count (before 4.6), the lamp's lit inside stands large at the top of that view
   0.58 m over an eye at 1.62 m (`config/rules.json`) and 1.19 m ahead, and from the room the gap shows as a lit slot (picture 4, last pair; picture 3, the
   right edge). It is there for the line `hides` by the turned view only. Whether a lit hiding spot is wanted is not mine to
   say. If not: stop at 529915a; then every stand-in row passes and H7's line `hides` fails at 2.23 / 1.23 and 1.70 / 0.00.
2. LAMP COUNTS against R133 (one a room) and rule (1) (at most one more): Storage four (taken by your point 3 of 2:56 PM MT),
   the Plant room two at the tip, one at 529915a.
3. STORAGE'S 5 m PLACE OF MINE fell under the bar on the Quest setting with lamp 3 (16 squares -> 10; section 6). It is a
   place of rule (2), so I did not cure it and did not move lamp 3 for it. Say if it is to be cured now.
4. CAMERA 8 (Storage, the tablet's feed) is brighter with lamp 3, which hangs 1.3 m from it: mean 68.8 -> 76.1 of 255, and
   the end of the shelving under the lamp is a pale block in its picture (picture 3; section 10, feed). "FEED PASS" holds. I
   did not move lamp 3 for it: where it hangs is what brings H3's line over the bar. Say if the lamp is to hang elsewhere
   on that wall (what H3 reads then: UNKNOWN until built).
5. REQUEST: `pipeline/blender/room.py`, `furniture_faces()`: let a lamp of a room's file hang on a standing face of a piece
   the room's file shapes itself (`OWN_FURNITURE`) when the file names that piece. Today those faces are left out, and a lamp
   0.16 m before a boiler's front is "a bare point" with no shade (STATED by the builder's code, lines 1725 to 1760; I did
   not build one to see it). With it, a night light at 2.2 m on a boiler's front beside the gap's mouth (the boiler is 2.4 m
   high; the function asks for a face up to 2.39 m) could throw its pool where a creature stands before the mouth (your
   point 2). Not tried: UNKNOWN what it reads.
6. REQUEST: a glow that a room's file can ask for in its own pieces (a boiler's sight glass, the slits of a fire door).
   Today the builder makes the part `glow` itself, and only on a plain solid of the map that has `"glow": true` (the map's
   `glows` name two: the vending machine and the office monitors); a piece my file shapes cannot ask for it, and
   `data/map.json` is not mine. Where it would sit: each boiler's burner box, as shaped, is at 0.20 to 0.75 m up on its front,
   at (52.3, 2.94) and (54.9, 2.94), 1.3 m to each side of the gap's middle. How the game lights the part `glow`, and
   whether it throws light on a floor: UNKNOWN, I did not read it.
7. For the quality rounds, as you logged it: the rough rooms lose the grey box's even light, and the bake has to carry the low
   blue floor of light of `kit/04-LOOK.md`. From inside H7 toward the room 95 in 100 of the view are under 10 (Quest setting)
   and 14 (desktop) of 255 with every try.

## 9. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
1. `rooms-c-19-1 ...jpg`: Storage from inside H3 and H4, the checker's own pictures, Quest setting, before and after.
   SEEN: before, both views are near black with one small lamp (H3) or a lit door edge (H4). After, H3 has lamp 3's cone on
   the south wall at the right, pale and large, with lamp 2 in the middle of it: two lamps one under the other; brightened,
   the cone clips to white and its edge is stepped. H4 has lamp 4's cone at the left of D7, and the floor before the door
   reads.
2. `rooms-c-19-2 ...jpg`: the Plant room from inside H7: out of the gap, the same with the Statue's stand-in at 3 m and at
   6 m (the checker's own pictures of `hidesee`), and turned half round; before and after (try D).
   SEEN: at 3 m after, the figure stands before the lamp and covers it and most of its cone; what shows of the cone are thin
   strips beside its hips and legs; as drawn its body is black on near black as before, and its pale head reads in both. At
   6 m after, the cone stands round the figure's body and it reads as a dark shape on light; before, it stood before the
   dark wall beside the lamp. Turned half round, after: the lamp's lit inside is a tall bright shape at the top middle, its
   pool on the wall under it, both boilers' faces lit pale, with rust marks of the metal's texture low on each.
3. `rooms-c-19-3 ...jpg`: both rooms from their measure points, Quest setting, flashlight off, before and after; and
   Storage in the tablet's feed of camera 8, before and after (added at 4:51 PM MT, when the check `feed` showed it).
   SEEN: Storage after: lamp 3 and its cone between the shelving at the far wall; the rest of the picture as before. The
   Plant room after: the night light a little to the right of where it hung, its cone on the wall; at the right edge behind
   the east boiler a thin white line (the gap lamp's shade) and a lit strip of the north wall. Camera 8 after: the end
   of the shelving under lamp 3 is a pale block, the brightest thing in the feed's picture; before, that end was dark.
4. `rooms-c-19-4 ...jpg`: the lamps that are new or moved, flashlight on and off, Quest setting, after only.
   SEEN: the first pair shows lamp 3 alone; lamp 2 is behind the first shelving from that eye (the caption says so). In the
   last pair the lamp in the gap is seen from the room 5.7 m away as a small bright shape with a lit slot of wall under it.
   Brightened, the flashlight's circle clips to white in all four pairs.

## 10. The six checks, once, on the tip 2e2d3f2 (no merge after them, as ruled)
ALL SIX RAN ON THE TIP 2e2d3f2 (on `build` 082c813), one run each, 4:12:59 PM MT to 4:50:04 PM MT, Dec 13. MEASURED.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 59 s, ended 4:13:58 PM MT; the five hashes 110a6fcc62e4f66d, 55bfd377f8c65a50, 691d58a0a4c259b6, b58ac4ac1c157b17, ef51b765732632c1: the same five as on f5e5537 (`rooms-c-18`).
- `npm run smoke`: last line "SMOKE PASS", exit 0, 122 s, ended 4:16:00 PM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1368 tracked files, none over 50 MB; no keys or handles in the repo; free disk  11.9 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 622 s, ended 4:26:23 PM MT; 46 rows, every row "under".
  Set against my run on f5e5537 for `rooms-c-18` (ended 1:21:48 PM MT; `build` moved from 2a2436e to 082c813 between the two, so not every change is mine): rows that are new: none; rows gone: none. Calls, calls in the shadow map, the frame's calls, programs, textures, megabytes of texture, geometries: the same in all 46 rows.
  Triangles of one eye, rows that moved, by how many more: +38 at hall-arch (desktop), hall-arch (quest); +76 at armour (desktop), armour (quest), plant (desktop), plant (quest), staff (desktop), staff (quest); +152 at dock (desktop), dock (quest), storage (desktop), storage (quest), workshop (desktop), workshop (quest); +190 at corridor (desktop), corridor (quest); +1968 at court-se (desktop), court-se (quest), line-north (desktop), line-north (quest), paintings (desktop), paintings (quest), rest (desktop), rest (quest); +3936 at court-nw (desktop), court-nw (quest), court-west (desktop), court-west (quest), line-court (desktop), line-court (quest), line-galleries (desktop), line-galleries (quest), lobby (desktop), lobby (quest), office (desktop), office (quest), start (desktop), start (quest). The whole game as the tool counts it: quest 256,677 -> 260,841; desktop 866,674 -> 870,838. As I read the sums (the sums are MEASURED; which mesh is drawn at which point is not proven): 38 is one fitting (the Plant room's new one), 76 is Storage's two, each counted in the picture and once more where the shadow map draws it, at my own points and at neighbours' that draw my rooms; the rows of 1,968 and 3,936 more cannot come from my files (114 triangles more in all) and are `build`'s between 2a2436e and 082c813.
  `plant`, Quest setting: calls 36 -> 36, of them shadow 7 -> 7, the frame of two eyes 65 -> 65 calls (budget 200) and 64,174 -> 64,288 triangles, triangles of one eye 41,046 -> 41,122, programs 37 -> 37, textures 49 -> 49, megabytes 219.8 -> 219.8: "under".
  `plant`, desktop: calls 52 -> 52, of them shadow 7 -> 7, triangles of one eye 41,062 -> 41,138, programs 41 -> 41, textures 66 -> 66, megabytes 411.3 -> 411.3: "under".
  `storage`, Quest setting: calls 41 -> 41, of them shadow 10 -> 10, the frame of two eyes 72 -> 72 calls (budget 200) and 74,674 -> 74,902 triangles, triangles of one eye 48,588 -> 48,740, programs 36 -> 36, textures 49 -> 49, megabytes 219.8 -> 219.8: "under".
  `storage`, desktop: calls 57 -> 57, of them shadow 10 -> 10, triangles of one eye 48,604 -> 48,756, programs 40 -> 40, textures 66 -> 66, megabytes 411.3 -> 411.3: "under".
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 550 s, ended 4:35:33 PM MT. In brackets the run on f5e5537. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, errors 0, the loading step 45,532 ms (46,548), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, errors 0, the loading step 29,932 ms (29,699), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 871 s, ended 4:50:04 PM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255, in brackets the run on f5e5537 where the picture is not the same: 1 Lobby 74.4 and 99.7 (74.4 and 99.7); 2 Great Hall 32.3 and 85.3 (32.3 and 85.3); 3 Armour hall 75 and 96.7 (75 and 96.7); 4 Sculpture court 48.7 and 95.2 (48.7 and 95.2); 5 Antiquities 47.4 and 91.9 (47.4 and 91.9); 6 Paintings 47.2 and 94.2 (47.2 and 94.2); 7 Service corridor 62.8 and 99.7 (63 and 99.7); 8 Storage 76.1 and 99.9 (68.8 and 99.8); 9 Loading dock 48.2 and 97.7 (48.2 and 97.7).
  The feed's pictures set pixel on pixel against my run on f5e5537 (320 by 178, luminance; MEASURED with a sum of my own):
  cameras 1, 2, 3, 5 and 6: no pixel differs by more than 0.7 of 255; camera 4: 15 pixels by more than 2, none by more than 16.
  CAMERA 8, STORAGE, IS BRIGHTER: mean 68.80 -> 76.11; 3,042 of 56,960 pixels differ by more than 16 of 255 and 2,755 by more than
  32; pixels over 200 of 255: 279 -> 1,365; over 250: 0 -> 12; the brightest pixel 243 -> 254. The camera hangs at (13.5, 9.5),
  3.3 m up, 1.3 m from the new lamp 3; the end of the shelving under that lamp is a pale block in its picture (picture 3, last
  pair), and lamp 4 with its cone stands at the far wall. The feed's ten check lines are all ok, as before.
  CAMERA 7, THE SERVICE CORRIDOR: mean 62.99 -> 62.82; 292 pixels differ by more than 16, all in columns 197 to 207, rows 87 to
  133, at the right wall where D5 opens: a pale strip there is narrower and shorter than it was (the box's mean 91.9 -> 74.7).
  As I read it, that is the Plant room's floor before D5, seen through the door's opening, which the night light lit while it
  hung over the door; not proven. The bright strip open under my name (columns 205 to 207, rows 86 to 91) reads 75.2 -> 74.9:
  there as before.
  CAMERA 9, THE LOADING DOCK: mean 48.17 -> 48.20; 18 pixels differ by more than 16, in columns 110 to 115, rows 89 to 93, where
  a small green mark stands in both pictures in another shape. What it is: UNKNOWN, I did not look into it.

## 11. Bytes and builds
- Storage (f10ca12): `pipeline/blender/rooms/storage.py` 16,416 -> 17,342 bytes; `data/rooms/storage.json` 2,230 -> 2,457;
  `public/rooms/storage.glb` 246,556 -> 253,092 (sha256 c1d507b5 -> 74b106f9); `storage_light.exr` 720,992 -> 957,182
  (4ac146c6 -> 3d202c0f); `storage_air.exr` 19,633 -> 23,519 (e161a11b -> eb4bc4b5). Built in 46.2 s (2:42 PM MT).
- The Plant room (529915a): `plant.py` 16,092 -> 16,831; `plant.json` 1,866 -> 1,851; `plant.glb` 218,680 -> 218,680 (the same
  size, not the same bytes: b4176912 -> 2e147c08); `plant_light.exr` 859,022 -> 864,736 (74943b62 -> 2b0b193a); `plant_air.exr`
  13,117 -> 13,270 (8678265d -> 65036845). Built in 40.8 s (3:40 PM MT). Built once: no second build of this state.
- The Plant room (2e2d3f2): `plant.py` 17,735; `plant.json` 1,965; `plant.glb` 221,948 (b3a87329); `plant_light.exr` 895,575
  (f8d5d1da); `plant_air.exr` 13,744 (72103fe1). Built in 42.0 s (3:52 PM MT).
- SECOND BUILDS OF THE TIP'S TWO ROOMS into another folder (the README's line with `--out`), 4:07 PM MT: Storage 46.2 s, the
  Plant room 42.6 s; `cmp` says all six built files are byte for byte the same as the committed ones. MEASURED.
- The comments over `LAMPS` in `plant.py` were written after the builds; the code lines of both committed states are the
  same as the files that were built (`diff` without comment lines, MEASURED), and no built file holds a hash of the `.py`.
- R220: `room.py` is the blob I built rooms-c-18 with; I took no new one, so the Staff room, the Workshop and the corridor
  were not built again.

## 12. Open under my name (carried)
- Camera 7's bright strip (the corridor's feed); the tank's bands in its texture; the head and shoulders of Storage's sheeted
  figures: quality rounds.
- H9 at 6 m at the bar; H6 and H5 at 6 m; H4 and (before this) H7 at 6 m for the Statue: rule (2), recorded.
- New with this mail: Storage's lamps 2 and 3 read as a doubled lamp from the wardrobe; lamp 3's stepped cone; Storage's 5 m
  place of mine under the bar on the Quest setting; the lit gap; the pale block in camera 8's picture.
- I stop here and wait for your word on section 8. Nothing else of mine is running.
