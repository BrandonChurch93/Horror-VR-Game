# The trolley catch and the Staff room throw

Dec 23, 3:42:29 AM MT. Lead 1090, job 472. MEASURED in emulated VR: the Lamplighter stand-in first reached both eyes 133 ms after the catch began on this walk. The Staff room mugs fit either glove, but the mugs and the original jar both went through the vending machine. I kept the played game unchanged. The first data point is about where the figure was drawn, not whether someone could recognise it.

## What the player sees

- [1205. Late trolley entry](../../deliver/Horror%20VR%20Game%20-%201205%20-%20Lamplighter%20stand-in%20entering%20both%20eyes%20after%20the%20trolley%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). Contact, eight steps later and twelve steps later. The first row has no Lamplighter pixels. Look at the left edge of each eye in the second row. The last row shows the head near the middle.
- [1206. In the hand](../../deliver/Horror%20VR%20Game%20-%201206%20-%20Staff%20room%20jar%20and%20trial%20mugs%20held%20in%20either%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The jar currently used for “Mugs on the table”, then the trial in the left and right gloves. In each case the opposite hand has the flashlight.
- [1207. Throw and break](../../deliver/Horror%20VR%20Game%20-%201207%20-%20Throwing%20the%20trial%20mugs%20at%20the%20Staff%20room%20vending%20machine%20in%20emulated%20VR%20-%201280x2100.jpg). The trial in the right hand, four steps after release, at the blocked step and on the floor. Clipping is measured against the actual triangles, not estimated from the photograph. These are the first draws, not the omitted or restored controls.

MEASURED: all three sheets are 1280 × 2100 JPGs with the two original 640-pixel eyes side by side. Checked the nine selected rows against their own raw frames, viewed each full sheet and compared the delivered pixels to the originals. Proof list 0bd5684b9269e090171a20f3ecb46aa5099448a3ca7ba14018b52c28c70481f0. The separate earlier Preview 06 is a silent desktop cut, 26 seconds, 960 × 540 at 30 fps. Flashing at 13–14.5 s. Not footage of this test. Source da4ae6184ea2f91d56a8cadbdd9867dc195c1d27b1446d9e70f9ac87bb35b96e. Delivered e2498e5026262114561a1f3ac75791ab834127964f2a6ca914f301757346efe3. No final film rendered.

## When the Lamplighter enters the view

MEASURED: started at the title, seed 20, flashlight off in the left glove. Waited 57 seconds before leaving. After the missed grip and a fresh right squeeze, the guard hid under the original trolley. The catch started at 83.75 seconds. The tracked view stayed at 96.772° yaw. At contact the direction to the drawn head was 142.372° off the view. Seven steps later it was still outside both eye projections. At step eight it crossed the edge at 47.429°. At 60 simulated steps per second, this is 8/60 s after contact. This is not headset latency.

Step after contact | Angle to head | Head projection L | R | Strong figure L | R | Strong in head area L | R
---: | ---: | ---: | ---: | ---: | ---: | ---: | ---:
| 0 | 142.372° | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 130.503° | 0 | 0 | 0 | 0 | 0 | 0 |
| 2 | 118.634° | 0 | 0 | 0 | 0 | 0 | 0 |
| 3 | 106.764° | 0 | 0 | 0 | 0 | 0 | 0 |
| 4 | 94.895° | 0 | 0 | 0 | 0 | 0 | 0 |
| 5 | 83.026° | 0 | 0 | 0 | 0 | 0 | 0 |
| 6 | 71.156° | 0 | 0 | 0 | 0 | 0 | 0 |
| 7 | 59.298° | 0 | 0 | 0 | 0 | 0 | 0 |
| 8 | 47.429° | 7435 | 2824 | 27014 | 15882 | 7290 | 1962 |
| 9 | 35.469° | 14825 | 15426 | 47408 | 48567 | 12453 | 13494 |
| 10 | 23.410° | 12731 | 13082 | 37442 | 38595 | 12449 | 12806 |
| 11 | 11.353° | 13195 | 13370 | 34998 | 35506 | 12983 | 13157 |
| 12 | -0.634° | 16091 | 16064 | 39451 | 39096 | 15841 | 15799 |

The columns count pixels in each full eye. Head projection is a ray test. Strong pixels have a change in the sum of the RGB channels greater than nine in absolute value when the actor is removed. A strong pixel in the projected head region is not proof of which surface of the creature was visible. Both contrast grids passed from +8 through +12. The first eight samples were not a fade. No projected head was lost behind an in-view overlay in this sequence. UNKNOWN: real-time warning, recognition, comfort and what happens if the player turns.

MEASURED: [strict comparison](../../tools/lib/trolley-catch.mjs) failed. Both the original recorder check and a separate strict read stopped at packet 136. Adding the missing draws shortened the stationary throw sampler's lookback at +6 from five to four steps and at +12 from six to four. No hand velocity or throw appeared. The diagnostic reader compared all 147 shared packets, 336 night callbacks and 28 shared stereo samples. All 36 current live pairs matched their saved draws. The two recordings matched exactly on 27 of 28 live samples. Five actor-omitted backgrounds at +12, +18, +36, +72 and +84 changed by four to eight pixels per eye. The live and restored pairs at those steps were identical, with no lost or added strong figure pixels. At +240 the title itself differed at two weak pixels per eye. No strict pass. Preserve the timing and image differences for the recorder.

## Throwing with either hand

MEASURED: seed 425. Four fresh title starts, walking from the Security office with stick input. Both builds retained 82 placement records and seven other whole jars with their broken copies. Only the Staff room whole and broken models changed assignment. The office pair retained its model and placement. Of 132 served files, 130 were identical. The other two were the HTML and the JS bundle. Staff pickup and knock distances remained 1.65 and 1.4 m, with 0.7 m of hand reach. The corresponding office values were 1.3, 0.8 and 0.35 m.

- Step 1007: ready. Step 1008: take. Step 1127: held. Step 1128: release. The trial hand fit had 13 close samples and 12 free samples per hand. The nearest part was the middle finger, about 0.05 mm from the mug, without a crossing in these checks.
- Step 1132: in flight. Step 1146: first measured surface crossing. The current body stops the centre on the next step. Both objects continued to cross the cabinet through step 1165.
- Step 1166: floor and break. Step 1171: one landing request and one thrown event, at the 19.5 s night update. Both pairs kept the original report at x 43.02, z 7.22, investigation node 1332, range 12. No listening claim.

Object | Triangle crossings at 1146 | Airborne samples in metal | Broken crossings | Maximum measured corner depth of debris
--- | ---: | ---: | ---: | ---:
Installed jar | 140 | 20 | 49 | 139.5687 mm
Trial mugs | 208 | 20 | 21 | 110.6528 mm

The floor at the centre was level. The centre was only 22.3 mm outside the machine's east face. Both broken models reached the floor and extended into metal. Trying each whole degree of rotation left at least one vertex inside the footprint in every case. Changing the art alone does not solve this. Counts are triangle pairs, not physically separate collisions. [Strict clearance](../../tools/lib/staff-check.mjs) failed, result bcbf76d4ab296a0865c34ad619b84ab3d8f4ee12b65d4cbc5ed7e0b4d98b59d4. No trial installed.

## The vending machine and the office chase

STATED by Night: proposal A uses a single 0.13 m radius from the fallback box. Rejected without installing it. The real meshes and their fragments extend different distances. MEASURED: B used the larger radius of each intact and broken model, including a millimetre of margin. It affected loaded shattering copies N3, N10, N21, N26 and N31, not all objects. It cleared every measured Staff room crossing but the jar stopped at least 169.715 mm short of the machine, the mugs at least 97.805 mm short. The gap bounds for the broken pieces were 38.972 and 32.826 mm. These are conservative separating-plane lower bounds. They are not exact surface distances. No new browser recording of B.

MEASURED: preserving a crash time was not enough. The [strict office test](../../tools/lib/locker-distraction.mjs) failed at step 331. The reported x coordinate was 20.31 instead of 20.22, z 38.67 in both. A separate diagnostic measured 53 changed event positions in 60 timing runs and four in five pursuits. Movement, hide timing, hearing cells, chosen target at the checked updates, event order and all five pursuit outcomes stayed the same. The player was still hidden when the Listener gave up. That is an escape from this pursuit, not proof of reaching dawn.

Office input | Release step | Original x, z | B x, z | Sound cell | Last pursuit event
--- | ---: | --- | --- | ---: | ---
| carry | held | none | none | none | 71 s, caught |
| near | 282 | 20.1, 38.72 | 20.31, 38.72 | 7830 | 80.75 s, giveup |
| near | 283 | 20.1, 38.72 | 20.31, 38.72 | 7830 | 70.5 s, caught |
| across | 282 | 25.88, 38.72 | 25.69, 38.72 | 7841 | 80 s, giveup |
| across | 283 | 25.88, 38.72 | 25.69, 38.72 | 7841 | 80.25 s, giveup |

One step mattered. On the near throw, release at 282 drew the Listener away and release at 283 ended in a catch. Both across-office throws drew it away. The strict failure occurred before the dock. Separate fitted runs checked the swing, held object and two drops at the Loading dock. They all matched, digest b2aff3277380679ea729c8bd6de94d0978c97b1f7a502fdeb5b7e1a5722316e9. Office comparison d5c69fb5ea2a195dec482be27b62765a1c0bb78a2b33fbb8a9c9a3e755b56a1b. Neither control was relaxed.

STATED by Play 320, a separate geometry study at the original 110° yaw found that an intact-width stop by itself left both sets of pieces inside the cabinet. A 100 mm return along this one launch line cleared both. That study does not replay the game. Local output 67d04b74913b8513b04e076a389a3faade9cf50638ebd5afa7b60c7eb6652aac.

### One rebound instead of an early stop

MEASURED: C tried separate radii for the whole and broken shapes. It reversed travel along the original line at 30% of the incoming horizontal speed after meeting the blocking grid. This is a trial value, not an approved rule. Both hands reached the same first changed step, 1146. No teleport or shift on the floor. The whole object and the pieces cleared the cabinet on this route. The returned positions reported the same hearing cell and time as before, not the same coordinates.

Object | Return steps | Distance back | Minimum air gap bound | Gap bound at rest | Reported x, z
--- | ---: | ---: | ---: | ---: | ---
Jar | 6 | 169.922 mm | 2.514 mm | 38.893 mm | 43.27, 7.11
Mugs | 4 | 97.266 mm | 2.514 mm | 32.486 mm | 43.20, 7.14

MEASURED: C still failed the original locker test at step 331, with x 20.31 instead of 20.22. In 60 runs, 50 event positions differed from the original. Four of five chases included a changed landing. The near throws landed at x 20.24 instead of 20.10. The two long throws landed at x 25.69 instead of 25.88. The five outcomes, timing and hearing cells in the table still held. All four dock runs matched. Replayed the original and both alternatives with the final reader and compared each against its own saved results.

STATED by Night on an older grid: in a separate lattice check 1,784 launches rebounded. The clearance test for broken pieces passed in 1,299 jar outcomes and 1,615 mug outcomes. A slow throw can land before it returns far enough. This was not a full-room triangle test. The helper's small gap numbers measured clearance for a circular envelope against a grid, not air between meshes. Do not substitute them for the bounds above.

Decision: no fourth trial. The original collision, missing Staff mug assignment and exact office positions remain open. The game does not contain the new models or rebound. No new headset, visibility, balance or listening claim from either model-only run. C patch 7d4ee19c82d0ab875dcaaf6f4625ed706485896fad99de6b07a6aef4ca9bf068. Paired flight evidence 95e3f4dfd996d6799c3e9ec4472f630a53521f0d8c708962fe1e0bae98ef5ba6. Office comparison 36d2a001aee8368736ada3de9b48d992116f05c81917541083e7d01ca08e6f8a.

## Reproduction record

MEASURED: [commands and expected failures](../../FLOWS.md#replay-the-trolley-catch-and-staff-room-throw). Records 6095b5f9b346494161702cfda46c922494087bb0, game 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1, game package b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536. Trial c4900d1e19d9d3bb5fc2910de51d91bdb4fa08fb, tree f4d143bbc4cc78c27bed77103d66ec0b0fa45e94, package b8339125a4770b17d1485175f713399eb1b1ef4527478471ad7c06b832323e21, script b7bf72790009aab50fceafd74ea7734b308287ecdc8c5c825b32f4b8b832ba53. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Five serial browser starts. Event counts are callback requests, not audible output. No paid sound, hardware speed measurement or film render.

Recording | Input packets | Night callbacks | Stereo samples | Readbacks | Last night time (s)
--- | ---: | ---: | ---: | ---: | ---:
| CATCH472 | 155 | 336 | 36 | 103 | 83.75 |
| staff472-old-left | 124 | 81 | 7 | 7 | 20 |
| staff472-new-left | 124 | 81 | 7 | 7 | 20 |
| staff472-old-right | 124 | 81 | 7 | 7 | 20 |
| staff472-new-right | 124 | 81 | 7 | 7 | 20 |

Recording | Compressed visit SHA-256 | Ordered callback digest
--- | --- | ---
| CATCH472 | 4cce261b5ea064b74b884382428ad01a2365aa35132ec20c082f63bea524e25d | 3a219a28e794e229c9f1731625842fa8f89ac0f87c715cba672e6330a9730612 |
| staff472-old-left | 4c89deee23884432702be538683a65f2387430ecd452cc1dbed8f5fecbfa582f | e390d2c06eca7e728e2959e6ffa0c8022990c9cc99007a59be4021c51e77fd31 |
| staff472-new-left | 217c969730ccbbe15cfcaad9c8a076ddfc6588e8ab91739e3d2d1287350269d7 | e390d2c06eca7e728e2959e6ffa0c8022990c9cc99007a59be4021c51e77fd31 |
| staff472-old-right | e904bddcea1d27ccbfacf8fcb511b499c1b564242e6d086aa78842065499579f | e53e9eaac08dd6f208ea5e32bded0b7865351ae237c1636ac1ffd1a359fc5e27 |
| staff472-new-right | baaac724303982a257e81f9c6f722b10ae6fa60b573144f24f645765fd924dda | e53e9eaac08dd6f208ea5e32bded0b7865351ae237c1636ac1ffd1a359fc5e27 |

Recording | Sound requests | Ordered request digest
--- | ---: | ---
| CATCH472 | 844 | 55db29ddba8f5b3d50a9795c63444d83c824dbf870f008cfb8c15c717cb166bf |
| staff472-old-left | 144 | 69fdc3f706d9c2c4ea8c314e6b64a5158950fa23fd902c090f2dbde2ce066b8f |
| staff472-new-left | 144 | 69fdc3f706d9c2c4ea8c314e6b64a5158950fa23fd902c090f2dbde2ce066b8f |
| staff472-old-right | 144 | 69fdc3f706d9c2c4ea8c314e6b64a5158950fa23fd902c090f2dbde2ce066b8f |
| staff472-new-right | 144 | 69fdc3f706d9c2c4ea8c314e6b64a5158950fa23fd902c090f2dbde2ce066b8f |

The two Staff builds used the same controllers per hand. Catch observations c5e3494b53f064054a178a270e15c6cf8d30aa3980ddab21827074b7948ccc11. Model-only trials kept separate under out/work/r619-incoming472. SHA-256 of A ed3c93d247ab0844f76991ab3717bb77faf566abdf1e4a9a8077abc5912420f5, B 45cfdd0d6b36868f3e8712359177d70872105b46848ebcbaa6d243342534fd8c, Play 319 copies reader a89279d0bedabf290905e75c1c27646afaafe5713c18baa0d21a622396761202. Do not run the private trial as the portfolio build.

## Reproducing the mug trial

The local three-parent tree joins records 6095b5f9b346494161702cfda46c922494087bb0 with Play 317 371489d3f5e9b5f2f5bd17aa423602cd80b31cb5 and VR 520 3c9320c2f2e710954223e24fc560433f2638dda8. The two proposals were based on 061e4027fb6b58d355dcbe23e3dbb503758225c4. Merge neither part alone. These are the four changes versus the records parent for inspection or reconstruction in an isolated tree. The original file and commit checks are separate from reconstructing equivalent source. Rebuilding these files does not reproduce the original Git provenance.

```diff
diff --git a/data/props.json b/data/props.json
index 8f7340192a276919495c3210e75c767ceabcb479..228e06d0755eaf9a8e2f0fe7a46ede05b47d37df 100644
--- a/data/props.json
+++ b/data/props.json
@@ -1199,0 +1200,8 @@
+   {
+    "code": "N10",
+    "room": "staff",
+    "rot": 110.0,
+    "x": 46.0,
+    "y": 0.75,
+    "z": 5.0
+   },
@@ -1244,0 +1253,8 @@
+   {
+    "code": "N10/broken",
+    "room": "staff",
+    "rot": 110.0,
+    "x": 46.0,
+    "y": 0.75,
+    "z": 5.0
+   },
@@ -1679,8 +1694,0 @@
-   {
-    "code": "N10",
-    "room": "staff",
-    "rot": 110.0,
-    "x": 46.0,
-    "y": 0.75,
-    "z": 5.0
-   },
@@ -1780,8 +1787,0 @@
-   {
-    "code": "N10/broken",
-    "room": "staff",
-    "rot": 110.0,
-    "x": 46.0,
-    "y": 0.75,
-    "z": 5.0
-   },
diff --git a/pipeline/blender/loose.py b/pipeline/blender/loose.py
index ffa715fb7c9ca1ca006ed1cd8017bc164b962c91..362360f05f88ccb11ada734474a9b367b4d811a1 100644
--- a/pipeline/blender/loose.py
+++ b/pipeline/blender/loose.py
@@ -342 +342,7 @@ def _stand(kind):
-_MUGS = ('N31',)
+# A TRIAL (request R618; the lead's mail Play 317 of Dec 23): N10, the map's 'Mugs on the table' of the Staff room, is the
+# mugs as well, and what is left of it is the mugs' debris ('N10/broken'), in place of the jar and the jar's shards. It
+# stands where it stood (46.0, 0.75, 5.0) and is turned as it was (110 degrees); N31 keeps 17. No shape is changed and
+# none is added: the two models are the ones of N31, drawn once more as a copy. What is written of N31 at the two shapes
+# above (the one place, the 0.117 m to the south at 17 degrees) holds for N31; N10 stands in the middle of a table
+# 2.8 m by 1.8 m, 0.9 m from its nearest edge. The codes are in the map's order (the check below).
+_MUGS = ('N10', 'N31')
diff --git a/src/xr/hands.js b/src/xr/hands.js
index e1d5840375eac036ce512b96f4acba7b25e9063c..2aa3a27d9f15741fd345effe034ff5cd8348c0c9 100644
--- a/src/xr/hands.js
+++ b/src/xr/hands.js
@@ -294 +294 @@ export function makeHands({ rig, game }) {
-    const m = b.holding >= 0 ? body.makers[b.holding] : null, fact = m && m.code === C.code && heldThing?.visible ? copyAt(C.code) : null;
+    const m = b.holding >= 0 ? body.makers[b.holding] : null, cf = m && (m.code === C.code || C.also?.includes(m.code)) && heldThing?.visible ? copyAt(m.code) : null, fact = cf && (m.code === C.code || cf.kind === C.kind) ? cf : null;      // (R618, a TRIAL) XR.cups.also: the same fit, only while that code's copy is the mugs' model
diff --git a/src/xr/numbers.js b/src/xr/numbers.js
index aeba361eec718c9ba6eef13a46bdec2cc943b524..818b325846af44b22020c145665719f7bc829c24 100644
--- a/src/xr/numbers.js
+++ b/src/xr/numbers.js
@@ -66,0 +67,2 @@ export const XR = {
+    also: ['N10'], kind: 'mugs',   // (R618, a TRIAL) the same fit for these codes, only while the copy drawn for them is this model of
+                       // data/props.json (the staff room's N10 is a jar, and is left as it is, until it is staged as the mugs)
```

## Next playable step

Use the installed game and start at the title. Follow the recorded Staff room route on seed 425 to the table. Take the real N10 and clear the east end of the table on foot to reach the noisy Staff locker H6. Compare a sprint and a sneak to the grip, with the same starting position and the flashlight in the opposite hand. Include the first clean view through the slats, what a nearby creature sees or hears on entry and a fresh grip out. If the patrol is not near, vary the wait before the approach and keep a no-throw control. Test the team's planned “Head first” moment T4 against actual play, not a placed enemy. No teleport, forced gaze, synthetic catch, early reveal or change to the rules. Do not repeat the vending-machine revisions.

MEASURED from [the map](../../data/map.json#L2324) and [the current input code](../../src/xr/input.js#L392): H6 is a standing locker with slats and a noisy door. Its entrance is at x 49.2, z 1.45. With an empty hand the edge needs a fresh close in range. When carrying something, keep the grip and use a fresh trigger pull instead. A missing grip pose on a tracked controller is not a free entry. Check [the hand path](../../src/xr/way.js#L202) rather than inferring it from the button level. The current [settings](../../src/xr/numbers.js#L426) give a 0.14 m grip radius, 0.20 m pull and 0.15 m push out. These are not measured human reaches.

STATED: the signed-out Quest playtest is authorised, with the first public name and publishing step for the main chat. UNKNOWN: signed-out loading of that build, actual Quest performance and a completion date. Keep the private preview address out of Git. No change to level 3, the quality clock or the publication state.
