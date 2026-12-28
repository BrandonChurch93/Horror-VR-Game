# Letting go of the jar when tracking fails

Lead 1050 · Dec 21, 2026, 10:05:35 PM MT · job 432 · status 342 · rough Phase 5.

MEASURED: opening a still hand could launch the jar across the Loading dock. The controller had stopped reporting its grip position, but it was still telling the game where it pointed. The game mistook the distance from one measurement point to the other for a swing. The [input change](../../src/xr/input.js#L166) stops that throw. It does not move the release point.

## What the player sees

- [1064: same release, before and after](../../deliver/Horror%20VR%20Game%20-%201064%20-%20Still%20left%20hand%20and%20a%20missing%20grip%20reading%20before%20and%20after%20the%20fix%20in%20emulated%20VR%20-%201280x2100.jpg). The first row shows the corrected game at step 1092. The two games have the same pixels in both eyes there. The next two rows compare the original and the corrected game at 1097, four steps after release. The controller did not move.
- [1065: falling and breaking](../../deliver/Horror%20VR%20Game%20-%201065%20-%20The%20jar%20falling%20straight%20down%20and%20breaking%20on%20the%20Loading%20dock%20floor%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 1103, 1111 and 1121 in the corrected game. The last row shows the pieces, one step after first contact. The separate sound event comes later.
- [1066: why the drawing trial stayed out](../../deliver/Horror%20VR%20Game%20-%201066%20-%20Jar%20position%20on%20tracking%20loss%20and%20return%20in%20the%20rejected%20drawing%20trial%20in%20emulated%20VR%20-%201280x2100.jpg). The first two rows show the original and the separate drawing trial at 1168. The last shows the trial at 1173. Moving the controller out of sight and returning open makes the jar jump to the real release. This is not part of the accepted change.

MEASURED: three JPGs, 1280 × 2100. The left and right images are the full 320 × 320 eyes enlarged exactly twice with nearest neighbours. Captions stay outside the picture. No recolouring or brightening. Read all nine original pairs against the records and verified that the decoded RGB for each delivery matches. Record `9d6c0740b77f3827c54392586add0397995a3c7921d42272851c5202b5ecf8b4`. [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop night, not a recording of this fix.

## Opening a still hand

MEASURED: R574 accepted in `4e69c095ac7ce2bc8989786e81263ad2d3f5a7af`. Parent `428e9d5219bed58f44537b5c35bec8f5f545357a` contains the previous game `da59d968669581718a0afdad4e5338fae0230054` and its test records. The only changed game file is src/xr/input.js. When the grip reading is missing on a controller that has a grip space, remove the old motion samples and report no swing. The first valid reading starts a new sequence. A controller that normally uses a ray without a grip space is unchanged. The grip button and pointing controls still work.

Both visits start at the title, enter emulated VR, walk from the Security office, miss a squeeze, see the offer and take N3 at movement step 1071. N3 is called “Crate of empty bottles” but is drawn as one jar. The left controller stays in place. The grip reading alone disappears when it opens. In the original, replacing the grip with the pointing position moved the measurement by 52.265 mm in one sixtieth of a second. That is not a throw.

| Observation | Original | Accepted |
| --- | ---: | ---: |
| Single release, movement step | 1093 | 1093 |
| Speed at release, m/s | 3.135897 | 0 |
| First height of the base, m | 1.093133 | 1.077275 |
| Horizontal travel from release to contact, mm | 1693.239 | 0 |
| Floor contact and break, step | 1126 | 1120 |
| Shatter event, step | 1140 | 1125 |
| Shatter event location, x and z in m | 11.83, 8.44 | 10.14, 8.30 |

The same point (10.14, 1.08, 8.30) m starts both flights. The corrected base drops 2.725 mm by gravity on the first step. The **52.265 mm shift from the last tracked hold to that release point remains**. Zero travel describes the flight from the release point, not the change of pose that preceded it. The event is an entry in the game log. These visits have sound off.

### Two hands and deliberate throws

MEASURED: the scripted controller tests use the actual input reader and both assignments of the flashlight. Each version had 32 input cases, 20 complete release routes and the same 80-history carry comparison. In the 20 routes, the opening step, button sequence and start point match. The following four flights changed the same way on each side. Speeds are in m/s and contacts are movement steps.

| Route | Original speed | New speed | Original contact | New contact |
| --- | ---: | ---: | ---: | ---: |
| gap on release | 3.136 | 0.000 | 1126 | 1120 |
| gap before release | 1.200 | 0.000 | 1121 | 1121 |
| swing after return | 1.600 | 2.400 | 1122 | 1122 |
| loss between updates | 3.801 | 0.000 | 1115 | 1120 |

A real 40 mm motion over one step after reacquisition produces 2.4 m/s. A stored 4.8 m/s opening still counts if the tracking gap happens later. An ordinary throw, a hold, a still drop and a late drop reproduce the four previous Loading dock reports. In the wider comparison 61 of 80 histories are identical. The changes are the Dock route, six closed grips with the false speed removed and twelve releases across both hands and three positions. None of those twelve now launch sideways. This is not a general tracking or hardware pass.

### Matched views

MEASURED: each release visit has 132 input packets, 1,155 movement steps, 77 rules callbacks and eight paired pictures. The first 125 input records and the first 73 rules records match in full. Later differences in the flight, the broken state and the event are expected. Counts below are pixels with at least one changed RGB channel per full eye, not a visibility score.

| Sample | Step | Left changed | Right changed |
| --- | ---: | ---: | ---: |
| held | 1092 | 0 | 0 |
| open | 1093 | 3,201 | 2,857 |
| four | 1097 | 11,209 | 10,020 |
| ten | 1103 | 2,498 | 2,432 |
| eighteen | 1111 | 1,494 | 1,456 |
| down | 1121 | 687 | 688 |
| floor | 1131 | 687 | 688 |
| end | 1155 | 687 | 688 |

## Why drawing alone failed

MEASURED: R573 rejected. This was an independent change to src/xr/hands.js on the prior game, not the input change. Each visit had 146 packets, 1,226 steps, 82 rules callbacks and ten paired pictures. The trial kept the last tracked grip in the headset's floor space, transformed it through the current rig and moved only the picture of the held object. It did not create a hand or change the body's position.

| Distance, mm | Original | Drawing trial |
| --- | ---: | ---: |
| First tracking loss | 478.879 | 0 |
| Movement during a head glance | 228.229 | 0 |
| Return at the same pose | 478.879 | 0 |
| Loss with the hand farther away | 633.211 | 0 |
| Last visible hold to real release after unseen movement | 101.880 | 545.985 |

This hid the first jump but disagreed with the body in all 144 closed-hand samples by 49.801–1,269.001 mm. Those samples cover 24 paths at six instants each. Of 48 interrupted releases, 18 jumps grew, 18 shrank and 12 were unchanged. All 80 gameplay histories were identical, including twelve false launches. In the last browser release both versions broke the jar at step 1201 in the same place. Correct gameplay after release cannot make a half-metre visual jump acceptable.

The same stick commands moved the simulation 200 mm and turned it −18°. At the sampled frames the interpolated rig showed 166.667 mm and −16.5°. A normal ray fallback at the moving turn already differs by 13.131–20.965 mm in six controls. Use the rig for the picture and the movement step for the body; do not treat that normal interpolation as a saved grip.

## Reproduction record

[Commands and input fixtures](../../FLOWS.md#checking-an-interrupted-carry). MEASURED: all four browser visits used Chromium 159.0.8154.6, IWER 2.9.2, seed 1, right flashlight, the Quest graphics setting, and `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`. Per visit: 121 replies, 120 distinct resources, no page errors, failed or blocked requests. The second check reconstructs the route independently and checks input, body, gravity, event timing, gameplay samples and both eyes. Each drawing-visit checker refused 16 altered records, the comparison 15. For release, the counts are 20 per visit and 22 for the comparison.

| Receipt | Identifier |
| --- | --- |
| Accepted game tree | `adc0acd433ac329c5d63655485d77d917149b102` |
| Owner input patch | `d273aca5cbc10f712e20012596b57436fd9dae98c0b3281ddd0475659976482e` |
| Compiled JS | `231d57b74dced22dd84fde323ced9bd5a92e5551773800e8b5782a61fafd1155` |
| Production manifest, 130 files | `7aeda7e2f71b0799d04e2c5a6491854efd010f7fab12269c474db8db381a5cb0` |
| Isolated checkout inventory | `9a3685e531391ac9258a5e204ccc2054a638a1b60acd7c93842c7116dacc7578` |
| Release commands | `76a7810a56e3905a832f05557310c5e335222453ddaf090c60ca312892c22654` |
| Original verification | `28b435464c67895c2e61b1d117133066e969690438e21a2370c11b4afe49e1d6` |
| Accepted verification | `dbcab3dadef17ba5298258aa1c03c0f8245bca2e990120f368ac8a2f1dc5858d` |
| Release comparison, ACCEPT | `f286a14eb033ca68863c8fd35c3f7477931b9cbf520417612a92e1ef53cdf945` |
| Integration evidence | `94e797e284d537406ea097cdafdb9f87f2df5ac26866b78550ec82e706be7370` |
| Drawing trial, local only | `591eb48a0808e201f478fef3192128b34d490380` |
| Drawing tree | `f431683b5704e794283f26b48dbd42e7910660fd` |
| Owner drawing patch | `1e26e40f1e52ca290f1f4dcfaf4db6923f6e1f7dd1d539023126a7c88496f1f9` |
| Drawing commands | `0696b7309215e02fa54ecd612e7bd7b98501da32853bbdd58788811c79eb2681` |
| Shared gameplay history of the two drawing visits and controls | `9fc3557cabd37dd31cd38bbd10952ee551bdd7448388f5815a8524751b14ba67` |
| Drawing comparison, REJECT | `84a427f48bd66efa0364fb3f91cabb0e39e04bdc0bd49561990fda478b892785` |
| Local evidence before clock tick | `d8ff9e2b1f3494901348ff1035ada5900e4a2c6889b7aa2b0b8583975e5e97e7` |

The full candidate passed the regular game client (Security office, 119 replies), smoke and the five Film frames. Reverse order and a fresh page matched all five, as did eight earlier sets. These were test frames, not a new film. Frame digests: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520.

MEASURED: the original body passed 24/24 anchor checks on nine things and thirteen pieces. Both trials passed the 18 prompt-board checks. The original and each trial agree on XR anchors (17 passes, 9 notes), joining (18 passes, 3 notes, 324 runs) and edge cases (81 passes, 19 notes, 2,274 runs). After integrating the input fix, the lead reproduced the four existing repair reports and five release reports exactly. Never delete the original notes or imply the full gauntlet was run.

Three nonzero job exits: 432casesOld (1), 432auditOld (1), 432repairRecords (1). The first expected the wrong yaw during interpolation. The second treated a missing optional point as omitted rather than null. The third used a shell source variable not set in that invocation. Check for the new repair tests in records 372, not its parent, and verify the game against the parent. The corrected readers used the existing recordings. No renderer failed.

### Rejected drawing patch

This is a zero-context patch against `428e9d5219bed58f44537b5c35bec8f5f545357a`, retained to make a separate diagnostic checkout reproducible. Do not apply it on build. Resulting hands blob `8266c70451a875009d9f937efe3f2fd6bab7209a`. The original local commit is not a dependency of the published game.

```diff
--- a/src/xr/hands.js
+++ b/src/xr/hands.js
@@ -147,0 +148 @@
+    heldKept: null,             // (R573) where its foot is drawn from the last real grip while the left grip is not told [x, y, z], or null
@@ -165 +166 @@
-  let heldThing = null, inReach = false;
+  let heldThing = null, inReach = false, kept = null;      // kept (R573): frame(), below
@@ -343 +344,11 @@
-    if (presenting && L && b.holding >= 0) {
+    // (R573, a TRIAL; drawing only) kept: the left grip as the controller last really told it (in the headset's floor space, as
+    // `rest` left it), for the thing held now and no other. While the left hand is not in the picture, or its grip has no
+    // place of its own (gripLost, input.js: `grip` is then the ray's), the thing is drawn from that grip through the rig as it
+    // stands now: it goes with the sticks and not with the head. Nothing is told to the game and no hand is drawn; heldAt and
+    // heldFootAt are null, as with no hand. Forgotten: nothing held or another thing, not in the headset, the hands changed
+    // over, the night's steps gone back (a new night), reset(). A body that counts no steps: nothing is kept. A controller with
+    // no grip space is never gripLost: as before.
+    if (!presenting || b.holding < 0 || (kept && (kept.thing !== b.holding || kept.light !== XR.hands.light || !(b.steps >= kept.steps)))) kept = null;
+    if (presenting && L && !L.gripLost && b.holding >= 0) kept = { thing: b.holding, light: XR.hands.light, steps: b.steps, grip: [L.grip[0], L.grip[1], L.grip[2]] };
+    s.heldKept = null;
+    if (presenting && L && b.holding >= 0 && !(L.gripLost && kept)) {
@@ -356 +367,11 @@
-    } else s.heldAt = s.heldFootAt = null;
+    } else {
+      s.heldAt = s.heldFootAt = null;
+      const mesh = kept ? heldThing ?? (heldThing = game.things.group.getObjectByName('held thing')) : null;
+      if (mesh?.visible) {
+        _v.set(kept.grip[0], kept.grip[1], kept.grip[2]).applyMatrix4(rig.matrixWorld);
+        const foot = mesh.position.y - body.makers[b.holding].y, at = footAt([_v.x, _v.y, _v.z], b.holding);
+        if (at) mesh.position.set(at[0], at[1] + foot, at[2]);
+        else mesh.position.set(_v.x, Math.max(_v.y - foot, s.floor !== null ? XR.hide.handFloor + foot : -1e9), _v.z);
+        s.heldKept = [mesh.position.x, mesh.position.y - foot, mesh.position.z];
+      }
+    }
@@ -376 +397 @@
-  function reset() { torch(null); s.hand = s.near = s.heldAt = s.heldFootAt = null; s.offer = -1; s.floor = null; s.rest.left = s.rest.right = 0; s.canTake = false; inReach = false; left.visible = right.visible = false; if (tablet.parent !== tabletHome) tabletHome.add(tablet); }
+  function reset() { torch(null); s.hand = s.near = s.heldAt = s.heldFootAt = s.heldKept = kept = null; s.offer = -1; s.floor = null; s.rest.left = s.rest.right = 0; s.canTake = false; inReach = false; left.visible = right.visible = false; if (tablet.parent !== tabletHome) tabletHome.add(tablet); }
```

## Next playable step

R575, continuing [R413](lead-891-ordered-grip.md). Try one shared position for an already carried thing when the controller is not tracked. The VR owner should supply only a carrying point from the last real grip in floor coordinates through the rig. The night owner should confirm where body and release read it. Do not invent a visible controller, a button, a reach, haptics or a velocity. Do not let an old point move a newly acquired object. Preserve R574 and all ordinary throws. Keep the result out of build until the comparison passes.

Compare loss of both poses, ray only, grip only and controller disconnect. Distinguish returning closed at the old point from opening after moving unseen. A real tracked release belongs at the real location. Do not conceal it by making the body launch from a stale point. Check both hands, the floor, walking and turning, repeated possession, handoff, leaving VR, a new night, and the [interrupted repair checks](lead-1049-grip.md#which-grips-count). Keep the existing failed comparison. If a safe shared point cannot be proven, park it and move on to the next playable task. Real Quest behavior and time to finish remain UNKNOWN.
