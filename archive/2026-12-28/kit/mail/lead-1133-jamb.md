# R668: turning at the gilded shrine

Dec 24, 11:17:09 AM MT · Horror VR Game · job 515 · lead 1133 · status 425

MEASURED in emulated VR: The full grip instruction now stays in both eyes on the turn after a missed squeeze. In the four matched runs the same three attempts ended in a catch, and the earlier entry still reached dawn. The [game change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4fba1ddfbad12b6c7bd16346b87737934d281e48) does not change the guard's view direction, the pull distance or when the Statue finds the player.

## Where the letters went

The player can reach the shrine while turning away from it. On the [missed grip](lead-1132-threshold.md#grip-instruction) the instruction stayed where it first appeared, even as the first words left the picture. MEASURED: The original first lost part of the instruction at step 41921 in the left eye and 41920 in the right. At 41925, 3,087 and 3,966 of 18,744 letter samples fell outside. The new position lost none in either eye.

The [open shrine setting](../../src/xr/numbers.js#L475) now uses the [existing placement rule](../../src/xr/words.js#L235) for a turn beyond 22 degrees or a combination of walking and turning that takes one end too far to the side. The text stays anchored in the room between moves. The lettering, size and wording do not change. This does not change the instruction inside the hiding place, the blocked-door warning or any other hiding place.

MEASURED: on the retry the game offered the shrine at 41891 and continued through 41925. The instruction moved once at 41918, before the first loss. It wraps across three rows of 8,782, 8,255 and 1,707 samples. Both checks use the full width of all three rows together, not the width of the first row. The last two columns give the horizontal limits of the revised projected letter centres in each 640-pixel eye. Counts are source texture samples, not letters or display pixels. The first row is a separate approach with no missed squeeze.

| Run | Step | Outside before L / R | Outside now L / R | Left extent | Right extent |
| --- | ---: | ---: | ---: | ---: | ---: |
| early | 41910 | 0 / 0 | 0 / 0 | 128.0 to 353.7 | 109.4 to 335.2 |
| miss | 41915 | 0 / 0 | 0 / 0 | 81.3 to 316.4 | 62.0 to 298.2 |
| miss | 41916 | 0 / 0 | 0 / 0 | 68.4 to 307.3 | 48.8 to 289.2 |
| miss | 41917 | 0 / 0 | 0 / 0 | 55.1 to 298.2 | 35.1 to 280.0 |
| miss | 41918 | 0 / 0 | 0 / 0 | 226.1 to 451.4 | 207.7 to 432.9 |
| miss | 41919 | 0 / 0 | 0 / 0 | 216.2 to 441.4 | 197.7 to 422.9 |
| miss | 41920 | 0 / 190 | 0 / 0 | 206.2 to 431.4 | 187.5 to 413.1 |
| miss | 41921 | 51 / 765 | 0 / 0 | 196.0 to 421.6 | 177.2 to 403.4 |
| miss | 41922 | 459 / 1,578 | 0 / 0 | 185.7 to 411.8 | 166.8 to 393.8 |
| miss | 41923 | 1,325 / 2,593 | 0 / 0 | 175.3 to 402.2 | 156.2 to 384.2 |
| miss | 41924 | 2,044 / 3,328 | 0 / 0 | 164.7 to 392.7 | 145.3 to 374.7 |
| miss | 41925 | 3,087 / 3,966 | 0 / 0 | 153.9 to 383.2 | 134.3 to 365.3 |

## What the line covers

MEASURED: for each pose, the [first check](../../tools/lib/jamb-eyes.mjs) compared the live image with a redraw without the instruction. It then compared that unlabelled view against three more redraws, removing the two hands with the flashlight, the grip, or the Statue. The original frame had to come back after the test. An overlap means the same pixel changed in the text mask and the object mask. A newly covered pixel fails even if a different pixel became visible. A zero object count means no visible difference in that eye, not that the creature was absent from the game.

| Removed | Eye views with a difference, of 24 | Changed object pixels | Under text before | Under text now | Newly covered |
| --- | ---: | ---: | ---: | ---: | ---: |
| Hands and flashlight | 24 | 234,739 | 0 | 0 | 0 |
| Grip | 24 | 24,095 | 0 | 0 | 0 |
| Statue stand-in | 0 | 0 | 0 | 0 | 0 |

MEASURED: neither the original nor the new text crossed a hand, flashlight or grip pixel in these 24 views. Removing the Statue made no visible difference during this turn, even with the text removed. This test cannot tell us whether the new prompt would cover the Statue if it approached from another direction. In the separate late entry in [picture 1356](../../deliver/Horror%20VR%20Game%20-%201356%20-%20Two%20shrine%20entries%20a%20quarter%20second%20apart%20and%20the%20Statue%20stand-in%20lunging%20in%20emulated%20VR%20-%201280x2100.jpg), the Statue is visible in both eyes at 41910 and the unchanged exit instruction does not cross it.

MEASURED: the [independent reader](../../tools/lib/jamb-guards.mjs) checked 186 paired eye poses, matching viewports, projections and view matrices, and projected 899,712 letter samples across 48 eye views. The unlabelled rooms matched. The following counts use the revised view. Each three-part cell counts hands, grip and Statue respectively. Bright text counts pixels changed by the prompt with every colour channel at least 128.

| Step | Left: hands / grip / Statue | Right: hands / grip / Statue | Bright text L / R |
| ---: | ---: | ---: | ---: |
| 41910 | 10,672 / 1,577 / 0 | 9,676 / 1,267 / 0 | 1,459 / 1,428 |
| 41915 | 9,818 / 830 / 0 | 8,918 / 897 / 0 | 1,541 / 1,542 |
| 41916 | 9,913 / 868 / 0 | 9,033 / 934 / 0 | 1,606 / 1,603 |
| 41917 | 9,996 / 899 / 0 | 9,116 / 945 / 0 | 1,666 / 1,652 |
| 41918 | 10,051 / 915 / 0 | 9,189 / 968 / 0 | 1,475 / 1,466 |
| 41919 | 10,110 / 943 / 0 | 9,266 / 991 / 0 | 1,470 / 1,444 |
| 41920 | 10,187 / 972 / 0 | 9,354 / 1,007 / 0 | 1,462 / 1,479 |
| 41921 | 10,269 / 1,002 / 0 | 9,408 / 1,032 / 0 | 1,458 / 1,472 |
| 41922 | 10,352 / 1,010 / 0 | 9,503 / 1,028 / 0 | 1,477 / 1,495 |
| 41923 | 10,355 / 1,019 / 0 | 9,513 / 1,056 / 0 | 1,489 / 1,486 |
| 41924 | 10,310 / 1,003 / 0 | 9,480 / 956 / 0 | 1,515 / 1,523 |
| 41925 | 10,548 / 1,073 / 0 | 9,702 / 903 / 0 | 1,489 / 1,512 |

UNKNOWN: reading the moving instruction comfortably on a physical Quest, recognising the stand-in in the dark and performance on the headset. A screen-space overlap test measures none of these.

## Same chase

MEASURED: [controller replays](../../tools/lib/jamb-check.mjs) used the same three repairs and stick inputs as [the original shrine routes](lead-1131-shrine.md). Each row compares the two releases with identical controls. Step numbers refer to the simulation, not playback speed. Pull is the step where the hand completed the required travel. A dash means the event never happened.

| Run | Grip | Pull | Entry | Inside | Hunt | End | Stereo samples per build | Changed samples |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: |
| early | 41892 | 41907 | 41911 | — | 41805 | caught 41911 | 17 | 0 |
| miss | 41907 | 41922 | 41926 | — | 41805 | caught 41926 | 29 | 8 |
| save | 41685 | 41700 | 41701 | 41776 | — | dawn 43186 | 25 | 0 |
| seen | 41685 | 41701 | 41716 | 41791 | 41790 | caught 41911 | 22 | 0 |

Only the eight images from 41918 to 41925 on the retry changed. Both doorway catches kept the [visible first frame](lead-1132-threshold.md#first-view-in-both-eyes). That is a view of the room, not necessarily a sighting of the Statue. In the two runs that got inside, one hand position at 41700 still separated an escape from a loss. The change in entry time was a quarter second. The earlier pull led to dawn. The later one ended in a catch in cover.

MEASURED: all six losses went fully black in both eyes at the three checked instants, 85, 145 and 179 steps after contact. All eight visits returned to the title with the correct result and started Night 2 in the Security office on seed 1181. The separate software replay compared the retry's 1,403 recorded inputs and states, not pixels from different renderers.

## Pictures

- [1354: the last turn](../../deliver/Horror%20VR%20Game%20-%201354%20-%20Shrine%20grip%20instruction%20before%20and%20after%20the%20turn%20fix%20in%20both%20emulated%20eyes%20-%201280x1400.jpg). Old view above, new view below at the same instant, step 41925.
- [1355: finishing the pull](../../deliver/Horror%20VR%20Game%20-%201355%20-%20Turning%20with%20the%20left%20grip%20and%20finishing%20the%20shrine%20pull%20in%20emulated%20VR%20-%201280x2100.jpg). The left glove during the turn at 41917 and 41918, then the end of the pull at 41922.
- [1356: caught inside](../../deliver/Horror%20VR%20Game%20-%201356%20-%20Two%20shrine%20entries%20a%20quarter%20second%20apart%20and%20the%20Statue%20stand-in%20lunging%20in%20emulated%20VR%20-%201280x2100.jpg). The same moment on both paths at 41910, then the lunge on the late path, 72 steps after contact.

MEASURED: [three sheets](../../tools/lib/jamb-stills.mjs), eight rows. Each row contains both entire 640 × 640 moving eyes at game brightness. Labels are outside the views. Rebuilt each row and inspected each sheet before sending. The Statue is a stand-in, not the approved final character. Picture record: b0fe0bce7bbf92f9045ff697c1fac6c490420c34524e4c00f0b11ab8a8aa5a57.

## Replay and safety checks

MEASURED: [the movement test](../../tools/lib/jamb-safety.mjs) used the actual prompt router and placement code. Of 900 paired tests, four changed: a turn of 22.01 degrees in either direction and a turn of 20 degrees with 39 cm of sideways movement in either direction. All four were the open H18 prompt. Checked against the isolated files and the pinned Git versions. Of 135 packaged files, 133 were identical. The game passed the gate, 339 hand checks, 18 board checks, 15 Settings checks, desktop smoke and office start, and five repeatable film views.

The [gameplay guide](../../FLOWS.md#turning-at-the-gilded-shrine) includes two checks that do not need local captures. With the retained working evidence the following read-only commands repeat the detailed checks. None starts a managed job.

```sh
node tools/lib/jamb-run.mjs check out/work
node tools/lib/jamb-run.mjs verify out/work
node tools/lib/jamb-eyes.mjs read
node tools/lib/jamb-guards.mjs
node tools/lib/jamb-stills.mjs read
```

## Managed GPU

MEASURED: one T4, one hardware and game probe before eight title starts, 12,193 input packets, 345,505 summed end counters, 23,042 callbacks and 101 camera exposures. 187 stereo samples, 680 frame records including 340 copies, 0 replay mismatches. The independent reader checked 100 Statue comparisons and 70 prompt comparisons. Of 93 old/new live pairs, 85 matched byte for byte. The end counters are not a GPU speed measurement.

| Record | Value |
| --- | --- |
| Original game | 1863b3e33fb48ca0385e12bf7f40ece9888bad67 |
| Original package | a99cdc19ae59589e0f4b1b14dda7f76df0d60118a28bdcedc53a9a4bf9fbcb63 |
| Records before this change | 2992d033a87cd34b47afabcd6d334c80e0b0364f |
| VR change | bc34317737319be5f6ed64248ab7e9cc4e6efbdf |
| Installed game | 4fba1ddfbad12b6c7bd16346b87737934d281e48 |
| Game tree | 032d0cd6edbb2970d4e4378029307842116fd771 |
| Package | 2dba7e3dc41871d9a7648fac8b0a0ac60cbe96c133d3fb5c406b1ad6b166377f |
| Staged sites | 0888e782153bdabe56356dd2ad86b0e54fc728ab8e2e6f8bb5dd7f079152e7f1 |
| Browser programs | a64297f99ecaa8c412082a531a2bd25b3f2ecd05781b6741101c702bc7670d99 |
| App | ap-R0ITO2o4505zXHoWM9gtGy |
| Call | fc-01MAMK8Y3B7CAR51CRW823DXDE |
| Volume | horror-vr-jamb-515 |
| Receipt | `/4fba1ddfbad12b6c7bd16346b87737934d281e48/receipt.json` |
| Chromium | 140.0.7339.16 |
| Renderer | ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA) |
| WebGL2 readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt digest | 4b7e20867f04b1d998b2dc92643a7cd061536da1d05e05243c69f7ddfdef1bd5 |
| Software checks | 7afc45b3b19359340ea18c26dfa9953a3f2975e203bbcb9aae1c032d3f444bcc |
| Visit summaries | 5caba9b6405ad45b84c7accd6654e6faed3f5a233d6eafb971dc43b1bf5cf23a |
| Pixel record | 1369a385841069f0c9093381d1803ba6bc57253f1d72c567ecb8ad9310637e2e |
| Findings | 212c88fbb6bfb0e79b43285ac7856a3c28589fcbf4004a9bfa7fe1fd64de47f1 |
| Independent eye check | 4f4d1ff102dca6590b809c777654a8004f0eb15efdfb37a7693d4b06dc3fc7e7 |

MEASURED: the receipt listed no errors. Checked 349 files including 340 images and nine logs by path, length and SHA-256. 79,788,538 logical bytes, 158 distinct contents, 79 shared with the prior images and 18,403,328 bytes for the distinct additions rounded up to file system blocks. Keep all linked paths read-only. MEASURED: the service confirmed the stop of ap-R0ITO2o4505zXHoWM9gtGy at Dec 24 11:11:04 AM MT. Stop record c60ab85c09f12e4a228e66c55b2a081c50d015cf86192cf08defa0e006d8f70f. No public endpoint or personal render machine.

## Next playable step

R669: play the Lamplighter encounter at the Paintings confessional (H20, moment T8). Start at the title on an ordinary night with the door available. Use the sticks and an actual grip to reach cover. Find a pass with the flashlight and tablet down, then change one action to risk discovery. Keep ordinary wakes, patrols, collisions and light rules. Measure the approach, closest pass, stop or return and any catch in both eyes on a managed GPU. Separate what the guard can see through the lattice from what the enemy knows. Do not move the creature into frame, stage an alert, add a light or force a win. If no return occurs, report that and keep the playable route.

### Route to try, not a recorded encounter

MEASURED on the [floor grid](../../data/free.u8) and [map](../../data/map.json): the straight line between D12 and D17 crosses the colossal head. A path west of it is clear. Starting at the office at (23, 37.4), the signed lengths below alternate along the map's X and Z axes, starting with X. One unit is the distance covered in one full-speed body step, 4/60 m. These are displacements, not a schedule for moving or looking. The 16 rectangles swept out by this path, including the [body corners](../../src/game/body.js#L23) and an extra 5 cm on every side, touched 2,220 distinct floor cells. None was blocked.

| Part | Signed lengths | End point (m, rounded) |
| --- | --- | --- |
| Through D21, D16 and D11 to the Service corridor | 135, −99, −30, −87, 59, −105, −59, −96 | 30, 11.6 |
| East, then south through D12 | 323, 108 | 51.5333, 18.8 |
| West of the head, then back to the aisle | −27, 72, 26 | 51.4667, 23.6 |
| Through D17 and east to the confessional | 108, 99, 21 | 58.0667, 32.2 |

MEASURED from the [night's shuffle](../../src/sim/night.js#L131) and [navigation data](../../data/nav.json): among seeds 1 through 32, seeds 2, 11, 12, 17, 18, 20 and 25 put the Lamplighter first and leave H20 available. Its patrol does not include Paintings. Try waiting in the Service corridor, drawing it east with the flashlight and varying when the beam goes out. The last floor point is in the cell of H20's entry node, 6474. The guard's view from inside is not that node's line of sight. Check [whether the enemy saw the entry](../../src/sim/night.js#L329) separately from [what it detects after entry](../../src/sim/night.js#L266).

MEASURED on the map only: D17 (6038) is 7.13 m along the shortest path to the grip node. The partition blocks sight for the first seven nodes on that path. The first clear node is 6160, at (55.75, 30.95), 2.64 m from the grip node in a straight line. Before the guard gets inside, the [flashlight rule](../../src/sim/night.js#L258) can draw the Lamplighter around the corner within 8 m of travel even without a clear line. From hiding, a raised tablet needs a clear line within 14 m. If the chase reaches the arch, try switching off the beam while the partition still blocks sight. Compare staying dark with raising the tablet only after getting inside. Record the actual route and detection step rather than assuming it takes that shortest path.

UNKNOWN: whether this route draws the Lamplighter that far, whether the player can see it pass through the lattice, and whether it returns. The [earlier test](../../tools/lib/mist-route.mjs#L54) placed a stand-in for a visibility check. Do not use that placement to claim a pursuit.
