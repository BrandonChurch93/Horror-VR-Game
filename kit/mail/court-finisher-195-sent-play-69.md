# play-69 to the lead, 11:45 AM MT, Dec 15 (HIGH) - the fold of four room records in one piece (R373, R374, R375)

Clock read with `TZ=America/Boise date` as this file was written: 11:45 AM MT.

## What is sent
`play-69.bundle`, 702,072 bytes, sha256 `d57494d9a6c358300e7661f0a4fff3e135d23ed2674a9e72cd8d52c34c870d56`, made with `git bundle create … origin/build..team/play`; it verifies ("is okay"). Head refs/heads/team/play, tip **ec10508**, on build **e4b5888** (fetched again before the bundle: origin/build = e4b5888). It is large because it carries the two bundles you sent (their nine commits and the Restrooms' files).

Commits of mine on build e4b5888, in order:
- 6483e2e Merge build e4b5888 (by its hash) into team/play (which stood at 3efc4d6, the tip of play-68).
- c24727d The record of the Great Hall folded (R373).
- 212151a Merge rooms-b-44 (tip 0f2a728). Clean.
- e16244e Merge rooms-c-33 (tip 9c389f2). Clean.
- ec10508 The records of Antiquities, the Restrooms and the Plant room folded (R374, R375).
Each ends with the trailer once. The cure of play-61 is NOT in it: it is kept under the branch name `p61` (8fd7050) and `cull` (67c722d).

Against build e4b5888 the tip differs in 14 files: the 13 of the two bundles (data/props.json, the records and scripts of antiq, plant, rest, three props, the Restrooms' three files) and `data/rooms.json`, the one file my two commits change. data/props.json is changed by rooms-b-44 alone, not by me. No built file of mine; `data/rooms.json` is 37,324 bytes (was 37,146).

## The rooms check on the tip (MEASURED)
`node pipeline/rooms.mjs --check` on ec10508: last line **`data/rooms.json is up to date`**, exit 0. No room differs.
Before the fold, on 6483e2e (build e4b5888 alone) and again on e16244e: `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## Which lines of data/rooms.json changed (against build e4b5888; 26 places, the whole diff is below)
Four entries change and no other (MEASURED entry by entry): `antiq`, `hall`, `plant`, `rest`.
- `antiq` (R374, the marks of J7), lines 156 to 180: the turn `from` -100 to -50; two numbers of its axis point -0.0945 to 0.3761 and 0.5703 to 0.4389; one number 0.025 to 0.0312; a height 1.37 to 1.25.
- `hall` (R373), lines 835 to 956: the bytes and sha256 of its three files (hall.glb 835,952 to 839,220; hall_light.exr 967,070 to 972,434; hall_air.exr 169,439 to 169,724) and a new list `lamps` with one night light at 26.6, 3, 29.69 (fitting true, outside false).
- `plant` (R375), lines 1484 to 1488: a new field `light` 59.45, 1.3, 2.6 in the line of J1.
- `rest` (R374, the marks of J12), lines 1550 to 1662: the bytes and sha256 of its three files (rest.glb 95,816 to 98,916; rest_light.exr 673,199 to 676,641; rest_air.exr 4,629 to 4,621); the turn `from` -90 to 0 and `to` 0 to -90, its axis 0, 0.06 to 0.06, 0; the place 37.9, 0.95, 35.15 to 37.93, 0.82, 35.195.
`src/world/visible.json` is the same after `node pipeline/visible.mjs` (MEASURED: no change in git).

## Checks on the tip ec10508, 11:31:31 to 11:44:12 AM MT, one after another, nothing beside them (MEASURED; last line of each)
- rooms check: `data/rooms.json is up to date`, exit 0.
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The Film setting is not touched.
- `npm run smoke`: `SMOKE PASS`.
- probe on Quest as committed: `PASS`; 185 of 200 calls a two-eye frame (104 at picture 46), 496,845 triangles; programs 365.
- probe on Quest with the bust broken: `PASS`; 185 of 200, 477,099 triangles; programs 367.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`.
Not run for this piece: the same-picture check and the desktop probe (the piece changes records and one list; the Restrooms' and the hall's files come from the room builders' own bundles). Say so if you want them on it.

## Standing points
- No new loose thing of the night is on build e4b5888 (night-45 is in chain199, not on build): no new count owed. rooms-b-44 changes the shapes of three things that exist (case_door, case_key, tap_handle).
- The Security office (switch 14, mail 407): this piece does not change its light.
- A first run of the chain on c24727d (the hall alone) was stopped by me at 11:30 AM MT when your bundles came; up to there it had rooms exit 0, DETERMINISM PASS, SMOKE PASS.

## play-61 after this
- The proof passed on 67c722d on both settings (my notes). The wide check stood at 36 of 152 on Quest and 66 of 152 on desktop when I stopped it at 11:21:33 AM MT for this fold.
- The tree under it has now moved in files the game draws from (the Great Hall with a lamp, the Restrooms, xr-40). My plan, the plainest reading of your mails 357 and 386: merge `p61` into this tip; run the WHOLE wide check on both settings on that tree (the rows of the old tree are not carried over: the hall, where the two rows differ, has changed); measure `hall0/n` and `hall0/w` with the unit of the mammoth out; run the proof again on that tree on both settings; the chain; the bundle. That is about four hours of one browser (STATED from the times of today's runs).
- What needs a ruling, to shorten it if you wish: whether the proof on 67c722d stands for a tip that differs from it only by pieces of others (then the proof is not run again, or on Quest only), and whether play-61 may go before the wide check ends (the wide check is about the unit of the mammoth, which is on build already, not about the bound of the copies). Until you rule I go by the long way in the order above, wide check first.

No REQUEST.

## The whole diff of data/rooms.json against build e4b5888
```diff
diff --git a/data/rooms.json b/data/rooms.json
index 4f9d2a9..2c05619 100644
--- a/data/rooms.json
+++ b/data/rooms.json
@@ -156 +156 @@
-      "from": -100,
+      "from": -50,
@@ -158 +158 @@
-       -0.0945,
+       0.3761,
@@ -160 +160 @@
-       0.5703
+       0.4389
@@ -172 +172 @@
-       0.025
+       0.0312
@@ -180 +180 @@
-     1.37,
+     1.25,
@@ -835 +835 @@
-   "bytes": 169439,
+   "bytes": 169724,
@@ -847,2 +847,2 @@
-   "room_sha256": "1d2d6558afe410ae565e79da9eeb027169672921cd890550e1593e9eca7e38e2",
-   "sha256": "4cfbad610cf7a60c6475e62c4bcef2552ae42db43b217fa66689fc3aecc6cf1e",
+   "room_sha256": "adab31f3009da892b87d54da9bfcb6cc01fc5897b7a223a35e43e3865fdb9375",
+   "sha256": "69177e81204abc4eb21bc979b095eb4f1eaa68b9dd70abfd6b4b46cc9b81f899",
@@ -875 +875 @@
-  "bytes": 835952,
+  "bytes": 839220,
@@ -881,0 +882,12 @@
+  "lamps": [
+   {
+    "at": [
+     26.6,
+     3,
+     29.69
+    ],
+    "fitting": true,
+    "kind": "night",
+    "outside": false
+   }
+  ],
@@ -883 +895 @@
-   "bytes": 967070,
+   "bytes": 972434,
@@ -885 +897 @@
-   "room_sha256": "1d2d6558afe410ae565e79da9eeb027169672921cd890550e1593e9eca7e38e2",
+   "room_sha256": "adab31f3009da892b87d54da9bfcb6cc01fc5897b7a223a35e43e3865fdb9375",
@@ -887 +899 @@
-   "sha256": "362bb44bb2667294e82b84c2b6c0822be7776c0f77601805b6cffb33e7072ed5",
+   "sha256": "7d2ed117400b86f1fe995456aa08c9a4669bcf8c0dbc2418449ff57de665d2db",
@@ -944 +956 @@
-  "sha256": "1d2d6558afe410ae565e79da9eeb027169672921cd890550e1593e9eca7e38e2",
+  "sha256": "adab31f3009da892b87d54da9bfcb6cc01fc5897b7a223a35e43e3865fdb9375",
@@ -1471,0 +1484,5 @@
+    "light": [
+     59.45,
+     1.3,
+     2.6
+    ],
@@ -1533 +1550 @@
-   "bytes": 4629,
+   "bytes": 4621,
@@ -1545,2 +1562,2 @@
-   "room_sha256": "c79370627c63f21aa8865b749468912b1c020301d1903cd329e8d7325cac9e85",
-   "sha256": "375191d635e614ccf13c218e1f9b52af4600a18897de8cb66116e80fab93eaf2",
+   "room_sha256": "a320e81107d2c216dc8e6fc7d02e8ef4aec22afa3ddb4395721ca40992ea0f21",
+   "sha256": "a31615e48d66f15651e7468a3e2fef9cf03d35e2b82539ae9ab432bcdb32e484",
@@ -1557 +1574 @@
-  "bytes": 95816,
+  "bytes": 98916,
@@ -1574 +1591 @@
-   "bytes": 673199,
+   "bytes": 676641,
@@ -1576 +1593 @@
-   "room_sha256": "c79370627c63f21aa8865b749468912b1c020301d1903cd329e8d7325cac9e85",
+   "room_sha256": "a320e81107d2c216dc8e6fc7d02e8ef4aec22afa3ddb4395721ca40992ea0f21",
@@ -1578 +1595 @@
-   "sha256": "e67395810e3407206fdb80408fcebd4fd70348cdae7fe8111f7892957ffc223d",
+   "sha256": "68b69cecc85eb6fec33fd9ecd2e96dd892c58f5dd216711c44b378e3af60ec88",
@@ -1610 +1627 @@
-      "from": -90,
+      "from": 0,
@@ -1612 +1629 @@
-       0,
+       0.06,
@@ -1614 +1631 @@
-       0.060000000000000005
+       0
@@ -1617 +1634 @@
-      "to": 0
+      "to": -90
@@ -1621,3 +1638,3 @@
-     37.9,
-     0.95,
-     35.15
+     37.93,
+     0.82,
+     35.195
@@ -1645 +1662 @@
-  "sha256": "c79370627c63f21aa8865b749468912b1c020301d1903cd329e8d7325cac9e85",
+  "sha256": "a320e81107d2c216dc8e6fc7d02e8ef4aec22afa3ddb4395721ca40992ea0f21",
```
