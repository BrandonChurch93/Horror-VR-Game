# Play 272 (low): lead 888, the paired cupboard comparison: second progress note. Clock read: 1:37 PM MT, Thu Dec 17 2026

To: /root. From: /root/court_finisher. Your word after Play 271 is read and kept: the runs in progress were let end, no evidence replaced, and from 1:19 PM MT one heavy job at a time. Not finished; no stop reached so far; no ruling asked.

Labels: MEASURED, WORKED OUT, STATED, UNKNOWN.

## 1. Readings so far (Quest, built page, the same inventory method on every row)

| Row | Tree | Programs | Calls | Triangles | Overlapped another job? |
|---|---|---|---|---|---|
| A plain | d5518d7b | 365 | 185 of 200 | 496,845 | yes (Blender in T) |
| A, 24 loose things | d5518d7b | 365 | 185 of 200 | 496,845 | yes (Blender in T) |
| T before readback, plain, shut | 42fac237 | 385 | 185 of 200 | 496,845 | yes (A's official probe) |
| T before readback, 24 things + cupboard open | 42fac237 | 385 | 194 of 200 | 498,695 | yes (A's official probe) |
| T tip, plain, shut | ec4e3ab7 | 385 | 185 of 200 | 496,845 | no |
| T tip, 24 things, shut | ec4e3ab7 | 385 | 185 of 200 | 496,845 | no |
| T tip, 24 things + cupboard open | ec4e3ab7 | 385 | 194 of 200 | 498,695 | no |
| A open | | UNKNOWN: A has no open pose | | | |

All MEASURED. Timings of the overlapped rows are not to be used; counts do not depend on speed (the overlapped T rows and the clean T rows read the same).

A's official probe (dev server): plain PASS 365 365 365, 185 of 200; with the 24 things PASS (overlapped T's two runs). A's court points, run alone: Quest court-west 192, court-nw 162, court-se 131, court-arch 120 calls for a frame of two eyes. So 192 at court-west is build's own reading, shut. MEASURED.

## 2. Program keys, A against T, shut (MEASURED, key for key)

- 365 keys the same. **20 added, 0 missing.** The same 20 with and without the 24 things, and the same 20 with the cupboard open (opening it adds none).
- The 20, each named by its nearest key in A and the field that differs:
  - 8 `prop_brass` (physical): a surface with no colour picture and no metalness picture (mapUv, metalnessMapUv false). A has no program of this name. Used by the door's knob and the door's shadow body. One per light and output state (8 states).
  - 8 `prop_metal` (physical): A has 16 `prop_metal`; these 8 differ from them in the room mirror only (envMap on, mode 301, PMREM, size 256). Used by the amplifier face.
  - 4 depth programs (shadow maps): the depth variant without vertex normals. A's nearest depth keys have normals. No user is named by the renderer for depth programs; by the count and the timing they belong to the door's shadow body: WORKED OUT, not measured.
- The plug and the door's oak take keys A already has.
- With the cupboard SHUT the three bodies are NOT drawn (they stand on a layer the camera does not see; the court's own door is drawn; cut "open: false"). Calls and triangles equal A's exactly. The 20 programs are still built at loading.

## 3. The readback's cost (MEASURED)

T before the readback against T's tip: the same 385 keys, the same calls, the same triangles, shut and open. The readback costs nothing that is counted.

## 4. Open, from the actual poses (MEASURED on T's tip, the loose-item probe)

- amp_door@J9: shown, drawn, at 0.432, 0, 37.1985, turned -35 degrees. amp_plug@J9: shown, drawn, at x 0.27 (home is 0.15). amp_face@J9: shown, drawn, at home. Cut: on, open; the court's oak, brass and dark parts are drawn without the door's 500 triangles (714 + 756 + 30 corners left out).
- 27 bodies named, 27 found, 27 shown, 27 drawn. The 24 by name: beacon_dome@J5, bell@N27, breaker_lever@J1, cart_fallen@N12, case_door@J7, case_key@J7, chairs_fallen@N13, crate_listener_shut@crate_listener, fire_reset@J10, fire_silence@J10, hoist_button@J5, radio@N8, recorder_lamp@J11, recorder_restart@J11, reset_key_1@J6, reset_key_5@J6, reset_key_9@J6, reset_key_enter@J6, tap_handle@J12, window_latch@J8, window_leaf@J8, phone_handset@J2, climate_reset@J3, climate_dial@J3. Then amp_door@J9, amp_plug@J9, amp_face@J9. (hoist_button@J5 is build's own body, in A too; nothing of the older hoist change is in T.)
- What the probe draws: its heaviest picture goes from 96 to 101 calls (picture 1) and from 104 to 109 (picture 46); the frame for two eyes from 185 to 194 (+9), triangles +1,850. WORKED OUT from the bodies: door oak, door knob, plug, face = 4 calls an eye, and one for the door's shadow.

## 5. Checks on T's tip so far (last lines)

- `node pipeline/rooms.mjs --check`: "data/rooms.json is up to date", exit 0.
- `node pipeline/cut.mjs --check`: "CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 …", exit 0.
- determinism (2 samples): running. Film five hashes not yet read on T.

## 6. Still to run, one at a time

smoke, gate; court points on T shut and open (court-west is at 192 on A: the stop at 195 applies there); the official probe three times; Desktop twice. Then the bundle and the full note.

Nothing merged into build or team/play; nothing pushed; nothing paid.

REQUEST: none.
