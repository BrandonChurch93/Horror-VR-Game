# R645: the last turn before the Listener catches the guard

Dec 23, 6:20:28 PM MT. Job 492, lead 1110. MEASURED in emulated VR on the existing game 03fa13168ff738a2bad1ede7984aa93237279b02. No gameplay change, site update, quality round or physical Quest measurement.

## What the player can do

Start a night at the office, take cover in the hollow tree and come back to the burst pipe. Instead of standing square to the wheel, sneak to its side. Keep a glove on the rim and look right. At step 7242 the Listener stand-in is coming in on the right. The wheel and red signal are still visible on the left. The timer says 1.5 s. At 7290 it says 0.8 s. The next simulation step is the catch. The player never has to let go to get that view.

MEASURED: the final free sample had 5.25 s of credited work. The next rule update credited another quarter second and recorded the catch at 121.5 s. The guard had 5.5 of the required 6 s, not a completed valve or a loss with exactly 0.8 s left. The recorded outcome names the Listener, lists J4 as unfixed, one hide and zero jobs fixed. The displayed figure is rounded, not the authoritative remaining work at contact. The longer recording and the view with the light on match through their 335 common input packets. They take different numbers of camera exposures. Do not treat the two recordings as consecutive movie frames.

## Pictures

All three sheets use the original game view, complete left and right eyes, with captions outside the image. No lighting change in post, crop, diagnostic redraw or substitute enemy. The [capture script](../../tools/lib/valve-glance-stills.mjs) checks each against its own receipt.

- [1278: watching the Listener and getting caught](../../deliver/Horror%20VR%20Game%20-%201278%20-%20Turning%20the%20Storage%20wheel%20as%20the%20Listener%20closes%20in%20and%20catches%20the%20guard%20in%20emulated%20VR%20-%201280x2100.jpg). Original 640 × 640 pixels per eye. Steps 7242 and 7290 from the flashlight run, 7291 from the matched catch.
- [1279: clipped valve instruction](../../deliver/Horror%20VR%20Game%20-%201279%20-%20Clipped%20valve%20instruction%20before%20and%20after%20raising%20the%20tablet%20in%20emulated%20VR%20at%202x%20-%201280x2100.jpg). Steps 7053, 7137 and 7167. The tablet rises between the first two. Look at the start of “Turn” on the left edge, especially in the right eye.
- [1280: warning over Camera 1](../../deliver/Horror%20VR%20Game%20-%201280%20-%20Cloakroom%20warning%20as%20the%20tablet%20lowers%20in%20emulated%20VR%20at%202x%20-%201280x2100.jpg). Steps 534, 535 and 551. The notice returns while the tablet is still moving. Both this and 1279 use 320 × 320 per eye doubled without smoothing.

## Three ways to miss the Listener

All tests begin at the title on seed 666. The [previous walk](lead-1109-topple.md#next-playable-step) found a bearing, not visibility. In this run the guard used the sticks and the tracked head. No forced view, actor placement, change of speed or collision bypass.

- MEASURED with the ten-second wait and a 109 degree look at 7737: the mapped volume of shelf rack_n1 intercepted all 8 left and 7 right projected head rays before the target. Removing the tablet and words did not expose a single changed Listener pixel. This bounds a shelving obstruction, not a test of individual boards. The grip had ended at 7724.
- MEASURED with a 7.5 s wait and a 154 degree look at 7752: the hand also released at 7724. The Listener changed 0 / 211 pixels with the tablet up and 453 / 468 with both tablet and words removed. These are all changed pixels, not just the head. In a separate angled approach after the same wait the hand was still on the wheel at 7752. Only 6 / 14 strong changes lay in the head region.
- MEASURED without waiting: 42 diagonal sneak steps, 98 mm forward lean, 1.47 m tracked eye height. The left, right, tablet and swapped visits followed the same head and body path. Each had 112 held poses, 6957 through 7290, out of 335 input packets. With the light on and 640 pixels per eye at 7242, 1,721 / 1,698 strong changes lay in the projected head region. The wheel contributed 6,288 / 4,488 strong changes. There were 717 / 1,233 red pixels in the warning area. Both lines fit.

“Strong” means that omitting the subject changed the mean RGB by more than three code values. A head count uses the projected head rays, not a segmentation of the face. Red means a red channel of at least 128 and at least twice each of green and blue within the enclosing projected light box. It is not an object ID. Values separated by a slash are left eye then right eye. UNKNOWN: recognition, comfortable reach, legibility and timing on a physical headset.

## Two problems at the valve

MEASURED at 320 pixels per eye: both instruction rectangles extend beyond the display by 6987 in the tablet visit, but every measured bright letter centre still fits at that sample. At 7053, before the tablet rises, 9 / 843 of the first line’s 10,280 bright texture samples are outside the left edge. The same loss appears at 7137 with the tablet up and on both other-hand controls. The countdown is intact at those samples. At 7167 the lettering fits but the instruction alters 106 / 164 pixels inside the tablet strip. At 7203 the first row clips again, 77 / 940. This is not a count of letters or display pixels lost.

MEASURED at 7212: with the left glove on the rim, the tablet alone covers all 135 / 229 red pixels. With the other grip the text drops 18 / 21 red pixels below the threshold, leaving 117 / 208. At 7242 all 188 / 318 remain in both 320-pixel tablet runs. These are separate failures. Moving only the text will not uncover a light behind the tablet.

## Earlier turn

The VR owner supplied a proposed one-setting change: let the wheel instruction follow a head turn at 22 instead of 35 degrees. Its patch has hash 35e7ae6422709e20caf23de3b0ec7db76df5440d577a5fd5d4e465acde3ace69. Applying it in isolation reproduces proposed numbers.js blob 60b7a6fd84b58371b28b3f2ca3857824973fb29b. The game still has 5bc030c3233c6de2b26ad8322cac8ead2733f386. The owner's note conflated the rectangle leaving the display with letter loss. At 6987 the former is measured, the latter is not.

MEASURED by [replaying the placement code](../../tools/lib/valve-glance-geometry.mjs), not a trial render. Rebuild the tablet from the hand, compare the stock board with recorded transforms and both rounded bounds, then change only the J4 threshold in memory. Four visits of 128 tracked poses each include the approach before the grip. The first three have 65 original poses each with some part of the board outside at least one eye. The swapped visit has 61. At 22 degrees all four have zero. That is not enough for acceptance.

- At 7203 the right eye’s top edge of the countdown row narrows from 62.65 to 46.45 pixels. At 7197 the left edge of the first row in that eye shortens from 7.83 to 6.21 pixels. These ratios use whole original rows, not already clipped ink.
- At 7056 in the swapped run, 19 / 22 red pixel centres now project into bright lettering instead of zero. At 7197 in the left-hand tablet run, 52 / 29 wheel pixel centres now project into it. At 7164, 52 lettering samples newly fall on the right eye’s repair strip. At 7167 the 1,821 / 2,980 samples on that strip are unchanged.
- Across 17 sampled poses per visit, no projected bright letter centre fell on the submitted video or buttons at the proposed angle. No strong projected head centre tested inside the proposed bright fill. These tests do not include filtering or dark strokes. The 22 degree result is a hypothesis with measured drawbacks, not a fix. No product patch taken.

## Cloakroom

MEASURED on a separate walk to H21: the empty rail refuses the press at 441. The tablet is up from 443 through 534. With the head turned away the timed warning returns at 535, changing 626 / 826 pixels of Camera 1. At 536 it changes 76 / 143 pixels on the camera controls. The tablet still draws at 550 but not 551. The warning lasts through 590 and expires at 591. The no-tablet control has the same expiry. Check the actual lowering animation, not just the Boolean that requested it.

## Cloud check

MEASURED: [replay instructions](../../FLOWS.md#look-back-at-the-storage-wheel). Game package 81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c. App ap-5IwEnbm6nNK68yCZeEbc4p, call fc-01MAJS9NS8N4SCMN7EN8JYG4XB, one managed T4, Chromium 140.0.7339.16. The in-browser renderer was ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The first checked game frame was the rail at 440. Volume horror-vr-glance-492, receipt /03fa13168ff738a2bad1ede7984aa93237279b02/receipt.json, SHA-256 bbaac72d5c897fa1acfea823167b7de00a413980fc3e274356a69f054c921708. Stop confirmed. Do not resubmit.

MEASURED: 13 visits with 3,435 input packets, 76,356 simulation steps and 5,094 rule callbacks. Of 138 stereo samples, 79 were live held repairs. At 14 of those samples both eyes had strong head and wheel contributions, red in the box and uncut bright fill. This is a set of chosen, sometimes repeated poses, not a success rate. There were 229 camera updates and 1,024 recorded views including diagnostic redraws, with 378 identical copies. All 659 returned entries were checked. The 137 non-catch live frames matched their first held redraws. They also matched after restoration. The catch has only its live frame.

The [independent replay](../../tools/lib/valve-glance-check.mjs) uses the installed rules. Tracked head yaw, controller transforms and the first hidden pose are opt-in for these tests. Both hands on two older paths still give the saved results. Five software controls were verified separately. No cross-renderer RGB claim. A second extraction of the GPU measurements reproduced the full table byte for byte. Fourteen altered controls were rejected. Table bb4e13d2e2fea25c3f1a1b48c7a872c0af5048da1cc7f8608b16dcc4e5d6bcbe, evidence e9f0795954d7ebe706ac40a4764f5c5a7d035bf34c3b2c7ef77a90170f5f5a1f, projection 7fd22a90b98002170c6a108534ec7314962657dcf063ed1f6811569d1aa7cb8c.

## Next playable step

R646: compare a Storage-only instruction change in isolation against the saved left, right, tablet and swapped paths. The 22 degree proposal already shortens the countdown in projection. Use the 7056 warning, 7164–7167 tablet strip, 7197–7212 rim, 7242 Listener and 7290–7291 interruption as rejection tests. Keep both eyes, the same type size, all nine controls, timer, release, light, free head turns and the catch. Do not install by board fit alone. Keep R506 open and the cloakroom warning separate. No fourth R643 detour.

Keep the [previous red-light check](lead-1105-pulse.md#the-red-light) and [signed-out Quest check](lead-1035-window.md#quest-playtest) distinct. The latter remains with the main chat. No new publication, paid sound, quality restart or film render.
