# A stick turn can pull the guard out of hiding

MEASURED in the Quest 3 emulator. Hold the gallery curtain with the right grip, keep the controller still and turn right with the stick. The game counts that as pulling the curtain. In this walk the guard went into hiding on a 24° turn and came back out on a separate 30° turn. The guard did not take a step or move the tracked hand during either turn.

The exit words also cross the green handle in both eyes during the turn. At the same point in a deliberate pull, the letters and the handle stay apart. These are two separate faults on the accepted game, VR 262. Neither is a trial fix. The measurements are specific to the open Paintings gallery alcove H19, seed 3, with the right grip. Physical Quest comfort and legibility are UNKNOWN.

## What opened the curtain

MEASURED: the [controller code](../../src/xr/input.js) turns the grip position into a point in the museum. The [curtain code](../../src/xr/way.js) measures how far that point has moved along the slide direction. It can reach the stop even when the tracked hand never pulls. At the exit request, the virtual grip was about 122 mm from the handle centre after the turn, compared with 2 mm after a deliberate pull.

- Deliberate exit: 149 mm along the slide at step 726, no request. The next step put the hand at 152 mm and the handle at its 150 mm stop.
- Turning exit: 148.828 mm along the slide at 728, no request. At 729 the stick had turned the guard 30° and the camera showed 28.5°. The virtual grip moved 197.111 mm in the room, 154.904 mm along the slide. That was enough for the same stop on zero tracked hand travel.

The following numbers are game steps, not video frame numbers. “Accepted” is the first step of the transition. “Inside or free” is the first step in the new state. “Clear view” is the later sample without the fade, not necessarily the first clear step. The deliberate entry's release coincides with acceptance. A rule that all releases come first would misread this walk.

| Motion | Action | Squeeze | Last short | Request | Release | Accepted | Inside or free | Clear view |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Pull | Enter | 587 | 596 | 597 | 601 | 601 | 676 | 706 |
| Pull | Leave | 717 | 726 | 727 | 731 | 736 | 781 | 811 |
| Turn | Enter | 579 | 594 | 595 | 596 | 601 | 676 | 706 |
| Turn | Leave | 709 | 728 | 729 | 730 | 736 | 781 | 811 |

## What each eye sees

At the exit request the centre of the two-line instruction stays straight ahead on the deliberate pull. On the turn the centre moves 288.675 mm to the right on the inner wall. Both eyes still see the whole instruction. The problem is what it covers, not missing text at the edge of an eye. No sampled text enters the sight opening. The smallest measured separation from the opening is 7.84 pixels on the turn and 11.14 on the pull.

Contact starts before the request. In the right eye, four handle pixels change at step 721 with 18° of stick turn. The first confirmed pale strokes appear at 722. In the left eye those events are at 726 and 727. Of the 44 eye views checked from squeeze to release in the turn, 15 have contact, 13 have confirmed pale strokes on the handle and 8 have pale strokes from both lines on it. None of the 18 equivalent views on the deliberate pull have contact. These are samples along two actions, not player failure rates.

MEASURED: each count is changed pixels on the handle / pixels with confirmed pale strokes. Line one reads “Right grip on the edge,” and line two reads “drawn aside: get out”. A rise in blue above the original flat handle colour demonstrates pale fill. Dark edging alone cannot raise blue. The remaining pixels can include mixtures, so do not count them all as outline.

| Motion | Step | Eye | Line one | Line two | Total |
| --- | ---: | --- | ---: | ---: | ---: |
| Pull | 726 | Left | 0 / 0 | 0 / 0 | 0 / 0 |
| Pull | 726 | Right | 0 / 0 | 0 / 0 | 0 / 0 |
| Pull | 727 | Left | 0 / 0 | 0 / 0 | 0 / 0 |
| Pull | 727 | Right | 0 / 0 | 0 / 0 | 0 / 0 |
| Turn | 728 | Left | 51 / 24 | 8 / 0 | 59 / 24 |
| Turn | 728 | Right | 192 / 104 | 110 / 52 | 302 / 156 |
| Turn | 729 | Left | 108 / 40 | 60 / 20 | 168 / 60 |
| Turn | 729 | Right | 239 / 92 | 155 / 50 | 394 / 142 |

Both walks matched all four of their shared earlier photographs by decoded pixels. Each also matched its earlier action record after omitting the extra draw data and normalising repeated labels. The two new views from inside before touching the handle are identical, as are the views at the initial squeeze. At the exit request and again outside in the clear gallery the two views differ.

## Reading the pictures

MEASURED in emulated VR. The hand that can take the curtain is the right hand. The left holds the flashlight. Pull and turn are two separate walks from the office, not a before and after game change.

- [847](../../deliver/Horror%20VR%20Game%20-%20847%20-%20Entering%20the%20gallery%20alcove%20with%20a%20pull%20or%20a%20stick%20turn%20in%20both%20emulated%20eyes%20-%201280x2100.jpg): Entry requests, then the view from inside. For the second entry the grip stays still relative to the headset and the stick turns the player. Both walks reached the same view behind the curtain.
- [848](../../deliver/Horror%20VR%20Game%20-%20848%20-%20Gallery%20curtain%20one%20step%20before%20the%20exit%20request%20with%20a%20pull%20and%20a%20stick%20turn%20-%201280x2048.jpg): One step short of asking to leave. Compare the amber handle with the final words of each line, “edge” and “out”. The first two rows show a pull. The last two show the stick turn.
- [849](../../deliver/Horror%20VR%20Game%20-%20849%20-%20Exit%20words%20crossing%20the%20gallery%20handle%20on%20the%20stick%20turn%20but%20not%20the%20pull%20-%201280x2048.jpg): The next step of each action. The handle is green. The game has received the request, but the guard is still hidden. Compare the same eye between this sheet and the last one.
- [850](../../deliver/Horror%20VR%20Game%20-%20850%20-%20Back%20in%20the%20gallery%20on%20the%20first%20free%20step%20and%20after%20the%20fade%20in%20both%20emulated%20eyes%20-%201280x2100.jpg): The first step back in the gallery and the clear view 30 steps later. The near-black strips show the centre of both eyes while the fade is still in effect. They are not the gallery lighting after the transition.

MEASURED: [picture recipe](../../tools/lib/curtain-sheets.mjs). Each eye starts at 640 by 640. The two middle sheets show the full width of one eye per row, rows 306 to 531 inclusive, enlarged twice without smoothing. Each includes the entire text and handle. The first and last sheets show both eyes at their original scale. Labels are outside the game. No change to exposure or in-game type. JPG quality 88. All 15 image rows were rebuilt from the saved game pixels and checked before compression.

## How to repeat the check

[Replay steps](../../FLOWS.md#did-a-real-pull-or-a-stick-turn-open-the-gallery-curtain) use the same two walks as [lead 942](lead-942-hands.md). Do not use the old photographs alone. The old pull stops at 726 in its last photograph inside the alcove. Its request at 727 was logged but not photographed. The old turn includes its request at 729. The new [recorder](../../tools/lib/curtain-exit.mjs) photographs both motions just short of a request and at the request. It keeps the entire turn from the squeeze to the release. The accepted build, night seed, grips, head, walk and controls do not change for a camera.

MEASURED: the [movement check](../../tools/lib/curtain-actions.mjs) compares the hand in tracking space with the game position of the grip. It calculates the arc swept by a stationary grip when the player turns. It checks travel along the handle's allowed direction separately from the total distance travelled. On each recorded turn step the view shows the preceding orientation. The current input, not this view, drives the grip. Neither the green handle nor an active instruction proves a rule update.

The [lettering check](../../tools/lib/curtain-read.mjs) reconstructs the active camera and projected handle separately in each eye. It compares pixels immediately before and after the lettering draw with the unmodified game photograph. Only changed pixel squares wholly inside the projected handle count as contact. The pale subset identifies light strokes. A prompt rectangle crossing a handle is not enough. This counts screen pixels, not a person's ability to read them on a headset.

| Action | Commands | Local replies | Stereo photos | Eye views checked for contact | Contact | Pale strokes on handle | Whole prompt | Rejected changes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Pull | 48 | 121 | 13 | 18 | 0 | 0 | 18 | 28 |
| Turn | 63 | 121 | 26 | 44 | 15 | 13 | 44 | 34 |

The ordinary check returned 2 for the two recorded faults. It wrote no pass. The explicit failure record was saved and reproduced separately. Changing inputs, step order, a camera, a pixel or the eye identity in test copies must fail verification rather than count as evidence. The separate flat browser client entered the night in the office. It does not test the two-eye control or establish hardware performance.

## Reproduction record

MEASURED: the first four identifiers are Git objects. The others are SHA-256 digests. Request order and the frame counter can differ across independent captures. Compare the recorded controls, state transitions, camera transforms and decoded eye pictures, not just the JSON file hashes. The two route digests per action omit the draw records and normalise the repeated pivot labels.

| Record | Identifier |
| --- | --- |
| Records 306 | `8dae315cf6509f9371871b0b72c4e9d6040e6911` |
| Accepted VR 262 | `1ab14c94985096b6dee5687749739d462f3de04c` |
| VR 262 tree | `26944676d2d6adf24b28585d9bc836f2c22ccc0d` |
| Earlier H19 game | `8ecbec4b6e2a602e7b6b7004517f0bd011d29b61` |
| VR 262 package | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| VR 262 entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| Walk | `11664ec6816929371662aab3d5642fb1335bc0962006476c478cdfa0e3c30432` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Recorder controls | `f6f3770483e25039785afc9b31f4a3bf6df0cb06815cb24a91ae37076ea0f36d` |
| VR visits and measurements | `98f3a20ca03dfcc9d975bb64ff30fc260b6401175b0ccb4375d56b862d1ad310` |
| Failure record | `979329ef17594273943c6b1e0e3af028c5fb00d69e08498e27f2c01b95c549af` |
| Picture record | `0880300a78a7793c711391757e746d2ee9d4309a22adab4ce67b1a5c1cd618da` |
| Flat start | `ca30e6677dd27216fb4299273cd328e3f5a6087cb18b7de8472939cda3101ec0` |
| eyes324-a/locker-picture visit | `b37c3d616839b4d5d6abf0f7a9d337e895d298220c356798ea01d34bb186dfac` |
| exit363/escape-left visit | `9cc1e22846c92c021b302029dd94011b392c9d60531fd05aa4877189507d7d98` |
| exit363/escape-right visit | `4ff344d2efc3f14a2bdab474ebdbad576f8f2abc922d53382c11353c336fea84` |
| Pull, visit | `c5fcb9a9a5fc0c03658e81012749a601910f251e6bdf76e505c877b057f44921` |
| Pull, earlier visit | `877da941d260892479165089a9bd91fce4728ed5b6cfc87f925838f14d3ca81d` |
| Pull, plan | `3591c646532aa327091d83a5505a15c16184513b83c0558d5eb3d5096b17a39a` |
| Pull, controls | `811bd0a33e3e7e083e62ca5b6e5bddbab941f70a672168670f48ba9d1f4d8093` |
| Pull, observed route | `b13e3b15b6ddb6a84864051bb6edacf39d219b0b084e7803aba3ee37d556edb5` |
| Pull, earlier route | `b13e3b15b6ddb6a84864051bb6edacf39d219b0b084e7803aba3ee37d556edb5` |
| Pull, text texture | `495dc143dd6665c1e9277a786eae5fc0ad43963798e74ac1e32b8f79f250f368` |
| Turn, visit | `d756ce9c798e44c03937130409531abf8da671d350ba2b4e72f2cdc5b742ea64` |
| Turn, earlier visit | `e873d486b1ceeaf745ca9c848e8d0d566ba8760b0de839c62530878b1b03c27f` |
| Turn, plan | `3643fcc8ce938ac3ce8103e04e830a0898015b2ffd45c1abd93c0705de167258` |
| Turn, controls | `c342bf83272aee5bf5678ad9fed7261a2b5965c33c79a496500dd4ef17e0c97c` |
| Turn, observed route | `225abf593a5f2197851a431617da07510cf2b33fbeaa52f338108d4563fa3c4a` |
| Turn, earlier route | `225abf593a5f2197851a431617da07510cf2b33fbeaa52f338108d4563fa3c4a` |
| Turn, text texture | `495dc143dd6665c1e9277a786eae5fc0ad43963798e74ac1e32b8f79f250f368` |

## Next check

STATED plan: stop here for H19. Keep the accepted game and [the stop on curtain trials](lead-889-hem-stop.md). The old office placements that jump or duplicate the text remain rejected. Do not disable turning, add teleporting, change thresholds or brighten the rooms. The gallery post (R428), catch poses (R447), input travel (R425) and visibility of a moving threat are separate from instruction contrast.

Next check the new invitation to hide after leaving the Security office locker (H22, seed 1). In the [old left-grip visit](lead-942-hands.md#what-failed-and-how-to-retest-it) the clear view is at 496, but the [later route](lead-981-escape.md) includes a regrip. MEASURED from the saved game records: 496 on that route is the first free step with the fade still at 17/18. Use 526 for the clear room, with both grip assignments. The old 496 and later left-hand 526 are byte-identical PNGs; their decoded RGB SHA-256 is `950b3b94e0224b8f3faefb86c8dd09ca35debfcaed6206cf9c249ca5c98d5081`. Do not compare the dark transition to a clear view as if lighting had changed.

Start with `out/work/exit363/escape-left` and `escape-right`. Check both lines of the offer and each eye. Keep the correct grip name, the tablet, the sight line into the room, the flashlight hand and the existing stick and grip controls. Measure where the bright desk falls behind the letters, not just where a rectangle overlaps it. Those records alone do not prove headset readability. If a contrast change is needed, keep it separate from the rejected inside layouts.
