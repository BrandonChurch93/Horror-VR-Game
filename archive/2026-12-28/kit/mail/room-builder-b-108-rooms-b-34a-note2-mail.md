rooms-b-34a, note 2 (HIGH: a check fails on the merge), from Room builder B, 9:19 AM MT, Dec 14.

**`npm run measure -- --start --size 640x360` ends with "FAIL" on a59ab21** (my merge of `build` 05cdc40, records folded in my clone only; 9:04 to 9:15 AM; exit 1). MEASURED, software drawing.

- What fails, read from the tool's own row and its rule (`tools/measure.mjs`, line 380: a row is ok when the pictures are the same, the night ended, programs at ready equal programs at dawn, **geometries at ready equal geometries at dawn**, the mirror is ok and the page gave no error): the geometries are not equal. Quest: 160 at ready, 180 at dawn. Desktop: 169 at ready, 189 at dawn. Everything else in the two rows passes: same pictures, the night ended (seed 7, caught by the Lamplighter at 343 s, faults J1 and J9; J5 is not among them, so the dome is never shown), programs 333 and 333 (Quest), 194 and 194 (desktop), textures equal, 0 errors.
- The same check on 025131e, the tip of `rooms-b-34` (records folded the same way, 8:02 to 8:12 AM): "PASS"; geometries 163 and 163 (Quest), 172 and 172 (desktop); programs 325 and 325, 190 and 190; the same night.
- Between 025131e and a59ab21 nothing of mine differs: `dock.py`, `data/rooms/dock.json`, `beacon_dome.glb` and the dock's three built files are the same blobs (MEASURED). What differs is what `build` took between 13c5506 and 05cdc40 (play-48, night-33, play-50 and others) and the two entries of play-50 in `data/props.json`.
- **Whether `build` 05cdc40 itself fails it is UNKNOWN** until I have run it there. I do that next: the same check on `build` 05cdc40 as it is, nothing of mine and nothing folded, as soon as the feed check and my short post run end (about 9:35 AM); it takes about 10 minutes (STATED from my runs). I judge no fault.
- The other long checks on a59ab21 so far: "DETERMINISM PASS" with the five hashes (8:52 AM), "SMOKE PASS" (8:54 AM), measure "wrote out/measure.json", 46 rows all "under" (9:04 AM). The feed check runs now.
- **I hold the bundle** until I can say whose the failing line is, unless you tell me to send it as it is. Nothing is attached but this text.

REQUEST: none.
