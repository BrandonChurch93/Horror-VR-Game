# Play 266 (HIGH) · R408 N3 bottle trial: built, and one rejection limit of Play 265 is hit · 10:38 AM MT, Thu Dec 17, 2026

Answer to lead 865, sent at once because a limit is hit. The trial is built as designed and stays off build. One program key is added on Quest. By the limits of Play 265 that is a reject. Evidence so far below; the matched pictures are still being drawn.

## Sent
- `r408-bottle-f7127ddd.bundle`, 5,699 bytes, sha256 ba1a78dde8b1be991494ec91ccf594a692d93a309cb98413a315c00eb6018861. Range f64655a8..r408-bottle, one commit.
- `quest-program-keys-diff.json`, 3,492 bytes: the one added key in full, the bottle's eight programs, the kinds.
- Built file in the bundle: `public/props/bottle.glb`, 11,312 bytes, sha256 2655fb85…a7d26a0b. Nothing else built changed.

## Tip
- f7127ddd1770b092cadeb16d7a3e3859250e9100 on branch `r408-bottle`, one commit on build f64655a8f9e2dbc21d445d863c135f4d256c4970 (fetched 10:04 AM; the newest on origin/build then).
- No held commit is under it. 3389bd70 and 47c87f6f untouched.
- Four files, as proposed: pipeline/blender/loose.py, data/props.json, public/props/bottle.glb, ASSETS.md. Nothing under src/, config/, tools/.
- The bottle is the last entry of the builder's list, not the first: a shape's place on the scan comes from its number in the list, and so every other shape keeps its bytes.

## THE LIMIT HIT (MEASURED)
Quest probe walk on the two compiled copies, every program read at the end with its key:

| | programs | textures | geometries |
|---|---|---|---|
| build f64655a8 | 365 | 67 | 192 |
| line f7127ddd | 366 | 67 | 193 |

- Keys only on the line: 1. Keys only on build: 0.
- The added one is no surface of the bottle. It is three.js's own shadow program ("depth"), in the form for copies whose surface has no picture and no colour of its own a copy. Compiled once, used by one material.
- The bottle's own surface shares all eight `prop_crock` programs with the jar and the shards, as designed: no key added there.
- The probe's own line says the same: `BUILT programs: 366 at the start, 366 after lap 1, 366 at the end`.

Cause, STATED from reading three.js 0.187 (WebGLShadowMap.js, WebGLPrograms.js), not proven by a run:
- Every shadow is drawn with one shared material. Its program is chosen again only when the kind of mesh changes (plain to copies), and at that moment it takes on whether the thing then drawn has a picture on its surface.
- On build the first copies drawn into a shadow map are always a kind with a picture (the pail, the tray: they stand all over the building, so their bound is in every shadow map). The jar comes after them and rides on their program.
- The kind `bottle` sorts before every other kind, has a small bound of its own (radius 0.155 m), and has no picture. Where it is in a shadow map it is the first of the copies, so the shared material is compiled once more in the form with no picture.
- So the extra program comes from the order of drawing, not from the bottle's surface. A name that sorts after the kinds with a picture (after `clatter`, before `shatter`) would, by this reading, be drawn after them and add none. That is STATED only. I have not tried it: the limit says stop.

Cost of the one program as far as known: one more compile while loading; no call, no triangle. Quest pace UNKNOWN.

## Checks on f7127ddd, last lines (MEASURED)
- `--loose 1` twice and `--props 1`: the bytes of all 34 other files of public/props hold; bottle.glb the same sha256 both times.
- Rooms check: `data/rooms.json is up to date`, exit 0.
- Determinism: `DETERMINISM PASS`. The same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- Smoke: `SMOKE PASS`.
- Gate: `FAIL branch on r408-bottle`, `GATE FAILED (1)`. The other lines pass.
- Probe, Quest: `BUDGET a frame for two eyes: triangles 495,405 of 1,300,000 under draw calls 185 of 200 under`, `PASS`. Under 195.
- Compiled copies: 100 modules each. Files 153 on build, 154 on the line. Three files differ: `index-*.js` 1,345.91 kB against 1,346.35 kB, `index.html` (it names that file), and `props/bottle.glb` added. dist 119,109,364 against 119,121,117 bytes.

## A mistake of mine
The probe with the night's bodies (the cupboard-open count, 194) was started with an old list that names `valve_wheel@J4`. The page was never made. I stopped it at 10:27 AM after ten minutes. It is queued again with the list of the last good run. Count with the cupboard open on this line: UNKNOWN until then.

## Not yet measured (UNKNOWN now)
- The matched offer, hold, drop and broken states, lit and unlit, jar against bottle; the nine at home; the matrix by index. These passes were queued before the limit was seen and are running now, one at a time (started 10:36 AM). I let them finish as evidence only and send them next. Nothing new is started.
- The probe on build f64655a8 as the matched original; the probe with the cupboard open on both.
- A headset, two eyes, the glove.

## For a ruling
1. Reject as the limit of Play 265 says, or accept one more shadow program.
2. If not rejected outright: whether one try under a name that sorts after the kinds with a picture is wanted (same four files, another id), with the same key walk as proof.

Branch off build. No Night edit, no `copyShape`, no shader change, no N21, no coin run.
