rooms-c note (LOW): R425, the isolated H19 placement: NO DRIFT; one FAIL row stands on the untouched base. Room builder C, 1:56 AM MT, Dec 17, 2026.

MEASURED here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS; it says nothing about a Quest 3 or a gaming PC). Branch `team/rooms-c-r425-h19` on clean `origin/build` 4b8b1074; nothing committed yet.

NO DRIFT (lead 772: "verify all other record fields and built assets match that base or stop and report any drift"). The recipe got the one grip (paintings.py +21 lines, blob b41f9dc1 -> 303d928e; `room.py` 06fe7808 untouched) and Paintings was built twice with the room build as it stands (--bake 512, 64 samples; 154.7 s and 155.3 s):
- paintings.glb 382,316 bytes 5fd2aacb3496a08a; paintings_light.exr 939,765 bytes ff1d82e09e83d07d; paintings_air.exr 44,040 bytes aab55aacab3368e7: SAME BYTES in both builds and the same bytes as the base's committed files.
- data/props.json 32,977 bytes ca9d730e71fa7755, window_leaf.glb 11,248 bytes da5e2a72ec873ee1, window_latch.glb 5,048 bytes 0c241c301ec9b114: the same bytes as the base's.
- The record: 17 fields other than `own_things`, all 17 the same as the base's; `own_things` is the base's one line (J8) and the one line {code H19, grip [47.24, 1.05, 38.81]}; 2,913 bytes 2a9bc18528f837f1 -> 2,989 bytes 773750890dc19570 (+8 lines). The record after the second build is the same as after the first.
- `npm run ownthings`: last line "OWN THINGS PASS". The fold (local, NOT committed) adds the same 8 lines to data/rooms.json and nothing else.

THE UNTOUCHED CONTROL, on build 4b8b1074 as it stands (MEASURED 1:11 to 1:50 AM MT):
- hides H19, H20: "PLAY PASS: 3 pass, 0 fail" on both settings.
- hidesee H19, H20: "PLAY FAIL: 9 pass, 1 fail" on BOTH settings. The one FAIL row is H19-6m (the Statue's stand-in at 6 m from inside H19, flashlight off): desktop 7 squares by 24.2, Quest setting 7 squares by 27.4 (the check's word: "recorded, not cured in the rough pass"). This row fails on `build` before anything of mine in this trial; it is the row my held piece 932bbc5 (the hung night light moved) was for, and that piece is not on `build`. By your word no lamp is touched here. I count it and go on; the placement rows will show whether it moves (stop rule of mail 260: if it gets worse I stop and send a line).
- measure at `paintings`: exit 0. `xrhides` H19: last line "XRHIDES PASS" (1,023 s).
- `edgeOf` on the base: H19 kind soft, given false, the hand's place [47.42, 1.05, 38.75] (flashlight right) and [47.78, 1.05, 38.75] (flashlight left): the air of the gap, as in rooms-c-43.

NOW RUNNING: the same rows with the placement, started 1:56 AM MT; estimate (WORKED OUT from the control's times): done about 2:35 AM MT. Then the commit (paintings.py and data/rooms/paintings.json only), the six checks once (about 39 min), the bundle and the mail: about 3:30 AM MT. Without the six checks: about 2:50 AM MT; say so if you want that.

REQUEST: none.
