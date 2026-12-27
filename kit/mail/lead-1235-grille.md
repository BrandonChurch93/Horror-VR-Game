# One step between a catch and an escape

Dec 27, 4:46:50 AM MT, lead 1235, R770. MEASURED: The guard sprinted down the Service corridor, sneaked the last five metres and hid in the Riser cupboard. In two other runs with identical footsteps, delaying the pull by 1/60 of a second changed the outcome. The Listener heard the earlier entry and caught the guard inside. It missed the later entry, and the guard got out after the Armour hall alert. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) has not changed. These recordings play the existing night without moving the patrol, steering the camera for the player or changing hearing.

## Pictures

MEASURED: four 1,280 × 2,100 JPGs, each with a left and a right eye at three recorded moments. They show the shape of the scene and the surfaces hiding the Listener stand-in. They do not show the lighting, a finished creature, a catch animation or footage from a headset.

- [1700: walking out of the Workshop](../../deliver/Horror%20VR%20Game%20-%201700%20-%20The%20Listener%20stand-in%20closing%20in%20on%20the%20walk%20out%20of%20the%20Workshop%20in%20stereo%20depth%20-%201280x2100.jpg). The gap closes from 3.99 to 3.00 to 1.92 m. The last pair is a quarter second before the catch.
- [1701: looking back](../../deliver/Horror%20VR%20Game%20-%201701%20-%20Looking%20ahead%20and%20back%20after%20the%20same%20sprint%20to%20the%20Riser%20cupboard%20in%20stereo%20depth%20-%201280x2100.jpg). The first two rows show the same step facing opposite ways. The guard has finished sprinting and is moving quietly in both. The last row shows the Listener drawing closer as the guard backs toward the cupboard.
- [1702: the right grip](../../deliver/Horror%20VR%20Game%20-%201702%20-%20Right%20grip%20on%20the%20cupboard%20edge%20and%20a%20push%20from%20inside%20in%20stereo%20depth%20-%201280x2100.jpg). The short pull, a fresh pull and then the push from inside. The push happens after the patrol in 1703, not before it.
- [1703: the patrol](../../deliver/Horror%20VR%20Game%20-%201703%20-%20The%20Listener%20stand-in%20passing%20the%20cupboard%20opening%20in%20stereo%20depth%20-%201280x2100.jpg). At the closest pass the opening hides the entire Listener. Only the ears show in the middle pair. The head clears the opening as the Listener moves away.

## The route

MEASURED: the [recording](../../tools/lib/grille-input.mjs) starts at the title on seed 19. In each hand the first 4,699 inputs match the [previous sprint and repair](lead-1234-thaw.md#when-to-run) through step 8259. The guard hid in the Lobby coats, left them and fixed the Workshop alarm. At 8041 the light was green. At 8118 Camera 1 showed “1:07 AM” and “Nothing broken right now.” The haze flag was off. This checks the display state, not the camera image.

MEASURED: the guard turns from the panel, goes round the kiln and crosses the fire door at x 36, z 10. Both leaves are at 180 degrees. Turning east in the Service corridor puts the guard on the way to the Riser cupboard. The complete approach covers 27.8 m on the sticks. The flashlight stays off. Steps below count from the start of play at 60 per second, not the accelerated time on the tablet.

| Travel after the repair | First new hunt | Result in both hands |
| --- | ---: | --- |
| Run from the panel | 8400 | Caught at 8550 before reaching the cupboard |
| Walk from the panel | 8610 | Caught at 8730 before reaching the cupboard |
| Sneak to the corridor, sprint to the cupboard | 9345 | Caught getting in at 9690, even with a full first pull |
| Sneak to the corridor, sprint, sneak the last five metres | 9345 | Hidden at 9991, free again at 17326 |
| Sneak all the way | None | Hidden at 10336, free again at 17326 |

MEASURED: in the five-metre version, `brisk` faces back down the corridor while `ahead` faces the cupboard. At step 9683 the stand-in was 3.098765 m away. Facing the cupboard put it outside both views. Looking back showed 1,027 and 1,021 head pixels. The smooth right stick turn changed the view, not the guard’s path, the search or the result. Repeating the comparison on the full sprint and the quiet route also preserved their outcomes.

## One step at the handle

MEASURED: in a separate pair of [runs](../../tools/lib/grille-route.mjs), the guard’s approach and every footstep matched. Both runs drew the Listener at 9345. Its last heard footstep was at 9465. After stopping, the guard waited one extra simulation step (1/60 of a second) before reaching for the handle. There was no extra footstep.

| Recording | Full pull | Entry sound | Distance along the sound path | Outcome |
| --- | ---: | ---: | ---: | --- |
| `heard` | 9900 | 9975 | 2.50 m | Caught inside at 9990 |
| `missed` | 9901 | 9990 | 2.89 m | Search ended at 10245. The guard left after the next alert. |

MEASURED: the night checks sound every 15 movement steps. The extra step moved the entry to the next check. The Listener tests the cupboard’s location against a 2.50 m hearing radius before advancing. Exactly 2.50 m counts. On the first run it heard the cupboard and closed to 0.818001 m on the next check. A hidden guard can be caught within 1.2 m if the Listener recently heard that hiding place. The sound path is not the distance between the two drawn bodies.

MEASURED: a one-step difference can matter before the grip, too. Starting the sprint at 9420 produced a running sound at 19.600953 m, inside 20 m. The guard was caught at 9840. Starting at 9421 put the first sampled running sound at 9435, at 20.986827 m. That shorter recording ended hidden without a new hunt. These are specific timings, not advice to wait one step on every night.

## What the guard can see

MEASURED: on `brisk` the guard pulled 199 mm at 9865 and stayed outside. After release and a new grip, 201 mm of hand travel at 9904 reached the 200 mm limit. The game began entry at 9916. The sound at 9990 was 3.61 m from the Listener along the path. It did not hear the entry. The search ended at 10230.

MEASURED: the [depth check](../../tools/lib/grille-depth.mjs) holds the view steady and tests the actual opening and exit grip. It follows both hands from 11975 to 12040 without skipping a step, at 640 × 640 per eye. At 11995 the guard and patrol were 0.800076 m apart in plan. There were no Listener pixels through the opening in either eye. Removing the grip from that calculation would not reveal it.

| Step | Left grip, left / right eye | Right grip, left / right eye |
| ---: | --- | --- |
| 11995 | No visible part | No visible part |
| 11999 | First ears, 18 / 12 pixels | First ears, 18 / 19 pixels |
| 12019 | First head, 14 / 13 pixels | First head, 14 / 13 pixels |

MEASURED: the ears appeared four steps after the closest pass and the head 24 steps after it. The right-hand recording showed 962 and 940 head pixels by 12035. The left grip could hide small parts of the ears, but neither grip covered otherwise visible head pixels in this interval. A grip drawn over the solid border is not a second obstruction. UNKNOWN: whether the first sliver is readable in actual night lighting.

MEASURED: in the `short` control the guard failed both pulls, never entered cover and stayed still outside. The patrol crossed within 0.028086 m of the guard in plan at 11984 without catching them. This is a separation between positions, not clearance between meshes. The [catch rule](../../src/sim/night.js#L768) needs a hunt or search with a recent sound. The Listener was on patrol and last heard a footstep at 157.75 seconds. Do not count this as a successful hide. Keep the near overlap and the blocked view open.

## The next alarm

MEASURED: the Lamplighter woke at 16200. At 17057 the raised tablet still said nothing was broken. The motion sensor failed at 17115, and at 17116 the guard saw “2:22 AM” and “Broken: Motion sensor (Armour hall)”. After lowering the tablet a 149 mm push left the guard inside. A new grip and a 151 mm push at 17275 reached the 150 mm limit. The guard started leaving at 17281 and was free at 17326. At 17385 the guard was outside at x 48.95, z 11.65, with the Workshop fixed and the sensor still broken. This is not dawn.

MEASURED: an open hand on the second pull left the guard outside. An open hand on the second push left the guard hidden. Swapping the free hand and the flashlight preserved the movement, sound checks, changes of cover, tablet readings and outcomes.

## Repeat the check

Use Node 20.20.2, project dependencies, existing assets and two unused directory names under `out/work`. Run one command at a time from the repository root, under the disk and time guards. The [picture recipe](../../tools/lib/grille-plates.mjs) selects recorded poses and checks the eye geometry before assembling the sheets. The first directory keeps the comparison JPGs. The second holds only the picture record so the final command checks the committed JPGs in `deliver` instead.

```sh
node tools/lib/grille-route.mjs both all
node tools/lib/grille-plates.mjs labels
node tools/lib/grille-plates.mjs eyes
node tools/lib/grille-plates.mjs pass
node tools/lib/grille-plates.mjs write out/work/compare-grille
node tools/lib/grille-plates.mjs read out/work/compare-grille
mkdir out/work/compare-grille-delivered
cp -n out/work/compare-grille/record.json out/work/compare-grille-delivered/
node tools/lib/grille-plates.mjs delivered out/work/compare-grille-delivered
```

MEASURED: 20 attempts per free hand. Across the 40 recordings there were 528,814 movement steps and 270,910 pose samples. The Listener caught the guard 18 times. Eighteen attempts reached the next alert: ten completed the cupboard exit, four stayed hidden and four never entered. Four shorter tests stopped before the alert. These deliberately selected cases do not measure a player’s odds of survival.

MEASURED: for the patrol comparison, each hand contributed 101 distance readings per path, 66 stereo pairs from inside and four from outside. The repeated check matched all four paths, covering 404 distances and 140 stereo pairs. The twelve picture rows were checked against their individual sessions and steps, then against the intended layout. The three patrol pictures are among those samples, not additional tests.

| MEASURED record | SHA-256 |
| --- | --- |
| 23 loaded asset entries | `841220988d1f4bfd8edf70f2ba26e53f2bbd73b1c9715178372c4f809eb4e3a8` |
| Left hand, 20 | `8c16b9a67fc4897b8b54d104715d5a1e14d3480711d86b2da76e57bb716fa38f` |
| Right hand, 20 | `cee242f9935801ecb089859c63e73dd573f1a9d76cc88e344510a90d0009a051` |
| Both hands, 40 | `7333b725b0b5140089c80ccb4d3a57f5127ad6420cbfba6048ffaf634ed94e96` |
| Selected outcomes | `fda77f8ea47cda058ce21466df3948dc16785aa6a9c5956ca4721e83c6460a64` |
| Four close passes | `2f7eac0a35a2f6111eedad63a27f40930b10743342917dd06e1ec33458641c4a` |
| Visibility windows | `eaa9d7761dd98b71e5329099eca7b8bd60e2b66f534ff461ee07a77ce780087e` |
| 24 eye views, geometry counts | `1f1b26897638e3fe2cf03484777c7d98af0ea0fd9e00a237bca7ebb440e7d456` |
| Twelve paired inputs | `6ad307f0f7193c8750c99a4430703a762e4a8ad3e3bc516964828313f31e579d` |
| Sessions and assets | `696c4a54fb82231db743777906448265ff8ed2a147492592d342a15d681a6e43` |
| Picture record | `7a1f1b33bb8eff9f3ed78d1371446b542567b48c48d31b777cb20fe4f02db2f4` |
| Combined checks | `947c0aa7486815fbc1f85f718ddd103aa4d2ecb252a7c4d7f9208e3394bbceba` |

MEASURED: game revision `5212caaafd7d9f9ffb2fda697c576a204404ab96`, tree `3935a436e984b335961fce5fde3a03bbc0001aee`. The four new modules run checks and make pictures. They do not replace game files. UNKNOWN: the version served at the playtest address, signed-out Quest access and headset performance.

## The next run

MEASURED: the last picture comparison started at 2,106,316 KiB free, below the browser and XR reserves. The [installed instruction](lead-1193-sill.md#what-the-player-gets) and [three ending checks](lead-1192-ledge.md#the-three-routes) still stand. The lit comparison remains open.

R771: check space, branch, prior seals and approved references first. Above 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise follow the seed 19 guard from the title through the Workshop repair and the five-metre approach to H10. Keep the real J6 alert at 17115 and the exit at 17326. Get to the Armour hall motion sensor using smooth sticks. Compare a sprint and a quiet approach, with voluntary looks back. Try the actual keypad with either hand, a shallow press and a fresh press. Check the signal and tablet or record where the chase interrupts the job. Keep the cupboard sightline and near pass open. No patrol edits, new hearing rules, forced camera turns or teleporting.
