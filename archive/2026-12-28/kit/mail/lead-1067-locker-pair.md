# Why the flashlight turns away at the office locker

MEASURED · Dec 22, 10:06:36 AM MT · Lead 1067 · R591 and the first R592 controller tests · Game faadefd76f702defd7490e94d78a4597e0e08298

In two emulated Quest 3 runs, a guard who stopped just short of opening the locker survived until dawn. A guard who completed the pull was caught half a second into entry. The right wrist stayed at the same angle. The game turned the player to face out of the locker while the screen was black. That also turned the flashlight away from the Statue before the guard was hidden.

The comparison below uses the unchanged game. A [separate controller test](#could-the-turn-wait) delayed the turn. It kept the beam in place but did not erase the danger of being seen entering. That change is not in the game, the screenshots or a deployment.

## What the player sees

Each row shows both eyes, 640 × 640 pixels each at original scale. The headings are outside the views. There is no brightness adjustment, diagnostic overlay or substitute creature pose.

- [1122: The Statue at the doorway, a short pull and dawn](../../deliver/Horror%20VR%20Game%20-%201122%20-%20The%20Statue%20in%20the%20doorway%20and%20dawn%20after%20a%20short%20locker%20pull%20in%20emulated%20VR%20-%201280x2100.jpg). The figure changes pixels at the doorway, but the head does not. The guard remains outside the locker.
- [1123: The left grip, the full pull and the blackout](../../deliver/Horror%20VR%20Game%20-%201123%20-%20Left%20glove%20opening%20the%20office%20locker%20and%20the%20view%20going%20black%20in%20emulated%20VR%20-%201280x2100.jpg). The last row really is black in both eyes. The game is two movement steps from contact.
- [1124: The Statue stand-in lunging](../../deliver/Horror%20VR%20Game%20-%201124%20-%20The%20Statue%20stand-in%20lunging%20during%20the%20locker%20entry%20in%20emulated%20VR%20-%201280x2100.jpg). These are catch pictures at 0.03, 0.30 and 0.60 seconds after contact. They are not a warning the player had time to act on.

## The common approach

MEASURED: both visits began at the title on seed 19. Each matched the [sprint](lead-1066-locker-dash.md#the-common-approach) for 1,314 input packets and 2,280 rules updates. That includes the three completed repairs, restored feeds on Cameras 4 and 5 and the view up from the recorder at step 34196. No saved player or patrol state was loaded.

Instead of sprinting and drawing the Listener, the guard sneaked 4.8 m in 288 movement steps. The two slow runs matched one another for 1,612 packets through step 34505. All nine stereo samples before the split matched, including the comparison draws. Only the left controller position differed in the next 11 affected packets, including the return of the hand. Nothing moved the player directly to the handle.

The game advances movement at 60 steps per game second and the rules every 15 steps. A packet can contain several steps. A rules update and the first picture that shows its result need not have the same step number. These are not headset frame-rate measurements.

## The door

MEASURED: the middle locker (H22) became the target and its instruction appeared at step 34409. The hand controller identified H22 at 34410 and was in range at 34477. The left grip closed on the edge at 34493. The table shows the measured motion of the same 0.36 m door. The last column counts all uses since the start, short pull first.

| Step | Action | Holding | Short mm | Full mm | Short ° | Full ° | Uses |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 34492 | offer | no | 0.00 | 0.00 | 0.00 | 0.00 | 6 / 6 |
| 34493 | grasp | yes | 0.00 | 0.00 | 0.00 | 0.00 | 6 / 6 |
| 34496 | arc-50 | yes | 50.00 | 50.00 | 7.98 | 7.98 | 6 / 6 |
| 34499 | arc-100 | yes | 100.00 | 100.00 | 16.13 | 16.13 | 6 / 6 |
| 34502 | arc-150 | yes | 150.00 | 150.00 | 24.62 | 24.62 | 6 / 6 |
| 34505 | arc-199 | yes | 199.00 | 199.00 | 33.56 | 33.56 | 6 / 6 |
| 34506 | commit | yes | 199.00 | 200.00 | 33.56 | 33.75 | 6 / 7 |
| 34507 | open-hand | no | 190.67 | 191.67 | 31.98 | 32.17 | 6 / 7 |
| 34515 | threshold | no | 124.00 | 125.00 | 20.15 | 20.32 | 6 / 7 |

At 34506 the requested depths were 199 and 201 mm. Because the handle moves in an arc, the controller positions were 2.405 mm apart. The full pull stopped at 200 mm and sent one use. In both runs the left hand let go at 34507. The short pull sent no use and the door swung back. These inputs bracket a threshold for a test, not a suggestion that anyone needs millimetre accuracy to play.

On the full pull the rules began entry at 575.25 s. The first recorded body step in motion was 34516. Neither visit gave the guard cover in H22. The game counted just the three earlier hides in both results.

## When the beam moves

MEASURED: [the XR transition](../../src/xr/index.js#L313) calls the turn to face out on the first step into the locker. The table compares the world angle of the flashlight on the short pull with the full pull. All other columns describe the full pull. The right wrist angle is relative to the player. Input is the direction sent into the movement step. Held is the latest rules result, not a judgement about visibility.

| Step | Short beam ° | Full rig ° | Wrist ° | Full beam ° | Input ° | Black | Held |
| ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| 34515 | 59 | 135 | -76 | 59 | 59 | no | yes |
| 34516 | 59 | -40 | -76 | -116 | 59 | yes | yes |
| 34520 | 59 | -40 | -76 | -116 | -116 | yes | yes |
| 34532 | 59 | -40 | -76 | -116 | -116 | yes | no |
| 34544 | 59 | -40 | -76 | -116 | -116 | yes | no |

At 34516 the view code had already turned the beam, but the movement input for that step still pointed in the old direction. The light stayed switched on. The next rules update no longer held the Statue. The [trace](../../tools/lib/locker-pair-trace.mjs) checks the controller pose, light position, direction and stationary mesh separately.

| Game seconds | Angle to Statue ° | Held before move | Path before, m | Path after, m | Caught |
| ---: | ---: | --- | ---: | ---: | --- |
| 575.25 | 1.86 | yes | 3.006 | 3.006 | no |
| 575.5 | 173.16 | no | 3.006 | 2.124 | no |
| 575.75 | 173.41 | no | 2.124 | 1.319 | yes |

The Statue had sight of the guard on all 24 checks from 570 s through the catch and was held on 22. The light test uses the earlier pose. The contact test uses the remaining path after the Statue moves. It reached the entry catch range at 575.75 s while the player was still moving inside. On the short pull, the beam held the Statue on all 600 checks from 570 s to 719.75 s.

### Could the turn wait

MEASURED in controller replays only, R592. Before testing the change, the original transition reproduced the browser runs' movement, creature records, steps and results. In variant B the automatic turn waits until the body is hidden. It still faces out before the fade lifts. This changes the timing of the earlier turns at H13, H9 and H11 too. The movement and rules records are not identical from the title. The first movement difference is at 7847. The control inputs match, and the creature histories and events match up to the locker decision.

- Short pull: the same dawn, creature history and events. No use of H22.
- Full pull: the beam stayed at 59° and held the Statue through 576.25 s. At 576.5 s the game recorded “saw you get in” and a forced fourth hide. At 34591 the player turned from 135° to 0° with the cut still at full black. The Statue caught the guard inside at 577 s, 1.25 s later than in the original. Finishing the movement did not make a witnessed entry safe.

In each of three further versions of the full pull, the first changed right-hand input was at 34520. The trigger, wrist and stick still affected the light. The first two rows below are separate controls: the [earlier locker win](lead-1058-vigil.md#one-night-three-endings) and the [sprint](lead-1066-locker-dash.md#the-chase). Times are game seconds. The final column starts at 575.5 s and advances by a quarter second.

| Test | Original | Variant B | B: light and hold |
| --- | --- | --- | --- |
| Earlier locker win | Dawn at 719.75 | Dawn at 719.75 | not tested here |
| Sprint | Listener / travel at 571.25 | Listener / travel at 571.25 | not tested here |
| Switch off | Statue / getting in at 575.75 | Statue / getting in at 575.75 | off, off |
| Turn the wrist | Statue / getting in at 575.75 | Statue / getting in at 575.75 | 99° free, 119° free |
| Turn the stick | Statue / getting in at 575.75 | Statue / getting in at 576 | 38° held, 15.5° free, 11° free |

All five pairs matched on uses, repairs and the fade over their shared steps. The earlier win and the sprint also matched on events, creatures and the full fade. The alignment check compares directions modulo a full turn, while still requiring a hidden player, a real hiding place and a black cut. We rejected variant A because it could add a black frame and turn on exit. No variant has cleared a browser comparison.

## Both eyes

MEASURED: the [pixel check](../../tools/lib/locker-pair-pixels.mjs) compares a normal view with the same scene drawn without the Statue, then verifies that restoring it restores the exact original RGB. A projected head tells us where the head would appear, not whether it contributed any visible pixels. In the three shared doorway samples, removing the figure changed the body area but changed no pixel within the projected head.

| Step | Strong changes across figure, L / R | Projected head pixels, L / R | Changed head pixels, L / R |
| ---: | ---: | ---: | ---: |
| 34196 | 1,569 / 1,436 | 188 / 187 | 0 / 0 |
| 34268 | 2,870 / 2,629 | 250 / 257 | 0 / 0 |
| 34388 | 7,991 / 7,470 | 695 / 699 | 0 / 0 |

No pre-contact sample met the head-signal check in either eye. At the locker the head was outside the sampled views. The instruction crossed the right edge of the left eye at steps 34432 and 34433, reaching 101.4% and 103.8% of the eye width. It stayed within the right eye. Both eyes were black at 34516, 34532 and 34544 on the full pull. Neither a hold in the game rules nor an image from after contact counts as warning.

| Catch step | Seconds | Strong head changes, L / R | Head clipped, L / R | Whole in both |
| ---: | ---: | ---: | --- | --- |
| 2 | +0.033 | 0 / 0 | no / no | no |
| 6 | +0.100 | 3,319 / 2,554 | yes / yes | no |
| 18 | +0.300 | 2,006 / 1,991 | no / no | yes |
| 36 | +0.600 | 31,156 / 31,031 | no / no | yes |
| 50 | +0.833 | 315,866 / 323,130 | yes / yes | no |
| 72 | +1.200 | 315,866 / 323,130 | yes / yes | no |

The first sampled signal in both eyes came 0.10 s after contact and was clipped. The head was clear of both frame edges at 0.30 and 0.60 s. The check requires a strong difference inside the projected head and the scene contrast test in each eye. It does not establish recognition by a person, visibility between samples or the look of a finished creature. Those remain UNKNOWN.

## The endings

MEASURED: the short run reached dawn outside the locker. The game showed the chain dropping at the front doors and returned to the title. The full run went through the catch, black and the title. The reports were:

- Short: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”
- Full: “Night 1: The Statue caught you at 4:47 AM, with 3 of 3 faults fixed.”

The dawn run requested the chain drop. The loss requested the Statue scream at contact and the hit 0.82 s later. Playback was off. These are requests, not a recording or a judgement of sound. Horror ElevenLabs: 0/0.

The [catch audit](../../tools/lib/locker-pair-check.mjs) checks the interpolated pose a single movement step into the 15-step rules interval. The game rounded the catch origin to (19.51, 37.44) m, not the new pursuit position (20.14, 37.84) m. The turn uses that rounded origin and the guard's previous pose. The first captured catch view was two steps into the catch. The game did not start the lunge from its final chase node.

## Reproduction record

Use the [guide for these two pulls](../../FLOWS.md#a-short-pull-and-a-full-pull-at-the-office-locker). The [recorder](../../tools/lib/locker-pair-live.mjs) observes the compiled game. The [stills](../../tools/lib/locker-pair-stills.mjs) use the original draws only. Twelve files in the second visit reference identical bytes from the first after independent rendering and comparison. Keep both sets together.

| Pull | Packets | Movement steps | Rules | Night pairs | Catch pairs | Stereo samples | Readbacks | Draws omitted, packets | Altered tests rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Short | 1,796 | 43,186 | 2,880 | 16 | 0 | 25 | 57 | 1,733 | 35 |
| Full | 1,633 | 34,546 | 2,304 | 14 | 6 | 22 | 62 | 1,594 | 39 |

- MEASURED: 3,429 packets, 77,732 movement steps, 5,184 rules updates. No page errors, failed or blocked requests across 242 requests. 47 stereo samples, 119 readbacks, 36 comparisons independently recounted. Skipped display draws did not skip game steps. These are samples, not continuous footage.
- MEASURED: 74 altered tests rejected, including a false hide, a second use, a shifted wrist or beam, a moving held mesh, the wrong catch origin, an early warning made from a catch view and a changed restored draw.
- Game faadefd76f702defd7490e94d78a4597e0e08298, tree 1cc49ae25b6097446038d932c7a670598897c3b9. Prior records 71169807202a53da4b44b8fe9e5a29c964d41cbc. Manifest cc602cd1619355329d3908793731edcd0da94da2f852cd0272fca236063a8730, script 44b50954c7cb554a0d89605b8cf900619fa843421a1c98ec671f243f3182749a. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). The comparison renderer is unchanged.
- Combined check 081caa12563e66ff6de71d6a98b4f8b633ab90d7b78639522981e671b494ae8c. Independent RGB 216518d55e0661214fb5dd090b6609677414a03f497fbd91acdf2f4584162bd7. Picture record 312274ad41a2d4b8ea91b06807c49406c8e072b98bd38b179a0c1d182c055473. Evidence seal 4d88926aa8b5e6cb50a3a92234bd1dedd0a061600a317edb17d32925aeb3d277.
- R592 controller tests only. XR original blob e539e338b0928f7b2881875bc233aeac474e1768, B blob 2108c3ccec0ea4f31e3d36e2ad2a89ffecb5cd7e, B patch SHA-256 6d73e46338ad4ca5fa828eb93bbb9f17c1fb5a50ff458664e5707d9b50fb6145. Main replay 36540fe625b111745cbb3fa963a64e25d562bbd86db2529b9aba9d9ee5410ed6. Additional controls 0b9b927cb4a84c51dbed498aff2c04866d739d215b5d7936cacf6ef648b9c44d. Preserve the test patches and drivers separately. No change to the game, settings or deployment.
- Timed starts through status: 39. Browser jobs: 449xrLockerWait 474 s, 449xrLockerTake 474 s. Lowest sampled free 2,103,104 KiB. Nonzero receipts: 449motionControl (1). The initial angle check compared unwrapped numbers instead of directions. H13 at −115.71° and 244.29° is one heading. The corrected check still requires hidden status and black at each turn. Earlier inspections found a remainder on the previous entry timer, rounding of the head angle and an incorrect chase-node prediction for the catch. Corrected the measurements, not the game.

| Shared item | SHA-256 |
| --- | --- |
| R590 sprint | efba99a989dd72f61de3eb5e585510ad0a5f73f716e375ae596707047f66a01a |
| R590 opening | d8a32e555709e7d821df27f277bb043c32cb67624a9e43bd3ceb7be04a7b36ab |
| Opening RGB | 1ed5f6dd3746cf00cadb2b39b5efa32a70473fc55f5bc078cebb846cb54bb081 |
| Matched packets | d5ef1aae9b8b40d90452fe7707a05f894f03f80fdac640347bf1b80cdc59a674 |
| Matched rules | e0d8d19dc8438e6250a8882ca69206fe8bb60694b12910a1746530f0866dc04e |
| Nine matching views | 819d8c592e0badc515dabbb706c680f711502c3417c816fd4db24ec4dc68ed0d |
| Held Statue pose | 7b5244ebb6d41b3115aa30593d95f73db5dc0aa3d8431dc8a6af6ff7791bb7f7 |

| Item | Short SHA-256 | Full SHA-256 |
| --- | --- | --- |
| Input plan | c7823994345a14955d1340fd37399831d3b5e63ffdfc0eec1d85ef0400e8aa10 | 9fa00b7de95ebcf99801db5d9457a8f4fcd8d74ccd479cb1005f6d23b34bd475 |
| Visit | e1c43fa1c572421101573c5813630ddc76b662d62027b330a6e7abe6111abdd8 | 3fd5ffaf75dfddefd459748a35f419441f9cb67f425c9d31bb04348644295dea |
| Observations | 6653ef0bc3c86febd60cd2ae727f886e4cc0badeb19f7d0ba072a2c5d62853fe | b9975e143e6694ec83391919ef75d72285d952a8452162ed358f376e325955a4 |
| Recorded controls | b8485cac9e20f6f3e2ed4e546709accedb8a15833d2d626132735da201a7c8f2 | e6846c7ab01bd1d47013c349b2a94b689f43a4b9ec6ede43940df8faef33ceea |
| Movement | 6d76da18c51598078282978f2df6a44fc0b1d74f4a9a0549b1ec1c4844153f40 | befd66fb5f9e20c9a38a776ff6a53f4f9d50da8be37623e942b3961cd0c619d3 |
| Creatures | 38855c31073d11a9e3fe1c049e5b44f089e83ccaa5599a854c6adec12b77d122 | e162c1ca88d2d29211134337b08962ff87d707ba88b008ce3a72fb07be2ba53f |
| Rules callbacks | 6879a9309dfd43cace1c7ba72c3be567d9796a199e3621a72405f191a546f81c | 85c9fb74ea018cb53e54edfcde2ce7c4b4a95f76d958b9ed5e8c8553a498cd20 |
| Image audit | 891e323f52d3cd6cfd29cd84a35d82c50d611e8ecad6601145797762cf0886d8 | e26f02809e8c03a84200a9eebefbfc2711bd2c8d0e898ede925b92ca0f30ee8d |
| Independent RGB | bf54bb16c0626b7a2ca85aef6fc89f9f34722459a99a6a927b510e58a8963b36 | 1a04651381ee6fdff8dc285d1aa5e7c047b7af75db7ab5366c4a4724689e07bc |

## Next playable step

R592: Test the delayed turn (B) in an isolated browser build, starting with the full pull. Compare the real wrist, both sticks, first view out, witnessed entry, catch and report against the current visits and earlier locker win. Keep the player in control. No forced hold or guaranteed escape. Verify space first. Browser result for B UNKNOWN. Keep the [sprint doorway finding](lead-1066-locker-dash.md#what-blocked-the-head) separate. Changing when the turn happens will not make an obscured head visible through a wall.
