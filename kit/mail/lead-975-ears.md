# The Listener’s ears disappear during the catch

Dec 19, 2026 · Lead 975 · Job 357 · Rough Phase 5 · [R447](../REQUESTS.md#L942)

## Decision

Keep [Night 203](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5400bff508825e806e128087062881f463700d89). MEASURED: the first ear trial kept both ears exposed on both flat settings but lost an ear in at least one emulated eye on 15 of 85 catch steps. Do not merge Night 204. The original problem is still present in the playable game.

The approved [front](../../references/approved/creatures/L7-B.png) and [turned](../../references/approved/creatures/L7-C.png) faces have broad ears rising to points. In [C7](../../references/approved/catches/C7.png) the ears are clear against the ceiling. [C8](../../references/approved/catches/C8.png) foreshortens one as the claws come forward. [C9](../../references/approved/catches/C9.png) crops the tips, but a wide fold remains on each side of the face. A cropped tip need not invalidate a close catch. Losing the entire ear is different. This is a test of one rough lunge, not a match to those three catches or a finished creature.

## Why the ears disappeared

MEASURED: the [earlier reset test](lead-974-listener.md#next-check) exposed a second problem. The game still submitted both ears, but the head came between each ear and the player. At the first complete loss, all eight corners of each ear were inside the view and clear of both depth limits. The head alone won every depth comparison over both footprints. Some later poses also put the jaw in front. At full extension, the standard close-up and the last pose before black, the head alone covered them again.

The [route](../../tools/lib/listener-ear-route.mjs) starts Night 1 on seed 4, not at a placed monster. Walk from the office to Storage. Reach (25.8, 4.9) at body step 1,725, face the Listener, then sprint backwards from step 3,282 through 3,317 and stop at (28.2, 4.9). In the emulator this uses the left stick and its click. The flashlight stays on. The game reports a loss at 55.5 seconds after 3,331 body steps and 223 batches of night rules. The loss is step 0 here. Full extension and the scheduled hit coincide at +24. The standard close-up at +27 is three steps later.

MEASURED on Night 203, in the rig's ear order. These are pixel centres where an ear is nearer than any other surface of the Listener, not counts of changed screen colours. The denominator at +21 includes the hidden part of each projection.

| View | Exposed at +20 | Exposed / projected at +21 | Steps showing both before black |
| --- | ---: | ---: | ---: |
| Flat Quest | 174 and 33 | 0 / 19,254 and 0 / 23,209 | 21 of 84 |
| Desktop | 174 and 33 | 0 / 19,254 and 0 / 23,209 | 21 of 84 |
| Emulated left | 27 and 1,861 | 0 / 9,699 and 0 / 11,494 | 21 of 85 |
| Emulated right | 908 and 736 | 0 / 8,109 and 0 / 10,235 | 21 of 85 |

The [projection test](../../tools/lib/listener-ear-check.mjs) replays the pose and camera matrices submitted by the production player. Its flat measurement grid is 1,280 by 720 even on steps that were drawn smaller between photographs. Each emulated eye uses its own 640 by 640 grid, with its own camera and viewport. The [picture test](../../tools/lib/listener-ear-pair.mjs) separately compares decoded lossless frames. No photographs were inferred from the projections. The strict test of the old data failed as required with `flat missing ears`.

## The missed steps

MEASURED: the isolated trial adds 1.2 radians to each ear’s outward lean as the body rears, then restores the 0.35 radian rest angle on reset. Only the two hinges and their child meshes moved differently. The positions, lenses, flashlight, hearing response, jaw motion and the other creature transforms were not changed to fit the test.

| View | Steps showing both ears | Steps missing the inner ear |
| --- | ---: | --- |
| Flat Quest | 84 of 84 | None |
| Desktop | 84 of 84 | None |
| Emulated left | 78 of 85 | +33, +34, +37, +38, +39, +65, +66 |
| Emulated right | 75 of 85 | +28, +54, +55, +60, +64, +65, +66, +70, +71, +76 |

The inner ear here means the one nearest the seam in the side-by-side pictures: ear 0 on the right of the left view and ear 1 on the left of the right view. Neither outer ear disappeared. The two lists overlap at +65 and +66, leaving 70 of 85 steps with two ears in both eyes. The face itself did not disappear.

MEASURED: the table below counts exposed pixel centres on the two inner edges only. They explain why checking just the regular close-up at +27 was not enough. In the right eye at +27 just 39 of 30,754 projected centres were exposed, with a largest filled square only four pixels wide.

| Offset | Left exposed | Right exposed | What hid the missing ear |
| --- | ---: | ---: | --- |
| +27 | 644 | 39 | Neither fully hidden |
| +28 | 345 | 0 | The head covered all 31,851 on the right |
| +33 | 0 | 61 | Head 25,424 and jaw 4,133 on the left |
| +65 | 0 | 0 | Head 8,661 and jaw 21,524 on the left; head 22,132 and jaw 10,026 on the right |
| +66 | 0 | 0 | Head 6,903 and jaw 23,592 on the left; head 21,694 and jaw 10,961 on the right |
| +67 | 412 | 946 | Both edges returned |

The ear meshes were still submitted and partly in frame throughout the gaps. None crossed the near or far limits. Pulling the camera back or widening the field of view would change the catch and would not address the obstruction.

## Reading the pictures

- [815](../../deliver/Horror%20VR%20Game%20-%20815%20-%20Listener%20catch%20in%20Storage%20on%20desktop%20before%20and%20during%20the%20ear%20trial%20-%201280x1600.jpg) shows the desktop catch at +27. Above, a pale round head and dark red jaw fill the frame. Below, two pink bars extend past the head. They read as blocks, not the cupped ears in the approved pictures.
- [816](../../deliver/Horror%20VR%20Game%20-%20816%20-%20Running%20backward%20and%20the%20Listener%20closing%20in%20on%20both%20emulated%20eyes%20-%201280x2100.jpg) starts at the end of the backward sprint. The upright ears stand out against the shelving in both eyes. Compare the two close-ups at the centre seam: the spread leaves little more than a sliver there. The larger pink patches at the outside edges are the opposite ears.
- [817](../../deliver/Horror%20VR%20Game%20-%20817%20-%20Listener%20at%20the%20end%20of%20the%20sprint%20and%20through%20the%20lunge%20on%20flat%20Quest%20graphics%20-%201280x1648.jpg) follows the trial on the flat Quest setting. Both bars are easy to pick out at +17 and +21. At +27 and +83 the tips are cropped or foreshortened, but part of each ear still shows. This view alone would give the wrong answer for VR.
- [818](../../deliver/Horror%20VR%20Game%20-%20818%20-%20Where%20the%20Listener%20loses%20one%20ear%20in%20each%20emulated%20eye%20in%20the%20rejected%20trial%20-%201280x2100.jpg) shows the extra stereo replay. Follow the inner edges of the two views at +28, +33 and +65. The right view loses its inner ear first, then the left loses its own. In the last pair only the two outer patches remain. The head is visible in both eyes throughout.

MEASURED: checked the full width and height of every JPG in four lossless strips, then the phone-size view. The strips reassembled to the decoded originals. The four shared copies matched those same pixels after delivery.

## What stayed the same

MEASURED: the [paired runs](../../tools/lib/listener-ear-pair.mjs) had the same commands, tracked poses, game times, full night reports and controls for every part outside the ears. The close-up changed, but the picture just after the backward sprint and the first black picture matched exactly on all three routes. Each flat sequence reached black at +84, each stereo sequence at +85. The saved flat frames use half a step of interpolation. The emulated headset uses none. Both returned to the title at +180 with “Night 1: The Listener caught you at 12:27 AM, with 0 of 3 faults fixed.”

The [second stereo replay](../../tools/lib/listener-ear-gaps.mjs) used the same game, start, button presses and steps, moving the photographs to the missed instants. All 91 observations matched apart from the framebuffer readings. Pictures at +27 and black were common to both visits and matched exactly after decoding. The trial and the paired check each failed with `left missing ears`, 78 instead of 85. Both eyes were measured before either check stopped.

MEASURED: the [separate movement check](../../tools/lib/listener-ear-rig.mjs) ran nine 84-step catches. For the Statue and Lamplighter every pose matched. For the Listener on seeds 4, 6 and 10 only the ears changed, on 78 steps per seed. Each ear kept moving through all 60 poses at full extension. Resetting after seven different interruptions with two amounts of head movement gave 14 checks per creature. All 180 poses after each reset matched a clean start. Reversing and repeating nine instants after turning towards sounds on either side did not accumulate extra lean.

STATED by Night: in its own 75-degree, 16:9 view the trial exposed both ears at every step. That check did not use the game's two eye positions. For another attempt, test the whole set of recorded player cameras on the model before starting a browser walk. Do not move the player, reduce the size of the head, suppress ear motion or change the threshold to pass this check.

MEASURED: these seven browser visits used Chromium 159.0.8154.6 on SwiftShader, with IWER 2.9.2 for stereo. The sound was off. The game requested the scream and a hit at +0.4 s. No release clearance sweep, balance run, office client, Film test or smoke test by the lead for this rejected trial. UNKNOWN: physical Quest performance, comfort and how the catch sounds.

## Reproduction record

MEASURED: [replay commands](../../FLOWS.md#the-listeners-ears-during-the-storage-catch). Each production package had 130 files. Only the index and compiled entry differed. The game and parent entries are Git IDs. The other identifiers are SHA-256 values of the original files, including the compressed visit and measurement records. A fresh replay should match the inputs, poses, times and decoded images, not necessarily the archive bytes. The rejected revision and its bundle remain local.

| Record | Identifier |
| --- | --- |
| Night 203, playable | `5400bff508825e806e128087062881f463700d89` |
| Night 203 served manifest | `e4f53e092845ad3c97a300c7955742d1742a51c118dbc573e7782e4eda857e5a` |
| Night 204, rejected | `76fa0c7b8e40d530f0b9c0949167750f13c927ea` |
| Night 204 served manifest | `9d49ee7b1f3d37fc9c3f9fd34200787bfdbbc94d5324e1ee31dcc7116ebc6e35` |
| Night 204 parent | `ca653893298af12907b53975ca151ed68cc107aa` |
| Night 204 local bundle | `73ce25d8e455456d014876ea99f76e1b64f1d1a9862e025095d242d5a14ce87d` |
| Night 203 measurements | `8d681b539d41b1d1cb78fa320e04eb7658c5b134653794478fa76a0b8ce8d891` |
| Night 204 measurements | `8c8cb65d892632bc4b13ba2d68a501763f00684bf22ac5939fa0f2f657f02011` |
| Night 203, flat | `566fc6d27153e926f11b704d0ae7f32e61a6078e9d7126bbb5b142110bd988f6` |
| Night 204, flat | `46cfbcc9c0a038fbfbaf02551573a0c42b8f11bb743df8ea5679f810265ff190` |
| Night 203, desktop | `33d0947d9c0e6b99e07f3660f17648f885b39ac442c76cb8885847995c456e01` |
| Night 204, desktop | `5fc9a49355225edd4a29c7a80d99985e9cba05d987ce44a42ec4cd97c62d20b9` |
| Night 203, stereo | `a1fa1490788886ba55c0dc82db3821b7b46781fd1a03d97c3c5d413ca6a26149` |
| Night 204, stereo | `96da8eae1287119d6e27027613261c601c2bcc2b3d7bdcc4e49e4f7de75c8e8d` |
| Night 204, extra stereo visit | `e2cdf9480d49187de8f71c10ae67b1224b309e3a4befe46cbd81ed555eb6679a` |
| Paired visits and image samples | `da089e783707a14ec870d1614575e4ba89131ba3e5e99bf071c74600125d0a81` |
| Picture record | `67365b01e564efad38b94258b70e90110bc47f9ef6050c9473c71873deff940e` |

## Next check

[R473](../REQUESTS.md#L913) concerns a real second action, not just a controller flag. [Lead 964](lead-964-return.md#why-the-flashlight-changes) measured the extra input without a game. UNKNOWN whether it changes a player's setting or lowers the raised tablet. Reproduce that in the unmodified accepted package before asking VR for a change.

- At the title open Settings with Y (B with the hands swapped) and select “The right stick turns the view”. Compare the displayed row, active turn mode and saved value before and after one real press, while held through the interruption, after release and after the next real press. Test each emulated trigger. Confirm a held selection cannot start a night. Check whether the board is still open after the headset menu instead of assuming it stayed up.
- In the office raise the tablet once. Record its visible height, camera, requested state and the image in each eye, not just the request. Use X with the flashlight on the right, then A with it on the left. Exercise a normal release and press again after each return.
- Separate a controller disappearing from the input list, missing pose data with a live controller, and headset menu focus. Include uninterrupted holds and a return with the button up. Keep a matching starting state, save record and number of game steps. Keep the [flashlight replay](../../FLOWS.md#returning-to-a-flashlight-without-another-press-lead-964) as a control.

Read the [controller return replay](../../tools/lib/torch-return.mjs), [button sampling](../../src/xr/input.js), [title board](../../src/xr/settings.js) and [headset frame loop](../../src/xr/index.js). Distinguish the commanded button value from what the missing controller can actually report. Do not change a debounce timer on the strength of the old probe. No fourth Lamplighter approach or jaw trial.
