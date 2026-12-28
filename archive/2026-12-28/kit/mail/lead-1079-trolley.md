# Can the guard beat the Lamplighter to the trolley?

Dec 22, 2026 · 7:13:19 PM MT · Lead 1079 · Job 461 · [R603](../REQUESTS.md#L1206) · Rough game, not a quality round

MEASURED: yes, on this route. Wait 57 seconds in the office and walk the whole way: the Lamplighter sees the guard get in and catches them under the sheet. Run the first four metres of each of the first two stretches instead: the guard is hidden two seconds earlier. The Lamplighter passes less than a metre away without detecting them. No change to enemy speed, detection, light or movement. The recording ends at 100 seconds, not at dawn.

## What the player sees

These are the two walks on the installed game, not the sprint, an altered room or the final creature. Left and right eyes of an emulated Quest 3, 640 × 640 each, normal exposure. Titles and timing are outside the player views. The black row is what was on screen.

- [1166 · The approach and left grip](../../deliver/Horror%20VR%20Game%20-%201166%20-%20Walking%20to%20the%20trolley%20and%20taking%20the%20edge%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). Walk down the Service corridor with the flashlight off. Face the sheet, kneel and squeeze once. No pull is required here.
- [1167 · The close pass](../../deliver/Horror%20VR%20Game%20-%201167%20-%20Lamplighter%20stand-in%20passing%20the%20trolley%20after%20the%20earlier%20walk%20in%20emulated%20VR%20-%201280x2100.jpg). No figure straight ahead at the closest approach. The Lamplighter stand-in comes into view from the left and moves down the corridor. Its head registers in both later samples.
- [1168 · The late walk](../../deliver/Horror%20VR%20Game%20-%201168%20-%20The%20late%20entry%20and%20the%20Lamplighter%20catch%20under%20the%20trolley%20in%20emulated%20VR%20-%201280x2100.jpg). The figure is ahead before the grip. The entry cut hides the start of the hunt. The view has returned by contact but the figure still does not register.
- [1169 · The lunge and report](../../deliver/Horror%20VR%20Game%20-%201169%20-%20Lamplighter%20stand-in%20lunging%20and%20the%20night%20report%20in%20emulated%20VR%20-%201280x2100.jpg). The first clear sample of the lunge is 0.20 s after the catch. At 0.60 s the face fills much of the view. The last row is the report, four seconds after contact.

## Same approach, different outcomes

MEASURED from the title with seed 20. The two walks used the [same route](lead-1078-crate-exit.md#a-close-pass-under-the-trolley), with the tablet down and the torch switched off. The left controller reached the grip at world coordinates (32.3, 0.8, 10.95) m. The guard used the grip once, not on reaching for it, holding it or opening the hand. The H9 instruction panel extended off the top of each eye at the grip. Its projected top was at −0.025 of the view height. That is a panel measurement, not a count of unreadable letters.

| Event | Wait 55 s, walk | Wait 57 s, walk | Wait 57 s, run twice |
| --- | ---: | ---: | ---: |
| Grip step | 4,792 | 4,912 | 4,794 |
| Entry starts, night clock | 80 s | 82 s | 80 s |
| Hidden, night clock | 81.25 s | 83.25 s | 81.25 s |
| First hidden display, step | 4,878 | 4,998 | 4,880 |
| Outcome observed | No detection through 100 s | Caught inside at 83.75 s | No detection through 100 s |

The [sprint](../../tools/lib/trolley-sprint-test.mjs) used the same opening wait as the late walk. Two clicks on the left stick produced running steps 3,543–3,602 and 3,701–3,760. Each run ended in one step with the stick released. Ten updates requested running footsteps. The grip came 118 movement steps sooner than on the late walk, two steps later than on the early walk. Both earlier grips landed in the same rules interval. All 401 Lamplighter positions matched the early walk. From 81.25 s on, all 76 updates matched for the three creatures, events, sound requests and catches. No teleport or pose reset.

| Step | Night time (s) | Sprint RGB identical to early walk | Figure blocks, L / R |
| ---: | ---: | --- | --- |
| 4895 | 81.5 | yes | 0 / 0 |
| 5131 | 85.5 | yes | 0 / 0 |
| 5178 | 86.25 | yes | 694 / 478 |
| 5238 | 87.25 | yes | 560 / 590 |
| 6015 | 100 | yes | 0 / 0 |

The first hidden display is a different comparison. The fade runs over 18 steps of elapsed display time. The walks advanced three steps from the previous display (4,875 to 4,878 and 4,995 to 4,998), leaving five sixths black. The sprint advanced 60 steps from 4,820 to 4,880, clearing the cut. The [reader](../../tools/lib/trolley-pass-check.mjs) now checks that interval, not time since the rules declared the guard hidden. Splitting the packet to obtain a prettier frame would change the turn. Neither the game nor any recording was changed.

## The closest pass

At 85.5 s the rules position was 0.913 m from the hiding spot. The drawn model was 0.350 m away from that position, 1.032 m from the spot and 112.5 degrees to the left of the forward view. Its base was behind both eye planes. No figure signal, even when the hiding shell was left out for a test. At 85.75 s part of the moving figure registered without a signal in the head region. The first later sample with a head signal in both eyes was at 86.25 s.

The [eye test](../../tools/lib/trolley-pass-eyes.mjs) compares the display with a frozen redraw, removes the Lamplighter meshes but not the lights and requires exact RGB restoration. The [contrast test](../../tools/lib/xr-booth-meter.mjs) uses complete 4 × 4 blocks with a mean luminance change above 12. At least 12 blocks per eye with mean difference at least 16 across those blocks are required. The head column counts pixels with an absolute change above 9 in the sum of the RGB channels in the projected head area. It can include other parts or shadows. It does not prove a human recognises a face.

| Night time (s) | Step | Degrees left to base | Blocks, L / R | Head pixels, L / R | Both eyes pass |
| ---: | ---: | ---: | --- | --- | --- |
| 85.25 | 5116 | 126.7 | 0 / 0 | 0 / 0 | no |
| 85.5 | 5131 | 112.5 | 0 / 0 | 0 / 0 | no |
| 85.75 | 5146 | 93.0 | 153 / 154 | 0 / 0 | yes |
| 86.25 | 5178 | 49.9 | 694 / 478 | 1929 / 1859 | yes |
| 87.25 | 5238 | 21.1 | 560 / 590 | 557 / 554 | yes |
| 88.25 | 5298 | 19.3 | 445 / 469 | 435 / 436 | yes |
| 90.25 | 5418 | 19.3 | 486 / 504 | 448 / 453 | yes |
| 91.25 | 5478 | 30.7 | 791 / 752 | 0 / 0 | yes |
| 92.25 | 5538 | 97.4 | 0 / 0 | 0 / 0 | no |

### Which object is in the way?

At each of three moments, compare four readings: figure present and absent with the surface in place, then present and absent without the surface. Restore both. The first count shows how many blocks change on removing the surface itself. The second measures the figure with that surface out. The last two are changes to the figure's strong pixels, not changes to the background.

| Time (s) | Removed | Surface blocks, L / R | Figure blocks, L / R | Pixels gained | Pixels lost |
| ---: | --- | --- | --- | --- | --- |
| 85.5 | hem | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 85.5 | edge | 923 / 930 | 0 / 0 | 0 / 0 | 0 / 0 |
| 85.5 | words | 178 / 176 | 0 / 0 | 0 / 0 | 0 / 0 |
| 85.5 | shell | 10586 / 10157 | 0 / 0 | 0 / 0 | 0 / 0 |
| 86.25 | hem | 0 / 0 | 694 / 478 | 0 / 0 | 0 / 0 |
| 86.25 | edge | 923 / 930 | 694 / 478 | 0 / 0 | 0 / 0 |
| 86.25 | words | 178 / 176 | 694 / 478 | 0 / 0 | 0 / 0 |
| 86.25 | shell | 10455 / 10173 | 1841 / 1507 | 11452 / 10230 | 0 / 0 |
| 87.25 | hem | 0 / 0 | 560 / 590 | 0 / 0 | 0 / 0 |
| 87.25 | edge | 923 / 930 | 560 / 590 | 0 / 0 | 0 / 0 |
| 87.25 | words | 178 / 176 | 560 / 590 | 0 / 0 | 0 / 0 |
| 87.25 | shell | 8302 / 8201 | 659 / 677 | 303 / 295 | 0 / 0 |

MEASURED: removing the trolley mesh (hem), inside grip (edge) or prompt (words) made no measured change to the figure at these times. Removing the shell raised the count at 86.25 s from 694 / 478 to 1,841 / 1,507. A wider view is not automatically better: the guard is meant to be under cover. Keep the front, the darkness at level 3 and the world-fixed opening. Test a player choosing to look left, not an opening following the enemy.

## Seen during entry

On the later walk the warning music request began at 77.25 s, against 76.25 s on the early walk. The Lamplighter saw the guard at 82.75 and 83 s during the cut. The sting and hunt were requested at 82.75 s. It identified H9 at 83.25 s and caught the guard inside at 83.75 s. The scream and hit were requested on that update. Sound output was disabled. Playback, loudness and recognition are UNKNOWN.

The entry fade was clear by 83.5 s. The absence of a figure signal at contact and through the 0.10 s sample is not the entry blackout. The lunge passed in both eyes at the next sample, 0.20 s. The later black cut and return to title are different events. Times below use the presentation clock from the instant of the catch.

| Step after catch | Elapsed (s) | Screen | Figure blocks, L / R | Head pixels, L / R |
| ---: | ---: | --- | --- | --- |
| 0 | 0.000 | caught | 0 / 0 | 0 / 0 |
| 1 | 0.017 | caught | 0 / 0 | 0 / 0 |
| 3 | 0.050 | caught | 0 / 0 | 0 / 0 |
| 6 | 0.100 | caught | 0 / 0 | 0 / 0 |
| 12 | 0.200 | caught | 2507 / 2500 | 15841 / 15799 |
| 18 | 0.300 | caught | 6206 / 6309 | 82215 / 82080 |
| 36 | 0.600 | caught | 17588 / 17600 | 279011 / 276579 |
| 72 | 1.200 | caught | 16810 / 16946 | 266839 / 267442 |
| 84 | 1.400 | caught | 17385 / 17347 | 276538 / 275017 |
| 85 | 1.417 | caught | black | — |
| 179 | 2.983 | caught | black | — |
| 180 | 3.000 | title | title | — |
| 240 | 4.000 | title | title | — |

## A fold at the hand

The installed model is a five-sided block with no physical hem. The grip lies 50 mm in front of its face. [Play 312](../../tools/lib/trolley-fold.mjs) adds a narrow fold reaching the grip, using the face texture. The original 20 corners and 10 triangles remain. Fourteen corners and six triangles are added. The other seven meshes are unchanged. The [isolated trial](../../tools/lib/trolley-fold-test.mjs) answers only the corridor request differently. The controls, poses, grip and night updates must match the early walk before any pixels count.

For each eye, count every pixel with any RGB difference, then the strong pixels and largest channel change. The last column compares the figure's signed RGB contribution with the two versions of the cloth. None of these counts establishes that a player can find the grip by sight.

| Step | Time (s) | Any change | Strong pixels | Largest change | Blocks | Figure pixels changed |
| ---: | ---: | --- | --- | --- | --- | --- |
| 4544 | 75.5 | 87 / 87 | 8 / 6 | 110 / 9 | 0 / 0 | 0 / 0 |
| 4718 | 78.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 4760 | 79.25 | 446 / 450 | 398 / 398 | 7 / 7 | 0 / 0 | 0 / 0 |
| 4791 | 79.75 | 2874 / 3104 | 78 / 76 | 186 / 186 | 1 / 2 | 0 / 0 |
| 4792 | 79.75 | 2891 / 3172 | 76 / 89 | 169 / 170 | 1 / 2 | 0 / 0 |
| 4875 | 81 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 4895 | 81.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 5131 | 85.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 5178 | 86.25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 5238 | 87.25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 6015 | 100 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

MEASURED: the first title display showed block hands in the original and loaded gloves in the trial. The first comparison stopped there. The revised test checks both startup states explicitly, preserves every hand input and requires the poses to match from the second title display onward. All 150 input packets and 401 night updates matched. At the grip the fold changed only one strong contrast block in the left eye and two in the right. It changed no figure pixels across the eleven comparisons. All six pairs from the black entry sample onward were identical. Keep the trial out of the installed room. It is a check on the outside of the sheet, not a new view from inside.

## Looking left

MEASURED geometry, not a new headset recording. The [projection](../../tools/lib/trolley-pass-pane.mjs) uses the installed crouched eye at 1 m, 63 mm between the eyes and the emulator's square, 90-degree views. Project a single vertical line through the base of the drawn figure at the height of the eye. The middle is 0; −1 and 1 are the edges. Do not project a point behind the eye. Opacity 1 means black; 0.25 means the normal dimming. This does not describe the width of the creature or the entire view.

| Time (s) | Degrees left | Straight, L / R | Turned 90° left, L / R | Turned shell opacity, L / R |
| ---: | ---: | --- | --- | --- |
| 85.5 | 112.49121 | behind / behind | -0.38099 / -0.44708 | 1 / 1 |
| 85.75 | 92.9563 | behind / behind | -0.0171 / -0.08619 | 1 / 1 |
| 86.25 | 49.93621 | -1.14371 / -1.23442 | 0.87914 / 0.80285 | 0.25 / 0.25 |
| 87.25 | 21.08398 | -0.37046 / -0.40063 | 2.63284 / 2.55459 | 0.25 / 0.25 |

The [tracked look rehearsal](../../tools/lib/trolley-look.mjs) changes only yaw over steps 4,937–5,267. Hold the full quarter turn from 5,026 through 5,178 and face forward again at 5,268. The 326-packet schedule preserves every existing packet end. Its night history matches the early walk. UNKNOWN what the player will see during this turn.

VR 511 is a separate, uninstalled proposal. MEASURED in memory at 27 placements across 23 hiding spots: only H9 changed, including on revisits. The front grid stayed identical. With the original numbers, all placements matched. A low left opening uses the trolley width at the entry line and the 0.8 m hand height at the face. That is not a measurement of a real cloth hem. It could reveal a strip above the intended edge. Do not use the actor's position to size it.

## Reproduction record

[Replay steps](../../FLOWS.md#replay-the-trolley-entry-and-catch). Game 5f2dfc410eb895698785cab0af681222b18d7a36, tree 785846fe7d07575a5c4e857e0f3fdd9358be4b86. Prior records c817a31ab52e94f9ae7a492f76e416399ed77920. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Four separate starts with the same compiled script. No failed or blocked request, page error or unexpected stop. On the late walk the expected catch interrupts the planned 151 packets after 134, followed by 13 presentation packets. Its last game step is not the end of a completed walk.

| Visit | Packets | Last game step | Night updates | Player samples | Image readings | Local replies |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Early walk | 150 | 6015 | 401 | 22 | 102 | 123 |
| Late walk | 147 | 5026 | 336 | 26 | 68 | 123 |
| Two runs | 150 | 6015 | 401 | 9 | 27 | 123 |
| Cloth trial | 150 | 6015 | 401 | 11 | 33 | 123 |

| Visit | Input SHA-256 | Saved visit SHA-256 |
| --- | --- | --- |
| Early walk | b269fdc6c55f812703b1b3032149d6ba5bb38d74f5d021b4e4d657f7626c0a37 | 4499dbec9e95ab71eb26b84099dab24cff3fb3ca0cb00d97fb52c0c715e2581d |
| Late walk | be49573cfd887ec035a12cf5826ac915ad7abb511be7bb0fdcce4df86906d373 | 13f1ccc0ec9407416e6425e7abd3b644acf7526fd4f25c729eda398ea7441e18 |
| Two runs | 86eb1531018e3a18c1964bf27e2acc3cdcd9f18b806a5be19ec6c7e55baa3314 | 3c086bc89bd756e0dff2218e1c1cb9d63f2fcae59b7b0d8861fbca1978e9ef90 |
| Cloth trial | b269fdc6c55f812703b1b3032149d6ba5bb38d74f5d021b4e4d657f7626c0a37 | 14b7ab4d3e83a9f7f02a70784cd1fc4775c583035301f59defed7eb0f287e5bf |

- Script 3ef6356368303ae665929f2f1759115820a5fa432a4ecc5f2435da46d6c10212. Stock manifest 040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20. Trial manifest a75329a80c6e04c31a985f533e1092d376787a47344b4367baefbefe7a2d20e9. Installed corridor dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5. Memory copy b4681ea66d8a0817ececde40fd01a22e4491696d5f13254ed3906b1a59935119.
- Common walking approach 5f3ca332590c2238a596fb9905c2271ec632f17028535fd4dddb0478d62137eb. Early and late callback records 9d110e03df8c5d3d38b14a791dafb217dc5c10eaeec0518c1b77071bda148fa0 and 14f783aeacd630b814e859d7831e63dac82f52b99b7ee75d21904253e68ee6ee. Paired replay 59738e3da24d93a79c145708e824e00816476261679d8b5b68e2c9a246c6cc5c. Eye tests ba4dd53daafa38b8d03a9cc1e3d7ee1741b2cb45bd61dbfccde231a5b6eab37e. Matched post-entry history 8f6d94d46e21bcff8fbdc697d4e511f10a46b24749dcdcb7bfe657c6496a47da. Fold comparison bd888fa7e625e42889066565d2fe5e0e108cdcd7313c270eab03e77b8fdeb894.
- Sightline record 20da83090280f415186de42dc7b042696a1a8a22bd37db7b5d708c18502bc0a9. Turned input 97a023c84146233049ddd48988db4b7e2413d3887d5ff9a8801e881321908f34. Geometry audit e52f27774b93ccd29364d1e2b48c0a1ba3dd29273d22add5d0dbd11f2d03f62a. Picture record a5d3c5a6ade694d6d9f9ff70123e1807f0939364fdb9a7b9d651a5c85d8f3c60.
- [Picture selection](../../tools/lib/trolley-pass-stills.mjs) uses actual player views only. Rechecked all twelve rows, dimensions, JPEGs and detached copies. The separate general client walked from the office into sculpture, x 13.672, z 38.003. Inspected its 1280 × 720 image 0646156cea63c00b4478d469cf8100d2fef4486b122a8642f2a4ab55c2d15c30 and checked the state. Not a measurement of frame rate, signed-out access or real hardware.

## Next playable step

[R604](../REQUESTS.md#L1207). From the title, run the 55-second H9 approach with the tracked left turn in trolley-look.mjs. Preserve the first hidden display and all hand inputs. Compare the installed shell to the straight-ahead control, then remove only the shell in frozen redraws. At 85.5, 85.75 and 86.25 seconds, distinguish a figure out of frame from one behind a wall in both eyes. Check the turn back, the exit instruction and the grip. If the side wall hides an in-frame figure, try one fixed left opening in an isolated copy, tied to the trolley rather than the creature. Do not change the front, the other hiding places, lighting, detection or movement. Keep the later walk and catch as controls. Do not rerender a successful control. Keep the crate and scaffold misses open.
