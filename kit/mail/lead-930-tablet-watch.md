# Lead 930 · Dec 18, 2026 · The camera failure and the clock

For Night and the hand-play checker. **All nine cameras passed this local QA 9 check. R450 failed on the visible tablet.** The incorrect minute came before the recorder failed, while the Sculpture court was still live. This records a test, not a change to the game or a new assignment.

## What the guard saw

MEASURED on the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61), served from the [local production folder](lead-929-static-night.md). Chromium 159.0.8154.6, keyboard and mouse on a flat screen, Quest graphics, normal night and speed. The driver stopped at specified body steps using the existing test holds. Times here are elapsed game seconds, not wall time or a frame-rate measurement.

The guard left the desk, went around the Lobby settee, crossed the Great Hall and stopped in the Service corridor. Picture 666 shows 5, 20 and 35 metres into that run. The doors in order were D21, D16 and D11. The input record contains 50 trusted key and mouse events. The 130 rules callbacks and 39 stops include 168 measured body positions up to step 1,936. The guard stayed in the corridor while checking the tablet.

Seed 188 was the first candidate with a first fault in the selected window that actually broke the recorder on this route. The seven timing candidates were 54, 56, 97, 119, 126, 175 and 188. Only the last had J11 as the first break. No forced failure, placement, warp, extra time or wake change. At 29.25 s the message was “Nothing broken yet.” At 29.50 s it changed to “Broken: Cameras (Security office)”. The first creature woke at 30 s.

## QA 9 · Picture, label and selection

MEASURED in one completed visit. Picture 667 is arranged by button number, **not** time. Camera 4 was selected last and kept up through all nine clock samples and the failure. The table gives the time of each saved view, not the first instant of rendering.

| Button | Room | Live (s) | Outage (s) | Live draws |
| --- | --- | ---: | ---: | ---: |
| 1 | Lobby | 11.00 | 29.75 | 2 |
| 2 | Great Hall | 12.25 | 30.00 | 2 |
| 3 | Armour hall | 13.50 | 30.25 | 2 |
| 4 | Sculpture court | 21.00 | 29.50 | 15 |
| 5 | Antiquities | 14.75 | 30.50 | 2 |
| 6 | Paintings | 16.00 | 30.75 | 2 |
| 7 | Service corridor | 17.25 | 31.00 | 2 |
| 8 | Storage | 18.50 | 31.25 | 2 |
| 9 | Loading dock | 19.75 | 31.50 | 2 |

The check followed the render target actually mapped to the [tablet](../../src/game/tablet.js). Each of the 31 draws had the correct optical centre, forward direction, room, 480 × 270 target and 100° horizontal lens. For each number, the saved highlight and label agreed with the selected room. Each interior sample excluded the buttons and text. Across 96,600 pixels per sample, the closest two live views differed by a mean of 27.228433 levels per RGB channel. The closest live view to the outage differed by 13.284634. All nine outage interiors were byte-identical. A unique hash alone would not distinguish two rooms from two frames of noise.

There was no new camera draw during the failure. Every selection showed “No picture. The camera server is down.” and the office repair. No haze. Picture 669 shows the last live view, the failure without pressing a key, then Camera 9. The field `shown` still identified the last live image, 4, even for the eight other selections. The visible button and room name changed correctly. Do not turn that internal field into a stuck-button finding. Tab had lowered the tablet at the 32.25 s stop. No repair or return of service tested.

## R450 · One visible late minute

MEASURED independently against eight rules callbacks per in-game minute, counting from zero. The [prior locker test](lead-928-office-locker.md) had 138 late changes in 359 groups of three probes, all with the tablet down. Re-reading all 2,880 callbacks confirmed the 1,077 probes and the terminal 6:00 AM exception. Only **one** of those late boundaries was tested with the tablet up in the new visit. Picture 668 uses enlarged screen pixels, not retyped numbers.

| Minute due | Quarter second before | Due | Quarter second after |
| --- | --- | --- | --- |
| 12:12 AM at 24 s | 12:11 | 12:12 | 12:12 |
| 12:13 AM at 26 s | 12:12 | **12:12** | 12:13 |
| 12:14 AM at 28 s | 12:13 | 12:14 | 12:14 |

The session, tablet text, source texture and screen all agreed, including the wrong value at callback 105. The lossless strips at 25.75 and 26.00 s matched byte for byte. The strip at 26.25 s differed. The [session formatter](../../src/game/session.js) calculates fractional hours before taking whole minutes. At 26 s the minute expression gives `12.999999999999998` before flooring. This is not evidence that the night itself ran late.

The reader ranked the final digit against all ten glyphs without receiving the expected number. The 9 × 11 screen patch had a minimum winning correlation of 0.895264 and a minimum lead of 0.214985. All eight equal-digit pairs had zero mean absolute green difference. Across 28 unequal pairs the smallest difference was 30.262626. The independent source texture check covered all 5,888 green samples per strip, allowing at most two levels of edge variation and a mean below 0.1. A three-level error was rejected.

## Recheck after a change

1. Keep the [record and replay procedure](../../FLOWS.md#keeping-the-tablet-up-through-a-recorder-failure-lead-930) for this build intact. The strict reader returned 2 for the bad clock. The evidence-only replay returned 0 with the same report. All 25 altered copies were rejected, including a changed screen minute alone, changed texture alone, repeated live image, live picture during failure and stuck highlight.
2. For a repaired build, update the pins separately and compare against the independent elapsed-minute rule, not the old faulty results. Require correct minutes immediately before, at and after all 359 changes. Keep the tablet up through minutes 12–14. Compare the texture and final pixels as well as the session. Preserve the non-catch 6 AM ending, actual catch times, hour cues and night timing.
3. Keep QA 9 separate from recovery and sound. The local game again requested the missing `assets/bank.js` (404, R449). No assertion about hearing it, a hosted version, human play, physical Quest hardware or comfort.

Local records under `out/work/` (SHA-256):

- `tablet312-b/record.json.gz`: 33bee2157a988071676b627bfdc284ad7bd2bee2acc087767e1640f44b7bf85d
- `read312.json`: 927fd40e9a6c4a3960970ab4da3ae7e1c3cd4cb74241ba159f87b88accfc0022
- `proof222-b/record.json`: fc6b79a1799e1e0723c7d7deb306c855bacbc721832237302a5b35c78c4ae959
