# Which hand lifts the Plant room breaker?

Dec 20, 2026 · Lead 993 · Rough Phase 5 · [R483](../REQUESTS.md#L979)

MEASURED: both assignments worked in the Quest 3 emulator. With the flashlight in the right hand the game said “Lift the lever with your left hand (3.0 s)”. Moving the light to the left through Settings changed the instruction to “Lift the lever with your right hand (3.0 s)”. In both visits the guard restored power at 46 s, then slid into cover between the boilers.

## What the pictures show

Each row shows the complete left and right eyes, 640 × 640 apiece. The times are seconds on the game rules clock since Night 1 started, not elapsed browser time. The first row of 873 is the [older visit](lead-992-plant.md). All the others are new.

| Picture | What to look for | Seconds |
| --- | --- | --- |
| [873 · Which hand?](../../deliver/Horror%20VR%20Game%20-%20873%20-%20Breaker%20instruction%20before%20and%20after%20in%20both%20eyes%20of%20the%20Quest%20emulator%20-%201280x1400.jpg) | Same view at the same instant. The old instruction asked for a panel to open. The new one calls for a lift with the left hand. | 39.75, 39.75 |
| [874 · The left glove](../../deliver/Horror%20VR%20Game%20-%20874%20-%20Left%20glove%20holding%20still%20and%20lifting%20the%20breaker%20in%20emulated%20VR%20-%201280x1400.jpg) | With the light on the right, a still squeeze leaves 2.8 s. Raising the left hand takes the countdown to 1.5 s here. | 42.75, 44.5 |
| [875 · The right glove](../../deliver/Horror%20VR%20Game%20-%20875%20-%20Switching%20the%20flashlight%20to%20the%20left%20and%20lifting%20with%20the%20right%20glove%20in%20emulated%20VR%20-%201280x2100.jpg) | The beam now comes from the left. The instruction names the right hand before the grip, while stalled and during the lift. | 39.75, 42.75, 44.5 |
| [876 · After the lift](../../deliver/Horror%20VR%20Game%20-%20876%20-%20Power%20restored%20and%20the%20view%20from%20between%20the%20boilers%20after%20swapping%20hands%20in%20emulated%20VR%20-%201280x2100.jpg) | The light on the cabinet is green, Camera 1 has a clear repair list and the guard is looking out from cover with the flashlight off. | 46.5, 47, 52.75 |

MEASURED by inspection: both instructions fit above the exposed lever. The left version breaks between “left” and “hand”; the right version keeps “right hand” together. During the red pulse the glove blends into the handle. The green light stands out after the lift, but the tablet text is tiny at phone size. The grey edge at the entrance is still a placeholder. Inside the gap, a wall light and a strip of floor remain visible without the flashlight.

## What changed

The [old instruction](lead-992-plant.md#what-moves-the-lever) asked for a panel to be opened. The lever is already exposed. There is no door to swing and no button to press to start a separate panel action.

- The [headset table](../../src/game/input.js#L98) now names the hand that does not hold the flashlight. The [body](../../src/game/body.js#L140) uses that wording only for a job the hand repairs itself. The old timer still formats the seconds left. A table without a replacement keeps its usual sentence.
- The [headset guide](../../src/xr/HOW-TO-PLAY-IN-VR.md#L43) describes the lever and both assignments. The [prompt](../../tools/xrtest.mjs), [repair](../../tools/xrfix.mjs) and [hands](../../tools/xrhands.mjs) checks distinguish the two sentences. The separate [historical check](../../tools/lib/fault-hand.mjs#L234) reads its [original compiled night](../../FLOWS.md#the-twelve-repairs-and-their-effects-lead-934). Its expectations have not been relaxed.
- MEASURED: two game modules, one guide and three test programs changed in the paired commit. No change to the map, rules, controllers, lever travel, working distance, grip allowance, keyboard input or other rooms. The new package has a different script and HTML entry. Its other 128 files match the previous package byte for byte.

## A still squeeze and a lift

MEASURED: two new sessions started at the title on seed 32 with the same right-flashlight setting. The first started the night directly. In the second the controller opened Settings with Y, moved down five rows, used the trigger to change the flashlight hand once and closed with B. The 16 menu samples are separate from the night. The sticks stayed on the same physical sides. The squeeze and tablet button moved to the free hand.

In each visit the guard used the sticks to run the same 84 m through the Lobby, Great Hall and Service corridor to the Plant room and the boilers. Each visit recorded 160 batches, 3,166 movement steps and 212 rules readings. The game recorded the repair and the start of entry into cover at the same times in both visits. The player and Listener paths matched the control. No forced fault, player placement, teleport or manufactured pursuit.

| Rules time | Both visits |
| ---: | --- |
| 27 s | The breaker tripped. The tablet named the Plant room while the guard was in the Service corridor. |
| 31.25 s | The Listener woke. It stayed on patrol throughout the rest of this check. |
| 39.75 s | The exposed lever was down. The instruction showed the free hand and 3.0 s. |
| 40–42.75 s | The game credited 0.25 s at the first tick and no more during the three-second hold. The display rounded 2.75 s left to 2.8 s. |
| 43.25 s | Opening the hand and taking the handle again did not erase any work. |
| 43.5–46 s | Following the handle up earned eleven more quarter seconds. The repair event arrived at step 2,761. |
| 46.5–47 s | The handle was up and the instruction gone. The tablet read “Nothing broken right now.” |
| 50.5–51 s | No request at 199 mm. At 202 mm the edge stopped at 200 mm and sent one request. The guard remained outside until the game accepted the request at 51 s. |
| 52.25–52.75 s | The guard was hidden in H7. The fade cleared and the light was off. The game offered the exit. |

MEASURED: all 74 readings with the lever in focus in each visit had one instruction and the correct remaining time. Its projected corners stayed inside both eyes. For the right flashlight only, the controller poses and light matched the old visit. The table counts changed pixels in the lossless images, inside and outside the projected text rectangle. The bounds account for rounding of the recorded corners.

| Matched frame | Movement step | Left eye: inside / outside | Right eye: inside / outside |
| --- | ---: | ---: | ---: |
| Warning | 2396 | 6469 / 0 | 6480 / 0 |
| Still grip | 2579 | 6472 / 0 | 6482 / 0 |
| Lift | 2676 | 6431 / 0 | 6431 / 0 |

MEASURED: neither eye changed outside the instruction in any of these three comparisons. Moving the flashlight to the left changed the beam direction in 34 of the 212 rule inputs, so that visit is not a like-for-like pixel comparison. The remaining inputs to the rules, the event sequence and the actor paths matched.

## Other checks

MEASURED: the [input comparison](../../tools/lib/lever-prompt-cases.mjs) ran the actual body from each checkout against the same 12 jobs, eight input variants and three progress values. Six of 288 lines changed: only J1 with a working headset hand, for either flashlight side. The keyboard, a generic by-hand input, a custom table without a named hand and all eleven other repairs kept their old lines. A separate table swap on a single body kept the remaining work. This is a module test, not a mid-night Settings menu.

The Night owner's 26 examples passed against the isolated pair. The VR owner's fixture checks gave 23/23 and 68/68 on the updated readers, compared with 17/23 and 37/68 on the original ones. Those numbers count examples, not browser visits or passes of the complete XR suites.

MEASURED: the standard browser client started in Security with the flashlight on. The browser smoke suite passed live movement, autopilot, capture, four distinct stand-in views and ten rules-only stress nights. All three player profiles matched the previous balance report on 1,500 seeds each: 4.7%, 54.7% and 71.2% wins for careless, average and careful play. Five Film test pictures matched in ordinary order, reversed and on a new page, and matched the previous build. The Film test used the same local additions as the control. They were removed from the test package before the emulated visits. No new trailer render or change to the rules of the night.

MEASURED: the [negative checks](../../tools/lib/lever-prompt-test.mjs) rejected 87 altered records, including a false hand, a missing trigger in Settings, an extra button instruction, a countdown that kept running without motion, a stale tablet, clipped words, a duplicated eye and a false pursuit. Each change was undone and the original recordings checked again. UNKNOWN: legibility, comfort, reach and frame rate on a physical Quest 3. These visits ended in cover before the next alarm. They are not a full-night VR test.

## Reproduction record

[Commands for the saved and fresh comparisons](../../FLOWS.md#which-hand-lifts-the-breaker-in-vr). Run against the paired commit, not the later merge or records stamp. The browser logs, lossless frames, owner submissions and signed sharing copies remain local. The readers, picture recipe and inspected JPGs are in this repository.

MEASURED: Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, Meta Quest 3 profile, sound off. Each visit received 121 local responses with no failed or blocked requests or page errors. The installed six files matched the tested tree. The checks below use Git IDs for commits and trees, SHA-256 for files and recorded data.

| Item | Identifier |
| --- | --- |
| Records 315 | `08eedfbc32b34a7cac9163d68bc14c98f91ecb3a` |
| Night, wording | `eb42ef6ed522501b02a0e0f521e26b28fa150542` |
| VR 266, guide and headset prompts | `5b1ab0d215e7c963565a98b310b17e5bba25f99c` |
| VR 267, hand and repair readers | `684c65b69b99d186bd4a99adb1c3e88600409d7e` |
| Isolated pair and compiled game | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Merge on build | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Tree of both pair and merge | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| R482 control game | `2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d` |
| Game file manifest (130 files) | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Stick plan | `e9f6c287d1e202003e7552119dba88b3304b0419703f228625fa5415cbe6a52c` |
| Original visit | `bcaf4b357813c50cd486d351df5ad04c3a35ba80c7041e8a45c241243d7f8ecf` |
| Right flashlight | `9e53a71bb7a0a252247b9f79c9442d40f7573c1d9b4348c29eba79721b25d9d1` |
| Left flashlight | `de114e84ab127ff3438c37cbc33233ea368c8ec8f35282ffefd02b59d616cc34` |
| Two-visit report | `7bc767bb47445f410809416aab594b0c34b053d8bb4d6be61a35296dc86f2dc6` |
| Negative cases | `ed480ac525b4aabef92cd5b69141be1ae928211c0243b60be13b767eb565c21c` |
| Negative test log | `374602c811c89b759b2482fbc7e830878d674ac1410867017984488337852166` |
| Balance report | `db5d7f88f0e2edb308f8f1d46b0868982aef2ae35456ea908920b0197a938f2c` |
| Film test | `2f705101eea924089468bd7c093486909fa68d7ba9528fab9500400adf0fec28` |
| Picture record | `e552f850ced6fb6c9fe44cf419964a99126e85dc112393592401d6d17683e0fc` |
| Check after sharing | `04b853cf06b4427f4a6e22919a2459344aee6991027bf8e8abac2b55f06d7806` |
| Candidate checks | `c46854a8e173fe48aa59f64a2c56c9b6315a8d8d49a6c764c7954f498be27b42` |
| Merge checks | `10394e01f666085c42d4b1661d72428f06a5c9cab7828ca5adae3c603a75a6d8` |
| Installed checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |

## Next check

[R484](../REQUESTS.md#L981): continue the playable VR night beyond the first hiding spot. The [desktop route](lead-991-night.md) reached the tap in the Restrooms and then the middle stall. That is a comparison, not an outcome to impose on the headset.

- Start at the title on seed 32 with the default flashlight. Reuse the input plan, not a player snapshot. Match the first repair and entry into H7. Do not spend another set of pictures on that stretch.
- Stay in cover with the flashlight off. Read the next alert on the tablet. Follow the grip and moving edge on the way out, separating the request, rules acceptance and first free movement. Check the view after the fade and the flashlight state. No teleport or change to the night.
- If the next job is J12, go by stick to the Restrooms, turn the tap's actual handle with the free hand, check water and tablet, and try H23 if it is open. Keep any different alarm, interruption, closed stall or catch. Record what the guard can see of any encounter. Do not arrange a pursuit or call controller emulation a hardware test.
