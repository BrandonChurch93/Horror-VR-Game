# Lead 1000 · Dec 20, 2026 · The jar leaves the glove

MEASURED: the guard threw N3 across the Loading dock in the compiled game in Quest 3 emulation. Working back one step from the first free position gives the same starting point as the jar’s base in a separate run with the grip kept shut. The old prediction starts 30 cm higher. It keeps the jar in flight for four more body steps than the game does, putting its projected landing 34.7 cm too far away.

This completes [R490](../REQUESTS.md#L994), not [QA 18](../09-QA-GAUNTLET.md#L33). The [earlier failure](lead-922-statue-light.md#the-first-vr-route-ended-with-one-failed-throw) remains a failure. No change to play, the owner's test, the limit or the room lighting. [How to repeat the check](../../FLOWS.md#where-does-the-loading-dock-jar-leave-the-glove).

## What the pictures show

| Picture | What to look for | Body steps |
| --- | --- | --- |
| [901 · Pickup and hold](../../deliver/Horror%20VR%20Game%20-%20901%20-%20The%20Loading%20dock%20jar%20on%20the%20floor%20and%20held%20in%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg) | The jar by the pallets, the turn toward the van and a separate run with the grip still shut after the swing. | 1010, 1090, 1112 (hold) |
| [902 · Throw](../../deliver/Horror%20VR%20Game%20-%20902%20-%20Letting%20go%20and%20throwing%20the%20jar%20past%20the%20pallets%20in%20emulated%20VR%20-%201280x2100.jpg) | The same swing with the grip released. Compare the first pair with the bottom pair in 901, then follow the jar past the pallets. | 1112, 1121, 1134 |
| [903 · Ground contact](../../deliver/Horror%20VR%20Game%20-%20903%20-%20The%20jar%20breaking%20beside%20the%20pallets%20with%20close-ups%20of%20both%20emulated%20eyes%20-%201280x2080.jpg) | The last airborne step and the first broken one. The two pairs of details repeat the same views at 10×. | 1149, 1150 |
| [904 · Drop](../../deliver/Horror%20VR%20Game%20-%20904%20-%20Dropping%20the%20jar%20straight%20down%20and%20breaking%20it%20in%20both%20emulated%20eyes%20-%201280x2100.jpg) | The hand opens without a swing. The jar is still above the floor at step 25 and has broken at step 29. | 1112, 1134, 1138 |

STATED, visual inspection at full size and 390 px wide. In 901 the flashlight picks out one bright jar on the floor. The prompt calls it a crate of empty bottles. On the turn, the glove and the held jar merge into a dark shape. The last instruction crosses the top of that shape. The added captions are legible on the phone copy, but the game text is very small.

In 902 the first view after release still looks much like the hold. By step 12 a gap separates the lit jar from the black glove in both eyes. At step 25 the jar is small but distinct above the far corner of the stack. In 903 that corner hides most of the jar, especially in the left eye. The narrow pale edge becomes a few light flecks lower on the floor. The two enlarged rows make that change easier to find. At phone width the break is easy to miss in the full views.

In 904 the dropped jar starts dark under the glove. Looking down reveals its rim to the left of the flashlight beam, with a separate pail on the right. The ring of flat pieces reads more clearly here than on the distant throw, even at phone width. The fragments in shadow are faint. Keep the gap between the prompt and the model, the dark hand and the hard-to-see impact open for the game. For the film, use a clear sight line to the floor rather than depending on a caption or an enlarged crop to explain the noise.

## The same throw from two heights

MEASURED: Night 1, seed 1, right trigger at the title, no game bot, reset, imported pose or trip straight to the object. The 52.5 m stick route goes from the Security office through the Sculpture court, Armour hall and Service corridor. The guard stops at x 10.6 m, z 8.5 m. Two squeezes at horizontal distances of 0.699653 m, then 0.149695 m from the jar produced a refusal and a pickup. The input replay puts the pickup on body step 1071. The first sampled drawing with the object in the glove is at 1080.

The swing is the one in [the existing test](../../tools/xrtest.mjs#L1004), not a shorter throw. The final movement and the opening reach the game together. The page reads a 5.502726 m/s swing over 0.10 s. Its world velocity is (-5.200000, 1.799999, 0.000000) m/s, below the 14 m/s cap. The two paths use the same velocity. Neither reaches a solid sight-grid cell before contact.

| Reference at release | Height (m) | Steps to floor | Predicted x (m) | Horizontal miss (m) |
| --- | ---: | ---: | ---: | ---: |
| Controller | 1.414142 | 45 | 5.830359 | 0.346667 |
| Bottom of the jar | 1.114142 | 41 | 6.177025 | < 0.000001 |

The [controller record](../../src/xr/input.js#L427) contains both points. The [held position](../../src/xr/hands.js#L222) subtracts the prop's height. The [body](../../src/game/body.js#L226) checks the supplied anchor and uses it if valid. In the matched closed grip, the controller is at (9.730358, 1.414142, 8.346020) m and the jar's base is at (9.730358, 1.114142, 8.346020) m. Its centre is 1.264142 m above the floor. A comparison with the previous frame of the swinging hand would also include the hand's movement.

The rule observer saw the first free position at step 1110: (9.643692, 1.141417, 8.346020) m. The first new drawing was at 1112. Reversing the first velocity and gravity update from step 1110 put the base 2.220446049250313e-16 m from the closed-grip base. The independent prediction sums velocity after gravity on every step. A separate closed-form path computes the same floor step and checks the grid. Worst positional difference across 50 rule and drawing samples: 1.0805156823142814e-14 m.

After 40 steps the bottom was 0.079642 m up. On step 41 (body step 1150) the jar was broken at (6.177025, 0.000000, 8.346020) m, 3.553333 m away horizontally. The owner check uses [the controller](../../tools/xrtest.mjs#L1010); the [limit](../../tools/xrtest.mjs#L1033) is strictly less than 0.15 m. Four steps at 5.2 horizontal metres per second and 60 body steps per second account for the observed miss. Changing the speed or allowing a wider miss would hide the discrepancy.

## What counts as a landing

| Input | Game frames sampled | Controller batches incl. title | Rule reads | Pairs | Release | Contact | Event after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| swing | 171 | 174 | 79 | 10 | 1110 | 1150 | 1155 |
| hold | 171 | 174 | 79 | 6 | Held | None | None |
| drop | 171 | 174 | 79 | 6 | 1110 | 1138 | 1140 |
| late | 162 | 165 | 79 | 3 | 1110 | 1138 | 1140 |

MEASURED: all four approaches match for 123 game samples and 74 rules observations. The swing and the held control match through 126 game samples before the release. They then have the same head, right hand, light and left-hand motion, but a different grip. Holding the grip shut produces no throw, break or landing event. A stationary opening and a moved hand first read after a 0.20 s gap both produce zero release speed. In each drop the jar was still in the air 25 steps later, already directly above its final position. Actual contact took 29 steps.

The table counts completed body steps. The next rules callback starts after the indicated event step. On the swing the callback after step 1155 at 19.25 s received one throw input and reported one noise with radius 25 m, one thrown event and one landing cue. Both drops produced their own cue after step 1140 at 19.00 s. The check sent each recorded request through the game’s sound dispatcher to a recorder. It selected `land.N3` at the rounded contact coordinates. This is not a listening test. The Listener was not awake. No audible mix, pursuit or physical-controller claim.

The previous part-one report on game 8ecbec4 recorded 72 passes and one failure. It also stored N7 as landed while it was 0.144342 m above the floor, even though the horizontal check passed. [The old stopping rule](../../tools/xrtest.mjs#L980) compares x and z only. The old N12 sample is on the ground. The new drop controls here both use N3, not N7 or N12. Repeating them on the original objects is still necessary.

## What changed in each eye

| Check | Body steps | Changed L / R | Left bounds | Right bounds |
| --- | --- | --- | --- | --- |
| swing | 1149 → 1150 | 42 / 68 | 167, 153, 173, 168 | 164, 153, 171, 168 |
| hold | 1149 → 1150 | 0 / 0 | None | None |
| drop | 1137 → 1138 | 726 / 709 | 154, 169, 195, 209 | 149, 169, 189, 209 |

MEASURED: 25 uncompressed RGB stereo pairs checked against the page's per-eye readbacks, stored losslessly. The bounds in the table are the first and last changed x and y in each 320 × 320 eye, inclusive. These are differences between frames, not object masks. The camera and controllers were steady across each contact. For each comparison, the first floor view (or corresponding held view) and the later view at step 45 matched byte for byte. The still and late drops also matched each other at steps 12, 29 and 45. Small changes in both eyes do not prove that a player can identify the object or the break.

The four JPGs use the original exposure. Each complete view is enlarged twice by repeating pixels. The two detail rows in 903 repeat the same two regions at ten times the original size. The captions are outside the eye views. The complete pictures and phone reductions were checked before sharing. The detached attachments were compared by decoded pixels after sharing.

## Reproduction record

MEASURED: Chromium 159.0.8154.6, IWER 2.9.2, emulated Meta Quest 3, SwiftShader. This comparison retains the software renderer. There was no GPU timing test. The current game and the compiled page are pinned separately from the lead's QA files. The clean swing served 121 responses for 120 distinct paths. All four visits checked the served bytes. No failed or blocked request and no page error in those four visits.

MEASURED: the first swing finished recording but its exit check stopped on a working-tree change to `tools/lib/plant-xr-replay.mjs`. Kept that failed run in `out/work/dock382/swing`. Restored the shared reader to the committed bytes and checked both copies against SHA-256 `fe251ce2c2d0999a649d04591f7727f5c48f142f04fbee0e1490b8541a76d86c`. The four comparisons use only `out/work/dock382-match`, beginning with a new swing on the clean build. Both swing recordings had the same controller samples, rules events, game observations and ten stereo images. The response lists matched by requested file, not necessarily in arrival order.

The controller-only replay uses the existing game inputs, collision grid, jar models, body and simulation. No playback position, landing or event is supplied to them. The four summary rows matched in an isolated copy without a built page or browser evidence. The input check and the visibility evidence remain separate. The negative suite rejected 52 altered cases, one change at a time. It includes a different grab, altered release, a duplicate cue, a missing break, an early floor call and swapped eyes. No mutation was kept.

| Item | Identifier |
| --- | --- |
| Records 322 | `ffa8d850ad3ccb6e7273734164e9be1eb6e53c82` |
| Records 321 | `64bb8f6b5263bd310ad76c28998facef2334add9` |
| Records 320 | `1cc523589f0f26e70792bb57e8060d2d8ef82e20` |
| Records 319 | `ec8dff16e4fc0094209364ed5521aa593a094967` |
| Records 318 | `3e3c66dc7aecf0d55440ddd268e8bb8ddac037de` |
| Records 317 | `fbc3a287d4423286fb434e0cd9110bfb3509a847` |
| Records 316 | `fc348bdf2d72436e817d762e74e4fb6350e0ff75` |
| Build merge | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Game tree | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| Game file manifest | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Served game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Installed game checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |
| Original part 1 | `1bdbc595a51caa16da1d9c3e7d1b5d59f70b03310894dd804503c87b50b57992` |
| Original throw test block | `6b7d614911923fa12add1711b0dacd3983f985774615c44e4553d3824f340ab1` |
| Stopped exit check, first visit | `7b8895c70d152ba2480cdf79b70f989d14c1a01a9d8cfd72f9caa95e38857750` |
| Repeat without request list | `f21fd576f336a8601ba4b4e0c0ab788fd8405996f5f7c79fba4821a3dac59531` |
| swing visit | `a4125f0dfb775f75c7b72788e89a7ef724f87c355eeeb4a32ab176fa639ccd90` |
| swing observations | `41c591a28ccd64eb1478db75f6e16fb114ac5cb8e1e5539ea1e43233a59a1cb4` |
| swing two-eye readings | `c770376c1621013ef5fc826e6e6a721d9a411cf7b603a5ee669a179ba102ef64` |
| swing controller readings | `7a71a72b598bd815d85002f289e0ee93a4b42841be063618add92cce5f1e55ec` |
| swing rule samples | `a04bde1b88ef62e274a8ef13c0ee0e951c6319e7b6f829c4381ceb8521b457ab` |
| hold visit | `7e619e61febceda1ede6c2d4e525ca440e718da7aab94ad77744e61c468c881c` |
| hold observations | `dd0cb9532a04a771969dfe04caec83f0ff15ec78a0224a2260a5176921d9184e` |
| hold two-eye readings | `a5fbcd1d4f4261568aee6c0b466dc8ed4ad87f27aad34ab64e79c506c9336b94` |
| hold controller readings | `58a4c9489a5ab699e238ca60d0fada17c50d096812d9661661e6eb1cabf19888` |
| hold rule samples | `3693ff6a0fdcc9b1d67460534f6efd6c7c4eaebfb15d348c0dcadc67a56b2725` |
| drop visit | `0efa2fcc7b96742f907b60cc4128942d5a71f66c31489b1319fcdb4e4ee43fe9` |
| drop observations | `74891ed58a022f804673c58cf9bf1ba0e648fe27c265e3a2ae3f86dff5ecd0dc` |
| drop two-eye readings | `54b6acf0169036d02c6f9dececfc04ba576dd076cf09379cfb0f253716a4b901` |
| drop controller readings | `037079e98e471435547f883e36b2f078556bbba3c6b4b5e06b0488253f6a200b` |
| drop rule samples | `44d19f4bce4d8ce35f889cafbad8506b87477ed7c66a16201b1482d8d7aade3a` |
| late visit | `630b3a9d18f5d66ae1bb05778c95ceccfb1a4f42915bc0bb3892fb4578915604` |
| late observations | `e86da6e61222c6d2e823e966f6eebe26cc95df72a9d72cdd6e35b08a413784ef` |
| late two-eye readings | `74cc13f6619638ae16dc220772ca960c150391940eb982fb34b3c033b39d04ca` |
| late controller readings | `cfe1c01409e987438c63d341737ed72c8c3823d5a32a264073ce01b0ba0dc153` |
| late rule samples | `44d19f4bce4d8ce35f889cafbad8506b87477ed7c66a16201b1482d8d7aade3a` |
| route | `8f43cf6a39a52a6ae9c31a30f3358267874ec0ba760633dc0e1a6d13087aebaf` |
| live | `8f83cfca717b08b5eaf4ac5598577e5156318b60de8174411f32c100000c3b88` |
| flight | `61e574cf84314f10b48595686d9d04193338a4258705fbe800883f6e52d30d05` |
| pixels | `11a245d41564cd495b27b8470e4bf1bbc171c6c009a9cc64e90cb923feac024b` |
| check | `b03308cfc1b1fb3636776095b96c3dfae23af722676bcd43a203ece2da4f540a` |
| replay | `1288450689b57a20c124bdc51bc3e6623228f8c0f2246b90e5506b9689a0ab57` |
| test | `5bc19d3b518bf10e9446704f508c385febbdf17212a6204fa76d8ee9013d438c` |
| stills | `40e4dde7ab0395999355aab4deaadf403a0318b60589daa3aee81924177363da` |
| Portable inputs | `633b8a2d492350763a3664105e9329cab13d73d0f1fc846ffb1e51b4eb289f11` |
| Grip calibration file | `ba0fdd3029c04fee9867d918bdcb4cf646ab059944d78c16dbe738192ab79dfc` |
| Shared tape codec | `a3dd319dbde9f4cad6be888576f5663f900a4b4accacf7bcef492f8ba70aaf8e` |
| Comparison log | `a92eb18671348faa0a5e3a15c5ecb8f071df581d5ff08c323c283be3c7ab6fb4` |
| Isolated log | `25fa50ad0f94733db33f7ead1ef72f3404a76a71b24d3df1dd2a72de543fdf6f` |
| Four matching rows | `4ac1b7e45186feba9d83eee48ef926f1f789dffee4b51c627ecc4e1b50fdd3f1` |
| Visit report | `7916062b6a748f5f76c6ea2e296f67009436abf869fce50e22969a6f224f5d2d` |
| Negative cases | `aa1d2db82224f0b694ae5c7ca299c4ccfa5b2580577bfe5340daf45ea5b9a424` |
| Negative test log | `7b8d24f47736dde44b9522d73b1340b3f8caf4fc917639c2c077681147732835` |
| Picture record | `b8f79229efc582f3f3bfaa6e5550bac7c89b97b5780e7e5a3c05c0f9ed49f1e6` |
| Post-share check | `aca41d6f61f9f6523fdc0f83f1bdf79a038ad8c1446060d7ab98533cdcdff7ce` |
| Final local checks | `d19f4a6d90be983016bd74e94ba0b59a5a8ad81bba9a10fe7c228f96462b0c22` |

## Next check

[R491](../REQUESTS.md#L995): try the revised measurement beside the original, not in place of it. Use the original N3 swing, N7 still hand and N12 late release. Check the point at the bottom of the object against an independently held pose, not a second copy of the same prediction. Follow each release through actual contact and at least one later stationary observation. Separate a wall stop from the floor. The old N7 sample must fail this new contact check.

Keep the original speed, angle, reach, item, timing and hand checks and the strict distances (throw under 0.15 m, drops under 0.05 m). Include a wrong height, a missing or stale anchor, a short throw, an airborne pause and a dropped event as negative cases. Preserve the owner file and game until the measurements are proved on all three cases. A later owner change still needs a clean full VR test. No quality restart, deployment or freeze.
