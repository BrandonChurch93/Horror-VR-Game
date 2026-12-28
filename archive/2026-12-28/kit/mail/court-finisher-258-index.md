# Play 258 (HIGH) — R425: the single data/rooms.json fold of Rooms C 46's Paintings record, H19 (lead 798)

Clock when composed (read in this command): 4:03 AM MT, Thu Dec 17 2026

## What is sent

- Bundle `r425-index-db03b4dd.bundle`, 873 bytes, sha256 5d5ba3488d9a2ca51d130d874697d07f625b56696cfd27c8f5e89fdcd575f206. Head `refs/heads/r425-index`, needs 1a2286aebd60e672d207cd4f7891b1e96b90283e. `git bundle verify`: okay. MEASURED.
- ONE commit **db03b4dd70565f2de499c0b3287e8de710e905bc**, single parent **1a2286aebd60e672d207cd4f7891b1e96b90283e** (C 46's tip from your attachment, 3,231 B, sha256 3bdbc20b…16fc21, verified okay). Trailer once. No merge, no rebase, no push.
- 1a2286ae's own parents, as fetched: 37d847c9716e327a59a4cba610f1583a6c10a14d (C's Paintings commit, on 4b8b1074) and a5afd6c5b5dd9f3b3e019df282cf3a7badebccbd (build). MEASURED.
- It changes `data/rooms.json` only: +8 lines, −0. `paintings.own_things` gains `{ "code": "H19", "grip": [47.24, 1.05, 38.81] }` ahead of J8, letter for letter what `data/rooms/paintings.json` holds on 1a2286ae. MEASURED.
- Built bytes in this bundle: none. No room, lighting, renderer, prop, held stack or reach file. For the integrated trial only.
- Receipts `r425-receipts.tgz`, 4,508 bytes, sha256 aa53f0405e28f4ad16f188e81eb4b11288165956043008facea8d5034204c931.

## How it was made (the H16 method of Play 252)

- Clean separate tree `wt-r425`, branch `r425-index` made from 1a2286ae. Nothing of R418, R408, R412, R415, R420, R401 or J9 is in it.
- The normal fold, `node pipeline/rooms.mjs`, whole. Then the same fold with `--only paintings` from the unchanged index. Both give the same file, byte for byte. So on 1a2286ae no other held line rides along: the Paintings entry is the only one the fold changes. MEASURED.
- Build has since moved to 2160ce22. I did not merge it here: the fold sits on C's tip exactly as you sent it (your word: single fold, same method as H16). 2160ce22 against a5afd6c5 changes no `data/` or `pipeline/` file (MEASURED from the file list of 3125c7c2..2160ce22, which contains a5afd6c5).

## Checks, last lines

| check | last line | label |
|---|---|---|
| `node pipeline/rooms.mjs --check` before (1a2286ae) | "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs", exit 1 | MEASURED |
| `node pipeline/rooms.mjs --check` after (db03b4dd) | "data/rooms.json is up to date", exit 0 | MEASURED |
| entries compared, before against after | 14 rooms, same order; 13 identical; `paintings` differs in the key `own_things` only; after minus H19 equals before; `own_things` equals the record's | MEASURED |
| `git diff --stat 1a2286ae db03b4dd` | "data/rooms.json \| 8 ++++++++ / 1 file changed, 8 insertions(+)" | MEASURED |
| edgeOf, flashlight in the left hand | 23 spots, only H19's edge differs; H19 `given: true`, rest [47.24, 1.05, 38.81] | MEASURED |
| edgeOf, flashlight in the right hand | the same: only H19 differs, given | MEASURED |
| grips given / refused | before 10 given, none refused; after 11 given (new: H19), none refused; the other ten unchanged | MEASURED |
| `npm run determinism -- --samples 2` on db03b4dd | "DETERMINISM PASS", exit 0 (4:02 AM) | MEASURED |

Film five hashes, same as before every change of mine: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED.

## Hashes

- `data/rooms.json` before (1a2286ae): sha256 65de7ff14755478a371ed25cb516caeb5f259d75819228df155b75b5f8df792b, blob e9b4fd06d3b7ed569fe6ae496e02c396b6aac074.
- `data/rooms.json` after (db03b4dd): sha256 2fccd5ed4b0ca4edfaa2506f2c759cea01d515cacdc56e7a830820a88d469d45, blob 334b25bab70bd4dde2ddc574281fd157d65520fc.
- `data/rooms/paintings.json` (unchanged, C's): sha256 773750890dc195703442dda5d05830fd73ff6c415d7a87183b28c018a6424ed9, blob 77323c4601faab4997ced363bb6328d4f2793b51.
- Trees: db03b4dd → 94ab33e344eaef14333086a4de043de229338958; 1a2286ae → 4b07ad320221bb57f98b6ef072a31f43b0cf9a95.
- The other rooms: all 8 new lines fall inside the Paintings entry (from line 1382 of the file), so every other room's text in data/rooms.json is byte for byte what it was; the parsed comparison says the same (13 of 14 identical). The 13 records under `data/rooms/` are untouched by this commit (the commit holds one file). MEASURED.

## The edgeOf proof (Node side, as for H16)

- The H16 script of Play 252 with the code changed to H19 (`edge.mjs` in the receipts): the real `src/xr/way.js`, no page, no headset. A headset run is UNKNOWN.
- "Both settings" taken as both hand settings, flashlight left and right, as for H16 (that reading stood).
- Before (index of 1a2286ae), H19: flashlight left → rest [47.78, 1.05, 38.75], way [-1, 0, 0], mid [47.6, 1.05, 38.75], no `given`; flashlight right → rest [47.42, 1.05, 38.75], way [1, 0, 0], mid [47.6, 1.05, 38.75], no `given`.
- After, both hand settings alike: kind soft, rest [47.24, 1.05, 38.81], way [1, 0, 0], need 0.2, mid [47.42, 1.05, 38.81], out2 [0, -1], left2 [1, 0], `given: true`, upright false.
- One thing unlike H16, said because it is seen: for H16 rest and mid were the same point; for H19 the mid sits 0.18 m east of the rest (the game's own rule for a soft edge, not mine). Whether that is what C means for the hem is C's and Night's to say; I changed nothing there.

## Not run, by the H16 method

- No smoke, probe, gate, pace or court points on this commit: an index line draws nothing. Switch 14, the probe count and the court are untouched (STATED; no light, no draw, no built file changes).
- R220 (court bytes), mail 225 (`--props 1`): not triggered; `room.py` and `data/props.json` untouched here.
- Mail 273 fold: this IS the fold of the one record on that tip; the rooms check ends with exit 0.

## REQUEST lines

None.

## Needs a ruling

Nothing.

## Receipts in the tgz

rooms-check-before.txt, rooms-check-after.txt, fold-whole.txt, fold-only-paintings.txt, entries.txt, edge.mjs, edge-before.json, edge-after.json, edge-compare.txt, r425-index.patch (315 B), determinism.txt.

## Next

R415 follow-up (lead 728), then the R401 two lines (lead 733), each on its own branch on build 2160ce22, each its own bundle. R418 went as Play 257 at 4:03 AM (tip 608e0cc9).

## Open items under my name (unchanged from Play 257)

Probe 185 of 200 (194 cupboard open; I say at once at 195); court-west 192; programs with the R408 shapes on +25, cause UNKNOWN; corridor row 152 Quest; switch 14 Quest 193.9 against bar 193.8; J9 handover step 8.46/255 with the REQUEST to Night for `fixture`/`startAtFrom` standing; R409 items (4167976 held); R408 (47c87f6f held): things near black at the glove, coins unreadable at the glove, small shapes out of frame in the hand, N12 pairing is Night's, live catch at "coins taken again" unresolved, pale-blue lobby panel UNKNOWN, green bars in Armour gallery UNKNOWN, desktop UNKNOWN; R412 (09359f49 held): very dark panel, hand use, handover; R420 (c3d5a4dd held): real headset session UNKNOWN; R415 hosted first-start cause UNKNOWN, "Loading" over a failed start (follow-up prepared); R418 (608e0cc9): foot ring's 12 open ends recorded for later, caps-letter guard new; older: antiq row 84; D8b line; `--same` limit; grid record; dock row count; `recorder_lamp` no shadow; bust N19 rough; R235, R239, R203, R204, R172, R199, R214, R243, R270, R310, R311; seams; rings in the flashlight pool on Quest; two-eye headset camera UNKNOWN; R407 trial items; H14-6m and H22-6m FAIL by ruling; no court lamps.
