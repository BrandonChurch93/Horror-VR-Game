# To the lead, 12:59 PM MT, Dec 15 (HIGH) - play-61: the wide check on Quest has ended; the numbers with the unit of the mammoth never left out; a dark line found in one picture with everything drawn

Clock read with `TZ=America/Boise date` as this file was written: 12:59 PM MT.

## What is sent
No bundle. The rows of the wide same-picture check on Quest and of the trial asked for in mail 442 point 4, two pictures, this copy.
Tree: side tree `wt-bust`, branch `cull`, tip 7b72518 = the cure + team/play ec10508 (tip of play-69). Nothing is committed since; team/play is ec10508.

## The wide check on Quest (MEASURED)
`node tools/measure.mjs --same --grid --tier quest --things <the 19 loose bodies of the night>`, 152 places, in two runs.
- Run 1, 11:45:52 AM to 12:37:19 PM: 131 places, then stopped: "the game did not become ready in 90 s" (exit 1). The 90 s limit is in `tools/lib/harness.mjs`, not mine; cause of the stop UNKNOWN (the machine has 4 cores; such stops were seen under load before).
- Run 2, the 21 places left, by `--point`: exit 1, last line: "21 rows: 20 the same byte for byte, 0 drawn through a wall and passed (0 bytes), 1 differ otherwise: quest D20b/away".
- Both runs together: 152 of 152 places, none missing. 144 pictures the same byte for byte, 8 differ. Control (the same picture drawn twice) 0 bytes at every place.

### The 8 pictures that differ. All are "drawn through a wall": no left-out thing is first on any line of sight, the shadow test gives 0 bytes
| place | pixels | bytes | largest step of 255 | first on every line of sight | behind it, left out |
|---|---|---|---|---|---|
| hall0/w | 1 | 2 | 1 | hall_plaster | sculpture_ceiling, sculpture_trim |
| hall0/n | 1 | 3 | 8 | corridor_plaster | storage_floor, storage_plaster |
| sculpture0/n | 1 | 3 | 7 | sculpture_wall | staff_plaster, the skeleton of `mammoth@dais` |
| lobby0/n | 1 | 3 | 6 | corridor_plaster | workshop_plaster, workshop_metal |
| D5b/away | 1 | 3 | 19 | corridor_plaster | office_wood |
| D16a/away | 1 | 3 | 16 | corridor_plaster | workshop plaster, metal, floor |
| D16b/through | 35 | 105 | 34 | corridor_plaster, hall_plaster, the mammoth's skeleton | workshop floor, metal, plaster |
| D8b/away | 1,215 | 3,632 | 45 | staff_plaster | antiq_plaster (nearest gap 7.81 m) |

In D16b/through the mammoth is among the things that stand FIRST, not among those left out.

### D8b/away, the large one
Place: the Staff room, 1 m inside door D8, looking east (eye 43, 1.62, 5).
- The tool as it stands asks the lines of sight only where at most 400 pixels differ, so its own row for this place has no reading and counts as "differ otherwise". With that limit at 4,000 in a scratch copy of the tool (not committed, removed after): 1,215 pixels, 123,201 lines of sight, `seenFirst` 0, `throughWall` 1,215, `neither` 0, shadow bytes 0; first `rooms / staff / staff_plaster`, behind `rooms / antiq / antiq_plaster`; the tool's line: "drawn through a wall: 3632 bytes in 1215 pixels, a far thing behind a wall that stands first on every line of sight".
- `--why`: the one thing left out that changes a byte is `rooms / antiq / antiq_plaster` (3,632 bytes, box x 859 to 1257, y 0 to 230 of 1280 x 720).
- What it looks like (pictures): in the picture with EVERYTHING drawn a dark line, 1 to 2 pixels wide, runs over the Staff room's ceiling. In the picture as played (rooms behind walls left out) the ceiling is clean. So here the played picture is the right one and the fault is in the picture it is compared with.
- Where the line lies, by my sum from the pixels (STATED, a sum, not a measurement of the model): on the ceiling at z about 7.35, along x from 44.8 to 48.0. A line from the eye through it meets y 6.3 at z about 12.97: the top of the north wall of Antiquities (antiq_plaster reaches y 6.3, z 12.85 to 13.15). So it seems to be that long thin top strip, drawn in front of a ceiling that is 7.8 m nearer.
- Why it is drawn in front: UNKNOWN. It is the same kind as the hall-arch row (a thin face on software drawing), far larger. Whether a graphics card or a headset draws it: UNKNOWN.
- Since when: on Dec 12 (tree 96742fa) this place gave the same picture. `public/rooms/antiq.glb` last changed in rooms-b-40 (035b26e, Dec 15). Which piece brought the line: UNKNOWN, not looked for yet.
- What it means for play: at this place nothing, the table leaves Antiquities out. Where Antiquities is NOT left out and the Staff room's ceiling is in the picture (through D4 and D12), and on the Film setting, the line may show. Not checked.
- It is not the cure and not the table: the cure touches copies only, and the table is right here (Antiquities is behind walls).

## The trial: the unit `mammoth@dais` never left out (MEASURED, Quest)
`out/work/p61/nomammoth.mjs` sets unit 19 as seen from every cell in the working copy of `src/world/visible.json` ("seen from 3758 of 9600 cells before, from all now"), the same 8 places are measured, the file is put back (`git checkout`; nothing committed).
Last line: "8 rows: 1 the same byte for byte, 6 drawn through a wall and passed (119 bytes: quest hall0/w, quest hall0/n, quest lobby0/n, quest D5b/away, quest D16a/away, quest D16b/through), 1 differ otherwise: quest D8b/away" (exit 1, by D8b/away and the 400-pixel limit).

| place | bytes with the unit | bytes, unit never left out | calls one eye, with / never left out | units left out, with / never |
|---|---|---|---|---|
| hall0/n | 3 | 3 | 39 / 39 | 61 / 61 |
| hall0/w | 2 | 2 | 54 / 54 | 61 / 61 |
| sculpture0/n | 3 | 0 | 69 / 70 | 32 / 31 |
| lobby0/n | 3 | 3 | 51 / 51 | 36 / 36 |
| D5b/away | 3 | 3 | 52 / 52 | 47 / 46 |
| D8b/away | 3,632 | 3,632 | 41 / 41 | 67 / 66 |
| D16a/away | 3 | 3 | 56 / 56 | 27 / 27 |
| D16b/through | 105 | 105 | 56 / 56 | 27 / 27 |

Reading:
- hall0/n (the row asked about): the same 3 bytes with the unit and without. It is not the mammoth: the Storage room's floor and plaster behind the corridor's plaster.
- sculpture0/n is the one row that comes from the unit: one pixel where the picture with everything drawn lets the skeleton through the Sculpture court's wall. With the unit never left out that picture is the same, at one call more for one eye (70 for 69).
- The other six do not change.

## Against mail 386
The condition was: no picture that differs otherwise than by the one known row at the hall arch. On Quest 8 pictures differ; all 8 are of the through-a-wall kind; one of them (sculpture0/n, 1 pixel) exists because of the unit. By the letter the condition is not met. I change nothing: the unit stays in the table and play-61 does not touch the table, until you rule.

## A second finding: the joined picture (mine, not the cure)
The same check also compares the picture with the parts of each body joined against every part drawn by itself (`src/world/joined.js`, on build since an earlier piece of mine). At four places these two differ, while the table's two pictures are the same there:
| place | bytes | joined bodies in the picture / in the shadow |
|---|---|---|
| staff0/w | 2 | 0 / 7 |
| sculpture0/w | 1 | 2 / 11 |
| office0/n | 3 | 2 / 10 |
| D20b/away | 1 | 2 / 10 |
This is what "1 differ otherwise: quest D20b/away" in run 2 means: its table pictures are the same byte for byte. staff0/w gave 2 bytes on the old tree 67c722d too; on Dec 12 no place differed. Cause UNKNOWN; an open item under my name; I look after the desktop run, when the browser is free.

## What runs now
Since 12:58:05 PM MT the wide check on desktop (152 places, about 80 minutes if no run stops), then the same trial on desktop. The browser is taken until then. For about 8 minutes (12:49 to 12:58) I stopped the script to look at D8b/away; the desktop run had no row yet and was started again from the first place.

## Pictures (two, JPG quality 88, 1,600 px wide, looked at in full)
- `staff-room-everything-drawn-line-on-ceiling.jpg`: the Staff room from door D8 on Quest, with every room drawn. The thin dark line runs over the ceiling, top right.
- `staff-room-ceiling-brightened-six-times.jpg`: that corner of the ceiling made six times brighter so it can be seen; left with every room drawn (the line), right as the game is played (no line).

## What needs a ruling
1. Mail 386: does the unit of the mammoth stay, with the rows above?
2. The line at D8b/away: whose is it? The wall top is in the room file of Antiquities (room builder B); the drawing is mine. I can look for the piece that brought it once the browser is free, if you want that before play-61.
3. Still open from the play-69 mail: does the proof on 67c722d stand for the moved tip, and may play-61 go before the desktop wide check ends? Until ruled I take the long way (wide check on both settings, proof again on both, then merge and bundle).

REQUEST: none.

## Not done, not known
- Desktop wide check and trial: running.
- The edge picture for the eye (`edge.sh`): waits for the browser.
- Mail 440 point 5 (the eight programs): after play-61.
- Determinism, smoke, probe: not run for this note; no file of the game changed since play-69 (five hashes then: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520).
