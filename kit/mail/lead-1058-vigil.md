# Lead 1058 · Dec 22, 2026 · The last hour in the office

MEASURED: the guard on the [delayed return from the sentry box](lead-1057-return.md#the-recorder) can finish this night. In emulated VR, the guard crossed the Security office, opened the middle locker with the left hand and made it to 6 AM. Staying beside the repaired recorder ended the same night at 5:39 AM. The Statue caught the guard there.

The difference was not simply being hidden. In a third, input-only replay, stopping the pull just short left the guard outside the locker. That guard survived too. These are three tests of one night, not odds of survival.

## What the player sees

MEASURED: each sheet has three stereo pairs. The upper strip of each row is a separate caption. The rest is the first draw in both 640 × 640 eyes, without brightening, a mask or a substituted camera. The [spoiler walkthrough](../../README.md) lists the route and the times on the tablet.

- [1094 · Staying beside the recorder](../../deliver/Horror%20VR%20Game%20-%201094%20-%20Statue%20catch%20at%20the%20recorder%20after%20three%20repairs%20in%20emulated%20VR%20-%201280x2100.jpg). The green repair light stands out in the last sampled office view before contact. A bright, featureless Statue stand-in fills both eyes during the catch. The loss report is small.
- [1095 · Turning to the locker](../../deliver/Horror%20VR%20Game%20-%201095%20-%20Approaching%20the%20office%20locker%20and%20pulling%20it%20open%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The instruction touches the left eye's edge. The nearly black glove is hard to see beside the green frame on the missed grip. The handle lights up on the pull.
- [1096 · Waiting inside](../../deliver/Horror%20VR%20Game%20-%201096%20-%20Looking%20through%20the%20office%20locker%20slat%20and%20turning%20right%20in%20emulated%20VR%20-%201280x2100.jpg). A pale strip across the desk dominates the opening. With the head turned 80° right, most of the view is black. The exit instruction stays in view. At 5:59 AM the guard is looking through the slat again.
- [1097 · Six o'clock](../../deliver/Horror%20VR%20Game%20-%201097%20-%20Front%20doors%20at%20dawn%20and%20the%20night%20report%20after%20three%20repairs%20in%20emulated%20VR%20-%201280x2100.jpg). The chain across the blue front doors falls to the floor. The title shows the win in small print.

## One night, three endings

MEASURED: [the recorded tapes](../../tools/lib/vigil-xr-route.mjs) start on the title screen. Each uses seed 19, Night 1, the same controller inputs for the first 1069 packets, 2,426 rules callbacks through 606.25 s and the same first 36,388 movement steps. The comparison checks the head, hands, player, stick motion, three patrols and visible figure positions against the previous visit. No checkpoint, teleport or saved player state supplied the start of the last leg.

| Tape | Evidence | After checking Cameras 4 and 5 | Hides | Result |
| --- | --- | --- | ---: | --- |
| stay | XR and input replay | No movement, no new head or hand pose | 3 | Statue, 5:39 AM |
| locker | XR and input replay | Sneak to the door and pull to 201 mm | 4 | Win, 6 AM |
| short | Input replay | Same route and head turn, stop at 199 mm | 3 | Win, 6 AM |

MEASURED: the [replayed inputs](../../tools/lib/vigil-xr-play.mjs) and the browser agree on the repairs. The Workshop alarm broke at 30 s and cleared at 222.75 s. The Armour hall motion sensor broke at 285.25 s and cleared at 343.5 s. The recorder failed at 532.25 s and came back at 602.5 s. The four hiding places on the winning XR route were the sheeted scaffold, trolley, sentry box and office locker. The guard knocked the bucket once and drew one earlier Listener chase.

Only the left grip positions at steps 36949, 36951 and 36952 differ between the full pull and the short one. The short pull causes no new use, body slide or change of phase. All three patrols match all the way to dawn. That control has no captured eye views.

## The office locker

MEASURED: the [stride check](../../tools/lib/vigil-xr-trace.mjs) rebuilt every movement step on the walkable grid. The guard backed away, turned, crossed the office and faced the door. There were 364 moving steps for 6.067 m of sneaking, 120 turning steps and no blocked stride. The move into the locker is separate.

| Action | Step | Rules s | Body | Pace | x, z in metres |
| --- | ---: | ---: | --- | --- | --- |
| back-from-rack | 36448 | 607.25 | free | sneak | 25.300, 37.717 |
| across-office | 36508 | 608.25 | free | still | 25.300, 37.717 |
| past-chair | 36628 | 610.25 | free | sneak | 23.300, 37.717 |
| opposite-locker | 36752 | 612.5 | free | sneak | 21.233, 37.717 |
| see-locker | 36812 | 613.5 | free | still | 21.233, 37.717 |
| stand-locker | 36873 | 614.5 | free | still | 21.233, 38.717 |
| entry-start | 36961 | 616 | entering | still | 21.233, 38.728 |
| entry-end | 37032 | 617 | entering | still | 21.200, 39.500 |
| behind-slat | 37036 | 617.25 | hidden | still | 21.200, 39.500 |
| look-out | 37055 | 617.5 | hidden | still | 21.200, 39.500 |
| last-look | 43185 | 719.5 | hidden | still | 21.200, 39.500 |

MEASURED: the [handle check](../../tools/lib/vigil-xr-locker.mjs) uses the real moving edge of the 360 mm door, not its rest position. A squeeze 141 mm away missed the 140 mm reach. Arriving with a closed hand did not take the handle. A release and fresh squeeze did. The leaf followed the hinge until the pull reached the 200 mm limit. The last millimetre of glove travel did not move the edge beyond that limit.

| Action | Step | Glove pull mm | Edge depth mm | Glove to edge mm | Door angle ° | Near | Held | New uses | Board whole L / R |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | --- |
| outside-grip | 36897 | 0 | 0.000 | 141.000 | 0.000 | no | no | 0 | true / true |
| miss-locker | 36898 | 0 | 0.000 | 141.000 | 0.000 | no | no | 0 | true / true |
| arrive-closed | 36910 | 0 | 0.000 | 0.000 | 0.000 | yes | no | 0 | true / true |
| open-again | 36916 | 0 | 0.000 | 0.000 | 0.000 | yes | no | 0 | true / true |
| take-locker | 36917 | 0 | 0.000 | 0.000 | 0.000 | yes | yes | 0 | true / true |
| pull-50 | 36923 | 50 | 50.000 | 0.000 | 7.984 | yes | yes | 0 | true / true |
| pull-100 | 36929 | 100 | 100.000 | 0.000 | 16.128 | yes | yes | 0 | true / true |
| pull-150 | 36935 | 150 | 150.000 | 0.000 | 24.624 | yes | yes | 0 | true / true |
| pull-199 | 36941 | 199 | 199.000 | 0.000 | 33.558 | yes | yes | 0 | true / true |
| wait-short | 36948 | 199 | 199.000 | 0.000 | 33.558 | yes | yes | 0 | true / true |
| pull-last | 36949 | 201 | 200.000 | 1.204 | 33.749 | yes | yes | 1 | true / true |
| keep-last | 36951 | 201 | 200.000 | 1.204 | 33.749 | yes | yes | 1 | true / true |
| release-locker | 36952 | 201 | 191.667 | 11.136 | 32.168 | yes | no | 1 | true / true |
| before-entry | 36960 | 199 | 125.000 | 83.006 | 20.318 | yes | no | 1 | true / true |

A 199 mm hold spanned a rules callback without spending a use. The 201 mm pull produced one new use at step 36949. The hand let go before the rules consumed the request at step 36960, 616 s. The guard began to slide at 36961. The 72-step body movement and the rules countdown are distinct. The hiding event came at 617.25 s. The first hidden body step was 37036. The checked inside grip offered a push to exit, not another entry.

### The edge of the instruction

MEASURED: at steps 36782 and 36812 the view had turned 30° beyond the outside instruction. The board extended past both eyes, but the board has transparent margins. Yellow-white pixels reached column 639 in the left eye on rows 412–414 and 422–425. The equivalent pixels in the right eye reached 620, with 19 columns left. At 36842 the board had followed the turn, fit both eyes and left a positive margin on both sides of the stereo pair.

The [pixel check](../../tools/lib/vigil-xr-sight.mjs) counts red at least 120, red at least green, green above blue and blue at least 60 in these particular dark views. The count is not text recognition. Contact with the edge is not proof that a letter or a word is missing. Keep the original draws and the settled frame as the comparison for R583.

## Patrols and sound

MEASURED: at the recorder the Statue started pursuit at 677.25 s with a pre-move distance of 7.926 m. It caught the guard at 679.25 s with a post-move distance of 0.841 m. The [patrol check](../../tools/lib/vigil-xr-sight.mjs) reconstructs the partial path between nodes. It checks the sight line and previous position for detection, then the new straight and walking distances for contact. A short walking distance or a music request alone is not a catch.

| Rules s | Statue | Before m | Sight limit m | Line | Detected | After m | Path m |
| ---: | --- | ---: | ---: | --- | --- | ---: | ---: |
| 677.25 | chase | 7.926 | 8 | yes | yes | 7.027 | 7.136 |
| 677.5 | chase | 7.027 | 8 | yes | yes | 6.243 | 6.337 |
| 677.75 | chase | 6.243 | 8 | yes | yes | 5.467 | 5.533 |
| 678 | chase | 5.467 | 8 | yes | yes | 4.678 | 4.733 |
| 678.25 | chase | 4.678 | 8 | yes | yes | 3.890 | 3.939 |
| 678.5 | chase | 3.890 | 8 | yes | yes | 3.097 | 3.139 |
| 678.75 | chase | 3.097 | 8 | yes | yes | 2.328 | 2.339 |
| 679 | chase | 2.328 | 8 | yes | yes | 1.589 | 1.589 |
| 679.25 | chase | 1.589 | 8 | yes | yes | 0.841 | 1.002 |

On the locker leg, the nearest of 28 sneak sound requests was at 614.75 s. The Listener was 37.099 m away by the path, outside the 2.5 m hearing radius. The noisy locker entry at 617.25 s put it 32.583 m away, outside the 12 m radius. Its last hearing time stayed at 130.5 s. No new pursuit started.

The closest horizontal distance from the guard's hiding position to the Statue in the rules was 10.555 m at 685.25 s. The closest direct distance using the navigation position was 10.364 m at 685.5 s. These use different positions for the guard. Neither measures how well the player can see the Statue.

These are the ranges of music requests after the recorder, in rules time. The checks also cover heartbeat, 411 hidden callbacks with held breath, the hunt, scream and delayed impact on the loss, and the dawn request with the chain set to drop on the win. Audio output was disabled. What a player actually hears is UNKNOWN.

| Visit | Creature | Rules seconds in music range |
| --- | --- | --- |
| locker | statue | 673.75 to 693.25 |
| locker | lamp | none |
| locker | listener | 626.25 to 642.75, 683.5 to 694.5 |
| stay | statue | 670.25 to 679.25 |
| stay | lamp | none |
| stay | listener | 624.25 to 644.75 |

## Both eyes

MEASURED: the [contrast reader](../../tools/lib/van-xr-pixels.mjs) checks the same pose with the Statue drawn, removed and drawn again. The restoration must match the original pixels. Test each eye separately. Count 4 × 4 cells with absolute mean luminance change above 12. Require at least 12 such cells, a mean change of at least 16 there, and at least one strong changed pixel inside the projected head. A strong change has absolute summed RGB change above 9. Both eyes must qualify during the night, before contact, for a paired warning.

- Standing beside the recorder: paired warning steps none. Steps with exactly one qualifying eye: none. The Statue's drawn position was 100.5° to the right when pursuit began and 101.7° to the right at the last sampled free view, step 40708. Its head was outside both eyes in all seven night samples. The five nonblack lunge samples passed in both eyes, but only after contact.
- Heading to the locker: paired warning steps none. Only steps 41101, 41131 had a projected head. At those steps, with the head turned 40° and 80° right, every pixel in that projection was black in both original eye views. Removing the Statue changed zero pixels in either eye in all 29 night samples. Sampled hidden steps: 37055, 37591, 39601, 40441, 40636, 40756, 41101, 41131, 41191, 43185.

The guard never got a visible Statue warning in these samples. This does not establish that a creature in clear view failed to render. What a player could see between samples, or after turning toward the threat at the recorder, is UNKNOWN.

The table includes the black entry and the visible part of the catch. The last five columns are left / right. A projection through the door, a head outside the field of view, a dark frame and an illuminated lunge are different observations. None on its own proves that the guard received a warning in time.

| Visit | Step or catch offset | Action | Projected head px | Strong there | Cells | Mean change | Qualifies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| locker | 36448 | back-from-rack | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36508 | across-office | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36628 | past-chair | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36752 | opposite-locker | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36782 | see-locker-half | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36812 | see-locker | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36842 | offer-locker | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36873 | stand-locker | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36898 | miss-locker | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36910 | arrive-closed | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36916 | open-again | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36917 | take-locker | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36929 | pull-100 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36948 | wait-short | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36949 | pull-last | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36952 | release-locker | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36961 | entry-start | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 36991 | entry-mid | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 37032 | entry-end | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 37055 | look-out | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 37591 | watch-2506 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 39601 | watch-2640 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 40441 | watch-2696 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 40636 | watch-2709 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 40756 | watch-2717 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 41101 | watch-2740 | 217 / 221 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 41131 | watch-2742 | 85 / 87 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 41191 | watch-2746 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| locker | 43185 | last-look | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | 36448 | recorder-36448 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | 37528 | recorder-37528 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | 40228 | recorder-40228 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | 40528 | recorder-40528 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | 40588 | recorder-40588 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | 40648 | recorder-40648 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | 40708 | recorder-40708 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| stay | catch +12 | recorder-40756 | 4815 / 4811 | 2180 / 2234 | 85 / 85 | 36 / 36.7 | yes / yes |
| stay | catch +18 | caught | 7216 / 7199 | 3056 / 3112 | 124 / 127 | 37.2 / 37.1 | yes / yes |
| stay | catch +36 | caught | 72751 / 72823 | 48564 / 49229 | 310 / 368 | 19 / 20.4 | yes / yes |
| stay | catch +72 | caught | 315426 / 310715 | 306605 / 302450 | 22225 / 22088 | 121.4 / 122.3 | yes / yes |
| stay | catch +84 | caught | 315426 / 310715 | 306605 / 302450 | 22225 / 22088 | 121.4 / 122.3 | yes / yes |

### The loss

MEASURED: the first recorded catch draw is already 12 display steps past the loss. The guard's flashlight was off. The effect controls its own light and blackout. The title returns at 180 steps with one report: “Night 1: The Statue caught you at 5:39 AM, with 3 of 3 faults fixed.”

| Steps after contact | Phase | Catch beam | Black | Fade |
| ---: | --- | --- | --- | ---: |
| 12 | caught | off | – | 0.000 |
| 18 | caught | off | – | 0.000 |
| 36 | caught | off | – | 0.000 |
| 72 | caught | on | – | 0.000 |
| 84 | caught | on | – | 0.000 |
| 85 | caught | on | black | 1.000 |
| 120 | caught | on | black | 1.000 |
| 180 | title | – | – | 0.000 |
| 240 | title | – | – | 0.000 |

## Dawn and the title

MEASURED: 5:59 AM is still on the night clock in the last sampled locker view. The 2,880th callback, at 719.75 s, ends the night. The display reads 6 AM. The front-door camera has a light of its own. This is not a late flashlight input. The first draw after the transition, 15 display steps in, is black as the camera leaves the hiding height. The chain is still up at 60. The closing words are present at 90. The first link is down from 1.15 m to 0.05 m by 180.

The check compares the transforms of the nine links and the lock to the falling motion, including the reset on the title. Each offset is from the end of gameplay, not from the first captured picture.

| Offset | Phase | Board | Fade | First link height m | Lock height m | Angle rad |
| ---: | --- | --- | ---: | ---: | ---: | ---: |
| 15 | dawn | none | 1.000 | 1.150 | 0.850 | 0.000 |
| 60 | dawn | none | 0.000 | 1.150 | 0.850 | 0.000 |
| 90 | dawn | words | 0.000 | 1.036 | 0.739 | 0.134 |
| 120 | dawn | words | 0.000 | 0.643 | 0.396 | 0.599 |
| 180 | dawn | words | 0.000 | 0.050 | -0.030 | 1.300 |
| 240 | dawn | words | 0.708 | 0.050 | -0.030 | 1.300 |
| 300 | dawn | words | 0.850 | 0.050 | -0.030 | 1.300 |
| 360 | dawn | words | 0.850 | 0.050 | -0.030 | 1.300 |
| 389 | dawn | words | 0.850 | 0.050 | -0.030 | 1.300 |
| 390 | title | title | 0.944 | 1.150 | 0.850 | 0.000 |
| 450 | title | title | 0.000 | 1.150 | 0.850 | 0.000 |

The title at 390 still carries the transition. At 450 it is clear. The saved report reads: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

## Reproduction record

MEASURED: [run the checks](../../FLOWS.md#from-the-security-office-recorder-to-dawn). The [recorder](../../tools/lib/vigil-xr-live.mjs) used the unchanged compiled game, Quest graphics and emulated Quest 3 controllers in Chromium 159.0.8154.6 on ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Two visits, one at a time. No replacement game code, accelerated night rules, public deployment or physical device. The [checks](../../tools/lib/vigil-xr-check.mjs) reject altered copies in memory, then verify that the original decoded data is intact. The [sheet writer](../../tools/lib/vigil-xr-stills.mjs) uses only the first, unmasked draws.

| Visit | Packets incl. tail | Tail | Movement steps | Rules callbacks | Stereo samples | Picture draws | Altered copies rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| locker | 1245 | 10 | 43186 | 2880 | 40 | 98 | 54 |
| stay | 1150 | 8 | 40756 | 2718 | 16 | 40 | 17 |

Totals: 2,395 packets, 83,942 movement steps, 5,598 callbacks, 56 stereo samples, 138 image draws, 41 paired comparisons and 242 local responses. There were no failed or blocked requests or page errors. 71 altered cases rejected. Packets without a main-canvas draw: 1162 on locker and 1130 on stay. These are sampled stills, not a movie or a frame-rate test. See the replay guide for which earlier draws are omitted.

The separate read compared movement, pose, ending, warnings and both eyes against the saved images and game observations. Maximum grid-position difference: 7.944109290391274e-15 m. The primary check's largest residuals were 0 in position, 7.105427357601002e-15 in orientation, 0 in beam position and 7.105427357601002e-15 in patrol distance. The extra head turn is relative to the body; it is not a stick turn.

Diagnostic exits through the status tick: 440prior (1), 440chosenPaths (1), 440lockerWords (1), 440doorNotes (1), 440afterLocker (1). The initial history check used a copied digest assertion. The first input comparison missed the relative head turn in the short-pull control. One text inspection read the image-free observations instead of the full visit. The first dawn check mistook an automatic camera light for the guard's flashlight.

At display 1103, the browser and the input replay returned 7.983557422775682° and 7.983557422775684° for the same hinge. The check now uses the sentry box's angular tolerance only for the angle. Door centre, width and handle still have to match exactly. Separate tests rejected a shifted hinge centre and a wrong angle. No player state changed and neither visit was recorded twice.

SHA-256 receipts:

- Base 5ad3f66fdc75185eb43467e78b864ffb52419e34, game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, game tree f9e332d4102893298fee460a1eabf8be7ea01058, manifest 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2, compiled script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce.
- Previous visit 73d632591f16d10e98aca2f06abc12f1bf62da6b784538dbb6a4b001ebff4d78, shared inputs 1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a, initial rules f83d668b026cb3ad212c27b71784ccda03104c598b3f391fe04df5f313b02765, patrols 94792e631dbcd22149ca061dbd5a8b7975aa49fc4968bc119b780b0b8fc90784, poses 6b42314f3e58d3bece7d51039eb52d4b97d95186a724bb9e85071cbd630a6cb4.
- locker: 5b5c20ecd8e66a38daa6c267ad15808553f50cf7f49f63edf1c776f64f973359 (visit), 5ac2ba1938209be5837816c7c7e7ba653f7ff54d8da190d38aea34e7bb824fab (observations), 9800c4e0c4954701a313a4d182896d001002b1dcdfaaaf3064a3019f94a920a4 (inputs), e7136c69f88c4fe9878bf185e2245a1dffe5aee4518d8059913934acb1c7dd8b (recorder), d023caa738185edfa7fc02cb926c0f207139a437c4adefd3ea7f361b7278a97c (movement), f0d29b06e0dc95d8e81a7a9632d83cd74735e3720a10a0dc797dbceb94a70703 (actors).
- stay: b900b69aab3e378afbcd221db3ce978910fede90eca976e4ea3d2c9870c75b68 (visit), 6211ad9347315d5aa608583318daa703d88a98aa2e23dc748bc7aa9360316872 (observations), a42a5c8c832a01cb62d6ab14fa5f7532a59b4740ac846fb27c79d08976bb61dd (inputs), 8ea8ad8c3ff1e65d48aa90e1e020a8147736e31dfa7911faafbbd3bee7690507 (recorder), 4489a492e3b6598a2b06dee98d2126979322a01323fd803c284c65a2f57cb5fe (movement), 8211f05d1e556c7e55575e1739a0af64b198684a1b96eb48660198700fdd756b (actors).
- Input-only control 3bc9f8022c27e3240ffe9d78d3c842cb8d2d442405a13b46b42bbf7c64a8010a, movement af8b44ecbdb0c34d724bd114b9f9f11ed0ed559c4542409bcb5f021a58d86d0e.
- Matched check 1eccf0eddc8e7887b114051bd164820a7708aefb611d08ce6503eb618b851145, separate check a7ecccabdb828af9212a21a36bbd987fc004c398cfff124a67afa75944249114, sheet record 6d531f2cd1b27cc73751a5a83ce7f2a88ba031c59430da849be70127f20e61d8, local seal c898db2eff4b788e56c229d6eb3a730e23dedae52491f5047bc6cb626b873ae5.

## Next playable step

R583. Isolate the entry text for the office locker. Keep the original saved views at 36782, 36812 and 36842, including both eyes. Look first at the [prompt context](../../src/xr/index.js#L330), [follow limits](../../src/xr/numbers.js#L435) and [words](../../src/xr/words.js). Test whether letting this instruction follow the turn a little earlier keeps it inside both eyes. Do not change the other jobs, exit prompt, text size, reach or walking rules.

Keep the originals alongside the trial. Check the approach, the missed squeeze, the real handle throughout the hinge motion and the view of a creature at the edges. Reject a change that merely trades an edge for an obscured grip or a hidden threat. Preserve the 199 and 201 mm outcomes, fades, patrols and both reports. Do not rerender an intact baseline. Keep the original comparison renderer; use the [managed GPU](../addenda/02-cloud-gpu.md) if a render fails.
