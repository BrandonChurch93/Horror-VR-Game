# Can you see the Statue from the spray booth?

Dec 20, lead 1003. Rough Phase 5, R448 and R492. The guard is inside the Workshop spray booth, looking down the lane with the room light off. At three metres the strongest dark shape is at the lower legs. At six metres the only strong difference is a small light patch at the head. The stand-in is in the picture. Whether you can recognize it as a threat is still UNKNOWN.

## Look from cover

- [910 · Both eyes, beam off](../../deliver/Horror%20VR%20Game%20-%20910%20-%20Workshop%20spray%20booth%20with%20the%20lane%20empty%20and%20the%20Statue%20at%20three%20and%20six%20metres%20in%20emulated%20VR%20-%201280x2100.jpg). Empty lane, then the same angle at three and six metres. Both eyes, enlarged 2× without changing the exposure.
- [911 · Left eye, flashlight and contrast](../../deliver/Horror%20VR%20Game%20-%20911%20-%20Flashlight%20off%20and%20on%20with%20a%20separate%20contrast%20map%20for%20the%20Statue%20in%20the%20left%20eye%20-%201440x1580.jpg). The same two distances in the left eye at 4×. The first two columns are game pixels, not a brightness adjustment. The third column is a separate map of changes with the flashlight off relative to the empty view. Blue means a small change and amber marks the stronger differences. It is not a view the player gets.

MEASURED in the five completed stereo pictures of the running Quest 3 emulation. Each eye is 320 × 320. Counts below are per eye, left / right, from the original PNGs before enlargement or JPEG encoding. The first column of counts uses an absolute difference in the sum of RGB above 9. The other two use a difference in luma above 12 on a 0–255 scale, first per pixel and then averaged within each fixed 4 × 4 square.

| Dark figure vs empty | Changed pixels | Strong pixels | Strong squares | Where the strong pixels fall |
| --- | ---: | ---: | ---: | --- |
| 3 m | 2,638 / 2,659 | 179 / 188 | 9 / 8 | Darker, rows 205–220 in both eyes |
| 6 m | 691 / 662 | 27 / 26 | 2 / 3 | Brighter, rows 109–115 left and 109–114 right |

MEASURED: shifting the grid through all 16 possible origins gave 8–13 / 8–12 squares at 3 m and 1–2 / 1–3 at 6 m. Even the best placement at six metres does not give a clear outline. The map compares frames taken at different steps. It cannot isolate every change caused by the stand-in.

MEASURED against the earlier emulated run: four of these five PNGs match byte for byte. In the lit 6 m picture, just one left-eye pixel changed, at x 207, y 173, from RGB (14, 15, 19) to (10, 11, 16). The right eye is identical. Neither dark comparison depends on that pixel.

STATED test setup, checked against [the earlier placement study](lead-927-booth-visibility.md#what-the-original-check-actually-placed): H5 uses the staged Statue still raised 0.5 m as on its plinth. Not a walking encounter, not a floor placement, not a defect in the actor's walking height. The flashlight lights the room as well as the figure. Do not treat a brighter room as proof that a creature is visible. R448 and QA 16 remain open. Keep level 3 provisional and compare against the [floor-level control](lead-927-booth-visibility.md#contrast-of-the-floor-level-stand-ins) separately.

## Which results belong to this run

MEASURED at 1:43:46 PM MT, on the [replacement test](lead-1002-diversion.md#which-test-to-run) only: 40 checks passed, none failed, 33 still to report in part 1. The first 17,596 bytes end with the light switch check. The hiding action is next. A picture written during that action is not a verdict on it. The previous [failed test](lead-923-turn-visibility.md#qa-18--all-three-visits-finished-overall-fail) remains on record. There is no merge on a partial result.

The [new readers](../../FLOWS.md#read-the-replacement-vr-test) verify the revision, tree, test file and actual bytes of 120 entries in the sparse checkout. Full reports must match the run settings, part number, picture directory and recorded filenames. A missing, repeated or substituted file is not an empty successful observation. Keep the two page-error checks, one in each relevant visit. The three parts contain 73, 8 and 4 checks, or 84 distinct checks in 85 observations.

MEASURED on earlier recordings and constructed faults only, not on new reports:

- [Releases](../../tools/lib/xr-landing-test.mjs). Rechecked 44 jar, 44 tin and 35 spray-bottle samples. The old controller-height prediction missed the jar landing by 34.67 cm. Starting at the held object's base missed by less than 0.001 mm on that recording. The old tin reading was still 14.43 cm off the floor. In the earlier resampling, first contact was at 1150, 1075 and 1018, with first floor observations 2, 17 and 3 steps later and confirmation another 20 steps after each. Keep calculated contact and observed rest distinct. Rejected 77 invalid cases.
- [Catches](../../tools/lib/xr-impact-test.mjs). Four old PNGs and the unmodified part 2 report from 8ecbec4. Closest skin in the recorded series was 89.3 mm for the Statue, 109.7 mm for the Lamplighter and 108.4 mm for the Listener, against a 50 mm camera plane. The Statue series starts at 1, not 0. Both others start at 0. All end at 84. The separate hinge fixture detected 96 cut rays per eye four degrees short of the reference turn. Tested 256 synthetic count pairs over 25 sizes and rejected 78 adverse cases in total. A projected head is not proof of an unobscured face.
- [Speed board](../../tools/lib/xr-pace-test.mjs). Rechecked 44 saved intervals, cuts at 4, 8, 12, 16 and 20 under black, and 11 separate diagnostic moves. The old normal test was armed but completed zero pictures. Tested 144 synthetic pairs and rejected 34 bad cases in total. Do not fill in missing right-eye brightness or infer a physical headset rate from a software browser.

## The next chase

STATED plan: break the jar, run for the van and see what the guard can see from the floor. Compare the sprint against the same opening followed by a slower approach. In the [prior game-logic comparison](lead-1002-diversion.md#the-race-to-the-van), the sprint reached cover and the run then walk ended with the Listener catching the guard on the way in. Do not script either outcome into the new recording.

MEASURED: [the two input lists](../../tools/lib/van-xr-route.mjs) contain 302 and 306 controller packets. They agree for the first 219 packets through body step 3375. The recorder uses the sticks, hands and headset only. If the Listener catches the guard partway through a packet, it stops the route and captures the actual lunge, blackout and night report without rewinding. At each visible checkpoint it records both eyes, omits only the Listener and restores it at the same instant. Check actual image differences separately from projected geometry, the van prompt and the hand action.

MEASURED in the recorder tests: 38 bad counter or image cases, seven altered request lists and ten false comparisons rejected. One synthetic interruption came 12 steps into the lunge at packet 253, another five steps in before pickup. Also checked 173 older control packets, 36 repeated holds and five earlier Statue checkpoints. These are controls, not new Listener footage. UNKNOWN: the actual compiled outcomes, recognition, unaided play, physical Quest comfort and speed.

## Reproduction record

[Procedures and limits](../../FLOWS.md#read-the-replacement-vr-test). No change to the game, lighting, shipped test, held limits or live preview. The new test stays isolated until all three parts finish and the results are checked.

| Item | Identifier |
| --- | --- |
| Game on build | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Records 325 | `4e47141eadb5c0cab103799c3292a570aca374c7` |
| VR replacement, not merged | `f6b19445df1dc914428dfc7283d0762784cb2bf7` |
| VR replacement tree | `c0367954fe6f2ae89a9936d928c63b6e8a5799d4` |
| VR replacement test | `d62fa2c8ef2f05690b1ba2a727c85fdf9c3023d0246ad9ae139f12833a85a65a` |
| Owner manifest | `0bfd1e0eaaf2d418ca4ce41afbef225e708869b30c5cea481cffb6b44e64df29` |
| Part 1 prefix, 17,596 bytes | `4ad0fcc2cd6e34ee1330d665e9edb8ef7fcd434f7a1e6c23fb434be90841909d` |
| hidden | `caac70fc955b14fcef92e83b1012d9115d3bef199456c13c48a0be7bc4fdb79b` |
| hidden-statue-3m | `fc0747c102b2741c4409eb22ab59fa5f3b01cb616713d1a1b4d91fe7090b99e6` |
| hidden-statue-6m | `f51c50008154b2cb4e1be3efbe448d248c5aa2e67a44c9c62be8a82360f679db` |
| hidden-statue-3m-flashlight-off | `aa8c9e52698032af5abac9b599be207daee80665ec79a9d235321e93e57fbe23` |
| hidden-statue-6m-flashlight-off | `906e3c7b9f6ba1550621d8a9f22cd97156254817caa79e21755d36901457fd4e` |
| Picture record | `8edfc0e855c34b795ce5bda72d3668ae5e40840d7e9e85899468359d356d3868` |
| Post-share picture check | `fa0a1e35d763defb264a034a457c981f65356c21761ba8dea8a63d6a4859276d` |
| 385landing | `56d9f3708f53b6e28adc35e26d74f2222309485386ea57de18956860a85b6519` |
| 385threeCatches | `3d610e22f3dd13c88f5fe1da33d7f2b8e1d890228cd318e8bbec8272109b8f88` |
| 385pace | `11471a128c5ec9b4fe435a54f4bbd4c5c96530687f8c6e6c403fa858edc2bd93` |
| 385twoTapes | `f27ee37895910529c7ab473fed6ebe4c34c01850612a808b840a9f29c6c693d0` |
| 385vanRecorder | `d7e9e39a5e0be0fd5efe11ea5edc2a029bf5f811c6a30bb10350708e45e2defa` |
| Sprint packets | `0eb1d0c551ef8a0e39ce48f830539fd87b5a3dd120dc8484d53a86d86ed3b80e` |
| Run then walk packets | `b65b6563396397a3f23fb60e448bc54f3757cea6e257c86ff4b14fae7c358b7d` |
