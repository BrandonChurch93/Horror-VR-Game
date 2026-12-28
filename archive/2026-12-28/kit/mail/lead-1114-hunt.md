# The Listener at the office door

Lead 1114, Dec 23, 9:19:53 PM MT. MEASURED: The Listener caught the sprint at the office door at 46 seconds, with or without a look back. A separate quiet approach reached the locker while the Listener was on patrol. No game change. This is the [installed game](lead-1113-focus.md#decision), played from the title in an emulated Quest 3. The creature is a stand-in. The test uses the sticks, headset and gloves. It does not move the guard directly, force a hunt or change the speed of a creature.

## Pictures

- [1292: same stride, two views](../../deliver/Horror%20VR%20Game%20-%201292%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20during%20the%20sprint%20to%20the%20office%20in%20emulated%20VR%20-%201280x1400.jpg). The guard runs west in both rows. Facing north across the Lobby puts the Listener outside the view. Looking right and down brings it into both eyes.
- [1293: reaching the empty rail](../../deliver/Horror%20VR%20Game%20-%201293%20-%20Empty%20rail%20warning%20and%20the%20light%20switch%20on%20the%20run%20to%20the%20office%20in%20emulated%20VR%20-%201280x2100.jpg). Part of “Cloakroom” is missing at the left edge. The warning stays after turning away. At the office doorway the light switch instruction appears with it.
- [1294: caught at the doorway](../../deliver/Horror%20VR%20Game%20-%201294%20-%20Listener%20stand-in%20at%20the%20office%20doorway%20and%20lunging%20in%20emulated%20VR%20-%201280x2100.jpg). Last running step, start of the catch, then 22 steps into the lunge on the matched replay. The last row is not the contact pose.
- [1295: hiding on the quiet approach](../../deliver/Horror%20VR%20Game%20-%201295%20-%20Taking%20the%20left%20grip%20and%20hiding%20in%20the%20office%20locker%20on%20the%20quiet%20route%20in%20emulated%20VR%20-%201280x2100.jpg). Left grip at the middle locker, the pull reaching 205 mm, then a view from inside. This is a separate night, not the next shot of an escape.

MEASURED: the [sheet maker](../../tools/lib/lobby-chase-stills.mjs) uses eleven original moving pairs at 640 × 640 per eye. The captions sit outside the images. No diagnostic redraws, crops, added light or enlargement. Inspected the four JPGs and the individual rows at full size. Decoded the delivered copies and checked the RGB against the originals. Picture record df518a24f0eb078c95cbd8b0aa77cac4caf8d05e001764417dbe59fdbba9dfeb. The existing silent [Preview 06](lead-991-night.md#preview-06) is a different night. Flashing lights at 13–14.5 seconds.

## One run, two views

MEASURED: seed 666, Quest graphics, right flashlight, sound output off. The [sprint plan](../../FLOWS.md#look-back-during-the-lobby-sprint) matches the first 56 input packets through 2387 and the first 160 rules callbacks through 2385 of the earlier route. The Listener starts hunting at 2370, rule time 39.5 s. The guard runs through D16 at 2541 and presses the left trigger at the empty cloakroom rail H21 at 2641. The rail offers no cover. The guard then runs west through D21 at 2756. At 2761 the game reports a Listener catch at 46 s with zero hides.

The uncut control packet continues 55 steps into the catch. For the matched runs the [recorder](../../tools/lib/lobby-chase-live.mjs) splits off 2760 and 2761. A third visit stops 22 steps into the catch. The look back turns the head 90 degrees right and angles it down 18 degrees. Stick direction compensates for the turn. The flashlight does not follow the head. The maximum measured path difference between the two runs was 0.000000447 m rounded up. The turn does not delay the catch.

MEASURED: changed display pixels when the Listener is omitted for a check at the same pose. Counts are left / right. They are not scores for visibility.

| Step | What the player does | Listener pixels |
| --- | --- | ---: |
| 2741 | Face north while sprinting west | 0 / 0 |
| 2741 | Look back on the same stride | 11,383 / 11,296 |
| 2756 | Look back with the switch line alone | 13,875 / 13,758 |
| 2756 | Look back with the warning and switch line together | 13,870 / 13,755 |
| 2760 | Last stride, switch line alone | 15,662 / 15,483 |
| 2761 | Catch begins on the look back | 20,507 / 20,139 |

The Listener is not continuously visible on that turn. At 2693 and 2696 it is outside both eyes, then visible in both at 2711. At 2756 the combined text removes 5 / 3 body pixels. Neither eye has text over the projected head. At contact the words clear. The game never forces the player to look back.

## Reach and refusal

MEASURED: the [controller check](../../tools/lib/lobby-chase-check.mjs) distinguishes a trigger request, a refusal and a successful use. The resting left glove was 0.652593 m from the rail, outside the 0.35 m reach. The ordinary focus line is visible but that press does not start a timed warning. On the matched visit the player extends the glove to 0.241408 m from the rail. The trigger now reaches it, starts one refusal at 2641 and does not put the guard into hiding. No duplicate line appears.

The ordinary line is still present at 2660. At 2663 focus is gone and the timed warning remains. Its deadline is 2791. At 2756 and 2760 it shares the view with “Left trigger: light on”. It disappears at the catch, not at expiry. The separate in-reach quiet visit presses at 3304 and retains the warning through 3453. At 3454 the warning is gone and at 3761 only the switch line appears. Extending the hand changed neither creature state nor player path on the matched visits.

## Moving and turning

MEASURED: the ordinary first line “Cloakroom rail: rail” clips on the fast approach. The second line “empty” stays whole. This is not the timed refusal turning up twice. The [previous stationary test](lead-1113-focus.md#turning-both-ways) still stands. The [placement rule](../../src/xr/words.js#L219) measures travel and rotation separately. The [blocked rail](../../src/xr/numbers.js#L474) uses 22 degrees, with a travel limit of 0.4 m and a board distance of 1.2 m. Both comparisons are strict.

The board retains the heading set at 2634. By 2640 the guard has turned from −70 to −90 degrees and moved 0.4 m to the precision shown. The moving eye trails the game position by 66.67 mm. On the stopped step 2641 the eye catches up, while the board stays put through release at 2642. The next recorded placement at 2645 has a different heading. The quiet turn from 3283 to 3304 covers 18 degrees and 0.33333 m.

MEASURED: the [projection check](../../tools/lib/lobby-chase-evidence.mjs) retains the captured lenses and letter texture. Each number is the first line's leftmost x in a 640-pixel eye. A negative number is beyond its left edge. The last column counts bright source samples outside each eye, not output pixels. The first line has 9,186 such samples in all, the second 3,558.

| Pose or projection | Left x | Right x | Outside, left / right |
| --- | ---: | ---: | ---: |
| Moving at 2640 | 10.970 | −8.676 | 0 / 489 |
| Press at 2641 and release at 2642 | −9.819 | −29.465 | 525 / 1,364 |
| Travel alone at 2641 | 142.632 | 125.832 | 0 / 0 |
| Turn alone at 2641 | 114.915 | 95.270 | 0 / 0 |
| Neither offset at 2641 | 249.298 | 232.498 | 0 / 0 |
| Quiet press at 3304 | 28.914 | 9.706 | 0 / 0 |

Rebuilding the original plane reproduces the recorded crop for each eye at all four steps. Taking out either offset keeps the letters inside. Those isolated projections are not renders of a proposed fix. Geometry digest 94cd1ce708a760d07a52ea8cd3850a700751fc086260ea2b246d7fc24ec0e2cf. The issue is the two offsets acting together. Do not reduce the thresholds for every prompt.

## The quiet route

MEASURED: branching at 2291 before the sprint and moving at half stick keeps the Listener on patrol. The guard reaches D16 at 2907, presses at H21 at 3304, crosses D21 at 3761 and focuses the office locker H22 at 4117. The left glove takes the edge at [21.38, 1.02, 39.15] m at 4267. At 4282 the pull has gone 199 mm without a use. At 4283 it reaches 205 mm and gives exactly one use. Entry starts at 4291. The game reports hidden from 4366 through the final sample at 4518, rule time 75.25 s. This proves a quiet entry, not an escape from an active hunt.

MEASURED separately, without drawing: keep the quiet approach and the in-reach refusal through 3401. Along the 10.8 m west leg, click the left stick and run 1, 2, 3, 4, 6, 8 or 10.8 m, then stop for a step and sneak the rest. Use the same locker inputs if reached. All seven runs were heard at 56.75 s and caught before the grip at 60.5, 60.5, 60, 59.75, 60, 60.5 and 60.75 s respectively. With no sprint the guard stayed hidden through 93.25 s. These eight rules tests share 227 callbacks before the split. Digest 9fd2514febd8ca8d1a37bde748d5989508f668b619ac694eb94d5feed92b76db. No claim about other paths or sprint timings.

## Cloud check

MEASURED: one managed T4. App ap-PEH31gQTbpVauFZB8a3A2s, call fc-01MAK3MR0X22PQGM90881KN8KH, volume horror-vr-hunt-496, receipt /82c96802666ec059e19caafeb5dc7e7aeef6cf25/receipt.json, SHA-256 6de1cfb235559d34dc159a56f96318134ca1b2acd073afc386795f7201b83a30. The receipt lists every relative path, byte length and hash under /82c96802666ec059e19caafeb5dc7e7aeef6cf25/. The [runner](../../tools/cloud/glance_probe.py) checked WebGL2 and the first stereo frame before continuing. Chromium 140.0.7339.16 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The client timed out waiting for the final app logs at submission. Retrieval used the original call, not a retry. The receipt has no errors. Checked every return and confirmed the app stopped. Do not resubmit.

Game 82c96802666ec059e19caafeb5dc7e7aeef6cf25, tree f0cd577b4c8fdbb965e7b3818e6b062be76a0c1e, package b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9. Stage de09ad13fdff152809b8c83b6bcda2839239aec7017bdd420c10c6964f96eac2, programs 82fe645008e649f776e53746eed5cd329d0cb4d95700c6bed40dfd712aad8fdb. The two software recordings together checked eight visits, cfe2503185876130f48c7aa36e7b231ec27ae684eaa1591edd3676c5736f8c44. Software and managed route outcomes agree, 2576a190f192aa8e5aa069a83804511180b66ab31e09242d01eb14078d131404. Compare visual changes on the same renderer only.

MEASURED: the managed visits were probe, control, straight, look, reach, quiet, warn and expiry. Totals include the first-frame check: 764 input packets, 24,724 simulation steps, 1,654 rules callbacks, 8 camera updates, 76 stereo poses and 418 live or diagnostic draws. 202 files returned. 224 image reuses. Recorded live versus held drift: 0. The [pixel reader](../../tools/lib/lobby-chase-pixels.mjs) compares the original view, a redraw, the same pose without the Listener and, where applicable, the view without text. It tests room geometry separately and restores the game. The player images come first.

Of 152 eye samples, 64 put the Listener outside the view, 64 had a signal clear of text, 12 showed the Listener only after scenery was omitted, four overlapped words without losing a pixel and two lost some body pixels. The remaining six, inside the locker at 4366, 4413 and 4518, showed no difference with the Listener removed. UNKNOWN: the cause in these six. Do not count them as a sighting or attribute the absence to the words. No sampled eye lost the entire visible creature to text. These are selected instants, not a pass rate.

The saved returns rebuilt the same measurement file, f31782bb7c513750cf9d37e0b83ac8c44af2d47d3af210dd7533079def3535ce. Parsed table 16a6824e65a88d798dc94bd9d988b91f281e7b52ef1c24c71e225bd5c5f336e6, visit statistics 23df85d111e2ebd3f4e2fdf1dda57267d5ff72b716d331f7eb756caa49c0738d, evidence 44ccd915ee468f1eaeae4835315842372e67d97fb37138a27520c54243596e23. All 41 deliberately altered cases rejected, fc480b40d91408c7923c954e8d291ea80f55768050f732c6f28f12641d177178. The first sprint check counted the pace at a boundary instead of the fastest pace in its quarter-second interval. The first two negative-test passes caught a changed lunge at an unnamed assertion and an invented overlap at the wrong assertion. The corrected checks name the lunge and exercise the intended mask check. The original failures and all raw recordings are retained.

UNKNOWN: actual headset comfort, reading time, whether a person spots the Listener in time, and physical Quest performance. The earlier [signed-out test](lead-1035-window.md#quest-playtest) did not load the game. No new publication, new sound, quality round, film approval or change to the rules.

## Next playable step

R650: keep the ordinary blocked H21 prompt inside both eyes while running and turning together. Start from R648. Replay the same seed 666 inputs through 2634, 2640, the press at 2641, release at 2642 and next placement at 2645. Compare movement alone, turning alone, the quiet approach at 3304 and the opposite edge. Test a local placement rule only for the focused empty rail. Preserve small head movements, R648 stationary turns, R647 tablet clearance, warning expiry, switch, Listener visibility, 46-second catch and quiet H22 entry. Compare both eyes on the cloud GPU. Do not lower all thresholds, pin text to the head, steer the view or change pursuit. Keep R506 open and VR 551 out.
