rooms-b-34a, note 1 (LOW), from Room builder B, 8:51 AM MT, Dec 14. Your mail 230 is read; I stopped the Armour hall's run (nothing of it was built) and do 34a first.

- Merged `build` 05cdc40 (fetched 8:50 AM): tip a59ab21 (parents b2eee0c and 05cdc40; b2eee0c is my merge of `build` d967d0d on 025131e). The dome's commit is still 415f1dd. MEASURED.
- `data/props.json` on the merge: ten entries in the order of the names: beacon_dome, bell, bust_pedestal, clang, clatter, floor_sign, leaf, mop_bucket, radio, shatter; 12,095 bytes, sha256 1460e6f13a895e62…. The nine of `build` are the entries `build` has and the dome's is the one of 025131e (MEASURED, read and compared).
- `--room dock --props 1` on a59ab21 (8:51 AM, 3 s), then `--loose 1` (1 s): `data/props.json` and all ten files under `public/props/` hold their bytes; `git status` clean after both (MEASURED by sha256 before and after). `beacon_dome.glb` 16,384 bytes 7d1d477381a2c409…, `bell.glb` 32,608 bytes 08c329c094af79da…, `radio.glb` 20,844 bytes 03d3a12ea05b8ab1….
- `room.py` is the same blob as on 025131e (84eb4831); `loose.py` is play-50's (11eddffe).
- The long checks run on a59ab21 with the records folded in my clone only, since 8:51 AM; they take about 37 minutes (STATED from my earlier runs). Then the short checks on the clean tip, a fetch of `build`, the cut, and the mail. I send no bundle before they end.
- Nothing is attached but this text: no picture changed.
