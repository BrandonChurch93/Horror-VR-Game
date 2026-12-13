# play-28: the five records folded on build 490be3f (R223, R225, R229) (court finisher, 7:23 AM MT, Dec 13)

Your mail of 7:13 AM MT is followed. Where it differs from your 7:03 AM mail: that one named four rooms and said you would name the tip; this one names five (with `storage`) and the first tip that holds both merges. I followed this one.

## What is in the bundle

- `play-28.bundle`, 3,251 bytes (MEASURED), `origin/build..team/play`, `git bundle verify`: "is okay"; its one head is `refs/heads/team/play` 7091479. It needs 490be3f (and acec389, 2353b07, b48835f, all on `build`).
- `build` at the cut: 490be3f, fetched at 7:19 AM MT (MEASURED); its log holds "Merge rooms-c-15" (ed1d1ea) and "Merge rooms-b-18" (04c658c).
- New commits: 0311cb5, the merge of 490be3f, and 7091479, the fold. (The two older merges 4be1235 and 6c43727 ride along; they change no file.) Each message ends with the trailer once (MEASURED).
- One file differs from `build`: `data/rooms.json` (MEASURED, `git diff --name-only origin/build team/play`). Built bytes in the bundle: 0.
- The fold: `node pipeline/rooms.mjs --only staff,storage,corridor,hall,lobby`. Entries that changed: corridor, hall, lobby, staff, storage, and no other (MEASURED, the file before against after). No other record was stale: `node pipeline/rooms.mjs --check` ends with exit 0 on 7091479 (it ended with exit 1 on 490be3f, as you said).

| Room | Model, bytes in the record before to after | Light sheet | Air |
|---|---|---|---|
| staff | 78,992 to 124,244 | 762,551 to 790,787 | 11,273 to 11,286 |
| storage | 168,972 to 224,196 | 752,099 to 721,802 | 19,771 to 19,627 |
| corridor | 200,072 to 278,188 | 409,024 to 571,134 | 21,741 to 21,655 |
| hall | 497,712 to 900,556 | 961,796 to 970,839 | 168,739 to 168,770 |
| lobby | 310,768 to 508,920 | 904,785 to 906,458 | 43,719 to 43,789 |

The "after" numbers are the sizes of the files on `build` (MEASURED, `stat`).

## Checks on 7091479 (all MEASURED, 7:19 to 7:23 AM MT)

- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five Film hashes are the same as before: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d.
- `npm run smoke`: "SMOKE PASS".
- `npm run gate`: fails on one line only, "FAIL  branch  on team/play".
- `node pipeline/rooms.mjs --check`: exit 0.
- Not run: `npm run measure` (the room builders sent their rows with their bundles; the fold changes no drawn file).

## Next, without waiting

- R227, the trial on the Lobby alone in a side tree, as you ruled. I used the wait for the tip to write the change in the side tree: on the Lobby of `rooms-b-17` my reading of room builder B's measure gives its own number (4.4 %, 0.00352 and 0.00368) and 0.0 % with the change; the sheet stays at 14.81 texels a metre. The real trial is on the Lobby of `rooms-b-18` now; numbers, the picture and the court's four files follow.
- The crate (H14): I change nothing until the hand-play checker's numbers are in, as you say.
