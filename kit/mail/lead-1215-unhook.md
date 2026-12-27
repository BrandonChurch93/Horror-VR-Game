# Pulling free of the bottles before the Listener turns

Dec 26, 6:12:11 PM MT, lead 1215, R750. MEASURED: On the original sideways pull, the largest gap between glove and controller fell from 309 to 114 mm on the left and from 253 to 67 mm on the right. Letting go one step later brought the Listener’s head into both sight lines 1.8 seconds sooner. The two sprints ended in catches 1.75 seconds apart. These are separate controller tests, not a change to the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). That build still uses a box on the cart.

## Pictures

Read each sheet from top to bottom. In the first three the blue plus marks the controller and the gold ring marks the drawn wrist. The labels and work lights are for inspection. The fourth shows what lies in front of each eye by depth, not how bright it is at night.

- [1630: the left pull](../../deliver/Horror%20VR%20Game%20-%201630%20-%20Left%20glove%20pulling%20free%20of%20the%20bottle%20handle%20before%20and%20after%20under%20a%20work%20light%20-%201280x2100.jpg). Compare the top and bottom at the same instant. The old glove is still above the handle. The new one has caught up with the controller. The middle shows its largest separation, six steps earlier.
- [1631: the right pause](../../deliver/Horror%20VR%20Game%20-%201631%20-%20Right%20glove%20pausing%20above%20the%20handle%20and%20moving%20aside%20under%20a%20work%20light%20-%201280x2100.jpg). The guard pauses near the cap before moving aside. At landing the previous wrist is 160 mm from the controller. In the bottom row the two marks coincide.
- [1632: coming back](../../deliver/Horror%20VR%20Game%20-%201632%20-%20Left%20glove%20clearing%20the%20rim%20on%20return%20and%20the%20high%20grip%20gap%20under%20a%20work%20light%20-%201280x2100.jpg). The old glove cuts through the rim. The revised glove clears it on the same step. On the next high squeeze the glove is still 207 mm below the hand position reported by the controller.
- [1633: the two sprints](../../deliver/Horror%20VR%20Game%20-%201633%20-%20Listener%20stand-in%20catching%20two%20sprints%20after%20releases%20one%20step%20apart%20in%20stereo%20depth%20-%201280x2100.jpg). At 58.5 s, look down the corridor in the top row, then just past the flashlight in the middle. One sample of the grip button is different. The bottom shows the later catch on the first route, at 60.25 s.

## Clearing the handle

MEASURED: The [previous test](lead-1214-regrip.md#where-the-glove-falls-behind) kept the open hand above the falling carrier for too long. The [new drawing code](../../tools/lib/unhook-copy.mjs) measures the handle and uses different clearances for the palm and the hooked thumb. The wrist moves up over the cap and then sideways. It can move at most 60 mm per movement step while guided, or 3.6 m/s at 60 steps per second. Its starting point is the last drawn wrist in the room, not a point that falls along with the carrier.

MEASURED: The [six motions](../../tools/lib/unhook-input.mjs) ran with each glove. The table compares the largest three-dimensional wrist separation in millimetres during steps 1072–1092. The last two columns give the step from which the revised wrist stayed aligned within 0.001 mm for the rest of that interval. All twelve returned before the carrier landed at 1083.

| Motion | Left before | Left revised | Right before | Right revised | Left aligned | Right aligned |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 309.435 | 113.537 | 253.466 | 67.320 | 1080 | 1077 |
| Opposite direction | 253.465 | 67.320 | 309.435 | 113.537 | 1077 | 1080 |
| Faster | 359.492 | 121.631 | 297.947 | 68.420 | 1081 | 1079 |
| Slower | 211.661 | 106.205 | 156.362 | 58.951 | 1078 | 1079 |
| Diagonal | 301.485 | 110.937 | 246.573 | 64.040 | 1079 | 1077 |
| Pause before pulling away | 206.765 | 113.537 | 159.713 | 67.320 | 1080 | 1079 |

MEASURED: On the original pull the guard let go at 1072. The carrier landed at 1083 with its base 1 m above the floor. The squeeze at 1086 missed by 1 mm: 351 mm sideways against 350 mm reach. The offer returned at 1093. The landing sent one clatter at 1095. The closed hand stayed empty until it opened at 1123 and squeezed again at 1132. The drawing change left pickup, launch, landing, clatter and player movement alone.

## The return

MEASURED: In the [moving chase test](../../tools/lib/unhook-wake.mjs) the hand has less time to return. The guard dropped the carrier at 3256, missed at 3269, reopened at 3275 and gripped again at 3284. On the old path three triangles of the left glove intersected the handle at 3279. The [check between draws](../../tools/lib/unhook-sweep.mjs) also found contact at six samples just before that pose and ten just after. The right hand did not reproduce that fault.

The wrist now moves inward above the cap before it descends along the grip. The guide hands back control to the earlier grip once the paths meet. A tolerance of 0.002 mm accounts for rounding of the stored handle position. This changes the visible hand, not the controller samples used to pick up or throw.

MEASURED: For each moving take the check sampled 41 drawn poses and 600 interpolated poses from 3256 to 3296. No revised sample intersected the grip. The high stationary squeeze still left a 207.362 mm separation on both hands. The [earlier tipped-cart test](lead-1212-trestle.md#where-the-release-fails) also left the right palm 512.58 mm from the grip. Neither result is a comfort pass. Sampling is not continuous collision detection.

## The sprint

MEASURED: On each route the second release is either at 3285 or at 3286. The first registers at 54.75 s, while the Listener is on patrol. The second reaches the next noise check at 55 s, when the Listener can hunt the cart. The guard turns, backs up and at 3451 either stops, eases back for one more step or starts a one-second sprint. Both gloves, both release times and all three choices ran in the previous and revised copies with and without the sideways pull.

| Stick choice | Early release | Later release |
| --- | --- | --- |
| Stop | Patrol through 68.75 s | Search ends at 67.5 s, no catch through 68.75 s |
| One more sample at 0.42, another 16.7 mm | Patrol through 68.75 s | Caught at 58 s |
| Click the stick and hold 0.9 for 60 steps | Caught at 60.25 s | Caught at 58.5 s |

MEASURED: The [stereo check](../../tools/lib/unhook-sight.mjs) followed the two left-hand sprints from step 3285 through the first draw after each catch. The 332 early pairs and 227 late pairs used 640 × 640 depth samples per eye. The guard and both eye positions and directions matched on every shared draw. The following counts are unblocked samples, not a brightness or recognition score.

- Early drop: the corridor wall blocked both views at 3451. At 3497 the wall, the cart and the bottles still covered every part of the Listener. Two ear samples reached the right eye at 3498. At 3499 each eye had 16 ear samples and no head. At 3500 the head reached both eyes, with 16 samples on the left and 15 on the right.
- Later drop: the head reached the right eye alone at 3391, then both eyes at 3392 with 22 and 28 samples. That is 108 movement steps earlier than 3500. At 3451 the whole stand-in contributed 4,133 and 4,526 unblocked samples.
- At 58.5 s: the earlier drop gave 434 and 443 samples of the Listener. The later one gave 9,046 and 10,000 at the same guard position and gaze. The change in the chase comes from the release timing, not the wrist correction.

## Repeat the check

Use Node 20.20.2 with the installed dependencies and museum data. From the project root, run these separately under the disk guard. Give the picture writer a new folder under out/work and the reader the same folder. The first command repeats the [prior grip test](lead-1214-regrip.md#repeat-the-check).

```sh
node tools/lib/regrip-check.mjs
node tools/lib/unhook-check.mjs
node tools/lib/unhook-wake.mjs
node tools/lib/unhook-interrupt.mjs
node tools/lib/unhook-sight.mjs
node tools/lib/unhook-plates.mjs labels
node tools/lib/unhook-plates.mjs write out/work/compare-unhook
node tools/lib/unhook-plates.mjs read out/work/compare-unhook
```

MEASURED: The [withdrawal check](../../tools/lib/unhook-check.mjs) covered 90 drawn poses and 140 poses between draws for each of 12 paired pulls. The other 62 control runs matched the prior trial. In 16 [removal tests](../../tools/lib/unhook-interrupt.mjs), detaching the drawing layer restored 1,842 matching draws. Rebuilding all twelve [picture views](../../tools/lib/unhook-plates.mjs) reproduced the four JPGs byte for byte. The shared copies decoded to the same RGB values.

| Check | SHA-256 |
| --- | --- |
| Left hand | `772bd5a51404260d27a9e1239f96fa8e16212a657ab7362326acb279177ad71f` |
| Right hand | `948a90c197e4786710dd7c8f422337647202eff75716d1fdef19860dae7d2391` |
| Unchanged routes | `c753b3e08c900dfb1b3d45ea1bbb730591d5edc14c3914240840d5acae2b8902` |
| Removal | `66bd0cf86f222c211b145a51a57608afacdd0659c87d739d2b69e6ca044c0894` |
| Listener timing | `029d94ce2e90330a27870a7e0428f3aca9fffac250772127110f0881f3698f53` |
| Stereo samples | `2cd1dc4e4048d373bc4d52ad14df19664f254be52290656f336a6aa2a31d71c3` |
| Picture record | `60265c43e14c8fe9e97b440e8be28fc9f91071a70744bd1cb9e1e1eb40591f20` |

## The next run

MEASURED: The final picture rebuild started with 2,106,860 KiB free, below both browser thresholds. UNKNOWN: signed-out Quest access, served revision, how the grip feels and whether the Listener reads in actual game light. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains first when space permits.

R751: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise tackle the 207 mm gap at a stationary high squeeze. Compare both hands from the empty fist through reopening, gripping, lifting and releasing. Keep the actual grip in charge of reach and launch, the supported base, the 351 mm miss, the sideways pulls, one clatter per landing and both chases. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.
