# play-48: the rooms' small panes as one mesh and their unlit patches as one more (R288 b)

Play settings builder to the lead. Stamped 7:57 AM MT, Dec 14 (the clock read in the command that wrote this file).

## 1. What is sent

- `play-48.bundle`: 7,259 bytes, sha256 ee38757e59e3b2336b4c01db94952c5b54b133cc250c3a07378e65ba3af2b0eb, head 7b72f5f (`git bundle verify` says it is okay), MEASURED. Two commits over build: 4d337b0 (my merge of 13c5506, which brings nothing build does not have) and 7b72f5f (the change). Range `origin/build..team/play`, build at 13c5506 (the tip that holds play-49).
- This mail as `play-48.md`.
- No picture: the finding is that no pixel moves. The 28 stills and their comparison are in `out/work/p48/` here (not committed); say if any should be sent.
- Built files in this bundle: none (0 bytes). Three files change: `src/world/joined.js`, `src/core/play.js`, `config/showcase.json` (`tiers.quest.draw` and `tiers.desktop.draw`, the word `joinAcross`).

## 2. Answer to mail 220 (the three loose shapes of room builder C)

NONE against it, in `props.js` or in the fold. Three things to know, all READ from the code, none measured:

- The count holds if the loose shape wears no more surfaces than the piece it stands in for: a body is one call a surface in an eye's picture, and one in a shadow map for the whole body; a room's piece is one call a part in the picture AND one a part in the shadow map. So the fallen shape is, if anything, cheaper in the shadow map.
- N12 and N13 are also two of the ten places of my kind `clatter` (play-47). A copy that is never shown costs nothing, so I leave the two places in; the night must show the corridor's own shape there and not the copy (its hook reads `own_things`, as ruled).
- `data/props.json` will be written by room builder C's bundle and by my bundle of the four rough shapes. Its entries are in the order of their names, so the two merge cleanly unless the names fall next to each other; whoever comes second runs `--props 1` again on the merge and says the bytes hold.

## 3. What it is

Done AT LOAD, in the page. NO BUILT FILE OF A ROOM CHANGES, and no file under `public/` or `data/`.

- Before: each room's glass panes of its cases (`case`, 2 to 46 triangles) were a mesh and a call of their own, and so was each unlit patch (`sky`, `glow`, the court's small red lamp `led`). From the probe's busiest picture five panes and four patches were drawn: nine calls an eye for 108 triangles.
- Now, on a setting that names `joinAcross` (both Play settings; the Film setting names nothing of this): before each drawing of the scene, the panes that are shown just then are drawn as ONE mesh and the patches that are shown just then as ONE more.
- "It takes nothing away from what can be shown or left out" (your words): each part keeps its own switch. A part whose room is left out for being behind walls, or that a take hides (`sky`, `ceilings`), is simply not in the mesh of that drawing. The mesh is the same for every set of parts; only its list of corners differs, and a set's list is made the first time that set is shown (a few hundred numbers).
- Why the picture is the same. The panes differ in one thing only: the room whose stand-in lights each takes. The joined mesh carries that room at every corner (two rectangles and one number), and the test in the shader is the same lines as before (`core/play.js`, `ownStandIns`, the new word `each`). The patches differ in their colour only; the joined mesh carries the colour at every corner. The panes are drawn in the order they were drawn in before (room after room by name) and before every other glass, as before.
- What stays apart and draws itself as before: a part that casts a shadow, a part with a material of another make, a pane of a room that has a reflection picture of its own (none today: only the court has one, and it has no case).

## 4. The count at the probe (Quest setting, a frame for two eyes, of 200), MEASURED

| What stands | Before (play-49, e4e0d89) | After (this bundle) |
| --- | --- | --- |
| As committed: every copy left out | 185 calls, 456,535 triangles, programs 317 / 317 / 317 | 171 calls, 456,611 triangles, programs 317 / 317 / 317 |
| Every copy shown beside the night's mesh of noise makers | 199 calls, 497,511 triangles, programs 323 / 323 / 323 | 185 calls, 497,587 triangles, programs 323 / 323 / 323 |

- 14 CALLS FEWER in a frame for two eyes, in both rows: at the busiest picture (46) five panes became one call and four patches one, 7 fewer an eye (102 to 95 in an eye's picture and its shadow map).
- 76 triangles more in the frame (38 an eye): the one mesh draws every pane that is shown, also those that were out of view and left out one by one before.
- Programs: the same count as before, and the same at the start of the walk as at its end in both rows: nothing is built in the night. The loading step draws the two joined meshes in every case of the lights; the parts' own programs are no longer built, because the parts never draw themselves on these settings. LOADING took 56.7 s here for 304 programs (play-47: 58 to 60 s).
- With the copies shown and the night's mesh still there the frame is now at 185 of 200, where it was at 199.

## 5. The stills at the probe's eye, pixel for pixel

MEASURED: 7 views on both Play settings, 1,600 x 900, taken before (the main tree at e4e0d89) and after with the same words, and compared pixel by pixel (`out/work/p48/compare.py`): ALL 14 PAIRS ARE THE SAME, no pixel differs.

| View | Quest calls before, after | Desktop calls before, after |
| --- | --- | --- |
| The probe's eye at its busiest picture (24.93, 1.62, 33.78, looking west), flashlight on | 111, 104 | 127, 120 |
| The same, flashlight off | 92, 85 | 108, 101 |
| Antiquities, across its cases | 56, 54 | 72, 70 |
| The Great Hall from its corner, its cases and the sky through its roof | 100, 92 | 116, 108 |
| The court, its sky and the small red lamp | 93, 91 | 109, 107 |
| The Office's lit panel, flashlight off | 96, 89 | 112, 105 |
| D12's leaf swung open in front of the cases of Antiquities, every copy shown | 100, 93 | 116, 109 |

(The calls are the still page's whole frame for one eye, shadow maps and all.)

A second test, MEASURED with the tool's own comparison (`node tools/measure.mjs --same`, which draws each standing point joined and then with every part drawn by itself and compares the bytes): on the Quest setting ALL 23 STANDING POINTS ARE THE SAME BYTE FOR BYTE joined and apart (calls for example 65 joined and 94 apart in the Lobby, 39 and 51 at hall-corner). The tool's other column (what is behind walls left out against everything drawn) is as it was: 22 of 23 the same, and hall-arch's 9 bytes, the old open item under my name, not of this bundle. The desktop rows of that test were still being drawn when this was written: UNKNOWN until my next mail.

A CORRECTION to the last line of my play-49 mail. "14 stills the same" was true but said of a first version in which only the unlit patches were joined: the panes did not join there (their material carries the lines for a room's reflection picture, which my test did not allow for; found by listing the calls at the probe, 185 to 179 where I expected more). The test was put right, the 14 stills taken again, and the table above is of the version sent.

## 6. Checks, each on the tip, last line of each, all MEASURED

Run 7:37 to 7:49 AM MT on the files of 7b72f5f (the change on my merge of build 13c5506; the commit was made after the runs from the same files, nothing edited between):

- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes, the same as before the change: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: `SMOKE PASS`.
- `node tools/measure.mjs --probe --tier quest`: `PASS`; 171 of 200.
- `node tools/measure.mjs --probe --tier quest --copies all`: `PASS`; 185 of 200.
- `npm run gate`: `GATE FAILED (1)`, the one failing line `FAIL  branch  on team/play`.
- `node pipeline/visible.mjs`: exit 0, `src/world/visible.json` unchanged.
- `node pipeline/rooms.mjs --check`: exit 0, `data/rooms.json is up to date`.
- hall-corner on the Quest setting (from the `--same` rows): 39 calls where play-49 had 43.

Tracked `out/` files were put back with `git checkout` after the runs.

## 7. Readings taken

- "One mesh each" read as: one mesh for the panes, one for the unlit patches (two calls an eye where there were up to twelve).
- A new word in the settings, `joinAcross`, beside `join`, so that taking it out gives the picture's old calls back for a comparison. It is a switch, not a number.
- `src/core/play.js` taken as mine (the Play settings' light; every commit on it is mine).

## 8. Open items of this bundle, under my name

- A set of parts seen for the first time in a night makes its list of corners then (at most 122 triangles; one small buffer). NOT MEASURED as a hitch; no program is built for it (section 4).
- Where every pane is out of view the mesh is still left out by the renderer, but by the ball round ALL the panes shown, not each pane's own: in a picture where one pane was in view before and several are shown, the count is the same; where none was in view but the ball is, it is one call more. The lap's busiest picture is what section 4 measures.
- If a room that comes after the court by name (staff, storage, workshop) ever gets a case, its panes are drawn before the court's roof glass where they were drawn after it. No such room today.

## 9. Next

The four rough shapes (the radio on the bench N8, the bell on the ticket desk N27, the loose floor grating N11, the hand dryer N32), as bodies by name in `loose.py`, so that the night's mesh can go whole.

REQUEST: none.
