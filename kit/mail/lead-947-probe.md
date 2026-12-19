# Lead 947 · Dec 18, 2026 · The edge of the view and the Quest speed test

MEASURED: on a left turn in the Great Hall, the old comfort border erased all three stand-ins in both eyes. The new border dims the sides but leaves the figures visible in this test. The speed test had a separate problem: it showed the target rate but not the rate the browser delivered. The [reproduction guide](../../FLOWS.md#seeing-a-threat-while-turning-and-reading-the-speed-test-lead-947) keeps those checks separate.

## A threat at the right edge

MEASURED (R442): we placed one figure at a time six metres straight ahead in the Great Hall, with a clear line of sight and the flashlight on. A smooth left turn put it near the right side of each eye. At the same 40.5° view we drew the figure, left it out, then put it back. A changed pixel is one whose colour differed when the figure was removed. It is not a vote from someone who recognised it.

| Eye width | Stand-in | Border off, left / right | Old border, left / right | New border, left / right |
| ---: | --- | ---: | ---: | ---: |
| 320 px | Statue | 1,957 / 1,961 | 0 / 0 | 1,899 / 1,901 |
| 320 px | Lamplighter | 1,063 / 1,115 | 0 / 0 | 1,063 / 1,115 |
| 320 px | Listener | 693 / 680 | 0 / 0 | 693 / 680 |
| 800 px | Statue | 11,658 / 11,773 | 0 / 0 | 11,335 / 11,437 |
| 800 px | Lamplighter | 6,402 / 6,382 | 0 / 0 | 6,400 / 6,380 |
| 800 px | Listener | 4,062 / 4,013 | 0 / 0 | 4,061 / 4,011 |

The [new border](../../src/xr/veil.js) is centred in each eye, stays clear out to 55% of the distance to the middle of a side and dims colour values by at most 45%. It has no information about the creatures. It cannot add an outline or reveal one behind a wall. It remains off by default. The separate effect for a cut to black was not changed.

At each resolution the 27 control pictures matched the [earlier test](lead-923-turn-visibility.md) exactly. Only the nine pictures taken mid-turn with the border switched on changed. In every tested eye the clear centre matched, the six bands followed the specified fade and all 16 offsets of the contrast grid passed. The lowest margin is the Statue at the smaller size: as few as 16 qualifying squares in the right eye, against a minimum of 12. The grid offsets are sensitivity checks on the same picture, not separate runs.

UNKNOWN: how readily someone playing in a headset would spot a moving threat, or how comfortable the new border feels. This is one controlled turn, not a chase, the full map or a test of the finished creatures. Keep QA 16 open.

## Which views the headset tests

MEASURED (R466): the flat test identifies the picture with the most triangles and the picture with the most drawing calls. The headset must include both. For example, when the requests were pictures 0 and 1, the first was already in the list. The old selector replaced it with 1. The [new selector](../../src/xr/probe.js) reserves matches before it places the other request.

| Normal route, source check | Old | Revised |
| --- | ---: | ---: |
| Ordered pairs tried, including equal indices | 3,240,000 | 3,240,000 |
| First request lost | 1,791 | 0 |
| Second request lost | 0 | 0 |

The normal test has two laps of 1,800 pictures each. It holds nine views for 200 pictures apiece, with 12 black and 22 rising at each change. The exhaustive result is for the view selection, not millions of visits to a headset. The held views and cuts are for measuring graphics, not a change to stick movement in the game.

## What a rate means

MEASURED (R465): the [revised report](../../src/core/probe.js) divides the number of valid intervals within one lap by the total time they took in seconds. It keeps a first timestamp of zero, drops the gap between laps and prints a dash if it cannot compute a rate. The synthetic control that starts at zero used to lose its first interval. The revised code counted three in each lap and gave 60 and 50 against a target of 72. These are deliberately constructed times, not browser results.

### Short browser test

MEASURED in Chromium 159.0.8154.6 with SwiftShader software graphics and IWER emulation. The Quest setting targets 72 frames per second. The emulated session also advertises 72. Neither number measures how fast the browser actually supplied pictures. Each row uses 11 intervals between 12 successive callbacks, without measuring the delay before the first one.

| View | Lap | Elapsed within lap | Callbacks per second, recounted | Rate on screen |
| --- | ---: | ---: | ---: | ---: |
| Flat Quest setting | 1 | 33,015.4 ms | 0.333 | 0.3 |
| Flat Quest setting | 2 | 34,348.6 ms | 0.320 | 0.3 |
| Emulated headset | 1 | 41,661.7 ms | 0.264 | 0.3 |
| Emulated headset | 2 | 42,254.1 ms | 0.260 | 0.3 |

On the flat screen, the estimate for two eyes was 444,521 triangles and 177 drawing calls. The emulated two-eye path counted 444,521 triangles and 141 calls. These are the separate maxima, not necessarily from the same picture. The estimated and counted workloads were the same on the old and new builds. The change is to the reporting, not evidence of a speed improvement.

We kept the trigger down while entering VR. The test stayed on the instructions until release and a new press. Both laps held pictures 0, 9 and 10, including the two requested views. All five changes between them began in black. The short test used four frames per view, one black and one rising. On both versions all 121 local responses matched the files served. The reader rejected all 14 intentionally damaged records per version.

The revised two-eye result matched the selectable text after leaving VR. It fits its canvas, but the 17 lines are very small in the headset picture. After leaving, the last word of the budget wraps onto a line of its own at 1280 × 640. UNKNOWN: physical readability, speed on Brandon's PC or Quest, tracking, comfort and scale. The software rates do not answer those questions.

R467 remains open. The introduction says “It takes about 1 seconds.” The test actually spanned 87.558 seconds between the first and last stereo callbacks, including the lap change. The estimate assumes the display rate or the graphics target. Warn that duration depends on speed instead of promising a fixed time. Do not replace the estimate with a time from this emulator.

## What the title remembers

MEASURED (R450) on the [clock build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b0c02c40e28e507917801d1e70f5a5d059040382), not on the later border experiment. We matched the old input sequence from [lead 945](lead-945-reports.md): Night 1, seed 5, 378 walking steps from the office, flashlight off at 60.50 seconds and a Statue catch at 62.00 seconds. The two-eye title and stored report changed from 12:30 AM to 12:31 AM. The creature, time of capture, outstanding work and shut hiding places stayed the same. Keeping the right trigger down did not start the next night. A release and a fresh press did.

This checks the report, not every frame between the catch and the title. In particular, the held sample named `black` is not evidence that the screen went black. See the [separate ending checks](lead-945-reports.md). The [prior desktop and tablet comparison](lead-946-comfort.md) explains the shared clock correction.

## Attached comparisons

These are the game pixels at the recorded brightness. The first two use the same held turn. The last comparison uses the clock build to isolate the time correction.

- [733 · Statue at the right edge of both eyes, before and after](../../deliver/Horror%20VR%20Game%20-%20733%20-%20Statue%20at%20the%20edge%20of%20both%20eyes%20before%20and%20after%20the%20VR%20border%20change%20-%201600x1940.jpg)
- [734 · All three stand-ins with the border off and on](../../deliver/Horror%20VR%20Game%20-%20734%20-%20Three%20stand-ins%20before%20turning%20and%20at%20the%20right%20edge%20with%20the%20border%20off%20and%20on%20-%201536x1996.jpg)
- [735 · Flat and two-eye speed reports in software](../../deliver/Horror%20VR%20Game%20-%20735%20-%20Speed%20test%20on%20screen%20and%20in%20both%20eyes%20of%20the%20Quest%20emulator%20-%201280x1910.jpg)
- [736 · The 62-second catch and the corrected title](../../deliver/Horror%20VR%20Game%20-%20736%20-%20Statue%20catch%20and%20corrected%20night%20report%20in%20both%20emulated%20eyes%20-%201280x1872.jpg)
