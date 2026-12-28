# R671: the run around the chiller

Dec 24, 2026 · Lead 1136 · Rough Phases 4 and 5 · [Request](../REQUESTS.md#L1334)

MEASURED in emulated VR: The Lamplighter caught the immediate sprint at 119.75 s. After a 77-step pause, the guard hid between the boilers at 124 s and stayed hidden through 134 s, with or without a tablet check. The flashlight and the left grip each made a difference. The [middle row of picture 1365](../../deliver/Horror%20VR%20Game%20-%201365%20-%20Lamplighter%20stand-in%20disappearing%20behind%20the%20chiller%20and%20reappearing%20in%20emulated%20VR%20-%201280x2100.jpg) also shows a corner where the guard cannot see the Lamplighter stand-in but the rules still credit it with sight of the guard.

[Play the route](../../FLOWS.md#from-the-breaker-to-the-boiler-gap) on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4fba1ddfbad12b6c7bd16346b87737934d281e48). All five attempts begin at the title, not at a saved position. They share the [later exit from the confessional and the full breaker lift](lead-1135-fuse.md#holding-the-moving-lever). The game files did not change. This is a chase test, not a finished creature or a run to dawn.

## Five ways out

MEASURED: Night 1, seed 12. The [replay](../../tools/lib/flue-route.mjs) repeats 308 controller packets through the release at step 7043. The repair and the hunt have both registered at 116.75 s. The guard runs down the east side of the chiller, around its far end and back north to the gap between the boilers, H7. The [stick inputs](../../tools/lib/flue-live.mjs) compensate for looking back. No path correction reads the guard's position during the run.

The control columns give body step numbers at 60 steps per second. The two X presses open and close the tablet. Times in the outcome column are seconds on the night simulation clock.

| Attempt | Left stick click | Right trigger: light off | Tablet X | Left grip at the gap | MEASURED outcome |
| --- | ---: | ---: | --- | --- | --- |
| sprint | 7044 | 7074 | No | Never reached | Caught on the run, 119.75 s |
| wait | 7121 | 7074 | No | 7345–7356 | Hidden 124–134 s |
| check | 7121 | 7074 | 7089, 7120 | 7345–7356 | Hidden 124–134 s |
| lit | 7121 | Light stays on | 7089, 7120 | 7345–7356 | Caught during entry, 123 s |
| miss | 7121 | 7074 | 7089, 7120 | Open hand | Caught outside, 125.75 s |

The [paired controls](../../tools/lib/flue-check.mjs) compare the actual recorded buttons. Relative to check, wait removes only the X presses, lit removes only the right trigger press and miss removes only the squeeze. The full hand and head motions still play. With X, the Lamplighter regained sight at 118.25 s instead of 118.75 s. Only two decisions differed in the sight flag between check and wait: 118.25 and 118.5 s. At step 7119 the tablet read “Nothing broken right now.” The list did not mean the chase was over.

The immediate sprint is not a delay-only experiment. The hand comes back and the head levels during the first strides instead of while standing at the breaker. The 60 common running packets had the same durations, stick axes, click and pace, shifted by 77 body steps. Maximum measured path difference was 3.03456213312895e−8 m and yaw difference 0.0000064346998556175095 degrees. This does not establish a safe waiting time on other nights.

The shorter lane was worse in the [source-only trials](../../tools/lib/flue-live.mjs#L120). The Lamplighter caught direct, dark and torch at 118.5 s, pause and read at 119.25 s. These five trials have no browser pictures. Each of the five outside runs also matched its unsplit counterpart at every body step and rules update. Five deliberate button changes were rejected.

## Behind the chiller

MEASURED: in check, both eyes showed the head and bulb at 119 s. At 119.25 s there were no changed body or bulb pixels in either eye. At 119.5 s the right eye alone had a sliver: 21 strong body pixels and 34 strong bulb pixels, no strong head pixels. At 119.75 s both eyes showed the head and bulb again. Those times are sampled rule times, not the exact instants of disappearance or return.

At step 7156 both flashlight and tablet were off. The [Lamplighter rule](../../src/sim/night.js#L257) checks distance and sight before the hunter advances. The [navigation ray](../../src/sim/night.js#L63) between nodes 683 and 868 sampled 35 points, none blocked. It clipped 0.006411 m of the mapped chiller rectangle. Joining the two moving positions at the same decision instead crossed 0.455416 m and hit five blocked points out of 25 at the same sampling interval. The rules still gave the hunter sight. They switched to its last known target at 119.5 s, then search at 120.25 s. This is different from a creature being made invisible.

The [depth reconstruction](../../tools/lib/flue-depth.mjs) reads the installed Plant room mesh, not the map box. It advances the joints on every body step, checks the moving root and swinging bulb against the browser, then casts rays from each eye. The following counts are for the sample at 119.25 s. The analytic head envelope and the faceted mesh are separate tests. The mesh counts use the nearest creature surface at each sample, not the sum of all surfaces behind it.

| Eye | Projected head rays | Blocked by chiller | Head mesh | Clear | Other body mesh | Clear | Bulb mesh | Clear |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Left | 1465 | 1465 | 1259 | 0 | 8338 | 0 | 369 | 0 |
| Right | 1455 | 1455 | 1253 | 0 | 8191 | 0 | 358 | 0 |

MEASURED: the metal chiller covered every one of those head rays and all sampled head, body and bulb surfaces. The warm pool on the floor is not a view of the bulb. The physical geometry explains why the hunter drops out of the picture. The rendered eyes show the animated pose, whereas the sight rule uses the hunter's position before it moves. The comparison between the two sight lines uses the same pre-move instant. UNKNOWN: whether changing the sight rule at this corner changes the outcome or improves play elsewhere. Do not remove the occluder or brighten the entire scene.

## Getting between the boilers

MEASURED: the guard reached the gap at 7326 and took the edge at 7345. The [left glove](../../tools/lib/flue-guards.mjs) travelled 100 mm by 7350 and 199 mm by 7355 without triggering the action. At 7356 the requested 201 mm reached the 200 mm limit and sent one use pulse. The rule accepted the request at 7365. The next recorded state was entering at 7366, 122.75 s. Both dark runs with a squeeze reached hidden at 7441, 124 s. The hunter returned to patrol at 130.25 s and neither guard had been discovered by 134 s.

The [hide event](../../src/sim/night.js#L326) labels an entry “forced” when an awake creature is close. The label records pressure, not a test bypass. The lit run has the same full slide and entry request but ends a quarter second into entry. With the glove open the edge stayed still and no H7 request reached the rules. That guard was still outside when caught.

MEASURED: each contact froze the night, not the lunge. The [catch checks](../../tools/lib/flue-check.mjs) distinguish running, entering and standing outside. The lunge images are later poses, not the instant of contact. Each tested catch cut to black at age 85.

The table includes all twelve rows in the pictures, plus comparison views and contact frames. Age is in catch steps. Values are left / right; [strong](../../tools/lib/lattice-guards.mjs#L20) means an absolute RGB-sum change greater than nine. Body counts exclude the pixels affected by the bulb redraw, and head counts are strong body pixels inside the projected head area. None measures human recognition.

| Attempt | Step | Age | Rule s | Hunter sees guard | Head area px | Body px | Head px | Bulb px |
| --- | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| sprint | 7073 | 0 | 117.75 | yes | 141 / 144 | 1,618 / 1,610 | 138 / 142 | 46 / 43 |
| sprint | 7113 | 0 | 118.5 | no | 227 / 231 | 0 / 0 | 0 / 0 | 0 / 0 |
| sprint | 7171 | 0 | 119.5 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| sprint | 7186 | 0 | 119.75 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| sprint | 7186 | 17 | 119.75 | yes | 127,250 / 127,032 | 142,497 / 133,523 | 124,496 / 124,428 | 0 / 0 |
| wait | 7119 | 0 | 118.5 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| wait | 7156 | 0 | 119.25 | yes | 1,465 / 1,455 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7119 | 0 | 118.5 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7141 | 0 | 119 | yes | 1,411 / 1,963 | 11,440 / 12,061 | 1,375 / 1,901 | 104 / 422 |
| check | 7150 | 0 | 119 | yes | 1,199 / 1,199 | 7,227 / 7,256 | 1,175 / 1,189 | 350 / 354 |
| check | 7156 | 0 | 119.25 | yes | 1,465 / 1,455 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7171 | 0 | 119.5 | no | 1,177 / 1,164 | 0 / 21 | 0 / 0 | 0 / 34 |
| check | 7190 | 0 | 119.75 | no | 646 / 636 | 1,889 / 1,950 | 638 / 629 | 209 / 207 |
| check | 7356 | 0 | 122.5 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7441 | 0 | 124 | no | 99 / 99 | 339 / 679 | 77 / 74 | 31 / 31 |
| check | 7501 | 0 | 125 | no | 222 / 222 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7546 | 0 | 125.75 | no | 439 / 444 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7621 | 0 | 127 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7816 | 0 | 130.25 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 8041 | 0 | 134 | no | 202 / 205 | 0 / 13 | 0 / 0 | 0 / 44 |
| lit | 7156 | 0 | 119.25 | yes | 1,465 / 1,455 | 0 / 0 | 0 / 0 | 0 / 0 |
| lit | 7171 | 0 | 119.5 | yes | 1,347 / 1,323 | 66 / 134 | 0 / 0 | 18 / 101 |
| lit | 7356 | 0 | 122.5 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| lit | 7381 | 0 | 123 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| lit | 7381 | 22 | 123 | yes | 191,252 / 191,555 | 193,980 / 189,636 | 185,962 / 183,795 | 911 / 168 |
| miss | 7546 | 0 | 125.75 | yes | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| miss | 7546 | 17 | 125.75 | yes | 96,879 / 97,506 | 112,190 / 109,063 | 95,063 / 95,769 | 0 / 0 |

## Managed GPU

MEASURED: one managed T4 submission with a 585 s worker limit. Stop support checked before submission. Chromium 140.0.7339.16, renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA), hardware readback e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c. One probe preceded the five attempts. The submitter timed out waiting for final log text. The same saved call returned the complete result with no errors or active visit. No second submission or stop call. Independent shutdown status UNKNOWN.

| Visit | Packets | End step | Rule callbacks | Stereo samples | Frame records | Feed updates | Last rule time (s) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| probe | 94 | 4384 | 293 | 1 | 6 | 0 | 73 |
| sprint | 376 | 7186 | 480 | 21 | 105 | 3 | 119.75 |
| wait | 444 | 8041 | 537 | 8 | 44 | 3 | 134 |
| check | 444 | 8041 | 537 | 31 | 177 | 5 | 134 |
| lit | 436 | 7381 | 493 | 22 | 118 | 5 | 123 |
| miss | 442 | 7546 | 504 | 18 | 100 | 5 | 125.75 |

- App ap-UytuiP4xEzXztSrHIXgMnr, call fc-01MAMSMC42ZZHGHZGTWD76DZK1. Volume `horror-vr-flue-518`, receipt `/4fba1ddfbad12b6c7bd16346b87737934d281e48/receipt.json`. Sibling directories `probe/`, `sprint/`, `wait/`, `check/`, `lit/` and `miss/` hold the visits and lossless frames. Local mirror `out/work/flue518-cloud/`. Receipt SHA-256 af35c99055bd53d2597785cedb28c73b123b1c12b3cb3c5370baf4f94bab26d3.
- The [worker](../../tools/cloud/glance_probe.py) used the installed 135-file package 2dba7e3dc41871d9a7648fac8b0a0ac60cbe96c133d3fb5c406b1ad6b166377f, stage d11a923dcaaaf26fd118a61452f0a86e8f505047a9a89d0348bb7d37c62baa73 and programs 75c03791a0b8eba944558d9aba550e3fbf5402def6491d71e6463df5df8c3653. [Receipt reader](../../tools/cloud/glance_result.py): 198 files, 192 images, 47,400,475 logical bytes. 550 frame records include 358 exact copies. The [replay check](../../tools/lib/flue-run.mjs) covered 2,236 packets, 2,844 rule callbacks and 101 stereo samples, with 0 replay mismatches. Not a headset frame rate.
- Software controls f9f313547bd673002a835f08e77813bb0af88928289b5eb643773be87a852705. Initial title clocks were 59 and 0, both before the first step of the night. Compare elapsed controller clocks, all input packets and discrete decisions exactly. Only derived numeric comparisons allow an absolute difference up to 2 to the power −40. The largest measured difference in the five playbacks was 2.842170943040401e−14. Do not compare raw pixels across renderers.
- Visit summaries 2ae37db9b80a18ecbd2d9136e3e12ec2a35195e70fb6ea4d901e9fff55b0b027, [eye record](../../tools/lib/flue-eyes.mjs) a15a6d06ca9dfe68616b4ec6f1eadc83758aab724da012eec97a97104bad842e, findings 461276f3e2b42f1e22ea1d291d37df2863b2e46f8f60795dee084fa01608a53d, [second reader](../../tools/lib/flue-guards.mjs) 9e657ea2e2ee2eabe8d5ca788a66538ad5f74c5319413097c8f05f87a19822c7. Depth record 53409a8d0e361bbfab7226ed9c944c765c767563b6e10a27d52e8ff779063be8: 18 running views, 2554 room triangles, 298 identified as chiller metal. Plant room SHA-256 ccc86e5537f9b46329b669ab8e888c061671d474b5a17ec5201012bb15c7235d. The earlier confessional and breaker checks still reproduced 53 stereo samples, 315 frame records and 113 files.

## Pictures

MEASURED: four [sheets](../../tools/lib/flue-stills.mjs), 1280 × 2100 each. Each row uses the full live 640 × 640 image for each eye, not a diagnostic redraw. No crop or gain. Inspected the full sheets and checked all twelve rows against moving frames. Record c9e912727d921c04d4274df6d207276518bd95b02d5c1bbcbe74b20a8ad242f9.

- [1364](../../deliver/Horror%20VR%20Game%20-%201364%20-%20Immediate%20sprint%20from%20the%20breaker%20and%20the%20Lamplighter%20catch%20in%20emulated%20VR%20-%201280x2100.jpg): the immediate sprint, the chiller turn and the lunge at catch age 17.
- [1365](../../deliver/Horror%20VR%20Game%20-%201365%20-%20Lamplighter%20stand-in%20disappearing%20behind%20the%20chiller%20and%20reappearing%20in%20emulated%20VR%20-%201280x2100.jpg): the delayed run at 119, 119.25 and 119.75 s. The middle view shows the chiller blocking the stand-in.
- [1366](../../deliver/Horror%20VR%20Game%20-%201366%20-%20Clear%20tablet%2C%20left%20grip%20and%20the%20view%20from%20between%20the%20boilers%20in%20emulated%20VR%20-%201280x2100.jpg): the cleared tablet, the left-hand slide and the first view from cover at 124 s.
- [1367](../../deliver/Horror%20VR%20Game%20-%201367%20-%20Lamplighter%20catches%20with%20the%20flashlight%20on%20and%20with%20an%20open%20glove%20in%20emulated%20VR%20-%201280x2100.jpg): the lit slide and catch at age 22, then a separate catch at age 17 with an open glove.

## Next playable step

R672: test whether the Lamplighter should lose sight of the unlit guard at the chiller. First replay Night 1, seed 12, from the title with the R671 inputs. At each sight decision compare the existing node ray, the moving endpoints before the hunter advances and the solid corner. Separate the two light sources, last known position, ordinary pursuit and actual contact. Try a reversible line-of-sight correction only if the error is reproducible. Check the open lane and both corner directions, all five outcomes, earlier routes and night balance before adopting it. Use a bounded managed GPU for changed views. Do not brighten the hunter, show it through metal or tune the rule just to save this run.

The [existing moving-position check](../../src/sim/night.js#L385) is a comparison point, not proof of the right fix. Keep a real blocked corner, the independent flashlight glow rule and the hunter's memory of the last known position distinct. UNKNOWN: comfort, recognition and performance on a physical headset.
