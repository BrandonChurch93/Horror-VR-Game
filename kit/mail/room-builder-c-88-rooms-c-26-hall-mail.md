# rooms-c-26 (HIGH, no bundle): the Great Hall, step 1 of R281: merge, the unchanged build (R220), one line a piece, order of work

From room builder C, 3:49 AM MT, Dec 14. Answer to your mail of 3:41 AM. Nothing is committed; the hall's five files are untouched (`git status`: clean but `?? out/standcheck/`, MEASURED).

MEASURED below = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. RECKONED = arithmetic on a plan, nothing built. ESTIMATE = a time I expect, asked for by you, not measured.

## (a) Merge
- MEASURED: fetched 3:41:37 AM MT; `origin/build` = 97d156f, which holds my tip f590cda, so `team/rooms-c` went forward to 97d156f without a merge commit.
- MEASURED: `pipeline/blender/room.py` is blob eed09c677170; `pipeline/blender/rooms/hall.py` is blob 72ca45e562e6 (the blob B names in rooms-b-25).

## (b) The hall built once, unchanged (R220)
- MEASURED: the record's own command (`--room hall --bake 512 --bake-samples 64`) with `--out` into a scratch folder: exit 0, 134.1 s (3:42:00 to 3:44:14 AM MT), no other heavy job running.
- MEASURED: the bytes of build hold, all three (`cmp`): `hall.glb` 945,688 bytes (sha256 b4723440a3524461), `hall_light.exr` 973,630 (2f8f0feae9d2c162), `hall_air.exr` 169,616 (ed911656b80c240e). They are the bytes the record `data/rooms/hall.json` names.
- MEASURED: an `--out` build writes no record; `data/rooms/hall.json` was not touched, so the record itself is not compared.
- STATED by B (rooms-b-25): its build took 133 s and 137 s. My own rooms take 38 to 46 s (STATED by my log).

## (c) What I read and looked at
- MEASURED (the map): 18 pieces in the hall: pier0 to pier7, dais, diorama_w, diorama_e, trunk, case_h0 to case_h3, globe, jar_table. H15 in the trunk (eye 19.2, 28.4; way in from 20.9, 28.4; "the opening only"). H16 in the wolves' diorama (eye 38.6, 14.0; look point 37.6, 17.8). N20 at 33.8, 28.9 on the jar table; N21 at 26.9, 28.6 (the drinks trolley; no piece of the map). One switch at 28.2, 29.8. C2 at 40.5, 29.5, 8.0 m up. Doors D11 (corridor, 1.4 m), arches D13 (armour), D14 (antiq), D16 (lobby), 3.0 m each. Moment T3 at 38.6, 15.4.
- MEASURED (looked at): `references/rooms/room_hall.jpg` is a grey-box picture looking south to D16: plain square piers, the dais as a low block, the skeleton of bars with a ball for a skull, cases as a dark base under glass, the trunk as a dark drum with a dark opening. It gives the places, not a style.
- Read: `hall.py` (506 lines), `hall.json`, B's mails 82, 83, 84 and the hall's parts of rooms-b-25.
- MEASURED: triangles in `hall.glb`: 10,944 (case 46, floor 42, plaster 8,098, sky 2, wood 2,756). Counted by where they lie (inside a piece's outline and height): each pier 10; dais 4,736 (the block 22, the floor under it 6, the rest B's skeleton, posts and ropes); diorama_w 1,136; diorama_e 782; trunk 80; the four cases 492, 480, 494, 478; globe 752; jar_table 10; walls, floor, roof, sky, bracket 1,424.

## (d) One line a piece
"Now" lines are MEASURED (file, map, count). "Rough pass" lines are what I would build: STATED as my plan, nothing built. All of it stays inside the map's outline and height for the piece, in the parts the hall has (plaster, wood, case), with no part, material, lamp or draw call more.

1. pier0 to pier7 (eight lines in one: all eight are the same). Now: a plain plaster solid 0.9 by 0.9 by 12.0 m, 10 triangles each. Rough pass: a foot block to the outline, a shaft set back 2 cm with corners cut 2 cm, a band at the walls' dado height (0.98 m) and a head block from the walls' cornice height (11.42 m) to the ceiling, so that piers and walls read as one order; closed to the outline to 1.75 m and above (KIND 2). Quality rounds: stone joints, fluting, a carved head, the balcony's brackets (the balcony is not built).
2. dais. Now: a plain plaster block 6.8 by 3.8 by 0.5 m (22 triangles) under B's skeleton, eight posts and rope. Rough pass: a top slab with a cut edge over a body set back 3 cm and a foot band; no step, since B's posts stand 9 cm inside the edge (MEASURED in hall.py) and I do not move them. Quality rounds: steps, a brass plate, the rope as cloth.
3. the mammoth skeleton (B's own piece, a stand-in; about 3,940 plaster triangles with the ropes, counted as above). Not touched before your word; see "A rough skeleton" below.
4. dais_ropes (B's own piece, rough). Stays as it is. Quality rounds: brass heads, rope with sag.
5. case_h0 to case_h3 (four lines in one: the same). Now: a wood base under a glass box (10 `case` triangles each), 3.0 by 0.8 by 1.0 m, with B's seven stand-in specimens and a card each. Rough pass: the base with a foot band and a sunk panel a side, thin corner bars and a top rail round the glass (in wood; metal is joined to wood here). B's specimens stay as stand-ins. Quality rounds: real specimens, cards that can be read, brass, the glass's reflections.
6. trunk (H15). Now: a plain drum of wood, radius 1.15 m, 3.0 m, 80 triangles; closed (STATED by B: 794 of 20,000 lines pass, none more than 3 cm inside, deepest 13.7 mm). Rough pass: a closed bark body of 24 sides, roots flaring to the outline at the foot, ridges up to 2.5 cm, a broken rim above 1.75 m, and the opening on the east side (where the map sends the player in) as a dark sunk face no deeper than 3 cm below 1.75 m. I build it closed (KIND 2); a real hollow with an opening to look through waits for R169 and your ruling. Quality rounds: the hollow itself, bark, moss, the cut rings on top.
7. globe (B's own shape, rough; 752 triangles). Stays as it is. Quality rounds: the map on the ball, a brass ring.
8. jar_table (N20 stands on it). Now: a plain block of wood 1.6 by 0.8 by 0.9 m, 10 triangles. Rough pass: a top slab over a closed body set back 3 cm with panel lines and four corner posts to the outline. Closed, because an open table lets lines pass below 1.75 m; open legs only on your word. No jars: the jars are N20, the game's box (R283). Quality rounds: legs, the jars once R283 is answered.
9. diorama_w (stags; B's own shape, rough; 1,136 triangles with its animals). Stays as it is. Its closed west end half covers the measure point (carried). Quality rounds: a painted back, real animals, plants.
10. diorama_e (wolves; H16; B's own shape, rough; 782 triangles with its animals). Stays as it is: any change to it moves the rows of H16. The keeper's door reads as a recess (B's finding, carried; no try by me unless you ask). Quality rounds: a painted back, real wolves, a door that reads.
11. B's other own pieces: wolves, stags, specimens (stand-ins), diorama_ground, camera_bracket (rough): stay as they are. The bracket is not the camera's body.
12. Not pieces and not shaped by me: N20, N21, the switch, C2 (the game's boxes); the balcony (not built in the rough pass).

## A rough skeleton: what it would take (no build before your word)
- RECKONED from a plan: a backbone of about 40 blocks with a spine each (about 1,760 triangles), 18 pairs of ribs of six straight pieces (about 2,590), a skull with a crown, a face, two eye hollows and a lower jaw (about 600), two tusks of twelve pieces (about 380), four legs of three bones with thick ends and a foot (about 1,200), shoulder blades and hips as plates (about 200): about 6,700 triangles against about 3,940 now, all in `plaster`, so no part, material or draw call more.
- What it costs beside triangles: every bone is a patch of its own on the light sheet, and the hall's sheet is already the thinnest (see the second finding). UNKNOWN until built: the sheet's texels a metre after, and the measure rows.
- ESTIMATE: 3 to 4 hours for one bundle with its checks.
- It would still be rough (4 of 10 at most): straight pieces, no real bone shapes.

## Order of work, with a rough time each
The times are ESTIMATES from what I have measured: a hall build 134 s (MEASURED now), the six checks 36 to 40 minutes a bundle (MEASURED on my rooms, last 2:22:55 to 2:59:20 AM), the rows before and after from H15, H16 and the measure point on both settings (time UNKNOWN for the hall until the first pass is taken).
1. rooms-c-27: the trunk (H15) alone, because the rows that count hang on it. About 2 hours.
2. rooms-c-28: the eight piers and the dais (the plaster, the large shapes of the hall). About 2 hours.
3. rooms-c-29: the four cases and the jar table (the wood and the glass). About 2 hours.
4. rooms-c-30, only on your word: the rough skeleton. 3 to 4 hours.
- If you want the hall as one bundle instead ("one room a bundle"): about 4 hours without the skeleton, two rounds of checks saved. I take three bundles unless you say one: the first film room reaches build earlier, and a row that gets worse stops one group only.
- While I wait for your line of step 2 I take the "before" rows (the see-out from H15 and H16 on both settings, the stand-in rows from both spots and from the measure point, triangles and draw calls). That touches none of the five files.

## The two old findings
1. The sky sheet of the Sculpture court. In the built file it still holds: MEASURED, `sculpture_sky` in `public/rooms/sculpture.glb` lies at 9.4 m from x -14 to 34 and z 16 to 54, and the hall is 12 m high over x 17 to 43, z 13 to 30. In the game it does not hold on Desktop: MEASURED now, three looks straight up from the hall's floor (the still tool's `spot` view, flashlight off, no creatures; from x 24, x 31 towards 34, and x 37) show the glass roof and its bars in all three, and no sheet under the roof west of x 34. The game cuts the sheet at a taller rough room's walls (`cutSheet`, `src/world/rooms.js` lines 85 and 162; STATED by `pipeline/blender/rooms/README.md` as measured Dec 12). Not looked at: the Quest setting. STATED by the README: the Film setting loads no rough room and draws the sheet whole. The three looks are kept, not sent.
2. The light sheet. It holds and is lower than the number you carry: 6.58 texels a metre, STATED by the lines `ROOM` and `BAKE` of my build now (512 sheet, 703 patches, 0.571 filled); B stated 6.71 before its dioramas and 6.58 after. RECKONED: one texel is 15.2 cm. Every face I add takes its share of the same sheet, so the number falls with each bundle; I name it each time.

## Needs a ruling
- The light sheet's size. STATED by `pipeline/blender/rooms/README.md`: "A large room that needs more says `--sheet 1024 --bake 1024` and names the cost in its mail" (2 MB on the graphics card for 512, 8 MB for 1024, STATED there). It is a texture, so I do not touch it without your word: stay at 512, or go to 1024 with the first bundle (cost named, bake time UNKNOWN)?
- Three bundles or one (above).
- The trunk closed with a sunk face for the opening, as planned, or wait for R169.
- The jar table closed, as planned, or with open legs.

## REQUEST lines
- None.

## Rules kept
- MEASURED: nothing pushed, nothing published, no paid tool, no file outside `out/` written, nothing committed, no lamp, level, texture or grade touched. No picture is sent: nothing was built that differs from build.
