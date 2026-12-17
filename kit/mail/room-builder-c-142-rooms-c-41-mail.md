Room builder C, rooms-c-41, Dec 16, 5:57 PM MT. 464-1, Workshop hung night light (try 3). ROUGH, 4 of 10 at most.

STOP RULE (mail 260 c) TRIPPED BY ITS LETTER; BUNDLE HELD FOR YOUR WORD: the four lit PASS rows of J3 fall 1 to 3 pixels (dial, desktop: 115 -> 113 of 148, wanted 74) and stand under twice their bar, as before.

SENT: rooms-c-41.bundle, tip f2a6d0b = c32a64f (five Workshop files) merged with build a6659df (fetched 5:55:59 PM MT Dec 16: build stood at a6659df, which the tip holds); rooms-c-41-mail.md; four pictures.

MEASURED here (software drawing; nothing about a Quest 3 or gaming PC):
- D3-corridor-6m: 11 squares FAIL -> 106 PASS (desktop), 12 -> 112 (Quest). Leaves D3 desktop: "PLAY PASS: 10 pass, 0 fail".
- J3: "PLAY FAIL: 2 pass, 2 fail" before and after, both settings: lit PASS, dark FAIL, counted. Reset dark 0 -> 24 of 103 (wanted 52); dial dark 0.
- Parts J3: "PARTS PASS: 17 of 17 checks". H5-6m FAIL, counted.
- All six on 7d4b438 (build 9de1114): "DETERMINISM PASS", five hashes; "SMOKE PASS"; "GATE FAILED (1)", branch only; measure 46 rows under; start "PASS"; "FEED PASS". Build moved 3 commits (kit, deliver, one unused tool file): merged again; on f2a6d0b the quick three again, same lines.
- Camera 8 sees the new light through D7: 37 pixels, up 6 of 255 at most; its place-I row UNKNOWN.

FLAWS: the hood's open north side shows white from the north-west; the stray triangle stays (the panel's back does not cure it; left out).

RULING (section 11): 1 panel's back, 2 triangle, 3 hood lip, 4 camera 8, 5 the stop rule: take or send back.

Mails 659, 672: section 13. REQUEST: none. Meanwhile R397, no commit.

---

# rooms-c-41: the whole mail (everything below is detail; nothing in it is dropped from the text above, only moved)

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a
Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED = from a mail or a file.
READ = read by me in a file or in my own log, not measured again. WORKED OUT = reckoned by me from measured numbers.
UNKNOWN = not known to me. Times are Mountain Time, Dec 16, 2026. North is lower z, east is higher x.

The Workshop is ROUGH: 4 of 10 at most, and not finished.

## 1. What is sent

- `rooms-c-41.bundle`: 3,883,221 bytes, sha256 fe19f30d34a4673d3eeb5af2883fafada00aed9f0aede92b6c6df9fd2b6949cf; `git bundle verify` says it is okay; it holds `origin/build..team/rooms-c` (`build` at a6659df), tip f2a6d0b; the 8 commits it needs (52b4663, 6e89ccb, 507d42a, ce7438b, 20b4350, cffd4cd, 9de1114, a6659df) are all on `build` (MEASURED: `git merge-base --is-ancestor`).
- `rooms-c-41-mail.md` (this file) and four pictures (section 12).
- Commits of the bundle, oldest first (STATED, git):
  `d967013` (on 6e89ccb and 52b4663): Merge origin/build (52b4663) into team/rooms-c before rooms-c-38
  `84fee09` (on d967013): Storage: the valve of the fault J4 on the water pipe and its wheel, a loose part the fix moves
  `1862ba2` (on 84fee09 and 507d42a): Merge origin/build (507d42a) into team/rooms-c before rooms-c-38
  `932bbc5` (on 1862ba2): Paintings: the hung night light moves 3.3 m north for the row H19-6m
  `4167976` (on 932bbc5): Storage: a hung night light before the crate pile and a dust sheet on its west face (465-1, row H2-6m)
  `b1ac917` (on 4167976): Paintings: the latch of the window of J8 made out by itself (472-1)
  `cd596a2` (on b1ac917 and ce7438b): Merge origin/build (ce7438b) into team/rooms-c before rooms-c-42
  `c72e7bc` (on cd596a2 and cffd4cd): Merge origin/build (cffd4cd) into team/rooms-c before rooms-c-42
  `892afd7` (on c72e7bc and 20b4350): Merge origin/build (20b4350) into team/rooms-c before rooms-c-42
  `c32a64f` (on 892afd7): Workshop: a hung night light before the north wall over the tool bench (464-1, try 3)
  `7d4b438` (on c32a64f and 9de1114): Merge origin/build (9de1114) into team/rooms-c before rooms-c-41
  `f2a6d0b` (on 7d4b438 and a6659df): Merge origin/build (a6659df) into team/rooms-c before rooms-c-41
- THE PIECE IS ONE COMMIT, c32a64f (on 892afd7, the tip of rooms-c-42). It changes five files and no other
  (MEASURED, `git show --numstat`): `pipeline/blender/rooms/workshop.py` (102 lines in, 2 out), `data/rooms/workshop.json`
  (20 in, 9 out), `public/rooms/workshop.glb`, `public/rooms/workshop_light.exr`, `public/rooms/workshop_air.exr`.
- The tip f2a6d0b is the merge of `build` a6659df into 7d4b438, which is the merge of `build` 9de1114 into c32a64f
  (both merged, not rebased; fetched 5:55:59 PM MT Dec 16: build stood at a6659df, which the tip holds). TWO MERGES, because `build` moved by three commits (471f21b7, 69d75c31,
  a6659df2) while the rows of J3 were run again. Those three change `kit/` and `deliver/` and add one file,
  `tools/lib/hide-approach-check.mjs`, which no other file of the tree names (MEASURED: `git diff --stat 7d4b438
  f2a6d0b` and `git grep`): no file of the game, of a room, of `config/`, of `data/` or of a check differs between
  7d4b438 and f2a6d0b. Which check ran on which of the two: section 9. The merges bring
  nothing into my files: `git diff c32a64f f2a6d0b` is empty for `pipeline/blender/rooms`, `data/rooms`, `public/rooms`,
  `public/props`, `data/props.json`, `data/statues.json`, `data/light.json` (MEASURED).
- The older commits in the bundle are those of rooms-c-38 to rooms-c-42 that `build` does not hold yet, as they were
  sent. Among them is 4167976, the new Storage, which you hold (mail 623). This bundle does NOT undo it and does not
  hold the fallback: the fallback is rooms-c-44 (83f118c, its own branch, sent 3:28 PM MT), which is not merged into
  `team/rooms-c`. If you fold 41 without the new Storage, the piece to take is c32a64f alone: it touches no Storage file.
- Every commit has the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once (MEASURED for c32a64f, 7d4b438 and
  f2a6d0b by `git log -1 --format=%B | grep -c`). Author e-mail 200545962+BrandonChurch93@users.noreply.github.com; the
  author NAME git records is "Brandon Church" (this sandbox sets it over the `-c user.name`; the same in every commit
  of mine before; STATED).
- No file outside my brief is edited. `pipeline/blender/room.py` is build's blob 06fe7808 (R192; MEASURED at f2a6d0b).
  `data/rooms.json` is folded here and NOT committed. No paid credit was spent, nothing was pushed or published, I
  wrote to nobody but you. My sandbox is present.

## 2. What is changed, and what is not (464-1, try 3, your word in mail 499)

- ONE LAMP MORE, the one you approved: a night light of the room's kind at 38.6, 3.0 up, 2.15: it hangs 2.0 m before
  the north wall, before the east end of the tool bench. `LAMPS` of the recipe has it as the fourth; the record gives it
  `"fitting": false` (the builder makes no wall fitting for a light this far from a wall; its shade is the room's own
  piece, `hung_light_shade`, rough, in the record's list of pieces).
- The shade: a hooded box on a stem, the same function as Storage's sixth light (rooms-c-40). Flaps east and west
  0.235 m, south 0.485 m, north none. So the light falls north, on the wall over the bench, and is cut off toward the
  door D3 and to the sides: "the soft local backlight across the bench and not a lamp directly behind one test figure".
- NOT CHANGED: the three older night lights (place, kind), the corridor (its files have the bytes of 892afd7; its
  measure point is the same picture pixel for pixel, section 4), the fire door, the tool bench, the climate panel, the
  control box, the reset, the dial, the tell-tale's place, the grip, the motion (section 5.3). The loose shapes
  `climate_reset.glb` (2,948 bytes, fc276fbbc5c89b9f) and `climate_dial.glb` (3,916 bytes, 89f45ab7d28b194f) and
  `data/props.json` (817bcb60a42b6962) are those of 892afd7 (MEASURED after building the shapes again from the new
  recipe: the same bytes).
- NOT CHANGED: `look.bake.level` 3.0, the strength of the kind, the grade, any texture. Nothing was tuned to make the
  number.
- NO BACK BEHIND THE PANEL'S OPENING. You wrote: "Include the back of the panel only if it cures the stray triangle
  without a regression." It does not cure it (section 6): it dims it by about a fifth and leaves it. So the back is
  not in this bundle. The form with the back is kept, built twice, outside the tree, for your ruling.
- NO FURTHER LIGHT in the Workshop, by your word. None is proposed here.

## 3. The rows of the fire door D3, all of them, before and after (MEASURED; the checker's tool, `npm run play -- --only leaves --who D3`, both settings; flashlight off)

Squares by strength; "it A on B": the stand-in's squares read A, the same squares without it B. Before = the tree of
892afd7 (run 2:23 to 2:55 PM MT with the hides and the points); after = the same tree with the five files of c32a64f
in it, before the commit and the merge (run 3:25 to 3:57 PM MT). The merge brings nothing into the two rooms' files.

| row, setting | before (892afd7) | after (try 3) | after against before |
|---|---|---|---|
| D3-corridor-3m, desktop | 100 by 16.5 PASS (it 8.3 on 24.7) | 271 by 32.9 PASS (it 8.7 on 41.6) | +171 squares, +171 in 100 |
| D3-corridor-3m, quest | 108 by 19.0 PASS (it 8.4 on 27.5) | 279 by 36.2 PASS (it 8.8 on 45.0) | +171 squares, +158 in 100 |
| D3-corridor-6m, desktop | 11 by 29.1 FAIL (it 41.2 on 12.1) | 106 by 42.7 PASS (it 16.4 on 53.1) | +95 squares, +864 in 100 |
| D3-corridor-6m, quest | 12 by 31.1 PASS (it 43.8 on 12.7) | 112 by 45.8 PASS (it 16.6 on 55.8) | +100 squares, +833 in 100 |
| D3-corridor-lamplighter-3m, desktop | 304 by 37.6 PASS (it 53.9 on 16.3) | 285 by 40.8 PASS (it 55.8 on 27.5) | -19 squares, -6 in 100 |
| D3-corridor-lamplighter-3m, quest | 340 by 34.0 PASS (it 50.4 on 16.4) | 327 by 37.3 PASS (it 50.8 on 27.5) | -13 squares, -4 in 100 |
| D3-corridor-lamplighter-6m, desktop | 129 by 29.0 PASS (it 40.7 on 11.6) | 117 by 28.1 PASS (it 42.8 on 27.6) | -12 squares, -9 in 100 |
| D3-corridor-lamplighter-6m, quest | 133 by 28.9 PASS (it 40.3 on 11.4) | 127 by 29.0 PASS (it 41.6 on 28.5) | -6 squares, -5 in 100 |
| D3-corridor-listener-3m, desktop | 190 by 38.0 PASS (it 50.5 on 18.7) | 189 by 38.0 PASS (it 50.6 on 18.8) | -1 squares, -1 in 100 |
| D3-corridor-listener-3m, quest | 199 by 39.9 PASS (it 52.9 on 20.3) | 199 by 39.8 PASS (it 52.9 on 20.4) | same |
| D3-corridor-listener-6m, desktop | 60 by 31.3 PASS (it 41.7 on 10.3) | 52 by 30.6 PASS (it 43.9 on 15.4) | -8 squares, -13 in 100 |
| D3-corridor-listener-6m, quest | 72 by 30.6 PASS (it 40.9 on 10.3) | 61 by 30.4 PASS (it 43.2 on 16.0) | -11 squares, -15 in 100 |
| D3-room-3m, desktop | 421 by 22.7 PASS (it 11.6 on 34.3) | 421 by 22.7 PASS (it 11.6 on 34.3) | same |
| D3-room-3m, quest | 441 by 24.5 PASS (it 12.4 on 37.0) | 441 by 24.5 PASS (it 12.4 on 37.0) | same |
| D3-room-lamplighter-3m, desktop | 396 by 30.3 PASS (it 43.8 on 34.4) | 396 by 30.3 PASS (it 43.8 on 34.4) | same |
| D3-room-lamplighter-3m, quest | 423 by 29.8 PASS (it 42.6 on 37.2) | 423 by 29.8 PASS (it 42.6 on 37.2) | same |
| D3-room-listener-3m, desktop | 249 by 29.4 PASS (it 37.5 on 37.8) | 249 by 29.4 PASS (it 37.5 on 37.8) | same |
| D3-room-listener-3m, quest | 271 by 31.1 PASS (it 39.4 on 42.1) | 271 by 31.1 PASS (it 39.4 on 42.1) | same |
| last line, desktop | `PLAY FAIL: 9 pass, 1 fail` | `PLAY PASS: 10 pass, 0 fail` | - |
| last line, quest | `PLAY PASS: 10 pass, 0 fail` | `PLAY PASS: 10 pass, 0 fail` | - |

PASS rows that fall (none by more than a quarter, none under 24 squares = twice the bar of 12, unless named under STOP): D3-corridor-lamplighter-3m, desktop: 304 -> 285 (-6 in 100); D3-corridor-lamplighter-3m, quest: 340 -> 327 (-4 in 100); D3-corridor-lamplighter-6m, desktop: 129 -> 117 (-9 in 100); D3-corridor-lamplighter-6m, quest: 133 -> 127 (-5 in 100); D3-corridor-listener-3m, desktop: 190 -> 189 (-1 in 100); D3-corridor-listener-6m, desktop: 60 -> 52 (-13 in 100); D3-corridor-listener-6m, quest: 72 -> 61 (-15 in 100).
STOP RULE (mail 260) on these rows: not tripped: no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

- THE ROW ASKED FOR: D3-corridor-6m goes from 11 squares by 29.1 FAIL to 106 by 42.7 PASS on the desktop setting, and
  from 12 by 31.1 (PASS with none to spare) to 112 by 45.8 on the Quest setting. The same numbers as the try (rooms-c-41
  ask of this morning): MEASURED twice, on two builds.
- What makes it (picture 4, above): before, only the Statue's pale head gave squares; now its body from the hip to the
  shoulder stands dark (16.4 of 255) before the lit band of wall (53.1). It is not a lamp behind one figure: the band is
  2.9 m wide, and the row at 3 m gains by the same band (100 -> 271 squares).
- Rows that fall: the Lamplighter and the Listener seen from the corridor lose 1 to 15 in 100 of their squares (their
  pale parts now stand before a paler wall). All stay PASS, the least is the Listener at 6 m on the desktop, 60 -> 52 squares
  (bar 12). No fall of a quarter; none under twice the bar. Left as it is, said here.

## 4. The room is dark first: the hides of the Workshop and of the corridor, and the two measure points (mail 262)

Hides H5 (spray booth, Workshop) and H9 (corridor); `--only hides` and `--only hidesee`, both settings, before and after.

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H5, 6 m | 7 by 24.1, FAIL | 7 by 24.1, FAIL |
| desktop H5, 3 m | 162 by 25.3, PASS | 162 by 25.3, PASS |
| desktop H5-lamplighter, 6 m | 29 by 36.4, PASS | 29 by 36.4, PASS |
| desktop H5-lamplighter, 3 m | 144 by 40.2, PASS | 145 by 40, PASS |
| desktop H5-listener, 6 m | 23 by 34.8, PASS | 23 by 34.8, PASS |
| desktop H5-listener, 3 m | 204 by 27.5, PASS | 204 by 27.5, PASS |
| desktop H9, 6 m | 15 by 23.4, PASS | 15 by 23.4, PASS |
| desktop H9, 3 m | 88 by 17.1, PASS | 88 by 17.1, PASS |
| desktop H9-lamplighter, 3 m | 123 by 43, PASS | 123 by 43, PASS |
| desktop H9-listener, 3 m | 84 by 42, PASS | 84 by 42, PASS |
| desktop last line | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |
| quest H5, 6 m | 7 by 27.2, FAIL | 7 by 27.2, FAIL |
| quest H5, 3 m | 165 by 28.7, PASS | 165 by 28.8, PASS |
| quest H5-lamplighter, 6 m | 40 by 29.2, PASS | 40 by 29.2, PASS |
| quest H5-lamplighter, 3 m | 154 by 37.9, PASS | 156 by 37.5, PASS |
| quest H5-listener, 6 m | 34 by 29.8, PASS | 34 by 29.8, PASS |
| quest H5-listener, 3 m | 238 by 28, PASS | 239 by 27.9, PASS |
| quest H9, 6 m | 16 by 20.9, PASS | 16 by 20.9, PASS |
| quest H9, 3 m | 99 by 17, PASS | 99 by 17, PASS |
| quest H9-lamplighter, 3 m | 133 by 39.8, PASS | 133 by 39.8, PASS |
| quest H9-listener, 3 m | 99 by 39.1, PASS | 99 by 39.1, PASS |
| quest last line | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H5 | 12.82 / 0.01 PASS | 13.60 / 0.01 PASS |
| desktop H9 | 16.36 / 4.97 PASS | 16.36 / 4.97 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H5 | 14.70 / 0.01 PASS | 15.48 / 0.01 PASS |
| quest H9 | 16.08 / 7.14 PASS | 16.08 / 7.14 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: desktop H5-lamplighter, 3 m: before 144 by 40.2, after 145 by 40; quest H5, 3 m: before 165 by 28.7, after 165 by 28.8; quest H5-lamplighter, 3 m: before 154 by 37.9, after 156 by 37.5; quest H5-listener, 3 m: before 238 by 28, after 239 by 27.9; desktop hides H5 as left: before 12.82, after 13.60; quest hides H5 as left: before 14.70, after 15.48
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

### the measure point of the room, flashlight off, 1600 by 900 (luminance of 255; MEASURED in the two pictures)

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 15.655 -> 16.303 | 18.78 -> 21.03 | 7.59 -> 7.73 | 54.66 -> 55.38 | 0 -> 0 | 45962 (43326, 2636) | 93 -> 93 | 256537 -> 256657 |
| desktop | 13.336 -> 13.752 | 21.99 -> 23.73 | 4.30 -> 4.44 | 47.23 -> 47.81 | 0 -> 0 | 38299 (37922, 377) | 109 -> 109 | 319553 -> 319673 |

### the twelve points, before -> after (counts of one frame; MEASURED by `npm run measure -- --point ...`, 4 rows each)

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| corridor, quest | under -> under | 87 | 22 | 152 | 115006 -> 115126 | 176466 -> 176646 | 43 | 56 | 125 | trianglesWhole 311583 -> 311703; shadowTriangles 53546 -> 53606 |
| workshop, quest | under -> under | 48 | 13 | 83 | 72840 -> 72960 | 111490 -> 111670 | 39 | 53 | 121 | trianglesWhole 311583 -> 311703; shadowTriangles 34190 -> 34250 |
| corridor, desktop | under -> under | 103 | 22 | - | 115022 -> 115142 | - | 47 | 73 | 126 | trianglesWhole 996580 -> 996700; shadowTriangles 53546 -> 53606 |
| workshop, desktop | under -> under | 64 | 13 | - | 72856 -> 72976 | - | 43 | 70 | 122 | trianglesWhole 996580 -> 996700; shadowTriangles 34190 -> 34250 |

- H5-6m is FAIL before and after with the same 7 squares, on both settings: it was FAIL before this piece, the new
  light neither cures nor worsens it. It stays COUNTED. Nothing was done for it (no lamp without your word).
- The view from inside H5 gains 0.78 in 100 of pixels over 16 (12.82 -> 13.60 desktop, 14.70 -> 15.48 Quest): the hide
  is a little less dark than it was. PASS before and after.
- The measure point of the Workshop (eye 30.4, 1.62, 1.4, aim 36, 1.4, 9.7; picture 1): mean 13.34 -> 13.75 of 255 on the desktop setting, 15.65 -> 16.30 on the Quest setting; share over 16: 21.99 -> 23.73 and 18.78 -> 21.03 in 100; 38,299 and 45,962 of 1,440,000 pixels differ by more than 2. No pixel is
  darker by 10 or more. What is new in the view: a lit patch of floor east of the work table (it read 7.8, reads
  29.4 in the mean, greatest 92.7 on the desktop setting), and at the very left edge of the view the lit inside of
  the hood, seen through its open north side: about 650 pixels over 100 of 1,440,000, greatest 234.7 (desktop).
  THIS IS A FLAW I SEE AND DO NOT HIDE: from the north-west of the room the open side of the hood shows as a small
  hard white shape. From the door D3 the south flap covers nearly all of it (picture 3: 17 pixels over 100 on the
  desktop setting from the door, 9 on the Quest setting, at the hood's lower edge). Through the shut door from the
  corridor the same edge shows as a broken arc of a few white pixels beside the Statue's shoulder (picture 4, upper
  half: 7 pixels more over 150 on the desktop setting, none on the Quest setting, of 960 by 540).
- The measure point of the corridor (eye 0.8, 1.62, 11.5, aim 60, 1.5, 11.5): THE SAME PICTURE, not one pixel of
  1,440,000 differs by more than 2, on both settings (MEASURED). The corridor's own files are untouched.
- Dark first, my reading (yours is the ruling): one pool more of the room's kind, with a reason in the room (a hooded
  night light over the bench where the tools lie); no even fill: the ceiling, the wall above 2 m, the west half of the
  room and the corridor read as before. Against: the band on the north wall reads 50 to 90 from 4.8 m, and through the
  door from the corridor it is the one bright thing inside the Workshop (picture 4). You ruled on that in mail 499 with
  the try's pictures; nothing is different now.

## 5. J3 in this light (mail 499: "Confirm J3 in this light, including from the job stand, the door and the wider room, camera and standard checks")

### 5.1 The rows of J3 of the checker's tool, before and after (MEASURED on the merged tree 7d4b438; `npm run play -- --only buttons --who J3 --shots`, the desktop run building the game, the Quest run with `--tier quest --nobuild` on that build)

The tool of `build` has the rows J3-reset and J3-dial since 3b22775 or before (on my old tip 892afd7 the tool had none:
`PLAY PASS: 0 pass, 0 fail` there was NOT a pass, it was no row at all; MEASURED 3:56 PM MT, said so that nobody reads
it as one). "Before" here = the merged tree with the five Workshop files of 892afd7 put in and folded, the tool run,
the files put back (the tree is clean again: section 9). `npm run play` serves the BUILT game (`dist/`), so the game
was built from each of the two trees for its desktop run (the tool's own `npm run build`) and the Quest run used that
build; the built game's `workshop.glb` was 6dbf544c5ac81090 for "before" and 53c4f9b7452c2032 for "after" (MEASURED,
read from the built game right after each run; "after" ended 5:29 PM (desktop) and 5:34 PM (Quest), "before" 5:44 PM and 5:49 PM MT).
A FIRST RUN OF THESE ROWS WAS VOID AND IS NOT IN THIS MAIL (my low note of 4:46 PM MT): I had run both with `--nobuild`
on a built game of 3:36 PM MT (892afd7's `src` with the new Workshop), so "before" was the after game and "after" was
not the merged `src`. It showed by both columns being the same to the last figure. The rows below are the second run. Each row: the player 1 m before the part (reset: stand
40.13, 1.32; dial: 40.27, 1.32), the eyes on it, the fault on; "N of M by S": N of the part's own M pixels differ by
more than 12 of 255 from the same picture without the part, those by S in the mean (wanted: half of M, by 16 or more);
both halves of the blink of the fault's mark, the worse decides. The second pair of columns is the same count from
the job's stand (40.2, 0.95), which the tool gives beside the row and does not judge.

| row, setting | before: 1 m, dim half / bright half; result | after: 1 m, dim half / bright half; result | before: from the job stand, dim / bright | after: from the job stand, dim / bright |
|---|---|---|---|---|
| J3-reset-dark-1m, desktop | 0 of 104 by 0 (it 6.2 on 9) / 0 of 103 by 0 (it 6.7 on 9.5); FAIL | 24 of 103 by 17.9 (it 17.6 on 27.6) / 25 of 103 by 17.3 (it 17.9 on 27.8); FAIL | 0 of 301 by 0 / 0 of 299 by 0 | 96 of 298 by 18 / 96 of 299 by 17.9 |
| J3-reset-dark-1m, quest | 0 of 117 by 0 (it 5.3 on 8) / 0 of 117 by 0 (it 5.3 on 8); FAIL | 28 of 118 by 17.6 (it 17.5 on 28) / 28 of 118 by 17.6 (it 17.5 on 28); FAIL | 0 of 310 by 0 / 0 of 310 by 0 | 102 of 310 by 18.7 / 102 of 310 by 18.7 |
| J3-reset-lit-1m, desktop | 99 of 104 by 42.9 (it 37.6 on 78.9) / 97 of 103 by 44 (it 36.6 on 78.6); PASS | 97 of 103 by 43.9 (it 48.8 on 90.7) / 98 of 103 by 43.9 (it 48.5 on 90.7); PASS | 245 of 301 by 25 / 250 of 299 by 24.8 | 254 of 298 by 29.7 / 253 of 299 by 29.5 |
| J3-reset-lit-1m, quest | 106 of 117 by 44.3 (it 36.6 on 77.4) / 106 of 117 by 44.3 (it 36.6 on 77.4); PASS | 104 of 118 by 46 (it 48.4 on 89.6) / 104 of 118 by 46 (it 48.4 on 89.6); PASS | 255 of 310 by 25.7 / 255 of 310 by 25.7 | 260 of 310 by 30.8 / 260 of 310 by 30.8 |
| J3-dial-dark-1m, desktop | 0 of 146 by 0 (it 7.1 on 9.5) / 0 of 148 by 0 (it 7.5 on 9.9); FAIL | 0 of 146 by 0 (it 14.4 on 18.3) / 0 of 148 by 0 (it 13.7 on 17.6); FAIL | 0 of 478 by 0 / 0 of 478 by 0 | 0 of 478 by 0 / 1 of 476 by 12.1 |
| J3-dial-dark-1m, quest | 0 of 165 by 0 (it 5.2 on 7.2) / 0 of 165 by 0 (it 5.2 on 7.2); FAIL | 0 of 167 by 0 (it 13.6 on 17.8) / 0 of 167 by 0 (it 13.6 on 17.8); FAIL | 0 of 498 by 0 / 0 of 498 by 0 | 0 of 497 by 0 / 0 of 497 by 0 |
| J3-dial-lit-1m, desktop | 116 of 146 by 40.3 (it 39.4 on 72.7) / 115 of 148 by 40.6 (it 40.3 on 73.1); PASS | 113 of 146 by 39.3 (it 48.3 on 80.3) / 113 of 148 by 39.4 (it 49.2 on 80.8); PASS | 327 of 478 by 22 / 331 of 478 by 21.9 | 333 of 478 by 22.1 / 327 of 476 by 22.3 |
| J3-dial-lit-1m, quest | 131 of 165 by 40 (it 39.9 on 72.7) / 131 of 165 by 40 (it 39.9 on 72.7); PASS | 130 of 167 by 39.2 (it 49 on 80.5) / 130 of 167 by 39.2 (it 49 on 80.5); PASS | 341 of 498 by 22.3 / 341 of 498 by 22.3 | 347 of 497 by 22.6 / 347 of 497 by 22.6 |
| last line, desktop | `PLAY FAIL: 2 pass, 2 fail` (tree 7d4b438) | `PLAY FAIL: 2 pass, 2 fail` (tree 7d4b438) | - | - |
| last line, quest | `PLAY FAIL: 2 pass, 2 fail` (tree 7d4b438) | `PLAY FAIL: 2 pass, 2 fail` (tree 7d4b438) | - | - |

What the rows say (MEASURED; the bar of each row: half of the part's own pixels, by 16 or more in the mean):

- NO ROW CHANGES ITS RESULT. Flashlight on: PASS before and after. Flashlight off: FAIL before and after, both counted;
  the last line is `PLAY FAIL: 2 pass, 2 fail` on both settings, before and after. No failure is cured by this light and
  none is claimed.
- My "before" column gives the checker's baseline of cc2004d to the figure (STATED in your mail 601 and its rows: desktop
  dark 0 of 103 and 0 of 148, lit 97 of 103 by 44 and 115 of 148 by 40.6; Quest dark 0 of 117 and 0 of 165, lit 106 of
  117 by 44.3 and 131 of 165 by 40). So the two columns are of two games, as they must be.
- The reset, flashlight off: 0 -> 24 and 25 of 103 by 17.9 and 17.3 (desktop), 0 -> 28 of 118 by 17.6 (Quest). Wanted:
  52 and 59. FAIL still, nearer the bar: it reads 17.6 on a ground of 27.6 where it read 6.2 on 9. From the job's stand
  0 -> 96 of 298 (desktop), 0 -> 102 of 310 (Quest); the tool does not judge that count.
- The dial, flashlight off: 0 -> 0 on both settings at 1 m; from the stand 0 -> 0 and 1 of 476. It reads 14.4 on 18.3
  (before 7.1 on 9.5): both rise, the difference stays under 12. The new light does NOT make the dial out. FAIL, as it was.
- Flashlight on, the four PASS rows, by half of the blink:
  reset, desktop: 99 of 104 -> 97 of 103 (dim half), 97 of 103 -> 98 of 103 (bright half); by 42.9 and 44 -> 43.9;
  reset, Quest: 106 of 117 -> 104 of 118; by 44.3 -> 46;
  dial, desktop: 116 of 146 -> 113 of 146, 115 of 148 -> 113 of 148; by 40.3 and 40.6 -> 39.3 and 39.4;
  dial, Quest: 131 of 165 -> 130 of 167; by 40 -> 39.2.
  So the counts FALL by 1 to 3 pixels (0.8 to 2.6 in 100 of the before number) in seven of the eight halves and rise by 1
  in one; the mean difference rises on the reset and falls by about 1 on the dial. Why (WORKED OUT from the rows' own
  figures): with the beam on, the part and the ground behind it both rise by the new light (dial: it 39.4 -> 48.3, behind
  72.7 -> 80.3), and the difference between them shrinks a little (33.3 -> 32.0).
- THE STOP RULE OF MAIL 260, BY ITS LETTER: (a) no row goes from PASS to FAIL; (b) no FAIL row gets worse (the reset
  rises, the dial stays 0 of its pixels); (c) no PASS row falls by more than a quarter, BUT each of the four lit rows
  "stands under twice its bar after a fall": the bar is half of the part's pixels, so twice the bar is the whole part,
  and the rows stood under it before as well (97 of 103, 115 of 148, 106 of 117, 131 of 165). The least room over the
  bar after the fall: dial, desktop: 113 against 74 wanted (before 115); by 39.4 against 16.
  I read the letter as tripped and say so at the top of this mail; I do not rule that it is not. The bundle is cut so
  that you lose no round trip, and is HELD for your word; nothing is changed to win the pixels back.
- From the job's stand, flashlight on (not judged by the tool): reset 245 of 301 and 250 of 299 -> 254 of 298 and 253 of
  299 (desktop), 255 -> 260 of 310 (Quest); dial 327 and 331 of 478 -> 333 of 478 and 327 of 476, 341 of 498 -> 347 of
  497: up everywhere but in one half (dial, desktop, bright half: 331 of 478 -> 327 of 476).

### 5.2 What I see of J3 (pictures 2 and 3; stills of 1,600 by 900, no fault on, looked at three ways)

- From straight before the panel, 1.6 m off (0.8 m behind the job's stand), flashlight OFF (picture 2): before, the
  whole view read 10.01 of 255 in the mean, greatest 20.3 (desktop; Quest 12.23, greatest 18.4): the panel was a
  slightly darker oblong and the control box could hardly be told. After: mean 30.52, greatest 80.2 (Quest 38.28,
  greatest 97.4); no pixel over 100. The wall west of the panel is lit (62, 69, 87 in red, green, blue; before 5, 11,
  24). The panel stands as a dark slab before it, and on it the control box (its front reads 17, 23, 39; before 3, 8,
  19), the plate of the display over it (a real piece, 0.36 m wide, 1.58 to 1.72 m up) and the box's shadow under it
  can be told. The reset and the dial show as two small dark arcs on the box's front: the shadow under each. I can
  tell WHERE they are; I cannot tell which is which or what they are. That is what the rows of 5.1 say too.
- From the job's stand, 0.8 m off, the fault on, flashlight OFF (picture 2, rows 2 and 4: the check's own pictures of
  the row J3-reset): before, mean 10.18 of 255 (Quest 12.03): the red mark, a white point at the reset, and nothing
  else of the box to be told. After, mean 29.26 (Quest 35.70): the box, the plate and the two controls as small dark
  arcs under the mark; no pixel of the view falls by more than 10. Pixels over 100: 2,990 -> 3,063 (desktop), 2,972 ->
  3,027 (Quest): the red mark in both, greatest 210.3 in both.
- East of the panel the wall is in the panel's own shadow and stays dark (9, 14, 27; before 6, 12, 26); brightened
  four times it reads a little warmer than the rest: light thrown back from the bench's top, to my reading (WORKED
  OUT from the colour; not measured otherwise).
- At the lower left the end of the tool bench throws a soft shadow on the wall. No banding, no black hole, no
  light leak that I can see at full size or brightened four times.
- With the flashlight ON (not in a picture; MEASURED in the same stills): mean 50.14 -> 67.95 (desktop), 54.04 -> 76.86
  (Quest setting); the beam's own circle is as before, the lit wall west of the panel is added to it.
- From inside the door D3, 9 m off, flashlight OFF (picture 3, upper half): before, greatest 35.8 and nothing of J3 to
  be told. After: the lit band shows between the sheeted altarpiece and the panel: about 10,000 pixels of
  1,440,000 rise by more than 25, they read 64 in the mean and the wall nowhere over 89 (desktop; Quest 67.5 and
  95); the panel is a small dark oblong at the band's east end, the shade a dark box on its stem over it. Mean
  9.96 -> 10.49 (desktop), 11.86 -> 12.44 (Quest). The greatest pixel is 241.0 on the desktop setting (17 pixels over
  100, at the hood's lower edge: the light's own bright point) and 122.9 on the Quest setting (9 pixels over 100).
- From the west of the room, 10 m off, lens 70, flashlight OFF (picture 3, lower half): the band is a pale patch left
  of the panel; mean 10.17 -> 10.83 (desktop), 12.29 -> 13.01 (Quest). Pixels over 100: 21 -> 118 (desktop), 15 -> 92
  (Quest): the open side of the hood, a small white point, as in section 4.
- So J3's PLACE is now told from the door and from across the room by the lit wall beside it, flashlight off. The
  controls themselves are told only from near, and not by the row's bar.

### 5.3 The job itself: parts and the throw from the job's stand (MEASURED)

- `npm run parts -- --fault J3`: `PARTS PASS: 17 of 17 checks, seed 10, fault J3, the page's own record` on the merged tree 7d4b438, on the desktop (117 s, ended 4:27 PM MT) and on the Quest setting (76 s, ended 4:28 PM MT); and the same line on both settings before (the tree of 892afd7) and after (the five files in it), before the merge. It serves `src/`, not the built game.
- The hand's places are unmoved (mail 472-1): the reset is taken at 40.13, 1.22, 0.35, the dial at 40.27, 1.22, 0.35,
  the same before and after and on both settings (READ in the records of the two runs; the five lists of places, values and progress that the check writes are the same to the last figure in the six records: before, after and merged, each on both settings; MEASURED by setting them side by side). The tell-tale lies
  at 40.2, 1.37, 0.33 as before (the tool's own line, 5.1).
- The throw (my own script, the key held from the job's stand, 8 pictures a setting: fault on, 6 of 20 steps, 16 of
  20 steps, fixed; flashlight on and off): `THROW DONE: 8 rows, errors 0, seed 10` on both settings, before and
  after. The eight records are the same before and after and on both settings, to four places (MEASURED): the work stands at 1.5 and 1.75 s of 5 at the first stop (the reset pressed in, the dial at rest in the fault's place), at 4 and 4.25 s at the second (the reset out again, the dial on its way back), and at 5 of 5 fixed with the dial at 0. So the motion and the timing are untouched. In the pictures, flashlight off (looked at; not sent, for the four-picture limit): the mark is red in both halves of its blink and green when fixed, the game's line with the seconds left stands under it, before and after alike; after, the wall west of the panel is lit and the panel and its box can be told. Nothing of the job is hidden by the new light.

### 5.4 The camera (MEASURED by `npm run feed`, section 9)

- NO CAMERA STANDS IN THE WORKSHOP (READ: the nine cameras of `npm run feed` are 1 Lobby, 2 Great Hall, 3 Armour hall, 4 Sculpture court, 5 Antiquities, 6 Paintings, 7 Service corridor, 8 Storage, 9 Loading dock). So "camera" for J3 can only mean: does the new light show in, or change, a camera's picture. Measured so:
- `npm run feed` on the merged tree (section 9), set against the same check on b1ac917 (rooms-c-42, 12:32 PM MT today; build has moved 9de1114 since, so a difference need not be mine): the picture's hash is THE SAME for cameras 1, 2, 3, 4, 5, 6, 7; it differs for camera 8 Storage (mean 62.7 -> 62.7, share over 16 99.9 -> 99.9 in 100); camera 9 Loading dock (mean 72.9 -> 72.8, share over 16 99.4 -> 99.4 in 100).
- Camera 7, Service corridor, the two pictures set side by side (320 by 178; before = the one saved from the run on b1ac917): mean 45.43 -> 45.43, greatest 253.2 -> 253.2, 0 pixels differ by more than 2, 0 by more than 10 (0 brighter, 0 darker); hash 3a4c558d13949e4f -> 3a4c558d13949e4f; the check's own mean 45.4 -> 45.4 and share over 16 95.5 -> 95.5 in 100.
- Camera 8, Storage, the two pictures set side by side (320 by 178; before = the one saved from the run on b1ac917): mean 62.71 -> 62.72, greatest 254.4 -> 254.4, 1 pixels differ by more than 2, 0 by more than 10 (0 brighter, 0 darker); hash 13c86339c43de1c6 -> 1261ae95efd2c084; the check's own mean 62.7 -> 62.7 and share over 16 99.9 -> 99.9 in 100.
- The Statue in camera 4 (the check's own row): 25 squares by 50.0 -> 25 by 50.0 (least 23 -> 23, most 26 -> 26). Last line `FEED PASS`.
- CAMERA 8 DOES SEE THE NEW LIGHT, FAINTLY, THROUGH D7 (MEASURED, then WORKED OUT): of its 56,960 pixels 38 differ at all between the two runs, none darker; 37 of them lie in columns 232 to 243, rows 55 to 58, one at column 277; the greatest change is 6 of 255 in one channel (red), 2.3 in luminance (the one pixel over 2); the box's mean rises 35.23 -> 35.38. By the map and the camera's lens (camera 8 at 13.5, 9.5, looking north-east, 100 degrees wide; READ in `data/map.json` and `src/game/tablet.js`) the opening of D7 (x 30, z 4.3 to 5.7) lies at columns 231 to 245 of 320, and the lines through it end on the Workshop's east wall between z 0.5 and 2.9: the corner the new light stands before. So the 37 pixels are the Workshop seen through D7, a little warmer: MINE. The pixel at column 277: UNKNOWN.
- What that does to the checker's row of place I in camera 8 (R409, which stood at its bar with nothing to spare): UNKNOWN, I did not run it and it is not my tool. By size it is small (the picture's mean moves by 0.01 of 62.7), but it is a change in that camera's picture and I flag it, since Storage is held on exactly that row. Storage's own files are untouched by this bundle.
- Camera 9, Loading dock (hash 362319df17ade1b9 -> 2dc8393009e55ac6, mean 72.9 -> 72.8): NOT measured pixel by pixel (I kept no picture of the run before). `build` changed the dock's own files between the two runs (`data/rooms/dock.json`, `public/rooms/dock.glb` and both EXRs differ between b1ac917 and the tip; not my room; by build's commits ec5beef2 and 256aed3e, a night light over the dock's packing bench), and by the map camera 9 looks north-west from 11.5, 9.5, away from the Workshop. Whether any of it is mine: UNKNOWN; by the geometry I do not expect it.
- Camera 7, Service corridor, looks west along the corridor past D3: the same picture to the pixel. The door D3 and the Workshop behind it do not change one pixel of it.

## 6. The stray triangle east of the control box: what it is, and why the back is not in (MEASURED)

- WHAT IT IS. With the flashlight on, seen from the east close to the wall, a small bright triangle shows between the
  east flank of the control box and the edge of the panel's opening (picture 4, lower half). It is NOT a hole and not
  a missing face: it is the room's wall at the back of the panel's opening, lit by the flashlight past the box's flank.
  Its colour is the wall's (241, 216, 172), not the panel's metal.
- IT WAS THERE BEFORE THIS PIECE: the same greatest value before and after (231.0 desktop, 234.7 Quest setting). The
  new light does not make it and does not change it; it is seen with the flashlight only.
- THE BACK DOES NOT CURE IT. With a back of the panel's metal behind the opening (the form not taken), the pixels of
  the triangle go from 218.2 in the mean (greatest 231.0) to 170.7 (greatest 184.4) on the desktop setting, 182
  pixels; on the Quest setting from 212.0 (234.7) to 173.3 (195.4), 216 pixels, of which 82 still read over 190. The
  box's flank beside it reads 136.5 in the mean. So the triangle stays the brightest thing there, a fifth dimmer and
  of another colour (185, 170, 138). By your condition ("only if it cures") it is left out.
- A REGRESSION I FOUND WITH THE BACK, from straight before, flashlight on: 8,909 pixels of 1,440,000 change; the pale
  slit of wall east of the box becomes metal. Not worse to my eye, but it is a change of the panel's look for no cure.
- WHERE I LOOKED FROM (written down now, because the eye of the side look of rooms-c-37 was never written down, and my
  first side look today, eye 41.3, 1.62, 1.5, stood behind a thing of the room and saw nothing): side look eye
  40.45, 1.38, 0.82, aim 40.2, 1.22, 0.25, lens 50; close look eye 40.385, 1.3, 0.9, aim 40.385, 1.02, 0.22, lens 16.
- The form with the back, for your ruling, kept outside the tree and built twice with the same bytes both times:
  recipe blob e7fc57d9; `workshop.glb` 174,484 bytes 74983bba1b8a3d53; `workshop_light.exr` 852,871 bytes
  6e09ac6cc11fa8c5; `workshop_air.exr` 16,108 bytes e8b919fe3fb6a1dd. Its D3 rows were NOT measured (UNKNOWN).
- What would cure it, to my reading (NOT done, not asked): the box's flank carried back to the wall, or the opening's
  edge closed to the box. That is a change of the panel's shape, and I leave it for your word.

## 7. Built files, bytes, second build, build time (MEASURED)

| file | 892afd7 | c32a64f = f2a6d0b | sha256 (first 16) now |
|---|---|---|---|
| `public/rooms/workshop.glb` | 168,636 | 173,796 | 53c4f9b7452c2032 |
| `public/rooms/workshop_light.exr` | 865,785 | 851,458 | 260016a01eebc8e2 |
| `public/rooms/workshop_air.exr` | 16,160 | 16,109 | 198143fe76c10ebb |
| `data/rooms/workshop.json` | 2,623 | 2,769 | 6166a7ac52dd1a55 |
| `pipeline/blender/rooms/workshop.py` | 33,625 | 41,202 | git blob af216a56 |

- Built twice from the committed recipe before the commit (3:08 to 3:10 PM MT): 48.0 s and 47.1 s; THE SAME BYTES both
  times for the three built files (R220), and the same record both times. The five files in c32a64f, in f2a6d0b and in the tree now have the bytes and hashes of the table (MEASURED now, `git show` and the files).
- `room.py` blob 06fe7808, build's (R192). Stand-in rows: none in this piece (the recipe adds no loose shape; the two
  shapes of J3 keep `stand_ins` as they were; READ).

## 8. Draw calls and the measure rows (MEASURED, `npm run measure`, section 9)

MEASURED by `npm run measure` on the merged tree 7d4b438 (the record's own word for the commit: 7d4b4381), 46 rows; ALL "under".
- `workshop`, Quest setting: 48 draw calls, of them 13 in the shadow map, the frame of two eyes 83 calls of 200 and 111,670 triangles, 72,960 triangles of one eye, 39 programs, 53 textures. Desktop: 64 draw calls, 13 in the shadow map, 72,976 triangles, 43 programs, 70 textures.
- `corridor`, Quest setting: 87 draw calls, 22 in the shadow map, the frame of two eyes 152 of 200; desktop 103 draw calls, 22 in the shadow map.
- The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- WHAT THE PIECE COSTS, measured before the merge on the tree of 892afd7 with and without the five files (`npm run measure -- --point corridor,workshop`, 2:55 and 3:57 PM MT): NO DRAW CALL MORE, no shadow call, no program, no texture, no geometry more in the four rows; 120 triangles more (the shade): `workshop` 72,840 -> 72,960 of one eye on the Quest setting, the whole building 311,583 -> 311,703 (Quest setting) and 996,580 -> 996,700 (desktop).
- `corridor`, quest, the merged tree against the after tree before the merge: the same in calls, shadow calls, triangles, programs, textures, geometries, the frame and the whole building.
- `workshop`, quest, the merged tree against the after tree before the merge: the same in calls, shadow calls, triangles, programs, textures, geometries, the frame and the whole building.
- `corridor`, desktop, the merged tree against the after tree before the merge: the same in calls, shadow calls, triangles, programs, textures, geometries, the frame and the whole building.
- `workshop`, desktop, the merged tree against the after tree before the merge: the same in calls, shadow calls, triangles, programs, textures, geometries, the frame and the whole building.
- Against the whole check on b1ac917 (rooms-c-42; build has moved to 9de1114 since and the new Workshop is in): trianglesWhole differs in 46 of 46 rows (start quest 311459 -> 311703, court-arch quest 311459 -> 311703, court-nw quest 311459 -> 311703, court-se quest 311459 -> 311703, ...); triangles differs in 10 of 46 rows (corridor quest 114882 -> 115126, dock quest 51442 -> 51566, staff quest 71086 -> 71206, storage quest 79588 -> 79832, ...); frameTriangles differs in 5 of 46 rows (corridor quest 176280 -> 176646, dock quest 79372 -> 79558, staff quest 108734 -> 108914, storage quest 121822 -> 122188, ...). Every other count is the same in every row.
- The piece adds no loose shape; programs, textures and geometries are the same in the four rows with and without it (MEASURED, above).

## 9. The checks

ALL SIX RAN ONCE, ON 7d4b438 (the first merge: build 9de1114 into c32a64f), the tree clean but for the folded `data/rooms.json` (not committed), one after another and nothing beside them. MEASURED here. THE QUICK THREE RAN A SECOND TIME ON THE TIP f2a6d0b (the second merge: build a6659df into 7d4b438); the long three (measure, start, feed) did NOT run on f2a6d0b: UNKNOWN there by measure. What stands between the two trees (MEASURED, `git diff --stat 7d4b438 f2a6d0b`): `kit/`, `deliver/` and the one new file `tools/lib/hide-approach-check.mjs`, which nothing in the tree names. The six lines first, as run on 7d4b438:
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 4:08:09 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 123 s, ended 4:10:12 PM MT; its 6 lines of record: no `"ok":false` in any. It ended by itself (mail 415: not ended from outside).
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 4:10:14 PM MT; its one FAIL line: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
- `npm run measure`: last line "wrote out/measure.json", exit 0, 659 s, ended 4:54:33 PM MT; 46 rows, ALL "under"; the highest frame of two eyes on the Quest setting 192 calls of 200 at `court-west` (section 8).
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 624 s, ended 5:04:57 PM MT.
- `npm run feed`: last line "FEED PASS", exit 0, 887 s, ended 5:19:44 PM MT (section 5.4).
- AGAIN ON THE TIP f2a6d0b: `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, ended 5:53:36 PM MT, the same five hashes. `npm run smoke`: last line "SMOKE PASS", exit 0, 121 s, ended 5:55:37 PM MT, no `"ok":false`, ended by itself. `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 5:55:39 PM MT, its one FAIL line "FAIL  branch  on team/rooms-c".
- Beside the six, on 7d4b438 with my fold: `npm run ownthings`: last line "OWN THINGS PASS". `npm run parts -- --fault J3`: section 5.3. The rows of J3 (`--only buttons --who J3`): section 5.1, last line `PLAY FAIL: 2 pass, 2 fail` on both settings, before and after: the two dark rows, counted.
- NOT RUN ON THE MERGED TREE (UNKNOWN there): the rows of the fire door D3 and of the hides H5 and H9 (`leaves`, `hides`, `hidesee`). They ran before and after on the tree of 892afd7 without and with the five files (sections 3, 4), each desktop run on a game built from that tree. The merge brings nothing into the two rooms' files; what build's commits since then (25 up to 9de1114, three more to a6659df) do to those rows I did not measure.
- The tree after all runs: `git status` shows ` M data/rooms.json` and no other tracked change; `workshop.py` blob af216a56, `workshop.glb` 53c4f9b7452c2032 (MEASURED after the files of "before" were put back).

## 10. What is not cured, counted as it is

- D3: no row of the door fails now. H5-6m: FAIL, 7 squares, both settings, as before (section 4).
- The four lit rows of J3 stand 1 to 3 pixels lower than before, still PASS (5.1; the stop rule's letter).
- J3-reset-dark-1m and J3-dial-dark-1m: FAIL on both settings (5.1). The reset is nearer the bar than it was; the
  dial is not. They stay counted; R401 (your mail 591) is the trial for them and comes after R397, on this state.
- The open north side of the hood shows as a small hard white shape from the north-west of the room (section 4).
- The stray triangle east of the control box, flashlight on, from the east close to the wall (section 6).
- The band on the north wall is the brightest surface of the room (50 to 90 of 255 from 4.8 m), by your ruling.
- The Workshop is rough: 4 of 10 at most.

## 11. Decisions, open items, what needs a ruling

Decisions I took (within your word):
- Try 3 as it was tried, to the number: place, flaps, kind. Nothing tuned after the try.
- No back behind the opening (it does not cure).
- The older lamps untouched; no light for H5-6m or for the dark rows of J3.

For your ruling:
1. The back of the panel: leave it out (as sent), or take the kept form although it only dims the triangle.
2. The stray triangle: leave it, or a change of the panel's shape (a later piece, your word).
3. The open north side of the hood, seen from the north-west: leave it (it is how the light reaches the wall), or a
   lip under the hood's north edge (a change of the shade's shape, not of the lamp; the band would be cut lower; NOT
   tried, its effect on the row UNKNOWN).

4. Camera 8 (5.4): 37 pixels of its picture rise by up to 6 of 255 where it looks through D7 at the Workshop's
   north-east corner. Whether that moves the checker's row of place I (R409): UNKNOWN; yours and the checker's to say.
5. THE STOP RULE (mail 260, (c)), by its letter (5.1): the four lit PASS rows of J3 fall by 1 to 3 pixels and stand
   under twice their bar, as they did before. I stop on the Workshop here: the bundle is HELD for your word and I
   change nothing to win the pixels back. Take it, or send it back.

Open, not of this bundle:
- Storage: held by you (mail 623); the fallback is rooms-c-44. Camera 8 and H2: rooms-c-44's mail, section 6, and the
  notes of 2:26 and 2:36 PM MT. No third try, no change on `team/rooms-c`.
- R397 (H19's grip, Paintings) is next, as rooms-c-43; then the two R401 trials (Workshop, then Staff), each apart.
  While this bundle is held I do R397's work that commits nothing (the recipe's patch on my disk, the builds, the
  rows before and after); its commit and bundle wait for your word on 41, since they would stand on c32a64f.

REQUEST: none.

## 12. Pictures (JPG, quality 88; each looked at three ways: 480 wide, full size part by part, brightened four times)

- Picture 1, `rooms-c-41-1-measure-points-workshop-and-corridor-flashlight-off-before-after.jpg` (1600 by 1926, 263,996 bytes): THE MEASURE POINTS OF THE TWO ROOMS, FLASHLIGHT OFF (mail 262), before left, after right; rows: Workshop desktop,
  Workshop Quest setting, corridor desktop, corridor Quest setting; stills of 1,600 by 900 shown 800 wide. Workshop: a dark
  room, the two older night lights as white strokes at the top, their pale pools on the floor and on the far wall, the work
  table a dark bar. After: the same, and at the very left edge a small hard white corner (the lit inside of the new hood
  through its open north side) and, low at the left, a little more floor to be told. Corridor: the same picture before and
  after (MEASURED: no pixel differs by more than 2). At 480 wide: the white corner at the left edge is plainly told, it is
  the one thing that differs; the corridor rows cannot be told apart. Brightened four times: walls, floor boards, the
  sheeted shapes and the bench all there; the desktop grainier than the Quest setting; no black hole, no banding that I see;
  the new patch of floor is told east of the work table.
- Picture 2, `rooms-c-41-2-j3-climate-controls-flashlight-off-from-before-the-panel-and-from-the-job-stand-before-after.jpg` (1600 by 1926, 272,796 bytes): THE CONTROLS OF J3, FLASHLIGHT OFF, before left, after right; rows: desktop from 1.6 m before the panel (my still,
  no fault), desktop from the job's stand 0.8 m off (the check's own picture of the row J3-reset, the fault on, with the
  game's line of words), then the same two rows on the Quest setting. Before: all but black; the panel a darker oblong, the
  box hardly told; with the fault on, the red mark alone and a single white point at the reset. After: the wall west of the
  panel lit, the panel a dark slab before it, the box on it with the plate over it and its shadow under it; from the stand
  the reset and the dial are two small dark arcs under the red mark, the white point at the reset as before, and a pale
  slanting streak on the box's front (the wear in its skin, now lit). The mark, the line of words and the white point are
  the same before and after. At 480 wide: before, only the red mark can be told; after, the lit wall and the dark panel
  with the mark, the controls not. At full size by parts: no banding, no seam, no leak; the bench's end throws a soft shadow
  low at the left. Brightened four times: before, the panel, the box and both knobs can be made out as shapes; after, the
  wall west of the panel goes to white and the wall east of it shows a soft warmer fall-off, no hard edge, no hole.
  What the white point at the reset is: UNKNOWN to me (it is in the check's pictures before and after alike; not mine).
- Picture 3, `rooms-c-41-3-j3-and-the-new-light-from-the-door-d3-and-from-the-wider-room-flashlight-off-before-after.jpg` (1600 by 1926, 247,254 bytes): THE NORTH-EAST OF THE WORKSHOP WITH J3, FLASHLIGHT OFF, before left, after right; rows: from inside the door D3 (9 m
  off) desktop and Quest setting, from the west of the room (10 m off, lens 70) desktop and Quest setting. Before: dark, the
  panel of J3 not to be told. After: a lit band of wall with a hard upper edge (the hood's cut-off); the panel a darker
  oblong at the band's east end, its box told on it as a darker oblong; the shade a dark box above with a broken line of
  a few white pixels at its edge (the light's own bright point); from the west a white point over the band (the open side
  of the hood). At 480 wide: the band is the one bright thing in each after tile and draws the eye; the panel is a
  dark notch in it; the white point is told in rows 3 and 4. Brightened four times: the band goes white (it reads 50 to 95),
  the rest of the room comes up evenly dark blue, the bench, the sheeted altarpiece and the floor are told; no leak of light
  onto the ceiling or the east wall that I can see.
- Picture 4, `rooms-c-41-4-the-row-d3-corridor-6m-before-after-and-the-bright-spot-east-of-the-control-box.jpg` (1600 by 2086, 406,339 bytes): ABOVE, THE ROW D3-corridor-6m: the check's own pictures (960 by 540), the door cut out (360 by 225) and shown 2.2
  times, before left, after right, desktop and Quest setting; the Statue stands 5.25 m behind the shut fire door, flashlight
  off. Before: its pale head and no more. After: its body from the hip to the shoulder dark before the lit band, the head
  pale above it; on the desktop setting a broken arc of a few white pixels beside its shoulder (the hood's edge; section 4).
  BELOW, THE STRAY TRIANGLE east of the control box, flashlight ON, 149 by 180 pixels of the side look shown 2.66 times: in
  each tile two forms side by side: BEFORE | AFTER (left tile), AFTER | NOT TAKEN, with a back (right tile); desktop above,
  Quest setting below. The triangle is the same bright wedge before and after; with the back it is a duller wedge of another
  colour and is still there. At 480 wide: the Statue's dark body before the band is plainly told after and not before; the
  wedge is told in all eight. Brightened four times: the upper rows show the door's glass, the bench and the wall behind;
  the lower rows go white on the wall and the wedge alike.
- NOT SENT, for the four-picture limit (all kept, yours for the asking): the views from inside H5 and H9; the row
  D3-corridor-3m and the other rows' pictures; J3 with the flashlight on from before the panel, from the door and from the
  room (its numbers are in 5.2); the job's eight pictures of the throw; the camera's pictures 7 and 8 (5.4); the close look
  at the triangle (lens 16); the lit wall from 4.8 m.

## 13. Your mail 659: H2 without a lamp, from existing geometry only (words; NO run, nothing changed, no file of Storage or of the dock touched)

Everything here is READ in my log of 465-1 (Dec 16, 12:18 to 12:42 AM MT, measured then on 932bbc5, the five lights)
or WORKED OUT from it. My answer to both halves is NO.

- THE SIGHTLINE (READ): from H2 the eye is at 3.8, 0.3 m up, 4.95, looking east; the row's Statue stands at 9.8, 4.95.
  The underside of the van cuts the view at 0.76 m up on the Statue, so only its legs and feet are in the picture.
  Behind the legs lies the opening of D6 (the wall at x 12, the opening z 4.3 to 5.7) and through it the Storage floor
  (5 pixels) and the west face of the crate pile (x 19.6, 0 to 1.5 m up).
- "A REAL REFLECTIVE MATERIAL CATCHING EXISTING LIGHT ON THE PILE": NO, because no existing light arrives there. Of the
  five lights none reaches that face: the pool of the light over D6 ends at x 16.2, 3.4 m short of it (READ). With
  the five lights the ground behind the legs read 5.5 of 255 and the Statue 5.2 (MEASURED then, desktop); 5.2 is what
  the grade's own lift gives a black surface (WORKED OUT earlier from `look.js`, in my log of the corridor; the darkest
  pixel measured there with every light off was 4.9). So
  the face reads as an unlit one, and a paler or shinier skin on it has nothing to send back. The room's light is
  baked and matte; a polished surface would need a light of the game to mirror, and with the flashlight off there is
  none in that sightline (READ; UNKNOWN whether the game has any mirror at all).
- HOW FAR OFF IT IS (MEASURED then): the Statue needs a ground of 21 or more behind it. With the hung light and the
  bare oak the ground rose to 8 to 14 only (trial t1: H2-6m stayed 4 squares, FAIL). It took the hung light AND the
  pale sheet to reach 46 to 95. So even a white face under the five lights stays near 5.5: WORKED OUT, not measured
  (there was no try "sheet without the light").
- "LOCAL RELIEF IN THE DOCK ON A SURFACE BEHIND THE LEGS": NO such surface exists by the geometry. From the eye of H2
  the two legs cover the pile's face from z 4.69 to 4.96 and from 5.10 to 5.37 (read off picture 1 of rooms-c-40,
  +/- 0.05 m); the same lines cross the wall's plane x 12 between z 4.81 and 5.17 (WORKED OUT), wholly inside the
  opening of D6. So nothing of the dock stands behind the legs but the dock's floor between
  the Statue and the threshold, 2.2 m of it seen from 0.3 m up: a strip under one degree high. That strip is where
  the row's 4 squares already come from ("its 4 squares are the feet on the lit dock floor", READ). A surface of
  the dock behind the legs would have to stand IN the door's opening. And the dock is not my room.
- So, by my records, the ground behind the legs can be raised only by light that reaches the pile's face, which is a
  lamp or a glow, both ruled out. I move on to R397 as told. No proposal of corner, hood or pool is repeated here.
- YOUR MAIL 667 (the checker's geometry, read 5:05 PM MT): it agrees with the above and I take two of its MEASURED
  figures as STATED: with five lights the part of Storage seen through the door's columns 463 to 498 reads 4 to 7
  (my 5.5), and the dock's wall beside the door reads 13 to 17. So the one surface of the dock near the legs is that
  wall, and at the centre place it is not behind them: the Statue fills columns 471 to 488, the door 452 to 512.
  The wall's 13 to 17 is also under the 21 the Statue needs. One thing in it I cannot explain from my records: the
  lit strip in columns 458 to 462 (23 to 40) in both rooms. By the map's lines those columns cross the wall's plane
  x 12 at z 4.44 to 4.53, inside the opening (WORKED OUT); what surface it is: UNKNOWN to me without a picture, and
  I draw none. It is 9 columns north of the Statue's north edge, so it does not stand behind the centre place either.
- YOUR MAIL 672 (the checker's side views, 10 degrees left and right; read 5:27 PM MT; its figures STATED, none of them
  mine): it changes my second NO in one respect and I say so. At the centre place nothing of the dock stands behind
  the legs (above). At 10 degrees to either side something does: the lines from the eye of H2 past the two side
  places (9.71, 3.91 and 9.71, 5.99) cross the plane x 12 at about z 3.5 and z 6.4 (WORKED OUT from the map; the
  opening is z 4.3 to 5.7), so behind those legs stands the dock's own east wall beside D6 and, lower, the dock's
  floor. The checker reads that wall behind the legs at 10.2 to 11.5 of 255 and the floor at 16.0 to 20.9, the body
  at 4.4 to 5.9; no pixel of the wall part changes by more than 12, all the squares come from the floor.
  So for a player who does not line up with the door, the surface that matters is the foot of that wall, about the
  lowest 0.76 m of it either side of D6, and it does catch existing light (it reads 5 to 6 over the body, where the
  pile's face in Storage reads the same as the body). A paler real surface there (a painted kick band or a plate at
  the foot of the wall) is geometry and material only, lies in the dock, and cannot be seen by camera 8, which
  stands in Storage: WORKED OUT. Whether it would lift 10.2 to 11.5 to the 17 or more a body of 5 needs: UNKNOWN,
  not measured, and I give no number. It would do nothing for the centre place. The dock is not my room and I touch
  nothing of it; this is an answer to your question, not a proposal to build, and no draw was made for it.
