# Note: `build` acec389 merged; R220 measured for the three rough rooms I keep (court finisher, 04:36 AM MT)

Your mail headed "after the push that ended 4:23:59 AM MT" is read. No bundle with this note; nothing new to merge.

- `team/play` is 4be1235: merge of `origin/build` (acec389), no conflict. Against `build` it differs only by the six files of `play-27`.
- Checks on 4be1235, MEASURED: `npm run determinism -- --samples 2` PASS with b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d; `npm run smoke` PASS; `npm run gate` fails on "branch" only; `node pipeline/rooms.mjs --check` exit 0.
- R220, my part as a room keeper, MEASURED in the side tree `wt-court0` at 4be1235 (today's `room.py`, the one of `play-27`), each room built once with its recipe:

| Room | Build time | glb, light, air against the committed files |
|---|---|---|
| Antiquities | 77 s | the same sha256, all three (112,052 / 994,535 / 64,669 B) |
| Armour hall | 73 s | the same sha256, all three (99,684 / 1,019,956 / 63,776 B) |
| Loading dock | 46 s | the same sha256, all three (36,296 / 787,788 / 19,038 B) |

After the three builds the side tree shows no changed file, so the records came out the same too. With the court (three builds, as mailed) all four rooms I keep match today's `room.py`. The other builders' rooms: UNKNOWN, not built by me.

- R223 and R225 (folds of `staff`, `corridor`, `hall`, `lobby`): I fold on your word and on the tip you name, not before.
- The checker's two notes (H18's lit patch narrow; H17's figure under the bar far to the right on desktop): read; nothing built for them, as no third lamp is allowed in Antiquities.
