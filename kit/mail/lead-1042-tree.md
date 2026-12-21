# The last chance to hide in the Great Hall

Dec 21, 4:40:40 PM MT. Job 424, lead 1042. R553–555. Rough Phase 5, not a freeze. The [first alarm on keyboard](lead-1041-pipe.md#the-choice-in-the-great-hall) prompted two new trials with sticks and a free hand. This time the question was whether moving the cloth, not pressing E, could save the guard in a chase.

MEASURED: yes on this route. At the same point in the night, the player was either looking out of the hollow tree or being caught on the way inside. The difference was when the left hand finished sliding the bar. The changed [headset card](../../src/xr/FIRST-WALK-IN-VR.md#L26) and [play instructions](../../README.md#try-the-hollow-tree-with-controllers) explain the grip and how to get out again. No controls, timings, meshes, rules or lights changed.

## The last slide

MEASURED in two fresh starts at seed 666, Quest graphics, IWER 2.9.2, 640 × 640 per eye, flashlight in the right hand. Trigger at the title. Raise the tablet in the office, read the Storage leak at 26 s, lower it and walk through the Lobby. The Listener wakes at 30 s. The game requests the first warning at 39 s. Awareness at 39.25 s, hunt at 39.5 s. Click the movement stick, sprint backward looking north, strafe west and turn around the pier. No player placement, teleport, forced wake or keyboard use. The [simulator](../../src/sim/night.js#L326) labels a hide forced when an awake creature is within its distance threshold. That label does not mean the test inserted a hide action.

- [1034: the alert and retreat](../../deliver/Horror%20VR%20Game%20-%201034%20-%20The%20burst%20pipe%20alert%20and%20the%20run%20to%20the%20hollow%20tree%20in%20emulated%20VR%20-%201280x2100.jpg). The tree prompt appeared at movement step 2,481. The first recorded near reading was 2,503. The hand was open at 2,504, on the grip at 2,505 and stationary through 2,525.
- [1035: the cloth](../../deliver/Horror%20VR%20Game%20-%201035%20-%20Sliding%20the%20cloth%20with%20the%20left%20glove%20at%20the%20hollow%20tree%20in%20emulated%20VR%20-%201280x2100.jpg). At 2,530 the bar had travelled 100 mm. At 2,534 it had travelled 199 mm and the game had not accepted entry. A 201 mm hand movement at 2,535 put the bar at its 200 mm stop. One request. Entry began at the next rules update, step 2,536, 42.25 s.
- [1036: the two outcomes](../../deliver/Horror%20VR%20Game%20-%201036%20-%20Hiding%20from%20the%20Listener%20stand-in%20and%20getting%20caught%20on%20the%20later%20slide%20in%20emulated%20VR%20-%201280x2100.jpg). Hidden at 2,611, 43.5 s. The Listener searched at 43.75 s and gave up at 53.75 s. In the other run the hand reached the stop at 2,536 instead. Entry began at 2,551, 42.5 s. At 2,611 the Listener caught the player still getting in. The catch went to black, then the title reported the Listener and zero repairs.
- [1037: back outside](../../deliver/Horror%20VR%20Game%20-%201037%20-%20Holding%20the%20grip%2C%20squeezing%20again%20and%20stepping%20out%20of%20the%20tree%20in%20emulated%20VR%20-%201280x2100.jpg). A 160 mm sweep while still squeezing did not exit. Release at 3,746, grip again at 3,747. No second request at 149 mm. The hand moved 151 mm at 3,761 and the bar stopped at 150 mm. Exiting at 62.75 s, free at 63.5 s and still alive at 64.25 s. The pipe was not repaired. This is not a win or a dawn test.

The two input schedules differ only in the free hand's position at steps 2,526–2,535. The stick axes, grip button, head, other hand and sampling times match. The recorded player positions and gaze match through 2,535. The body runs at 60 steps per game second, the rules once every 15 steps. Finishing one step later crossed a rules boundary. This is not a general reaction-time limit for players.

## The warning and the doorway

MEASURED on the longer recording. Omit the Listener for the comparison only, without advancing the game. Compare its effect on both images and trace one ray through each projected head pixel from its own eye. The stand-in's drawn root is rounded to centimetres. Include the maximum neck and head offsets, the scaled head sphere radius and 5 mm rounding allowance in the depth test. The conservative forward extent is 0.849 m rounded. Use the loaded Hall wood and plaster, not glass or a future simulation position.

| Game time | Projected head pixels, left / right | Opaque hits in front of the head bound | Changed image pixels, left / right |
| --- | ---: | ---: | ---: |
| 39 s | 61 / 61 | 61 / 61 | 0 / 0 |
| 39.75 s | 51 / 50 | 51 / 50 | 0 / 0 |
| 40.25 s | 74 / 74 | 0 / 0 | 468 / 484 |

At the first warning, 60 rays in each eye met the display wood and one met plaster. On the retreat all the sampled rays met plaster. The closest depth margins to the bound were 1.127 m and 0.251 m respectively. A brighter creature would still be behind those surfaces. At 40.25 s all tested rays crossed the doorway, and 55 and 50 pixels inside the projected head changed. This checks three samples, not the full depth buffer or all approaches.

**Still open:** in the clear doorway only two 4 × 4 squares in each eye changed in brightness by more than 12. The [existing contrast test](../../tools/lib/xr-booth-meter.mjs#L83) asks for at least 12 such squares and a mean change of at least 16. It failed in both eyes. At 43.5 s, from cover, the figure changed 6,262 and 6,287 pixels and 127 squares per eye passed the difference threshold. Both eyes cleared the contrast test there. During the interrupted entry 8,146 and 7,429 pixels changed. These are image differences, not proof of recognition in motion. Keep the distant doorway view for the next matched check. No global exposure change.

## Does the hand meet the tree

MEASURED: reconstruct the game glove at the recorded grip and curl, check the fingertip against the observation, then compare triangles with the cloth, bar and local trunk. The 13 earlier poses and 14 later poses include some repeats. All 27 intersected the bar and cloth. None intersected the bark. Closest glove to bark: 12.644 mm. Nearest distance between cloth and bark across the samples: 114.000–114.697 mm. These are surface distances, not the separation of their centres. The [previous hand study](lead-1041-pipe.md#the-hollow-tree-in-vr) used a different measure.

The slide works, but the cloth is hanging off the trunk. A simple inward move could put the glove through the wood. Keep the current rough interaction. Check the other hand and the whole approach before changing the contact point or baking the Hall. The sample set cannot certify every instant of the motion.

## Which inputs count

MEASURED: [controller tests](../../tools/lib/tree-xr-guards.mjs) ran nine fresh game sessions per free hand through the input reader, without a browser. The intended motion produced entry and exit. Using the empty-hand trigger, taking the grip too soon, holding still, moving the wrong way and stopping short each left the guard outside. Contact then came at 43.75 s, not the 43.5 s catch while entering. Never letting go, using the trigger instead of a new grip and a short exit each left the player inside. Carrying something is a different control, not tested by the empty-hand cases.

The game calls the interaction role left even for a physical right controller when the light changes hands. A swap also reflects the beam. Keep both raw records, not a shared hash. The role check compares the movement steps, outcomes, events and every rules field except the three direction components exactly. It checks the direction in the player's local basis: same forward and up, opposite lateral, unit horizontal length, with the original opening view shared. Maximum residual on the two paired headless paths was 1.420 × 10⁻¹⁶ rounded. Seven deliberately changed comparisons were rejected per path. Right-hand browser images are still outstanding.

## A different route

MEASURED by reading the independent Night R554 table. It went straight from the office to H15, waited 15 movement steps and issued a use intent. Of 137 departure times for each pace, 72 running and 95 walking finished that test hidden and alive. A running departure at 37.75 s survived, 38 s did not, and 40 s survived. This is not one cutoff or a probability. Neither the path nor the interaction is the controller test. Local result SHA-256: 69aee0690da1113e73432a5eda62c85ab2be840ec9f618b91848418b43ec49b2.

## Reproduction record

Use [the controller checks](../../FLOWS.md#the-hollow-tree-with-controllers) on the pinned product. Game c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651, tree a144035236a794623077fb1ce7fc8e633657109e. Chromium 159.0.8154.6, SwiftShader. Compiled manifest a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c, JS 839dad813d227209c4bf22444d33f8735caa108c1c4c2fc5fd95e0520ffef0ae. Both starts made 121 successful GETs for 120 distinct files, the sight file twice, with no blocked or failed requests or logged errors. Sound was disabled. Neither a physical Quest nor the deployed address was tested here.

| Free left hand | Input packets | Catch follow-ups | Rules calls | Stereo checkpoints | Image reads including controls | Compressed visit SHA-256 |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| left | 137 | 0 | 258 | 22 | 66 | 0291efb093aad2784760d6a5661d65a241e4df4bd3d549ea2399b4957e49cf21 |
| later | 92 | 9 | 175 | 16 | 40 | fef529a2f48f332e04f57d3a936b6b4dd94797ddc1bf8d7f94889ec1ed9bf049 |

MEASURED: common rules prefix f0db033b6d141067c521bcfdc55217312e944720829a6d8d4239076fe27fe8df. Both visits 99b28066b27df8b091074030706c593df6d26912fe472198ed69d13698f8415c. Surface comparison ca5e63eb2c68ffde13c0ef4e0c380641f13b7869ec344bd72349cf5deb28b283. Head-bound comparison 3b2baf96e2df51fe9b7996b61eabdd244f6f49cd41414e5fe6a763eb6a0775e4. Headless input controls e02b009044a7d342dcbbecff31732c5b070c16a21e8421e9db343cdca055956e. Picture record b6bdb7a5e3147901f91a6bbef45a466711f11f16d5841eff5a58e20ca8b35c93. The four JPEGs use unaltered game exposure, not the comparison images. All twelve rows and four delivered pictures checked against their originals.

The first preview helper included line numbers. The corrected copy preserved the existing Preview 06 payload and packet timings. The first replay comparison treated tiny controller pose differences as exact and mixed public and internal result fields. The [reader](../../tools/lib/tree-xr-check.mjs) now limits tolerances to the measured numeric pose fields and checks the public result and entry state separately. The first unsuccessful-input tests reached for the inside handle from outside, which could complete the slide at step 2,581. Keep a failed hand where it stopped. The next checks separated the later outside catch and the mirrored beam. No altered visit or repeated recording was needed.

R555 changed only the action and question cells in row 10 of the first walk. Guide 5e6480f178f2bef71461def082afe1aabd910008, tree 96721f35c9736e8d1a49db017a6331eb14f0cdec, parent bd72b55427f6b424139c90927bbd12244ba1f30a. The isolated browser smoke check passed. Film frames 0, 45, 123, 240 and 359 matched in sequence, reversed and on a fresh page, as well as the controls from 419 and 422. These are repeatability tests, not a render of the trailer. Branch gate passed on the guide.

## Next playable step

Keep both left-hand recordings. Use a separate checkout at the original test pin with these checks to record only the two missing right-hand visits. Compare both eyes at the doorway and the tree, the approach to the bark, the two entry outcomes, the release and the deliberate exit. Do not assume identical beam pixels. If the grip still floats or the figure remains too small, retain the measured defect for a local change. Do not move the whole tree or brighten the museum to correct one view.
