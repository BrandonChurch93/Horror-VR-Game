# The view through the campaign tent

Dec 23, 10:50:45 AM MT · Job 482 · Lead 1100 · R635

MEASURED: The lower edge of the campaign tent now reveals more of the Listener when the guard leans down. Both lines of the exit instruction stayed inside each eye when the guard looked up 3°. This is a change to the Armour hall tent in VR only. The player still chooses where to look and when to leave. The Listener and Statue are still rough stand-ins.

## The lean

MEASURED: [1240, same lean before and after](../../deliver/Horror%20VR%20Game%20-%201240%20-%20Listener%20at%20the%20lower%20edge%20of%20the%20tent%20before%20and%20after%20in%20emulated%20VR%20-%201280x1400.jpg). At 670 s the guard had already repaired all three faults. The Listener was searching 2.20 m away by the game's measure. The head was 1.47 m high instead of 1.62 m, turned 42° right and tilted down 22°. The flashlight and tablet were off. In the lower picture, look immediately above the words for the pale part of the Listener that was behind the tent edge.

For each eye, count the pixels that change if the Listener alone is left out of the same draw. Strong means the sum of the three 8-bit colour channels changed by more than 90 in either direction. The test restores each layer and checks the original pixels. Each eye is 640 × 640. These are software comparisons between the installed gauntlet game and revision B, not comparisons with the hardware frame or a measurement of human recognition.

| Head pose at step 40201 | Original, left / right | B, left / right | Original strong | B strong |
| --- | ---: | ---: | ---: | ---: |
| Turn and look down 12° | 4,448 / 3,708 | 5,646 / 4,952 | 449 / 451 | 449 / 451 |
| Turn and look down 22° | 4,342 / 3,641 | 5,474 / 4,807 | 440 / 437 | 440 / 437 |
| Same 22° with the lean | 1,195 / 915 | 2,636 / 1,940 | 15 / 0 | 466 / 331 |

MEASURED: in that last view, the tent still obscured 5,365 / 6,032 pixels that the Listener would have affected with the tent and text removed. Previously the counts were 6,806 / 7,057. Removing the writing alone exposed no extra Listener pixels. The room and actor without the shell and words matched between versions. The improvement persisted on either side of that instant: at step 40186 the counts went from 926 / 712 to 1,786 / 1,392, and at 40216 from 1,123 / 819 to 2,552 / 1,980.

The level forward control on B recorded 9,078 / 9,586 changed pixels and 52.866 px of clearance to the instruction outline in each eye. No automatic camera correction, additional light or movement of a creature was used. UNKNOWN: how quickly a person wearing a Quest would recognize the threat in the dark. These tests do not close a visibility or creature-art fault.

## The exit instruction

MEASURED: [1241, looking up 3°](../../deliver/Horror%20VR%20Game%20-%201241%20-%20Tent%20exit%20instruction%20at%20three%20degrees%20up%20in%20the%20rejected%20and%20revised%20VR%20views%20-%201280x1400.jpg). The top row shows [why A was rejected](lead-1099-tent-view.md#why-trial-a-stays-out), not the old installed game. The bottom row shows B. The second line now fits. Checking only whether the game considered the board to fit would have missed A's failure.

| Version | Bottom clearance to the outline | Last row touched by text | Pixels changed on row 639, per eye |
| --- | ---: | ---: | ---: |
| Original | 46.472 px | 592 | 0 |
| Rejected A | −12.916 px | 639 | 137 |
| B | 23.106 px | 615 | 0 |

MEASURED: the clear opening now extends 0.30 m below the entry eye instead of 0.24554463615326727 m. The fade below that edge is 0.025 m instead of 0.046039619278737676 m. The exit instruction stays 0.01 m below the end of the fade. The top, width and orientation did not change. Of 23 hiding spots only H12 changed, and only 12 vertex heights, at indices 6–17. The alternate profiles matched. The VR owner changed [the opening](../../src/xr/hide.js) and [the H12 values](../../src/xr/numbers.js), not the lettering, inputs, game rules or lights.

## Two ways out

MEASURED: [1242, taking the edge and two different endings](../../deliver/Horror%20VR%20Game%20-%201242%20-%20Left%20grip%20at%20the%20tent%20and%20two%20endings%20after%20different%20throws%20in%20emulated%20VR%20-%201280x2100.jpg). These are two separate nights with the same late exit, not a catch followed by a win. From the title on seed 32, the player fixed the breaker at 46 s, the tap at 376 s and the Armour hall motion sensor at 618.75 s. The left glove held N16 at steps 39315–39337 and released it at 39338. The two gauntlet impacts at 656.5 s were 47 cm apart.

| Landing | Listener behaviour | Leave at 660.75 s | Leave at 673.75 s | Stay hidden |
| --- | --- | --- | --- | --- |
| Short, 12.83 / 24.43 | Patrol | Dawn | Dawn | Dawn |
| Longer, 13.30 / 24.43 | Hunt at 656.5, search at 661.25, patrol at 671.25 s | Statue catch | Statue catch | Dawn |

MEASURED: at the earlier and later exits, a fresh left grip and a 150 mm pull led to one use request. The previous sample at 142.2 mm had not completed it. Neither the edge nor the glove overlapped the exit writing in the tested grip views on either throw. On the two longer-throw exits, the Statue hunted at 689 s and caught the guard at 689.25 s. The win occurred at 719.75 s. The opening changed neither result. These examples do not establish a universal time to leave or a hearing radius.

## Verification

MEASURED: [replay instructions](../../FLOWS.md#replay-the-revised-campaign-tent). The game before this change was 0fe7027ddb402b59319026cbae620dfb37071670, package 135db8ab3ed7c05e6953733c73dde417098fecb91f81295b285ec75fa9768fe2. The records parent was 022d7bc566700bdc13969dfba0894198d11f0f5d. VR owner 075997f22ce8402d327b59fd47385b4b45c01bb0 and the tested merge 46d67550277a7f33e9eecbebb8d0db305c8731e0 have tree c729876fb021b647968c5d2e8908fafc600ba65c. Package 866698b407787bd4c0167ee4e04d204723e90c8b42f6f6a9e547c7f17a754fbb, script f444da80680f413ee2276965b9d8425464b01562a4adec719ef5ebf68b5d861c. Of 133 package entries, the JavaScript and referring HTML changed. The other 131 matched byte for byte.

- Ten paired title-to-title replays per version: 13,710 observed packets, 28,556 rule callbacks, 330 stereo samples. All 178 exterior samples matched. The 152 changed samples were inside H12. The rule timeline, inputs, creature tracks, sound requests, repairs and endings matched within every pair. The 30 diagnostic groups per version are not extra live pictures.
- The separate 3° pair had 1,387 packets and 21 live stereo samples per version. Its 13 exterior samples matched. The ten eye checks include extra layer readings for the level view and both short-throw exits. Those three runs reproduced the original control sequences and live displays. There is no claim about unsampled frames.
- The gate, 339 hand checks, 18 XR board checks, five Film frames forward, reversed and on fresh pages, keyboard smoke test and local compiled client passed. Across 1,500 simulated nights per style, the win rates were 4.7%, 54.7% and 71.2%, unchanged from Round 15. All 600 frozen comparisons matched. These checks cover behaviour, not final art, comfort or physical headset speed.

| Route | Packets | Rule callbacks | Changed / stereo | Original visit SHA-256 | B visit SHA-256 |
| --- | ---: | ---: | ---: | --- | --- |
| brief | 1,387 | 2,880 | 20 / 35 | f0b501dc50c05e0eea11965591a0bf6ce65e8c083340b605bd53aa16530c6b22 | a775ba23994f57b03e44bbe601563516d997adb60809c3524be58b0fa73ea19e |
| down | 1,387 | 2,880 | 20 / 35 | 5c5d53d1c1cad0e8f33a96ca56cc96451f51412c4101328dfbb20d7f8e940216 | 5a250431c4b9e8d49c850869585e9e1ab6e5d797ffa0d0c1ee9e412ba907fe87 |
| lean | 1,387 | 2,880 | 20 / 35 | d56189e4aa8a8d27a24df34cbb319c6274e774f11a213eb9e71b4f3f9634d193 | 0f3e6fb84263f44eb655102946d2495561583d0cba7c5a3eb08616dd2a65747a |
| ahead | 1,387 | 2,880 | 20 / 35 | f71e5c9cb72642281da7d9fb2aff10faea498a7e1139bf0574236b78345c859e | c30d863e30af0ba9002172a989223de95f0427c648caee5247802fd21188cb93 |
| short | 1,387 | 2,880 | 20 / 35 | c405976c0f4034fd662ced505b8b89247fc403237ea7bff5aa5e8df3686d8a59 | 577979a0914ff05bc6eb115b3cda40eafec2f7fbac23bdc13dd432c43ec6097c |
| quiet | 1,387 | 2,880 | 20 / 35 | 0d49449f1b6eb39278645d277cc1e89f6856bf40b0767e87189dba6a1b34f7c6 | 320bd1802f1600f7dfa85628a6c7d49c4d300060dc4336bf236a4785ba1d2120 |
| before | 1,330 | 2,758 | 8 / 31 | b60b352e246e2a5479b7d3dea44a9aaba895f0f0e9d845fcd7e99c291aef5b75 | 6b1adbf69ec689573d4ce3080772108109eaa29757f259956038826ba801fc7f |
| after | 1,330 | 2,758 | 8 / 31 | db392dd9668aa430d3ef3acd9285a5284630502a8c64af75e61ecc3c3c969321 | 6973d880860f61189c83b4997de27adc187b9909ec425a58618f5170485775da |
| soon | 1,364 | 2,880 | 8 / 29 | e12461bf22031b731162847fcd8cfef67e2a2497d68cbe07b148d318ab11a801 | 4bae4cf7d54a24720474ee7b0d7ae0bfadcba9823188d61db3e361843328a92e |
| late | 1,364 | 2,880 | 8 / 29 | 6fa65445728a786f103b062c9b790eda96681dc223aed58b6ba608079bbe4c85 | 611f28431eafe4287bcf73dd4ab6cdff9541ae7de284baf5d9ba51addba35d65 |

MEASURED: ten pairs bd5029aa2b4113c88b86fe6b8aa6a333d0ee931004b6ed6f7b03715c5484f773. Eye checks a5e22687482e10eaa9938d63098003bb1e7c2fa501b9220bba6551d2fc54125a. Upward glance bb65befdd50d8bc1fd65b6d812a0450dca0dd9e84e823e5d3e4242f7ec204c3d, visits stock efa96f44efd791b0679e2bfffc48dd62c64e04edcb1ddaa1ccb09564084845b6, trial f1f2fe3d6c33d78db43a29da448e7ac7136accfaeef1ddc53505eb43be8b8cef. Picture record cfc1367a9dd9f36287e94a5a37d788d2c6dac4b1743f4d0449e606254e35c5a5. Seven full stereo views and the separate hardware frame were checked against their recordings. The four JPEGs were inspected in full before sending. Their transmitted pixels matched the originals. The attached Preview 06 is the earlier silent desktop cut, not footage of this revision. It flashes at 13–14.5 s.

## Cloud frame

MEASURED: [1243, cloud frame and fourfold detail](../../deliver/Horror%20VR%20Game%20-%201243%20-%20Listener%20and%20exit%20words%20from%20the%20cloud%20GPU%20in%20emulated%20VR%20with%20a%20fourfold%20detail%20-%201280x1400.jpg). The managed browser rendered the revised game with Chromium 140.0.7339.16, WebGL2 and ANGLE Vulkan on one NVIDIA Tesla T4. Both the test and game contexts identified the card. The readback was the normal two-eye picture at step 40201, 670 s, during the search in H12. Each lower detail repeats the original pixels of a 160 × 160 crop without brightening. The replay reached dawn with 1,387 packets, 2,880 rule callbacks, no reported browser or GL errors and no context losses. The retrieved PNG and receipt were verified and the app was stopped.

- App ap-iZvQulaJmTmHTRxWlk6PmZ, call fc-01MAHZK5809VXHJBXVJS8MKDYZ, volume horror-vr-h12-482.
- /46d67550277a7f33e9eecbebb8d0db305c8731e0/receipt.json · SHA-256 636db3fb39434534f925f902616bad18feb2cc85502d1972e10cf83b16b259f3
- /46d67550277a7f33e9eecbebb8d0db305c8731e0/tent.png · SHA-256 36154b972c0a5075e53907daf7c0958b50a1036a821cf41b11348deec8755a1a
- Decoded RGB · SHA-256 7583d4fbc10dbf41d9504b908474123c5b5be363903665e86a9a441677762b12

This is one verified hardware frame, not a frame-rate measurement, a physical Quest session, a 4K test or a film render. Follow [the cloud-only instruction](../addenda/03-cloud-only.md). The [signed-out Quest check](lead-1035-window.md#quest-playtest) is separate. Nothing was deployed.

## Next playable step

MEASURED: [the map](../../data/map.json#L3336) names N17 a shield leaning on the wall and gives it no throw. Its [placement](../../data/props.json#L481) still uses [the shared pail](../../pipeline/blender/loose.py#L83). The [gauntlet exception](../../pipeline/blender/loose.py#L486) does not cover it.

R636: build the shield that can give away the guard in the Armour hall. The map calls N17 a shield leaning on the wall, but the shared clang model is a pail. Have the Play owner give just N17 a rough shield, with a supported resting pose and a distinct fallen pose. Match a run close past it to one that knocks it down. Check floor and wall contact, the sound request, the real creature response and whether the player can keep running to cover, on desktop and in both emulated eyes. Keep N16, the remaining pails, body collision, sound reach, patrols, lighting and controls unchanged. No staged enemy or new pickup. Keep R506 separate. No third local tent trial, quality restart, public release, paid sound or film review.
