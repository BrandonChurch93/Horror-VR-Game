# night-r396a: R396 A, each hiding spot says what covers it and whether that covering is gone on a shut night

Written 7:36 PM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead. Answer to lead 643 and 675, part A. Part B is its own bundle (night-r396b) and is not in this one.

## What is sent

night-r396a.bundle: `origin/build..team/night-r396a`, tip c9baf9fc, which holds build 120fa459 (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). Four commits, each with the trailer once; de2f7747 and 1c6d2d30 are not ancestors (checked). The branch is cut from build, not from team/night: it holds nothing of night-56.

- 346f0415, R396 A. `src/game/body.js` (+10, -1): `body.hides[i]` gains `cover` ('coats', 'curtain' or null) and `coverGoneWhenShut` (true or false). They are said once, from the same rectangular piece of the map's furniture that `dressOf` used (`map.furn`, the piece the spot's `obj` names, shape `rect`: id `coats` gives coats, id `alcove` gives a curtain), never from the spot's words. `src/game/things.js` (+10, -5): `dressOf` now reads the body's field in place of making the same test itself; its geometry is not touched; a readback `covers()`. `src/game/game.js` (+3, -1): the readback. `tools/hidecover.mjs`: the check.
- c80e4280: merge of build beca7f33. 5679874f: the record `out/hidecover.json`. c9baf9fc: merge of build 120fa459.

HOOK SHAPE CHANGE (for tests, nothing taken away): `window.__game.things().hides[i]` carries `cover` and `coverGoneWhenShut`; `window.__game.things().covers` is new: for each spot with a covering of the night's own, `{ code, cover, pieces, drawn }`, `drawn` read back from the mesh.

## What it gives (MEASURED by tools/hidecover.mjs)

| spot | cover | coverGoneWhenShut |
| --- | --- | --- |
| H19 | curtain | true |
| H21 | coats | true |
| the other 21, the 13 locked ones among them (H1, H2, H3, H4, H5, H9, H11, H12, H13, H14, H17, H18, H20) | null | false |

- `data/map.json`, `config/rules.json` and `data/nav.json` are byte for byte the files of origin/build.
- The page gives the same two fields for each of the 23 spots as the body made in Node, on the nights of seeds 1, 2 and 3 (seed 1: H19, H21 and H1 shut; seed 2: H19 shut, H21 and H1 open; seed 3: H19 open, H21 and H1 shut).
- Read from the mesh: on a night the spot is shut, 0 of its 2 boxes are drawn (seed 1 H19, seed 1 H21, seed 2 H19, seed 3 H21); on a night it is open, 2 of 2, each within the outline of the spot's own piece of furniture and between the floor and its top (seed 2 H21 at [33.1, 1.145, 35.52] and [33.1, 1.145, 35.36]; seed 3 H19 at [46.87, 1.25, 38.84] and [48.33, 1.25, 38.84]). At the title, before any night, both are drawn, as before this change.
- No geometry changed: the two coats of H21 stand where `dressOf` put them (R395 is not touched and not in this bundle). No word, map, rule, timer or XR file changed.

## Checks on the tip c9baf9fc (MEASURED, records /tmp/r/n118/r396a/)

- `node tools/hidecover.mjs`: HIDE COVER PASS: 14 of 14 checks, nights of seeds 1, 2, 3, 1.0 min. Record: out/hidecover.json. (The record in the bundle is the run on c80e4280, 0.9 min, the same 14 of 14; the run on the tip was not committed again, the files it reads are the same.)
- `npm run build`: ✓ built in 915ms
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five film hashes are those of build 120fa459: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. `out/determinism.json` is the same as build's but for the commit field.
- `npm run balance`: PASS: all within 5 points (60 s, path search on demand)
- `npm run alive`: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- `node tools/measure.mjs --probe --tier quest`: PASS
- `npm run gate`: GATE FAILED (1), on the line "FAIL branch on team/night-r396a" alone.
- Not run on this branch: settings and words (no word and no setting is touched; they are run on R396 B, which touches what the screen shows).

## The 14 lines of the check

1. the body has 23 hiding spots and each carries `cover` and `coverGoneWhenShut` (true exactly where there is a cover)
2. each is what the check reads in the map by itself (the rectangular piece the spot is in)
3. they are the two spots named in the check by hand, no more: H19 a curtain, H21 coats; the other 21 have none
4. the spots whose words for a shut night are a lock, boards or a seal (13 in the map) are none of them
5. data/map.json, config/rules.json and data/nav.json are, byte for byte, the files of origin/build
6. every spot's words for a shut night are the map's own
7. the page gives the same two fields for each of the 23 spots as the body made in Node, on every night looked at
8. the nights looked at hold each of the two spots shut on one and open on one, and H1 shut on one
9. the mesh holds a covering for exactly the two spots, of two boxes each
10. on a night the spot is shut none of its covering is drawn (read from the mesh)
11. on a night the spot is open all of it is drawn, within the outline of the spot's own piece and between the floor and its top
12. at the title, before any night, both coverings are drawn, as before this change
13. a spot is the same place on every night it is open
14. the pages gave no error

All 14 ok.

## Decided, and why

- The field is made in `body.js` because `body.hides[i]` is made there and the lead asked for it "on the existing body.hides[i]"; `dressOf` reads it, so there is one test, not two.
- `coverGoneWhenShut` is true exactly where `cover` is not null: on build today both coverings of the night's own are taken away on a shut night, and nothing else is the night's to take away.

## Open

Nothing in part A. No REQUEST lines. Nothing needs a ruling.
