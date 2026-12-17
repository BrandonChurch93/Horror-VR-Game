# Play 252 (HIGH) — R302 H16 index return (lead 766)

Clock when composed (read in this command): 1:14 AM MT, Thu Dec 17 2026

## What is sent

- Bundle `h16-index.bundle`, 907 bytes, sha256 1b8f6faffaeed179c3ffab8abf7e64720c64763141008ddaf6411ac89fb4405f. Head `refs/heads/h16-index`, needs d8ebece52d4d7ad19ab169bceec90b79efbdaef6. `git bundle verify`: okay. MEASURED.
- ONE commit **70091332cbc82b54728646e81ad18bd971d077b4** on d8ebece5 (C45 H16-only, on build 4b8b10749cdd55f3fda835852ce0b598944243b9). Trailer once.
- It changes `data/rooms.json` only: +10 lines, −0. `hall.own_things = [{ code: 'H16', grip: [40.548, 1.02, 14.26] }]`, letter for letter what the room's record `data/rooms/hall.json` holds on d8ebece5. MEASURED.
- Built bytes in this bundle: none. No geometry, no bake, no file under `public/`, no `src/`, no `config/`.
- Receipts `h16-receipts.tgz`, 4,163 bytes, sha256 a1af5ae6470f4f8b905d0cee7bc6d57132b0c6d1b904f376bd8aca337f7a5084.

## How it was made

- Clean separate tree `wt-h16`, branch `h16-index` made from d8ebece5 as fetched from your attachment `rooms-c-45-h16-only.bundle` (2,063 B, sha256 46eadfe1…bdc0669). Not the R408 branch; nothing of R408, R418, R412, R415, R420 or J9 is in it.
- The normal fold, `node pipeline/rooms.mjs`, whole. Then, to see whether any other held line would ride along, the same fold with `--only hall` from the unchanged index. Both give the same file, byte for byte. So on d8ebece5 there was no other held line to exclude: the hall entry is the only one the fold changes. MEASURED.

## Checks, last lines

| check | last line | label |
|---|---|---|
| `node pipeline/rooms.mjs --check` before | "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs", exit 1 | MEASURED |
| `node pipeline/rooms.mjs --check` after | "data/rooms.json is up to date", exit 0 | MEASURED |
| entries compared, before against after | 14 rooms; 13 identical; `hall` identical but for the new key `own_things`; that key equals the record's | MEASURED |
| `git diff --stat d8ebece5 70091332` | "data/rooms.json \| 10 ++++++++++ / 1 file changed, 10 insertions(+)" | MEASURED |
| edgeOf, flashlight in the left hand | H16: `given: true`, rest [40.548, 1.02, 14.26]; 23 spots, only H16's edge differs | MEASURED |
| edgeOf, flashlight in the right hand | the same: H16 given, only H16 differs | MEASURED |
| grips given / refused | before 9 given, none refused; after 10 given (new: H16), none refused; the other nine unchanged | MEASURED |
| `npm run determinism -- --samples 2` on 70091332 | "DETERMINISM PASS", exit 0 | MEASURED |

Film five hashes, same as before every change of mine: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED.

## Hashes

- `data/rooms.json` before: sha256 80a1d7e4d39dad00c63bb1fad97c0339287986253f2213dd80ca89544d16e6af, blob 8983362c.
- `data/rooms.json` after: sha256 65de7ff14755478a371ed25cb516caeb5f259d75819228df155b75b5f8df792b, blob e9b4fd06d3b7ed569fe6ae496e02c396b6aac074.
- `data/rooms/hall.json` (unchanged, C's): sha256 6183a53f0754e5210dcac3e63a51a2eb3d8bbd6f2f4d6477e2c33485e33d01c9.
- Trees: 70091332 → 9ec4ef87…; d8ebece5 → a3ac6b16….

## The edgeOf proof, and the reading taken

- "Verify both settings with edgeOf": I took "both settings" as **both hand settings**, flashlight in the left hand and in the right (`XR.hands.light`). `src/xr/way.js` and `src/xr/own.js` read no Play setting (Quest or desktop), so the two Play settings cannot differ there: STATED from reading the files, not run on a page. If you meant Quest and desktop Play settings on a running page, say so and I run it.
- Node side only, with the real `src/xr/way.js`, the script `edge.mjs` in the receipts (modelled on your cover-reach check). No page, no headset. A headset run is UNKNOWN.
- Before (index of d8ebece5): H16's edge rests at [40.75, 1.05, 14], no `given`. After: rest and mid [40.548, 1.02, 14.26], `given: true`, left2 [0, 1], in both hand settings.
- Before the fold the game was therefore not using the builder's place for H16 at all, though the record had it.

## Not run, by your word

- No smoke, probe, gate, pace or court points on this commit: you run the full integration gates. Switch 14, the probe count and the court are not touched by an index line (STATED; no light, no draw, no built file changes).
- R220 (court bytes), mail 225 (`--props 1`): not triggered, `room.py` and `data/props.json` untouched.
- Mail 273 fold: this IS the fold of the one record on that tip; the rooms check ends with exit 0.

## Needs a ruling

- Only the reading of "both settings" above.

## Receipts in the tgz

rooms-check-before.txt, rooms-check-after.txt, fold-whole.txt, fold-only-hall.txt, edge.mjs, edge-before.json, edge-after.json, h16-index.patch (331 B), determinism.txt.

## R408, where it stands (no bundle yet)

- The trial tree's own run with the switch off and no address word ("plain") ended at 1:12 AM: 9 of 9 things, "DONE 9 things". The same script now runs on the tree before my change (e542e9ff, started 1:13 AM) so every stage's picture can be compared byte for byte: the negative control. Result UNKNOWN until it ends.
- After it: fold check again with the narrowed fold, the glove pictures (coins at rest and at the glove, N12 with Night's box hidden), desktop, merge of build 4b8b1074, checks, bundle. Then R418, the R415 follow-up, the R401 two lines.

## Open items under my name (unchanged)

Probe 185 of 200 (194 cupboard open; I say at once at 195); court-west 192; programs 385 cause UNKNOWN; corridor row 152 Quest; switch 14 Quest 193.9 against bar 193.8; J9 handover step 8.46/255 with the REQUEST to Night for `fixture`/`startAtFrom` standing; R409 items (4167976 held); R408: carried things near black in the hand, N12's spray wholly inside Night's box, N10 one pixel UNKNOWN, green bars in the Armour gallery UNKNOWN; R412 very dark panel, hand use, handover; R420 real headset session UNKNOWN; older items as in Play 250's file.
