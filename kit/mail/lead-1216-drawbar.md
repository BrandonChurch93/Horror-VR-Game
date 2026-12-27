# Taking the bottle handle high and throwing sideways

Dec 26, 6:36:42 PM MT, lead 1216, R751. MEASURED: In the high grip test, the sliding handle reduced the gap between the glove and the controller from 207 to 36 mm on either hand. After a sideways throw, both handles still left the right glove 139 mm from the controller at the worst point. The carrier stayed on the cart until the lift. This is a drawing test on the [previous grip replay](lead-1215-unhook.md#the-return), not an installation. The [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses a box.

## Pictures

Read each comparison from top to bottom. The blue plus marks the controller, the gold ring the wrist. The three close-ups use a work light. The fourth sheet shows stereo depth, not night lighting.

- [1634: fixed and sliding grips](../../deliver/Horror%20VR%20Game%20-%201634%20-%20Left%20glove%20on%20the%20fixed%20and%20sliding%20bottle%20handles%20under%20a%20work%20light%20-%201280x2100.jpg). The fist is empty in the first view. The next two views hold the camera, controller and bottles still at step 1100. With the fixed grip, the glove drops down to the carrier. With the sliding grip, the handle rises to the glove.
- [1635: letting go with the right hand](../../deliver/Horror%20VR%20Game%20-%201635%20-%20Right%20glove%20letting%20go%20as%20the%20bottle%20handle%20slides%20down%20under%20a%20work%20light%20-%201280x2100.jpg). The handle is 204 mm up when gripped, 85 mm up as the fingers open and back down when the wrist and controller marks meet.
- [1636: the sideways throw](../../deliver/Horror%20VR%20Game%20-%201636%20-%20Right%20wrist%20drifting%20after%20the%20sideways%20throw%20under%20a%20work%20light%20-%201280x2100.jpg). Watch the blue plus. The glove keeps going with the bottles for part of the throw. It comes back to the controller before the carrier lands.
- [1637: the Listener on the sprint](../../deliver/Horror%20VR%20Game%20-%201637%20-%20Listener%20stand-in%20gaining%20on%20the%20sprint%20after%20the%20right%20hand%20drop%20in%20stereo%20depth%20-%201280x2100.jpg). On a separate run, the guard puts the carrier back on the cart, turns and runs. The stand-in crosses the corridor, gains on the guard and catches up at 58.5 s.

## The high grip

MEASURED: The first drop at movement step 1072 landed at 1083. The base rested 1 m above the floor. The closed fist stayed empty through 1090, even though the carrier was within reach. The fingers opened at 1091. At the fresh squeeze at 1100 the [sliding handle](../../tools/lib/drawbar-copy.mjs) took up the vertical distance that the older drawing took out of the wrist. The wrist still sits 29 mm to one side and 22 mm back from the centre of the grip. The table gives distances in millimetres at the squeeze, for either hand.

| Input | Fixed gap | Sliding gap | Fixed vertical gap | Sliding vertical gap | Handle rise | Rod still in socket |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Still hand | 207.362 | 36.401 | 204.142 | 0 | 204.142 | 11.858 |
| Another 32 mm higher | 238.931 | 47.260 | 236.142 | 30.142 | 206 | 10 |

The rod cannot travel more than 206 mm or move more than 60 mm per movement step. It slides into the post as the player lifts the carrier. On the full lift it was down again at 1155 while the player was still holding the bottles. On the immediate release at 1101 both rod and wrist had returned by 1109.

MEASURED: The controller decides what can be picked up, not the glove. On the original sideways withdrawal a squeeze 351 mm away at 1086 still missed the 350 mm reach limit. At 1093 the game offered the carrier again. Nothing jumped into the closed fist. The guard had to open at 1123 and squeeze again at 1132. The original withdrawal still peaked at 113.537 mm on the left and 67.320 mm on the right.

## After the throw

MEASURED: In the [sideways throw](../../tools/lib/drawbar-check.mjs), the grip was down by 1140. The carrier left at 1.103 m/s, landed on the cart at 1161 and sent one clatter at 1170. The fixed and sliding tests matched on the controller, wrist, carrier transform and movement mode at all 61 samples from 1140 through 1200 for each hand. The drift was already present with the fixed handle.

| Glove | Release at 1140 | Largest gap at 1147 | Back at 1156 |
| --- | ---: | ---: | ---: |
| Left | 38.596 mm | 84.516 mm | 0 mm |
| Right | 55.007 mm | 139.395 mm | 0 mm |

The glove is still following the handle during the part of the motion labelled “over ring”. Reducing that movement must not send the fingers through the rubber. The much larger [gap on the tipped cart](lead-1212-trestle.md#where-the-release-fails) is a separate open item.

## The chase

MEASURED: The guard dropped the bottles at 3256, missed the next squeeze at 3269 and took the high grip at 3284. The [paired replays](../../tools/lib/drawbar-wake.mjs) differ by one button sample. Releasing at 3285 puts the second clatter on the 54.75 s check while the Listener is on patrol. Releasing at 3286 puts it on the 55 s check when the hunt can start. Both hands gave the following results with both handles. The routes also ran without the sideways withdrawal.

| Left stick after backing up | Earlier release | Later release |
| --- | --- | --- |
| Stop at 3451 | No catch through 68.75 s | No catch through 68.75 s |
| Ease back 16.7 mm farther | No catch through 68.75 s | Caught at 58 s |
| Sprint | Caught at 60.25 s | Caught at 58.5 s |

MEASURED: On the right-hand sprint after the later release, the Listener occupied 1,877 and 1,869 unblocked depth samples at 57 s in the left and right views. Those counts rose to 7,723 and 7,532 at 57.75 s, then 9,151 and 9,607 at the catch. Both ears, the jaw and the head contributed samples in both eyes on all three draws. This does not establish recognition in the dark.

## Repeat the check

Use Node 20.20.2 from the repo root with the installed dependencies and museum data. Run one command at a time under the disk guard. Choose an unused output folder for the last two commands and use the same folder for both.

```sh
node tools/lib/drawbar-check.mjs left
node tools/lib/drawbar-check.mjs right
node tools/lib/drawbar-check.mjs controls
node tools/lib/drawbar-wake.mjs left
node tools/lib/drawbar-wake.mjs right
node tools/lib/drawbar-interrupt.mjs
node tools/lib/drawbar-plates.mjs labels
node tools/lib/drawbar-plates.mjs write out/work/compare-drawbar
node tools/lib/drawbar-plates.mjs read out/work/compare-drawbar
```

MEASURED: The grip check covered 15 routes per hand. Another 46 controls matched the previous drawing and simulation. Across the grips and 12 moving chase tests, the [contact check](../../tools/lib/drawbar-contact.mjs) found no glove intersections at 3,774 drawn poses or 29,964 samples between them. It checked the fixed 7,792 triangles and moving 1,792 triangles separately, then compared 374 poses to fresh trees built from the actual meshes. Deliberately shifting the test into the hand found the raised grip and rod. The old position missed the raised grip. Sampling is not continuous collision detection.

MEASURED: In 22 [removal tests](../../tools/lib/drawbar-interrupt.mjs) the underlying drawing matched for 3,024 draws. Replaying the twelve [picture views](../../tools/lib/drawbar-plates.mjs) reproduced the JPGs byte for byte. The four shared copies matched the originals on every decoded RGB sample.

| Check | SHA-256 |
| --- | --- |
| Left grips | `a1846ef9e84ffd56839ffb9ef378acc2e71401e95314632c75d9211ee20fd5ef` |
| Right grips | `de3903287d8888a9ecfd1b7a12ed9d65c85fd69cbfbe8c05ee1eedbe503a61cc` |
| Unchanged routes | `1763e8d07333f12b8725ec886ff30b18dafe3ecdd130a428adc672ce21f90177` |
| Removal | `dbf9eb5c784064f067b7f487bd522ff9b5b5ab97a0ac68edfa2381ea26a04a18` |
| Left chase set | `b5ca537c58b07ece89307a77932102dbc377d91612c17f96e61c993e74e7106e` |
| Right chase set | `47ea7f8677af64fe6c2fc9354c72035a6f0649d370ab2b03b95b84c19ea0a043` |
| Throw comparison | `57f73646e1af56995cdb71b1f9121d41ed4bc370ac11b1d122e82ab283695fc8` |
| Picture record | `8201dbe63fb61248d697baf161e7f42c6969a6a29443dff14919d9d5aa09974a` |

## The next run

MEASURED: The last picture rebuild started with 2,108,944 KiB free, below both browser thresholds. UNKNOWN: signed-out Quest access, served revision, headset comfort and actual visibility in the dark. Keep the [paired lid recording](lead-1196-crosshand.md#what-changed-hands) first when there is room.

R752: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids together with each fixed grip. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise use the same sideways throw to reduce the drift after release. Compare both wrists against the controller from launch to landing, including finger clearance between draws. Keep the 350 mm reach, actual launch, support, landing, single clatter, stop and sprint outcomes. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.
