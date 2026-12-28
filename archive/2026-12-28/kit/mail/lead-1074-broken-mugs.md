# The office mugs now leave a broken rim and handles

Lead 1074, job 456, Dec 22, 3:07:45 PM MT. R598, rough gameplay. MEASURED in the local game and an emulated Quest 3. The change is to the broken prop only. The hands, the intact stack, the flight, the rules for noise and the Listener are unchanged. [One extra throw still crosses the glove](#one-throw-still-crosses-the-glove). No deployment, quality score or physical headset result.

## What the player sees

Previously four mugs turned into the pieces of one jar. The new pile has a short mug base, a rim, three broken handles and four chips. The player can throw the stack, go into the locker and step out again. The pieces stay where the stack landed. This is a single placed shape, not separate objects bouncing on the floor.

| Attached view | Reading |
| --- | --- |
| [1146: Throw and break](../../deliver/Horror%20VR%20Game%20-%201146%20-%20Right-hand%20throw%20and%20the%20first%20broken%20mug%20pieces%20in%20emulated%20VR%20-%201280x2100.jpg) | Right-hand throw, last intact view and next step at impact. |
| [1147: Back out of cover](../../deliver/Horror%20VR%20Game%20-%201147%20-%20Taking%20cover%20after%20a%20left-hand%20throw%20and%20stepping%20back%20out%20in%20emulated%20VR%20-%201280x2100.jpg) | A separate left-hand throw, the view from hiding and the pieces after stepping back out. |
| [1148: Same impact, enlarged](../../deliver/Horror%20VR%20Game%20-%201148%20-%20Old%20jar%20pieces%20and%20new%20mug%20fragments%20at%20the%20same%20impact%20in%20both%20emulated%20eyes%20at%208x%20-%201280x1400.jpg) | The old jar above and the new mugs below. An 80 × 80 crop in each eye at 8× with no smoothing. The crops are fixed, not recentered. |
| [1149: Beside the locker](../../deliver/Horror%20VR%20Game%20-%201149%20-%20Crouching%20beside%20the%20office%20locker%20after%20dropping%20the%20mugs%20in%20emulated%20VR%20-%201280x2100.jpg) | Left drop with the light on, right drop with it off and at the edge of the beam. These are separate fresh starts. |

Eleven rows checked at full size. Two eyes per row. The labels are outside the game. No changes to the grade, geometry or camera for a still. [Replay instructions](../../FLOWS.md#replay-the-broken-mug-checks). The earlier silent [Preview 06](lead-991-night.md#preview-06) is a desktop night, not footage of this change. It contains flashing lights at 13–14.5 s.

The broken rim and three handles are easiest to see at the edge of the beam in 1149. The direct beam washes out the base, and with the flashlight off the pieces are barely visible against the floor. In 1147 the bright strip on the desk competes with the locker instruction. Keep those as lighting and readability issues. No room light or prompt changed here.

## Where the first version failed

The first delivery put the outer pieces through the bottom of the locker on both drops from a still wrist. Its dedicated model did load. A good throw into open space did not detect the problem. I rejected that version and gave the owner the two actual floor positions and a limit of 138 mm toward the locker at the original 17 degree turn. The landing point did not move.

| Hand | First gap to the locker (mm) | Crossing triangle pairs | Revised gap (mm) | Revised pairs |
| --- | ---: | ---: | ---: | ---: |
| Left | −77.618 | 25 | 36.797 | 0 |
| Right | −82.394 | 24 | 32.021 | 0 |

[The Blender recipe](../../pipeline/blender/loose.py#L258) moves the rim, handles and chips horizontally. [The mesh check](../../tools/lib/shard-model.mjs) compared the exported data. Of 1,008 vertices, 768 changed position. The 240 vertices of the foot, every height, the triangle indices and the placement stayed fixed. The reach toward the locker fell from 230.901 to 116.485 mm. The greatest horizontal distance from the foot is 206.229 mm. The 36,548 byte binary has one ceramic surface and 504 triangles.

I used the actual office floor and metal, not the volume used to decide when the player can hide. The four throws ended at one position and the two drops at two other positions. For each of the six recorded endings, all 1,008 downward rays hit the floor, 72 points were at zero and none below it. There was no non-floor triangle in the revised box at those positions. The foot touches the floor. The other pieces start 0.5 mm above the plane at their lowest points. The wall chips are flat. This is not a test against every object in the museum.

The tilted views did not show a difference at standing height. To see the result I [continued both drops](../../tools/lib/shard-near.mjs) on the same inputs and lowered the headset, without changing the guard's horizontal position. Each visit repeated the original 69 observations and added 46. The broken pose remained fixed. At steps 584, 585, 586 and 588 the eye midpoint was 0.58 m up and pointed down 57 degrees. The four frames for each hand differed. Turning the flashlight off left the same placed object.

## The same chase

The [route checks](../../tools/lib/shard-check.mjs) compared 1,089 observations, 963 rule updates and 44 pairs of stereo images in the eight recorded routes. Each release caused one landing event and one loud thrown-object noise. The rendered impact is not always on the step when the rules process that noise. Dashes in the table mean the stack stayed in the player's hand.

| Route | Observations | Rule updates | Visible holds | Release step | Impact step | Noise step | Images (pairs) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| flight | 89 | 42 | 15 | 555 | 604 | 615 | 5 |
| toss | 256 | 49 | 12 | 491 | 540 | 540 | 7 |
| left | 101 | 93 | 91 | — | — | — | 7 |
| right | 101 | 93 | 91 | — | — | — | 6 |
| low | 197 | 283 | 12 | 4091 | 4140 | 4140 | 5 |
| high | 207 | 329 | 12 | 4091 | 4172 | 4185 | 6 |
| tilt-left | 69 | 37 | 21 | 501 | 530 | 540 | 4 |
| tilt-right | 69 | 37 | 21 | 501 | 530 | 540 | 4 |

On the low throw the crash reached the Listener at 69 s. At 69.75 s the Listener was hunting the hiding place instead. It caught the guard in the locker at 70.5 s. On the high throw both sounds arrived in the same update at 69.75 s. The Listener went to the crash, searched at 71.25 s and returned to patrol at 81.25 s. The guard was still hidden at 82 s, when the recording stopped. That is not a win at dawn. The two throws hit the same floor position. The result is about the timing, not a change to the creature.

There were 31 identical image pairs and 13 changed pairs. All changes were at or after impact. I projected both exported meshes using the broken object's matrix, the measured head orientation and eye spacing, and the emulated lenses. All changed pixels fell inside the combined projected bounds in their own eyes. That checks the location, not exact coverage by every triangle. At the first impact in 1146 the left eye changed at 414 pixels and the right at 417. After stepping out of the locker in 1147 the counts were 388 and 380. These are differences in the original images, not counts from the JPEGs.

The watch from hiding has a different head angle and does not repeat the object state. The first reader treated the absent field as an intact stack. I kept the failed comparison, checked the last broken instance and its transform before the watch, then tested the same recordings against both projected bounds and the individual eye counts. At step 4231 of the low throw there are 32 changed pixels on the left and 7 on the right. No image was replaced.

## One throw still crosses the glove

The [contact check](../../tools/lib/shard-grip.mjs) matched 275 visible holds without a crossing. The nearest surface was 0.049988–0.050042 mm from the glove, within the 0.1 mm contact test. The 8 absent readings in the interrupted carries were not counted as successful holds. Each hand kept its stack through all three locker trips. The two wrist drops, left toss and both chase throws cleared the glove in their first twelve released poses.

The extra right-hand follow throw did not. At steps 555 and 556 the cup surfaces crossed 26 and 258 distinct glove triangles. At step 557 a handle crossed 32. These are glove faces, not triangle pairs or pixels. The last rim contact was 66.884 mm forward along the departure direction on this throw. On the comparison left toss it was 67.670 mm behind. This is evidence about the two specific grips, not proof that handedness causes the fault. The rejected and revised debris versions have the same wrist and light through all 89 observations. The problem happens before impact and is outside the changed files.

The baseline mode requires these exact failures to remain reproducible. It does not award a pass. Use strict mode for a fix. 72 free-hand samples were measured, not a continuous sweep. UNKNOWN: physical tracking, grip comfort and paths not recorded here.

### Why a fixed angle was rejected

MEASURED in a local replay, not another headset run. The game’s own glove routine and mesh reproduced all 347 saved poses at the precision of the recorded coordinates. The two throws agreed on the world position of the stack throughout the first twelve steps. The grips agreed for the first six steps, then the left hand went to the locker. The two recorded rig headings were 270 and 180 degrees. In two simulated swaps of the hand assignment, the left hand cleared the first throw and the right hand crossed 33 glove triangles on step one of the second.

The VR owner's proposal kept the left grip and changed only the right placement in memory, from 313 to 126 degrees on the rim and from 80 to −93 degrees of yaw in the mirrored frame. All 275 visible holds and all 72 release samples cleared that test. To check the opposite direction, I turned the grip frame by 180 degrees around the same grip point and kept the flight fixed. The original cleared that direction. The proposed setting crossed the glove on the first three steps. It traded one defect for another, so it did not go into the game.

## Reproduction record

MEASURED: only [asset record](../../ASSETS.md), [prop list](../../data/props.json), Blender source and the broken mesh changed in the game commit. The [shape swap test](../../tools/lib/shard-swap.mjs) loaded the real jar and mug meshes, broke each object on its stand and after moving it, and restored it. It checked 504 instance slots in 28 constructed states per version. All eight other jars kept the same intact and broken transforms. The list has 37 models and 82 placements. Only N31/broken changed model. In the browser all 37 prop responses matched their registered bytes. The eight matched visits returned 984 successful responses and no failed or blocked requests.

The isolated game and installed files gave identical route reports and close views. The flight control is from before the grip change. It checks inputs, movement and the floor, not the new wrist. The other seven use the previous grip build. The board passed 18/18, as did the asset gate, ownership checks, desktop smoke test and stock client start in the office. Five Film samples matched in both orders, in a fresh page and across seventeen earlier checks. No full render or balance run. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). This preserves the comparison renderer. No inference about Quest or GPU speed.

| Local recording under out/work | Control SHA-256 | Revised SHA-256 |
| --- | --- | --- |
| flight456B/flight-right | bcad06705469962e07bd47bda3f5190b6e9def97f6aeb727d61ad717045641a7 | 6c174837f0fabf9f82b6a4828d8e701a91ffee391c209d21c607bd6de7d8e456 |
| toss456B/toss-left | 11d6f39d7ca7b3c434907dc629e3eee06644fbc2db1dad081644008ad1512572 | 819afbe72a1a39047581ace112b92d59c300f0720c4f23fb35fa4887b5d91820 |
| carry456B/carry-left | ad780fce893804cd0b18bb4a12a4619cb61c9966e116853460998c084df9713a | 5dabe16ecd0db16394dfdbe6b676cec02c52e49445ca0e5b1214fc0d65e9b84b |
| carry456B/carry-right | e487ce98d7518819862db6ad14f539d56c6a5458aa2d76985f5854f59713a34e | 0abebfdfcb679cdccc81caf168057b92a67cbce847481a61c6cee39f424df0f1 |
| arc456BLow/low | 9c5a46e818c41a617f36909089341fc4584e78d93971041c2060f95c27987ea0 | b55119263b4fd7da7d0ab1c8c2dbed947ed55e2b9c99d147d1855772863e4da7 |
| arc456BHigh/high | cbabc2a4246ce772ca9e2b4c0e50bb35f9bfa5b5e703e2cc6f19883594bf6276 | ce7d9c8658b9bc47356d8de2e58971924ca6ca4ce159c98e0d0af3c5b231b242 |
| tilt456B/tilt-left | da2a7871b3456dbe60561c0b2cc4b01443fc26d501d9c0be57537b820ebc3a9a | da1e42e14ed43016e2327387e8fceed14ec2b8718685684c622469edec14e49c |
| tilt456B/tilt-right | c69ade17371a99904151543d939365d0805736714f1cdaa52b5c6d41f0fae18a | a0885d767768a93495f3f0d2b126b4146bd0160a235cfe10e91234e2268c812f |

The following keys are for reproducing the checks without replacing the saved recordings. Long values are SHA-256 unless identified as Git IDs.

```text
Previous game Git 9e66da0cf1b5fa1e9407ccdf0039286593749f28
Previous records Git 32bb4116cda187db6f643bfcf80477ba30f2f9b1
Rejected trial Git 51e131c8d5955b26a3a098be73b5198027bc24cf (not merged)
Revised game Git b5a5e928f063b2daa6e6589fae36414254b95c16
Revised tree Git cfe559186edae013f736064551095ed2a9834d31
Blender recipe 714405243235a447958f25c9263666a1ff70e488094fb15a9984451657b39456
Builder report 6f3db9b8b51e4773008ef292e104754b53fcc126edddc977843bede92212d68c
Prop list 7b8d0b70ed8a10c8008babb13ef1a447a720cbeeaf4faf1f908e2cb6f0908e91
Placement order c02d909de90d55279c338bcc56e260df30b05d986a32acf34ed8e9b9fd1546bb
Whole mugs 72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3
Broken mugs b12c3a08da7be3b08478eed08a031c21e63119c6d6e383a73b9942adc47ab37f
Broken jar 5ee33d4e74820b6bfded2858cf6444603088b2c2e7462059e319b98e93bf0d93
Office 5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b
Mesh coordinates and indices 48e42e289503a4811aaee8b9142a3a9831c9d8256560c06b179093f3c747f674
Model checks c37158ed664bbc2ba7a6a2f8c9a07e32f77d19013480252fbb48ae820843079b
Clearance a59ab7ee88992b95500f56930aace119bd94b0c7877d3b7d05dcaddf86a8afba
State swaps e9191e786fbb326f4fdcc44c6b36a6f3ff5d6d5736d6089a6085c1e2f7185fc7
Jar transforms 89d76ea7b2311c98cec35b305c80e016e7f43ddd083afce85baf1bd46429bd50
Package keys bcefd3983e6919add9d69a633a9a1ed8116ea14469770073707281a52c6c9888
Package manifest 84f4c78b80c6a4399f71efff7bbae61506c7e430fa4f1c07714300e848a8089b
Client script d9b0868cdaf322adcd770f913915acf844ae39a96d0db36383102580ba0463f9
Office start 0bc761569e553e2dcff7ac6585d243a03f1a1f5dd6c36ac40931ecd358e21ef2
Flight and carry reports 6815cb94b403f7b779f5d779ee9804275aba6e56ad264f6e2f8fe961b416ceb8
Contact baseline 62f7206bb7e18ca9ae55ff5ded3e90bfc1ce950dbfc8d74dc8878a921a1f7d8a
Offline pose replay ed8f8761ed5618e29bf639cb5d3f529e04ac0add03bc37f820911a145b7e6be6
Hand assignment comparison 7bd53ffc0bf9d71314004246695b9027ec1cd3edfa931b596cc9685e818f2a04
Fixed angle and reverse control 5bd8bef68a32bc84d0da1f77524f82f1c34a57c4e43ceeceea48e65f505f497f
Closer left 63876c64d9b5e20497494fe42929736b570c525cc7fa831a102e6552e9c5573b
Closer right b10f1f4b7be04e503a9434839b5b0b7d851530fa56f102b479fa3db82dc2b88c
Closer reports 6231fb9844ebf7bb95a6bb1673ec91d1452fb1431469c828cccefe3d933c22f3
Picture record 4c9897b39cf298ee766b6b9dd60859062624e77a016f501e059d0101f7620171
Acceptance 2897efa1849092c789b94edb80f2f98ab2be01478b647839fc488353643c61f9
```

Film samples: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520.

## Next playable step

R599. Try a motion-aware grip on the right-hand follow throw, not another fixed angle. Require the reversed throw too. Keep the whole object, release velocity, flashlight, controller grip, timing and outcomes fixed. Require no jump at release, no float or intersection on the other five releases or the two carries. Use the dry replay before another browser. If no safe correction emerges within the try limit, log it and return to the weak Statue views. Follow the [replay instructions](../../FLOWS.md#replay-the-broken-mug-checks). Do not change the crash position to work around a glove fault. A turn with no contact or a jump on release would be another defect.
