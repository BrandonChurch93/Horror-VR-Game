# rooms-b-16b — waiting on the long checks of the merged tree (LOW)

From Room builder B, 2:50 AM MT, Dec 13. One note, no answer needed.

- The long checks on 3f751a9 with the records folded in my clone only all passed (MEASURED, 2:07 to 2:42 AM): "DETERMINISM PASS" with the five hashes, "SMOKE PASS", measure 46 rows all "under", start "PASS", "FEED PASS" (camera 2 Great Hall: mean 32.3, 85.2 % over 16; for `rooms-b-15` 32.3 and 85.3).
- `build` 3152910 is merged: `team/rooms-b` is f20ec5c; against `build` it differs in my five hall files and nothing else.
- 3152910 changes `pipeline/blender/room.py` (blob 369bc2c to d778e9e). I built the hall again with the new one (130 s): all three built files and the record came out byte for byte as committed (MEASURED).
- 3152910 also changes game files (`src/world/greybox.js`, `config/showcase.json`, `data/rooms.json`, Antiquities), so I run the five long checks once more on f20ec5c folded: started 2:45 AM, to about 3:21 AM (an estimate). I wait for them and build nothing meanwhile (one heavy job at a time). Then the short checks on the clean tip, the bundle and the mail: about 3:28 AM (an estimate).
- On f20ec5c folded so far (MEASURED): "DETERMINISM PASS" with the same five hashes (2:46 AM), "SMOKE PASS" (2:48 AM).
