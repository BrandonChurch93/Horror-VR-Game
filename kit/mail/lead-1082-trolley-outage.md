# When the cameras go dark between the boilers

Dec 22, 9:24:33 PM MT. Job 464, lead 1082. Seed 20. Build work on the rough night, not a quality round.

MEASURED in the compiled game with an emulated Quest 3. The cameras failed at 265.75 s. Raising the tablet at 266 s let the Lamplighter find and catch the hidden guard at 266.25 s. Without that press the guard lived. Waiting for the patrol let the guard read the failure and get out at 333.75 s. The four views start at the title. Nothing sets the guard down in the Plant room or steers the view to a creature. The new work is a set of reproducible player inputs and checks, not a change to the patrol, lighting or rules.

MEASURED separately in game logic without pictures. The guard can now repeat this route from the title through all three repairs to dawn. The last hide works, but it is not necessary on this seed. The earlier chase is a better trailer candidate than the quiet wait after the keypad.

## What the player sees

- [1178 · The patrol](../../deliver/Horror%20VR%20Game%20-%201178%20-%20Lamplighter%20stand-in%20passing%20the%20gap%20between%20the%20boilers%20before%20the%20camera%20outage%20in%20emulated%20VR%20-%201280x2100.jpg). The Lamplighter stand-in passes the gap, comes back, then nearly disappears behind the boiler just as the cameras go out. The tablet is down.
- [1179 · The early press](../../deliver/Horror%20VR%20Game%20-%201179%20-%20Early%20tablet%20press%20and%20the%20Lamplighter%20catch%20between%20the%20boilers%20in%20emulated%20VR%20-%201280x2100.jpg). Look at the right edge of the opening before the lunge. The outage text has not come into view. The next picture is already inside the catch. The report counts the breaker and nothing else.
- [1180 · Waiting](../../deliver/Horror%20VR%20Game%20-%201180%20-%20Waiting%20for%20the%20patrol%20and%20reading%20the%20camera%20failure%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). Keeping the tablet down lets the patrol pass. The guard sees another pass on the left. The last pair shows the failed feed and the location of the repair.
- [1181 · The way out](../../deliver/Horror%20VR%20Game%20-%201181%20-%20Taking%20the%20left%20grip%20and%20leaving%20the%20boiler%20gap%20in%20emulated%20VR%20-%201280x2100.jpg). The left glove takes the edge, draws it aside and releases it. The final pair looks out from the Plant room again.

Each row preserves both 640 × 640 eyes at the game's brightness. The names and times sit outside the image. Twelve rows in four 1280 × 2100 JPGs. Inspected at full size. Source rows and the decoded colours of the shared files were checked against the picture record for this status, 6358f388cde7a247e0e84ae2f03f1b6738fe5d7f7cb4b63c4af4be9aab0a9059. The only creature here is a stand-in.

## Early press or wait

Each run repeats all 501 inputs, 558 rule readings and the last stereo picture of the [visit to H7](lead-1081-trolley-stride.md#a-second-hiding-place) through step 8,369. The breaker has already been fixed. The guard waits in the dark with the flashlight off. The recorder breaks at step 15,945, 265.75 seconds into the night. No power cut. The timing in the tables is elapsed game time, not a headset performance test.

| Input from cover | First X | What happens next |
| --- | ---: | --- |
| Early | 15,961 | H7 discovered, hunt and catch on 15,975 at 266.25 s |
| Same early movement, no X | None | No discovery. Out at 333.75 s |
| Later | 19,771 | Full warning at 19,831. Lowered on 19,891. Out at 333.75 s |
| Same later movement, no X | None | Same patrol and exit as the later read |

Compare within each pair. The two schedules have different packet boundaries. The early pair matches through step 15,960 and the later pair through 19,770. Only X differs. The second X planned for the early test never reaches the game. The three survivors have identical guard and creature histories through 336 s. This is not a claim that raising the tablet at any later time will be safe.

At 266.25 s the patrol's line to the occupied hiding node was clear. Before the Lamplighter moved, its distance to H7's node 679 was 1.524 m, inside the 14 m detection radius for a raised tablet. Its distance to the hidden guard's body was 3.454 m. The rule uses the first distance. With the same geometry and X removed, H7 was not discovered. At the closest of eight later readings with the tablet raised, distance to the node was 16.756 m.

The game had the outage words ready on the early press. They were not yet in the player's picture. The comparison with no X changes just 3 pixels on the left and 10 on the right, with no green or amber change detected. At 330.5 s, 58,656 and 60,371 pixels differ. The entire later tablet fits in both eyes. The clock reads 2:45 AM. Camera 1 stays selected. The game reports “No picture.”, “The camera server is down.” and “Broken: Cameras (Security office)”. This is the outage screen, not a live image of the Lobby.

On the later read the player lowers the tablet and takes the edge on step 19,955. The hand reaches the 150 mm requirement. A single use starts at 19,976. The rules receive the request on 19,980. The body is exiting on 19,981, free on 20,026. The display is black during the transition at the sampled steps 19,985 and 20,025, not a new catch. The last sample is step 20,170 at 336 s.

## What blocked the head

MEASURED from the installed Plant room, H7 shell and recorded eyes. For each pixel of the projected head, follow the recorded ray to the mouth of the gap. Check the first triangle and compare the real picture to the same pose with the stand-in omitted, then restored. Each pair of numbers is left / right. “Changed” includes the whole figure, not just the head. “Strong” is the stronger change inside the head footprint. The last column counts qualifying 4 × 4 contrast blocks.

| Step | Seconds | Projected head | West metal | East metal | Through | Strong | Changed | Blocks |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 11,789 | 196.25 | 397 / 399 | 0 / 0 | 0 / 0 | 397 / 399 | 383 / 364 | 4,085 / 3,698 | 126 / 120 |
| 11,849 | 197.25 | 345 / 348 | 0 / 0 | 345 / 348 | 0 / 0 | 0 / 0 | 4,036 / 4,284 | 33 / 40 |
| 12,149 | 202.25 | 419 / 411 | 0 / 0 | 0 / 0 | 419 / 411 | 405 / 393 | 5,242 / 5,255 | 115 / 119 |
| 15,929 | 265.25 | 431 / 425 | 431 / 425 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 15,960 | 265.75 | 426 / 425 | 347 / 425 | 0 / 0 | 79 / 0 | 73 / 0 | 298 / 137 | 17 / 8 |
| 15,961 | 266 | 443 / 436 | 404 / 436 | 0 / 0 | 39 / 0 | 37 / 0 | 193 / 27 | 12 / 2 |

The first two clear passes are at 196.25 and 202.25 s. Between them the east boiler covers the head even though other parts of the figure affect the picture. On the early press, just 39 left and no right head rays clear the west boiler. No masked head pixel changes when the creature is removed. The same three readings immediately before detection repeat on the no-X control. The hiding overlay dims the picture but is not opaque at those rays. A line of sight in the rules is not proof of a warning in either eye. Keep this problem open. Do not brighten the whole room or move the guard to conceal it.

The movement packet already in progress continues through the catch. The last body step is 15,976. The first recorded catch picture is 45 steps in, 0.75 s, not the first frame of contact. Both eyes pass at the sampled catch steps 45, 48, 54, 60, 72 and 84. Black at 85, 120 and 179. The title at 180 reads “Night 1: The Lamplighter caught you at 2:13 AM, with 1 of 3 faults fixed.” The unrecorded interval and physical reaction time remain UNKNOWN.

## Back to the recorder

MEASURED in a separate game-logic replay without a renderer. No headset view or restored camera picture is claimed here. All five continuations repeat the full 721 packets from the later X visit, using both installed control models. The first route keeps the hands home. Two more change the stick speed. The last two keep the sneak and change only the left fingertip depth.

The Listener caught the sprint at 345.25 s and the walk at 360.5 s. Sneaking reached the Security office. A 5 mm press earned no work. An 8 mm press earned all 32 quarters and restored the camera system at 410.5 s. The sneak takes 3,188 movement steps past the cases in Antiquities, through the Great Hall and Lobby to the Security office. The nearest Listener reading on that route is 9.674 m. The restart prompt appears on step 24,039.

The installed recorder face is at [25.4, 1.25, 36.2] m. The threshold is 6 mm. The finger reaches for the same centre in both tests. A 3 mm change at full depth distinguishes them. The only differing input is left-hand position in 55 packets. No trigger, squeeze or keyboard shortcut earns the work. The deeper press counts at 402.75 s and every quarter-second through 410.5 s. On body step 24,921 the finger is back, the spring has returned, the camera failure flag is clear and the night is still playing at 415.25 s. Do not use the older planning button, its 30 mm press or its earlier repair time.

## The third fault

MEASURED in game logic, not yet photographed on this route. The motion sensor tripped at 510.25 s. Walking reached the Armour hall keypad. The Listener caught the sprint at 518.5 s. The Statue caught the sneak at 536.5 s. All four continuations preserve the 916 packets through the repaired recorder. Stick movement begins after step 30,660. The control with both sticks at rest stays in the Security office through 550 s without fixing the third fault.

The route crosses the Sculpture court and goes through the arch to the Armour hall. The Statue wakes at 530 s. The walk puts the guard 12 m away at the awareness event, the sneak just 3 m away. On the walk the reset prompt appears at step 31,893. The guard stops at [0.907, 23.540] m on step 32,079 at 534.5 s. This is about 24 cm from the marked stand, with a 0.231 m deviation from the planned last waypoint. The input, body, callbacks and game history agree when the four actual key models are added to the two earlier controls. No snap to a target.

## Four keys at the wall

MEASURED in game logic. Pressing 1, 5, 9 and Enter to 10 mm with the open left hand stopped the strobe at 540 s. Four 5 mm presses or 5 instead of 1 at the start earned no repair time. All three trials keep the walk's first 1,074 inputs. The guard never moves to the marked stand. The tip reaches each installed face from that offset. Only the left hand position changes between trials. The first two of 1,127 packets belong to the title. The remaining 1,125 operate the night.

The keys are sampled at body steps 32,121, 32,191, 32,266 and 32,341. Each correct contact earns four quarter seconds of work. The last credit is at 32,400. The next display update has a green signal and the strobe off. All four caps return to rest. At 32,555 the left hand is back and the clock is at 542.5 seconds. The wrong sequence is 5, 5, 9, Enter, not four random presses. Neither negative test has a green signal or any motion of the caps. This checks game state and transforms, not the readability of the keys or a person's reach.

## The last hiding place

MEASURED in game logic, without a renderer or a player bot. Six continuations after all three repairs reached 6 AM on seed 20. Three used the sentry box. Staying outside with an open hand, walking straight into an obstacle and staying at the keypad also won. Waiting at the same keypad after either failed reset ended in a Lamplighter catch at 635.5 s. These are matched variations of one night, not an estimate of the chance of winning.

H11 is open and H12 is closed. After turning north, the guard moves 1.2 m east, heads up the aisle and returns west. The direct route stops at z = 21.640 m with no prompt. The walking detour ends at [0.907, 15.040] m. A 199 mm pull is not enough. At 201 mm of requested travel the door reaches the 200 mm limit. One use on step 33,004 gives one hide order on 33,015. Entry finishes at 551.5 s. Only the left grip button on eight packets differs on the open-hand walk. That hand never takes the door. The release is open on both.

| After the keys | Inputs received / planned | Hides all night | In H11 at (s) | Closest Lamplighter after the keys | Result |
| --- | ---: | ---: | ---: | --- | --- |
| walk | 1,330 / 1,330 | 3 | 551.5 | 552.75 s, 3.766 m | dawn at 719.75 s |
| run | 1,331 / 1,331 | 3 | 548.75 | 552.75 s, 3.766 m | dawn at 719.75 s |
| sneak | 1,330 / 1,330 | 3 | 557 | 553.25 s, 3.537 m | dawn at 719.75 s |
| open | 1,330 / 1,330 | 2 | – | 552.75 s, 3.631 m | dawn at 719.75 s |
| direct | 1,329 / 1,329 | 2 | – | 553.25 s, 10.179 m | dawn at 719.75 s |
| still | 1,306 / 1,306 | 2 | – | 553.25 s, 12.067 m | dawn at 719.75 s |
| wrong | 1,220 / 1,306 | 2 | – | 635.5 s, 0.899 m | caught at 635.5 s |
| shallow | 1,220 / 1,306 | 2 | – | 635.5 s, 0.899 m | caught at 635.5 s |

The distance column is a direct distance at a rules update. It is not sight, path distance or reach. The [hide statistic](../../src/sim/night.js#L326) called “forced” means an awake creature is within 20 path metres when the guard gets in. It does not force entry or show that a creature saw it happen.

On all six wins, step 43,185 reads 5:59 AM. Step 43,186 processes the last quarter second at 719.75 s, switches the clock to 6:00 AM and requests dawn with the chain drop. The three repair times are 116.5, 410.5 and 540 s. On the two failed resets the Lamplighter starts hunting at 634.5 s. The catch interrupts input at step 38,131. The guard never reaches the doors. The identical wait after correct keys ends in a win. None of this proves that the chain or the catch has been seen on this route.

For the trailer, keep the danger of checking the tablet near a passing patrol and the failed reset as possibilities. Do not present the last dash as a narrow escape based on this test. Keep looking for a genuine on-screen threat without changing the rules or steering the player's head.

## Next playable step

Record the return to the Security office on seed 20 in the compiled game, starting at the title. Repeat all 721 packets of the later X escape through step 20,170. Keep both installed controls. Compare the sneak with 5 and 8 mm presses, a walk and a sprint from trolley-return-check.mjs. Check the approach, the Listener, the recorder timer, full release, the signal and a restored tablet feed in both eyes. If a fresh X is needed to see the feed, test it as an appended control, not a change to the existing route. Keep the completed repair inputs for the Armour hall. No reset, teleport, forced look or rule change.

## Reproduction record

Follow the [replay procedure](../../FLOWS.md#replay-the-camera-outage-between-the-boilers). MEASURED: Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). The four visits use the same local package, level 3 and right-hand flashlight. Counts include repeated approaches. Issued and catch follow-up packets add up to the log entries. The total step count sums separate visits. Image readings include temporary omissions and restorations, not additional player views.

| Visit | Issued | Follow-up | Log entries | Last step | Rules | Stereo views | Image readings | Local replies |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Early X | 630 | 10 | 640 | 15976 | 1066 | 24 | 62 | 123 |
| Later X | 721 | 0 | 721 | 20170 | 1345 | 30 | 90 | 123 |
| Early, no X | 720 | 0 | 720 | 20170 | 1345 | 18 | 54 | 123 |
| Later, no X | 721 | 0 | 721 | 20170 | 1345 | 12 | 36 | 123 |
| Total | 2,792 | 10 | 2,802 | 76,486 | 5,101 | 84 | 242 | 492 |

No blocked or failed resource request or page error. The separate keyboard client made 121 successful local requests, starting in the office and reaching sculpture, x 13.672, z 38.001. It was checked separately from the headset emulator. Some repeated canvas writes are skipped between photographs. No omitted display is used as a photograph. This does not measure real-time performance.

| Visit | Input SHA-256 | Recorded visit SHA-256 | Eye rows SHA-256 |
| --- | --- | --- | --- |
| now | eb04f48914ea4f96db05ffd8294775f2090e0d36ca6dc7cdde1a8c9675c06f1f | a4b18cf9dd31388a3cd3997add8067b08a3aa88f20dd6048767a23505a41424c | 8c8eba1e7045f403e38d15bb04189b7891b59c0fd6f45f28df372bb4ca8df2ba |
| later | c2da41ed8e1325dc8c261ff7ab2c3c66784d817fe2f920de499c2dd07a859e5d | 5e17ca1140e077d5ffb6144917fde7be161806069e7a5371b24f33c88be7dddc | d51f3e7a04800461ae729b7e33de6f1a0a8242cdd61831a6e61f0c4e2f03d170 |
| nowOff | eff774592958fba2831ee84418836bbb38dc25bb3659a93fc7b7493b473fd529 | f8183dff4a0b70328a9aad33c3878b3f0f30e20b9cbcec102bf18a3676a83bd8 | ebd2df1047dc598ad280afc1353af2e22defb8a6f63632ad4d7d65e3cfd5fbac |
| laterOff | c82e1f21a76f3bdd61c547c28b28ceb2732829b051c081e1ad91280eb251cc64 | eff2e9991909fd9bd0a1ecc791bc642eb53969662bea0eb3227196ffe39f2b2e | bd06d6c89144fb6e7f38f4c3e9fbb038374e1cc6151284ff2513fbcdbaa92ca8 |

- Game 5f2dfc410eb895698785cab0af681222b18d7a36. Tree 785846fe7d07575a5c4e857e0f3fdd9358be4b86. Previous records 49e7eb533403a8ca1e3368fdc02e9720efe781d2.
- Package 040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20. Script 3ef6356368303ae665929f2f1759115820a5fa432a4ecc5f2435da46d6c10212. Corridor dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5. Plant room ccc86e5537f9b46329b669ab8e888c061671d474b5a17ec5201012bb15c7235d.
- Lever d1ffbcebc6b03fada103b4204483c591682fdabfc1882e1e871ae701d03530ef. Recorder 5d0341dc63aebafc2caeb7efa01a7baaf4a3b88884981e90bffb5c126ef11e8a. Previous H7 evidence c0867d577da0db8e8643f922a237e78872390b4d4ff7a2c634f524600eefac1b.
- Controller and patrol comparison 77ad399899c6b88c64c9b5c0f9d29f9dc1d1bca208acab03b83feb38bf7936c3. Stereo 3cef9e734b232d539eff6f62dacf51e29297607ac407fb08035c69fea147c7e6. Metal and hiding shell 829cff801b2d489d2a7f580fd0c7a7bd3fdb076a0d784c1a27ced99939f1712b.
- R608 five continuations ccaaa54c0180a22f59e025bb2cd5eed89ca25763317994f4b8024406ce41c0f2. Successful input b46fb58c49dcb8ddf214e57b195a7e801b3f9bf759e229fb8b8afe3f86b93c15.
- R609 four continuations 35577d15770404f54d8a2e43527f258f92d43a4dd17223ff530c8c3639e274ab. Walking input ff054932bdf7dd7261f06068737798d27a05fb0c79583c8cfa2cb06b8e423a5d.
- R610 three sequences 7722956517bea918240c027e3ef866bc6ecfcdb24deb76418c2f02d16be5e0bc. Completed reset input 392a19dffa86a2abf63e74ee5adcd1a7bfeedc3bf3ac43e868262a44124c1f60.
- R611 eight endings 1c4713726d9f5d6dc4c2f45c0ab4528437e6aa7f9e134b5ae07b6ed91815e07c. Walk and hide input 5319dd22e2eeb87db133785295a10d3835054f14177902ce842b7b85e9a11e51.
- Prompt readings extending outside an eye: now 6, later 6, nowOff 6, laterOff 6. These are sampled displays, not counts of different defects.
- MEASURED: 464dryAudit used decimal map coordinates rather than the navigation table's Float32 point. 464gridAudit checked the installed replays at that point. 464nowAudit treated the interrupted packet as an ordinary night draw. 464tailCheck separated the body, catch and display clocks. 464eyesEarly counted the title board as black. 464titleLines and 464eyesReport isolated the three black samples and the later title. 464deskAim used a retained depth field after release. 464deskPhysical and 464deskFrames checked the current fingertip and cap. 464deskGate advanced the rule index on a terminal callback. 464deskClocks and 464returnProof checked the actual index. 464keyProof counted two title packets as in-night updates. 464keyCounts checked 1,125 such updates from 1,127 inputs. 464sentryProof counted the release as held. 464sentryMarks and 464sentryEnds showed eight held packets and two natural interruptions before dawn. 464sentryFinal checked the actual outcomes rather than expecting two losses at dawn. These were check failures, not changes to the game or recordings.
- UNKNOWN: comfort, recognition, physical Quest frame rate, signed-out access and sound playback. No final creature, public update, new film render or quality grade.
