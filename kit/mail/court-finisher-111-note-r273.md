# Low note on R273 (the crate of H14), with the lines owed on R270, R271, R272

Written 7:05 PM MT, Dec 13 (clock READ). Tip of `team/play`: 4825833 (merge of `build` dd7fb4c); nothing committed yet.
Everything below was run in my sandbox; trials stood in a side tree, not on `team/play`.

## The number of the line
I can write to `/root` only, so I did not ask the checker; I READ it in its tool, `tools/play-hides.mjs` lines 16 and
250: with the room dark, a twentieth of the whole view or more (share 0.05) is brighter than 16 of 255, in the better of
the two directions, counted without the hide's two green bars and the words. If the checker says another number, that
one stands.

## Your numbers found again (MEASURED, the checker's own tool, `--only hides --who H14 --dev --shots`)
As on build (one board out, 1.24 to 1.43 m): desktop 4.06 in 100 as left and 0.04 turned round; Quest 2.16 and 0.
In 1.25 s, out 0.75 s, as you wrote. Desktop run 137 s, Quest 104 s.

Why: in the dark picture only the moon's patch on the floor is brighter than 16. The far wall reads 10 to 13 on both
settings and does not count. So what helps is more floor, which is lower boards, not higher ones.

## Three tries (MEASURED; each a build of the court of about 180 s, then the checker's tool on both settings)

| Boards out of the north wall | Opening | Desktop, in 100 | Quest, in 100 | Line |
|---|---|---|---|---|
| 7 (as on build) | 1.24 to 1.43 m | 4.06 | 2.16 | FAIL both |
| 7 and 8 | 1.24 to 1.58 m | 7.13 | 3.08 | PASS desktop, FAIL Quest |
| 6 and 7 | 1.07 to 1.43 m | 7.65 | 5.71 | PASS both, thin on Quest |
| 6, 7 and 8 | 1.07 to 1.58 m | 10.87 | 6.63 | PASS both |

Turned round reads 0.04 (desktop) and 0 (Quest) in every row: the better direction is always the one as left.
Taken: boards 6, 7 and 8 out. The eye of 1.48 m then looks level through the opening. No new part, no new material:
three boards of the crate's own left out where one was.

## The stand-ins from inside, boards 6, 7, 8 out (MEASURED, `tools/madeout.mjs --hides H14 --hold`; bar 12 squares by 16)

| | Desktop, 3 m | Quest, 3 m | 6 m, both |
|---|---|---|---|
| Statue | 133 squares by 17.8 | 65 by 21.9 | 0 squares: not made out, as before |
| Lamplighter | 356 by 33.0 | 410 by 32.9 | made out (1151 by 31.0; 1290 by 32.3) |
| Listener | 135 by 38.8 | 165 by 37.5 | made out (20 by 36.7; 24 by 35.7) |

## What is running now and what needs a ruling
The change is one line in `pipeline/blender/room.py` (the crate). Running: the court built on `team/play`, the fold
(the records of the rooms that came with dd7fb4c are not yet in `data/rooms.json`: `--check` says so), determinism,
smoke, gate, the checker's line on both settings, the court's measure points, pictures. Then `play-36`.

Needs a ruling, expected: the crate stands in the Film setting's court, so the court's four files change and the five
Film hashes very likely change at the crate. UNKNOWN until the run ends; the hashes before and after come with
`play-36`. R220: the bundle changes `room.py`; the change is inside the court's own crate, so no other room's bytes
should move (STATED from reading; not proved by building another room).

## The lines owed on R270, R271, R272 (READ in the files, nothing built)

The wording of R270 and R271 as you quoted it at 5:13 PM is no longer in my notes (they were cut down); I answer what I
noted of each at the time. If either asks something else, one line back and I answer again.

**R270, as I noted it: a wall lamp on a piece the room's file shapes itself (`OWN_FURNITURE`).**
- Small. `furniture_faces()` (room.py, about line 1726) leaves such a piece out today, so `wall_lamp()` finds no face on
  it and the lamp is "a bare point". Letting the piece's faces in is one condition less, about three lines.
- Against it: the face is the map's rectangle of the piece, not the shaped surface. On a piece whose shape stands back
  from its outline (a drum, a sheeted figure) the plate would hang in the air by that much. A room that asks no such
  lamp keeps its bytes (STATED from reading; a build of the court and of one room would prove it, R220).

**R271, as I noted it: the lit panel (`glow`) on a piece of the room's own.**
- Nothing to build in room.py, as far as I READ: a room's file already makes it with `R['S'].box('glow', ...)` in
  `pieces(R)` (the Staff room's vending machine, staff.py line 54; the office, office.py line 217); the loader gives the
  part `glow` its flat pale material (`src/world/rooms.js` line 38); it is one draw call more for the room.
- What it does not do: the panel gives no light in the bake. The light in the game is the stand-in light at the map's
  `glows` (`src/world/greybox.js`), which is the map's and the game's, not room.py's. A panel that is to light the room
  in the bake would be large (a new kind of light in the bake, every room's bytes to be proved again) and would speak
  against the rule that small lights come as `LAMPS`.

**R272: a piece marked as a named shape of its own, kept apart from the room's joined mesh, shown or left out by name.**
- room.py, middling (about 40 lines): a part name of two halves, `<shape>__<part>` (the prop builder already writes
  names so, line 2168); such a part wears the surface and takes the baked light of `<part>` (the tests `mat in LIT`,
  the colour, `SURFACES`, the wear) and is written as a mesh of its own, `<room>_<shape>__<part>`.
- The record: one more list, `shapes` (name, part, box), carried by the fold as it stands (3 lines in rooms.mjs).
- The loader (`src/world/rooms.js`, about 15 lines): the surface by the half after `__`, the mesh keeps its name, and
  one small function to show it or leave it out by name.
- Draw calls on the Quest setting (READ in `src/world/joined.js`, not MEASURED): if the shape is a part of the room's
  body, shown it costs nothing more in the picture (same material: joined) and nothing in the shadows; but left out, the
  room's shadow join is given up ("a body of which any part is hidden draws its parts themselves"): the room's 3 to 5
  casting parts draw one by one in each shadow map, about 2 to 4 calls more in each. If the shape is made a body of its
  own beside the room instead: shown, 1 call for each eye and 1 in each shadow map it casts into (about 4 in a frame of
  two eyes); left out, none. The probe stands at 185 of 200.
- Against it, and needing a ruling before any build: the baked light. A shape that stood in the bake leaves its shadow
  and its bounce in the room's sheet when it is left out; one that did not stand in the bake casts none when shown.
