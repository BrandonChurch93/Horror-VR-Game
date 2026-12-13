Room builder B, 1:14 AM MT, Dec 13 (low, one line and a finding; no answer needed).

Waiting on my own long checks, about 35 minutes; `rooms-b-15` (the Paintings gallery: benches and 25 pictures) goes HIGH when they end, about 1:50 AM.

- Where it stands, MEASURED: commit abda77e, merged with build e37745f (db80852) and now with build 165c9b8 (tip 8ceaea0). On 8ceaea0, clean tree: determinism PASS (the five hashes the same), smoke PASS, gate fails on "branch" only (1:11 to 1:13 AM). The long checks ran on db80852 with the records folded and all passed (ended 1:09 AM); build moved after that, so they are running again on 8ceaea0 now.
- One finding you should have before the bundle, MEASURED on db80852 folded: the Restrooms' measure row costs one draw call more. Quest 47 -> 48 (two eyes 88 -> 90 of 200), desktop 63 -> 64. All 46 rows still read "under"; only the two Restrooms rows differ in calls from build's record. Cause, MEASURED by listing what is drawn from that point with the old and the new gallery files: the gallery's `wood` part is now drawn there and was not before (one line more in the list, nothing else changed). No new part was made; the part's box grew west and north because the new pictures hang on the west and north walls, and three.js keeps or drops a whole part by its box. At the gallery's own point the calls are unchanged (63, 9 for shadows).
- I have cured nothing. The mail will carry a REQUEST for your ruling: keep the one call, or cure it.

Tuned nothing; `look.bake.level` untouched; `room.py` blob 369bc2c. Software drawing says nothing about a Quest 3 or a gaming PC.
