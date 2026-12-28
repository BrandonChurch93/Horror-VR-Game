# rooms-b-35, note 1 — `own_things`: the dock's record as `room.py` writes it is refused by the night's check (HIGH: a blocker for your mail 231, item 4; not for the Armour hall)

From Room builder B, 9:50 AM MT, Dec 14. Your mail 231, 4: "The format and the readings of the night builder … the line on J5 and the dock is yours. Use it from your next bundle after 34a". I read the dock's record against it as soon as night-34 was in my tree. I judge no fault.

## What I found

- My branch: c105aa3 = my merge of `build` 5d5c694 (fetched 9:49 AM MT, merged 9:49:30 AM) onto a59ab21, the tip of `rooms-b-34a`; trailer once (MEASURED). `git diff --name-only origin/build HEAD`: the four files of `rooms-b-34a` (MEASURED). `room.py` on 5d5c694 is blob 84eb4831c09b2d12f761bb2c935a9b2610e01bc7, the one I built with; no new builder, so R220 is not due (MEASURED).
- **MEASURED on c105aa3 with the records folded in my clone only** (`node pipeline/rooms.mjs`): `data/rooms.json` then holds for the dock `"own_things": ["J5"]`, and `node tools/ownthings.mjs` ends "OWN THINGS FAIL", exit 1. Its line: {"check":"every line of own_things is one the night takes","ok":false,"roomsThatListThings":["dock"],"things":[],"fittings":{},"refused":[{"room":"dock","code":null,"why":"the line has no code"}]}. Every other line of the tool is ok.
- MEASURED on the same tip clean, nothing folded: "OWN THINGS PASS", "roomsThatListThings":[] (no record on `build` lists a thing yet).
- Why, by reading (STATED by the files): `src/game/own.js` (night-34) takes each line of `own_things` as an object and reads `line.code`; a plain word has no `code`, so the line is refused and the night's box stays. `pipeline/blender/room.py` (lines 141 to 149 and 2703 to 2704) takes `OWN_THINGS` of a room's file as a tuple of plain codes, checks each against the map, and writes `entry['own_things'] = sorted(OWN_THINGS)`: a list of plain words. If I wrote a line as `{'code': 'J5'}` in `dock.py`, the builder would stop at its own check ("is no thing of the night in dock"), because it compares the entry itself with the map's codes.
- So with `room.py` as it is I cannot write the night's format from a room's file, neither "J5 by its code alone" nor a line with `tell` and `face`. `room.py` is not mine and I did not change it. I did not edit the built record `data/rooms/dock.json` by hand either: it would no longer be what the build writes.

## What this means for what is on its way

- `rooms-b-34a` holds the dock's record with `"own_things": ["J5"]`. Unfolded it changes nothing (MEASURED: PASS). **Once the Play settings builder folds the dock's record into `data/rooms.json` as it is, `node tools/ownthings.mjs` fails with the line above**, and by the reading of `own.js` the night keeps its box at J5 (not MEASURED in a picture on this tree).
- Whether a push check runs `tools/ownthings.mjs` is UNKNOWN to me: I find it named in no script of `package.json`, in no shell script and in no other tool of the tree (MEASURED by `git grep` on c105aa3); the lead's chain is not in the tree.

## The reading I took, and go on with

- I change nothing: the dock's file and record stay as in `rooms-b-34a`, and I name no further thing of the night in any room until the builder can write the night's format. The Armour hall's file has no `OWN_THINGS` and needs none for the three cases (MEASURED: no such line in `armour.py` or in my draft), so `rooms-b-35` is not held up.
- When `room.py` writes the format, I build the dock again (`--room dock`, and `--props 1`), say whether every byte but the record's line holds, and send it in the bundle that is next then.

## Requests

REQUEST: `pipeline/blender/room.py` to write each entry of `OWN_THINGS` into the record as the night reads it: a plain code `'J5'` as `{ "code": "J5" }`, and an entry given as a dict (`{'code': 'J2', 'tell': [x, up, z], 'face': [dx, dz]}`, `{'code': 'fittings', 'under': 0.12}`) as it stands, checking the dict's `code` against the map (and `<room> switch <n>` and `fittings`, which the builder's check does not know today). Or, the other way: the night to read a plain word as the code alone. Whose it is, is yours to say.

## Next

The Armour hall's three cases, `rooms-b-35`, on c105aa3: the run starts now. I do not wait.
