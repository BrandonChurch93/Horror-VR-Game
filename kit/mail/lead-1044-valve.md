# Fixing the burst pipe while the Listener hunts

Dec 21, 6:08:46 PM MT. Job 426, lead 1044, R560–563. Rough Phase 5. MEASURED: both browser runs finished the same six-second repair. After a 7.5 s wait outside the tree, the Listener caught the guard with a clear repair list on the tablet. After a 10 s wait it searched beside the guard and went away. A separate [controller replay](#keeping-the-statue-in-the-beam) took that escape all the way to dawn, with all three repairs. No change to the game.

## What the player sees

These are the normal left and right views in Quest 3 emulation. They show the existing game, not a change to the lights or creatures. No exposure change, crop, extra light or drawing from the diagnostic pass.

- [1042: back through the Great Hall and toward Storage](../../deliver/Horror%20VR%20Game%20-%201042%20-%20From%20the%20hollow%20tree%20back%20to%20Storage%20with%20the%20flashlight%20off%20in%20emulated%20VR%20-%201280x2100.jpg). The flashlight is off. The guard starts near the hollow tree, goes around the exhibits and follows the Service corridor.
- [1043: gripping, turning and letting go](../../deliver/Horror%20VR%20Game%20-%201043%20-%20Taking%20the%20Storage%20valve%20with%20the%20left%20grip%20and%20finishing%20the%20repair%20in%20emulated%20VR%20-%201280x2100.jpg). Look for the left glove and the time remaining, then the empty space where the instruction was.
- [1044: the clear list and the Listener beside the guard](../../deliver/Horror%20VR%20Game%20-%201044%20-%20Clear%20tablet%20and%20the%20Listener%20stand-in%20searching%20beside%20the%20guard%20in%20emulated%20VR%20-%201280x2100.jpg). The last two views are after turning around. The closest approach was earlier, before the guard faced the search.
- [1045: what happens after the shorter wait](../../deliver/Horror%20VR%20Game%20-%201045%20-%20The%20Listener%20stand-in%20catching%20the%20guard%20after%20a%20shorter%20wait%20in%20emulated%20VR%20-%201280x2100.jpg). Finishing the job does not stop a hunt. The last view is 58 movement steps into the catch. The rules clock stops at contact.

The room, glove and creature are rough. [Preview 06](lead-991-night.md#preview-06) is the existing 26 s silent desktop cut, not either VR visit. Flashing lights at 13–14.5 s.

## Back to the valve

MEASURED in the browser. Both runs start on the title with seed 666, right flashlight, left hand free. The pipe breaks at 26 s. The guard sprints to H15, finishes the slide at step 2535, is hidden at 43.5 s and leaves with a fresh grip. The guard is free at 63.5 s. The [controller route](../../tools/lib/tree-xr-valve-live.mjs) keeps all 137 original packets to step 3860 and another 15 steps to settle the hands. Removing the stationary wait restores the immediate-return input list exactly. No change to the rules, enemy or player position.

| Additional wait outside | Facing the valve | Take rim | Half turn | Pipe fixed | Read the clear tablet | Outcome |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| 10 s | 125 s | 125.75 | 128.75 | 131.75 | 132.75 and 133.75 | Search ends at 145.25. Alive at 154.75. |
| 7.5 s | 122.5 s | 123.25 | 126.25 | 129.25 | 130.25 | Caught at 130.5. One repair credited. |

The grip took the room's valve_wheel@J4, not the fallback shape. Twenty-four advances of five degrees each earned 24 quarters of a second. Halfway through, the hand had turned 60 degrees and 3 s remained. The model can lag the hand. The test compares the model with the game's wheel, not an assumed linear rotation. At the last count the repair finished, the hand released, water cleared in Storage and the Service corridor and the prompt disappeared. The next tablet read “Nothing broken right now.” The short visit continued through the lunge, full black at catch steps 85 and 120 and back to title. Its report: “Night 1: The Listener caught you at 1:05 AM, with 1 of 3 faults fixed.”.

## How close the Listener came

MEASURED from the rules callbacks after taking the rim. The [open-floor catch rule](../../src/sim/night.js#L748) requires an active hunt or search, a sound remembered for no more than 2.5 s, a straight-line separation no greater than 0.8 m and a route distance no greater than 2 m. The columns below use the first instant both distances qualify. Position separation is not clearance between mesh surfaces.

| Visit | Prompts after tree, both eyes in bounds | Wheel states checked | In reach at (s) | Heard at (s) | Age (s) | Direct (m) | Route (m) | In reach samples | At first reach |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| ten | 51 | 146 | 134.75 | 131.75 | 3 | 0.799 | 0.800 | 7 | escaped at sample |
| short | 49 | 121 | 130.5 | 129.25 | 1.25 | 0.561 | 0.681 | 1 | caught |

At 134.25 s in the longer visit the noise still counted, but the Listener was about 2.10 m away. At 134.75 s it could reach the guard but the sound was already 3 s old. The closest sampled positions were 0.10 m apart at 135.25 s. All seven in-range callbacks were too late. The second approach with the guard facing it appears in 1044 at 138.75 s. In the shorter run the sound was still fresh. The delay changed the route and timing of the search. These are two outcomes on one seed, not a general safe countdown.

## Visibility in both eyes

MEASURED from lossless frames. Left / right, 640 × 640 per eye. For the longer visit, this table starts on the turn back toward the room. The other rows include the shorter visit's approach to the catch. A projected head alone is not a visible head. “Inside” counts pixels that changed under the projected head when removing the stand-in. “Cells” counts 4 × 4 squares with a mean brightness change above 12 in the full eye. The check needs at least 12 cells and a mean difference of at least 16. A “no” is not by itself an occlusion fault: an enemy can be outside the view. The restored eye must match exactly. Human recognition on hardware remains UNKNOWN.

| Visit | Time (s) | Catch step | Mode | Projected | Inside | Cells | Mean difference | Clears |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| ten | 136.75 | – | search | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| ten | 138.75 | – | search | 6496 / 6519 | 6487 / 6495 | 866 / 873 | 48.1 / 48 | yes / yes |
| ten | 140.75 | – | search | 778 / 782 | 0 / 0 | 212 / 215 | 19.8 / 19.8 | yes / yes |
| ten | 142.75 | – | search | 923 / 921 | 923 / 920 | 429 / 423 | 22.9 / 23 | yes / yes |
| ten | 144.75 | – | search | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| ten | 145.75 | – | patrol | 971 / 966 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| ten | 147.75 | – | patrol | 351 / 352 | 351 / 352 | 154 / 151 | 23.2 / 23.4 | yes / yes |
| ten | 150.75 | – | patrol | 108 / 106 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| ten | 154.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 123.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 126.25 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 128.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 129 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 129.25 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 129.75 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 130.25 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| short | 130.5 | 58 | hunt | 270105 / 271307 | 265073 / 265459 | 21402 / 20682 | 67.5 / 65.3 | yes / yes |
| short | 130.5 | 72 | hunt | 272191 / 272685 | 267129 / 267262 | 20337 / 20076 | 66.4 / 66.6 | yes / yes |
| short | 130.5 | 84 | hunt | 273662 / 277894 | 268887 / 271640 | 20636 / 21229 | 73.6 / 71.8 | yes / yes |

## Letting go halfway

MEASURED in [controller replay](../../tools/lib/tree-xr-withdraw.mjs), not new browser visits. Without waiting outside the tree, turning straight through ends in a catch while fixing at 121.25 s. Only 5.5 s of 6 count. The following controls have the exact same commands, movement, rules and wheel observations through step 7137, at 118.75 s with 3 s paid. Only then does the guard hold the hand still, release it, or release and run toward the sheeted figures. The water is still on. H4 offered does not mean hidden.

| Action at halfway | Work at end (s) | Wet step requests after | First H4 offer step | End (s) | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| held | 3.5 | 0 | – | 121.25 | listener / idle |
| open | 3 | 0 | – | 121.25 | listener / idle |
| run | 3 | 5 | – | 120 | listener / travel |

## The next fault in Armour hall

MEASURED in [controller replay](../../tools/lib/tree-xr-armour.mjs), not rendered. Every run plays the same 282 opening packets, including the successful repair and the search. The next alarm is J6 at 294.5 s. The guard checks the tablet at 295–297 s, then takes the same corners at different speeds. The arrival time is the stop, before the right-stick turn. “Lit” adds one trigger press on the sneaking route. “Keys” and “fast” add the actual fingertip repair to the sneak and the walk respectively.

| Route | Arrive (s) | Face keypad (s) | Work callbacks | Fixed at (s) | End (s) | Result |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| sneak | 339 | 340 | 0 | – | 350 | alive at stop |
| walk | 318.25 | 319.25 | 0 | – | 329.25 | alive at stop |
| run | – | – | 0 | – | 301.75 | listener / travel |
| lit | 339 | 340 | 0 | – | 341.75 | statue / idle |
| keys | 339 | 340 | 16 | 345.25 | 348.75 | alive at stop |
| fast | 318.25 | 319.25 | 16 | 324.5 | 328 | alive at stop |

Each of the four keys is a separate room model. The [input reader](../../src/xr/fix.js#L313) measures the press from the face at rest. The open finger stopped 22 mm away, went 5 mm past the face without pressing, then 10 mm past it to press. The required depth is 6 mm. Four counts per key. Across the 49 packets to place and withdraw the hand the buttons and motion sticks stayed neutral. The game took 16 repair inputs, requested 15 fixing sounds and one completion sound. The last press stopped the strobe, turned the signal green and the keys sprang back. This tests transforms, events and tablet state, not the actual rendered key, tablet lettering, sound playback or a person's reach.

| Approach | Key | Depths from rest (mm) | Max sampled travel (mm) | Work callbacks (s) |
| --- | --- | ---: | ---: | --- |
| keys | 1 | -22 / 5 / 10 | 1.633333 | 340.75, 341, 341.25, 341.5 |
| keys | 5 | -22 / 5 / 10 | 1.633333 | 342, 342.25, 342.5, 342.75 |
| keys | 9 | -22 / 5 / 10 | 1.633333 | 343.25, 343.5, 343.75, 344 |
| keys | enter | -22 / 5 / 10 | 1.333333 | 344.5, 344.75, 345, 345.25 |
| fast | 1 | -22 / 5 / 10 | 1.633333 | 320, 320.25, 320.5, 320.75 |
| fast | 5 | -22 / 5 / 10 | 1.633333 | 321.25, 321.5, 321.75, 322 |
| fast | 9 | -22 / 5 / 10 | 1.633333 | 322.5, 322.75, 323, 323.25 |
| fast | enter | -22 / 5 / 10 | 1.333333 | 323.75, 324, 324.25, 324.5 |

## Chairs in the Service corridor

MEASURED in [controller replay](../../tools/lib/tree-xr-chairs.mjs). The fast repair's first 530 packets are unchanged. The guard walks back to Storage, reaching the wheel at 352.5 s. The recorder breaks at 533.25 s with the guard there. The tablet comes up, goes down, and the guard sets off at 572.5 s. This third fault depends on the guard's route and location. This is not a fixed schedule for every player.

| Crossing the same 2.5 m | N13 knocked over (s) | Listener starts hunting (s) | Caught (s) |
| --- | ---: | ---: | ---: |
| Walk | 581.75 | 581.75 | 583.25 |
| Wait 1.25 s, then walk | 583 | 583 | 584.75 |
| Half stick, then walk again | No | 593.25 | 595.25 |

The last two trips have the same total time at the far end of the chairs and the same corners. All 75 walking positions matched every other sneaking position to six decimal places. The knock and hunt coincided on both walks. No knock was requested when sneaking. That avoided one hunt but not the next.

MEASURED: [the Great Hall warning](../../tools/lib/tree-xr-warning.mjs) was requested at 591.5 s. The two trials matched to the next packet boundary at step 35533. Staying at walking pace let the Listener hear the guard at 593.25 s. At half stick the nearest route distance after the warning was 5.731 m. No new sound reached the Listener before the Statue caught the guard at 610 s near the donation box. The cue is a game event, not a test of audibility.

STATED by the night builder: standing at the repaired panel instead led to a Statue catch at 460.75 s. Staying beside the wheel led to a Lamplighter catch at 609.5 s. The helper's three straight departure tests are closed. The lead changed the action at the obstacle, not the departure time.

## Keeping the Statue in the beam

MEASURED in [four fresh controller replays](../../tools/lib/tree-xr-office.mjs), not rendered. The guard follows the route from the title, hides in the tree once, fixes the pipe at 131.75 s, presses the four reset keys by 324.5 s and sneaks past the chairs. The flashlight sweep is specified in advance. The replay reads no live actor pose to steer the controllers. Each list contains 1,100 packets but a catch ends play early.

| Test | Packets used | Late Statue lit samples | Recorder counts | Repairs | Last rules time (s) | Result |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| dark | 889 | 0 | 0 | 2 | 610 | caught by statue |
| hold | 1100 | 443 | 0 | 2 | 719.75 | jobs left broken |
| press | 1100 | 443 | 32 | 3 | 719.75 | dawn |
| off | 1007 | 70 | 32 | 3 | 626.75 | caught by statue |

The right trigger lights the Statue at 609.25 s. The right wrist sweeps to follow it while passing the donation box, then counters the stick turn toward the recorder. The Statue stays at the same measured position across 443 consecutive callbacks in the two long runs. With the trigger omitted it moves immediately and catches the guard. Both the light and dark runs use identical head, wrist and stick motions to that point.

At the recorder the left index finger stops 30 mm short and tests 5 mm past the face. Holding there does no work. With the same body, head, light and tablet motion, an 8 mm press starts the repair at 617.25 s, earns 4 s at 621 s and finishes at 625 s. The real restart button moves and returns, the light turns green and the camera outage flag clears. The tablet is up at 626.25 s. This does not prove the feed is visible in both eyes.

One more right trigger pull after lowering the tablet gives a different ending. At 626.5 s the Statue is still lit. At 626.75 s the beam is off and it catches the guard with all three faults fixed. Keeping the light on instead returns a win with no faults, one hide and no bumps. The [night clock](../../src/sim/night.js#L768) starts at zero and tests the end of each quarter second. Its 2,880th callback is labelled 719.75 s. This is the full night, not a shortened clock.

UNKNOWN: doing that sustained sideways hold comfortably by hand, seeing the Statue during the turn, reading the panel and seeing the cameras recover on the actual headset. There is no evidence here that a human could hit every grid corner or would choose to keep holding the beam. This is a repeatable mechanics check, not the final trailer take.

## Reproduction record

See the [reproduction commands](../../FLOWS.md#a-search-or-a-catch-at-the-storage-valve). Checked the prior 58 timed exits, records 6e6e2065bdb49405b8830067ddac758dd4baf5b6, game d9d7629dde5a469fff0023dd55ec667279d313fd, tree 450e5adc7669e662aced7388a6092aabd4035a42. Browser 159.0.8154.6, SwiftShader and IWER 2.9.2 on the original renderer. The test compiled 130 files in memory, manifest 7869fd81bc06822c41b35ee0486d3b6d5cd57a50e50b47ea1afb1a134598b238, JS be7854c6ce44b34001f8e10ea0bf53ccc2eab18a2b101b08673dc4534ac3a41b. The two visits used live mode and sound=0. No failed requests, off-site requests or browser errors. No public deployment, hardware measurement or change to game code.

| Visit | Input packets used | After contact | Rules | Stereo samples | Draws incl. checks | Requests | Distinct |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ten | 282 | 0 | 620 | 23 | 69 | 121 | 120 |
| short | 258 | 6 | 523 | 14 | 34 | 121 | 120 |

The [checker](../../tools/lib/tree-xr-valve-check.mjs) compares every planned packet, controller origin, body step at packet boundaries, callback and observed room state against the saved run or a fresh independent replay. Six altered copies per visit were rejected: early dry floor, excess work, still hand, detached model, changed hearing time and clipped text. Only the original image of each draw sequence reaches the [picture maker](../../tools/lib/tree-xr-valve-stills.mjs).

- ten: 807a62ae2834cbb229c154272882e62e1a4440e42d8fe7c1723a5cdbd14ee794 (visit), f2803786393b0f5dddd8bcffe8404efcc09e3d2a7efa32bc731c79c859cdee55 (observations), 59d413437213d9063ceb8af12530c9094b9771207113b31cb7556e046e0e7d2d (controller packets).
- short: a5bf9396b763c377eed2559aaff93516da09fbb8f4698a19738cc1e80b27d16a (visit), 83506c29fa8ab4624742f050d6760eabe5294a656be09e838d0985e88749920f (observations), ca98c5a5cb609112f4a5f6d5f0705fa23da6b6d5b494d32cfc725f5c47160037 (controller packets).
- Immediate control: 90bffef264446fc78c165786d48fa9e6669e0c4db644299eca356896028b7911. Full visit check: 66d79160c2cdd6dc85d60497a4a7f90dcad6bc882737c42d9642e146fc176f55. Half-turn controls: 66e1a3cb78b843e71e66a786c3e430e18b64c209fac7adc20ff896570a18a6c5. Night builder's three routes: 61b66baf3069dc57fbb60d7c8b56233a8f58ae5a203032b66fc9588273ffd7ae. Six panel runs: cd2558632df5a72907a1572c71f3dfcd93385640929d4f366e44bb7069d9c6bd. Walk and repair input: f5ca1c3658489dc43269daaf6e1267cc490bf600dcc0096d312a5232958b30e0.
- Three chair crossings: 8844cfe2e9691997014c1f3816f0c144712c2c7038d98ec4ff58ba4c24014ae6. Two Hall responses: fed79ffe5f82111329d5f974fb537f18b9ed6e937befb01801e87f85966dcc86. Four office runs: f2d4684ec1ffb30b117ae4b6acc4a6a5925862dad0198fdb07dea84863360228. The first three were also checked separately with identical results.
- Winning commands: 20394590a1eb91bd827c25b977504a51740a7f5d580a6f78e4b5c74b361f8e1a. Movement: f145c2ae8e2e584c51f3c5b27ad463d54b8dc382ec3750b71558fd8d8e041d78. Rules: c63e96f0b24bce1a4decc4108abb0c189fc83a37cd559521e77e4e58438cd19c. Last trigger control: ce54c7181f1faa4b5debe12e681e423ff2542314ad0896f9f40e100512a8195a.
- Picture record c2be310334b73c96e05e9385b454ed9b16f52c626e54f12ed844e1bf7c978359. Local evidence list 583dbb939c4d17c2963a2fd1921eeddaacfb5dbb4a9ca3d4a7bc1b7e99564538. Timed nonzero exits through the status tick: 426valveProof (1), 426valveAngles (1). Retain failed checks with their corrections.

The first comparison stopped on packet 223. The replay uses the input quaternion directly; the headset emulator extracts and normalizes it from a Float32 viewer matrix. The checker now predicts each independently. The second comparison stopped on packet 263. At a half turn, two adjacent floating point values are farther apart than the original absolute tolerance. For yaw magnitudes from 128 to less than 256 degrees the check allows one representable step. All other yaw checks retain their prior bound. Both saved recordings passed without a new capture. No actor state, input or recorded value was changed.

R563: the cast helper reported free space below the reserve and parked without a cast change. This did not interrupt the mechanics work. Keep cast work and the quality clock on hold.

## Next playable step

Play the winning inputs in the existing game in an emulated headset. Start from the title, without loading a saved state. Compare the original 282 packets to the saved browser run instead of making another valve-only recording. Concentrate the new eye pairs on the four keys, the chairs and warning, the Statue and recorder, the restored tablet and the dawn report. Check the dark and late-trigger endings against the input controls. If the long sideways reach is impractical, test turning back to face the Statue with the stick and counter-turning the wrist after the repair. Keep the stationary version as the comparison. Signed-out play and physical Quest measurements are separate.
