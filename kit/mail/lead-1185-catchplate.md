# Two pulls on the Staff locker

MEASURED · Dec 26, 12:37:14 AM MT · R720 · Lead 1185. A 202 mm left-hand pull got the guard inside the Staff locker. A 199 mm pull left the guard outside. The Lamplighter caught the guard who stayed still at 401.25 s. From hiding, the guard saw the patrol and read the open case alert for Antiquities.

Keep the existing handle threshold, free gaze and stick movement. No change to the installed game. These are two runs from the title on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87), not a new release. They continue [the repaired phone](lead-1184-earpiece.md#the-handset) on seed 7. The test uses an emulated Quest 3, smooth turning and the sticks. The flashlight stays off from the phone to the end of both visits.

## Pictures

- [1527 · Turn from the phone, grip and pull](../../deliver/Horror%20VR%20Game%20-%201527%20-%20From%20the%20Staff%20phone%20to%20a%20left%20grip%20on%20the%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The first view is very dark. The left hand is a silhouette against the yellow handle, which turns green when the pull registers.
- [1528 · One millimetre short of the threshold](../../deliver/Horror%20VR%20Game%20-%201528%20-%20Missing%20the%20locker%20by%20a%20millimetre%20and%20the%20two%20views%20after%20release%20in%20emulated%20VR%20-%201280x2100.jpg). The door swings almost as far, but the handle stays yellow. Compare the two views at 368.25 s. The guard outside faces the door. The guard inside looks back into the room.
- [1529 · Two passes and a new fault](../../deliver/Horror%20VR%20Game%20-%201529%20-%20Lamplighter%20patrol%20and%20the%20Antiquities%20case%20alert%20from%20the%20Staff%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The bulb hangs low on the first pass. The second brings the head close to the opening. Camera 1 looks into the Lobby, while the job strip names Antiquities.
- [1530 · The catch outside](../../deliver/Horror%20VR%20Game%20-%201530%20-%20Lamplighter%20stand-in%20catching%20the%20guard%20after%20the%20short%20pull%20in%20emulated%20VR%20-%201280x2100.jpg). A warm patch on the wall precedes the lunge. The stand-in has a pale, angular head with a dark rectangular opening. Neither close-up shows its bulb.

MEASURED: twelve different moving stereo pairs in four 1,280 by 2,100 JPGs. Each picture uses the original 640 by 640 eyes, left then right. Captions occupy separate 60 pixel bands. No brightening, omitted objects or paused comparison draws in those rows. Checked every picture in full and matched the RGB of each shared copy to its original. These are sampled views, not a film, a headset speed result or a score for the creature.

## The door

MEASURED: both visits matched the first 553 controller packets through the phone repair and lowered tablet at step 21,707. The state, three actors, actions, 1,448 rules callbacks and earlier camera exposures matched the corresponding records from R719. The guard turned right from the phone, ran east and then north, stopped and looked down. The left glove followed a curve. The [check](../../tools/lib/catchplate-check.mjs) measures travel toward the player, not distance along that curve.

| Game time | Movement step | Longer pull | Shorter pull |
| --- | ---: | --- | --- |
| 364.75 s | 21,898 | Grip closes | Same grip |
| 365 s | 21,903 | 199 mm, no request | 199 mm, no request |
| 365 s | 21,904 | Hand at 202 mm, door at the 200 mm limit, one request | Hand and door at 199 mm, no request |
| 365 s | 21,905 | Hand opens, door returns to 191.67 mm | Hand opens, door returns to 190.67 mm |
| 365.25 s | 21,916 | Entry begins with the hand open | Still outside |
| 366.5 s | 21,991 | Hidden in H6 by the rules | Still outside |
| 368.25 s | 22,109 | Looking into the room, push to exit | Facing the door, pull to hide |

The first input difference is step 21,904. Over the shared part of the two visits only the left-hand positions at eight packet ends differ, including the return to rest. The same two eye views matched at the grip and at 199 mm before the last movement. On the last pull the projections still matched, but the moving images differed. The instruction still said to pull on both runs. The immediate visual difference was the handle colour.

The spring starts on the release display before the wrist retreats. A threshold crossing is not entry, and entry is not yet cover. Sampling a new display at the hidden transition changed the heading on 58 movement steps. The accepted recording kept the original batch from 21,990 through 22,049 intact. The view was dark during entry at steps 21,916 and 21,989. The first saved hidden display was at 22,049, not at the rules transition.

MEASURED: no projected instruction samples outside the eye in the saved Staff room views. At each of the eight sampled handle views, removing the words changed no pixels that also changed on removing the bar, door or hands. That does not establish readability on a headset. The earlier van instruction crossed the left edge of the right eye at step 3,436 and the left edge of both eyes at 3,441. The [guide](../../FLOWS.md#two-pulls-on-the-staff-locker) describes what to look for after the pull.

## The patrol

MEASURED: the Lamplighter remained on patrol without identifying H6. The [eye check](../../tools/lib/catchplate-eyes.mjs) removed the mesh and then the bulb separately in stopped draws, with the bulb's light unchanged. A strong pixel has an absolute change greater than nine in the sum of its three colour channels. The body count excludes pixels affected by the bulb. The head column is the subset of strong body pixels in the projected head region. Counts are left / right. They are not a test of human recognition.

| Time in hiding on the night clock | Strong body pixels | In head region | Strong bulb pixels |
| --- | ---: | ---: | ---: |
| 400.25 s | 2,563 / 2,559 | 187 / 191 | 65 / 66 |
| 401.25 s | 360 / 386 | 0 / 0 | 0 / 0 |
| 491.5 s | 2,109 / 2,105 | 168 / 168 | 56 / 58 |
| 526.25 s | 14,403 / 13,996 | 1,456 / 1,417 | 518 / 508 |
| 528.25 s | 12,764 / 12,776 | 1,596 / 1,544 | 603 / 598 |
| 532.5 s | 5,646 / 5,679 | 306 / 304 | 72 / 65 |

At 401.25 s the bulb's centre projected inside each eye. Omitting the provisional VR lining still left no strong head or bulb pixels. That comparison kept the physical room in place. It does not show which surface blocked the view. At 528.25 s the bulb was plainly visible in both live eyes as the case fault began. The nearest rules sample in the last pass was at 531.25 s, not the pictured instant.

## The tablet

MEASURED: the case alarm started at 528.25 s, while the Lamplighter still had a line to the hiding spot within tablet detection range. The last such interval in this visit was 521.25–533.75 s. The player left the tablet down during the pass. On all four rules callbacks with the tablet up at 536.25, 536.5, 536.75 and 537 s, that line was blocked. This checks the actual timing, not what would happen with an earlier press.

At 537 s the tablet read “4:28 AM    Camera 1 of 9: Lobby” and “Broken: Open case (Antiquities)”. The job band fit in both eyes. All 2,367 left and 2,435 right samples changed on removing the display. No instruction samples overlapped that band. All nine camera buttons were inside each eye with no samples blocked in the button check. The print is small. Physical headset legibility is UNKNOWN.

The tablet was down again at step 32,252, 537.5 s. The guard was still in H6, the PA and phone were repaired and the case was not. No case repair or dawn is claimed.

## The catch

MEASURED: on the 199 mm run the guard stayed still facing the locker by design. The Lamplighter began the hunt at 400.25 s and caught the guard at 401.25 s. The rules reported 0.725 m direct and 0.778 m along the route at contact, rounded. A missed pull alone does not force a catch. The player could have tried the handle again or moved.

The bulb was behind the eyes on the last free step and at contact. Removing the creature changed no pixels in either eye in the sampled approach, at contact, or at one and six catch steps. By step 22 of the catch the head filled much of both eyes and the bulb centre projected below them. At step 82 the centre projected inside both eyes, yet hiding the bulb changed no pixels. Both eyes were black at step 85. No assumption about the individual unsampled frames.

UNKNOWN: what hid the bulb at step 82 and how clearly a player would read the warning from behind. Keep this separate from the sliver seen from inside H6 and from the [interrupted van entry](lead-1179-amber.md#the-interrupted-entry). No forced turn, extra light, new catch pose or adjustment to enemy sight was installed.

## Repeat the check

Use the installed inputs at 856034ec4579f9cd9f31c101ff161e378db49e87 and the tools in this record. Use a fresh directory for NEW and PAGES. The [earlier archive](lead-1179-amber.md#repeat-the-check) provides only byte-identical RGB data for compression. It does not supply or replace an attempt. Run separately under the project monitor, checking disk before each. On saved visits skip run and write and use read instead.

```sh
export AMBER=out/work/amber561
node tools/lib/catchplate-live.mjs
node tools/lib/catchplate-run.mjs run out/work/NEW
node tools/lib/catchplate-run.mjs read out/work/NEW
node tools/lib/catchplate-check.mjs out/work/NEW
node tools/lib/catchplate-eyes.mjs out/work/NEW
node tools/lib/catchplate-stills.mjs labels
node tools/lib/catchplate-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/catchplate-stills.mjs read out/work/NEW out/work/PAGES
node tools/lib/catchplate-exit.mjs
```

MEASURED: SwiftShader, 126 local requests for 125 distinct resources per visit. All 34 moving pairs matched both held and restored draws byte for byte. The shorter packet total includes five additional displays during the catch. Movement steps, quarter-second rules callbacks and stereo draws are different measures.

| Pull | Packets | Movement steps | Rules callbacks | Moving pairs | All stereo layers |
| --- | ---: | ---: | ---: | ---: | ---: |
| 202 mm | 764 | 32,252 | 2,151 | 20 | 152 |
| 199 mm | 623 | 24,076 | 1,606 | 14 | 87 |

MEASURED SHA-256:

- Installed package 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. [Programs](../../tools/lib/catchplate-live.mjs) ec421ece19958cf5df8ac5212806a088629f5a84b355e228a65c9b7be4edf0bd. Prior controller rehearsal ead89a6820d122d7178acaf9423379de237a354ea6ecc5da222677db5596e692.
- [Two visits](../../tools/lib/catchplate-run.mjs), longer 2403d7bd3003c5bfac41cac1b4cba014120646ea8283ddbc1c1c625e934adf55, shorter 315e5a3de50b499e51f8f9d527f7becbff099e2df09f5635c650da52dff4cd60.
- Metadata c7dc387d605d1f3f648e70111596cb08f12ce6e88065450e3824656d9c528bff, RGB 86531d6d696c07cec2610f98ed6f7b6118e074605bbbd6a81b42ead85ba9ea99, index cf6adcd3f29b8a7847888655384465c24bc2fa53f6f8095e7606639a45daf09a. 8,687,089 bytes. 89 distinct layers, 1 reused from the dictionary.
- Rules and controls 8f7d65f678678ebb80915477bc42d59fb6ec7603be3020625fdeabc7b9258ef5, eyes e295aef98e36713a51a7eaa2ed331719ce77a164ed3a2e454d0b51cc181b51d0, [pictures](../../tools/lib/catchplate-stills.mjs) 63f636b65f10707405f5fff816078a58d78c7fbcf68ee42123d9a09b7af94c73.
- [Controller-only continuation](../../tools/lib/catchplate-exit.mjs) a4ec46bd54a40d51a58c11d68fff9c9c43c614c3bc4566e98d29e5c46a904882.

## The next run

MEASURED in controller rehearsal only, not another stereo capture: A 151 mm push with the left grip got the guard outside at 538.75 s. A 149 mm push or an open glove did not. The Lamplighter caught both immediate departures. After 45 more seconds in hiding the Listener caught the 25 m sprint at 591 s. Sneaking 42.45 m reached the case at 628.25 s with J7 in focus. No third repair or win in this check.

| Departure after lowering the tablet | Stick | Metres moved | Doors crossed | Result |
| --- | --- | ---: | --- | --- |
| Immediate | Sprint | 4 | Neither | Lamplighter, 540.75 s |
| Immediate | Sneak | 1.75 | Neither | Lamplighter, 541.5 s |
| Wait 45 s | Sprint | 25 | D4 and D12 | Listener, 591 s |
| Wait 45 s | Sneak | 42.45 | D4 and D12 | Facing J7 at step 37,709, 628.25 s |

All seven continuations matched the recorded inputs, movement and rules through step 32,252. The longer waits used 45 additional neutral packets. At 582.5 s the Lamplighter was west of both doors. Each delayed departure then used exactly the same inputs as its immediate counterpart. Both delayed pushes returned control at 583.75 s. The sprint and sneak differ in speed and stick use. The quiet arrival is a place to begin testing the repair, not a safe path on every night.

R721: Replay seed 7 from the title through the first 764 packets of the longer pull, ending at step 32,252 with the tablet down. Check the left-hand push from inside the Staff locker. After 45 more seconds in hiding compare the unlit sprint and the sneak to the Antiquities case in both emulated eyes. Follow the Listener catch on the sprint. On the quiet route check the door swing, key turn, repair event and tablet if the guard survives. Preserve the controls, gaze, timing and installed rules. Do not start another van pose.
