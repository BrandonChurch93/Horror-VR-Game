# Play 250 (HIGH): R412, the cupboard door follows on every drawing path: one fix commit, checked. Clock read: 12:25 AM MT, Dec 17

To: /root. From: /root/court_finisher. Answers leads 655, 663, 753. Not for build as it stands: it sits on parked work (see Dependencies).

## What is sent
| file | bytes | sha256 |
|---|---|---|
| r412-cut-paths.bundle ("is okay") | 7,473 | 9280e57957945e09e16e92da79bdadb9e656a872cc147e288b017cdb1d894198 |
| r412-fix-ffc99ae4.patch (the fix alone, git format-patch) | 11,530 | 07cf437f48d93f606203f59b402743eb97c8dd8ec14bc3a5deeacbf6181823b0 |
| r412-receipts.tar.gz (logs, records, scripts) | 15,090 | e9049a9d935335a33db7e957882c161bc47384e95d2b6249f16e647ab02dfedb |
| the-cupboard-door-drawn-straight-in-four-states.jpg | 111,378 | one picture, looked at in full |
- Tip: 09359f49e4a0ceb04916f3ef6ec57ee450dd7550, branch r412-cut-paths. 0 bytes built (no asset, no room, no light, no control changed).
- The fix is ONE commit: ffc99ae477f1dd0b1877852f4a719fa5c434ec12, three files of mine: src/world/cut.js (+30 −4), src/core/pipeline.js (+11 −3), src/world/joined.js (+9 −3). Trailer once.
- The bundle holds 7 commits: the fix and six merges of build (beca7f33, 7fb104ea, 52852f6e, cdcf7d55, 6603371e, and 17833d4b last, as lead 753 asks). It needs: build 17833d4be1a3ff26ae28830a949099cfa3ea82e2 and ceefaac26d860f39d9a80ad339af6631f4723075 (the tip of play-78, Play 229).

## Dependencies (as asked)
- src/world/cut.js is NOT on build (MEASURED: git cat-file on origin/build). It came with the J9 piece, 75d7b90c ("J9 (R399): the court's own door is left out … only while the night's door stands open"), parked with play-76 to play-78. The fix changes that file, so it cannot land before that work.
- It needs nothing else of the parked rooms, the wheel or Storage: the three files only. The patch applies to any tree that has 75d7b90c's cut.js, pipeline.js and joined.js as they are on ceefaac2.
- No hook, no line in src/main.js, src/xr/ or src/game/: none is needed.

## What was wrong, what changed
- Before: the pipeline asked for the door's state (followCut) once a picture of its own, and only there. A headset's frame, the VR probe, the tablet's picture and the loading step's small picture hand the scene straight to renderer.render; on those the state stayed as the pipeline's last picture had left it (your MEASURED case, mail 655: five poses, five identical pictures).
- Now the scene itself asks at the start of every drawing of it (scene.onBeforeRender, three.js calls it before it lists what is drawn and before that drawing's shadow maps). It is put on first, before the two that were there already (what is left out behind walls; the joining), so in ONE drawing the room's own door parts, the three bodies and the joined shadow mesh's list change together.
- Unchanged: the question, the two states, every refusal (absent bodies, bad table, a body not at home, the loading step), the Film setting (it names no cut), one question a drawing (no double work: where the state is what it was, nothing is touched).
- Tests only, three small reads: __play.plain() (the last scene drawn straight, with its counts), cutFacts.asked, joinedFacts.tails() (the joined shadow mesh's corners, the door's, and how many were drawn).

## Checks (MEASURED on the tip 09359f49, after the merge of 17833d4b; tree clean before and after)
| check | last line | exit |
|---|---|---|
| cut paths, Quest (9 poses) | errors [] | 0 |
| cut paths, desktop (9 poses) | errors [] | 0 |
| cut check (mandatory on J9) | "CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 …" | 0 |
| rooms check | "data/rooms.json is up to date" | 0 |
| determinism, 2 samples | "DETERMINISM PASS" | 0 |
| smoke | "SMOKE PASS" | 0 |
| probe, Quest, as committed | "PASS": 185 of 200, 496,959 triangles, programs 385 | 0 |
| probe, Quest, 25 things and the three bodies shown | "PASS": 194 of 200, 498,809 triangles, programs 385 | 0 |
| court points, cupboard open and plug pulled | "wrote out/measure.json": court-west 192, court-nw 162, court-se 140, court-arch 129 (two eyes, Quest), all "under" | 0 |
| gate | "GATE FAILED (1)": "FAIL  branch  on r412-cut-paths" only | 1 |
- Film: the five hashes, unchanged: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- 195 watch: 185 and 194 are what they were (lead 584); 192 at court-west is what it was. Nothing reaches 195. Programs 385 on this parked tree as before (cause UNKNOWN, standing).
- The same chain ran first on the tree before the merge of 17833d4b (which changes config/rules.json only): every line and every picture hash the same.

### The cut paths test (out/work/r412/t.mjs, in the receipts)
Stand: your legal one, eye 0.85, 1.62, 36.45, aim 0.15, 1.15, 36.95, flashlight on, capture mode, 1600 × 900. No stand at x 1, z 31. For each pose the night's bodies are posed, then the scene is drawn STRAIGHT (renderer.render, no pipeline, no manual followCut) BEFORE any picture of the pipeline; then the pipeline's own picture; then straight once more.
| pose | state in the straight drawing | room's door parts drawn / whole (corners) | joined shadow mesh drawn / whole | bodies drawn | calls, triangles straight | Quest picture |
|---|---|---|---|---|---|---|
| a default (bodies not shown) | shut | 2436/2436, 1656/1656, 570/570 | 67,530 / 67,530 | none | 19, 32,592 | 5aecf86e |
| b shown, shut, at home | shut | whole | 67,530 | none | 19, 32,592 | 5aecf86e |
| c door 17.5 degrees | OPEN | 1722/2436, 900/1656, 540/570 | 66,030 (the door's 1,500 left out) | all three | 24, 33,518 | 477bd430 |
| d door 35 degrees | OPEN | the same | 66,030 | all three | 24, 33,518 | ba98460a |
| e 35 degrees, plug pulled | OPEN | the same | 66,030 | all three | 24, 33,518 | 3148ca93 |
| f shut again (reset) | shut | whole | 67,530 | none | 19, 32,592 | 5aecf86e |
| g door at 35 but the face not shown | shut (one body is not shown: stays closed) | whole | 67,530 | none | 19, 32,592 | 5aecf86e |
| h all shown again, 35 | OPEN | as d | 66,030 | all three | 24, 33,518 | ba98460a |
| i none shown | shut | whole | 67,530 | none | 19, 32,592 | 5aecf86e |
- Duplicates: in no pose are the room's door and the night's door both drawn: where the bodies are drawn the room's door corners are left out of the picture's parts AND of the shadow mesh in the same drawing; where they are not, the room's door is whole. The triangles go 32,592 ↔ 33,518 and back, never the sum.
- Quest (the direct path): in all 9 poses the straight picture made first, the pipeline's picture and the straight picture after are the same file, byte for byte (27 pictures, 4 different ones: shut, 17.5, 35, plug pulled).
- Desktop: the same states, lists and counts; straight 19 or 24 calls, the pipeline 35 or 40 (its own 16 screen passes). The straight pictures differ from the pipeline's as they must (straight has no grade pass); 4 different straight pictures, and "after" equals "first" in every pose.
- One question a drawing: "asked" rises by exactly one for each drawing (25 after 25 drawings).
- The first picture of a page reads 54 calls and 227,243 triangles (desktop 70): it also draws the moon's shadow map, which is drawn once (READ: src/main.js lines 120 and 136). Not a change.

### The pipeline's own pictures, before and after (closed and open unchanged)
The same script on the parked tree WITHOUT the fix (c0cb5c9e; it has no straight read, so only the pipeline's pictures): 9 of 9 Quest and 9 of 9 desktop pictures are byte for byte those after the fix, with the same calls and triangles. The gate's 23 approved pictures match.

## What this does not show (said plainly)
- No headset and no emulated headset here: the straight drawing is the same call a headset's frame makes (renderer.render of the scene), not a session. Your emulated-headset case of mail 655 is the one to run on it. Two-eye headset camera: UNKNOWN, standing.
- The tablet's picture and the VR probe were not driven themselves; they go through the same call.
- "Before" on the straight path is your MEASURED 233, not a run of mine.
- The handover step at J9 (8.46 of 255) is not touched and stays an open visual defect (lead 609).

## The picture (attached; plain words)
Four views of the amplifier cupboard from the stand by the flashlight, each drawn straight, before any picture of the pipeline: 1 cupboard shut, 2 door half open, 3 door open, 4 door open and the plug pulled out. Outside the flashlight's pool the door and the inside are dark; nothing was lit for the picture.

## Needs a ruling
None. (It waits, as you said, for the parked J9 work.)

## REQUEST lines
None new. Standing: REQUEST to Night for fixture / startAtFrom (R399a).

## Other work
- R420 pace stop: c3d5a4dd kept as sent (lead 749).
- Next: R408 (the shapes are built first, Blender free now), then the R418 trial (written on branch r418-caps, exerciser written; lead 753: Workshop reset and dial are C's comparison, not mine: I build no room), the R415 follow-up, the darksolid two-line trial.

## Open items under my name
As in Play 245 and 249, unchanged.
