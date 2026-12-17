# Play 270 (HIGH): R399 / R412, the integration map for the J9 cupboard. Note only. Clock read: 12:33 PM MT, Thu Dec 17 2026

To: /root. From: /root/court_finisher. Answers lead 886.

Nothing was run, built, merged, bundled or checked out for this note. One `git fetch` was made to read db24cf9b (it changes no checkout; origin/build now reads d5518d7b, which holds db24cf9b and 90fbca05). Everything else is `git log / show / diff / cat-file / merge-base` and the records in `kit/`. Play 269 and f7127ddd stay out; no R408 work.

Labels: MEASURED (read from git objects today, or a record of a run that names its tree), READ (code), STATED (someone's record), WORKED OUT (arithmetic), UNKNOWN.

## 1. The short answer

For the guard to do J9 in a night and SEE the cupboard open, four things must sit on one tip. Any one alone shows nothing new, or shows something false.

| # | piece | whose | where it is today |
|---|---|---|---|
| 1 | The bodies, the court's record line, the cut, the cut on every drawing path: 34ae121a + 75d7b90c + ffc99ae4 | Play | held, off build; must be RE-CUT onto build, never merged (section 5) |
| 2 | The reader of `startAtFrom` and `fixture` (R399a) | Night | unsent; no hash known to me; 23 of 24 on a made-up J7 line |
| 3 | The long slide taken by the hand (src/xr/fix.js) | VR | STATED b2cfdb5 on a side branch, not delivered |
| 4 | `node pipeline/cut.mjs --check` in the gate (R411) | lead (gate) | ruled "when checker, table, geometry and references arrive together" |

What each missing piece does (READ):
- 1 without 2: the night poses a door and a plug that are never drawn (the face is never shown, so the cut never opens). "A hand could move parts no one sees" (Play 221). The cupboard looks as today.
- 1 + 2 without 3: desktop is whole. In a headset the hand's own small stand-in door and plug stay drawn beside the court's real ones (fix.js on build, line 114: "a `slide` longer than that [is] not taken this way: the row stays"; the plug slides 0.12 m, `fix.slack` is 0.03 m).
- 75d7b90c without ffc99ae4: the door follows on the desktop's own picture only; a headset frame, the VR probe, the tablet and the loading picture keep the last state (lead 655's five identical pictures).
- 2 with only one of its two words: `startAtFrom` alone never opens (no face shown); `fixture` alone stands OPEN and plug OUT before the job (Play 222, lead 585).

## 2. The accepted game against the original stack

### db24cf9b, and origin/build d5518d7b (MEASURED today)
- Absent: src/world/cut.js, src/world/cut.json, pipeline/cut.mjs, pipeline/glb.mjs, public/props/amp_door.glb, amp_face.glb, amp_plug.glb, data/rooms/sculpture.json. No `move` line for J9 in data/rooms.json. `startAtFrom` and `fixture` occur nowhere in src/, data/ or config/.
- The court's own file, public/rooms/sculpture.glb, is byte for byte the file the cut table was made from: blob fec229f2, sha256 c1ee5ed36d6290d5… on 05e1a031, 3bc46082, ceefaac2, 09359f49, db24cf9b and d5518d7b alike. So the table's proof still names the right room.
- R405 B is on build (713e0d46; 2a7f302e is an ancestor). R399a was written before it (section 3, handoff b).
- What the guard has at J9 today: on the desktop the cupboard stays shut and still, with the night's fault box inside it (R300, STATED). In a headset the hand's stand-in door swings 90 degrees and its stand-in plug goes 12 cm (VR xr-47 and xr-48, STATED PASS lines). Neither is the court's door.

### The original stack (what the records were measured on)
- `j9-fixture`: 34ae121a, 75d7b90c, 3bc46082, in a row on 05e1a031 (play-75's tip). 21 files, bundle 47,445 B, "not for merge" (Play 221).
- play-76 080a1187 (adds the pose readback 03c2f373 and the H21 fold), play-77 2fcb31d6, play-78 ceefaac2.
- R412: ffc99ae4 on 964442c9; tip 09359f49 = build 17833d4b + ceefaac2 (Play 250; bundle 7,473 B).
- Night's R399a: an uncommitted tree on 495cca00, later 35ca06dd (STATED, Night 143 and 145); its check `tools/atfrom.mjs` ran on fault J7 with a made-up line; 20, 22, then 23 of 24. Not sent as night-59.
- VR: the long slide is b2cfdb5 on a side branch; e3fea26 holds it together with R396 (STATED, VR 169 and 175).

## 3. The pieces, named separately

### The door
- Play: public/props/amp_door.glb, 37,436 B, sha256 a1749dab1cbd7568…, 502 triangles (leaf and knob), casts a shadow. Recipe pipeline/blender/loose.py; entry in data/props.json; 11 lines in data/materials.json. All in 34ae121a.
- Record, part 1 of the line: `turn` about y, 0 to −35 degrees, `back: false`, grip [0.028, 1.55, −0.5655]. Placed at [0.432, 0, 37.1985].
- Non-Play: the night poses `amp_door@J9` (its reader of `move` is on build; READ src/game/things.js from line 531). The hand takes it as a handle: the knob is 0.566 m from the hinge line, over `fix.wrist` 0.12 m (VR 169, WORKED OUT there).

### The plug
- Play: public/props/amp_plug.glb, 15,552 B, sha256 e22db1f0764fc5db…, 204 triangles, no shadow. 34ae121a.
- Record, part 2: `slide` along x, 0 to 0.12 m, `back: false`, grip [0.178, 1.5, −0.2]. Placed at [0.15, 0, 36.9]. Equal share: 1 s each.
- Non-Play: VR's long-slide change (piece 3). Not on build.

### The amplifier's face (the still body behind the door)
- Play: public/props/amp_face.glb, 51,536 B, sha256 906d55d43cb55d4a…, 718 triangles, never moves. 34ae121a. Named by `fixture: "amp_face"`.
- Non-Play: Night's `fixture` reader shows `amp_face@J9`. Without it the door never opens, by design: no plug on a bare wall.

### The room
- The court is NOT rebuilt: 0 bytes of its four files change (COURT HOLD, Play 221). The baked shut door stays in the room's file; it is left out at load on the Play settings only while the night's door stands open.
- Play, 34ae121a: pipeline/blender/room.py (the record of J9 and where the door's parts are), a new file data/rooms/sculpture.json, pipeline/rooms.mjs (+10 lines, folds that file), data/rooms.json (the court's entry).
- MEASURED today: room.py, loose.py, rooms.mjs and materials.json on build are the very text of 05e1a031, the parent of 34ae121a (empty diff). data/rooms.json and data/props.json are not (build has H16 and the hall; the stack has the valve wheel, the hoist button, the Lobby, Paintings and Storage records). So those two are to be made again on build (`node pipeline/rooms.mjs`, and the three entries of props.json), not carried over as text.

### Start and reset poses
- Play (75d7b90c, READ src/world/cut.js): SHUT is the state whenever the night's door stands exactly where it was placed (every number within 1e-7), or any of the three bodies is not shown, or the setting names no `cut`. Then the baked door is drawn and the bodies are not. So a door at `from` gives the original closed look by itself.
- MEASURED (Play 250, tree 09359f49): reset to shut gives the same picture as never opened (poses a, b, f, g, i all 5aecf86e); the triangles go 32,592 to 33,518 and back, never the sum.
- Non-Play: Night's `startAtFrom` holds both parts at `from` before the job, at the title and on restart; fixed leaves both at `to` until the next night; the title after a night shows them as that night left them (lead 724).
- MEASURED by Night on the made-up J7 line only: 23 of 24. The one miss: "to the end of that night the parts stand as fixed", 0 pictures read (Night 147). With the real J9 bodies in a real night: UNKNOWN.

### The two view paths
- Path 1, the pipeline's own picture (desktop, capture): 75d7b90c asks the door's state there.
- Path 2, the scene handed straight to the renderer (a headset's frame, the VR probe, the tablet's picture, the loading step's small picture): ffc99ae4 asks at the start of every drawing of the scene. Three files: src/world/cut.js, src/core/pipeline.js, src/world/joined.js. It changes a file that 75d7b90c creates, so the two go together.
- MEASURED (Play 250, 09359f49): 9 poses on each setting, `errors []`; on Quest the straight picture, the pipeline's and the straight one after are the same file in all 9; "asked" rises by one a drawing. MEASURED by the lead (761, 268c/c2): both eyes match the explicit-cut controls at five poses.
- Not shown: a session, the tablet and the probe driven themselves.

### The cut table
- Play, 75d7b90c: src/world/cut.json (1,411 B), written by pipeline/cut.mjs with pipeline/glb.mjs. It holds the sha256 of the court's file and of amp_door.glb and refuses the cut for good if either differs. config/showcase.json: `cut` named in the Quest and Desktop draw lines only (2 lines); the Film setting names none.
- MEASURED: `node pipeline/cut.mjs --check` ends "CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500" (09359f49); missing-table and matching-table controls passed for the lead on 080a1187 (R411, lead 615).
- Non-Play: the gate line (piece 4).

### The handoff: three different things carry that word
- a. In the picture: the baked door gives way to the night's door at the first movement. MEASURED light step 8.46 of 255 (Quest setting, from the approach; Play 225). Accepted for the isolated trial only (lead 609); open. No cure built or proposed.
- b. In the hand: door to plug at 1.00 s. The sum is Night's. R399a was built and checked "on night-55's progress"; with R405 B, now on build, the J9 door differs from that by up to 3.75 degrees and the plug by up to 17.14 mm at the handoff (STATED, Night 126). So R399a has to be cut again on B. J9 at the handoff on B: UNKNOWN.
- c. Between owners: the names `amp_door@J9`, `amp_plug@J9`, `amp_face@J9`; `move`, `startAtFrom: true` and `fixture: "amp_face"` on the one line. Play writes the line, Night reads it, VR adopts the parts.

## 4. The smallest Play set

| commit | files | needed for |
|---|---|---|
| 34ae121a | 10: three .glb, props.json, materials.json, loose.py, room.py, rooms.mjs, rooms.json, rooms/sculpture.json | door, plug, face, the record line |
| 75d7b90c | 10: cut.js, cut.json, cut.mjs, glb.mjs, joined.js, props.js, rooms.js, loading.js, pipeline.js, showcase.json | the cut, the table, path 1 |
| ffc99ae4 | 3: cut.js, pipeline.js, joined.js | path 2 |
| 03c2f373, 3bc46082 | props.js, tools/measure.mjs, tools/still.mjs | tests only: pose readback, `--eyes` |

- Nothing else of the 19 commits the stack holds over build is needed.
- Where build has moved under them (MEASURED as text, no apply tried, by your order): src/core/loading.js has build's R415 follow-up (9713a850) at line 48; 75d7b90c's hunks are at lines 1 and 67 to 109. joined.js, pipeline.js, props.js, rooms.js, showcase.json and still.mjs on db24cf9b are the text of 05e1a031. Whether the picks apply cleanly: UNKNOWN.

## 5. Stale parents: what a merge would bring back

Every J9 commit has play-75 under it. MEASURED by `merge-base --is-ancestor`: 34ae121a, 75d7b90c and ffc99ae4 each hold 4cd7f07a, 41679763, 84fee09e, 932bbc52, 5a326c72, d40246e6.

| parent | brings back | standing |
|---|---|---|
| 4cd7f07a (in play-75) | the Lobby's night light beside the office door | play-75 held: Quest switch 14 at 193.9 over the bar 193.8 (R398) |
| 41679763 | Storage's hung night light and dust sheet | held (R409, lead 609) |
| 84fee09e | the J4 valve and valve_wheel.glb (19,484 B) | not on build |
| 932bbc52 | the Paintings' night light moved 3.3 m | not on build |
| 5a326c72 | the hoist button's dark cap (9,696 B against 9,692) | not on build |
| on 09359f49 also: 99caa18d, b1ac9170, a6696cff, c0065e7c, 83f118c5, 1a3c6c3b | H21, the J8 latch, the court's H13 and H14 (R302), Storage as at 932bbc5 | play-76 to 78: not accepted; the Storage fallback "no rollback authorised yet" |

- Built files that differ between 09359f49 and build beyond J9's three: lobby.glb and its two .exr, paintings' two .exr, storage.glb and its two .exr, hoist_button.glb, valve_wheel.glb. The stack also lacks build's H16 (hall.json, hall.py).
- Branches of mine that hold the J9 stack and so all of the above (do not use as a parent): team/play c64a31ac, r407-trial 6fe7baab, r415-start c0cb5c9e, r408-shapes e542e9ff.
- Clean of it: r408-trial 3389bd70, 47c87f6f, f7127ddd, r418-caps, r401-darksolid, r425-index, r420-pace.
- Not mine: Night's R399a on the sum before R405 B; VR's e3fea26, which carries R396 with the long slide (whether R396 is on build: UNKNOWN to me).

## 6. Measured so far, and what is unknown

MEASURED, all on the held stack (never on build):
- Open-cupboard probe: 194 of 200, 498,809 triangles (the night's 25 loose things and the three bodies, door open, plug out; play-76, again on 09359f49). The open cupboard costs 9 calls for two eyes. Accepted by lead 584; 195 is the stop.
- Court points with the cupboard open and the plug pulled, Quest, two eyes: court-west 192, court-nw 162, court-se 140, court-arch 129.
- Programs 385 on the stack against 365 on build, also with the cupboard SHUT: 20 more. Cause UNKNOWN, never traced (Play 222: "the three bodies bring four new surfaces, and build cffd4cd is merged too"). WORKED OUT, not a trace: play-75, which already had the stale rooms and their lamps, read 365, and build, which holds cffd4cd, reads 365; by elimination the 20 point at J9's own pieces.
- Cut check PASS; no pose draws the door twice or not at all; Film's five hashes the same on every tip.
- Light step 8.46 of 255 at the first movement.
- Sight: both standing eyes blocked at the node and the map point; a 7 cm step toward the knob clears the centre but not both eyes, 10 cm clears both in the fixture (leads 630 to 632).
- The glove: an index curl alone goes through the metal (leads 644, 645; R399c open).

UNKNOWN:
- The open-cupboard probe on build's game: not measurable, the three bodies are absent. WORKED OUT only: 185 + 9 = 194 if nothing else differs. That is arithmetic, not a reading.
- Which program keys J9 adds on a clean build, by name, and whether all 20 are its own. By your word in 886 a key difference is a difference; this is the limit I expect to be met first.
- Night's reader with the real bodies; the end-of-night row; J9 on R405 B; the 1.00 s pause on the real plug.
- The long slide live; the closed glove at the plug; any headset.
- Cupboard open with N3: UNKNOWN, not passed, not waived (lead 881).

## 7. The two probes, kept apart

| | loose-object probe | open-cupboard probe |
|---|---|---|
| shows | the night's loose things, nothing of J9 | the same, plus `amp_door@J9=1,amp_plug@J9=1,amp_face@J9=1`, the door at −35 degrees, the plug at 0.27 |
| needs | any tree | the three bodies, the record line and the cut: 34ae121a + 75d7b90c at the least |
| reads | 185 of 200: 24 things on build f64655a8 and on f7127ddd; 25 things on the stack | 194 of 200, on the stack only |
| on build | measurable, done (Play 266 to 268) | cannot be run |

- The stack has four `night: true` bodies that build has not (35 against 31, READ in data/props.json): the three of J9 and valve_wheel. That the wheel is the 25th loose thing is WORKED OUT from that, not counted from the probe's list.

## 8. The one new paired check that would decide (proposed, not run)

One disposable tip T = the current build with 34ae121a, 75d7b90c, ffc99ae4 and the readback 03c2f373 cut onto it, and nothing else. Arm A is build itself. Same machine, same commands, Quest setting:
1. Probe as committed (cupboard shut), both arms: calls, triangles, and the program keys as a list of names, compared name for name.
2. Probe with the loose things and the three bodies, door open and plug out (arm T; arm A cannot): calls against the stop at 195, with court-west beside it.

Why this one: it needs no one else's work, and it settles the two limits that have stopped every recent piece: which program keys J9 itself adds once the stale parents are gone (the 20, by name), and whether "open" still reads 194 there. If it fails, nothing in sections 1 to 3 can land as it is. If it holds, the live night (Night's reader and VR's slide on T, VR 169's `xrfix --only J9` list) is the second and last step, and it is not Play's to run alone.

## Film
The five hashes, unchanged; nothing was run: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (last MEASURED for Play 269).

## REQUEST lines
None new. Standing: REQUEST to Night for the `startAtFrom` and `fixture` reader (R399a); R411 the gate line; the long slide is VR's own.

## Needs a ruling
None to go on: I stand by. If the check of section 8 is wanted, it needs your word (886 forbids it now).

## Open items under my name
As in Play 269, unchanged.
