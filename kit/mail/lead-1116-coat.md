# Grabbing the cloakroom edge during the run

Dec 23, 10:54:55 PM MT, job 498. MEASURED in emulated WebXR. Closing the glove on the near coat now takes hold instead of missing a grip in empty space. A 199 mm slide stays short. At 205 mm either hand can start entry, but the Listener still catches the guard partway in on the chase route. The new target is the corner of the first hanging coat. The area in which a squeeze counts has not grown. A reach to the old empty space now misses. Reaching cover on patrol and getting caught on the chase are separate nights. Neither test runs to dawn.

## Pictures

- [1300. Same left glove before and after](../../deliver/Horror%20VR%20Game%20-%201300%20-%20Gripping%20the%20coat%20instead%20of%20the%20gap%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x1400.jpg). Step 2665 in both rows. The glove closes on the cloth in both, but only the second grip takes hold.
- [1301. Miss and recovery](../../deliver/Horror%20VR%20Game%20-%201301%20-%20Missed%20grip%20and%20a%20second%20squeeze%20with%20the%20right%20glove%20at%20the%20cloakroom%20in%20emulated%20VR%20-%201280x2100.jpg). Right hand at 2670, 2681 and 2692. The first squeeze is 150 mm short. Reaching while still closed does not take hold. Release and squeeze again to start the slide.
- [1302. Shorter reach and cover](../../deliver/Horror%20VR%20Game%20-%201302%20-%20A%20shorter%20reach%20and%20the%20view%20from%20inside%20the%20hanging%20coats%20in%20emulated%20VR%20-%201280x2100.jpg). Left hand at 2670 and 2684, then the view from hiding at 2910. The Listener is on patrol here.
- [1303. Caught during entry](../../deliver/Horror%20VR%20Game%20-%201303%20-%20The%20Listener%20catching%20the%20guard%20partway%20into%20the%20coats%20in%20emulated%20VR%20-%201280x2100.jpg). A short pull at 2678 and the turn back at 2701. The last row uses a second playback of the same inputs held through 22 steps of the lunge. It is not the first contact frame.

Both eyes are 640 × 640, one stereo pair per row with its label outside the image. The [picture recipe](../../tools/lib/coat-stills.mjs) reads the live images, not the diagnostic redraws. No crop, extra light, camera substitution or enlargement. The working game still uses a stand-in for the Listener.

## What the hand moves

MEASURED: the previous H21 grip was [32.9, 1.05, 35.85] m. The nearest coat edge is [33.04, 1.05, 35.595] m, 0.290904 m away, beyond the 0.14 m allowed to take hold. In the old room a glove closing on that edge missed. A glove closing in the gap could take hold. The new room puts the grip at the actual edge. This changes which direction the existing code picks: previously −z for the left glove and +z for the right. Now both slide toward +z. The 0.30 m hold distance and 0.20 m travel requirement stay the same.

| Test | Head to grip at squeeze / at end, metres | Result on the new room |
| --- | --- | --- |
| Entry, direct | 0.890 / 0.858 | Requests cover at 2679 |
| Nearer stance, direct | 0.764 / 0.781 | Requests cover at 2684 |
| Nearer stance, 80 mm back and 90 mm higher | 0.643 / 0.663 | Both hands take hold 0.120416 m from the grip and request cover at 2684 |

Distances are from the emulated head to the tracked grip point. They are not a shoulder-to-hand measure. No claim about arm reach on a physical Quest follows from them.

MEASURED: the temporary VR panel narrows from 360 to 160 mm while its bar advances from z = 35.595 to 35.795 m. It follows the glove through 50, 100, 150 and 199 mm. The last of these leaves 161 mm of panel and the request unspent. At 205 mm of hand travel the bar stops at 200 mm and the request fires once. On release the bar starts returning. Both hanging pieces stay at [33.1, 1.145, 35.52] and [33.1, 1.145, 35.36] m. Moving the grip is not a coat animation. The [room drawing](../../src/game/things.js) deliberately leaves the window side open for light when viewed from inside.

## Three nights from the title

MEASURED with [the same approach](../../FLOWS.md#grip-a-hanging-coat-on-the-run). Each night has sixteen open hiding places. All three close H1, H3, H11, H13, H17 and H19. The seventh closed spot, the first fault and the Listener's behavior differ. The scheduled wakes are the Listener at 30 s, Statue at 270 s and Lamplighter at 510 s. Only the first wake is reached on these visits.

| Seed | Seventh closed spot | First fault during this visit | What the player gets |
| --- | --- | --- | --- |
| 621 | H9 | J2, 32.75 s | On patrol. Both hands work from both stands. Reverse pulls do not trigger entry. Cover starts at 2761 and is still in effect at 2910 and 3540 on the long run. |
| 1180 | H5 | None by contact | The hunt starts at 2370 (39.5 s). The full pull at 2679 starts entry at 2686. The Listener switches to search at 2715 (45.25 s) and catches the guard on game step 2716, before the guard is hidden. |
| 666 | H21 | J4, 26 s | Empty rail, no grip or temporary cloth. The guard stops here and is caught at 2701. This is not the run that continues to the office. |

The right-hand retry requests cover at 2692. A later squeeze after 30 more steps requests cover at 2709. Neither beats the Listener. With only a short slide or a missed grip the guard is caught outside. The six paired runs preserve the Listener's recorded positions and mode changes. The grip does not change the pursuit.

MEASURED: in 12 visits with an entry request, 255 recorded positions during and after the move agreed with the [body movement](../../src/game/body.js) from the starting stance toward H21. On the first chase the Listener caught the guard 31 steps into a 72-step slide. On the nearer right-hand patrol route the guard finished moving but was still entering at 2760. The next rules update made the guard hidden at 2761. These are sampled positions, not a continuous headset recording. The two software replays also rejected a 100 mm jump and an early hidden flag in separate copies of each trace.

## What reaches the eyes

MEASURED: the [comparison](../../tools/lib/coat-pixels.mjs) separates the grip from the Listener and tests each with the prompt present and absent. It also checks clipping independently. Among the 25 rail visits, 128 eye samples had a grip in the scene. In 6 the grip made no visible difference. At the matched squeeze in picture 1300, removing the bar changes 1281 / 1283 pixels in the two eyes before the change and 1060 / 1073 after it.

MEASURED: 8 eye samples had prompt ink beyond the image. The prompt erased grip pixels in 0 samples and Listener pixels in 0. It intersected Listener colour in 0 samples, including the head in 0. These counts exclude the three preserved controls and include both room versions. Listener classifications by eye: {"outside":160,"no signal":4,"signal":20}.

The old and new rooms give 18 matched stereo poses and 10 unmatched poses across the six paired routes. For matched poses, the lenses, head, body, flashlight state, time, cover and Listener rig agree. The Listener changes pixels in 0 of 36 matched eye comparisons. Across those comparisons, 0 pixels lose the Listener contribution and 0 gain it. At a threshold of more than three levels of mean RGB difference, 0 fall below the threshold and 0 rise above it. Do not attribute unmatched frames to the grip geometry alone.

None of those matched views had a Listener signal to lose. They cannot establish visibility. For a separate check with the creature in view, compare the two successful pulls at first contact: old gap versus new edge. Both the normal images and the redraws with just the Listener omitted matched byte for byte in RGB. Both eyes registered a change when the Listener was omitted. The image was still nearly black.

The open-rail prompt clips in both eyes on the approach at 2640 in both versions. It also clips in the left eye when turning away after a short pull at 2700 and 2715, and on the previous missed approach at 2701 and 2715. Neither eye shows the bar at 2715 on the short pull, or at 2701 and 2715 on the old miss. These are not the empty-rail prompt addressed in R650. The temporary panel still looks rigid and the gloves are difficult to distinguish against the dark coats.

### When the view goes black

MEASURED: the [VR entry transition](../../src/xr/index.js) set the [dark overlay](../../src/xr/veil.js) to full black in eleven recorded packets between 2686 and 2715. The guard was still vulnerable. At contact the overlay was still at 17/18. At first contact, a successful slide at the old grip and one at the new edge had the same recorded camera and scene state, and identical live stereo pixels. A missed grip leaves the guard outside and does not trigger the entry fade. That view is not a matched camera comparison.

| Moment | Game step | Cover | Dark overlay | Peak RGB channel, L / R | Listener pixels, L / R | Above threshold, L / R |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| Grip stops | 2679 | free | 0.0000 | 255 / 255 | 0 / 0 | 0 / 0 |
| First entry sample | 2686 | entering | 1.0000 | 0 / 0 | 0 / 0 | 0 / 0 |
| Turning back | 2701 | entering | 1.0000 | 0 / 0 | 0 / 0 | 0 / 0 |
| Last before contact | 2715 | entering | 1.0000 | 0 / 0 | 0 / 0 | 0 / 0 |
| First contact | 2716 | entering | 0.9444 | 14 / 14 | 42532 / 39119 | 30739 / 29436 |
| Old gap, successful grip | 2716 | entering | 0.9444 | 14 / 14 | 42532 / 39119 | 30739 / 29436 |
| Old grip, missed | 2716 | free | 0.0000 | 253 / 253 | 37753 / 36600 | 37633 / 36486 |
| Lunge +22 | 2716 | entering | 0.0000 | 255 / 255 | 327239 / 319782 | 326012 / 319231 |

The peak is the highest channel value anywhere in an eye, out of 255, before JPEG conversion. The Listener columns count any difference when removing only the creature, then just changes in mean RGB above three levels. The first five rows are the same run. The next two replay the previous room. The last holds the final input into the lunge.

A zero does not prove that the game stopped tracking the Listener. The camera, intervening scenery and transitions can also prevent a signal. A nonzero count alone does not mean the player can recognize the creature. The entry fade remains a visibility problem, not evidence of a clear chase. UNKNOWN: physical headset readability, comfort and frame rate.

## Integration and checks

MEASURED: applied only the [room owner's R395](room-builder-b-162-rooms-b-48-mail.md) delta 99caa18d3c17e3b024447bee1302f3dadd510c1f and its index fold fbfe6374901ab83233411f49d99429162c66cc24 to 57b23510892a6976ba1502619aa74b9d8fdf8d76. Source 1ae24b48bc5669d6188a6e4e10f5734d8212b51b, tested integration 532231b90a811ee03efe9712913ad5e2ee7f4452, tree 0322411cf8026e8be9123613eaae346b1679cc38. The only affected files are the Lobby recipe and the two room data files. Both data comparisons isolate H21. No old lighting, collision, avatar, enemy, other room or prompt changes. No changes to the original night rules.

MEASURED: 133 other package files matched. The game passed the reference gate, 339 hand checks, 18 board checks, five Film frames in forward, reversed and fresh-page reads, smoke and web client checks. The first isolation attempt also copied two pending replay helpers. The guard rejected it. A clean trial used their committed versions. The pending tools are part of the checks, not the game.

The [independent replay](../../tools/lib/coat-check.mjs) tried 64 combinations of room, night, hand, stance, target and direction, 28 more controls and the 25 non-legacy input sequences. The four software browser visits matched their inputs and rules. The six cloud pairs cover the coat, old gap, retry, empty rail, right-hand gap and long patrol. The three R650 controls and the empty-rail comparison preserved 52 stereo poses and 273 frame records. All 16 altered copies failed their checks. No change to any source recording.

## Cloud check

MEASURED: one managed T4. App ap-nBBjpYmbyOO1B5m5j0WRuN, call fc-01MAK8W698VB9CBCYR68B9GY8G. Chromium 140.0.7339.16, ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The [runner](../../tools/cloud/glance_probe.py) checked hardware WebGL and a test readback, then verified the first stereo view at 2640 before continuing. The detached launcher timed out on the final log stream. The collector waited on the original call. No second submission. Stop confirmed.

Volume horror-vr-coat-498, receipt /532231b90a811ee03efe9712913ad5e2ee7f4452/receipt.json. Every returned path is relative to /532231b90a811ee03efe9712913ad5e2ee7f4452/ and listed with its size and hash in the receipt. It covers 461 files: 28 traces plus image data. Verified 2,927 packets, 77,775 game steps, 5,198 callbacks, 141 stereo poses, 907 frame records, 474 copies and 39 camera updates. Matched held redraws with 0 differing live images. The visit numbers are test coverage, not a headset benchmark.

| Record | SHA-256 |
| --- | --- |
| Stage | cb9289f95e5230f36e9e16b9aef34ae6b40046c99d186755959e7f75bd0c5d86 |
| Controller programs | f774db8c9f151b1570743d7e9d05f9a53146285903049f2a2d3b4eb80c0397ee |
| Managed receipt | 319817401f76d1e73b8044963e38ab6b38e05fd958508c5d743c4fc2b71320ff |
| Parsed visit statistics | c1711face2f8d42b4a09ded1c978511441ae39aea2039baaf65493825869c5ba |
| Complete comparison file | d2df52b457e81b007d70234e751b91ad08a4e07f7d8339a2392006fb8774ab65 |
| Four-picture record | dbec33ef8f19bf5ce1c65877f166edd9bdd2bade1f1e3661928ee4621278bad2 |
| Prior package | 6bfe033a6a8ec1c6bb41f56948ecfa8a9a36e934b5b186b94ed6b02fcde1f67a |
| Installed package | 39ee0fbc4b7d99a1f41d13cc63caab962173fe2494a7908a3ec718086a14d652 |

## Next playable step

R652: try making the visible fabric follow the hand at H21 instead of letting the bar leave both hanging coats. Test a drawing-only change in isolation, with both grips, a reset after a short pull, a full slide, the empty rail and the view out from hiding. Keep the window clear. Compare the same Listener approach and catch in both eyes on the cloud GPU. If that costs a view of the creature or changes the timing, keep R651. Do not move the guard, change the chase, relax the grip, brighten the room or alter other hiding places. Keep R396, R647, R648 and R650 intact. R506 remains open. VR 551 stays out. This is rough hand play, not a quality round, a public release, a phase end or an approved shot.
