# Why the Lamplighter vanishes at the Staff locker

Dec 25, 6:30:54 AM MT. Job 541, lead 1159, R694. MEASURED in software Quest 3 emulation: The fixed steel hid the Lamplighter from both eyes 12 steps after contact. The entry fade was gone by +17. The first model pixels appeared at +11 / +15 (left / right). At +22 the model affected 227,080 / 223,767 pixels (left / right). The [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) has not changed. The Lamplighter is still a stand-in.

## The steel

The guard took the [slower route](lead-1158-bolt.md#the-second-run) on seed 9: fix the phone, check Camera 1, run and pull the Staff locker open. The Lamplighter caught the guard during entry at step 18,046 (300.75 s). That is +0 here. The night stopped advancing, but the lunge continued. Steps are sixtieths of a second in the game, not a measured headset frame rate.

MEASURED: At +12, the centre of the bulb projected into both eyes. Removing the entire Lamplighter changed **zero pixels** in either one. Projecting into the view is not enough. The first step with any model pixels was +11 / +15 (left / right). The first stronger change in the head region was +11 / +15.

| Step past contact | Entry fade | Model pixels, L / R | In head projection, L / R | Stronger difference there, L / R |
| ---: | ---: | ---: | ---: | ---: |
| +0 | 94.4% | 0 / 0 | 0 / 0 | 0 / 0 |
| +1 | 88.9% | 0 / 0 | 0 / 0 | 0 / 0 |
| +2 | 83.3% | 0 / 0 | 0 / 0 | 0 / 0 |
| +3 | 77.8% | 0 / 0 | 0 / 0 | 0 / 0 |
| +4 | 72.2% | 0 / 0 | 0 / 0 | 0 / 0 |
| +5 | 66.7% | 0 / 0 | 0 / 0 | 0 / 0 |
| +6 | 61.1% | 0 / 0 | 0 / 0 | 0 / 0 |
| +7 | 55.6% | 0 / 0 | 0 / 0 | 0 / 0 |
| +8 | 50.0% | 0 / 0 | 0 / 0 | 0 / 0 |
| +9 | 44.4% | 0 / 0 | 0 / 0 | 0 / 0 |
| +10 | 38.9% | 0 / 0 | 0 / 0 | 0 / 0 |
| +11 | 33.3% | 1 / 0 | 1 / 0 | 1 / 0 |
| +12 | 27.8% | 0 / 0 | 0 / 0 | 0 / 0 |
| +13 | 22.2% | 0 / 0 | 0 / 0 | 0 / 0 |
| +14 | 16.7% | 0 / 0 | 0 / 0 | 0 / 0 |
| +15 | 11.1% | 0 / 1 | 0 / 1 | 0 / 1 |
| +16 | 5.6% | 0 / 2 | 0 / 2 | 0 / 2 |
| +17 | 0.0% | 5,014 / 5,039 | 5,014 / 5,039 | 5,012 / 5,027 |
| +18 | 0.0% | 41,009 / 41,142 | 38,630 / 38,776 | 38,586 / 38,722 |
| +19 | 0.0% | 82,652 / 82,708 | 79,993 / 80,033 | 79,946 / 79,979 |
| +20 | 0.0% | 122,974 / 122,653 | 120,920 / 120,585 | 120,610 / 120,342 |
| +21 | 0.0% | 170,563 / 168,719 | 169,483 / 167,442 | 168,766 / 166,994 |
| +22 | 0.0% | 227,080 / 223,767 | 226,582 / 223,533 | 225,780 / 222,664 |
| +42 | 0.0% | 249,832 / 246,843 | 249,537 / 246,843 | 248,939 / 246,264 |
| +84 | 0.0% | 240,261 / 240,258 | 240,261 / 240,256 | 239,395 / 238,869 |
| +85 | 100.0% | 0 / 0 | 0 / 0 | 0 / 0 |

The [pixel test](../../tools/lib/wick-eyes.mjs) compares the same pose with and without the stand-in. It counts any RGB change. The last column requires the mean RGB value to differ by more than three levels. The head projection is a region, not a claim about which body part made each pixel. Neither count proves that a person can recognise a face.

MEASURED: the first change was only one pixel in the left eye at +11 and one in the right at +15. At +16 there were two pixels in the right eye and none in the left. The first step with any contribution in both eyes was +17, with 5,014 pixels on the left and 5,039 on the right. Picture 1445 shows small pale shapes at that point. The round head appears through the steel one step later.

At +12, +17 and +18, [six tests](../../tools/lib/wick-live.mjs) removed one obstruction at a time, then removed the model too. Each pair used the same pose, light and camera. The figures here are newly exposed model pixels, not changes to the underlying wall. The normal draw was restored after every set.

| Omitted in the test | +12, L / R | +17, L / R | +18, L / R |
| --- | ---: | ---: | ---: |
| Moving leaf and edge | 0 / 0 | 0 / 0 | 0 / 0 |
| Inside lining | 0 / 0 | 0 / 0 | 0 / 0 |
| Entry fade | 0 / 0 | 0 / 0 | 0 / 0 |
| Fixed door plate | 0 / 0 | 7,912 / 8,086 | 16,480 / 16,566 |
| Cabinet body | 0 / 0 | 0 / 0 | 0 / 0 |
| Entire locker bank | 20,297 / 20,074 | 63,829 / 64,875 | 47,919 / 48,858 |

MEASURED: the moving leaf, handle and headset lining were already out of the picture. Turning off the entry fade alone did not reveal the model at +12. At +12, removing only the fixed plate exposed 0 / 0 pixels (left / right). Removing just the cabinet body exposed 0 / 0. Removing the full bank exposed 20,297 / 20,074. The [room check](../../tools/lib/wick-track.mjs) matched each selected triangle to the actual metal mesh. The fixed plate runs from 880 to 900 mm along the room's depth axis. The cabinet front at 880 mm continues behind it. Removing all the steel is a diagnostic, not a fix.

The first replay comparison flagged the fade values at +6 and +12. Subtracting one tick at a time rather than in blocks changed them by at most one JavaScript Number.EPSILON. The check allows that difference only there. The images still have to match exactly in both eyes.

## Why the trial stays out

I tried bringing the head around the guard's outside shoulder and rejoining the original pose by +22. The [test](../../tools/lib/wick-sweep.mjs) moves only the stand-in after this specific catch. It never ran on a playing guard. There were 1,302 unchanged escape and pre-contact records, including the successful entry, and separate checks for the wrong room, phase, locker and creature.

MEASURED: across 337 quarter-step samples from +0 through +84, the original and trial both kept the closest part, the jaw, at 114.037 mm from the nearest measured view point. The configured minimum is 110 mm. At +12 the steel blocked every path from each lens to all 221 projected head vertices. In the trial, 109 of 115 paths on the left and 90 of 96 on the right were clear. The first whole step with clear paths in both eyes moved from +18 to +7. Those are geometric paths, not trial pixels.

The original pose already intersects the steel. The trial still intersected it in 73 changed samples, including the head and neck at +12. I rejected it before any game edit. No see-through door, moved camera, changed patrol, faster clock or brighter lamp. This catch needs a route that keeps the creature on the player's side of the cabinet. It is still open.

## The tablet in hiding

MEASURED separately, with [controller inputs](../../tools/lib/wick-exit.mjs) and the [game rules](../../tools/lib/wick-play.mjs), not a second headset recording. From the title, run straight to the locker after the phone repair. Each of the four visits repeated the successful approach through all 667 packets. The guard was fully hidden at 300 seconds. Both sticks then stayed centred. See [how to try it](../../FLOWS.md#checking-the-tablet-inside-the-staff-locker).

| First tablet check | First detection test | Result |
| --- | --- | --- |
| At 330 s | 330.25 s, clear, 11.242 m | The Lamplighter found the guard. Putting the tablet away did not stop the hunt. Caught inside at 333.75 s. |
| At 335 s | 335.25 s, blocked, 17.704 m | No detection. The guard stayed inside until the Paintings window alarm at 506.5 s. |

These are the detector's distances between navigation points, not distances from the player's eyes. Its range was 14 m. Only the timing of the first two X presses changed. The later test was both farther away and obstructed, so it does not isolate which condition saved the guard. Waiting five seconds is not a general safety rule.

The guard checked the alert for one second, lowered the tablet and looked down at the grip. At step 30,473 the left glove closed. At 149 mm there was no request. At step 30,477 the 151 mm push reached the 150 mm stop and sent one request. The exit started at 508 s and the guard was free at 508.75 s. The body travelled from 0.55 to 1.45 m on the room's depth axis over 45 movement steps. There was no jump on the last step. The replay ended at 509.75 s, not dawn.

Two controls repeated the same wait and tablet checks. Stopping at 149 mm kept the guard hidden. Moving the same distance as the successful push with the glove open also kept the guard hidden. UNKNOWN: whether the alert and grip are readable in both eyes on this route, or comfortable on a physical headset.

## Pictures

- [1444. The obstruction](../../deliver/Horror%20VR%20Game%20-%201444%20-%20Staff%20locker%20at%20the%20same%20instant%20with%20the%20steel%20in%20place%20and%20hidden%20for%20a%20test%20in%20emulated%20VR%20-%201280x1400.jpg). The first row is the game at +12. The second is a held test at the same pose without the locker steel. Do not use the second row as gameplay footage.
- [1445. The lunge](../../deliver/Horror%20VR%20Game%20-%201445%20-%20Lamplighter%20stand-in%20coming%20through%20the%20locker%20front%20in%20emulated%20VR%20-%201280x2100.jpg). Moving views at +17, +18 and +22. The player has not moved between them.

Both pictures keep the two 640 × 640 eye images side by side, uncropped, at the recorded brightness. Labels are outside the eyes. The [recipe](../../tools/lib/wick-stills.mjs) records the source and draw for every row. [Preview 06](lead-991-night.md#preview-06) is an earlier silent desktop night with flashes from 13 to 14.5 seconds. It is not this encounter.

## Repeat the check

Use the retained [R693 inputs and recordings](lead-1158-bolt.md#repeat-the-check) and their dependencies. These commands operate on the saved data. To record again use a new directory and the exclusive xrGlance slot with sufficient free space. Never overwrite the old run. The fresh run uses the same software renderer as R693, not a hardware speed test.

```sh
export DIORAMA=out/work/diorama532
d=out/work/wick541b
p=out/work/proof451
node tools/lib/wick-live.mjs
node tools/lib/wick-play.mjs
# For a fresh recording only: node tools/lib/wick-run.mjs run "$d"
node tools/lib/wick-run.mjs read "$d"
node tools/lib/wick-check.mjs "$d"
node tools/lib/wick-guards.mjs "$d"
node tools/lib/wick-sweep.mjs "$d"
# For a fresh picture directory only, use write instead of read.
node tools/lib/wick-stills.mjs read "$d" "$p"
```

MEASURED: Chromium WebGL2 on SwiftShader, 126 local replies for 125 distinct files, no page errors. The [comparison](../../tools/lib/wick-check.mjs) checked the route from the title, 661 packets, 1,204 rule callbacks, 49 stereo samples and 235 layers. The same 109 layers at 31 common instants matched the previous visit. A draw count can differ because a test inserts more observations. Every draw ordinal was checked against its own schedule. The [negative tests](../../tools/lib/wick-guards.mjs) rejected 29 deliberate changes to copies. No additional desktop visit in this test.

- Game package: b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Observer: 549d198f74c4af80c50f3ac12a7f331f414957049d5c0c0b111a50f0aa9ea321.
- Original loss: 13890c5d0a142e832dfe95e7c58e1bd87c2eac152a7a624e531e383fc8c8f730. New visit: f810a3aa7194fd9b14a8bfd44e8d66d39af7f8192f2422bceaf28c5aad9e4d9f. Additional recording: 12,066,757 bytes, seal ac322101ad393a8021202def9bbdeaf25562ba0d3d68a8c7f7703d9dffb0faaf.
- Replay: 3b4de27cea6210ecf81e408f94d7d6f4bcc16cb501a03bc1ad7bc6f622872cc1. Geometry: 63d7858b86947b5d4be93a7e88e12425f40e097f0ac39d712ad3c30376d7d970. Controller tests: 97a91ebf990b4ff7166247b364664e64624c18cddec2f8f88743f72724bd2f55.
- Negative tests: 8547d783965eb117b8444e7c78093b594ed8cb8485a9d3707f73fc38ec93474f. Picture index: 862dd47c581e7c42022285c1a594f04c880faea26db0d884c4cac5553a38ec26.

## The next run

R695: Follow the surviving seed 9 route from the title in both emulated eyes. Compare the tablet check at 330 seconds with the one at 335. On the later run, check the Paintings window alert, grip, push, fade and first free step against the controller replay. Then take the sticks toward Paintings and try the third repair. Keep the locker opaque and the lunge issue open.
