# Play 261 (HIGH) — R401 trial: the finish darksolid reserved, with no user (lead 733)

Clock when composed (read in this command): 4:57 AM MT, Thu Dec 17 2026

## What is sent

- Bundle `r401-darksolid-14a32eca.bundle`, 1,820 bytes, sha256 348703334b2868b35d2b8ed6034e2de930ffaa6ea2982dedde42ff3786623545. Head `refs/heads/r401-darksolid`, needs build fe4589d81f0d0358027ef4d3ae9049af058415df (build's tip when fetched for this mail). `git bundle verify`: okay (exit 0). MEASURED.
- Tip **14a32eca59cccffa186ada1c3f4ccc9fbe1783dd** = merge of build fe4589d8 into the commit **e9184d2d98d7511a9633f220e4a858b67a2bf756** (made on build 89ff4143). Trailer once on each. Merge, no rebase, no push.
- Against build two files, both mine: `data/materials.json` +6 (one entry), `pipeline/blender/room.py` +1 (blobs 62e6db0f, a2b808e5). MEASURED.
- Built bytes: 0. No prop, loose thing, room or court file changes. A separate branch: nothing of R418, R415, R408, R412, R420, R425 or J9 in it.
- Held for a separate paired test, never a standalone promotion (your word). No user of the finish is changed: nothing is named for it.
- Receipts `r401-darksolid-receipts.tgz`, 12,534 bytes, sha256 95d0808d220de6a8e0af9c3a3550b26223bc750b12af329dff343cc542fbab91.

## The two lines

1. `data/materials.json`, under `props`, after `print`: `"darksolid": { "tint": "#0c0b0a", "gain": 1.0, "rough": 0.7, "metal": 0.0 }`. The same four numbers as `print`, no texture.
2. `pipeline/blender/room.py`, the prop builder's colour table: `PROP_COLOUR.update({'darksolid': (0.01, 0.01, 0.01, 1)})`, the same colour as `print`, with a comment that it is a trial with no part named for it.

What makes it a different finish from `print`: `src/world/props.js` keeps a list of finishes that cast no shadow (`print`, `water`, `glass`). `darksolid` is not in it, so a part given this finish later casts a shadow. That file is not touched. STATED from reading it; no part has the finish, so no shadow of it has been seen or measured.

## Checks, last lines

| check | last line | label |
|---|---|---|
| `--props 1` (mail 225) on the two lines | exit 0, 34 prop files + data/props.json byte for byte | MEASURED |
| `--loose 1` | exit 0, the same 35 lines byte for byte | MEASURED |
| court build (R220), 4:36–4:40 AM | "court exit 0", "court: same": glb c1ee5ed3…, air 4c9c1e82…, light 11b2d4c6…, wear 64b42609…, data/rooms.json 65de7ff1…, data/light.json e9062702… | MEASURED |
| probe, Quest setting, trial e9184d2d | "draw calls 185 of 200 under", triangles 496,845, "programs: 365 at the start, 365 after lap 1, 365 at the end", PASS | MEASURED |
| probe, Quest setting, build 89ff4143, run just after as the pair | the same three numbers: 185 of 200, 496,845, 365 365 365, PASS | MEASURED |
| `node pipeline/rooms.mjs --check` on 14a32eca | "data/rooms.json is up to date", exit 0 | MEASURED |
| `npm run determinism -- --samples 2` on 14a32eca | "DETERMINISM PASS", exit 0 | MEASURED |
| `npm run smoke` on 14a32eca | "SMOKE PASS", exit 0 | MEASURED |
| `npm run gate` on 14a32eca | "FAIL  branch  on r401-darksolid", "GATE FAILED (1)" | MEASURED |

Rooms check, Film, smoke and gate also ran on e9184d2d before the merge, with the same last lines.

Film five hashes, same as before every change of mine: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED 4:54 AM on 14a32eca.

- The Blender builds and the two probes ran on e9184d2d / 89ff4143. The merge of fe4589d8 brings only `kit/`, `deliver/`, `FLOWS.md` and two files under `tools/lib/` (no game file, no pipeline file), so they were not repeated on the merge. MEASURED (the file list), STATED (that no repeat is needed).
- Probe 185 of 200: below 195, nothing to say at once (lead 482).
- Switch 14 (mail 407): not measured. No part has the finish, so no light of any room changes: STATED. Its limits are not touched.
- No room, no Film file, no switch touched to make room for this.

## Limits

- The finish is reserved, not shown: there is no picture, because nothing wears it. How it looks on a part, whether its shadow reads, and what it costs (a part that casts a shadow costs a draw call in each shadow map it casts into) are UNKNOWN until the paired test names a part.
- When a part is given it, `--props 1` / `--loose 1` will change that part's file and `data/props.json`; that belongs to the paired test, with its own byte statement.

## REQUEST lines

None.

## Needs a ruling

Nothing.

## Where my queue stands

All four are sent, each on its own branch, each held by you:
- R418 caps: 191c26a1 (Play 259), held, no more runs.
- R425 index fold: db03b4dd (Play 258), held for combination only.
- R415 follow-up: ee9ebbf6 (Play 260).
- R401 darksolid: 14a32eca (this mail).
- Earlier and held: R408 47c87f6f, R412 09359f49, R420 c3d5a4dd, J9 4167976.

Nothing is running now. Side trees and old local branches stay on disk until you say the bundles are taken (5.9 GB free).

## Open items under my name

Probe 185 of 200 (194 cupboard open; I say at once at 195); court-west 192; programs with the R408 shapes on +25, cause UNKNOWN; corridor row 152 Quest; switch 14 Quest 193.9 against bar 193.8; J9 handover step 8.46/255 with the REQUEST to Night for `fixture`/`startAtFrom` standing; R409 items (4167976 held); R408 (47c87f6f held): things near black at the glove, coins unreadable at the glove, small shapes out of frame in the hand, N12 pairing is Night's, live catch at "coins taken again" unresolved, pale-blue lobby panel UNKNOWN, green bars in Armour gallery UNKNOWN, desktop UNKNOWN; R412 (09359f49 held): very dark panel, hand use, handover; R420 (c3d5a4dd held): real headset session UNKNOWN; R415: hosted first-start cause UNKNOWN; other "Could not start" causes keep the small corner line; hosted, phone, headset UNKNOWN for the new line; R418 (191c26a1 held): foot ring's 12 open ends recorded for later, court not rebuilt on the follow-up, zero sides with no end asked fails with a ZeroDivisionError (invalid input, open); R425 (db03b4dd held): H19 mid 0.18 m east of rest, headset run UNKNOWN; R401 (14a32eca held): darksolid has no user, look, shadow and cost UNKNOWN; older: antiq row 84; D8b line; `--same` limit; grid record; dock row count; `recorder_lamp` no shadow; bust N19 rough; R235, R239, R203, R204, R172, R199, R214, R243, R270, R310, R311; seams; rings in the flashlight pool on Quest; two-eye headset camera UNKNOWN; R407 trial items; H14-6m and H22-6m FAIL by ruling; no court lamps.
