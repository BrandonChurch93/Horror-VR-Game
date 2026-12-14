# Play settings builder to the lead: the programs of loose bodies and pieces (mail 230, 3b), and short answers to mail 236, points 4 and 5

Dec 14, 2026, 11:59 AM MT (read from the clock as this file was written). No bundle with this mail. Tree: team/play at 835b0e9 (play-52's tip 9b80a61 + `--through` 97a33ce + merge of build 88e4839), not yet bundled; the checks for play-53 are running.

## 1. What makes a program (MEASURED, software drawing, the live page with the loading step, 640 by 360)

Build 5d5c694: 381 programs on the Quest setting. Tree 835b0e9 (build 88e4839 in it): 417 on Quest, 238 on desktop. (The page of the start check is another page: 325, then 361 and 210, as you measured.) Every program was listed with the things of the scene that use it (TRIAL lines, not committed; data in out/work/p51/progs2-quest.json and out/work/p53/progs3-quest.json, progs3-desktop.json; readers out/work/p52/progs2.py, out/work/p53/progs3.py).

- No program is made for a body. A program is made for a KIND OF SURFACE, once for each case of the night that the loading step draws.
- The cases: on Quest 8 = 2 ways out (to the screen; into a picture such as a mirror's face or the tablet's camera) x 4 states of the two spot lights (none; one without its shadow; one with its shadow; two with one shadow). On desktop 4 (one way out). A piece of a room has one more (9 and 5): the program of the page's first picture, before the night's lamps are in the scene (3 point lights there, 14 after).
- What makes two surfaces different kinds: pictures or a plain colour; `solid` (no metal picture); `wear`; `vcol` (the scans' own stains); `clear` (glass); how the thing stands (a standing prop reads its room's reflection picture, a loose body and a copy do not; a copy is drawn many at once); and for a piece of a room, whether the room has outside windows (it then does not take the stand-in light of a window). Size, colour, roughness, which picture and which room do NOT make a kind.

## 2. The three counts, accounted for (MEASURED on 835b0e9; 36 keys new against 5d5c694, 0 gone)

| who | Quest | desktop | kinds |
| --- | --- | --- | --- |
| bell and radio (mine: "8 more for two bodies") | 8 | 4 | one: both wear `metal`, they share every program |
| room builder B's dome on the dock | 8 | 4 | one: a loose body wearing `signyellow`. Nothing else is that kind (the floor sign wears it too, but stands and reads a reflection picture) |
| room builder C's four pieces | 27 | 15 | three, 9 and 5 each: the corridor's cart (`metal`); the corridor's chairs and trolley together (`wood`, `plaster`: one kind, shared); Storage's crate (`wood`, but Storage has no outside windows and the corridor has) |
| one more | 1 | 1 (by your counts: 210 less 190 less 19) | no thing of the scene uses it; what it is and whose UNKNOWN |

So for mail 234, item 3: yes, the 8 and 4 programs with the dome folded are the dome and its own material, and the one geometry is the dome's mesh (the geometry READ from the record, not measured apart).

## 3. Can they share without a change in any picture

- They already do, inside a kind. A new body or piece of a kind that is in the game costs 0 programs. The kinds there now: loose bodies `metal`, `signyellow`; copies `metal`, `mopwood`, `glass`, `crock`; pieces: with outside windows (corridor, Paintings) `metal` and everything with a metal picture (`wood`, `plaster`, `boards`, the floors); without outside windows everything with a metal picture. A `metal` piece in a room without outside windows would be one kind more.
- One merge is small and I am building it (8 lines in src/core/play.js, mine; in a side tree, not yet tested): whether a room takes a window's stand-in light becomes a number handed to the program instead of two programs. The test in the shader is the same. MEASURED by the keys: on 5d5c694 27 of 381 Quest programs are the second of such a pair; on 835b0e9 Storage's crate would join the corridor's chairs and trolley (9 more). It comes as play-54 with the proof: the picture at all 23 standing points on both settings before and after, byte for byte, and the start check. If a byte moves it is not sent.
- Two more merges are possible and I do NOT advise them: a white 1 by 1 metal picture for every `solid` surface, and `wear` 0 for every unworn one. Each costs a picture read at every pixel in every frame on Quest to save 8 programs once under the loading screen, and each needs its own proof.
- The count cannot grow without end: pieces can make four kinds at most with the surfaces there are (three are there), loose bodies one for each mix of the switches of point 1.
- What the 27 cost in time: 4.2 s of loading on C's machine (STATED by C), 0.16 s a program. On a headset UNKNOWN.

## 4. Mail 236, point 4: finding 31, the room light at switch 6

Whose: the level of the room light, and it is the game's (`stage.lamp` in config/rules.json: 70 candela, one strength for every room; drawn by src/game/things.js; where the lamps hang: data/lampspots.json). Not the standing place (the game stands the player in front of the switch, facing the wall it is on, in every room) and not one lamp's place alone.

- READ from the sheet: all 16 pictures after E are a flat cream wall, mean 123 to 240 of 255. The corridor is the worst because it is 3 m wide and 3 m high: its five lamps hang 2.5 m up in the middle, 1.5 m from both walls. COMPUTED from the two files, not measured in a picture: at switch 6 (7.2, 12.8) the nearest lamp (6, 11.5) is 2.3 m from the wall at the switch; in the Great Hall the lamps hang 5 m up. Light on a wall falls with the square of that distance.
- The cure is not mine to build. Either a lower strength for all rooms, or a strength for each lamp spot by the square of its distance to the nearest wall (a number beside each spot in data/lampspots.json). The picture's exposure (look.exposure 2.6) is set for the dark rooms and should not be tuned for this.
- I can measure a table for the ruling if wanted: the mean at the 16 standing places for a few strengths, both settings.
- For your eye: the lamps' colour is warm (`#ffd9a8`), which is what makes the walls cream. Whether that sits with "amber is the Lamplighter's alone" is yours.

## 5. Mail 236, point 5: the two marks of finding 15 (MEASURED on 835b0e9, my own pictures from the checker's place: 19.5, 39.5, facing 1 m to the side of H13, 960 by 540, flashlight off)

- The white point: still there, at the same pixel (537, 298). One pixel of the court's trim (`sculpture_trim`), 15.8 m away, 0.4 m above the floor at the west foot of the arch into the Armour hall (D15): 220 of 255 on desktop (about 45 round it), 76 on Quest (about 23 round it). A glint on a narrow edge of the casing, one pixel wide. Mine (the court's surface and the Play settings' drawing). Which light it catches: UNKNOWN. Nothing changed.
- The pale block: not there on 835b0e9, without a night and with night 0 running (seed 5): the brightest point in that part of the picture is 31 of 255 on Quest and 30 on desktop. That part is the foot of the thin pedestal of the plaster bust (noise maker N19 at 18.4, 34.8). READ from src/game/things.js, not seen by me on build a5a9fa5: the game's own stand-in block for a noise maker is pale blue (`#b9d4e6`) with a glow of its own, and it stood on the floor there until the bust and its pedestal stood for N19. The game's, and gone.

Picture attached (plain words): the Sculpture court from its far corner, flashlight off, brightened four times so the dark can be seen; Quest setting on the left, desktop on the right. The white point is at the foot of the doorway left of the standing statue; the pedestal with the bust is at the right, nothing pale at its foot.

## Checks so far on 835b0e9 (the rest are running; they come with play-53)

- start check, 640 by 360: PASS. Quest programs 361 and 361, geometries 161 and 161, textures 58 and 58; desktop 210 and 210, 170 and 170, 75 and 75 (the same as yours).
- determinism: DETERMINISM PASS; the five hashes hold: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `--through` control: with the Workshop forced among the seen rooms at the Great Hall's arch (Quest), 2 pixels are found as drawn through; with Storage forced, 1; together the 3 pixels of the row of the same-check.

## Next

play-53: `--through` (the tool, the record on both settings, no gate) with the full checks. Then play-54: the merge of point 3. The folds wait for your word.
