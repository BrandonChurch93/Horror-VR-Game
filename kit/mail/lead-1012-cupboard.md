# R496 · A close call at the cleaner's cupboard

Dec 20, 2026, 7:33:01 PM MT. Rough Phase 5. [How to run the checks](../../FLOWS.md#test-the-cupboard-escape-in-emulated-vr). [Game tested](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5a361b7c0e15edb5725749595380cab385f6b748). No change to the game, its art, its sounds or its lighting.

MEASURED: in one run the guard gets the door closed and watches the Listener search outside. In the other, the same hand starts one movement step later. The Listener hears the door and catches the guard inside it. This is a timing boundary in a particular chase, not a rule that a late guard is always caught. The earlier run is not a win: we stopped watching at 43.75 seconds.

## What changed the outcome

Both runs started at the title, seed 1. In the Loading dock the left hand takes N3, represented by one jar although the game calls it a crate of empty bottles. The throw breaks at 32.75 seconds and draws the Listener. The guard leaves at 33 seconds, sprints 2 m through the doorway and 4.4 m along the Service corridor to H8. The sprint, not the jar, tells the Listener where the guard is. It hears the last running step at 34.75 seconds.

The first 129 input records match through the arrival at step 2076, excluding picture counters. The first 141 rules updates also match. The guard then waits 29 or 30 steps before making the same 25-sample reach, squeeze and pull. The game moves the body 60 times a second but reads the hiding request once every 15 steps. The later pull just misses a read, so the door closes a quarter second later.

| Run | Wait (steps) | Grip step | Pull step | Entry starts | Entry ends | Hearing path | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| early | 29 | 2118 | 2130 | 35.50 s | 36.75 s | 3.91 m | Hidden through 43.75 s |
| late | 30 | 2119 | 2131 | 35.75 s | 37.00 s | 1.61 m | Caught inside |

At entry, hearing uses the path from the Listener's previous navigation node to the cupboard. The quiet entry carries 2.50 m. At 36.75 seconds the path was 3.91 m, out of range. At 37 seconds it was 1.61 m, in range. After the Listener moved at 37 seconds both guards were inside, the two positions matched and the distance was about 14 cm. Only the later entry was heard. In that run the last two events on the same update were hiding and getting caught. In the earlier run the Listener started searching at 37.25 seconds.

MEASURED: the game requested nearby music at 33 seconds and one warning sting and hunt start at 33.25 seconds, 3.75 seconds before the late catch. The first hunt in these two runs follows a decoy ([R441](lead-1010-listener.md)). The held-jar comparison starts from patrol and uses the usual warning timer. Both paths request the cues. These runs were muted. UNKNOWN: when or whether someone would hear them on a headset. The [R446 sprint timing](lead-1011-stride.md) was left intact.

## What the guard sees

- [937 · throw and sprint](../../deliver/Horror%20VR%20Game%20-%20937%20-%20Taking%20the%20jar%2C%20throwing%20it%20and%20sprinting%20for%20the%20cupboard%20in%20emulated%20VR%20-%201280x2100.jpg). The jar in hand, in flight and the turn down the corridor.
- [938 · inside in time](../../deliver/Horror%20VR%20Game%20-%20938%20-%20Pulling%20the%20cupboard%20open%20and%20watching%20the%20Listener%20stand-in%20search%20in%20emulated%20VR%20-%201280x2100.jpg). Pull at step 2130, first recorded view from cover and the search. The creature appears low in the opening, not centred on the player.
- [939 · caught inside](../../deliver/Horror%20VR%20Game%20-%20939%20-%20Pulling%20one%20step%20later%20and%20getting%20caught%20inside%20the%20cupboard%20in%20emulated%20VR%20-%201280x2100.jpg). Pull at 2131, the catch at 37 seconds and the lunge 0.30 seconds into the catch. The smooth head and block ears are a stand-in, not the approved Listener.

Each row is the entire pair of 320 × 320 eyes, enlarged twice with no change to the light. The captions are outside the game. The attached [silent Preview 06](lead-991-night.md#preview-06) is a different, earlier night. It contains flashes at 13–14.5 seconds. No new film cut.

MEASURED: removing just the Listener at a held instant and putting it back did not change a single pixel in the 14 early or 8 late approach samples. Two of those samples precede its wake. A second check reproduced the moving figure, matched the recorded head projections for 42 individual eyes including a positive control, and tested the whole figure against 11,240 fixed opaque triangles in the Loading dock, Service corridor and Storage.

| Camera check, 20 awake approach samples | Outside both eyes | Dock plaster | Corridor plaster | Cupboard wood | Clear rays to the figure |
| --- | --- | --- | --- | --- | --- |
| Recorded gaze | 7 | 5 | 0 | 8 | 0 of 15,082 |
| Optical comparison aimed at the head | 0 | 5 | 3 | 12 | 0 of 13,957 |

The eight wood obstructions in the recorded views fall on the front of the cleaner's cupboard, not a distant wall. At the earlier pull alone the door blocked 950 rays on the left and 960 on the right. In the first sampled view from inside, step 2206, 1,924 left and 1,961 right reached the figure without crossing those surfaces. This positive control agrees with the visible ears and head in picture 938. It does not prove every ray survives the hiding mask. The comparison changes the optical axis about the same head position in a calculation only. It does not steer the guard, open the door or provide a new playable angle.

## The entry cut

All four early and five late sampled entry views were black. The game [holds a cut over entry and rig changes](../../src/xr/index.js#L297) and [switches off the flashlight on the next hidden input read](../../src/xr/input.js#L318). The first picture after each entry grouped 15 movement steps into one display update. Both still showed the torch on and the fade about one sixth black. Do not use those pictures to infer the length of a flash or the first visible frame in ordinary play.

- Earlier: six of ten hidden samples changed in both eyes with the figure omitted. Four met the two-eye head contrast check: 36.75, 38, 38.50 and 43.75 seconds. The flashlight was off on all later hidden packets. The other six are not evidence of a fully visible creature disappearing in the dark.
- Later: the first sampled sighting was already catch step 0. The ten sampled lit catch views passed the same check. Steps 85, 120 and 179 were black. Step 180 showed the title and the loss report.
- The instruction board extended beyond the eye boundary at two unsampled instants in each turn before the grip. The board was absent during the black cut at step 2146 in the late run. Neither observation proves a word was clipped. Keep [R495](lead-1009-van-entry.md) separate.

## Controls and limits

MEASURED: 130 title-start game simulations, 301,225 body steps, 20,175 rules updates and 100 catches. They test the inputs, not the odds of surviving. The two emulated browser visits verify specific cases and are not additional simulations in that total.

- With the early throw and sprint, waits of 0–14 steps closed the cupboard at 36.50 seconds. Waits of 15–29 closed it at 36.75. Both groups remained hidden through the last observation. At 30–44 the guard was caught inside at 37. At 45–60 the guard was caught getting in. All 61 matching open-hand controls ended outside at 37.
- With no wait and the early departure, keeping the jar led to a catch during entry at 35.75 seconds, or outside at 35.50 without the pull. Leaving instead at 35.50 led to a catch at 37.25 with the throw or 37.50 without it, with or without attempting the pull. The two zero-wait thrown controls already count in the sweep.
- In two separate comparisons a nominal 200 mm controller displacement read 0.19999999300034155 m and produced no pull. For both chosen runs the final hand sample went 1 mm farther, reaching the game's existing 0.20 m limit. No threshold was changed.
- The [original dock comparison](../../tools/lib/dock-handoff-delay-read.mjs) still rejects the beam axis. The cupboard reader permits only eleven named numeric fields with small measured differences. All other keys, choices, warnings, paths and outcomes must agree. Both full rules traces are fixed independently. The control test rejected 74 altered copies and preserved both originals.

## Next playable check

STATED: the guard should be able to see an enemy in view, run with the sticks and hide by hand. [R497](../REQUESTS.md#L1030): test the transition one movement step per displayed frame, with the same route and a matched no-catch control. Separate last clear approach, black cover, turn, light switch, first legible view, catch onset and title. Try an approach that actually clears the cupboard edge under ordinary movement, rather than aiming through the wood. Check the warning against the available response time. Preserve cover, darkness level 3, the listener's hearing, player control and the safety cut. No forced turn toward the enemy or staged pursuit.

UNKNOWN: real headset visibility, speed and comfort. The controls do not clear all of QA 14, QA 16 or QA 17, constitute a human playthrough, close the phase or start quality review.

## Verification and recovery

MEASURED: Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, Quest 3 emulation, Quest graphics, right flashlight, sound off. Each run received 121 local responses for 120 distinct files in the same 130-file package. Early: 179 records, 176 rules updates, 28 stereo checkpoints, 84 saved frames. Late: 166 records through the catch and 13 afterward, 149 rules updates, 27 stereo checkpoints, 73 saved frames. The 51 omission comparisons each restored the original pixels. The final three black views and title were separate single frames.

The [reproduction steps](../../FLOWS.md#test-the-cupboard-escape-in-emulated-vr) use the committed test code. The compressed visits and lossless image differences are local, not in the repository. Keep the two original folders, picture masters, sent copies, digest list, read-only observations, logs and previous stores. Verify their hashes before reuse. Do not overwrite a closed visit or run it again for a prettier ending.

| Item | Identifier |
| --- | --- |
| Base build | `e9dd4eca12f2a3175c87a70d492b18791649a825` |
| Base tree | `c414a11affee15a101042f073b2acb2fb6d5e1fc` |
| Game | `5a361b7c0e15edb5725749595380cab385f6b748` |
| Game tree | `578780cb7fd2340a0c6a064c8352b0f2829f4577` |
| Compiled package | `264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f` |
| Game script | `5f6d697a0515f39cc3515c2c3ff8a1033ca71431fe8ad2a1935a7b65a9aec2c1` |
| HTML | `015c0f34ec17025dec5d9669a94de18bc7f3032e693a031a09a62fcb4868d5a7` |
| All simulations | `c4e764bc60135dc0552b95ae8c5cf58f32a24db3cab93c87401d85e132d7a1d5` |
| Shared approach | `6a2e519f7f728f7b47737483eb8721c0f2bce039184c6d1c899ba23edab80ab4` |
| Input prefix | `60b2067998ebcac157fc749c7765f482917ea177ca74eba10b8d5b3f97c01ee9` |
| Shared updates | `db910fc9364f6e402b394c67869c92f35b73322b4cb2f9d2a4182874f3133920` |
| Matched grip motion | `238cfed82dd323161cacc87a4d01a28b3dddb96c9de71f2853f53525915e153a` |
| Original controls | `90b1810639b1c51aca289edb443b607b04dd67f889bce54c8478c8c4d9f305aa` |
| early inputs | `cebc947adb833e7454c43c2095c934eddf6e2ae04514bd11580c477873731f01` |
| early visit | `d8c1db21d9e508b4640d373b39b12b9b66a6c9a9251a68f570464d48cda518fb` |
| early observations | `3e422dcb1e629b22d70101c7c1df105c22e42041450bed7c4191bdef3ec0f324` |
| early reference | `8170812b3eb13c45e6eff7c654e65424f5284bff0e8af4ff8c684a5225b43111` |
| early recorded trace | `89542f7bca827a835757321c5d8821ec166e831ddc888e9052f8fa670cd3b4ce` |
| early eyes | `74066625b37cd5b7284d1b3bf902261698ad965ec1282460e42baa135bb78b3f` |
| early sight lines | `c6d083995088d8dbc7ce461c01bb1e6deced83b7b90d0ac7b44bbaea1199696f` |
| late inputs | `a2b6a17041422c36bfa54648bac04236da027517f7668644123c5d2fd1a8257c` |
| late visit | `e8da36e1d047240af5b41764b2f7265e38ca3424ddfe652522e5daa349db2ef3` |
| late observations | `e26c16902b340140dfee6afab713e66e456fe044a57d5869b7e2b411e6381763` |
| late reference | `1a1bc31effd6a98e449fa9113597a673f3f6c6f8cede4f4d584d73cdb7deed1a` |
| late recorded trace | `c0d34998ac7e2e0f51db89231aa1cf90dbf43f2c41da6e8e194a91fdb8fd3f39` |
| late eyes | `cd5e6b9a6a82d86a9ef4ab5566cde946b24d2f03fa0b4cdf3a3a1ad189df122a` |
| late sight lines | `7a61f7b40b0a7b0bdf7e1d57480dfb93f80082bb493a9455cc1b11a514ac9df8` |
| 394prior | `a62028c4557b60001c7c08b8dafb289d7c5171ad6fd43ac8242031ea5f91817a` |
| 394reference | `90be6fbe930301cada6ba450f48b1c64d7706a1d245f2208c1385c9de27e0d2a` |
| 394sweep | `34975c1510527c8ba967d16f0e2061e84e065e47f089c629f5cbfacd683f8336` |
| 394plan | `541b4dd7cc6842ade21130cbae0436fc34603082b31d2b0e5f930ad185e8b58f` |
| 394xrEarly | `54b0b79e7414c559297a09a0117bdabdbf776ccc91b8794c1d9e34ab2b7be02e` |
| 394xrLate | `f1d20b55b3c609600b16ea63a7c083ba6a072aa8da5bb3c9c5536adbd28777e0` |
| 394paired | `481a8043e8346109ac9e2af61586028af25f5bb61f418ee14e15afbe447fcff0` |
| 394controlsFinal | `4f4d472d9ae0746b31842575d4a97c9c94dddc0d44914f941a0b712315010e2e` |
| 394front | `b0c6ad23bcc6e0a61fbf613d195ed9f7386b3a8582770468334dea828c9d64d7` |
| 394rebuild | `21e055faf5017f3233a3e28901f5a6d60a8e529919dd9819c0b228195bcb3792` |
| 394sent | `1709bf28506691d73344d3a8246e95d439894d0cdf36a8c7d4c93dc8eb6cf774` |
| 394previewProof | `b4efb44ed99f7b4975228b18e772120d7909c51aa296314cb1ae19c2340cdfaf` |
| Earlier verification | `190b8e44e0e79c8d0b0aa6c467e7eeb93c8e49496b086c142ad54f30bb1d0aef` |
| Game verification | `f7ceb016cdfb44dc91fe25639defae2cc441d3e3a4af0d17ef30fc81ee98f4d1` |
| Picture summary | `5ce4e39125bd5fb2753b46ad9c95350fe8fb19a8ec7518b83c1bcabeeca5c536` |
| Preview record | `2e646477f38c62d89bb1596b6783041db5644eb6a94c32224314889baa8b32b6` |
| Verification list | `8f3b7df7bec698e689d6c23746e1e11590087b006c1b9d956d331d90dffe8e63` |
