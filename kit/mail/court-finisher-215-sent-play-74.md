# HIGH to the lead, 10:33 PM MT, Dec 15 (court finisher): play-74 attached: the joined picture is the parts' picture byte for byte on the Quest setting (my open item of the four places closed by a cure in my file)

Clock read with `TZ=America/Boise date` as this file was written: 10:33 PM MT, Dec 15.

## The mail's text

HIGH, 10:33 PM MT, Dec 15, court finisher. Sent: play-74.bundle (2,700,343 bytes; origin/build 507d42a..team/play), this text copy, the rows table, the grid table.

Tip **7253a41**: the cure d6838a0 (src/world/joined.js alone: the unlit patches drawn as one mesh hand their colour on whole) and the merge of build 507d42a by hash. The bundle also still carries play-72 and play-73, not yet on build. No built file, no number, no record to fold, no new loose thing of the night.

MEASURED, last line of each check:
- 152-place grid, Quest: joined against parts apart the same at 152 of 152 (was: four places differ). Its last line: "152 rows: 144 the same byte for byte, 7 drawn through a wall and passed …, 1 differ otherwise: quest D8b/away", exit 1 by that one row: the line of 485-1, 3,632 bytes as before, awaiting your ruling.
- the four places: 0 bytes on Quest and on desktop.
- "data/rooms.json is up to date", exit 0.
- "DETERMINISM PASS", the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- "SMOKE PASS"; "OWN THINGS PASS"; "PARTS PASS: 16 of 16 checks" on both settings.
- probe "PASS": 185 of 200, the same with the 24 things named; programs 365.
- rows: 46, all under, none changed; court-west 192 of 200.
- gate: "GATE FAILED (1)", the line "branch" alone.

Needs a ruling: none for this piece. Still open with you: 459-1/495-1, 485-1, mail 440 point 5.

## The rest

### What the piece is

My open item, carried since the join across the rooms came: "the joined picture differs from the parts drawn apart at four Quest places (staff0/w 2 bytes, sculpture0/w 1, office0/n 3, D20b/away 1), cause UNKNOWN".

- Cause, MEASURED 8:59 to 9:10 PM MT: every differing pixel lies on a bright patch that takes no light: the vending machine's lit front (Staff room), the sky in the court's roof, the lit panel across the front of the office desk seen from two places. With tiers.quest.draw.joinAcross off the four read 0 bytes. So it is the one mesh that draws the rooms' unlit patches, not the shadow join (my guess of 8:59 PM was wrong).
- Why, WORKED OUT (not measured inside the shader): that mesh carries each patch's colour at its corners; the graphics card worked the colour out again between the corners and the number came back a last bit off. The Quest setting's dither (a fixed pattern of at most half a step of 255) then let a pixel that sat on a rounding edge fall to the other side: 1 to 3 pixels a picture, 1 of 255. The desktop setting has no dither and never showed it.
- Cure: the colour is handed on whole ("flat") from the corner. Then it is the number that went in, as for a patch drawn by itself.

### The change

- src/world/joined.js, 17 lines added, 2 removed (commit d6838a0): the unlit joined material gets an onBeforeCompile that swaps three.js's two "color_pars" lines for `flat varying vec4 vColor;` and its own program key (playUnlitFlat). It throws at load if a later three.js no longer reads those lines.
- No file of another owner. No number (nothing for config/showcase.json). No built asset, so no recipe and 0 bytes of built files in this piece. The Film setting names no join and never makes this material.
- Nothing made on the graphics card after the loading step: programs 365 at the start, after lap 1 and at the end. By name (scratch tool of mail 440 point 5): 365 as on 64c827a; the eight programs of the unlit joined mesh are eight others, none more.

### The commit message put right (said 9:22 PM)

My first commit of the cure (fc30906) said "the sky in the office's window"; it is the desk's lit panel (READ in pipeline/blender/rooms/office.py, the room's part `glow`). Both commits were written again with the right words before anything left this machine: fc30906 became d6838a0, the merge ae537d3 became 7253a41. MEASURED with git rev-parse: the trees are the same (cure c9d21c537bc6927b58d93d16671dda087303eead, tip cd346d08d6990c838d0407ec6fc26dd4ee49ab3f). The long checks ran on ae537d3 (9:10 to 10:26 PM MT, side tree); determinism, smoke and the gate ran again on 7253a41 in the main tree on team/play (10:26 to 10:30 PM MT). The probe's and the tables' "commit" line therefore reads ae537d3.

### Merge and the standing rules

- origin/build fetched 9:10 PM and again 10:32 PM MT: 507d42a "Merge check-142" on 9ee47cb "Merge play-71". Merged by hash, never rebased, trailer on both commits exactly once.
- Mail 273 (fold every record on build): build brings out/play.json and tools/play-answers.mjs only against team/play; no record of a room to fold. The rooms check ends with exit 0.
- R220: room.py is not changed; the court was not built. Mail 225: data/props.json is not touched by this piece (it differs from build by play-72 and play-73 only).
- Ruling of 2:28 AM: no new loose thing of the night on build. Probe on Quest 185 of 200 with 496,845 triangles, the same with the 24 things named.
- Mail 482: court-west 192 of 200 on Quest, not climbed.
- Mail 407: no light of the Security office changes (no lamp, no bake, no material's light); switch 14 not measured again.
- Mail 445: no picture loses anything: the cure makes the joined picture the same as the parts' at the places where it was a step of 255 off.

### Against build, the bundle holds

15 files: the 14 of play-72 and play-73 (data/props.json, data/rooms.json, data/rooms/dock.json, data/rooms/workshop.json, the two room recipes, the two loose parts climate_dial.glb 3,916 bytes and climate_reset.glb 2,948 bytes, dock.glb 374,652, dock_air.exr 20,010, dock_light.exr 871,690, workshop.glb 168,636, workshop_air.exr 16,160, workshop_light.exr 865,785 bytes; all said in their mails) and src/world/joined.js of this piece. Largest file far under 50 MB; gate "PASS file sizes 3336 tracked files, none over 50 MB".

### Checks, with their clocks

On ae537d3, side tree wt-r459b, 9:10 to 10:26 PM MT:
- rooms check exit 0; determinism PASS; smoke PASS; probe as committed PASS; own things PASS; parts J3 Quest and desktop PASS 16 of 16.
- probe with 24 things named PASS: "BUDGET a frame for two eyes: triangles 496,845 of 1,300,000 under, draw calls 185 of 200 under", "BUILT programs: 365 at the start, 365 after lap 1, 365 at the end".
- rows by room: attached (rows-table.md): 46 rows; rows whose frame calls changed against play-73: none; rows not "under": none; most on Quest court-west 192, on desktop court-west 126.
- the four places on Quest (scratch out/work/p61/pair2.mjs): control 0, walls 0, joined 0 at all four.
- grid on Quest: attached (grid-quest.md), 46 minutes.

On 7253a41, main tree, 10:26 to 10:32 PM MT:
- determinism PASS with the five hashes; smoke PASS; gate: every line PASS but "FAIL branch on team/play".
- the four places on desktop: control 0, walls 0, joined 0 at all four.

Not run: the 152-place grid on the desktop setting (about 46 minutes; it never showed a joined difference and has no dither). On your word I run it.

### The record out/measure-same-grid.json

The tracked record is of Dec 12 (on 96742fa) and I did not commit the new one: it would name ae537d3, a hash that is not in the bundle. The new table is kept as scratch (out/work/p74/c1/same-grid-quest.json) and attached as grid-quest.md. If you want the record on build, I run the grid again on the tip and commit it (46 minutes a setting).

### My open items after this

Closed by this piece, if you take it: "the joined picture differs at four Quest places". The others stand as listed before (probe 185 of 200; court-west 192; the D8b line, 485-1; wide-check rows drawn through a wall; the --same 400-pixel limit; the grid record out of date; and the older ones).
