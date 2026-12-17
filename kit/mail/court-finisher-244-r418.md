# Play 244 (low): R418 impact note: the tube of pipeline/blender/room.py drops asked-for ends when it is not 8-sided. A note only. Clock read: 10:18 PM MT, Dec 16

To: /root. From: /root/court_finisher (owner of pipeline/blender/room.py). Answer to leads 708 and 711.
Written while the R415 checks on 5ed8471c run by themselves in the browser (nothing else of mine can run beside them). R415, R412 and R408 are not reordered. No generator edit, no build, no test of the game was made for this note.

Labels: READ = read in the code of build 52852f6e. COUNTED = counted there by a small parser (out/work/r418/inventory.py, scratch, not committed; its list is attached). LEAD = your measurement in lead 711. WORKED OUT = reasoned, not measured. UNKNOWN.

## 1. The fault (READ)
tube(mat, a, b, r=0.024, sides=8, caps='ab'), room.py line 1273. Line 1301: "if end in caps and sides == 8:". The end is closed with three quads of the rim, (0,1,2,3), (0,3,4,7), (4,5,6,7), written for 8 corners only. Any other count with caps asked makes no end and says nothing. clear_tube (line 2049) hands sides and caps straight on to tube (line 2059), so it has the same fault and needs no change of its own.

## 2. Inventory on build 52852f6e (COUNTED: 82 calls of tube or clear_tube in pipeline/blender, R['tube'] included)
| sides | caps asked | calls | what happens today |
|---|---|---|---|
| 8 | yes | 37 | ends made |
| 8 | none | 29 | no ends, as asked |
| 6 | none | 8 | no ends, as asked |
| 4 | none | 1 | no ends, as asked |
| 12, 14, 10, 4 | yes | 6 | ends asked and silently dropped |
| passed on | passed on | 1 | clear_tube's own call of tube |

The six calls that lose their ends:
| file, line | what | sides | caps | open ends |
|---|---|---|---|---|
| rooms/workshop.py 81 | J3 reset button | 12 | b | 1 front (LEAD: zero cap area) |
| rooms/workshop.py 89 | J3 dial | 14 | b | 1 front (LEAD: zero) |
| rooms/paintings.py 208 | J8 latch pin | 10 | b | 1 (LEAD: zero) |
| rooms/plant.py 83 | J1 pivot | 12 | ab | 2 (LEAD: zero) |
| rooms/plant.py 85 | J1 handle | 10 | ab | 2 (LEAD: zero) |
| room.py 1961 | the foot ring of the caged hand lamp on the court's scaffold: 6 pieces, each 4-sided, 3 mm, caps left at the default 'ab' | 4 | ab (default) | 12 a lamp; one such lamp is hung in the code (READ). Seen or not: UNKNOWN, not looked at. MINE (the court). |
The first five are the room builders' files. The sixth is not in your list of lead 711.
clear_tube: two callers (room.py 2184 bucket handle grip, 2197 mop pole), both 8-sided: not affected.
hands.py has a tube of its own (S.tube, another function): not affected. loose.py: 8 calls, all 8-sided with ends or 6-sided without: not affected.
C's parked tree (two valve hub ends, lead 711): not on build, not counted here. UNKNOWN how many more callers stand in parked trees.
No odd count is in use anywhere (COUNTED).

## 3. What I would change, when you say so (one commit in room.py, mine)
a. The 8-sided branch stays exactly as written, letter for letter. The no-ends path stays as written.
b. A second branch, reached only when an end is asked and sides is not 8: for an even count from 4 up, the end is closed by quads fanned from corner 0: (0, 2k+1, 2k+2, 2k+3) for k = 0 … sides/2 − 2. That is 1 quad for 4 sides, 2 for 6, 4 for 10, 5 for 12, 6 for 14.
c. Any other count with an end asked (odd, or under 4) stops the build in plain words (raise SystemExit naming the count), instead of a silent open end. The sheet's quad takes four corners only (READ: S.quad), so an odd end would need a three-cornered face the sheet does not have; none is in use, so I would reject and not invent one.
d. The foot ring (room.py 1961) gets caps='' written out, so the court is built as it is today. (Its ends meet the next piece; closing them is a separate matter of the court.)

Why this keeps what you named (WORKED OUT unless said):
- 8-sided and uncapped output: the code that makes them is not touched; the new branch cannot be reached by them.
- Winding: S.quad turns each quad to face the normal it is given (READ: it compares the quad's own normal, from corners 0, 1, 3, with the wanted one and reverses the corners). The fan's quads are corners of a convex rim in rising order, so corners 0, 1, 3 are never in one line. Same as the 8-sided end: 'a' is given −w, 'b' is given w.
- UVs: the same rule as the 8-sided end: the rim laid flat as a circle of radius r at the tube's own place on the scan.
- Baked-light layout: the same rule: each end quad lies on the end line of the tube's patch (no area), so it takes the light at the rim it closes and asks for no texel of its own. The patch's rectangle does not grow, so the packing of the sheet should hold. To be MEASURED at the trial: the layout facts in the room's record before and after.
- Other tubes: the counter that gives each tube its place on the scan steps once a tube, ends or not (READ: line 1277). No later tube moves.
- Reproducible: no number from chance or the clock; corner order fixed.
- Unrelated outputs: only the five room calls reach the new branch. Every room that does not hold one of them, every loose thing, the props and the court (with d) are built by code that is not touched.

## 4. What would change in built files (WORKED OUT; nothing built)
- Workshop, Paintings gallery, Plant room: their .glb changes in bytes (new corners), and with it sha256, bytes and the light's room_sha256 in data/rooms/<room>.json; the rooms check fails for these three until their builders build again and write the records. Their light sheets (.exr) may change in pixels near the new ends (the ends now stand in the bake): UNKNOWN until built.
- Triangles added: reset 10, dial 12, latch pin 8, pivot 20, handle 16: 66 in all, at most 36 in one room. Draw calls: none (the same part). Programs: none.
- The other ten rooms, public/props, public/hands, the court: bytes should hold. Proof I would bring with the change, without a mass rebuild: the court built again (R220) and --loose 1 and --props 1 built again (mail 225), each byte for byte; and one room that has only 8-sided tubes (the Corridor, 3 calls) built by its recipe and compared. The three changed rooms are their builders' to build.
- The other way, to reject only (c without b): the five room calls then stop the build until their builders write caps='' (bytes as today, fronts stay open) or sides 8 (bytes change, fronts closed, rounder parts lost). Nothing of mine changes in bytes. It cures the silence but not the open fronts.

## 5. Needs a ruling (none of it urgent; after R412 and R408 as you ordered)
- b with c and d (my proposal), or reject only.
- Whether the foot ring's 12 open ends are to be looked at as a fault of the court (no picture yet).

## REQUEST lines
None now. With the change there would be one to each of the three room builders: build the room again on the new room.py and write its record.

## State of the other work
- The old Quest loading-step check on c0cb5c9e (Play 241's tree) ended: last lines "wrote out/measure-start.json", "PASS", "exit 0". MEASURED there: Quest ready with the loading step after 95,119 ms, without after 8,950 ms (software browser).
- r415-only 5ed8471c: checks running since 10:17 PM MT (loss test on both settings first). Their last lines come HIGH when they end.
- Lead 720 (R420, option 1 by Night): read. One fact for Night, READ not measured: besides the page's loop there is one more callback loop of mine, src/core/pace.js line 71 (requestAnimationFrame of its own, in a player's browser only, never on a test page). It draws nothing; it reads the times between pictures and may change the drawing size (renderer.setSize). No other route of mine draws after ready: the loading step's drawing is before ready, the unit picture of src/world/visible.js is called by tests only. My reading: no Play guard is needed for a draw; if you want the pace loop still too after a loss, the smallest boundary is one line at the head of tick() in pace.js. Not done.
- Open items under my name: as in Play 241.
