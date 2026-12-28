# When the controller stops reporting a hand

Lead 1047 · Dec 21, 2026, 7:55:04 PM MT · Job 429 · Records 370

MEASURED in emulated VR: a finger held 30 mm off the recorder could earn repair time. The game now pauses the timer if the controller stops reporting its grip position, even when it is still pointing. It keeps the time the player already earned. The [Statue visibility test](#where-the-statue-goes-dark) still fails on the approach, at the office and during the catch. No change to lighting.

## What the player sees

- [1054 · Approach in the Lobby](../../deliver/Horror%20VR%20Game%20-%201054%20-%20Statue%20stand-in%20on%20the%20Lobby%20approach%20and%20an%20enlarged%20contrast%20map%20in%20emulated%20VR%20-%201280x2100.jpg). The flashlight is off. The middle row is a 2× diagnostic crop, not a brighter view in the game. The bottom row is seven simulation steps later with the beam on.
- [1055 · Turning at the office](../../deliver/Horror%20VR%20Game%20-%201055%20-%20Two%20flashlight%20angles%20and%20the%20Statue%20behind%20the%20office%20doorway%20in%20emulated%20VR%20-%201280x2100.jpg). Same step and head position, with the right wrist held to the side or turned back. The middle row separates exposed parts in blue from those behind the doorway in red.
- [1056 · Catch](../../deliver/Horror%20VR%20Game%20-%201056%20-%20The%20Statue%20lunge%20and%20both%20eyes%20during%20the%20flashlight%20flicker%20in%20emulated%20VR%20-%201280x2100.jpg). The top two rows are 0.10 and 0.30 seconds into the lunge. The bottom map marks squares of contrast in amber. At the second instant the left eye has none.
- [1057 · Restart button](../../deliver/Horror%20VR%20Game%20-%201057%20-%20Recorder%20tracking%20loss%20before%20and%20after%20the%20fix%20and%20a%20pause%20halfway%20in%20emulated%20VR%20-%201280x2100.jpg). The first two rows show the same input on the old and new versions. Only the old timer advances. The last row shows the new timer paused with four seconds of work saved.

MEASURED: 12 rows, nine game views and three separately labeled test maps. Each ordinary view uses the two saved 640 × 640 eyes without a brightness change. No game text was redrawn. Captions sit outside the game image. Both full-size originals and the detached copies were checked against their recorded pixels. The existing [Preview 06](lead-991-night.md#preview-06) is a silent desktop edit, not footage of the tracking fix. Flashing lights at 13–14.5 s.

## Keeping a repair honest

MEASURED: the left controller's grip position disappeared while its aiming ray, buttons and stick continued reporting. Substituting the ray's origin displaced the inferred fingertip by 41.001 mm along the button axis in this pose. A 30 mm gap became 11.001 mm of inward travel. The minimum to press is 6 mm. The second dropout turned an 8 mm press into 49.001 mm. Neither reading was a tracked fingertip.

The [input reader](../../src/xr/input.js#L145) now identifies the missing grip pose and [passes the flag to the repair hand](../../src/xr/input.js#L342). The [button test](../../src/xr/fix.js#L902) treats that fingertip as absent. It does not discard the controller, move the player, change the right-hand light or cancel a partly completed job. Devices that do not advertise a grip space keep their original behavior. This is a contact fix, not a general fix for the glove's drawn position during tracking loss.

### A complete night with two interruptions

In each version an emulated Quest ran the same title-to-dawn sequence. The [test driver](../../tools/lib/tree-xr-gap-live.mjs) returned no pose for the left grip on inputs 963 and 980, leaving the target ray and all other inputs live. The controller positions at those two instants match the immediately preceding positions. Input 996 holds the press one interval longer than the earlier uninterrupted reference. Nothing sets a repair, a player position, a creature state or a result directly.

The middle columns show seconds of work credited in the eight-second repair, not seconds remaining. The last column is contact reported after the update: the button releases on completion.

| Input | Night time (s) | Left grip | Old work (s) | New work (s) | New contact |
| ---: | ---: | --- | ---: | ---: | --- |
| 962 | 616.75 | tracked | 0.00 | 0.00 | no |
| 963 | 617.00 | missing | 0.25 | 0.00 | no |
| 964 | 617.25 | tracked | 0.50 | 0.25 | yes |
| 979 | 621.00 | tracked | 4.25 | 4.00 | yes |
| 980 | 621.25 | missing | 4.50 | 4.00 | no |
| 981 | 621.50 | tracked | 4.75 | 4.25 | yes |
| 994 | 624.75 | tracked | 8.00 | 7.50 | yes |
| 995 | 625.00 | tracked | 8.00 | 7.75 | yes |
| 996 | 625.25 | tracked | 8.00 | 8.00 | no |
| 997 | 625.50 | tracked | 8.00 | 8.00 | no |
| 1004 | 626.25 | tracked | 8.00 | 8.00 | no |

MEASURED: the first valid quarter-second now arrives at 617.25 s. At 621.25 s the lost reading leaves 4.00 s on the clock, not 4.50 s of completed work. The next tracked contact advances normally. The repair completes at 625.25 s instead of 624.75 s, with exactly 32 valid intervals. Camera 1 shows the Lobby and no outstanding faults at 626.25 s. The recorded title reports a win in both visits, with the pipe, motion sensor and recorder fixed, one hide and zero bumps.

The original and corrected visits agree on raw hand inputs, the route, the final report and 443 rules updates with the Statue held by the beam. Seven stereo pairs changed: hover, contact, half, missing, back, early, remaining. Seven matched exactly: above, finish, lift, feed, turn, end, report. In particular the restored camera, turn, end and report are identical. Identical endings do not excuse the false press.

### Both hands and nine buttons

MEASURED: the [mounted-button check](../../tools/lib/tree-xr-gap-keys.mjs) tested both controller assignments on the Workshop reset, Loading dock hoist, four Armour hall keys, two Lobby fire controls and recorder restart. This isolated check holds the repair stage constant. It is not 252 full playthroughs.

- Nine buttons × two hands × 14 inputs gave 252 readings per version. Three cases per hand and button changed: a hover with no grip position and two missing readings during a press. All 54 stopped counting. The other 198 matched, including the 5 mm near miss, the 8 mm press, return of tracking, a lost ray, and a device without a grip space.
- The [night simulation](../../tools/lib/tree-xr-gap-check.mjs) compared 23 input sequences per version. The same 16 stayed unchanged. The seven affected sequences were drift, edge, free, grip, jump, repair, single. In the full-length hover and shallow-contact tests with no grip readings, the old game accepted all 32 intervals and awarded dawn. The new one accepted zero and reported unfinished work. A player who makes up a missing interval can still win.
- The [browser verifier](../../tools/lib/tree-xr-gap-verify.mjs) checks each package against its own input reader and replay. Each visit has 1,110 game inputs plus 10 closing observations, 43,186 movement steps, 2,880 rules updates and 14 saved stereo samples. There were 121 requests for 120 distinct files in each visit. No failed or blocked request, page error or interruption. These samples are not a frame-rate test or a continuously drawn headset run.

## Where the Statue goes dark

MEASURED from the [retained recordings](lead-1046-cue.md#the-lobby-at-one-pose), not a new lighting render. The first view is a real unlit approach. The player switches on at input 879. Input 880 also has an extra diagnostic draw with just the beam omitted. Only the two 880 rows compare the light at exactly one pose. The later fixed-wrist and turning-wrist views at 1010 have matching projected geometry and backgrounds.

The [original contrast test](../../tools/lib/xr-booth-meter.mjs) compares each eye with the Statue drawn and removed, then verifies restoration. It counts aligned 4 × 4 squares with a change in mean luminance greater than 12. Each eye needs at least 12 such squares and a mean change of at least 16. The following pairs are left / right. “Exposed” and “covered” are projected Statue pixels from the separate architecture test. They are not the contrast counts.

| View | Input | Step | Contrast squares | Mean change | Exposed | Covered | Both eyes pass |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| press approach | 878 | 36547 | 8 / 7 | 26.3 / 28.4 | 3,121 / 3,178 | 0 / 0 | no |
| center beam-on | 880 | 36554 | 401 / 372 | 75.5 / 74.9 | 4,662 / 4,669 | 0 / 0 | yes |
| center dark-lobby | 880 | 36554 | 7 / 6 | 28.3 / 31.4 | 4,662 / 4,669 | 0 / 0 | no |
| center last-safe | 1010 | 37616 | 857 / 1,225 | 59.9 / 70.6 | 17,008 / 23,638 | 638 / 1,448 | yes |
| center stopped | 1011 | 37621 | 2,078 / 2,341 | 58.6 / 57.9 | 39,458 / 45,935 | 4,132 / 3,903 | yes |
| center at-target | 1016 | 37646 | 1,711 / 1,604 | 49.8 / 49.8 | 27,865 / 27,566 | 1,819 / 1,898 | yes |
| center straight | 1017 | 37706 | 1,691 / 1,641 | 52.8 / 51.5 | 27,756 / 27,487 | 1,809 / 1,890 | yes |
| fixed last-safe | 1010 | 37616 | 0 / 0 | 0.0 / 0.0 | 17,008 / 23,638 | 638 / 1,448 | no |
| fixed caught | 1011 | 37621 | 700 / 653 | 50.7 / 57.8 | 42,472 / 50,544 | 5,712 / 5,839 | yes |
| fixed lunge | 1012 | 37621 | 272 / 491 | 43.8 / 41.0 | 22,266 / 32,465 | 16,531 / 5,845 | yes |
| fixed impact | 1014 | 37621 | 0 / 25 | 0.0 / 16.3 | 29,382 / 38,991 | 17,541 / 7,894 | no |

- Approach: no projected part was behind the modeled walls. The backdrop was Lobby plaster and floor. Only the head produced qualifying squares with the beam off. Neither eye passed at any of the 16 grid origins. In the beam-omitted control all 4,662 / 4,669 projected backdrop samples were at the Play light minimum. More exposure for the whole room is not the chosen fix.
- Office: at 626.75 s the top of the doorway covers 638 / 1,448 projected head pixels. It leaves 17,008 / 23,638 figure pixels exposed. The same geometry yields 0 / 0 qualifying squares with a sideways wrist and 857 / 1,225 as the wrist turns back. The lintel alone does not explain the loss. The fixed wrist leads to a catch at 627 s. Turning back holds the Statue and reaches dawn.
- Catch: six steps into the lunge both eyes pass. At step 18 the flashlight flickers off. The left eye has zero qualifying squares. The right has 25, all darker than the background: nine on the body, thirteen on the arms and three crossing both. None comes from the bronze head. This is not a successful two-eye view.

The [pose reconstruction](../../tools/lib/tree-xr-bay-poses.mjs) matched 20 eye projections. The [architecture check](../../tools/lib/tree-xr-bay-room.mjs) uses 14,386 triangles in the office, Lobby, Restrooms and Paintings plus 316 grey-box triangles, including the two exit panes. It traced 588,094 rays with 862 independent checks. This is a model of static surfaces, not the GPU depth buffer. It excludes glass cases, loose props, hands, prompts and other rooms. It cannot prove what a player recognizes. The [primary verdict](../../tools/lib/tree-xr-bay-check.mjs) comes from the saved RGB, not that model or an enlarged map.

## Reproduction record

MEASURED: [commands](../../FLOWS.md#repair-buttons-and-the-dark-lobby). Old game 15b5f9892f469546638dbfee107a8e7b3bfb232f. Prior records 904a6509be1e5e98f13bd3224f0dc3a12f0b0ee2. The two-file controller commit is 508d5ce01f6937d57ec4cc018c102684fd459fd2, tree 8639b9a9b8f15292461db859f72612a54bfea920. No room, material, creature, camera, rule or sound change. The 1,350 tracked inputs in the isolated checkout and the 24 local Film textures were checked again after testing. The merged game reproduced the corrected visit and button results without another capture.

- Chromium 159.0.8154.6; ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). IWER 2.9.2, Quest graphics, seed 666, right flashlight, sound off. Verified 130 files per package. The previous center visit 90e4c1460fa01c6adea9d3fa7d349db2cbeffcc18a5e844ac114c1522c6c90af is the uninterrupted reference.
- Controller sequence 173acb1cedd56e2d5e02aa7e7bd7f9fcff18ab514b531085b163536ca7de3eb4; observer 59a3d0b25a0998e5e7ea009968f5cef454655454d0dddeab1a61c7717c94595b; matched path ae6aa9bbea185efa0c29c853e4fd14f5d581f62ec3a6147cbd075401666649a4.
- original: 33d90568b7562c6dc24440a924a00f12b3f425100d6933376a0a9659cac296c3 (visit), 9535ade0953721e257f0a300bbc3a2f4cca89eb245dca7f3617ee202e4895808 (observations), 012922370d2cd2fdb18e1fd34ad38c235ee24f45a5b98bfc00f5d7f50d64a699 (rule events).
- trial: df764b58a73f180960a2264269409e3a220fec9c6f5908dddec45ad84a287767 (visit), 68178fdf637f2cd59c8cdc3dba27045896a3f04f05faafbdf00accfe49a10a73 (observations), ee1395dc371086501ec92944c02d38f2b3fe220ee23538483b3cee7af8b11a69 (rule events).
- original: 5e54ca9a94250f706f6770ab444a8b2c05b783288d2afbe91751c27c9231fb02 (package), 63a662efd72de057fa8c24ef6bf6cc8034f5f0f4051b2539621a6076fdaf98e6 (JavaScript), 33be7545d90c5549ad33f51b08b354b5a095ee8a7bc215f21605387f22b93e74 (buttons), 4936126689a0ffc3b631c34e7d866522cca6380fd4c7dae0975f9180d3414673 (routes), 3586fea9d9c805c150f9904950424dc4b2326bd775e9ef1ee93bc3351bf7c1e2 (checked visit).
- trial: 180fd485728c798e87e7fb292ab64dc5852a23bd8baf662a6e30318107547982 (package), 6275ea11c91b126e6e9f8169c159f26fe00b301d7af436f5fe1591d4120cf4d4 (JavaScript), 68f7777c59dc956ff2d1acd107447d55a8d5f37ad996fa4c188f3c5c8379a3dc (buttons), b2ce79594deed0615794c161e8b0038dba39d8e17b24b8ebc72720cb9dc7c99e (routes), f1d42382453ec380137a9510e67cbcb972cf01d2f1404fba2b8e0c405324fcc2 (checked visit).
- Nine altered simulation records rejected. The browser verifier rejected 14 faults per version: false grip, no ray, extra read, different pose, early press, lost history, resume missed, signal ahead, wrong timer, blank feed, wrong focus, no picture, GL, early event. The [stereo test](../../tools/lib/tree-xr-bay-check.mjs) rejected 12 altered records, including reversed eyes, invented contrast, a displaced mask and mistimed flicker.
- Joint comparison a567dd326976fdcc640525214db198a2d1f75237532d90a96d8536ac7ac21010. Pose and depth history 319bd8d11e2ef29d83c92ae417b092d6d99df7901f657531d8309448476a5883. Stereo result 6afbbfc068426f0e433cc0d1177b38e9102b64e382915291e2c9a996fc29bbfe. Picture records 87dee8343be7fda8bd5b6a5812f348ff3e571aefd707209adebc1dfe525db3ca / 3f722ea3df68ebee41e87cc36fa9a10373b7b28cc9991ab76564914b81e7b019.
- Prompt board 18/18. Desktop smoke passed. Film control frames 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520. All matched the reversed order, new page and five prior controls. A stray command after the successful Film comparison returned 127. The saved outputs passed a separate readback. No repeat render.
- Staging record 090de08a93319450564529698608ba0450b09b670a3a98d2075dc2a351eb520b; accepted controller inputs de877901e1d25c631c0043c1397156eea60d2308250f955958264c517297b664; local evidence inventory 04b092ec1eca982201980a5b7d48e64e01a477bce33e9e6bd59882941379fe0b. The first old verification lost its console pipe. The preserved JSON and digest matched the separate successful read; no timing is inferred for the interrupted wrapper. See the [job log](../PROGRESS.md#running-jobs) for the other inspection corrections.

UNKNOWN: real Quest reach, speed, comfort, live signed-out behavior and recognition. These are engineering comparisons, not a quality score. The figures are still stand-ins.

## Next playable step

R569 continues R567. STATED by the night builder: a local candidate uses light from the two front-door panes on the Statue's bronze only, inside the bay on Play, not on camera feeds. MEASURED: the three-file patch 49096431c68bca82c7d1dfe412eb1152e611caf6b85cc23c16236b642dafae3d applies cleanly in a dry check. It has not been drawn, installed or accepted. Use the existing level 3 as the trial input, not a new user decision. The effects on the dark approach, the doorway and the flicker are UNKNOWN.

Compare the stored approach, the exact 880 pose, the office turn and the left eye during the catch. Check for a new seam at the bay boundary and for light through the cloakroom. Preserve both endings, both graphics settings, the [fire panel's own alarm light](lead-364-hand-play-checker.md#L5) and [H21, S13 and J10](lead-501-hand-play-checker.md#L5), including both blink halves and the three- and six-metre hiding views. A gain on the head alone is not a pass for the catch. Keep the room unchanged if either eye fails. No third lamp bake. Continue independent interaction work rather than holding the game for polish.
