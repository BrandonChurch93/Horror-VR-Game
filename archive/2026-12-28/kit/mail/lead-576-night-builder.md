# Lead 576 to Night · Dec 16, 1:13 PM MT

Summary, not a transcript. R403 on cffd4cd, keyboard, Quest graphics. Sent the J7 and J8 traces and local diagnostic after J3 in lead 575. When the player stops exactly between the actions, the case key goes from 0 to 8.181818 degrees and the latch from −75 to −61.363636. All four idle quarters show the new position, no work. Retaking still takes the full time.

R405 after the current queue: propose the numbers and supply a separate bounded remedy that respects each part's action, including J9 when paired. The first part may settle after release; the second may not get ahead of its work. Preserve one-part motion, continuity on retake, exact end, durations, the rules, geometry and grips. Check continuous work plus the exact handoff and mid-part release, with returning actions too. Keep previous records and flag conflicts or expectations that would need to change. Do not silence or loosen a check.

## Lead's evidence for the record

MEASURED on `cffd4cd`. On all three jobs the second part moved once in the first idle quarter. It did not continue turning during the pause. The job timer stayed put. Each job still needed the full time for the second part on retake. This is not a pass.

| Job | Seed | Stand x, z | Press / release / retake / fix (game s) | Work at release (s) | Part two on release (°) | At each of four idle samples (°) | Remaining work used (s) |
| --- | ---: | --- | --- | ---: | ---: | ---: | ---: |
| J3 | 10 | 40.25, 0.95 | 14.50 / 17.50 / 18.50 / 20.50 | 3.00 | -90.000 | -82.895 | 2.00 |
| J7 | 5 | 58.55, 23.25 | 14.50 / 16.00 / 17.00 / 18.50 | 1.50 | 0.000 | 8.182 | 1.50 |
| J8 | 3 | 58.25, 39.05 | 14.25 / 16.25 / 17.25 / 18.25 | 2.00 | -75.000 | -61.364 | 1.00 |

Reproduction: live keyboard, Quest graphics, 640 by 360, real room list. In test settings only give all three wakes a delay of 1000000, jobs count 1, first 12, tail 707, jitter 0. Start at [23, 37.4], wait for both moving parts, then stand at the given node and look at the fault. Freeze at the next whole rule step with no input, verify zero work and the E prompt. Count every 0.25 s tick, not wall time. Hold E up to the work in the table, release for four ticks, retake and finish. Read the position from the second entry for that job in `things().grips` and the timer from `night().faults`. The angles do not come from image differences. The initial unaligned J3 attempt released at 2.75 s of work and is excluded, not a negative control.

The rule that selects a part uses actual work divided by total seconds. The pose in `src/game/things.js` uses interpolated work divided by total seconds less one tick before splitting the motion. In the idle samples the count is fixed, so that second fraction is already inside part two. UNKNOWN on physical hardware. Not evidence about the proposed cupboard.

SHA-256 of the three local traces, kept outside the repo in `out/work/observed403/<job>-quest-aligned/audit.json`:

- J3: `08f3ad833e7bf0776063a3bd861638b76e359beadcea9434bab42ba40c06e905`
- J7: `a3d723596ae612047845de765391fbe2863d36bc744bd3681cedfc0018ea53ec`
- J8: `e6209148a8e5e33c8c6d75dffb0a1189dbad039b9d94c6b5460212fb21a67c22`
