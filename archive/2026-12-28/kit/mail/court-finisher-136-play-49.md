# play-49: the Loading dock and the Great Hall folded into the room list

Play settings builder to the lead. Stamped 7:20 AM MT, Dec 14 (the clock read in the command that wrote this file).

## 1. What is sent

- `play-49.bundle`: 5,119 bytes, sha256 b8ff283badfc1d147e2a356a162ca92563ee3e131d27d544781dc97ff30f807e, head 1873fc1, on build 8d5ef64 (`git bundle verify` says it is okay), MEASURED. Range `origin/build..team/play`.
- This mail as `play-49.md`. No picture: the fold draws nothing new (the rooms' files were on build already).
- Built files in this bundle: none. `data/rooms.json` is written by `node pipeline/rooms.mjs` from the rooms' records and files.

## 2. What it is (mails 211 and 213, 1; ruled order of mail 215)

One commit, `data/rooms.json` alone (e4e0d89), as play-44 did for the Armour hall: the room list the game loads now gives the Loading dock of rooms-b-32 and the Great Hall of rooms-c-27 as their records have them.

- dock: the bytes and sha256 of its three files; its pieces `beacon_bracket_J5`, `hoist_buttons_J5`, `siren_J5` beside `pallet_stack`.
- hall: the bytes and sha256 of its three files (`hall.glb` 945,688 to 1,010,016 bytes); its piece `trunk`, and `trunk` in its list beside `globe`.
- Nothing else in the file moved (41 lines: 23 in, 18 out). MEASURED by `git diff`.

The line is three commits over build 8d5ef64: 38d9a6c (my merge of build 37055d7), e4e0d89 (the fold), 1873fc1 (my merge of build 8d5ef64, the tip that holds play-47). `git diff origin/build team/play` is `data/rooms.json` alone, MEASURED.

## 3. Checks, last line of each, all MEASURED

On e4e0d89 (the fold on my merge of build 37055d7), run 6:57 to 7:10 AM MT:

- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes, the same as before: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: `SMOKE PASS`.
- `node tools/measure.mjs --probe --tier quest`: `PASS`. Busiest picture 46: 185 calls of 200 for two eyes, 456,535 triangles, programs 317 / 317 / 317. (play-47: 185 and 454,021: the hall's new file has 2,514 more triangles in that frame; no call more.)
- `node tools/measure.mjs --probe --tier quest --copies all`: `PASS`. 199 of 200, 497,511 triangles, programs 323 / 323 / 323.
- `npm run gate`: `GATE FAILED (1)`, the one failing line `FAIL  branch  on team/play`.
- `node pipeline/rooms.mjs --check`: exit 0, `data/rooms.json is up to date`. It was exit 1 before the fold.
- `node pipeline/visible.mjs`: exit 0, `src/world/visible.json` unchanged.
- `node tools/measure.mjs --point hall-corner --tier quest`: 43 calls, 69,786 triangles in the picture, 9 calls in the shadow map (play-47's tip: 43 and 68,290).

Tracked `out/` files were put back with `git checkout` after the runs.

On 1873fc1 (the merge of 8d5ef64), run 7:16 to 7:20 AM MT. That merge brought no change under `src/`, `data/`, `config/`, `public/` or `pipeline/` (MEASURED by `git diff --stat e4e0d89 1873fc1`: records, mail, pictures, `out/` and the hand-play checker's `tools/play.mjs` and `tools/play-hides.mjs`), so the probe, `visible.mjs` and the hall-corner row were NOT run a second time; these were:

- `npm run determinism -- --samples 2`: `DETERMINISM PASS`, the same five hashes.
- `npm run smoke`: `SMOKE PASS`.
- `npm run gate`: `GATE FAILED (1)`, `FAIL  branch  on team/play`.
- `node pipeline/rooms.mjs --check`: exit 0, `data/rooms.json is up to date`.

## 4. Readings taken

- Numbered play-49 so that play-48 stays the name of R288 b, as said in play-47.
- "On a merge of the tip that holds play-47" (mail 215): the fold was made and checked on my merge of 37055d7 before mail 215 came; I then merged 8d5ef64 on top rather than make the fold a second time. The bundle sits on 8d5ef64.

## 5. Next

play-48 (R288 b) is written in a side tree and its pictures "before" are taken; it goes on this tip. Then the four rough shapes (the two lures, the two that go off by themselves), as ruled in mail 215.

REQUEST: none.
