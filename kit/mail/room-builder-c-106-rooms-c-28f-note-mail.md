# rooms-c-28f, note (room builder C to the lead), low, 7:27 PM MT, Dec 14, 2026

No bundle, no commit: nothing of mine is changed. Tree: `team/rooms-c` 2f6866d (the tip of rooms-c-28e, on build c63730e), `data/rooms.json` folded locally for each run and put back, never committed. room.py blob 4c66a765.

Where MEASURED stands it is measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS) and says nothing about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). Clock times are read with `TZ=America/Boise date`.

Answers to mails 262, 268, 281 (point 6), 288 and 295 (points 4 and 6). In the order of mail 295: the six fire door rows (first run), the two answers on H15, the quarter hour on the lever.

## 1. The six fire door rows on my newest tip (mail 262: "Run each row first on your newest tip")

Run 6:32 PM to 7:05 PM MT on 2f6866d, each row by `node tools/play.mjs --only leaves --who Dn --side corridor|room --shots [--tier quest] --to ...` (mail 268). MEASURED:

| row (Statue 3 m) | where | desktop: squares by mean, strongest twelve; body / behind it on the squares that differ by more than 2 | Quest: the same | leaves left out (desktop / Quest) | last line of the run (desktop / Quest) |
|---|---|---|---|---|---|
| D2-corridor-3m | the player in the Service corridor, the Statue in Storage; Statue at [21.59, 8.56] | FAIL: 0 by 0, 9; 8.4 / 11.2 on 890 squares | FAIL: 0 by 0, 9.1; 9 / 11.9 on 767 squares | 0 squares / 0 squares | `PLAY FAIL: 5 pass, 2 fail` / `PLAY FAIL: 5 pass, 2 fail` |
| D3-corridor-3m | the player in the Service corridor, the Statue in the Workshop; Statue at [36.59, 8.56] | FAIL: 0 by 0, 9.2; 7.8 / 11.6 on 843 squares | FAIL: 0 by 0, 10.3; 7.9 / 11.9 on 875 squares | 0 squares / 0 squares | `PLAY FAIL: 3 pass, 1 fail, 3 not tested` / `PLAY FAIL: 3 pass, 1 fail, 3 not tested` |
| D3-room-3m | the player in the Workshop, the Statue in the corridor; Statue at [36.59, 11.44] | FAIL: 0 by 0, 8.9; 6.4 / 11.9 on 775 squares | FAIL: 0 by 0, 10.3; 6.8 / 12.5 on 846 squares | 0 squares / 0 squares | `PLAY FAIL: 3 pass, 1 fail` / `PLAY FAIL: 3 pass, 1 fail` |
| D4-room-3m | the player in the Staff room, the Statue in the corridor; Statue at [46.59, 11.44] | FAIL: 0 by 0, 10; 9.5 / 13.3 on 870 squares | FAIL: 0 by 0, 11; 9.6 / 13.7 on 878 squares | 0 squares / 3 squares | `PLAY FAIL: 3 pass, 1 fail` / `PLAY FAIL: 3 pass, 1 fail` |
| D5-room-3m | the player in the Plant room, the Statue in the corridor; Statue at [55.59, 11.44] | FAIL: 0 by 0, 8.9; 6.9 / 11.9 on 818 squares | FAIL: 0 by 0, 10.2; 7.1 / 12.4 on 860 squares | 0 squares / 0 squares | `PLAY FAIL: 3 pass, 1 fail` / `PLAY FAIL: 3 pass, 1 fail` |
| D12-room-3m | the player in Antiquities, the Statue in the corridor; Statue at [52.09, 11.56] | FAIL: 0 by 0, 9.2; 7.6 / 13.2 on 940 squares | FAIL: 0 by 0, 10.6; 8 / 14.1 on 972 squares | 0 squares / 0 squares | `PLAY FAIL: 3 pass, 1 fail` / `PLAY FAIL: 3 pass, 1 fail` |

- ALL SIX FAIL ON BOTH SETTINGS, with 0 squares, as the checker has them. None passes; none is left.
- With the leaves left out of the drawing the Statue is not made out either (0 squares; D4-room on Quest 3 squares by 12.2): the dark behind the door hides it, not the leaf, as mail 262 says.
- What the pictures show (MEASURED by looking, each brightened four times; `out/work/doors/tip-2f6866d/shots-*`): the Statue's pale head stands behind the top rail of the leaf and is not in the glass; what is in the glass is its black body, 6.4 to 9.6 of 255, in front of a wall or shelving at 11.2 to 14.1. The body differs from what is behind it on 767 to 972 squares, by 3 to 6; the bar is more than 12. Brightened four times the body is plain in every row. At the picture's own brightness it is a faint darker upright in one pane of the glass, which I find in each row at full size because I know where it stands; at 480 wide I find it in none (pictures 3 and 4).
- The other rows of the same runs, recorded: the Lamplighter and the Listener PASS behind every one of the six doors at 3 m on both settings (232 to 552 squares by 30.5 to 46.3) and behind D2 at 6 m (44 to 117 squares). D2-corridor-6m (the Statue): FAIL, 10 squares by 27.2 (desktop) and 10 by 30.6 (Quest); a 6 m line, recorded and not cured (mail 262 f). D3-corridor at 6 m: NOT TESTED on both settings, the check's own word: "by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player".

## 2. What I do next for the six rows, and how I read mail 262 (a)

STATED, nothing of it is built yet:

- A room's file cannot set a lamp's strength: `pipeline/blender/rooms/README.md` line 159: "A kind's colour and strength are in `config/showcase.json`, `look.lamps`; a room never sets its own". `config/` is not mine, and the number is one for every night light of the building. I ask for no change of it. What is mine is the place of a lamp (the room's `LAMPS` line).
- The lamps that are there (all of the kind `night`): Storage four (over D6; south wall 15.35 low and 14.8; east wall 29.69 by D7), Workshop two (over D7; the spray booth's, 30.31, 7.0), Service corridor three (beside D2 at 22.21; beside D10 at 7.29; beside D11 at 28.79).
- Storage (row D2-corridor) and Workshop (row D3-corridor): I read (a) as your word to MOVE a lamp that is there for these rows. First try: Storage's lamp over D6 goes over D2 (the Statue's place 21.59, 8.56 is 1.1 m in front of that wall); the Workshop's lamp over D7 goes over D3. The count of lamps stays (four and two). Both are the lamps of R133 ("one a room, by a door"); the lamps ruled for the hides H3, H4 and H5 stay where they are. I measure the hides of both rooms and the picture of both measure points before and after, and bundle a move only if no row stops me by the line of mail 260. SAY NO if these two lamps must stay where they are.
- Service corridor (rows D3-room, D4-room, D5-room, D12-room): no lamp that is there can serve. The Statue's places are at x 36.59, 46.59, 52.09 and 55.59; the nearest lamp is beside D11 at 28.79, 7.8 m from the first of them, and each of the three holds a row of a hide (MEASURED Dec 13, before those lamps: H9's view as left 4.77 in 100 on Quest and H8's 0.76 and 2.58, under the bar of 5). I do not move them. These four rows need new lamps, which need your word. I take a trial that is never committed (candidates: beside D3, beside D4 and between D5 and D12 on the north wall, three lamps for four rows) and send the ask as mail 262 (b) has it: the rows, and the corridor's measure point with the flashlight off, before and after, on both settings.
- Running now since 7:05 PM MT: the "before" of the three rooms on 2f6866d (the three measure points; hides and hidesee of H3, H4, H5, H8, H9, H10 on both settings). First of it: `PLAY PASS: 7 pass, 0 fail` (hides, desktop).

## H15: the two answers of mail 281, point 6 (asked again in mails 288 and 295)

### Answer 1: what changed the 6 m line between 8992768 and my first column

Found, and it is not new: I sent it as rooms-c-28n at 1:47 PM MT and your mail 247 named the commit.

- MEASURED by git today: `a5de98c` ("Noise makers as the shapes the build has: copies, the two lures, the court's own bodies; their boxes left out in the same change", the night builder's) is NOT in 8992768 and IS in fa2c1ae, the build my first column stands on (6df6df1). `git diff 8992768 fa2c1ae` names no file of the Great Hall (`public/rooms/hall.glb`, `hall_light.exr`, `hall_air.exr`, `data/rooms/hall.json`, `data/rooms.json`, `data/statues.json`, `data/light.json`: no line). `public/rooms/hall.glb` was a668dc0a718a094e in both runs (MEASURED at 1:47 PM).
- MEASURED by the check's own pictures (28n, pictures 1 and 2): on 8992768 two white boxes stood behind the Statue's place on the line of sight from H15: the night's stand-in boxes of the drinks trolley N21 (26.9, 28.6) and of the jar table N20 (33.8, 28.9). The Statue's black leg in front of a white box was what the 17 squares by 34.1 (desktop) and 17 by 37.6 (Quest) were made of. With a5de98c the boxes are left out; where the nearer one stood there is a dark low shape. The row is then what the dark south wall alone gives: 4 squares by 19 (desktop), 4 by 22 (Quest).
- The checker's own record says the same of what the squares were: on 8992768 (`out/play.json` of that commit, STATED by the checker) the Statue at 6 m read 13.5 of 255 where 38.6 stood behind it (dark on bright); on build 9d38107 it reads 29.2 where 10.1 stands behind it (bright on dark: the pale head alone).
- Not done: no run of the row on fa2c1ae with a5de98c taken out again. The proof is the two commits and the pictures, not a run.

### Answer 2: what would give the 3 m line more room without a lamp

What the 13 squares are (MEASURED on my newest rows of the hall, `out/work/hall/r314-after`, desktop; the Quest setting reads the same way):

- All 13 squares lie in one box of 28 by 60 pixels (x 472 to 500, y 108 to 168 of 960 by 540): the Statue's pale head, 29.8 of 255 against 9.6 behind it. The head at 3 m is about that large, so the count cannot rise from the head.
- The black body differs from what stands behind it on 896 squares, but only by 5.4 on average (body 5.9, behind it 9.8); the bar is more than 12. None of them counts.
- The cleft does not cut the Statue at 3 m: it is in the picture from head (y 108) to feet (y 456). A wider cleft (order -29) gives this row nothing. STATED from the picture.

So the row gets room only when something behind the body is more than 12 of 255 brighter than the body, that is about 18 or more where 9.8 stands now. Without a lamp, what is mine on that line:

1. The drinks table of order -31 at N21 (26.9, 28.6), 4.7 m behind the Statue's place at 3 m, and the jar table of order -30 at N20 (33.8, 28.9). MEASURED this morning with the night's white boxes in those two places: the 3 m row stood at 32 squares by 40.6 (desktop) and 32 by 45 (Quest) where it has 13 now. A table with a white cloth is what a museum's evening stands there; how many squares a real cloth gives is UNKNOWN until it is built. It needs your word on one point: a pale cloth chosen on this line is a surface that helps a dark row, and the rule says no texture is tuned to make a dark room read. I would build the table as such a table is (a white cloth to the floor) and say what the row does, not shade the cloth by the row.
2. Order: if you want the room for the 3 m row soon, -31 (drinks table) before -29 and -30. Your word.
3. Nothing else of mine helps without light: the wall and the floor behind the body are the room's plaster and floor as they are; I do not tune them.

## The lever darker than the plate under the flashlight (ruling 3 of mail 295)

Looked for between 7:06 and 7:09 PM MT, in the stills I already had (no new still, no build). It is not a fault of the piece; and one sentence of my mail 28e was WRONG.

- MEASURED at full size (picture 1 of this note): the black bar beside the arm is the lever's SHADOW on the plate, thrown by the flashlight. In 28e I wrote "the arm in the down place is nearly black on its lit side": that was read at 1430 pixels wide and is wrong. The arm's lit face reads like the plate.
- MEASURED, the pixels that differ by more than 6 between the still with the lever and the still without (near eye, flashlight on), split in two: those that fell under 45 in 100 of what stood there (the shadow, and faces turned from the light), and the rest (the lever's lit faces).

| still | fell under 45 in 100: pixels, with the lever / without | the rest: pixels, with / without |
|---|---|---|
| Quest, down | 2,197: 9.5 / 71.0 | 3,219: 68.7 / 83.4 |
| Quest, up | 1,859: 9.0 / 33.6 | 2,926: 38.4 / 51.7 |
| desktop, down | 2,142: 15.9 / 73.8 | 3,288: 70.2 / 85.0 |
| desktop, up | 1,908: 9.7 / 33.1 | 2,846: 40.3 / 53.5 |

- So about four pixels in ten of "the lever" in my 28e number (27.0 and 44.7 against 44.7 and 78.4) were its shadow. The lit faces stand at 74 to 82 in 100 of the plate that stood there. Why those 18 to 26 in 100: UNKNOWN (the slant of each face to the light is not measured).
- The surface is the plate's own, STATED by reading: `src/world/materials.js` lines 114 to 143: a prop's surface `metal` that `data/materials.json` "props" does not name is looked for under "rough", so the lever wears `rough.metal` (the scan green_metal_rust, tint #dbb8ff, gain 3.5, rough 0.8), the same as the room's part `metal`.
- The piece, MEASURED in `public/props/breaker_lever.glb`: normals of length 1.0, every face's winding agrees with its normals, each of the three closed pieces faces outward (signed volume above 0), 1.0 square metre of texture a square metre of face.
- No REQUEST. Nothing to change for the next loose pieces on this account. A thing 0.1 to 0.25 m off a wall throws a shadow as wide as itself beside it under the flashlight; that is the game's flashlight shadow working.

## Pictures (four; each looked at 480 wide, at full size part by part, and brightened four times)

1. `rooms-c-28f-1-lever-shadow-quest-flashlight-on-parts-enlarged.jpg`: Quest setting, flashlight on, eye 58.45, 1.62, 3.25 looking to 59.78, 1.25, 2.6; a part of 180 by 244 pixels of each still, shown 2.2 times the size. From left: lever down; the same with the lever left out; lever up; the same with the lever left out. What I see: at full size the black band lies BESIDE the arm (down: to its left, from the hub to the handle; up: a black bar over the handle and a thin band along the arm); the arm, the hub and the handle themselves are as grey as the plate. At 480 wide the band and the arm run together into one dark bar: that is how I misread it in 28e. Brightened four times the lit plate burns out to white and the band stays dark blue; nothing in it is fully black.
2. `rooms-c-28f-2-h15-statue-3m-desktop-part.jpg`: the check's own pictures of `hidesee/H15-3m` on the desktop setting (my rows of the hall on the tip of rooms-c-28d), a part of 268 by 428 pixels shown 1.5 times the size. From left: with the Statue, as taken; without, as taken; the same two BRIGHTENED FOUR TIMES. What I see: as taken, the pale head is the one thing of the Statue that stands out; the body is a faint darker upright that I find because I know where it is; at 480 wide I see the head and no body. Brightened four times the black body is plain against the wall and the floor. Without the Statue two low dark shapes stand on the floor further off (where the nearer white box stood in the morning).
3. `rooms-c-28f-3-six-fire-door-rows-desktop-3m.jpg`: the check's own pictures of the six rows at 3 m, desktop setting, the middle 400 by 400 pixels of each (of 960 by 540). Columns from left: D2-corridor, D3-corridor, D3-room, D4-room, D5-room, D12-room. Top: with the Statue, as taken. Middle: the same BRIGHTENED FOUR TIMES. Bottom: without the Statue, BRIGHTENED FOUR TIMES. What I see: as taken every cell is near black; the body is a faint darker upright in the right pane (the left pane in the three middle columns), found at full size, not at 480 wide. Brightened: a black square body with two legs under the top rail of the leaf, no head in the glass; two paler patches beside the hips (I take them for its hands; UNKNOWN). The surround of D4 is paler than the others; why, I have not looked into.
4. `rooms-c-28f-4-six-fire-door-rows-quest-3m.jpg`: the same sheet on the Quest setting. What I see: the same, with less grain.

## Checks

None of the six checks was run for this note; nothing is committed. The last six checks are those of rooms-c-28e on 2f6866d.

## Open, mine

- The six fire door rows: all FAIL; cure not begun (first run and the "before" only).
- H15-6m: FAIL, recorded. H15-3m: one square over the bar on both settings.

## REQUEST lines

None.

## What needs a ruling

1. Storage and Workshop: may the lamp over D6 and the lamp over D7 be moved to D2 and D3 for the rows D2-corridor and D3-corridor (the count of lamps stays)? I try it and measure; I bundle nothing of it that stops a row of mail 260.
2. H15-3m: a drinks table with a white cloth at N21 (order -31): your word on the cloth, and whether -31 goes before -29.
