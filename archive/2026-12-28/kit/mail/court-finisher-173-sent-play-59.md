# play-59 from the Play settings builder: what is left of the plaster bust when it breaks (R303 b), and the fold R337

Dec 15, 12:39 AM MT (clock read with `TZ=America/Boise date` when this was written). Answers R303 (b) and R337. Your tip
mails of 11:34 PM and 12:22 AM MT are read. HIGH.

## What is sent

`play-59.bundle`, 34,950 bytes, sha256 `d896c51efdf35c8c99c63b999bc30c060bfa2467fca7baf49ae32021d40c034f`, made with
`git bundle create out/work/bundles/play-59.bundle origin/build..team/play`; `git bundle verify` says it is okay.
**It stands on tip `f91e9d2`**, which holds build `7c2a331`. The trailer `Co-authored-by: Perplexity` stands exactly
once in each of its commits (MEASURED: 7 commits, each 1).

| commit | what |
|---|---|
| `dccd3a1` | `ASSETS.md`: the line for what is left of the bust, written before it is built |
| `2d305e1` | `src/world/copies.js`: a copy wears a surface with point colours clean instead of black (the cure below) |
| `544bccd` | `bust_broken`: the recipe in `pipeline/blender/loose.py`, `public/props/bust_broken.glb`, its entry in `data/props.json` |
| `b625dd5` | merge of the side branch `bust` into team/play (on `02e6c4a`, the tip of play-58) |
| `dcb40f2` | the record `out/measure-start.json` of the checks on `b625dd5` |
| `c9ccd33` | merge of build `7c2a331` (the tip named in your mail of 12:22 AM MT: xr-37, check-104, play-58, rooms-c-28k; after `git fetch` at 12:25 AM MT and a look at the log; no conflict) |
| `f91e9d2` | **R337**: `node pipeline/rooms.mjs`: the records of Storage, the Workshop and the Service corridor folded into `data/rooms.json` |

7 files against build: `ASSETS.md`, `data/props.json`, `data/rooms.json`, `out/measure-start.json`,
`pipeline/blender/loose.py`, `public/props/bust_broken.glb`, `src/world/copies.js`.

## Needs a ruling: the night builder's check fails on one line with this bundle

`node tools/things.mjs --only makers` (the night builder's tool; I ran it, I did not edit it) on `b625dd5`:
**"THINGS FAIL", 5 of 6 checks, exit 1** (MEASURED). The one line that fails is its check R324, "a thing with a
broken shape shows it where its pieces lie once it is broken, in place of the flat patch, and not before", with
`"wrong": ["N19: drawn broken, its broken shape left out", "N19: broken, its pieces as patch at [18.4, 0, 34.8],
its broken shape at [18.4, 0, 34.8]"]`. The other nine things with a broken shape pass.

- Cause: the check counts every copy under `<code>/broken`. This bundle adds `N19/broken`; the night shows a
  broken shape only for a thing it draws as a copy, and the bust is a body. So the check now waits for the night.
- The cure is the night builder's (`src/game/things.js`, not mine): the REQUEST below. I changed nothing to make
  the line pass, and did not rename the code to hide it from the check.
- **Your ruling:** take play-59 as it is and let that line fail until the night builder's piece (it is not one of
  the checks that count, by your list of 12:22 AM), or hold the three bust commits back until then. If held, the
  fold R337 can come alone: say so and I send it as a piece of its own.
- Not run again on the tip `f91e9d2`: by reading it fails there the same way.



Four pictures, each 1,600 px wide, JPG quality 88, looked at in full; the captions are in plain words:

1. `1-bust-whole-and-broken-quest-setting.jpg`: the bust as it stands, and the same place after it breaks.
2. `2-broken-bust-pieces-on-the-floor-and-stump-on-the-stand.jpg`: the pieces from close, and what stays on the stand.
3. `3-broken-bust-desktop-setting-and-flashlight-off.jpg`: the desktop setting, and the flashlight off.
4. `4-broken-bust-the-two-earlier-looks.jpg`: the two earlier looks, both worse: black pieces (a fault of mine, cured
   in this bundle) and pieces like cut stones.

**Bytes of built files of mine in this bundle: 65,500** (`public/props/bust_broken.glb`, sha256
`38a954f61ef3212b505191e2bdc65ccead41d0eb82e86ac7a18983423f65e10b`). Nothing over 50 MB, no cache or intermediate
committed. The recipe is committed beside it (`pipeline/blender/loose.py`, `bust_broken`; the command stands in its
entry of `data/props.json`). Built twice with Blender 4.5.3: the same bytes both times (MEASURED).

## The broken bust as built (R303 b)

- MEASURED (`data/props.json`): one model, one part `pieces__cast`, 459 quads, 65,500 bytes; it reaches 0.66 m out
  from the foot point of the pedestal and 1.178 m up.
- What it is: the foot of the bust broken off 4 cm up on the top of the pedestal (1.10 m), with two splinters; on
  the floor round the pedestal's foot three large lumps (the head with a stub of the neck, a shoulder, a piece of
  the chest), five small lumps, six flat shards a finger thick and eight small bits. A lump is shaded round where
  the old skin is and has a flat face where it broke.
- It is a copy under the code `N19/broken`, one place: x 18.4, z 34.8, floor, turned as the pedestal is. Like
  every copy it is left out until it is shown; `--copies all` leaves a `/broken` copy out as before. **Nothing in
  the game shows it yet** (see the REQUEST to the night builder).
- It reckons with the pedestal standing in its place. Nothing of the court lies within 0.8 m of N19 and no
  furniture of the map within 1.5 m (MEASURED in `sculpture.glb` and `data/map.json`, by my notes of 10:30 PM).
- Surface: `cast`, the bust's own entry of `data/materials.json`, read and not edited.
- Cost, MEASURED by the still tool on one picture of 1,280 by 720 from 2.9 m (not the two-eye frame): Quest
  setting 126 calls with the bust whole and 126 with it broken, triangles 368,136 and 348,390; desktop 142 and
  142 calls, 541,654 and 479,408 triangles. The broken shape takes the bust's call and has fewer triangles.
  The probe with the bust broken and the probe with all copies run on the tip as this is written; their two
  lines follow in a low note.

## What it costs at the start (MEASURED, named because it is more than I expected)

| at ready, start check and probe | play-58 (`d368cda`) | with the bust's pieces (`b625dd5`) |
|---|---|---|
| Quest: programs | 341 | **349** |
| Quest: geometries, textures | 171, 60 | 173, 61 |
| desktop: programs | 198 | **202** |
| desktop: geometries, textures | 181, 77 | 183, 78 |

- The pieces are one new kind of copy with one surface, and that surface is new among the copies (`cast`: a scan
  with its relief); every program it needs is made at the start, shown or not, so that none is made at first
  sight. That is 8 more programs on the Quest setting and 4 on desktop. The tip gives the same 349.
- Why 8 for one surface: UNKNOWN, not looked into.
- Time to ready in the start check, one run each: Quest 68,460 ms before and 73,939 ms now; desktop 50,021 and
  50,383 ms. One run on a machine that draws in software: I do not read a cost from it.
- If that is too many: the pieces could wear a plain colour of `data/materials.json`, as the jar's shards do.
  Whether that brings no new program: UNKNOWN until tried. Not done; say if it is wanted.

## A fault of mine found on the way, and its cure (`src/world/copies.js`, commit `2d305e1`)

- The first pictures in the game showed the pieces near black in the flashlight (picture 4, left).
- Cause, MEASURED by reading and by the cure: the surface `cast` carries its wear in the model's own point colours
  (`vcol`). A copy's mesh is built from the points, the facing and the scan's place alone, so it carries no point
  colours, and the shader then reads black at every point.
- Cure: where a copy's mesh has no point colours, its material leaves them out (five lines). A copy therefore
  wears `cast` clean: the plaster without the scan's grime.
- No copy kind on build wears such a surface: the five pictures of determinism hold, and the sameness checks
  ran on the commit with the cure (table below).

## Faults I name myself (I do not close and do not score)

- **Rough.** Lumps, plates and blocks. The head is an egg with a stub, not a head; the shards are neat rectangles;
  no piece shows a hollow inside, though a cast is hollow. Not the scan cut up.
- **Cleaner and paler than the bust.** The pieces carry none of the bust's grime (the cure above), so in the
  flashlight they are a shade brighter and plainer than the bust was (picture 1). A real break would be whiter
  still inside and dirty outside; this is one tone.
- **Three tries of the shape are used up** (the first looked at offline, the second offline and in the game,
  the third in the game). By the rule it is an
  open item under my name from here: "bust N19, broken shape, rough".
- **With the flashlight off** the pieces are a faint pale patch (picture 3, right): seen, not read. Nothing was
  added to light them.
- **It stands in `pipeline/blender/loose.py`** though it is a thing of one room. Reason: it is drawn as a copy
  shown by its code, as the jar's shards are; a third body under N19 would be read by the night as part of the
  bust; and `room.py` would have to change, with the court built again (R220). **Say if it should move.**
- The model's own colour in the file is the exporter's plain grey (`room.py` knows no colour for `cast`, and
  `room.py` is not touched). The game takes the surface from `data/materials.json`, so no picture shows the grey.
- It is right only where the bust breaks at home, on its pedestal. If the night can break the bust elsewhere,
  the flat patch should stay for that case.

## R337: the fold of Storage, the Workshop and the Service corridor, taken into this bundle

- Plainest reading taken (your mail of 12:22 AM: "can go on top of 7c2a331 now"): into play-59, on the merge of
  `7c2a331`. **R338 and R339 are NOT in it**: both wait for chain185 to push rooms-b-39. R339 (the field `boot`
  in the README row of `OWN_THINGS`) waits too because the field's own shape is in room builder B's record, which
  is not on build yet; I will not describe a field I have not read. They come in one piece after chain185.
- `node pipeline/rooms.mjs --check` on the merge `c9ccd33`: exit 1 ("data/rooms.json is NOT what the records
  give"). After the fold, on `f91e9d2`: **exit 0, "data/rooms.json is up to date"; no room differs.** By mail 273
  every record on build `7c2a331` is folded.
- What the fold brings (MEASURED, the diff of `data/rooms.json`): Storage 4 to 5 lamps, the Workshop 2 to 3, the
  Service corridor 3 to 7; each new one is of kind `night`, a fitting, with its door (the corridor's: D3, D4, D5,
  D12; the Workshop's: D2); and the bytes and hashes of the three rooms as built again.
- Nothing of mine was changed for it; the fold carries the records' fields as they stand.

## data/props.json (mail 225)

This bundle touches `data/props.json`: one new entry, `bust_broken`. **On the tip `f91e9d2`**, after the merge of build `7c2a331` (which brings no model and no entry of its own): `--loose 1` and `--props 1` for sculpture, dock, corridor, storage, lobby, plant and workshop with my `room.py`, each exit 0, all 20 models built again: **20 models under `public/props/` and `data/props.json` hold byte for byte** (MEASURED: sha256 of the 21 files before and after; `git status` names no file). The same on `b625dd5` before the merge. This bundle does not touch `pipeline/blender/room.py` (R220: the court is not built again).

## Checks

The whole chain ran on `b625dd5` (the bust and the cure merged into team/play, on build `c2de70e`), 11:33 PM to
12:25 AM MT:

| check | last line (MEASURED, from the step logs) | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | data/rooms.json is up to date | 0 |
| `npm run determinism -- --samples 2` | DETERMINISM PASS; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 | 0 |
| `npm run smoke` | SMOKE PASS | 0 |
| `node tools/measure.mjs --probe --tier quest` | PASS; BUDGET  a frame for two eyes: triangles 493,637 of 1,300,000 under   draw calls 185 of 200 under BUILT   programs: 349 at the start, 349 after lap 1, 349 at the end | 0 |
| the same with `--copies all --things night` | PASS; BUDGET  a frame for two eyes: triangles 493,637 of 1,300,000 under   draw calls 185 of 200 under BUILT   programs: 354 at the start, 354 after lap 1, 354 at the end | 0 |
| `node tools/measure.mjs --start --size 640x360` | PASS; quest: ok True, same pictures True, programs at ready 349 and at dawn 349, geometries 173, textures 61, night ended True, errors 0, pictures aaaf4e55540bfee5, a6e7a2b664ce9a9d, loading step 53448 ms, ready with it 73939 ms, without 8264 ms; desktop: ok True, same pictures True, programs at ready 202 and at dawn 202, geometries 183, textures 78, night ended True, errors 0, pictures 6f139aca7d6f74ce, aac1ed81d78b5e76, loading step 35799 ms, ready with it 50383 ms, without 7611 ms | 0 |
| `node tools/measure.mjs --same --tier quest` | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise | 0 |
| `node tools/measure.mjs --same --tier desktop` | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (7 bytes: desktop hall-arch), 0 differ otherwise | 0 |
| `node tools/measure.mjs --probe --tier desktop` | PASS; BUDGET  triangles 843,044 of 2,000,000 under   draw calls 120 of 1,000 under BUILT   programs: 202 at the start, 202 after lap 1, 202 at the end | 0 |
| `node tools/things.mjs --only makers` (the night builder's tool, run and not edited) | THINGS FAIL | 1 |
| `npm run gate` | FAIL  branch  on team/play; GATE FAILED (1) | 1 |

On the tip `f91e9d2`, after the merge of build `7c2a331` and the fold (12:27 to 12:38 AM MT):

| check | last line (MEASURED, from the step logs) | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | data/rooms.json is up to date | 0 |
| `npm run determinism -- --samples 2` | DETERMINISM PASS; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 | 0 |
| `npm run smoke`, first run, 12:28 AM MT | NO PASS LINE: `page.goto: Timeout 30000ms exceeded` at the fourth page (`?mode=capture&take=court-sweep&samples=1`); the three pages before it without an error | 1 |
| `npm run smoke`, second run, 12:34 AM MT | SMOKE PASS | 0 |
| `npm run smoke`, third run, 12:36 AM MT | SMOKE PASS | 0 |
| `node tools/measure.mjs --probe --tier quest` | PASS; BUDGET  a frame for two eyes: triangles 493,637 of 1,300,000 under   draw calls 185 of 200 under BUILT   programs: 349 at the start, 349 after lap 1, 349 at the end | 0 |
| `npm run gate` | FAIL  branch  on team/play; GATE FAILED (1) | 1 |

- **Smoke on the tip: one run of three did not pass.** The first run (12:28 AM MT) ended with exit 1: the load
  of its fourth page ran into the tool's limit of 30 seconds (`page.goto: Timeout 30000ms exceeded`); no check of
  the game failed and no page error was named. I stopped the chain there and ran smoke twice more with nothing
  beside it: "SMOKE PASS", exit 0, both times (12:34 and 12:36 AM MT). Cause of the first: UNKNOWN. Smoke passed
  on `b625dd5` an hour before (the first table), and in your chain184 with xr-37 and rooms-c-28k. I name it because
  a slow load would cost you a chain.
- The five pictures of the Film setting are the five of before, on both commits: `8d2d679286eddc0c`,
  `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`, `4ca2247e431a0520`.
- The gate fails on the one line "branch" alone.
- NOT run on the tip: the start check, the sameness checks, the desktop probe, the night builder's makers check
  (they ran on `b625dd5`, before the merge of `7c2a331` with xr-37 and rooms-c-28k).
  Say if they are wanted on the tip before the chain.
- `out/measure-start.json` is committed as the record (`dcb40f2`), of the run on `b625dd5`.

## REQUEST lines

REQUEST: to the night builder (`src/game/things.js`, `put`): when the plaster bust N19 breaks at home, show the
copy `N19/broken` in place of the flat patch: `showCopy('N19/broken', true)`, and `showCopy('N19/broken', false)`
when the night starts again. No `placeCopy` is needed: it stands at the pedestal's foot as built; if it is
placed, then on the floor (y 0), not on the pedestal's top: the shape holds the stump at 1.10 m itself. Today the
second shape is asked only for a thing drawn as a copy (`v.as === 'copy'`); the bust is drawn as a body, so
`copyAt('N19/broken')` is not asked. Where the bust breaks away from its pedestal, keep the patch. With it the
line R324 of `tools/things.mjs --only makers` passes again for N19.

REQUEST: to the lead: say whether `bust_broken` should move out of `loose.py` into the court's own list (that
needs `room.py` and the court built again), or stay.

## Open items under my name

Unchanged from play-58, plus: bust N19, broken shape, rough (three tries used). The ruling on the left glove out
of the flashlight is with you (mail of 11:34 PM); nothing was added to the hands.
