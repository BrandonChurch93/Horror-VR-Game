# Can the guard reach the middle stall before the Statue?

Dec 20, 2026 · Lead 995 · Rough Phase 5 · [R485](../REQUESTS.md#L983)

MEASURED in the Quest 3 emulator: **yes, with an earlier departure**. In the original visit the Statue caught the guard with the stall in front of them. On the new escape route the guard was already inside at the same point on the clock. A third visit shortened the reach at the sink. These are three nights started at the title, not one winning run.

## What the pictures show

| Picture | What to look for | Time in this visit |
| --- | --- | --- |
| [881 · The nearer tap](../../deliver/Horror%20VR%20Game%20-%20881%20-%20Crouching%20closer%20to%20the%20tap%20and%20turning%20it%20off%20in%20emulated%20VR%20-%201280x2100.jpg) | The repair prompt, the left glove turning the tap, then the green repair light | 374 s, 375 s, 376.5 s |
| [882 · The turn](../../deliver/Horror%20VR%20Game%20-%20882%20-%20The%20Statue%20coming%20into%20view%20and%20falling%20behind%20on%20the%20turn%20in%20emulated%20VR%20-%201280x2100.jpg) | The sink, the Statue in the doorway, then the stall with the Statue behind the guard | 380 s, 381 s, 382 s |
| [883 · The lunge](../../deliver/Horror%20VR%20Game%20-%20883%20-%20Statue%20catch%20in%20the%20dark%20and%20in%20the%20beam%20before%20the%20night%20report%20in%20emulated%20VR%20-%201280x2100.jpg) | One dark flicker, the last lit view before the cut, then the night report | catch +23, catch +84, title |
| [884 · The escape](../../deliver/Horror%20VR%20Game%20-%20884%20-%20Taking%20the%20stall%20door%20with%20the%20flashlight%20off%20and%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg) | The same doorway on the earlier route, the pull just short of entry, then the view from inside | 378.25 s, 380.25 s, 394.25 s |

MEASURED: time in seconds is the last reading of the night rules. “Catch +” counts animation steps after the catch. The left eye is on the left. Each eye is 320 × 320, enlarged 2× without cropping or changing the exposure. All four sheets use the unaltered game views. The labels are outside the images.

MEASURED by inspecting all four JPGs at full size and 390 px wide: in 881 the red flash washes across the basin and the glove covers the handle. The green light is easier to see than the tap. In 882 the doorway outlines the tall stand-in in both eyes, but the beam sits low on its body. In 883 the first row is almost black. A cropped, bright oval fills each eye just before the cut. There is no readable face. The title returns, but the small report is hard to read even at full size. In 884 the distant figure is a faint narrow shape in the doorway. The yellow grip stands out against the grey panel. From inside, the lamp and sink are visible between the dark edges of the opening. The sheet labels remain legible at phone width, not all of the in-game words. This is not a visibility pass.

MEASURED: compare the middle row of 882 with the top row of 884. The headset and both controllers matched exactly, with a drawn yaw of -88.5°. On the escape route the guard reached this view 169 movement steps sooner (2.816667 s). The rules update every 15 steps, so the reported times differ by 2.75 s. Distances are across the floor to the drawn figure, not to the nearest hand or to its next destination. Pixel counts are left / right.

| Visit | Step | Rules (s) | Statue | Plan distance (m) | Changed pixels | Within head rays |
| --- | --- | --- | --- | --- | --- | --- |
| Earlier escape | 22701 | 378.25 | patrol | 12.370287 | 222 / 230 | 13 / 14 |
| Original loss | 22870 | 381 | chase | 3.294317 | 3597 / 3612 | 245 / 244 |

## How the guard got inside

MEASURED: [the original night](lead-994-tap.md) and the escape used the same head and controller inputs through the left grip release at step 22562. The breaker was fixed at 46 s and the tap at 376 s. Here is where the two visits diverged.

- **Original.** The player kept the flashlight on, checked the cleared tablet and sneaked back from the basin. The Statue began hunting at 378 s. The guard turned toward the stand-in, then away from it to face the door. The Statue caught the guard at 382.25 s, step 22936. Only four steps of the last 27-step movement command ran. The player did not grip the stall.
- **Escape.** One new right trigger pull on step 22563 switched the beam off. The guard skipped the tablet, walked back 1.2 m and sideways 1.4 m, turned smoothly through 180° on the right stick and sneaked 0.45 m to the door. The left grip took the moving edge. There was no hunt, discovery or catch through 394.25 s.
- This changed the light, the delay and the pace together. It does **not** establish that switching off the flashlight alone prevents the hunt. The Statue was on patrol, not chasing the player through the door.

The middle-stall prompt had already appeared on the way **to** the tap in both recordings, step 22138 at 368.75 s. It went away. These are the first sampled offers **after** the repair, not the first possible instant between draws. The replay checks the position and focus independently.

| What the guard was doing | Body step | Last rules time (s) |
| --- | ---: | ---: |
| Original: no prompt at 22876, then a stall offer | 22881 | 381.25 |
| Escape: no prompt at 22701, then a stall offer | 22716 | 378.5 |
| At the door, looking down | 22794 | 379.75 |
| Hand on the edge | 22798 | 379.75 |
| Still short at 199 mm | 22818 | 380.25 |
| First request | 22819 | 380.25 |
| Game accepts the request and begins entry | 22831 | 380.5 |
| Hidden in H23 | 22906 | 381.75 |
| View clear from inside at the original loss step | 22936 | 382.25 |
| Last check, still inside | 23656 | 394.25 |

MEASURED: the left grip pulled 202 mm along the door’s starting normal. The game clamped the edge at 200 mm and sent one request, with 11 intervening steps before the next rules reply. The handle also moved 61 mm sideways. Its arc was 212 mm. The straight distance between grip endpoints was 211 mm, not the 227 mm sum of the sampled grip movements. The guard released before the reply. The game performed its normal entry and fade. No test placed the guard or changed a hiding spot.

The [night rules](../../src/sim/night.js) marked the completed hide as `forced`. That is a proximity statistic: an awake creature was within the path-distance limit. It is not a direction to the player or a forced game event. The guard stayed hidden for 12.5 s of rules time by the end of the recording, with a third fault still to come.

## What reached each eye

MEASURED: on the original route, the Statue entered the right edges of both eyes as the guard turned away from the sink. After the repair the first saved view with changed pixels in both eyes was step 22840 (380.5 s). The first with changes inside the projected head in both eyes was 22855 (380.75 s). By step 22896 the head was at the left edge. The last trace of the figure in both eyes was at 22901. At 22906 there was none. These times bound the sampled views, not every intermediate step.

At the catch, the first trace in the saved views was at +6, along the left edge of the left eye only. Both eyes registered the figure at +9 and changes in the head area at +10. At +23 only 2 pixels in the left head area and 4 in the right changed by more than three levels in mean RGB. One step later the beam was back and the counts were 3,322 and 3,330. The last pre-cut sample at +84 still had changes in the head area in both eyes. It was not a readable face.

On the way to the tap, even the step **before** the first clear line to the root had a small change in both eyes. Part of a tall figure can project past a doorway while the floor line is still blocked. The grid alone cannot time a sighting. The 3.294317 m in the doorway comparison uses the interpolated coordinates before rounding. The previous report’s 3.292795 m used the same step with the screen’s root coordinates rounded to centimetres.

MEASURED: the first free-movement line to the Statue’s drawn root after the boiler wait was clear at step 22244 (370.5 s). On the original route, the clear intervals were 22244–22353, 22682–22935, inclusive. These are two-dimensional lines in the floor grid. They ignore where the guard is looking. The signed forward distance uses the drawn viewing direction. Negative puts the root behind the guard. The pose between turns can trail the stick’s completed turn by a step.

The [eye check](../../tools/lib/stall-xr-pixels.mjs) held the clock, drew both eyes, left just the Statue’s non-light parts out of a test draw, then put them back. The first and third draws had to match byte for byte. This diagnostic did not alter the player’s view during movement or provide an ability in the game.

| View | Step | Rules (s) | Yaw (°) | Forward (m) | Line | Beam | Changed | Over 3 | Head rays | Changed there | Over 3 there |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| late `grid-before` | 22243 | 370.5 | -90 | 20.01 | no | off | 65 / 56 | 50 / 39 | 5 / 6 | 4 / 3 | 2 / 1 |
| late `grid-clear` | 22244 | 370.5 | -90 | 19.97 | yes | off | 67 / 58 | 53 / 41 | 5 / 6 | 4 / 3 | 2 / 1 |
| late `tap-release` | 22562 | 376 | 0 | -0.25 | no | on | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `middle` | 22810 | 380 | 0 | 0.12 | yes | on | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `step-22835` | 22835 | 380.5 | -36 | 2.76 | yes | on | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `step-22840` | 22840 | 380.5 | -43.5 | 3.04 | yes | on | 632 / 920 | 556 / 835 | 0 / 29 | 0 / 0 | 0 / 0 |
| late `step-22850` | 22850 | 380.75 | -58.5 | 3.33 | yes | on | 2497 / 2380 | 1916 / 1943 | 256 / 252 | 1 / 0 | 0 / 0 |
| late `step-22855` | 22855 | 380.75 | -66 | 3.35 | yes | on | 3149 / 2969 | 2594 / 2477 | 237 / 232 | 216 / 218 | 59 / 61 |
| late `toward-stalls` | 22870 | 381 | -88.5 | 3.29 | yes | on | 3597 / 3612 | 3302 / 3304 | 245 / 244 | 245 / 244 | 176 / 172 |
| late `step-22896` | 22896 | 381.5 | -126 | 2.23 | yes | on | 5749 / 4769 | 5254 / 4376 | 572 / 418 | 572 / 418 | 378 / 260 |
| late `step-22901` | 22901 | 381.5 | -133.5 | 1.7 | yes | on | 136 / 77 | 130 / 75 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `step-22906` | 22906 | 381.75 | -141 | 1.16 | yes | on | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `toward-door` | 22931 | 382 | -178.5 | -0.5 | yes | on | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `lunge-6` | catch +6 | 382.25 | -180 | — | — | on | 1513 / 0 | 1362 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `lunge-9` | catch +9 | 382.25 | -180 | — | — | on | 25926 / 23077 | 24241 / 21469 | 0 / 0 | 0 / 0 | 0 / 0 |
| late `lunge-10` | catch +10 | 382.25 | -180 | — | — | off | 8124 / 8254 | 6306 / 6457 | 94 / 96 | 94 / 96 | 94 / 96 |
| late `lunge-23` | catch +23 | 382.25 | -180 | — | — | off | 34127 / 34158 | 1118 / 1123 | 3073 / 3071 | 3060 / 3061 | 2 / 4 |
| late `lunge-24` | catch +24 | 382.25 | -180 | — | — | on | 38105 / 37923 | 32152 / 32130 | 3401 / 3399 | 3393 / 3388 | 3322 / 3330 |
| late `lunge-48` | catch +48 | 382.25 | -180 | — | — | off | 98123 / 99598 | 94880 / 96225 | 86863 / 88371 | 85866 / 87701 | 83638 / 85349 |
| late `lunge-84` | catch +84 | 382.25 | -180 | — | — | on | 95416 / 96914 | 94781 / 96128 | 77613 / 79019 | 76969 / 78339 | 76678 / 77873 |
| dark `turn-45` | 22671 | 377.75 | -43.5 | 9.25 | yes | off | 376 / 412 | 283 / 321 | 29 / 34 | 29 / 34 | 13 / 14 |
| dark `turn-90` | 22701 | 378.25 | -88.5 | 12.37 | yes | off | 222 / 230 | 158 / 159 | 13 / 14 | 13 / 14 | 7 / 6 |
| dark `turn-135` | 22731 | 378.75 | -133.5 | 8.22 | yes | off | 171 / 105 | 123 / 73 | 5 / 0 | 5 / 0 | 2 / 0 |
| dark `near-door` | 22762 | 379.25 | -180 | -0.45 | yes | off | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| dark `sheltered` | 22936 | 382.25 | 0 | — | — | off | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| dark `stay` | 23656 | 394.25 | 0 | — | — | off | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

Counts are left / right. “Changed” means any changed RGB triplet between the whole and omitted views. “Over 3” requires an absolute change greater than three in the arithmetic mean of the three channels. “Head rays” are pixels whose centre rays cross the projected head shape, ignoring occlusion. The last two columns repeat the change counts there. Another part of the figure can cross a head ray. This does not count facial features or establish recognition. The tick stays fixed during the catch. A dash means that the free-movement test did not apply.

MEASURED: the three saved views **inside** the stall had no changed Statue pixels. The once-per-second head test also found these other moments: 387.25 s (step 23236, 8 / 17), 388.25 s (step 23296, 42 / 43), 389.25 s (step 23356, 47 / 46). Those readings use a separate 64 × 64 grid per eye. There are no saved pictures at those three times. The shell can block the view. Whether a player sees the patrol through the opening remains UNKNOWN.

## The last seconds of the loss

MEASURED: the [headset](../../src/xr/index.js) brought the catch to the guard’s eyes without turning the headset view for them. The [catch](../../src/game/game.js) advanced at 60 steps per game second. The night stayed at 382.25 s. Step +23, the end of the previous recording, was between flashes, not the cut. The final approach reached its end at +50. The last pre-cut view was +84. Black started at +85. The game returned to the title at +180. A second later it still reported:

> Night 1: The Statue caught you at 3:11 AM, with 2 of 3 faults fixed.

Light and cut changes by catch step: +0: on, +10: off, +15: on, +18: off, +24: on, +27: off, +32: on, +35: off, +41: on, +44: off, +50: on, +85: black. The on/off values are the catch beam, not a second controller pull. A black title transition is not a second loss.

## A shorter reach at the sink

MEASURED: on the separate crouch test, a right stick click and 15 forward sneak steps used the first half of an earlier pause. The guard moved 0.25 m to (37.9, 36.05) on the floor and lowered the effective eye height to 1 m. The grip started at (37.96, 0.839, 35.225). The same wrist sequence earned 8 quarter-second work readings and the same repair at 376 s. The tablet read “Nothing broken right now.” at 377 s. This visit stopped after the tablet came down.

| Grip | Samples held | Horizontal at first grip (m) | Below eye (m) | Nearest (m) | Farthest (m) |
| --- | --- | --- | --- | --- | --- |
| Standing tap | 23 | 1.076673 | 0.781 | 1.280838 | 1.330108 |
| Crouched tap | 23 | 0.827179 | 0.161 | 0.781935 | 0.842702 |
| H23 door | 7 | 0.500873 | 0.605 | 0.672365 | 0.785429 |

The maximum head-to-grip distance fell by 0.487406 m. These are straight measurements of the tracked grip, not arm lengths or shoulder distances. The door measurement is from the standing escape, not from the crouch test. UNKNOWN: physical reach and comfort, whether players can find the handle unaided, and Quest frame rate. The emulator imposes no arm-length limit.

## Reproduction record

MEASURED: [commands](../../FLOWS.md#can-the-guard-reach-the-middle-stall-before-the-statue), Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, Meta Quest 3 profile, seed 32, right flashlight, sound off. Same compiled game and renderer as the [control](lead-994-tap.md#reproduction-record). No game file or public build changed. These checks test rough Phase 5, not final lighting, a creature design, real hardware speed, a quality round or a film.

| Visit | Original batches matched | Recorded batches | Body steps | Rule ticks | Travel by stick (m) | Stereo samples | Omission tests |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original loss | 587 | 805 | 22936 | 1530 | 164.166667 | 71 | 67 |
| Earlier escape | 573 | 615 | 23656 | 1578 | 164.55 | 15 | 15 |
| Nearer tap | 545 | 580 | 22654 | 1511 | 161.75 | 4 | 4 |

Each recording used the actual title and game clock. Only head pose, pad states, durations and labels came from the earlier visit. The original loss was subdivided for shorter observations without moving an input change. Independent replay followed the floor, hands and rules, including the interrupting tick. A catch can halt the body while the headset keeps drawing. Movement distances exclude the game’s own hiding transitions. No checkpoint, preloaded night, teleport, placed creature, altered alarm or forced pursuit.

The three visits served 121 / 121 / 121 responses respectively, with no failed or blocked request or page error. 90 stereo samples included 86 omission comparisons, 262 stereo draws in the saved samples altogether. The [refusal tests](../../tools/lib/stall-xr-test.mjs) rejected 104 deliberately altered observations and rechecked the unchanged ones. The [picture assembly](../../tools/lib/stall-xr-stills.mjs) was reproduced before sharing. Separate copies matched by decoded pixels after sharing.

MEASURED: the first recording, `dark`, used the original recorder with the R484 file hash pinned. The version used for `low` and `late` added the nearer tap routine and pinned the stable pad and rule sequences instead of requiring the original page clock. Every recording names the exact R484 file it used. Both recorder hashes are listed here.

The first offline check of `low` stopped on an ambiguous label: `lower` meant putting away the tablet at step 1682 and crouching at 22386. The revised check requires the single right stick click immediately after reaching the sink. The two eye bounds of the raised tablet are checked for fit independently and compared with the standing readings to within 1e-12. The text, clock and work sequence must match exactly. This used the saved recording, not a substitute visit.

| Item | Identifier |
| --- | --- |
| Records 317 | `fbc3a287d4423286fb434e0cd9110bfb3509a847` |
| Records 316 | `fc348bdf2d72436e817d762e74e4fb6350e0ff75` |
| Build merge | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Game tree | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| Game file manifest (130 files) | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Served game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Installed game checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |
| R484 record | `dfe8baf003b2aeb18ee2f07d774d53bc38fe5888fb66396e7cf13b0100a75020` |
| R484 audit | `4d48da6b6d8f940b6eb8de0d441f7814e1bfd1a045ae868fe4ba49bfd015c0db` |
| Original pad batches | `4054bf04203b557544070a2f7c3ffbbdee5f07071faf2cd93704c3160749bbf3` |
| Original rule observations | `571a0776308b788f0279f09360ad343959ba0209f1f8c877011f2287af1f8037` |
| Recorder for dark | `29e868ae1aa0ecd670cb1557eddf8e314093a4785a053d2674c4083b9c411527` |
| Recorder for low and late | `e4d277c7b643bd0716d48816d686a62f2714d305256e4a0851fc2d46215c832c` |
| late visit | `01ea14cb6ff25a5dc88ea3b1ddc23624edd47b8715fe2d125cfab488f8990d86` |
| late observations | `9657a8ffe30ca2b87ede2010ae5eebb5a43f96468ea4798b8e53d3e98987559b` |
| late replay inputs | `2e5ba9928638f29e9eba31b4e7df806faf68bbc5b771c8fa86ddc21cbf08f6e8` |
| late body poses | `b6d694bce563a4bbdb16504b0825c53e4642d7a0aa11a3abbc3a403d5bd0ac3f` |
| late floor rays | `844d8cc2c3977b5ed954e38580c4536ce9989e2176869953fd1c848eb443a63a` |
| late eyes | `983c024b6547e0a7b01d28b414e61b1556f4c4905eb06dbe8d410c2e02ef5958` |
| dark visit | `1e67cf03d789feff1aa2e041de4c2d99c44ce3f129500e96cdfc2f1f465d7c6b` |
| dark observations | `65ac2bedd9950285db09aa8ae03e552f83fcc89f1c71a40158f5baf9ccadeed2` |
| dark replay inputs | `9f855d2041f6035d47de1724f9d4288bee328b33415e7541d195cb458a4efefc` |
| dark body poses | `a535327d096d0e342a27d9d2da7ec2ea59534299f0a76e5f7346c59fc1b88bdf` |
| dark floor rays | `dcbe6d5b82b1ac5fa8c6b27e987da499d263de896ba0a3f9eb23f3e13917ffa1` |
| dark eyes | `9a1326530deba1f3044a38bd56b41a0de236b40b07db09104683fa2a4faff4e6` |
| low visit | `234e899f3854446a69f3364995257d49a20f7ac74975eb3c7376781486ff4b21` |
| low observations | `56a968175208278226b5f412b4d2d335788c9f3aa901bd974f46bda066d86805` |
| low replay inputs | `774767e779bc18583d9479e667a90f7d1398ca4305554f44b25d26a6fb0fcd64` |
| low body poses | `88daadfedd939316ed815e3dad8bbb6f32b0ef62d1b891efdd30fd6a4c9c47a4` |
| low floor rays | `f33094f1f6eda6ce1944c15d0c207a0ddc3cacd91022041bd579d497a15e2031` |
| low eyes | `f005c47b7a8e02d160bd2309aca53b7fc04fedae42a47ea1f8fac6ec15d6729a` |
| Visit report | `a205bbf1dccf12684dcc5b5cfc1349501eacfc03081f6655cf4ee5560f826544` |
| Negative cases | `273fdf7823df7ec1e8ceb938cd8a9f049a3f77f732d269d6cc4be693b29ce069` |
| Negative test log | `bf519c4ad57383d9cc6456b27951564cbcf638adc69a7615df91406ce0f74168` |
| Picture record | `671799124841ae7f9ec8fcf8078084ad500ac3f9ec96e6da84134f6665255e83` |
| Post-share check | `ece2a54d8edea5f313a348daba72585f5960ad193b2879af31b3caf291e5e763` |
| Final local checks | `19aad3393c79143f70b29160d957ff21131414de2ed3877caf33e5e2cad85f5f` |

## Next check

[R486](../REQUESTS.md#L985): on the standing escape, capture both eyes as the Statue passes the stall. Check the three known projection times and the gaps between them. Keep the real shell and do not equate a ray through the head with a view through the opening. Stay in the same night for the third alert and check what the tablet says.

Separately try carrying the shorter reach into the escape. Use the normal right stick to stand, account for the extra quarter metre and keep the actual outcome. If it fails, keep that loss rather than transplanting the successful door pull. No preset guard, transplanted state or artificial hunt.
