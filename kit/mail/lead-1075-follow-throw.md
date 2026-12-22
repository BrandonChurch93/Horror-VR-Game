# Clearing the right glove on a throw across the office

Lead 1075, job 457, Dec 22, 3:59:50 PM MT. R599. MEASURED in local play with an emulated Quest 3. The stack of mugs no longer cuts through the right glove in the recorded throw. Turning the other way still works. The hand moves differently during the swing, not when the player opens the grip. No change to the object, the controller input, the light, the crash or the Listener. No deployment or physical headset result.

## What the player sees

| Attached view | What to compare |
| --- | --- |
| [1150: Same release](../../deliver/Horror%20VR%20Game%20-%201150%20-%20Right%20glove%20at%20release%20before%20and%20after%20the%20swing%20fix%20in%20emulated%20VR%20-%201280x1400.jpg) | Look at the rim and the glove in each eye. Both rows are step 555, before and after the change. |
| [1151: Mugs in flight](../../deliver/Horror%20VR%20Game%20-%201151%20-%20Right%20glove%20at%20the%20rim%20and%20the%20mugs%20clearing%20the%20hand%20in%20emulated%20VR%20-%201280x2100.jpg) | The last held position and the two steps after release. This is the same throw as 1150. |
| [1152: Opposite turn](../../deliver/Horror%20VR%20Game%20-%201152%20-%20The%20opposite%20turn%20at%20the%20last%20grip%20and%20release%20with%20a%20brighter%20comparison%20in%20emulated%20VR%20-%201280x2100.jpg) | A separately recorded approach, last held position and release. Only the last row repeats the image with the RGB values multiplied by four for inspection. |
| [1153: Two hunts](../../deliver/Horror%20VR%20Game%20-%201153%20-%20Listener%20stand-in%20at%20the%20locker%20after%20the%20low%20and%20high%20throws%20in%20emulated%20VR%20-%201280x2100.jpg) | Low throw and catch in the locker. High throw, search, then back on patrol. The second and third rows are from the same run. |

MEASURED: all eleven rows checked in both eyes at full size. [The picture reader](../../tools/lib/swing-stills.mjs) uses the original game frames with labels outside the image. At the release in 1150 the changed pixel counts, left and right, are 76594 and 79072 in the original images, not the JPEGs. A pixel difference is not a test of hand contact. The earlier silent [Preview 06](lead-991-night.md#preview-06) covers a separate desktop night. It contains flashing lights at 13–14.5 s and does not show this change.

MEASURED by inspection: in the upper row of 1150 the cuff lies across the front of the stack. In the lower row the lit bands and near handle are visible to its left. In 1151 the handle moves past the fingers and the gap widens in both eyes. The glove itself is nearly black. The reverse release in 1152 is hard to read at game brightness. The lifted copy makes the fingers and rim easier to separate. The locker words are tight against the top edge in these downward views. Darkness stays at level 3.

In 1153 the Listener is a stand-in with a bright round head and two plain ears. After the high throw, look at the right end of the pale strip across the desk. The ears are visible against that strip in both eyes, then gone. The bottom row alone cannot distinguish a return to patrol from a creature out of view. The patrol result comes from the recorded game state.

## Tracking loss while carrying the mugs

MEASURED: the first offline check skipped frames with no visible hand. It correctly tested contact but predicted different finger positions on 71 left and 63 right poses. The game resets the grip adjustment when the tracking ray or whole controller disappears. Replaying those four missing frames per hand, on steps 480, 623, 850 and 983, reproduced every recorded vertex at the capture precision on all 91 visible poses per hand. The test used the original inputs, not the new glove coordinates, to drive the hand. The two recordings are unchanged. Missing hands do not count towards the contact total.

## The wrist during the swing

MEASURED: the old right glove crossed the cup wall on steps 555 and 556 and the handle on step 557. The counts were 26, 258 and 32 distinct glove triangles respectively. The wide recording and the new look down show the same throw, not two separate failures. In the opposite turn the old glove already cleared the flight. Merely rotating the original grip to the other side [failed a reverse test](lead-1074-broken-mugs.md#why-a-fixed-angle-was-rejected).

Trial A cleared the saved contact samples but shifted the glove 108.012 mm and rotated it 60° in each of two steps relative to the controller. The tracked grip travelled only about 80.38 mm per step with a steady angle. I rejected A without installing it. The two controls come from separate starts and actual turn inputs in the emulator. The reverse turn finishes one step sooner. It must match its own flight, rather than a retimed copy of the first throw.

Trial B let the point of contact move along the rim without twisting the wrist. The rehearsed throws cleared, but the glove slid up to 121.63548 mm relative to a stationary grip during a 4 m/s sprint. At 60 body steps per second the player moves about 66.7 mm each step. That alone exceeded the 65 mm swing threshold. A sprint must not count as a throw. The lead stopped the B recording. The suite exited 143, the worker left no completed visit and its exact duration is UNKNOWN. B was never merged.

Trial C keeps the rim slide, capped at 45° per body step, and subtracts the player's translation before measuring the hand movement. It does not turn the wrist, move the tracked controller or steer the stack. The stationary-grip test went back to 0 mm of drift at 1, 2 and 4 m/s in four directions, matching the previous game. The slide remains in place as the hand opens. The change is confined to [glove placement](../../src/xr/hands.js) and [its settings](../../src/xr/numbers.js).

MEASURED separately: [the carry test](../../tools/lib/swing-carry.mjs) loads the original models and uses the game's glove code. Across both hands, both fixed headings, all three speeds and four axes it compared each pose with and without player translation. All 48 fixed grips and 48 swinging grips matched. The same test rejected B. This checks relative movement, not clearance for arbitrary throws. The right hand on a different high arc and the left hand on the reverse path are not cleared by this test.

In the following throw the last point of contact went from 66.884 to -46.672 mm along the horizontal departure direction from the stack center. Positive is ahead. This is a rim contact, not the center of the palm. The table gives travel of the tracked grip in the world and movement of the glove root relative to that grip on each of the last four steps. The last row for each recording is the first step with an open grip.

| Recorded swing | Step | Grip travel (mm) | Glove adjustment (mm) | Glove turn (degrees) |
| --- | ---: | ---: | ---: | ---: |
| detail-right | 552 | 80.38032 | 50.81299 | 0 |
| detail-right | 553 | 80.38039 | 50.81299 | 0 |
| detail-right | 554 | 80.38032 | 49.0963 | 0 |
| detail-right | 555 | 80.38038 | 0 | 0 |
| reverse-right | 551 | 80.38032 | 0 | 0 |
| reverse-right | 552 | 80.38039 | 0 | 0 |
| reverse-right | 553 | 80.38032 | 0 | 0 |
| reverse-right | 554 | 80.38039 | 0 | 0 |

The largest adjustment on the first swing was 50.81299 mm and the largest turn was 0°. The respective maxima on the other swing were 0 mm and 0°. Across the eight recorded releases, the greatest changes at release relative to the grip were 0 mm at the root, 0° of turn and 0.001423 mm at the skin. The check requires each to stay below 0.005 in its respective units. The [two-direction reader](../../tools/lib/swing-contact.mjs) also rejects a wind-up step whose adjustment is as large as the tracked movement or whose turn reaches 60°. This rejects the first trial. It is not a comfort test.

The [eight-route check](../../tools/lib/shard-grip.mjs) and two-direction reader together found 304 visible holds, each 0.049988–0.050036 mm from the surface, within the 0.1 mm contact test. Missing glove readings are not counted as holds. There were no intersections in 96 released poses, twelve per release recording. These are sampled poses, not continuous sweeps. UNKNOWN: other directions and speeds, physical tracking and how the correction feels in a headset.

## The throw and the hunt

Both right-hand turns moved the grip by about 50 mm across, 45 mm up and 44 mm toward the far wall per step. The stack left at 4.822821 m/s and broke at the same point in metres, (23.920, 0, 36.604). The [route reader](../../tools/lib/swing-check.mjs) compared the input, held and loose instances, flashlight, controller, game rules, final state and both eyes against the matching old visit. An impact in the picture can precede its sound event in the rules. Dashes indicate a carry without release.

| Visit | Samples | Updates | Held | Release | Impact | Noise | Eye pairs | Changed glove poses | Changed pairs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| flight | 89 | 42 | 15 | 555 | 604 | 615 | 5 | 15 | 0 |
| toss | 256 | 49 | 12 | 491 | 540 | 540 | 7 | 0 | 0 |
| left | 101 | 93 | 91 | — | — | — | 7 | 53 | 1 |
| right | 101 | 93 | 91 | — | — | — | 6 | 46 | 1 |
| low | 197 | 283 | 12 | 4091 | 4140 | 4140 | 5 | 0 | 0 |
| high | 207 | 329 | 12 | 4091 | 4172 | 4185 | 6 | 0 | 0 |
| tilt-left | 69 | 37 | 21 | 501 | 530 | 540 | 4 | 25 | 4 |
| tilt-right | 69 | 37 | 21 | 501 | 530 | 540 | 4 | 25 | 4 |
| detail | 89 | 42 | 15 | 555 | 604 | 615 | 8 | 15 | 7 |
| reverse | 88 | 42 | 14 | 554 | 603 | 615 | 2 | 0 | 0 |

MEASURED: ten pairs of visits, 1,266 observations, 1,047 rule updates, 54 stereo pairs. Of these pairs 37 matched pixel for pixel and 17 changed. Each released stack produced a single shatter and one loud thrown-object noise. Both hands kept their stack through three trips to the locker, including the checks with tracking interrupted. The controls and new visits matched on the paths, grips, light, noise and hunt results.

On the low throw, the Listener heard the crash at 69 s, switched to the locker at 69.75 s and caught the guard at 70.5 s. On the high throw the crash and the locker sound reached the rules together at 69.75 s. The Listener went to the crash, searched at 71.25 s and returned to patrol at 81.25 s. The guard was still hidden at 82 s. That is the end of the check, not dawn or a guaranteed escape.

## Reproduction record

Follow [the swing checks](../../FLOWS.md#replay-the-swing-checks). The old recordings are pinned to the previous game. Its browser results were checked before evaluating either new grip. The installed files matched the isolated checkout. Both readbacks gave the same reports. The new visits had 1,230 successful responses and no failed or blocked requests. The asset gate, ownership check, 18 board checks, desktop smoke test and stock client start in the Security office passed. Five Film frames matched in both orders, on a fresh page and against eighteen earlier checks. No new full render, audio, balance work or quality score. Chromium 159.0.8154.6 on ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), same comparison renderer as before. This is not a measurement of a cloud GPU or physical Quest.

| Local recording under out/work | Control SHA-256 | New SHA-256 |
| --- | --- | --- |
| flight457C/flight-right | 6c174837f0fabf9f82b6a4828d8e701a91ffee391c209d21c607bd6de7d8e456 | aa68bc8e0a6b26d87b10081cba2cf6fd6b05f55e32378740d02d7033e5cc954e |
| toss457/toss-left | 819afbe72a1a39047581ace112b92d59c300f0720c4f23fb35fa4887b5d91820 | fa26c33466c1ca87b052f31025b88c330d6a965a438bab72555031ed21363691 |
| carry457/carry-left | 5dabe16ecd0db16394dfdbe6b676cec02c52e49445ca0e5b1214fc0d65e9b84b | 3d4908263e5f74361e6bc5ef06bfbf462a38e1519381c7d1b0bdaed1b86c5d59 |
| carry457/carry-right | 0abebfdfcb679cdccc81caf168057b92a67cbce847481a61c6cee39f424df0f1 | 57fb4d7c79cbb7dc3316cc4d6a9c233e27a27f111fad91e56fd288604581f320 |
| arc457Low/low | b55119263b4fd7da7d0ab1c8c2dbed947ed55e2b9c99d147d1855772863e4da7 | 4ecba642d4e78607c3af176713c347207bacd15e04fd919491040d27a1e7c701 |
| arc457High/high | ce7d9c8658b9bc47356d8de2e58971924ca6ca4ce159c98e0d0af3c5b231b242 | 7a328735527d37bbb96553436e835b583031c1a544d449c08ca57fc2c4caad0c |
| tilt457/tilt-left | da1e42e14ed43016e2327387e8fceed14ec2b8718685684c622469edec14e49c | 11f58cf698968556e71747fc1494ce44034173c078b592d4fdac718ab2043e02 |
| tilt457/tilt-right | a0885d767768a93495f3f0d2b126b4146bd0160a235cfe10e91234e2268c812f | f6ada686cb33674daaeb528957d4f60802db1fbbc7e3152fc03b4b56e2ee187b |
| detail457/detail-right | 6e58f3840aff06a47e4b8bb433bc83fb2358e771d40de2bdf3b25e9947081259 | cf30bfd8c8726e0b11266157d1b35bf18b8136e92bdba28ea56c27b6a1b242ad |
| reverse457/reverse-right | 04a504286862108351e9bf686d555ca52a16207d78a6876ecedcc3b3c48a267c | 99fd7fe2972d758a64d15647ff082b10cb715374c549895356353b38c42e811a |

The following keys identify the local checks. Long values are SHA-256 unless marked Git.

```text
Previous game Git b5a5e928f063b2daa6e6589fae36414254b95c16
Previous game tree Git cfe559186edae013f736064551095ed2a9834d31
Previous records Git 1844cfa6f402e4335437d5ba2e28de6efe70e9e0
Game Git 5f2dfc410eb895698785cab0af681222b18d7a36
Game tree Git 785846fe7d07575a5c4e857e0f3fdd9358be4b86
Trial C fea158004f8f3f65687edc11702264e6fcf1b2e27eece84bfe1b06d21864cab7
Rejected B patch 9adb0dc5f7a7c0d3697934ed456c107dca21fafad16ebcf30c7f536f45b1885a
Carry check 3be14dec63c7069b4436d69572f8812c4ada341dcd5a701aff1a8d2099fc8c4e
Tracking gaps f6e45b0685468291d0889f0508482d03b4b363f28816a2219ff2543d80b0baeb
Dry wrist checks 109ab2817a65730fa44b5415f8c1ebac1b45f907a2ad341347ccdd1c2279f4d2
Package keys 37cc40dd7f8efe6d1ddda89547178362fe934cebfd7897335ede9a39c26c7c54
Package manifest 040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20
Client script 3ef6356368303ae665929f2f1759115820a5fa432a4ecc5f2435da46d6c10212
Office start 1520246fe3ca6323fcb6d95604481e7c07f69fe22c973129be5377cbc040f49d
Control visits 2d294feca4b78866edd1e014c4360b5029b8754d4945a2c918cd41e43277a91d
Compared visits 60779316b15e9754c712228888fa756f3799d06f0ea4983b43512e3fbf2f415d
Original eight grip checks on the new game 23526f91ad37483efa66adac09d6b6e49eb148900197d2f9ac91ffc4727235ac
Additional grip checks on the new game 6b2aab3ad09f92095801bdb87ff05839bc4d2c31c834ca162995ed7bb38b2abc
Picture record b1ac10b59285b408822dc1018f4de8f9cb7dec8523304410f7a8e2a95066a0cf
Statue route search fea8176f98bdd51ae5d092bd3edd74c3a040bee590335519c1ec7cc170c654ac
Crate controller replay c20b1d83618c9bdd0311fc5805d950cf3c33511619f06787928669bb68d39459
Acceptance df56f69a4b00be95a27e4743b1ad5d8e7681aed130bd50d018699ca67a441750
```

Film samples: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520.

## Next playable step

R600. Record the tested H14 controller tape in the compiled game. Start in the office on seed 29, turn the flashlight off, walk to the crate, pull with the left grip and watch the moving Statue in both eyes near 180 s. Compare its approach, passage and departure. Then check the scaffold H13 on seeds 24 and 21. Do not insert a creature, reposition the player, light through wood or cloth, or change darkness level 3.

MEASURED: [three walking tapes](../../tools/lib/court-pass-scout.mjs) replayed through the real body and session rules without a renderer. The guard started in the office. The crate route used the interaction on step 218 and finished hiding on 301. The moving Statue was 2.669 m from the spot at 180 s, with a clear line from the entrance on the walking grid. At the scaffold, interaction and hiding were on 742 and 826. Seed 24 gave a pass to inspect at 57–58 s, not the closest point at 63.5 s where the grid line failed. Seed 21 gave 4.950 m at 125 s. These distances are from the hiding spot, not from an eye. They do not prove visibility through the slats or cloth.

MEASURED separately: [the fixed controller route](../../tools/lib/court-crate.mjs) starts at the title, toggles the light off, walks west for 204 steps and uses a smooth stick turn. The left glove takes the edge on step 285. A 199 mm pull on step 295 gives no use. A 201 mm command on 296 reaches the 200 mm limit and gives one use. Entry begins on 301 and the guard is hidden on 376. The supplied controller transforms went through the game's XR input, gesture, body and night code without a renderer. The moving Statue matched all four marked positions on the separate walking route from 174 to 186.25 s. The guard remained hidden with the light and tablet off through 186.5 s. No eye images from this route yet.
