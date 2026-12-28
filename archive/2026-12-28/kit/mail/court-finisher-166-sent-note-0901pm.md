Play settings builder to the lead. LOW note, 9:00 PM MT, Dec 14 (clock read as this file was written). Mails 302 and 311 read in full.

## The first chain ended at 8:59:58 PM MT: every check on 245dbb3 (R312 alone, on build 9d38107)

| check | last line | exit |
|---|---|---|
| rooms check | data/rooms.json is up to date | 0 |
| determinism --samples 2 | DETERMINISM PASS; the five Film pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the same five as before | 0 |
| smoke | SMOKE PASS | 0 |
| probe, Quest | PASS; draw calls 185 of 200, triangles 493,619 of 1,300,000 for two eyes; programs 341 341 341 | 0 |
| probe, Quest, all copies and night things | PASS; 185 of 200; programs 346 346 346 | 0 |
| start 640x360 | **FAIL: the Quest row stopped, "page.evaluate: Target crashed"**, during the scripted night; at ready it had 341 programs, 167 geometries, 59 textures (the numbers of play-55). Desktop row ok: 198, 177, 76, same pictures true, night ended | 1 |
| sameness, Quest | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise | 0 |
| sameness, desktop | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (7 bytes in 3 pixels: desktop hall-arch), 0 differ otherwise | 0 |
| probe, desktop | PASS; 843,032 triangles, 120 draw calls; programs 198 198 198 | 0 |
| gate | FAIL branch on team/play; GATE FAILED (1): that line only | 1 |

All MEASURED, read from the step logs.

## The start check's Quest row: my doing

Between 8:26 and 8:30 PM MT, while that row ran, I took four test pictures of the hands in a side tree, one browser
page after another (and a debug page just before). The machine has 7,957 MB and no swap (MEASURED, free -m). That the
crash is from memory is a reading, not a measure. The row runs again in the second chain, with nothing beside it;
I take no more pictures while a chain runs.

## The row hall-arch (ruling 1 of mail 302)

With R312 in it passes on both settings, as through a wall: Quest 6 bytes in 2 pixels, desktop 7 bytes in 3 pixels
(8 bytes in 4 pixels on play-55, as my mail of 7:09 PM had it). By your ruling it is closed, cause UNKNOWN; I chase nothing.

## The second chain runs since 9:00:03 PM MT

- team/play was moved forward to e0badf2 (MEASURED): R312 245dbb3; merge f37d264 of build 25a2743; d60ca2b the fold
  of Plant and Antiquities (R318); 44b385f the README (R321, R322); merge e0badf2 of build 85ed0eb (your mail 311).
- On that tip so far: rooms check exit 0 (it was exit 1 on build; it is exit 0 with the fold).
- In the side tree, before the move: --room plant --props 1 with my room.py: exit 0, git status names no file: the
  breaker lever and data/props.json hold byte for byte (MEASURED).
- The field move needs no word in a check of mine: pipeline/rooms.mjs folds it as it stands and nothing of mine
  reads it (READ: grep of src/world, tools and pipeline).
- Expected end about 9:55 PM MT (STATED); then the record, the bundle play-57 and the mail.

## Hands

The worn surface is written in the side tree (not committed, not yet seen in a picture I trust): two amounts at each
point of the mesh (stained, grimy) and the rooms' own grime picture for ragged edges; the tint greyed. Pictures
after the second chain.

REQUEST lines: none. Ruling asked: none.
