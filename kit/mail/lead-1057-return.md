# Lead 1057 · Dec 22, 2026 · Back to the Security office

MEASURED: on the same night, leaving the sentry box immediately gave the guard six metres before the Statue caught up. Waiting 36 seconds inside, then making the same push and stick inputs, got the guard across the Sculpture court to the Security office. The left index finger restarted the recorder. Cameras 4 and 5 returned, with all three repairs complete. Standing still beside the recorder after that was fatal in the separate controller replay.

R581 continues [the night in the sentry box](lead-1056-sentry.md#next-playable-step). This is a route through the existing game in emulated VR, not a new game release, a dawn result or a physical Quest test. The times below are seconds on the game rules clock. Movement runs at 60 steps a second and rules at four callbacks a second. Neither count is a measured headset frame rate.

## What the player sees

- [1090 · The Statue closes in](../../deliver/Horror%20VR%20Game%20-%201090%20-%20The%20Statue%20stand-in%20before%20the%20catch%20and%20the%20dark%20last%20stride%20in%20emulated%20VR%20-%201280x2100.jpg). The first paired warning we recorded, the look up and the weak final stride, all before contact.
- [1091 · Leaving the sentry box](../../deliver/Horror%20VR%20Game%20-%201091%20-%20Pushing%20out%20of%20the%20sentry%20box%20and%20running%20past%20the%20cannon%20after%20waiting%20in%20emulated%20VR%20-%201280x2100.jpg). The left grip, the 149 mm hold and the later sprint past the cannon. The light stays off.
- [1092 · From the court to the button](../../deliver/Horror%20VR%20Game%20-%201092%20-%20Crossing%20the%20Sculpture%20court%20and%20pressing%20the%20office%20recorder%20button%20in%20emulated%20VR%20-%201280x2100.jpg). The turn in the court, the recorder and the left finger halfway through the repair.
- [1093 · The cameras return](../../deliver/Horror%20VR%20Game%20-%201093%20-%20Green%20recorder%20light%20and%20the%20restored%20views%20from%20Cameras%204%20and%205%20in%20emulated%20VR%20-%201280x2100.jpg). The green signal, Camera 4 in the Sculpture court and Camera 5 in Antiquities.

MEASURED: these are first draws from the two visits. Both eyes are shown at their original 640 × 640, with a separate caption strip. No brightening or diagnostic redraws. The earlier [Preview 06](lead-991-night.md#preview-06) is a silent desktop night, not this route.

MEASURED by inspection: in picture 1091 the two lines of exit text start clear of the yellow grip. At 149 mm the left edge of the text overlaps the grip in both eyes. The glove is hard to see below the slot. The instruction still fits inside the image, but that does not mean it is easy to read.

## Leaving the sentry box

MEASURED: each [controller sequence](../../tools/lib/return-xr-route.mjs) starts on the title screen, Night 1, seed 19. The first 914 packets and 2,169 callbacks match the recorded survivor through movement step 32521 at 542 s, including the player's pose, displayed characters and all three patrols. The Workshop was repaired at 222.75 s, the Armour hall keypad at 343.5 s. The camera outage started at 532.25 s. Both sticks, the tablet and the flashlight are off at the comparison point.

| Sequence | Evidence | What changes after 542 s | Last rules s | Result |
| --- | --- | --- | ---: | --- |
| rush | Replay and stereo | Leave immediately | 545.5 | Statue catch on the run |
| beam | Replay | Right trigger on the first moving step of rush | 546 | Statue catch on the run |
| sooner | Replay | Rest 24 s before the same exit | 579.75 | Listener catch on the run |
| wait | Replay and stereo | Rest 36 s before the same exit | 606.25 | Recorder fixed, alive outside cover |
| short | Replay | Same as wait, only 5 mm on the button | 606.25 | Recorder down, no work credited |
| stay | Replay | Same as wait, then hold the neutral pose | 679.25 | Statue catch, all three repairs kept |

The two XR attempts have identical controller and head instructions after the rest. The [movement check](../../tools/lib/return-xr-trace.mjs) compares the actual strides through the earlier contact, not just the intended route. A failed attempt ends at its own catch. No reset, position change by script or new patrol roll. These comparisons do not establish a universal safe time to leave.

MEASURED: the [hand check](../../tools/lib/return-xr-check.mjs) followed the grip in world space. A push held at 149 mm across a rules callback did not release the guard. At 151 mm the edge stopped at 150 mm and sent one exit, not a second one as the glove stayed closed. Letting go before the next rules callback did not cancel it. The last column checks that the instruction board fits in each eye, not that a player could read it.

| Visit | Action | Step | Glove travel mm | Edge travel mm | Held | New exits | Board inside L / R |
| --- | --- | ---: | ---: | ---: | --- | ---: | --- |
| rush | grip-out | 32546 | 0.000 | 0.000 | yes | 0 | true / true |
| rush | hold-short | 32568 | 149.000 | 149.000 | yes | 0 | true / true |
| rush | push-away | 32569 | 151.000 | 150.000 | yes | 1 | true / true |
| rush | open-out | 32571 | 151.000 | 150.000 | yes | 1 | true / true |
| wait | grip-out | 34706 | 0.000 | 0.000 | yes | 0 | true / true |
| wait | hold-short | 34728 | 149.000 | 149.000 | yes | 0 | true / true |
| wait | push-away | 34729 | 151.000 | 150.000 | yes | 1 | true / true |
| wait | open-out | 34731 | 151.000 | 150.000 | yes | 1 | true / true |

MEASURED: exit began at 543 s or 579 s. Both slides took 45 movement steps. The guard could move at 543.75 s or 579.75 s, before the view was clear. On the first free step the dark cover still had 17/18 left. At the next whole rules interval it had 2/18 left. It cleared by the end of the sidestep. The full transition matters for warning time.

| Visit | Marker | Step | Rules s | Room | Pace | Position x, z m |
| --- | --- | ---: | ---: | --- | --- | --- |
| rush | leave-free | 32626 | 543.75 | armour | still | 0.900, 15.050 |
| rush | side-box | 32659 | 544.25 | armour | run | 2.100, 15.050 |
| rush | last-stride | 32730 | 545.25 | armour | run | 2.100, 19.783 |
| wait | leave-free | 34786 | 579.75 | armour | still | 0.900, 15.050 |
| wait | side-box | 34819 | 580.25 | armour | run | 2.100, 15.050 |
| wait | last-stride | 34890 | 581.25 | armour | run | 2.100, 19.783 |
| wait | by-cannon | 34918 | 581.75 | armour | run | 2.100, 21.650 |
| wait | armour-arch | 35113 | 585 | armour | run | 8.500, 28.250 |
| wait | enter-court | 35152 | 585.75 | sculpture | run | 8.500, 30.850 |
| wait | face-east | 35296 | 588.25 | sculpture | still | 8.500, 36.450 |
| wait | below-bust | 35386 | 589.75 | sculpture | run | 14.500, 36.450 |
| wait | inside-door | 35494 | 591.5 | office | run | 20.700, 37.450 |
| wait | end-desk | 35563 | 592.5 | office | run | 25.300, 37.450 |
| wait | look-north | 35623 | 593.5 | office | still | 25.300, 37.450 |
| wait | stop-restart | 35635 | 593.75 | office | still | 25.300, 36.717 |
| wait | after-j11 | 36388 | 606.25 | office | still | 25.300, 36.717 |

The first run covered 6.000 m in 90 moving steps. The later run covered 47.533 m in 713 moving steps, without a blocked stride. The door checks use the crossing coordinate along the opening, subtract the guard's body radius and require positive clearance on the nearer side.

| Door | Step | Crossing coordinate m | Side clearance m |
| --- | ---: | ---: | ---: |
| D15 | 35140 | 8.500 | 1.460 |
| D20 | 35484 | 37.450 | 0.610 |

## The hunt

MEASURED: the [patrol check](../../tools/lib/return-xr-sight.mjs) used the Statue's previous position for detection and its new position for reach. In the immediate run it first saw the guard at 7.495 m, at 544.5 s. It caught the guard at 0.239 m, at 545.5 s. The guard did not get a matching visual warning at that first detection. In the delayed visit the closest sampled Statue distance to the guard was 9.204 m and no hunt started.

| Rules s | Statue | Before move m | Sight limit m | Clear line | Detected | After move m | Path m |
| ---: | --- | ---: | ---: | --- | --- | ---: | ---: |
| 544.5 | chase | 7.495 | 8 | yes | yes | 6.698 | 6.768 |
| 544.75 | chase | 5.704 | 8 | yes | yes | 4.910 | 5.026 |
| 545 | chase | 3.921 | 8 | yes | yes | 3.128 | 3.236 |
| 545.25 | chase | 2.145 | 8 | yes | yes | 1.347 | 1.516 |
| 545.5 | chase | 0.416 | 8 | yes | yes | 0.239 | 0.239 |

MEASURED: for the first and delayed runs, the shortest pre-move path from the Listener to a running step was 27.963 m and 25.298 m respectively. Neither was inside its 20 m running-noise radius. The music uses a separate 16 m path test. These are the intervals of music requests after the common history, not evidence of what a player heard.

| Visit | Creature | Rules seconds requested |
| --- | --- | --- |
| rush | statue | 542.25 to 545.5 |
| rush | lamp | none |
| rush | listener | none |
| wait | statue | 542.25 to 563 |
| wait | lamp | none |
| wait | listener | none |

At the catch the game requested a scream and a hit delayed by 0.82 s. It returned this title report: “Night 1: The Statue caught you at 4:32 AM, with 2 of 3 faults fixed.” Both visits ran with audio output off. Audible timing and player reaction remain UNKNOWN.

## The recorder

MEASURED: the [recorder check](../../tools/lib/return-xr-check.mjs) reads the actual restart button on the rack, not a substitute target. It measures the left index fingertip from the cap at rest. The activation depth is 6 mm. A 5 mm press earned nothing. An 8 mm press earned a quarter second on each of 32 callbacks, first at 594.75 s, last at 602.5 s. The cap itself moved at most 1.974 mm. Neither grip, trigger nor stick was needed during the press.

| Step | Rules s | Tip depth mm | Cap travel mm | Work s | Instruction |
| ---: | ---: | ---: | ---: | ---: | --- |
| 35680 | 594.5 | 5 | 0.000 | 0 | Hold the recorder button until the timer ends (8.0 s) |
| 35695 | 594.75 | 8 | 0.039 | 0.25 | Hold the recorder button until the timer ends (7.8 s) |
| 35920 | 598.5 | 8 | 1.006 | 4 | Hold the recorder button until the timer ends (4.0 s) |
| 36145 | 602.25 | 8 | 1.974 | 7.75 | Hold the recorder button until the timer ends (0.3 s) |
| 36160 | 602.5 | 8 | 0.000 | 8 | none |

The 5 mm control changes only the fingertip position for 32 packets. The feet and all three patrols matched the successful route. At 606.25 s that control still had zero seconds of work, while the successful run had all eight. The alarm request ended and the signal changed to green on the same callback that cleared the outage.

MEASURED: X raised and lowered the tablet at steps 36206 and 36328. Y changed camera at 36267. Both selections caused new camera renders, not just new names. The count includes earlier renders. The alarm had stopped and both camera pages read “Nothing broken right now.”

| Step | Camera | Room | Feed count | Draw calls | Triangles |
| ---: | ---: | --- | ---: | ---: | ---: |
| 36206 | 4 | Sculpture court | 8 | 51 | 158293 |
| 36267 | 5 | Antiquities | 10 | 34 | 47790 |

### What changed on Camera 5

MEASURED: the camera feed updates every third picture while the tablet is up. In the Camera 4 view at step 36266 the feed count went 8, 8, 9, 9 across the logged frame and three draws. The images stayed identical. At step 36327, 605.25 s, the count for Camera 5 went 10, 10, 11, 11. Neither eye had a direct projection of the Statue's head in the office. A pale figure is at the right of the original Antiquities feed in picture 1093.

The first Camera 5 draw used the earlier feed (34 calls, 47,790 triangles). The diagnostic draw without the Statue refreshed it (33 calls, 47,354 triangles). Restoring the Statue did not trigger another camera render. The final two images match each other, not the original. Both readers found 763 / 705 changed pixels, confined to the tablet in the left / right images: x 395–427, y 347–392 and x 330–364, y 347–391. All three draws made 138 main-canvas calls.

Keep the first image, SHA-256 e425415993952902cced7f2fc127904da3c67509c1ea40273fb08f4f4feee52c. The two redraws had SHA-256 995cb78dabc90b5abd80382078a89bf4c532592d5d3ec71ff4e29d9a4bedc162. This is the only night sample omitted from direct contrast scoring. It verifies a working tablet refresh, not a sighting in the office. The initial comparison flagged the mismatch; neither recording was repeated.

The tablet starts moving on the button edge. The guard's exposure is sampled on the rules clock. An outer corner greater than 1 is out of bounds during the lift; both settled pictures fit. This tests display bounds, not text quality.

| Step | Rules s | Clock | View | Camera | Feed count | Outer corner L, R |
| ---: | ---: | --- | --- | ---: | ---: | --- |
| 36206 | 603.25 | 5:01 AM | Sculpture court | 4 | 8 | 1.918, 1.918 |
| 36266 | 604.25 | 5:02 AM | Sculpture court | 4 | 8 | 0.538, 0.745 |
| 36267 | 604.25 | 5:02 AM | Antiquities | 5 | 10 | 0.538, 0.745 |
| 36327 | 605.25 | 5:02 AM | Antiquities | 5 | 10 | 0.538, 0.745 |

MEASURED: the XR visit ended at step 36388, 5:03 AM, alive in the office, with the tablet down, all three creatures patrolling and the middle locker available. The stationary replay kept exactly those 1069 packets, then held both sticks neutral. The Statue started hunting at 677.25 s and caught the guard at 679.25 s. All three repairs were still credited. That continuation is a control, not a third browser recording.

## Both eyes

MEASURED: the [pixel reader](../../tools/lib/van-xr-pixels.mjs) compares each ordinary draw with the same view without the Statue, then verifies the full image after restoring it. A [strong head pixel](../../tools/lib/stall-xr-pixels.mjs) must change by more than three levels in mean RGB inside the projected head. The [contrast test](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 cells with an absolute change in mean luma greater than 12. Each eye needs a strong head pixel, at least 12 such cells and a mean change of at least 16 across those cells.

- Before contact, the paired samples were steps 32701, 32713, 32716, 32726, or 30, 18, 15, 5 movement steps before the catch. The earliest sampled pass is half a second before contact. That does not prove a continuous half-second warning. At step 32671 the Statue had seen the guard, but only 5 and 4 cells qualified.
- At step 32730 the head still contributed 3,004 and 2,958 strong pixels. Only 8 and 7 cells cleared the contrast threshold. Neither eye passed on that last stride. Do not count the bright first catch frame as advance warning.
- In the lunge both eyes passed at catch steps 0, 72 and 84. The head had no projected pixels at 6 and 18. Both means were 15.9 at 36. The black frames at 85 and 120 and the title at 180 and 240 have no contrast comparison.
- On the delayed route a head projected at steps 35296, 35386 and 35494. None had a strong changed head pixel in either eye. No paired or single-eye sighting was established. Of 27 delayed samples, 26 were scored and the [Camera 5 refresh](#what-changed-on-camera-5) was not.

The last five columns are left / right. A projected head alone does not show that the player could see the Statue. Dark exit frames stay in the table. The [sentry slit](lead-1056-sentry.md#both-eyes), [Listener approach](lead-1055-armour.md#both-eyes), [Workshop doorway](lead-1054-trolley.md#both-eyes), [scaffold sprint](lead-1053-scaffold.md#both-eyes) and this last stride still need work. This is not a visibility pass.

| Visit | Step or catch offset | Action | Projected head px | Strong there | Cells | Mean change | Both tests |
| --- | --- | --- | --- | --- | --- | --- | --- |
| rush | 32546 | grip-out | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | 32568 | hold-short | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | 32569 | push-away | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | 32605 | leave-mid | 115 / 116 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | 32641 | outside-box | 131 / 132 | 93 / 0 | 4 / 0 | 18.4 / 0 | no / no |
| rush | 32659 | side-box | 141 / 145 | 101 / 103 | 6 / 3 | 20.2 / 26.9 | no / no |
| rush | 32671 | warning-box | 153 / 148 | 111 / 111 | 5 / 4 | 23.8 / 25.6 | no / no |
| rush | 32686 | see-statue | 287 / 286 | 229 / 230 | 8 / 8 | 26.2 / 25.7 | no / no |
| rush | 32701 | nearer | 594 / 598 | 491 / 490 | 13 / 12 | 29.3 / 29.3 | yes / yes |
| rush | 32713 | west-suits | 1472 / 1467 | 1220 / 1245 | 32 / 35 | 27 / 25.6 | yes / yes |
| rush | 32716 | last-rule | 1929 / 1920 | 1608 / 1636 | 39 / 43 | 27.6 / 25.9 | yes / yes |
| rush | 32726 | lift-eyes | 7420 / 7322 | 6121 / 6049 | 141 / 139 | 26.7 / 25.7 | yes / yes |
| rush | 32730 | last-stride | 3007 / 2960 | 3004 / 2958 | 8 / 7 | 43.5 / 47.8 | no / no |
| rush | catch +0 | crossing-box | 9106 / 8958 | 8927 / 8792 | 10518 / 11758 | 46.7 / 48.5 | yes / yes |
| rush | catch +6 | caught | 0 / 0 | 0 / 0 | 15721 / 17227 | 45.3 / 44.8 | no / no |
| rush | catch +18 | caught | 0 / 0 | 0 / 0 | 95 / 199 | 19 / 24 | no / no |
| rush | catch +36 | caught | 101728 / 101875 | 24803 / 30927 | 637 / 729 | 15.9 / 15.9 | no / no |
| rush | catch +72 | caught | 338399 / 333221 | 334481 / 328164 | 24022 / 23719 | 186.1 / 186.4 | yes / yes |
| rush | catch +84 | caught | 338399 / 333221 | 334481 / 328164 | 24022 / 23719 | 186.1 / 186.4 | yes / yes |
| wait | 34681 | wait-box | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34706 | grip-out | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34728 | hold-short | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34729 | push-away | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34765 | leave-mid | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34801 | outside-box | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34831 | warning-box | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34890 | last-stride | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 34918 | by-cannon | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35113 | armour-arch | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35152 | enter-court | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35296 | face-east | 15 / 16 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35386 | below-bust | 19 / 20 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35494 | inside-door | 36 / 36 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35563 | end-desk | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35623 | look-north | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35635 | stop-restart | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35680 | short-j11 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35695 | work-j11-1 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 35920 | work-j11-16 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 36145 | work-j11-31 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 36160 | work-j11-32 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 36175 | release-j11 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 36205 | lower-j11 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 36266 | check-court | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wait | 36388 | after-j11 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

## Reproduction record

MEASURED: follow the [repeat instructions](../../FLOWS.md#from-the-sentry-box-to-the-security-office). The [recorder](../../tools/lib/return-xr-live.mjs) ran the compiled game in Quest 3 emulation. A second local reader without game or replay imports reconstructed the movement, checked the physical inputs and decoded the original eye pairs and lossless differences. It agreed on each scored eye. The readers do not replace a fresh human review.

| Visit | Packets incl. tail | Tail | Movement steps | Rules callbacks | Stereo samples | Picture draws | Altered copies rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rush | 958 | 9 | 32731 | 2183 | 23 | 61 | 32 |
| wait | 1069 | 0 | 36388 | 2426 | 27 | 81 | 46 |

Across 2 visits: 2,027 packets, 69,119 movement steps, 4,609 callbacks, 50 stereo samples, 142 image draws, 45 scored comparisons, 78 rejected changes on temporary copies and 242 local replies. No failed or blocked requests or page errors. The recorder omitted main-canvas draws on 1855 packets outside the photographed action. The game still ran. No headset speed conclusion follows.

The first tape draft reused a marker name. It stopped before either recording. An early diagnostic expected the view to be clear one rules interval after leaving cover. The actual cut there was 2/18. The check now follows the complete fade, including that sample. Nonzero timed exits through the status check: 439compareExit (1). Both visits stayed intact.

- Game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, tree f9e332d4102893298fee460a1eabf8be7ea01058. Runtime manifest 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2. Compiled script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce. Chromium 159.0.8154.6. Renderer ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- Earlier survivor 5ffaea77abbc636e8bbf670a25ffea2e67f2b602e5f443c0357eea7af3e452b1. Inputs 111450f1cacaf1847b8a64d0dd8048fa78fb945325269be33328a23bd2179313. Player and controls c5823c4512fde2f4a54e0f79a5ed7740ce79555c9ecc8968625490f590a621b3. Rules d6b4367f46783647b4aec469256fdb0b7ba8527815be0a7ab6c8e0dd3fce8c57. Patrols fa81208fe76ac54361da5585fa20b76059291e0f6cc45e79888d2cfb44722fb2. Shared run after the wait abd4e4f16062fc55eb97d4c15ae9b3dab687f97ccdf9d48ed119fee4ebe2f0a9.
- Recorder contact ed4ce5b8262a46b1219dc3f4db5441a32846ff3e7ef8cf2cfba9711cb3503046. Neutral continuation inputs a42a5c8c832a01cb62d6ab14fa5f7532a59b4740ac846fb27c79d08976bb61dd, movement 4489a492e3b6598a2b06dee98d2126979322a01323fd803c284c65a2f57cb5fe. Displayed positions checked 567, hashes f1b690d21a4be13325e2d50c72deaf8b9c53ec59223b902ab11a16ed9499e259 and 5f54d1e4defef7b424f96afe408698ed0c0ad5cc045832785255345edf39d15c.
- Largest residuals: body position 0 m, angle 7.105427357601002e-15 degrees, beam 1.1102230246251565e-16, view 0.000006924807679858096 degrees, eye midpoint 0 m, spacing 1.0132851363531259e-9 m, path 7.105427357601002e-15 m, second reader 0 m.
- Matched replay 65d25f7a58fd5c5a79446f9f7660c5be45257a26e97be502b261f81de94434f7. Separate reader bdb1c761e39f283dfa0718a11d4b59ed9255f6ab9699e1d32464f841ef0627fe. [JPG assembly](../../tools/lib/return-xr-stills.mjs) 550f571886bdbde00f14222917a2d6392470719a11932f3168a1030ec9065536. Evidence eb7a1371373c7460e56164ac1e7eb0b736915d7a1e9569c64d60d4cbcf174635.
- rush: 5946f5dcac21de7079118d6e9c428868670c43091a847e3e035ce91ac6eac208 (visit), 92bd2f393e59ca9ea53d82066565141173e7a9d317b20e100565b488088c8661 (observations), c4c70b17afe0fbf02356d15d72caf816337ad2bd0696db04a3f06a2326986694 (inputs), 148112e6d525ad4170b059963a3b258434ef0f264561089d2fe3eea519c0d8fc (recorder), 7ca8901f211c3a1f77aba238d4363175866c3c4af5639ce6e85143ebb0379973 (movement), b503daeb892b35fcf1b656449e3e6f0ec884b7fe4bde68f9c6ed09542ac3ea07 (actors).
- wait: 73d632591f16d10e98aca2f06abc12f1bf62da6b784538dbb6a4b001ebff4d78 (visit), 9e0f781758fdbeb6a724bfd2309ac709b3455044670dfb64018c7974bba9a73c (observations), 1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a (inputs), 24bd0b7460888297cb6ca4333d1866248d1b3d5ca3fff2d94d2c88ebd5a11774 (recorder), 31bed7e197b6339f389535d532771b8358ff98f4aed21ff98dce89415db58db7 (movement), 94792e631dbcd22149ca061dbd5a8b7975aa49fc4968bc119b780b0b8fc90784 (actors).

## Next playable step

R582. Keep the 1069 controller packets from the title, inputs 1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a, through movement step 36388, 2,426 rules callbacks and 606.25 s. Keep the stationary catch as a control. With no teleport, reset, patrol placement or forced hiding, use the stick to reach the middle office locker H22, enter it by hand and try to survive to dawn. Check what is visible during the approach and from inside. Keep the night report, any missed grab, pursuit or catch and the return to the title. Result UNKNOWN.
