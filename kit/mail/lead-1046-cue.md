# Keeping the recorder timer in sight

Dec 21, 7:18:59 PM MT · Lead 1046 · R566 and R567 · Records 369 · Rough Phase 5, not a phase gate

MEASURED: On the turn into the Security office, both eyes now show the complete recorder instruction. The left hand can keep pressing while the right holds the Statue in the beam. The same controller inputs that reached dawn still win. The wrist that points away still gets caught. In the Lobby, the Statue is too hard to pick out without the beam. That second problem is open.

## What the player sees

- [1050: Same turn at 616 seconds](../../deliver/Horror%20VR%20Game%20-%201050%20-%20Recorder%20instruction%20before%20and%20after%20the%20same%20stick%20turn%20in%20emulated%20VR%20-%201280x1400.jpg). The top pair is the old game, the bottom pair is the change. The two views have the same hands, head, controls and game state. Look at the last word of the first line and the closing parenthesis on the timer.
- [1051: Restart and Camera 1](../../deliver/Horror%20VR%20Game%20-%201051%20-%20Holding%20Restart%2C%20the%20green%20light%20and%20Camera%201%20back%20in%20emulated%20VR%20-%201280x2100.jpg). The red light fills the view with four seconds left. The signal turns green at 625 s. The Lobby camera is back in both eyes by 626.25 s. The room and gloves are very dark once the alarm stops.
- [1052: The Statue by the Lobby doors](../../deliver/Horror%20VR%20Game%20-%201052%20-%20Statue%20stand-in%20in%20the%20Lobby%20with%20the%20beam%20removed%20and%20restored%20at%20one%20pose%20in%20emulated%20VR%20-%201280x1400.jpg). The top pair is a test redraw with the flashlight beam removed. The bottom is the normal game at exactly the same pose. The head is a small pale shape in the dark and much of the body nearly merges with the wall. No change to the room in this build.
- [1053: Two endings](../../deliver/Horror%20VR%20Game%20-%201053%20-%20The%20Statue%20stand-in%20lunging%20or%20held%20in%20the%20beam%20after%20the%20last%20repair%20in%20emulated%20VR%20-%201280x2100.jpg). Top: the catch with the wrist held sideways. Middle: the other run, turning the wrist back to hold the Statue. Bottom: its report at dawn. These are separate attempts on the same night, not three successive frames. The stand-in and its dark catch are unfinished.

MEASURED: Full-size checks before delivery, ten rows from the lossless stereo pairs, then decoded pixels checked again on the four detached copies. Each eye is 640 × 640 with no crop, gain or resize. Captions are separate. The status pictures are JPEG, not the inputs to the measurements. Picture record c3bb196c25029d6add81dff6863be0af8d09699e6e75753629b1d5fd5848f982.

## The recorder turn

MEASURED: The old board stayed at −82.5° as the game turned to −52.5°. [The existing failure](lead-1045-dawn.md#the-recorder-instruction-clips) put the right ends beyond both pictures. VR 358–360 supplied six changed locations in three files. [The job in focus](../../src/xr/index.js#L330) selects [the recorder limit](../../src/xr/numbers.js#L435). [World placement](../../src/xr/words.js#L133) stays fixed until the turn exceeds 22° for J11 only, instead of 35°. The board does not follow every head movement. No change to other prompts, the hiding shell, the tablet, the 0.4 m walking limit or the 50° screen limit.

At 952 the game has turned 22.5° from the old board and places it at −60°. It stays there for 953 and 954, then moves at 955. The eyes and the game use different poses during a turn, so both are shown. Right edges are fractions from the left, including the blank border. An edge beyond 1 is outside the eye. All angles are degrees.

| Input | Rules time (s) | Game yaw | Shown yaw | Old board | Board now | Old right, L / R | Now, L / R |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 949 | 615.75 | -82.5 | -84 | -82.5 | -82.5 | 0.686 / 0.66 | 0.686 / 0.66 |
| 950 | 615.75 | -75 | -76.5 | -82.5 | -82.5 | 0.764 / 0.736 | 0.764 / 0.736 |
| 951 | 616 | -67.5 | -69 | -82.5 | -82.5 | 0.853 / 0.823 | 0.853 / 0.823 |
| 952 | 616 | -60 | -61.5 | -82.5 | -60 | 0.96 / 0.927 | 0.686 / 0.66 |
| 953 | 616 | -52.5 | -54 | -82.5 | -60 | 1.095 / 1.058 | 0.764 / 0.736 |
| 954 | 616.25 | -45 | -46.5 | -45 | -60 | 0.686 / 0.66 | 0.853 / 0.823 |
| 955 | 616.25 | -37.5 | -39 | -45 | -37.5 | 0.764 / 0.736 | 0.686 / 0.66 |
| 956 | 616.25 | -30 | -31.5 | -45 | -37.5 | 0.853 / 0.823 | 0.764 / 0.736 |
| 963 | 617 | -30 | -30 | -45 | -37.5 | 0.875 / 0.844 | 0.785 / 0.757 |
| 979 | 621 | -30 | -30 | -45 | -37.5 | 0.875 / 0.844 | 0.785 / 0.757 |
| 994 | 624.75 | -30 | -30 | -45 | -37.5 | 0.875 / 0.844 | 0.785 / 0.757 |

Each run had 46 recorder readings, 949 through 994. All four corners fit in both eyes on every reading. Nearest projected margin across those readings, as a fraction of the eye: 0.147 / 0.177. At 953 the right extents are 0.764 / 0.736. The changed pixels of the actual text and shadow end 167 / 185 pixels before the right edges. This measures containment, not whether a person can read it comfortably.

## Hands and the Statue

MEASURED: At five poses on the winning run, draw the same state with and without the prompt, then without the gloves and without the Statue. Remove the prompt with each subject as well, so opaque text cannot hide an overlap from the check. Require the restored image to be byte-identical in RGB. These are per-eye changes between drawings, not a segmentation of the model. The hand control removes 44 pieces, the Statue control 11.

| Input | Seconds | Prompt pixels L / R | Bright subset | Right margin (px) | Gloves | Statue | On gloves | On Statue |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 952 | 616 | 5585 / 5582 | 1522 / 1504 | 215 / 232 | 4336 / 4267 | 203 / 2414 | 0 / 0 | 0 / 0 |
| 953 | 616 | 5647 / 5600 | 1545 / 1512 | 167 / 185 | 4675 / 4610 | 0 / 0 | 0 / 0 | 0 / 0 |
| 954 | 616.25 | 6063 / 6020 | 1709 / 1631 | 113 / 132 | 5125 / 4992 | 0 / 0 | 0 / 0 | 0 / 0 |
| 963 | 617 | 5259 / 5239 | 1443 / 1447 | 164 / 182 | 13473 / 13932 | 0 / 0 | 0 / 0 | 0 / 0 |
| 979 | 621 | 5804 / 5791 | 1496 / 1504 | 164 / 182 | 13487 / 13922 | 0 / 0 | 0 / 0 | 0 / 0 |

The first analysis, 428fiveMasks, failed for the wrong reason. It required the Statue to leave both pictures entirely. At 952 it still affects 203 / 2,414 pixels at the side of the view. The question is whether the instruction hides any of them. It hides none. No prompt pixels touched the border or overlapped the gloves either. 428maskControl changed a single channel under one letter for each subject in each eye at all five poses. The corrected check rejected all 20 changes. No recording or placement was changed to make that check pass.

At 963 the timer still shows 8.0 s. At 979 it shows 4.0 s and at 994 it shows 0.3 s. On the next reading the prompt is gone. Camera 1 says “Nothing broken right now.” Its two outermost projected coordinates are 0.538458 / 0.745041 in absolute normalized device space, both under 1. Its restored RGB matches the prior full-night sample: 21f53f8c308212b2fade50d8e7c9b5d16b8b08789160acca05e866ff417d7c6b.

## Two endings on the same controls

MEASURED: Both attempts started at the title on seed 666. No teleport, state restore, change of rule or change of aim to improve a picture. The checks compare every recorded input and rules event to [the original turns](lead-1045-dawn.md#a-turn-that-keeps-the-beam-on-target), not just the sampled pictures. Both repaired the pipe, motion sensor and recorder, hid once, bumped nothing and returned to the title. They share the first 1,006 input readings. The wrist changes after lowering the tablet.

- Turn the wrist back while turning with the stick: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”
- Hold the wrist sideways on that turn: “Night 1: The Statue caught you at 5:13 AM, with 3 of 3 faults fixed.”

The first run reaches step 43,186. The second loses on step 37,621 at 627 s. The restored tablet, the lowered tablet and the repaired prompt view match between the two runs. Of the views shared with each prior run, 13 / 13 are identical and 3 / 1 differ: before, at and after the clipped turn in the first run, the one saved turn picture in the other. From 609 s onward, the rules report the Statue lit on 443 / 71 readings respectively, as before. The catch remains very dark: at impact the fixed-wrist run clears the grid in the right eye only. This is not a solution to that problem.

## The Lobby at one pose

MEASURED: The previous comparison had seven steps of movement between the unlit and lit views. This time both are on input 880, step 36554, 609 s. Head x, z, yaw: 26.45, 33.15, 180. Drawn Statue x, y, z: [27.09,0,37.55]. Horizontal distance to that drawn position: 4.45 m. The last rules reading reports 4.97 m. These are different measurements. The beam is already drawn but the next rules update has not happened. A redraw without the beam is not a player switching it off. The normal picture, picture without the Statue and restored picture match the previous lit controls.

In each condition, compare the picture with and without the Statue. The [existing meter](../../tools/lib/xr-booth-meter.mjs#L52) tests 4 × 4 cells. Count a cell if the average luminance changes by more than 12. Require at least 12 cells and a mean change of at least 16 across those cells. Also shift the grid through all 16 possible starts to check sensitivity without selecting a better origin. The two pixel columns use a different test: an absolute change greater than 9 in the RGB sum, first across the eye and then in the projected head region.

| Drawing | Eye | Pixels | Head | Cells | Mean difference | Clears | Cells across offsets | Origins clearing |
| --- | --- | ---: | ---: | ---: | ---: | --- | ---: | ---: |
| Beam omitted | left | 4067 | 225 | 7 | 28.3 | no | 6–9 | 0 / 16 |
| Beam omitted | right | 4072 | 223 | 6 | 31.4 | no | 6–10 | 0 / 16 |
| In play | left | 7242 | 460 | 401 | 75.5 | yes | 385–404 | 16 / 16 |
| In play | right | 6855 | 463 | 372 | 74.9 | yes | 366–381 | 16 / 16 |

Removing the beam drops the count to 7 / 6 cells from 401 / 372. The dark cells have enough contrast individually but there are too few of them. Neither eye passes at any grid origin. With the beam, both pass at every origin. Beam removal changes 65984 / 64903 pixels by the RGB-sum test across the scene. Restoring the beam reproduces the original exactly. UNKNOWN: recognition, timing or comfort on a physical headset.

## A local test only

MEASURED: The line from the displayed head through the Statue reaches the plaster beside the doors at x 27.425, z 39.85. 428wallOwner checked the twelve Lobby, builder, map, settings and rendering inputs against c78ae0f. All match the recorder build. The earlier pier light from rooms-b-46 is not present. The active light sheet is 8f8a190b1b0e7a18c20e530978719413bd51152beda850aad6244bd9cba0d610.

STATED by Rooms B: the earlier test over the office door failed from the cloakroom and the pier light improved a different wall. Neither tested this sight line. The owner ran two isolated bakes on a separate machine, 7:09:58–7:11:05 PM and 7:14:18–7:15:24 PM MT. Both used the existing recipe at 512 with 64 samples. No third bake. Initial note SHA-256 2b849d84aa1b632515865da25a169b5fdea1c4a6bf0088ad6cd661350be01ba6.

MEASURED: Each archive had just the five expected ordinary files, all five hashes correct. Each recipe differs from the current Lobby by one lamp line only. The dimensions, byte counts and hashes in each room record agree with its mesh and both light files. The controls, door positions and room settings were not moved. Neither test was loaded into the playable game.

- Bare point at (27.3, 2.6, 39.71). The [wall clearance test](../../pipeline/blender/room.py#L1927) sees 40 − 39.71 − 0.15 as 0.13999999999999915 m, just below the minimum of 0.12 + 0.02 m. The record says fitting false. The mesh is byte-identical to the original. The broad spill rules it out.
- Shaded light at (27.3, 2.6, 39.69). Moving the lamp 2 cm into the room gives 0.16000000000000228 m of clearance. The record says fitting true. Comparing the triangles by positions, winding, normals and primary UV, ignoring repacked light coordinates, finds 38 additions in the plaster mesh and no removals. The added geometry spans x 27.14–27.46, height 2.09–2.79 and z 39.57–39.85 m. The shade limits spill but does not keep it away from the fire panel.

### Where the light goes

STATED by Rooms B in the follow-up note (860ad310b96fb195108e9b04a128667cc73ce9eaba8016f5db15b395469271d0): the shaded test puts most of the extra light below 2 m on the wall. MEASURED: using the 1.62 m eye height and the recorded depths, the rays to a wall height of 0–2 m pass the Statue's centre line at heights of 0.56–1.87 m. That is a projection, not a test of the head or shoulders. Check the upper outline separately. The owner's red-channel ratios and the luminance ratios here use different samples and are not interchangeable.

MEASURED: 428lightsMap and 428lampProof independently read the retained files. At the same 638 points on the four plaster patches, find the surface in each mesh, turn its light coordinates [as the game does](../../src/world/rooms.js#L239), interpolate the sheet, apply the [bake multiplier](../../src/world/rooms.js#L63) and take the larger of that and the [Play minimum](../../src/core/play.js#L62) per channel. The two Play settings have the same minimum. The table reports mean linear luminance of that light divided by luminance of the minimum. A value of 1 means the plaster gets only the minimum. These are incident light values, not displayed brightness or visibility scores.

| Plaster patch | Points | Game | Bare | Shaded | Above minimum, shaded |
| --- | ---: | ---: | ---: | ---: | ---: |
| Behind the Statue | 341 | 1.000 | 178.031 | 4.123 | 197 / 341 |
| Fire panel wall | 99 | 1.000 | 10.051 | 1.526 | 90 / 99 |
| Switch wall | 99 | 1.000 | 1.606 | 1.003 | 33 / 99 |
| Opposite wall | 99 | 1.000 | 2.607 | 1.000 | 0 / 99 |

The 11 columns are 4 cm apart. Behind the Statue, centre them at the sight line and take heights 0.45 to 3.45 m every 10 cm. At the two controls, centre on z 39 and 36.5 respectively and take heights 0.85 to 1.65 m at the same spacing. Mirror the panel patch across the bay. Test the underlying plaster, not a control or the lens in front. Dropping locations behind any other plaster along the wall normal leaves 299 backdrop samples, 188 of them above the minimum in the shaded test. All 99 samples on the panel wall remain in that check.

The [game’s volume sampler](../../src/world/air.js#L138) gives another warning. At the fire indicator (26.21, 1.25, 39), a surface facing into the Lobby along +x receives 0.009139 / 0.301306 / 0.128968 in linear luminance from the room grid, respectively game, bare and shaded. This is not the emitted red signal or a measurement of either button. UNKNOWN: how the two test rooms would look in play. They were rejected before that step, not counted as tested views.

Decision: keep both packages as negative controls. No lamp, room-list change, exposure change or rule change in the game. [R349](lead-364-hand-play-checker.md#L5) still requires the fire buttons to be found by the light of their own fault, not an extra lamp. Keep [R388](lead-501-hand-play-checker.md#L5) for the cloakroom, switch and fire panel on both settings. Do not use rooms-b-46 as a substitute.

- Bare at z 39.71: archive ae3999d7f8a6b98f3c5f5f47289d3ba9db0997faa72590a8d1df0f772afb5cf7, five-file list b4b7ca84fdac8059b206436ec64ef106697a13b47f99ad2087a436686baac75c, room mesh b7d8315d32de00af38c4dbea3763fa8cd8ba1bcb448adcf0ad7c432b41675761, sheet cffca0e4f084ca8e997296e6fb9b3f8ee1a2fe09fa6ea0addb73df14fe8cc840, air b8408893d5b1b4b76fdc507eab2111d947841d84013a94741f5774e89de2438b.
- Shaded at z 39.69: archive 81b1fc144583617f3537c9d7b677195ec2d1fbdec0a40e1e8d451d90ac93150f, five-file list 3bf654d1c9e20305ba3012e2a88009ea68c5e22df6f3d26ed2cf833f6398caa1, room mesh 6adfe7986f5b834afc4ddf5b248ea21bc318b85cae54485354bece33f1ad4003, sheet a32916b7f6494359a6e3c7c0ec0f77b6239743498068eb25e5cd7282071c1659, air 092c2ed9d44a5450dd9397e1f2347e3857a27cb1dfe79dd18cbdd281c6497221.
- Surface and air result 87667818492fc1da229ff334e336726e30b0116de24075c289ee3ecf59bac8d5. The first coordinate check (428bareMap) stopped before sampling because it compared a six-decimal coordinate to a three-decimal display value. 428surfaceMap checks that display at the same precision, samples from the unrounded projection, and agrees with the two later reads for the original and bare meshes.

## Reproduction record

MEASURED: [Commands and limits](../../FLOWS.md#keeping-the-recorder-instruction-in-view). Previous records 2fed9cc36ef67d6a175d8f72facbdffd3dd746da. Accepted game 15b5f9892f469546638dbfee107a8e7b3bfb232f, tree da61216661e5c9895714658099bddb367c7096f1. Isolated check of 1,346 files. 60 placement cases across 15 codes, 18 existing camera and board checks, desktop startup and movement, and five Film controls passed. The five controls match their fresh-page and reverse-order results and the corresponding controls from jobs 419, 422, 424 and 425. No failed render.

Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), IWER 2.9.2. Local 130-file package, right flashlight, sound off. Per visit: 121 requests for 120 distinct files, no failed or blocked request, no browser error. Full input and rule histories, sampled stereo draws. These are not continuous movie frames or a performance test. The 29 extra draws on the first route are diagnostics, not additional play.

| Wrist | Inputs to ending | Closing | Rules events | Normal samples | All draws | Common RGB same | Common RGB changed | Result |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| center | 1,110 | 10 | 2,880 | 24 | 77 | 13 | 3 | dawn |
| fixed | 1,012 | 9 | 2,509 | 14 | 24 | 13 | 1 | caught |

The verifier rejected 22 deliberately wrong inputs or observations across the two runs, including the earlier edge failure. The separate mask exercise above covers all five poses.

- center: old edge, clip 0, clip 1, wrong cue, stale timer, turn, early tablet, tablet outside, GL error, unchanged light, missing text restore, Statue under cue, glove under cue.
- fixed: old edge, clip 0, clip 1, wrong cue, stale timer, turn, early tablet, tablet outside, GL error.

SHA-256 checks, local evidence rather than runtime files:

- Package 5e54ca9a94250f706f6770ab444a8b2c05b783288d2afbe91751c27c9231fb02, JavaScript 63a662efd72de057fa8c24ef6bf6cc8034f5f0f4051b2539621a6076fdaf98e6. Staged source inventory 08e4aaff1eeb6f291ee749f2eee7d2cae8a0d9a3c2dcca981e1c838d8c58ed52. Accepted build checks 85db9abe50a2d94943f7a80d82cde02e0a82e1540250db1caa65a4b645876aec.
- center: 90e4c1460fa01c6adea9d3fa7d349db2cbeffcc18a5e844ac114c1522c6c90af (visit), 188d71999771084bec407b3c3d7508bfc3d99bb34f80b8b7e4e2aed4000c9315 (observations), f05aac80412d8f641bb8d942d69aa02f5887f4797b427183be22cf9ed5d0d209 (controller tape).
- fixed: f05d4825a7ea7e2d6ccf8565227141edbd7bc2fd84cfa60356ce30a907db5032 (visit), a896253440998e9261564afb54f8cf430a5da396969e215f40ccd60886446edb (observations), 3b602f948fe62fc8a1265dc4c52b752b8e26cb43312cd6e862958fe6c7e5836f (controller tape).
- center: 95f3517ab099dd3a62033e256d314092273724a42b13ca3aa8066dd92528ae92 (observer), e54618157f95c518763776c29f15bc71a69c152ba02b391719f0a39719dead59 (rules events), eb4a7a8f7e5719918f20ab06e43d621b97b7c55af9d62b316c5604813b3b664b (ordinary views).
- fixed: 04477657b4f6a81e66a6d7c792124e3dd4a3135222e6892a666763345b8b76de (observer), f1dfe2986bb0bfd1a194233ff86dc56ed42bf26d2dac236d63da8b1c3cc161b9 (rules events), 90542172a41b7e81191a23152695dc70d418a75c4f41a3c74b81345b73b46004 (ordinary views).
- Common input sample f580b3917ce31119ed40c364d5c18e6046ae27669af9c918addd6664a288dc78. Scene observer 91a718053a80fbf2659959658b7a8e0d357b2485b428caea69b9ec09b5a6814c. Projected head control b8547ab1298ddc83a9558fa00f9681b8cd46e25b01be3789117e848af5636731. Beam on and restored ee22d519929fe8679976be4b45e19c5de41798e53bd1a2d285ebc407b9464b06. Beam omitted f908cbd00accef80b1d2500cac78cf077c859e16f7532142c260b084d1f356f5.
- Film frame checks: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520.
- Identical results for 428cueTrial, 428cueProof and 428cueFinal: 123e898618d44f28dfb858dca968f5edfd0d165a748dfa5307f72bf79c0bf4d6. Evidence inventory 1c5c2b23a344373259f0ac62402b5db9c6e4076ebb7d89924a37553370610a69.

## Next playable step

The unmodified approach is in `dawn427`, input 878, step 36,547, with the beam off. The switch-on is at 879. Use its `beam-on` images at 880 (36,554) to match `center428` before using the separate `dark-lobby` and `relit-lobby` comparisons there. The first pair is separated by seven steps. Only the comparison within 880 has no movement.

Play owner: use the stored dark approach and real switch-on before input 880, then the exact same-pose comparison at 880. Check which portion of the Statue loses contrast against the doors, plaster or floor. Use that result to test local separation from the window and wall without a third lamp bake or a lift to the whole room. Check the cloakroom at three and six metres, S13, J10 in both halves of its blink and the office corner on both Play settings. Include the last safe turn and the left eye at impact. Keep the original contrast test, controller paths and two endings. The rejected light packages are not candidates for a merge. If there is no safe local correction, leave R567 open and carry on with other playable work.
