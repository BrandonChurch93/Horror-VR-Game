# R695 · Five seconds in hiding, then a run to Paintings

MEASURED on seed 9, from the title in a software Quest 3 emulator. The guard checked the tablet at 330 seconds and the Lamplighter caught him in the Staff locker at 333.75. Checking at 335 instead left him hidden until the window alarm. After one left-hand push he ran 57.217 m to Paintings, shut the window and turned the latch. The third repair registered at 528 seconds. Both runs to the window ended at 528.5 seconds, still in play. Neither is proof of surviving the night. This is a test of the [existing game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98), not a new deployment.

## Five seconds in the locker

The guard had already silenced the Armour hall motion sensor and the Staff phone, then sprinted into the locker. Each visit repeated the [earlier escape](lead-1158-bolt.md#repeat-the-check) through 667 input packets and 1,321 rule updates. The 21 image layers at the three common stops matched. Before the first catch, only the two button edges of the early tablet check differed. The player kept the flashlight switched off. The light in the middle row of 1446 comes from the catch itself, 42 steps after contact.

| Tablet raised | What the Lamplighter could detect next | Result |
| --- | --- | --- |
| 330 s | 330.25 s, clear path, 11.242 m | Found the guard. The hunt continued after the tablet went down. Caught inside at 333.75 s. |
| 335 s | 335.25 s, blocked path, 17.704 m | Passed the locker. The guard stayed inside for the window alarm at 506.5 s. |

These are the detector's distances between navigation points. Its range was 14 m. The second check was both farther away and obstructed. The result does not make a five-second wait safe on other patrols. On the early run, the stand-in changed 24,428 left-eye pixels and 24,048 right-eye pixels at catch step +12. The sample at +85 was black. This is a catch while hidden, not the [unresolved collision during locker entry](lead-1159-wick.md#why-the-trial-stays-out).

## What the guard can see

MEASURED: the two early checks showed “Nothing broken right now.” The later alert said “Broken: Window (Paintings)”. The fully raised repair row contributed 2,367 pixels in the left eye and 2,435 in the right. The exit instruction covered none of those samples.

On the first lowering sample of all three checks the repair row contributed zero of 3,332 and 3,422 projected pixels. Hiding the exit instruction for a comparison did not restore it. The [projection through the locker](../../tools/lib/transom-slat.mjs) put the whole row between −408.883 and −342.171 mm, below the opaque edge at −291.584 mm. The nine camera tiles were still in the opening. The new check distinguishes this loss during lowering from a missing raised alert, which still fails the test. UNKNOWN: whether a player could read it comfortably.

The left grip closed at movement step 30,473. A 149 mm push did nothing. At 151 mm the handle stopped at 150 mm and sent one request at 30,477. On release it returned to 143.75 mm, not straight to rest. The exit began at 508 s. The guard was free at 508.75 s, without a jump, and the fade was gone at 509 s. The 149 mm and open-hand controls stayed inside. The [exit check](../../tools/lib/transom-check.mjs) rejected twelve altered copies, including a missing alarm, a premature exit, a second pulse and a one-millimetre jump.

## The route to Paintings

MEASURED: both [stick runs](../../FLOWS.md#from-the-staff-locker-to-the-paintings-window) started at the title, matched the later tablet route for 884 packets and 2,040 rule updates, and reproduced the same clear view back in Staff. Neither loaded a checkpoint. The Listener woke at 510 s. The guard reached the Service corridor at 512.75 s, Antiquities at 515 s and Paintings at 520.25 s. The route took the west side of the colossal head, then the arch and the passage beside the gallery screen.

| Movement after leaving the locker | Distance travelled | Outcome |
| --- | ---: | --- |
| Sprint, then brake at the window | 57.217 m | Third repair at 528 s in the browser and in the controller replay |
| Walk | 57.150 m | Third repair at 542.25 s in the controller replay |
| Sneak | 13.250 m | Listener caught the guard in the corridor at 523 s in the controller replay |

The left glove swung the leaf shut, let go, took the latch and turned it. Eight quarter-second updates paid for the swing and four for the latch. The three completed jobs were J6 at 111.75 s, J2 at 296.75 s and J8 at 528 s. In separate [controller tests](../../tools/lib/transom-repair.mjs), an open hand earned no time. Stopping the swing earned only 0.25 s, and not turning the wrist earned 2.25 s of the required 3 s. No control cleared the alarm.

## The green light

MEASURED: Looking 18 degrees up put the green light below both eyes. The first signal test correctly failed at step 31,681. A new visit changed only the last 42 head pitches. The green light was visible in both eyes with a level gaze. This is a comparison, not a fix. The indicator projected to rows 734.27 to 784.02 in a 640-pixel-high eye with the head raised and 538.42 to 564.74 with the head level. At the window, 39 packets with a raised gaze and 0 with level gaze had at least one prompt corner outside an eye. A corner outside the eye does not establish how many letters were lost.

With a level gaze, all 403 central samples in each eye were red at the last incomplete turn. They were green at 528 seconds and still green after release. That angle is not a complete visibility fix. On the first reach at 524.25 seconds the open leaf contributed nothing to the right eye, and neither eye showed the glove. Both showed the leaf and glove during the swing. Keep the player's head free and check the cue again when the window is dressed.

The table uses the level view. The leaf, latch and glove columns count changed pixels when the specified part is omitted from a held test at that pose. The green column counts actual green pixels in the middle half of the signal in each direction in the moving view. Left eye first. The [two-eye check](../../tools/lib/transom-window.mjs) also verifies the real instance colour and the world matrices of both moving parts.

| Step | Time (s) | Leaf / latch (degrees) | Leaf | Latch | Gloves | Green pixels |
| ---: | ---: | --- | ---: | ---: | ---: | --- |
| 31,470 | 524.25 | -50 / -75 | 9,310 / 0 | 299 / 288 | 0 / 0 | 0 of 403 / 0 of 403 |
| 31,530 | 525.25 | -31.67 held / -75 | 63,566 / 51,154 | 349 / 339 | 8,918 / 11,279 | 0 of 403 / 0 of 403 |
| 31,605 | 526.5 | -0.42 / -75 | 33,907 / 21,763 | 349 / 339 | 1,083 / 1,181 | 0 of 403 / 0 of 403 |
| 31,621 | 527 | 0 / -75 held | 34,369 / 21,916 | 127 / 129 | 1,738 / 1,830 | 0 of 403 / 0 of 403 |
| 31,676 | 527.75 | 0 / -8.33 held | 33,963 / 21,613 | 346 / 338 | 1,804 / 1,751 | 0 of 403 / 0 of 403 |
| 31,681 | 528 | 0 / 0 held | 33,934 / 21,602 | 281 / 281 | 1,839 / 1,774 | 403 of 403 / 403 of 403 |
| 31,712 | 528.5 | 0 / 0 | 34,270 / 21,816 | 282 / 286 | 1,360 / 1,416 | 403 of 403 / 403 of 403 |

## Pictures

- [1446. Two tablet checks](../../deliver/Horror%20VR%20Game%20-%201446%20-%20Two%20tablet%20checks%20and%20a%20Lamplighter%20catch%20inside%20the%20Staff%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The early check, the Lamplighter stand-in at +42 and the later check on the second run. The captions give the time of the button press. The frames show the raised tablet one second later.
- [1447. The Staff locker exit](../../deliver/Horror%20VR%20Game%20-%201447%20-%20Paintings%20window%20alert%20and%20a%20left-handed%20push%20out%20of%20the%20Staff%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The new alert, the left-hand push and a clear view back in Staff after the fade.
- [1448. The gallery window](../../deliver/Horror%20VR%20Game%20-%201448%20-%20Sprint%20through%20Antiquities%20and%20the%20third%20repair%20at%20the%20Paintings%20window%20in%20emulated%20VR%20-%201280x2100.jpg). Running through Antiquities, closing the leaf by hand and turning the latch. This is the level view.

All nine rows use the moving game with both eyes uncropped at recorded brightness. The [picture recipe](../../tools/lib/transom-stills.mjs) puts captions outside the eyes. [Preview 06](lead-991-night.md#preview-06) is a separate, earlier silent desktop night, 26 seconds long with flashes from 13 to 14.5 seconds. It is not footage of this route.

## Repeat the check

Use the [earlier route](lead-1159-wick.md#repeat-the-check), retained captures and dependencies. Each visit is self-contained. Run one command at a time, with a free renderer slot and sufficient disk. For a fresh capture, use a new prefix and replace the read operation with run. Never overwrite previous evidence.

```sh
export DIORAMA=out/work/diorama532
d=out/work/transom542
node tools/lib/wick-play.mjs
node tools/lib/transom-live.mjs
node tools/lib/transom-repair.mjs
for id in early wait run level; do
  node tools/lib/transom-run.mjs read "$id" "$d-$id"
done
node tools/lib/transom-check.mjs both "$d-early" "$d-wait" out/work/bolt540/dash
node tools/lib/transom-window.mjs "$d-run" "$d-wait" "$d-level"
# For fresh pictures only: write instead of read, to a new directory.
node tools/lib/transom-stills.mjs read "$d" out/work/proof452
```

MEASURED: WebGL2 in Chromium with SwiftShader. Each visit received 126 loopback replies for 125 distinct files. The visits took different sets of pictures. Each draw ordinal was checked against its own schedule, not against the number of pictures in a different visit. The comparison checks the control packets, positions, rules, three hunters and common images. The level recording is a separate run with a different observer and input signature, not a modified image.

| Visit | Packets | Final movement step | Rule updates | Stereo samples | Layers | Distinct images | Archive bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Early tablet | 685 | 20,026 | 1,336 | 16 | 109 | 38 | 3,871,659 |
| Later tablet and exit | 884 | 30,586 | 2,040 | 28 | 235 | 37 | 2,388,438 |
| Sprint, looking up | 950 | 31,712 | 2,115 | 12 | 102 | 39 | 5,262,404 |
| Sprint, looking level | 950 | 31,712 | 2,115 | 12 | 102 | 38 | 4,996,986 |

- Package: b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Exit controls: 97a91ebf990b4ff7166247b364664e64624c18cddec2f8f88743f72724bd2f55. Movement controls: adaf032f77d19d822a81c4eb96ff0eff871e10a5b09e33c8557c43a76f1e7978.
- Early and later locker archives: 86b11fc2f661fbbb896c13e25d0e332e568ad0ff754510c008a19423124b0e6e and ba901af9e9e4b9063099ea324a8ac5db7cf4299ec3878ed2197c4469f87436b9. Comparison: 7041b545f803d8d92b5f93f17e4ea1978447af826a7e177995a69be9fb291cac.
- Raised and level gaze archives: 87e563b7378e339c08dae3b70fc224e5b0256ebe12f04832365c3d7d0888f434 and e6335ed594615f2a76c782e6b1c526d9319f90fecd7605c9e726eb3cf26fe977. Common controls and results: 0837c251d51a716dd7f62e08958cb75f6e7d4cdabed1058a91cec41bfe31fdc4. Window comparison: 7de5b4afd869d46fc54ab2abc2bed1fddab3bf31a5a438c407b2b644c8b5893c.
- Picture inputs: 602e359b9ebf5c92306f80aecb2b3f56dbd0e3867338f3a568416069867a00ab. Picture record: 8dea9f7fb9c30e0304ad3b722f2ca642c5d704abdf34b15be3c6ef3f165287e0. Separate desktop client: night office 12:05 AM 124 replies 1280 720 0cbff0dfe93b3a725f14356b4a2c36ec555b91100f7bb945530dd0570b192da8.

UNKNOWN: comfort and speed on a physical Quest, the current private revision and the outcome after the window. No runtime, lighting, creature or public host change. No new film render, audio test, score or phase gate.

## The next run

R696: Start again at the title on seed 9. Repeat the sprint through the third repair at 528 seconds. Turn from the window and use the sticks and a real grip to reach cover in Paintings. Compare a sprint with a quieter approach. Keep the actual catches, check the cleared tablet and try to survive to dawn. Record both eyes and check the night report if reached. No forced hiding, skipped time, moved hunters or change to the locker.
