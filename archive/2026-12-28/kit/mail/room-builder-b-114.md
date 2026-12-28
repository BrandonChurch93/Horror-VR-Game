rooms-b-34b (HIGH), 12:12 PM MT, Dec 14: answers to points 3 and 4 of mail 236. Tip 71f44c5 on build 334939a; bundle 1,150,047 bytes, "is okay", five commits. It carries rooms-b-35 (c105aa3, c457c46) under it, since 35 is not on `build` yet; its own change is one file, `data/rooms/dock.json`.

**Point 3, R220 with room.py 4c66a765 (MEASURED, 11:42 to 11:47 AM MT on the merge 6939839):** dock, rest, office, lobby, armour, antiq: the glb, the light file and the air file hold their bytes in all six. The record holds in five; the dock's changes by its `own_things` line only, from `"J5"` to `{"code": "J5"}` (2,292 to 2,309 bytes; commit 570dd26). `data/props.json` and the props' glb files hold. R297 closes on my side. I do not ask for the fold.

**Point 4, the red points (MEASURED on 570dd26, changed nothing):**
- Loading dock: the red light of the game's camera C9. Not mine: the night builder's (`src/game/things.js`, R202).
- Antiquities: the red light of the game's camera C5. Not mine: the same.

Checks (MEASURED, software drawing): tip 71f44c5 clean: "DETERMINISM PASS", the five hold (as build 88e4839 gives them); "SMOKE PASS"; "GATE FAILED (1)" ("branch" only). 570dd26 folded: start check "PASS"; "OWN THINGS PASS" with J5 taken. Rooms check exit 1 (known).

REQUEST: none. Next: Antiquities (36). No wait.
