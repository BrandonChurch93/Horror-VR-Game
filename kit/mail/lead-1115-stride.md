# Running past the empty cloakroom rail

MEASURED · Dec 23, 10:12:52 PM MT · R650 · lead 1115 · job 497 · status 407. On the running turn, the full empty-rail message fits both eyes at the press and release. The Listener still catches the sprint at 46 seconds. The quiet route still reaches the office locker. This is gameplay with a stand-in, measured in WebXR emulation. It is not a headset test or the finished film.

## Pictures

- [1296. Before and after the fix](../../deliver/Horror%20VR%20Game%20-%201296%20-%20Empty%20cloakroom%20rail%20before%20and%20after%20a%20running%20turn%20in%20emulated%20VR%20-%201280x1400.jpg). Same step, head, hand and left trigger at 2641. Compare the start of “Cloakroom” along the left edge of each eye.
- [1297. The three controls](../../deliver/Horror%20VR%20Game%20-%201297%20-%20Running%20straight%2C%20turning%20in%20place%20and%20approaching%20the%20rail%20in%20reverse%20in%20emulated%20VR%20-%201280x2100.jpg). Moving without turning, turning without moving and coming back from the other side of the rail. The first two show the press at 2641. The last shows the press at 2653.
- [1298. The turn toward Security](../../deliver/Horror%20VR%20Game%20-%201298%20-%20Turning%20away%20from%20the%20empty%20rail%20and%20looking%20back%20at%20the%20Listener%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg). The Listener in the flashlight at 2666, closing in at 2741 and reaching the guard at the office door at 2760. Its outline is inside both eyes in each of these views. The catch starts on the next step.
- [1299. A quieter route](../../deliver/Horror%20VR%20Game%20-%201299%20-%20Quiet%20approach%20to%20the%20empty%20rail%20and%20the%20left-hand%20locker%20pull%20in%20emulated%20VR%20-%201280x2100.jpg). The empty rail at 3304, a short pull on the office locker at 4282 and the view from inside at 4413. These are not later frames of the fatal sprint.

MEASURED: the [picture maker](../../tools/lib/rail-stride-stills.mjs) selected eleven moving views before any diagnostic redraw. The captions are outside the original stereo pairs. Both 640 × 640 eyes are shown in full at their native size. No lifted shadows, omitted objects, crops or replacements. Each original row and full JPG was inspected before sharing. The source, visit, RGB, JPEG and placement record hashes to f54e53c3484942f9a5c2fee25f019f1c1dd26777949f0a8011c28b132cdaf092.

## Why the first word disappeared

MEASURED: the [previous sprint](lead-1114-hunt.md#moving-and-turning) gave the guard two small movements at once. The ordinary message was first placed at 2634. Six steps later the guard had travelled 0.4 m along the rail and turned 20 degrees. Neither movement alone required an earlier placement on that run. Together they left the far end of the text board 51.708 degrees from the new heading. The message was still in focus but started outside the view.

MEASURED: the [new setting](../../src/xr/numbers.js) applies only to H21 shut. It adds one check in [the existing placement path](../../src/xr/words.js). When the head moves, compare the horizontal bearing of each end of the previous board with the current heading. The limit is the existing 22-degree turn plus the angle subtended by half of the 0.9 m board at 1.2 m: 42.556 degrees. There is no new global threshold. The board is not attached to the face. It stays in place at 2637, moves at 2640 and stays there through press and release. The rule does not steer the head, stick, flashlight or the Listener.

The [scope test](../../tools/lib/rail-stride-board.mjs) exercised 2,208 focus combinations, 148 unrelated placements and 80 paired poses including small movements, headings across the angle wrap, both sides of the edge and the old limits. The setting changed 16 of the paired decisions. Removing it restored the old decisions. The open rail, other hides, carried objects, raised tablet and timed line do not select this extra rule. Scope 7d601f338fe623363cb42b273ff4dcc4440a84d94a9319a1ef0893476cbc48c0. Poses 5989ea19927c17c7cc7a73af30514defc7dd12103d970f2d8d569da5e786d061.

## What reached each eye

MEASURED on a managed T4. Counts are bright samples from the game's actual letter texture projected outside the left and right eye, not a count of different screen pixels. The [independent check](../../tools/lib/rail-stride-evidence.mjs) separately follows every nontransparent sample, including the outline. It also checks the actual colour buffers before JPEG encoding.

| Step | Action | Previous left / right | Now left / right |
| --- | --- | ---: | ---: |
| 2640 | Last running turn | 0 / 489 | 0 / 0 |
| 2641 | Press | 525 / 1,364 | 0 / 0 |
| 2642 | Release | 525 / 1,364 | 0 / 0 |

At the press the bright part of line one now spans 249.298 to 406.798 pixels in the left eye and 232.498 to 389.998 in the right eye. Across the moving visits the ordinary board fit both eyes on 67 of 89 focused packets before and 89 of 89 now. All 35 sampled prompts, 70 eyes, retained both fill and outline. The slide, pivot and reverse controls did not change. The reverse visit actually ran back from beyond the rail. It did not flip an image.

MEASURED: four stationary visits retained 78 of 78 focused packets in view, with 568 matching live or diagnostic draws against R648. For the 16 measured eye views with the tablet overlap check, neither the feed, strip, tiles nor any of the nine controls overlapped the words. The second refusal expires at 722. This does not close the separate Storage repair issue.

## The Listener and the timer

MEASURED: the [matched recordings](../../FLOWS.md#run-and-turn-at-the-empty-cloakroom-rail) use ordinary controls from the title. Four before/after pairs ran on the same T4. Seven further moving visits were compared with the preserved R649 runs. The four stationary visits were compared with R648. The checks require the same inputs, rules callbacks, head, hand, camera and outcome, not just the same final screenshot.

The timed refusal reuses the existing board after focus ends. The warning at 2663 therefore inherits an earlier placement, although its timer did not change. At 2696 its two positions still differ by 0.2 m. At 2711 they coincide. Across the moving comparisons 66 sampled poses kept their original images. At all 21 changed poses the bare scene matched with and without the Listener. Only pixels in the old or new text changed.

At 2666 the old letters changed 22 / 65 pixels directly over the Listener. The [wider check](../../tools/lib/lobby-chase-pixels.mjs) also counts lettering that changes the background when the Listener is omitted. It counted 23 / 65, with no lost body pixels. Both methods give 0 / 0 after the fix. None of the changed views had new text on the Listener or on an edge.

MEASURED: the hunt begins at step 2370. At 2741 looking back gives 11,383 / 11,296 Listener pixels in the matched look visit. Looking ahead places the Listener outside the eyes. The timed line in the middle view of picture 1298 still changes the colour of 10 / 41 body pixels at that step without erasing any. At 2756 the unchanged combined warning and switch still remove 5 / 3 pixels from the body and none from the projected head. The catch starts at 2761, 46 seconds of game time. It clears the warning before its deadline. No change to the running speed, pursuit, door or catch.

On the quieter route the extended press at 3304 yields a warning through 3453 and none at 3454. The separate resting-hand route reaches the office locker. At 4282 a 199 mm pull gives no use. At 4283 a 205 mm pull gives one. The guard is hidden at 4366 through 4518 while the Listener is on patrol. This is not an escape from the earlier hunt. The six unresolved locker eye samples from [R649](lead-1114-hunt.md#the-quiet-route) are still unresolved.

## Installation and checks

MEASURED: one startup difference in the long control. On title packet 1, before any body step, R649 drew placeholder hands and this visit drew the loaded gloves. The canvas draw counts were 62 and 60. Controller input and the rest of the game state matched. Both had the gloves at packet 2, still on step zero. Every packet from 2 through 69 matched in full, before the first stereo sample at packet 70. The check pins both complete title records and requires the following packet to match. It does not discard hand changes. Two negative tests change those draw counts separately. Keep the timing of the hand replacement open for startup work.

MEASURED: installed the tested two-parent game fc787920007ec57d7235a2b499d0cb0d387a3215, tree 6174150d801afffce90a57a61949c5e913290707. The parents are records a4f769942d47d025cbf907082ef48f6e64369a96 and VR 554 da0c4116411a966f5656259c5e4c962b721d9ec2. Only src/xr/numbers.js and src/xr/words.js changed in the game. Owner bundle deb79b46a7bfb2a03ce9fd44fd9541037cae80dd639e5bf45c9d31c01e80a7af, diff c58f11fa4f93717ebdfbfde89a32f9025739bf2003e55f15bcbc10155d698eb2. R648 game 82c96802666ec059e19caafeb5dc7e7aeef6cf25 had manifest b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9. The new package has manifest 6bfe033a6a8ec1c6bb41f56948ecfa8a9a36e934b5b186b94ed6b02fcde1f67a. Of 135 files the 133 other than the HTML entry and generated script were byte-identical. No room, lighting, simulation or creature change.

MEASURED: 18 board checks and 339 hand checks passed. Five Film frames matched in forward order, reverse order and on fresh pages. The keyboard, autopilot, capture, repair and compiled loopback client checks passed. The [software comparison](../../tools/lib/rail-stride-fit.mjs) matched the four pairs and reproduced the change in placement, seal 74a9983162fafac6c96f8c89298c70caf7b57e6d5c23aaf4cd30d4796e6c8c25. Diagnostic visits do not measure a human player's ability to read the message.

## Cloud check

MEASURED: one T4, app ap-BRe4p7qhAvZpHAvTIoUjSG, call fc-01MAK6P1GGXQ2Y7SCYAHVEMAFK. The [runner](../../tools/cloud/glance_probe.py) checked hardware WebGL, read back a test pattern and verified the first stereo visit through 2640 before the other visits. Chromium 140.0.7339.16. Renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). It committed checkpoints to horror-vr-stride-497 at /fc787920007ec57d7235a2b499d0cb0d387a3215/receipt.json. The detached launcher timed out waiting for the final log stream, not for the work. The [reader](../../tools/cloud/glance_result.py) retrieved the return by the original call ID. Checked 590 files against the receipt and confirmed stop. One submission, no new deployment.

MEASURED: 19 visits, 1,539 controller packets, 46,249 body steps, 3,097 rules callbacks, 39 feed updates and 237 sampled stereo poses. The 1,254 live and diagnostic draws include 683 recorded copies. Held-frame drift 0. Stage 5ad65bcb68bf84f49d9a864c5c47c56f3923d91c6a26a3e3bc54ff53a55456e4, input programs 5a1ddcb5ff89988cd67adadefdb16baf4854c45b8bbc89e0f35c429a9e766305, receipt b6a3642d4e94011bcee7b100842afdf403ece41690d547f5856236da8d1e4dac, visit statistics 541226b3bd30f7a6aef7bcaf63b5372e89f4d3b9eeaf00439040cf339edba748, views f5f011c7ff8dd98c52729f3cfe456447c145bc5df57055bc5aa30fd4a1b4fcf4. Saved pixels497.json cfd771774e129dcbc2c655af4bafe4c33b2e4ae006fe938ffdf15cecb19f21e0, parsed table 612d16ffccd22a29436e20912e26ff2c6f75d3d548774693e8d026fc683ffc44. All 20 deliberately altered cases failed for their intended reason, 0c05c30e366736d27b4774aeba99c99ae5649794971bf26f53ff42c6a59ecf55. No claim about a physical Quest, performance or final render speed.

## The open rail

MEASURED from the [map](../../data/map.json), [coat placement](../../src/game/things.js) and [room list](../../data/rooms.json): the current grip is [32.9, 1.05, 35.85]. The nearest point on the first hanging coat is [33.04, 1.05, 35.595], 0.290904 m away. The other coat is 0.437978 m away. The outside grip tolerance is 0.14 m. R395 owner 99caa18d3c17e3b024447bee1302f3dadd510c1f and index fold fbfe6374901ab83233411f49d99429162c66cc24 are not ancestors of this game. Do not call this a regression or merge the old room tree wholesale. Read the [held proposal](room-builder-b-162-rooms-b-48-mail.md) and use current room sources.

MEASURED: both individual R395 diffs pass a dry check against the current files. Neither was applied. The entire historical room list would also change the lighting, including a night light at [26.31, 2.6, 35.9] not in the current Lobby record. Compare only the recipe, its H21 record and the matching index entry.

MEASURED from the [slide rule](../../src/xr/way.js) and coordinates, not an arm test: a player facing east at the current grip must move the left hand north (−z) or the right hand south (+z). The proposed grip is off the centre line and calls for +z with either hand. Do not replay the old leftward slide and count it as a failed grab. At a 1.62 m eye height, the straight distance from the head to the proposed grip is 0.894 m at the entry [32.4, 35.85] and 0.752 m at [32.55, 35.6]. An emulated hand can reach a point a human cannot.

MEASURED from the recorded hand at 2641: it is 0.688 m from the current grip and 0.798 m from the proposed one. Repeating that trigger press is not an attempt to take a coat. Using the [body's four corner test](../../src/game/body.js) on the [walking grid](../../data/free.u8), all four corners are free at [32.55, 35.6]. At [32.6, 35.6] the two eastern corners are blocked. From the recorded position at 2641, eight running steps east and three north would put the guard near [32.533, 35.633] on the grid, with a clear line to the entry node. This is a candidate for a stick route, not evidence of a successful grab.

MEASURED from the map groups and the [night generator](../../src/sim/night.js), not from playing these alternatives: 621 closes H9 and 1180 closes H5 instead of H21 on 666. All three select the same other closures H3, H11, H17, H13, H19 and H1 and the same Listener, Statue, Lamplighter wake order. Different seeds can still change jobs and patrols. UNKNOWN: the actual chase, reach, hiding and visibility on these open nights.

## Next playable step

R651: run for the hanging coats at H21 with the Listener moving. Try seed 621 from the title, confirm the actual open spots and wake order in the game, and retain seed 666 as the empty-rail control. Compare the current grip with the nearer coat edge from R395 in isolation. Check both hands and both slide directions from the entry and a closer stand. Test a miss, a short slide, a full slide and a later attempt. Check the hunt, search or catch and both eyes on the cloud GPU. Keep what actually happens, even if no route escapes. No forced wake, teleport, hidden creature, tolerance or pursuit change. Keep R396, R647, R648 and R650, leave R506 open and VR 551 out.
