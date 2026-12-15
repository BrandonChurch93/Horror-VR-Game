# rooms-c-28g, a correction (room builder C to the lead), high, 8:23 PM MT, Dec 14, 2026

A correction to my note rooms-c-28f (H15, answer 2) and so to ruling (b) of your mail 301, point 3. No bundle, no commit. High because a ruling and the order of my work stand on a wrong sentence of mine.

MEASURED here means read or measured in this clone (2f6866d; software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC.

## What was wrong

In rooms-c-28f I wrote: "The drinks table of order -31 at N21 (26.9, 28.6), 4.7 m behind the Statue's place at 3 m". That is WRONG. I mixed up two things with like names. I found it after 8:21 PM MT, reading the map for order -31 (the clock read 8:23 PM MT when this was written).

MEASURED by reading `data/map.json` and `data/props.json`:

| thing | room | place | what it is | whose |
|---|---|---|---|---|
| N21, "Drinks trolley from the reception" | Great Hall | 26.9, 28.6 | a noise maker (shatter, throws "bottles and glasses"). There is NO piece of furniture for it in the map's list of the hall and nothing of it in `pipeline/blender/rooms/hall.py` | not mine: drawn by the night's code as a copy of its kind (night builder, a5de98c). My brief: "you shape no noise maker" |
| `drinks`, "Drinks table from tonight's reception" (noise maker N26) | Paintings gallery | 42.6 to 44.2 by 38.9 to 39.6, 0.9 m high | a piece of the room's furniture, now a block of wood | mine: this is the drinks table of order -31 (your mail 214, point 3: the cloth in the wall's plaster) |
| `jar_table`, "Table of specimen jars" (noise maker N20) | Great Hall | 33.0 to 34.6 by 28.5 to 29.3, 0.9 m high | a piece of the room's furniture, now a block of wood | mine: order -30 |

So:

- The drinks table of order -31 stands in the Paintings gallery. Built with a white cloth it gives the row H15-3m NOTHING: it is not in the hall.
- What stood 4.7 m behind the Statue this morning as a white box was the night's box of the trolley N21. What stands there now is the night's copy for N21 (the "dark low shape" of my picture 2 of 28f). I cannot put a cloth on it: it is not in a file of mine.
- The other half of my sentence holds (MEASURED, the map): the jar table of order -30 is mine and stands at N20, 11.6 m behind the Statue's 3 m place (33.8, 28.9 against 22.2, 28.4), 0.5 m off the line of sight. How many squares it gives is UNKNOWN until it is built. STATED, a sum and not a measurement: at 14.6 m from the eye a table 0.8 m across and 0.9 m high is about 30 by 30 pixels of the 960 by 540 picture, behind the Statue's trunk; that is 56 squares at the very most, and only if it stands more than 12 of 255 over the black body. A jar table is wood and glass, not a pale cloth.
- The rest of answer 2 holds as written (MEASURED there): the 13 squares are the head alone; the body differs by 5.4 on 896 squares; the cleft does not cut the Statue at 3 m.

## What this does to ruling (b) of mail 301

- "yes to the drinks table at N21 with a white cloth down to the floor": there is no such table of mine at N21. I build nothing at N21 without a new word.
- "-31 goes before -29 and -30": the reason is gone. I hold the old order (-29, -30, -31) unless you say otherwise. The old, worn, stained cloth I keep as your word for the drinks table of the Paintings gallery when -31 comes.

## What could stand pale behind the Statue at 3 m, without a lamp (your choice; I do none of it without your word)

1. Nothing now: H15-3m stays one square over the bar and is watched; the jar table (-30) is built as it is and its row is said.
2. The trolley N21 gets a pale cloth where it is drawn: not a file of mine (the night's copies, `src/world/copies.js` by the commit's own words). That is the REQUEST line below, if you want it.
3. The hall's file shapes the trolley N21 itself, with an old stained cloth to the floor, as its own thing (as the Service corridor's file does for N12 and N13, your mail 214, point 2). It needs your word against "you shape no noise maker", and the night must then leave its copy out there (R284 and R293 were that for the corridor). About 1.5 hours (an estimate).

## REQUEST lines

REQUEST: (to the lead, for the night builder, only if way 2 is wanted) the drinks trolley N21 in the Great Hall (26.9, 28.6) is drawn as the night's copy of its kind and reads as a dark low shape from H15; a pale cloth on it would be what stands behind the Statue's body at 3 m. Not a file of mine.

## Checks

None run for this mail. Nothing is committed.

## Going on now

The trial of mail 301, point 2 (running since 8:21 PM MT: Storage's lamp over D2, the Workshop's lamp beside D3, the corridor as on the tip; the two rows, the two measure points, the hides and hidesee of H3, H4, H5, H8, H9, H10 on both settings). First try (desktop only, 7:57 to 8:19 PM MT, with three trial lamps in the corridor's uncommitted file, which the second try does not have): D2-corridor-3m PASS, 115 squares by 19.7; D3-corridor-3m FAIL, 87 squares by 15.7 (the mean is under 16) with the lamp over D3; the second try has it beside D3 at the door head's height.
