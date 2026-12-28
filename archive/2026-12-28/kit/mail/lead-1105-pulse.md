# Checking the cameras with a repair still open

Dec 23, 2:41:37 PM MT. Lead 1105, R640, rough Phase 5. MEASURED in emulated VR. In the five emulated VR replays, the repair instruction now clears the camera controls without shrinking. It returns to its original position as the tablet disappears.

## What the guard sees

[1260: changing to Camera 2](../../deliver/Horror%20VR%20Game%20-%201260%20-%20Camera%202%20and%20the%20breaker%20countdown%20before%20and%20after%20the%20layout%20change%20in%20emulated%20VR%20-%201280x1400.jpg) shows the cost of letting go of the Plant room lever halfway. There is still 1.5 s of work. The original instruction sits across the numbers the guard uses to switch cameras. In the second view the words and timer sit above the tablet. The camera still changes at step 22509. Nothing moved the lever, the hand or the guard.

[1261: turning the case key](../../deliver/Horror%20VR%20Game%20-%201261%20-%20Case%20key%20with%20the%20tablet%20raised%20and%20the%20first%20view%20after%20lowering%20it%20in%20emulated%20VR%20-%201280x2100.jpg) shows the other problem with the [previous trial](lead-1104-repair-line.md#why-the-trial-stayed-separate). It could leave the instruction in a different place even after the guard put the tablet away. In the new version the key has 0.3 s left in all three views. The last is step 7220. Both the position and the recorded pixels match the original game at that instant.

[1262: the Storage valve](../../deliver/Horror%20VR%20Game%20-%201262%20-%20Storage%20wheel%20prompt%20before%20the%20change%20and%20with%20either%20grip%20in%20emulated%20VR%20-%201280x2100.jpg) shows the old left grip and then the revised left and right grips with 5.5 s to go. The camera view is clear of the repair instruction. Look at the red light above the wheel, especially on the last row. The timer crosses it. This matters even though the camera controls are clear.

[1263: back to the lever](../../deliver/Horror%20VR%20Game%20-%201263%20-%20Lowering%20the%20tablet%20at%20the%20breaker%20and%20a%20separate%20completed%20repair%20in%20emulated%20VR%20-%201280x2100.jpg) starts while the tablet is still moving at 22575. By 22597 the guard is looking at the unfinished lever again. The last row is a separate full lift. In that run only the motion sensor remains on the repair list. It is not a continuation of the half lift.

All eleven rows show both complete eyes, left then right. The breaker uses 640 × 640 pixels per eye at original size. The key and wheel use 320 × 320 per eye doubled without filtering. No crop, relighting or redrawing. The controls at the wheel are fixed grip tests, not a walk from the Security office. The other two repairs use recorded approaches. The stand-ins are not final art.

## What changed

The [VR session](../../src/xr/index.js) supplies the current corners of the tablet and the same corners at full height. The [instruction renderer](../../src/xr/words.js) uses the higher edge so the words do not descend through the lever while the tablet lowers. It first tries the space above the tablet, then an alternative facing the guard if the first place would cut off part of the board. It checks both eyes before moving a single copy of the prompt. When neither location fits, the ordinary placement remains available. The switch is for the current unfinished repair, not for all warnings.

The normal placement continues updating underneath this temporary change. At the next draw the renderer restores the original transform before calculating the new one. That is why the key no longer jumps to a different resting place. The [size rules](../../src/xr/numbers.js) use a grid of projected lengths. The independent check below uses the four actual edges of each printed region instead. There is no new text, change to the timer, camera selection rule or special case for a particular repair.

## Results

MEASURED on the same managed T4 with two packages. Active counts are paired stereo poses where the tablet and instruction are both drawn. The next three columns count original overlaps in the left and right eyes. A pose can appear in several columns. The shortest ratio compares a projected edge against its own original length. The gap is the smallest lower bound on separation in the original eye pixels, not on the doubled status sheets. Return is the first sampled step with a prompt but no tablet.

| Visit | Active | Any before L / R | Buttons before L / R | Video before L / R | Shortest ratio | Gap px | Return |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Lever released | 136 | 110 / 110 | 110 / 110 | 0 / 0 | 1.100175 | 24.77 | 22584 |
| Lever fully raised | 0 | 0 / 0 | 0 / 0 | 0 / 0 | not active | not active | not active |
| Case key | 47 | 33 / 33 | 2 / 2 | 31 / 31 | 1.080877 | 11.49 | 7220 |
| Wheel, left grip | 17 | 10 / 10 | 7 / 7 | 9 / 9 | 1.163821 | 9.36 | 259 |
| Wheel, right grip | 17 | 10 / 10 | 9 / 9 | 8 / 8 | 1.149292 | 9.13 | 259 |

The original touched a measured surface in 163 sampled poses per eye. Of these, 162 touched the tablet. At step 7173 it touched only the glove. This corrects the initial shorthand that counted all 163 as tablet contacts. The new placement touched none of the tested bounds. Those bounds included the tablet body, numbers, camera image, job list, both hands and the lever, wheel or key. All 217 active poses changed. None of the 5,208 measured edges became shorter. The smallest ratio was at the key. The complete lift was left alone: all 13 comparable stereo image hashes matched.

A second test sampled visible letter ink rather than the whole region around it. Original views with ink on the nine buttons, left / right: interrupted lever 109 / 109, complete lift 0 / 0, key 2 / 2, left wheel 5 / 4, right wheel 6 / 9. After the change every count was zero. This does not establish that every word is readable at speed.

The 4,224 input packets, 928 sampled stereo poses, 142 feed draws and 86 saved pairs include both games, not just the changed one. The camera draws, recorded controls, repair results, prompts, font and end states matched within each pair. At the two Storage stands the counters which start before the recording differed by −57 / 0 and +10 / 0 respectively. The differences stayed fixed. The named glove records came in opposite order in 156 full-lift and 27 left-grip samples. The comparison checks both records by hand and eye rather than allowing the hand geometry to differ. Nothing advanced or delayed a simulation step.

A separate SwiftShader comparison also passed the interrupted lift. The 136 active poses changed without shortening any of the 3,264 projected edges. The first tablet-free placement matched at 22584. No pixel comparison uses one renderer as the baseline for a different renderer.

## The red light

MEASURED: at Storage step 242, the [colour check](../../tools/lib/pulse-signal.mjs) counted 32 / 28 previously red pixels beneath new lettering out of 626 / 627 with the left grip. With the right grip it counted 230 / 227 out of 677 / 678. Of the latter, 88 / 90 are under the action and 142 / 137 under the countdown. The overlap counts were the same in the three later saved samples at 243, 246 and 255 for each grip. This is a threshold test of the saved images, not an identification of every part of the lamp. The red mark remains partly visible in the picture. Whether a player would notice it in motion is UNKNOWN.

Keep [R506](lead-1027-reversal.md#the-tablet-on-the-way-down) open. The sample contained 0 submitted threat bounds during the active observations. It cannot show that an approaching enemy remains visible behind the instruction. Include a visible threat, the red light and the independent cloakroom warning before making any broader claim. There was no further local adjustment to the lever height.

## Build and verification

MEASURED: the old application aaa0d36ef818790cbf2021077a472ed272863aca, package 46305a1ff498e4e3decb76602331bee981351aa0ea7235066789d4c5677ac46e, was unchanged at records parent bf45e6f1415e0cecca8fe6b6327964cdd3138821. VR 548 is fd4af7d4c562235522844d4cd2a47337b707d9bf. Its three files produced merge 0de50e2f4146bc9889087a33e6ab9949e6e84f25, tree cffe9d8f3f73c5b50d6a9abbdb2ea4acaf800996, compiled script 72a608e9b87efc8ad7415d08a0ddddf3b91c3c9f8f46c4fc6827b9ed64850e8a, 134-file package 447803b338aab08f9eece103a4348c5d78374dcefb5baff09fa448d9df059e50. All 132 static files matched. The isolated and installed packages matched. No deployment or publishing change. [Reproduction steps](../../FLOWS.md#replay-the-repair-instruction-above-the-tablet).

The checks rejected the earlier candidates C and D on stored poses before E was run live. The same projection test also rejected the old live C recording. The accepted game passed 18 board and 339 hand checks, five Film images forward, in reverse order and on fresh pages, the desktop smoke test and the local compiled client check. The office screenshot hash is 9d7c0d6b2260d27309713ecba3d6591c94d744500c70bf2603a690e99322679f. The simulated win rates were 4.7% / 54.7% / 71.2% for 1,500 nights per style. The 600 comparisons against the frozen simulator agreed on the complete results. These are scripted results, not rates for players. They do not measure device performance.

| Record | SHA-256 |
| --- | --- |
| Two-eye control pairs | e76abcb8b39cbdacafddac3a8f793a5fef733732418bfc970429d87d7ab54484 |
| Opaque lettering | 711a74e44b17c96a8ca7ed4e5b670b8f5ccd32dde674555dfb7b20c0b8f73489 |
| Projected edges and return | 49935df7508a7f9a77e1627007f8a760121e40c02d816c2003f6a6280aa5cfee |
| Red-light sample | ba80a093dcf9a3a711ce6c685e92b88359bc0e5e864cae134c2319e20deacd91 |
| Combined routes | 828613adfc02f287345c7dedb2c2d5319e217707dee006704d2d83bad2e3bd32 |
| Software original visit | f88098023822a86bbc87e06fe760f0e8b49dd3478fa00aaf69c9e107bc91d867 |
| Software new visit | 554e59ef93f1eceb43d8fbd3fedaebfa18e3662d7a42ae379bd51a53ab55a9df |
| Software comparison | b4136a61eb06fe2d404a8f7401c6e8f3535629b6d2469b50252b3356881dfac7 |
| Four picture sheets | 4ed798487ed64a27eb5dec8f08e28a53b11cad8136a985eea73cccd9bf8b8df7 |

## Cloud run

MEASURED: application ap-qbT3CuyDzniEJzlZqXk1iy, call fc-01MAJCAQME1FVEH92YC58A9C7P. One managed NVIDIA Tesla T4. Chromium 140.0.7339.16 reported WebGL2 with ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). First stereo readback: base-left at step 242. The other visits followed that check. Ten visits, no reported GL error or context loss. The detached submission stream timed out waiting for final logs. The original call returned the results. Stop confirmed at 2:23:52 PM MT. No resubmission.

Volume horror-vr-line-487, root /0de50e2f4146bc9889087a33e6ab9949e6e84f25/, receipt /0de50e2f4146bc9889087a33e6ab9949e6e84f25/receipt.json, SHA-256 63bc3b54d5b989cd7e87fc0fd62e23113cbd4f6cf507c8415074dd6e6a5ed859. The receipt names all 132 payloads individually, including their exact lengths and hashes. Total 25,541,858 payload bytes, excluding the receipt. The directories base-left, trial-left, base-right, trial-right, base-key, trial-key, base-release, trial-release, base-full and trial-full each hold visit.json.gz, the referenced textures and saved step views. Staged site manifest 5d4429ed567c072fee0fe0da0319bc0bacdd6407995356b4b33982bb40ad84cd, input programs 6941a2c287dd0996ee22775c5a34d02cb9c76bf77472f7ea7c2b580a010358ed. No film render, personal machine or physical headset was involved.

## Next playable step

R641: verify the Armour hall shield fall on the current game. Check the night owner’s isolated change to src/game/things.js against the original knock and miss. On each of the 3,510 steps keep the guard, grip, single clang on the knock, hearing, pursuit and hiding outcomes unchanged. Measure the mesh against the floor, trim and wall through the fall and at fractional times. Show the run, impact, moving shield and dash to the sentry box in the same eyes. Use the managed GPU and like-for-like controls. Keep R506 open for the red fault light, the rail warning and an actual threat in view.

MEASURED on the [established run and miss](lead-1101-shield.md#the-run), not on the proposed animation: each denser input matches the corresponding controller recording over all 3,510 steps. At 41 s the original knock caused one N17 clang. The Listener hunted, searched from 46.5 s and resumed patrol at 56.5 s. On the miss there was no clang and it stayed on patrol. Both recordings end inside the sentry box after one pull. The rules sample at 2460 precedes the body update at 2461.

STATED by the night owner: at zero interpolation the shield stays leaning on the knock at 2461, tips from 2462 through 2496 and lies flat from 2497. The isolated source blob is 08d33bf45e0a90856d6fa924c6b01aa86bb8dbed. It is not part of this merge. Use 0de50e2f4146bc9889087a33e6ab9949e6e84f25 as the comparison for the isolated shield change. Its motion, clearances and effect on the view still need an independent replay.
