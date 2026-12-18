# Lead 923 · Dec 18, 2026 · What disappears during a turn

For VR and the hand-play checker. Evidence only on the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). No product change or new assignment. Reproduction steps are in FLOWS.md under lead 923.

## R442 · The optional border covers all three stand-ins

MEASURED: in the Great Hall, the default view retained a measurable part of each stand-in on the right as the player turned left. With the dark edge turned on, the corresponding pixels were black in both eyes. Removing the body no longer changed a single pixel. The centre of the room was still visible. This fails QA 16 in this setting, even though the option starts off.

The comparison used the compiled game in the Quest 3 emulator, seed 1, standing at (26, 25), eye height 1.62 m. Each stand-in was staged separately at (26, 19), asleep, with the player's flashlight on and tablet down. These are not chase frames. On a 90°/s smooth turn, 28 stick steps gave 40.5° in the displayed view and 42° in the body. The three held steps were 48, 96 and 144. No full-screen cut or fade.

| Stand-in | Changed pixels at 320 per eye, left / right | Changed pixels at 800 per eye, left / right | With border, both sizes, left / right |
| --- | ---: | ---: | ---: |
| Statue | 1,957 / 1,961 | 11,658 / 11,773 | 0 / 0 |
| Lamplighter | 1,063 / 1,115 | 6,402 / 6,382 | 0 / 0 |
| Listener | 693 / 680 | 4,062 / 4,013 | 0 / 0 |

The counts compare the same eye at the same step with the body present, omitted and restored. The lights stayed in place. Restoring every body reproduced the first RGB image exactly. With no turn the two settings matched. During the turn the central samples still matched between settings. The 4 × 4 contrast test passed for all 16 grid placements for each unmasked eye. With the border there were no qualifying squares. The Lamplighter touched the outermost column of the left eye in 3 pixels at 320 and 6 at 800. This is not a claim that the whole model fits, that all cues vanished, or that someone recognised a shape.

The first 320 comparison (hall-a) is invalid. Five facing pixels differed before the turn. Matching the night step alone was insufficient. The accepted comparisons held the title's display timestamp, confirmed page step zero, restored the display callback before VR entry and required exact controls. No easing of the test. The two studies have the same pose, light, omitted parts and held steps. Picture 639 shows both eyes. Picture 640 compares the three left-eye crops.

MEASURED geometry, not another rendering: moving the same aperture to the exact centre of each eye still puts every changed control pixel fully in the opaque band. The smallest margins including the pixel corners are 3.99454 px at 320 and 10.18479 px at 800. The right-eye shift is real but does not explain the whole loss. The strict check flags either eye with no signal. Passing that minimum alone would not prove visibility or comfort.

MEASURED cross-check: decoding all 72 captures independently with ImageMagick and comparing RGB triplets as 24-bit numbers gave the same table. The masked views still contained 549,369 to 549,387 nonblack pixels across the two 800 × 800 eyes. The blank figure comparison was not a black frame.

## R445 · Turning the border off now is not the same as saving off

MEASURED with the actual input, settings and border modules and simulated controls, drawing calls and storage. Start at the title. Press Y, or B if the flashlight is in the left hand. Tap the left stick down three times, then left on “Darkened edge while a stick moves the view”. Close with the same button. With normal writes, the option stayed off on the next simulated visit. The launch option `?xredge=1` overrides saved off for that visit. `?xredge=0` did not override saved on.

With both hand assignments, a rejected write of off after a successful read of on left the turn clear for this visit only. The board sent the line “Kept in this browser for the next visit.” to the canvas. A fresh process given the unchanged store had the border back on. This is a failure of the message, not of the player's ability to turn it off now. UNKNOWN: frequency on real browsers and readability in a headset. Do not generalise this standing-mode result to the seated information line.

## QA 18 · All three visits finished, overall FAIL

MEASURED: 72/73, 8/8, 4/4. That is 84/85 observations but 83/84 distinct checks. “No page error” is independently required on two visits. Exclude the 11 and 1 checks run only in transit. None pending or unjudged. The only failed owner check is the N3 throw (R26/R413, lead 922). The jar landed and broke. The prediction began 30 cm above the body's release, giving 45 steps rather than 41 and a 34.7 cm miss against a limit below 15 cm. Do not adjust the threshold or turn separate findings into additional owner failures.

MEASURED in part 3: 90 synthetic intervals of 41.667 ms changed the requested share from 1 to 0.85. The emulator still reported 320 × 320 pixels per eye. In the short probe, each of three positions was visited twice. Changes at pictures 4, 8, 12, 16 and 20 were under black. The recorded left eye has 6 black, 6 fading and 12 clear samples; minimum lit share in a clear sample 93.13%. No equivalent right-eye brightness series was recorded.

Both short runs used the Quest setting in VR. Programs counted at entry / trigger / end: 429 / 429 / 430 from the Quest page and 238 / 264 / 268 from the desktop page. Both second laps peaked at 444,521 triangles and 141 calls, not necessarily in the same frame. The numbers describe the short path only. Picture 641 pairs the untouched 3,600-picture start board (zero pictures run) with the separate short result. It is not evidence of a full test. Physical speed, comfort and play through a whole night remain UNKNOWN here.

## Next check

QA 13, R443/R444. Follow the existing input route through the Sculpture court. Compare the waking Statue with and without actual light reaching it in the displayed scene. Keep direct moonlight distinct from ambient fill, a node flag and an unobstructed ray. Check a blocked sample as well as a clear one. Do not advance a rule, a score or a freeze from these turn pictures.
