# What can the guard see from the middle stall?

Dec 20, 2026 · Lead 996 · Rough Phase 5 · [R486](../REQUESTS.md#L985)

MEASURED in the Quest 3 emulator: **a quarter second separated an unseen entry from a witnessed one**. The guard who entered at 381.75 seconds stayed inside for the next alarm. In a separate night the guard repaired the tap from a closer crouch, stood up and backed away. The guard got inside at 382 seconds and was caught there two seconds later. Both nights began at the title.

## What the pictures show

| Picture | What to look for | Time in this visit |
| --- | --- | --- |
| [885 · The retreat](../../deliver/Horror%20VR%20Game%20-%20885%20-%20Standing%20up%20and%20backing%20away%20from%20the%20tap%20in%20emulated%20VR%20-%201280x2100.jpg) | The crouched tap release, the step back to standing and the turn with the beam off | 376 s, 376.25 s, 378.5 s |
| [886 · The catch](../../deliver/Horror%20VR%20Game%20-%20886%20-%20The%20Statue%20catching%20the%20guard%20inside%20the%20middle%20stall%20in%20emulated%20VR%20-%201280x2100.jpg) | The pull 1 mm short, the view inside after discovery and the catch | 380.5 s, 382.5 s, catch +30 |
| [887 · The patrol](../../deliver/Horror%20VR%20Game%20-%20887%20-%20The%20Statue%20patrol%20from%20inside%20the%20middle%20stall%20in%20emulated%20VR%20-%201280x2100.jpg) | The same opening at the three one-second checkpoints of the patrol | 387.25 s, 388.25 s, 389.25 s |
| [888 · The alert](../../deliver/Horror%20VR%20Game%20-%20888%20-%20The%20motion%20sensor%20alert%20on%20three%20camera%20views%20in%20emulated%20VR%20-%201280x2100.jpg) | The same motion sensor warning over the Lobby, Great Hall and Armour hall feeds | 521.25 s, 521.75 s, 522.25 s |

MEASURED: the top and bottom of each game view are intact. Left eye on the left, right on the right. Each eye was 320 × 320 before a 2× enlargement. Time in seconds is the last night rules reading. In 886 the guard is inside at 382 s. The pictured view at 382.5 s is the end of the fade. Catch steps count from the instant the guard stops. Only complete game views appear here. No exposure change or comparison masks.

The accompanying [Preview 06](lead-991-night.md#preview-06) is the existing 26-second desktop cut, not either of these VR visits. **Flashing lights at 13–14.5 seconds.** Its 780 decoded frames and timing matched the earlier cut. No rerender.

MEASURED by inspection: 885 shows the green repair light and the flashlight spot below the sink, then a very thin figure in the doorway. In 886 the glove is bright yellow against a flat grey door. At the catch a rim of light picks out a smooth head above a dark body, with no facial detail. In 887 the shape at the right edge is hard to spot. The stride is clearer against the sink in the middle row, but the top of the opening cuts off the head. In 888 the highlighted camera tile advances from 1 to 3. The small repair text is difficult to read at phone width. The stand-in and the view from cover still need work. UNKNOWN: whether a player can recognise the threat in motion on a headset.

## A door pull is not cover

MEASURED: both recordings used seed 32, the right flashlight and the left glove. The breaker was fixed at 46 s. The guard entered the gap between the boilers, followed the tap alert, left by hand and followed the sticks to the Restrooms. Both guards shut off the tap at 376 s and switched the light off on the next step after letting go. Neither opened the tablet during the escape.

- **Earlier entry** (`watch`). The [standing repair](lead-995-stall.md#how-the-guard-got-inside) needed up to 1.330108 m between the tracked head and grip. The guard went straight into the retreat. This is an input control, not a recommendation to stretch that far.
- **Later entry** (`near`). After the [closer crouched repair](lead-995-stall.md#a-shorter-reach-at-the-sink), the grip had been 0.781935–0.842702 m from the head. The right stick click stood the guard up. The left stick took the guard back 25 cm in 15 body steps to the original standing position. From there the feet, two lanes of movement, smooth half turn, approach and grip followed the earlier route one rules tick later.

In both visits the left grip followed the moving handle. At 199 mm there was no request. A 202 mm movement along the pull direction took the handle to its 200 mm limit and sent one request. The night accepted the request only on its next scheduled reading. Entry took another five ticks. The following cells give the body step and the night clock in seconds.

| Visit | Pull requested | Accepted | Inside | Fade over | Saw entry | End of recording |
| --- | --- | --- | --- | --- | --- | --- |
| `watch` | 22819 · 380.25 s | 22831 · 380.5 s | 22906 · 381.75 s | 22936 · 382.25 s | no | 31385 · 523 s |
| `near` | 22834 · 380.5 s | 22846 · 380.75 s | 22921 · 382 s | 22951 · 382.5 s | yes | 23041 · 384 s |

### What the Statue checked

The [entry rule](../../src/sim/night.js) tests the awake Statue against the stall when entry **finishes**, before its movement that tick. The [replay](../../tools/lib/second-xr-replay.mjs) reads the navigation nodes immediately before that tick and independently checks distance and sight. Both entries were unlit. These are node positions, not the moving root in a picture or an after-movement distance.

| Visit | Time (s) | Statue node | Stall node | Separation (m) | Dark range (m) | In range | Line clear | Found |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `watch` | 381.75 | 7428 | 7638 | 8.321658 | 8 | no | yes | no |
| `near` | 382 | 7427 | 7638 | 7.823042 | 8 | yes | yes | yes |

MEASURED: the line from the Statue to the stall was clear on both visits. It was the **eight-metre dark range** that separated them. The standing entry finished while the Statue was still outside that range. One rules tick later the same stall was in range. The two separations refer to the guard's entry test, not the distance walked by the Statue between pictures.

MEASURED: the later entry generated “saw you get in”, “hide” and “hunt” in that order. The guard stayed still with the flashlight and tablet off. No exit was requested. The first and last post-movement readings placed the Statue 6.951555 m and 0.5939 m from the player. On step 23041 the game stopped advancing the body. The final one-second wait contained 30 body steps, then 30 steps of the catch. It ended on a dark view of the stand-in, not the title or a new night. The stored result reads:

> Night 1: The Statue caught you at 3:12 AM, with 2 of 3 faults fixed.

That was a loss **inside** the stall. The [earlier loss at 382.25 s](lead-994-tap.md#why-the-stall-did-not-count) was a different recording: the guard had not gripped the door. This comparison does not prove that a crouch by itself caused the loss or that this timing works on a different night.

## The patrol through the opening

MEASURED: the new `watch` visit matched all 615 earlier controller batches at their endpoints, including the rules through 394.25 s. Four neutral one-second holds were divided into five-step pieces for 44 extra observations. The guard stayed in H23 with the beam and tablet off. The Statue was on patrol, not hunting. The checks kept the real stall surround and exit prompt.

There are 49 stereo samples across four seconds, including both endpoints. At every sample the recorder saved a full draw, omitted only the Statue for a second draw at the same step, then restored it. The restored RGB had to equal the original in both eyes. The comparison does not count pixels behind the door as visible just because a ray would intersect the head. The table counts **sampled instants**, not consecutive rendered frames or seconds.

| What changed in the native draws | Samples of 49 | Body steps, inclusive |
| --- | --- | --- |
| Any changed pixel, either eye | 41 | 23216–23416 |
| Any changed pixel, both eyes | 40 | 23221–23416 |
| Over three levels, both eyes | 40 | 23221–23416 |
| Head projects into both eyes | 34 | 23236–23401 |
| Change within each projected head | 0 | none |
| Over three levels within both head projections | 0 | none |
| Both eyes meet the cell test | 19 | 23326–23416 |

MEASURED: the Statue affected both images at 40 of 49 samples. In 34 samples its head projected into both views, but **no pixel changed inside the head projection in either eye**. A projected shape alone would have given a false impression that the face was in view. The first sample to meet the cell test in both eyes was step 23326, after the closest sample at step 23321. The strongest simultaneous cell count was at 23381. This is not a visibility pass.

Selected steps include the [three previously unsaved crossings](lead-995-stall.md) at 387.25, 388.25 and 389.25 s. Values with a slash are left / right. Floor distance runs from the rig to the drawn root, using the screen report rounded to centimetres. “64 grid” counts projected head hits in a 64 × 64 grid. “Head rays” uses every native pixel centre. “Changed” counts any RGB difference anywhere in the eye. The two columns after it restrict the count to the projected head and then require more than three levels of difference in average RGB. They do not identify a face: a hand can cross the projection too.

| Step | Rules (s) | Floor (m) | 64 grid | Head rays | Changed | Within rays | Over 3 there | Cells | Mean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 23176 | 386.25 | 3.337664 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 23221 | 387 | 2.56205 | 0 / 0 | 0 / 0 | 216 / 410 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 23236 | 387.25 | 2.330257 | 8 / 17 | 195 / 433 | 1859 / 2894 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 23296 | 388.25 | 1.641371 | 42 / 43 | 1083 / 1079 | 7978 / 7890 | 0 / 0 | 0 / 0 | 1 / 3 | 16.4 / 26.9 |
| 23321 | 388.5 | 1.550516 | 46 / 45 | 1152 / 1153 | 5218 / 5088 | 0 / 0 | 0 / 0 | 37 / 49 | 15.4 / 16 |
| 23326 | 388.75 | 1.551161 | 48 / 49 | 1180 / 1184 | 6702 / 6556 | 0 / 0 | 0 / 0 | 97 / 115 | 20.3 / 21.4 |
| 23356 | 389.25 | 1.684666 | 47 / 46 | 1192 / 1213 | 6334 / 6577 | 0 / 0 | 0 / 0 | 152 / 148 | 29 / 27.7 |
| 23381 | 389.5 | 1.936001 | 48 / 50 | 1246 / 1260 | 10714 / 10038 | 0 / 0 | 0 / 0 | 294 / 303 | 40.2 / 40.9 |
| 23416 | 390.25 | 2.465644 | 0 / 0 | 0 / 0 | 1892 / 1110 | 0 / 0 | 0 / 0 | 29 / 25 | 21.6 / 21 |

The last two columns follow the [existing hiding-place diagnostic](../../tools/xrhides.mjs). Average Rec. 709 brightness in 4 × 4 cells before taking the absolute difference. Count differences over 12 on the 0–255 scale. Report the mean of those differences to one decimal. An eye meets the check at 12 or more cells averaging at least 16. The two eyes must meet it together. This is a moving encounter at 320 pixels per eye, **not** the staged 800-pixel check or a pass on what a person will recognise.

## The third alert

MEASURED: the guard kept waiting without leaving cover. At step 31246, 520.75 s, the rules broke J6 and issued its sound event. The first new-fault observation was 31246 · 520.75 s. The tablet was still down. A fresh X press raised it, then two Y presses, each released, advanced one camera at a time. There was no direct camera selection.

| Step | Rules (s) | Tablet clock and camera | Fault line | Farthest projected corner, left / right |
| --- | --- | --- | --- | --- |
| 31277 | 521.25 | 4:20 AM    Camera 1 of 9: Lobby | Broken: Motion sensor (Armour hall) | 0.5624 / 0.7563 |
| 31308 | 521.75 | 4:20 AM    Camera 2 of 9: Great Hall | Broken: Motion sensor (Armour hall) | 0.5624 / 0.7563 |
| 31339 | 522.25 | 4:21 AM    Camera 3 of 9: Armour hall | Broken: Motion sensor (Armour hall) | 0.5624 / 0.7563 |

MEASURED: the first full view and the last full view differed within the rectangle of each camera feed. The changed-pixel counts were 4480 / 4644 (Lobby), 5060 / 5264 (Great Hall) and 6836 / 7105 (Armour hall). At native size the combined bounds were x 75–188 on the left, 44–162 on the right, and y 115–181 in both, inclusive, from each eye's top left. The [tablet](../../src/game/tablet.js) can refresh independently of a body step. The recording did not log its exact refresh instant. These three observations document the feeds and the fault line only, not a creature sighting.

MEASURED: both eyes had the tablet in front of them. Each corner measure is the largest absolute projected coordinate, with 1 at the edge. This checks placement, not readability. The repair line stayed on the tablet as the feed changed. X lowered it at the observation 31370 · 522.75 s. After the hands and gaze returned to rest at step 31385, 523 s, the guard had been in H23 for 141.25 s. J6 still needed all 4 seconds of work. Seeing its room is not repairing it.

## Reproduction record

[Commands and checks](../../FLOWS.md#what-can-the-guard-see-from-the-middle-stall). MEASURED: built game unchanged. Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, emulated Meta Quest 3. Game body at 60 steps per second, rules every 15 steps. Time here is simulated game time, not a headset speed measurement. The two visits served 121 / 121 local responses, 120 / 120 distinct paths, with no browser error, failed request or blocked request.

| Visit | Earlier batches matched | Batches in all | Body steps | Rules ticks | Stick travel (m) | Stereo samples | Valid comparisons |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `near` | 575 | 609 | 23041 | 1537 | 165.05 | 9 | 9 |
| `watch` | 615 | 799 | 31385 | 2093 | 164.55 | 54 | 51 |

MEASURED: 63 stereo observations from 189 draws. Of these, 60 passed the exact repeat check for omission comparisons and 3 were tablet observations only. The replay checks the pads and sensors against body positions, room order, rules, events and sounds. The checker rejected 84 negative cases, then accepted the intact data again. The [sheets](../../tools/lib/watch-xr-stills.mjs) were reproduced and compared by decoded pixels after sharing.

MEASURED: the first offline check stopped at “restored frame third-alert”. Its diagnostic script caught the assertion and exited zero, so the log, not that exit code, exposed the failure. The three live tablet repeats each differed from their first draw, but the second and third draws matched one another. Kept the first full view of each as an observation and excluded all three from Statue measurements. Every patrol comparison still requires an exact restore. The corrected diagnostic exits nonzero on any error; it passed both visits without another browser run. UNKNOWN: the exact cause of the feed changes.

The game is unchanged from the [breaker instruction build](lead-993-lever.md). All identifiers here are Git IDs or SHA-256 digests. Keep the complete recordings and controls separate. Recreate from inputs rather than restoring the simulation at the door.

| Item | Identifier |
| --- | --- |
| Records 318 | `3e3c66dc7aecf0d55440ddd268e8bb8ddac037de` |
| Records 317 | `fbc3a287d4423286fb434e0cd9110bfb3509a847` |
| Records 316 | `fc348bdf2d72436e817d762e74e4fb6350e0ff75` |
| Build merge | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Game tree | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| Game file manifest (130 files) | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Served game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Installed game checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |
| R484 record | `dfe8baf003b2aeb18ee2f07d774d53bc38fe5888fb66396e7cf13b0100a75020` |
| R485 audit | `a205bbf1dccf12684dcc5b5cfc1349501eacfc03081f6655cf4ee5560f826544` |
| Standing entry control | `1e67cf03d789feff1aa2e041de4c2d99c44ce3f129500e96cdfc2f1f465d7c6b` |
| Crouched tap control | `234e899f3854446a69f3364995257d49a20f7ac74975eb3c7376781486ff4b21` |
| Earlier catch control | `01ea14cb6ff25a5dc88ea3b1ddc23624edd47b8715fe2d125cfab488f8990d86` |
| Recorder | `d13aef1b1e5484f6ee31f25f5d046720d517de9490e2d339d3581bf466e0fb67` |
| near visit | `3d7d1affb66bfed273fa784109364ab0ab419cce8e15b4245765b03c31ca69b8` |
| near observations | `15dadfcf0af367e9d43305822a2dffffce4beef8e3abb19ca6096189a5f8d294` |
| near opening | `ac609303783072b56efe46581ded252c966407df83f651c6e42c9bdd553502cd` |
| near opening rules | `2af9e72bc803473a3eee79df71408e83ac4d0e5a5a721b2140f2be283a7aa9bb` |
| near controllers | `d15835e4f78318dd4544332adf04a47dc2d8aa893bb768ede8e694a196ba5d40` |
| near replay inputs | `fb71093de4b9f2a0fed72bd8a3701eba60994e40726fef0b0daadbec4615522a` |
| near body poses | `d23b40cac4e8dcbf4704d6b2516954b93f0783425fa8c05df7036cc70588f19f` |
| near eyes | `80af59ef191b9826a9a52a23620ad9062c69f6e350108024798d30ede37abe17` |
| watch visit | `2338d3fdc5ad947d0f2a58a1f5804d4f920ed0c0130de25144eeaeceb392aeff` |
| watch observations | `76d65d55dfa3e6e08f1b87fecd3a02b3556671d9b243d36a49bb5c9ecbb594b1` |
| watch opening | `06a2396511bf73d8b2255c2f269e8a34c0483aeff58d4e0dbad44d3c1c72a99c` |
| watch opening rules | `d07415aaa334ae82678fe3634e3d569249103da5ab264c20b094509532c3b547` |
| watch controllers | `4dba842db99214785d22054b5008190caca7ed6d5b17142bd3ff8b1e8013b3a9` |
| watch replay inputs | `2b6156db33c3cb8d9e72216cc55824c0b2e2e973f70203ed612e1aa2d0b92c59` |
| watch body poses | `3cee17ff8efe77e24f2a2d213e007db4b370f0736b7fb9ce41c3cf84fa2e2909` |
| watch eyes | `d86ffaabd89cace73446bf3dfb7be340db85990321c788187103581c0d1f283c` |
| Visit report | `0ef6401cccd3e621aa912415f69d217b9ed2dacdd16d4c920fb592a4260e7bfa` |
| Negative cases | `1ea4bf190b49189e179312b4744bb61f877e0965f96c5f0bf38d31389f7825fe` |
| Negative test log | `100179ba9b7f45fddfcc88359b04ad02849c94effe9e9991e8668575579d23a6` |
| Picture record | `5d4bfc76b1bca2d18c4bc1fd4216c9454ea2d633bd41380d47a5e0443a7b3d5a` |
| Post-share check | `9cec2cb7308c866cc1ddfa257cf59735ea5a01c4c8caa3c764eb784072e2eceb` |
| Final local checks | `cd93e8aacaff2081eab9430cace5ded914be5e981c59df6076202e1c1d40c1ae` |

## Next check

[R487](../REQUESTS.md#L987): leave the middle stall by hand after the third alert. Use the standing visit’s inputs from the title, not its final state. Check the push, the exit and the first free steps. Walk or run to the Armour hall by stick. Use the left glove on the actual reset keys. Keep the real strobe, any pursuit, a missed key or a loss. If the reset clears, try to reach cover before following the night toward dawn.

UNKNOWN: real reach, the ability to identify the Statue at play speed, comfort, Quest timing and a full VR win on this route. This run changed no game code, lighting, hosting or quality score.
