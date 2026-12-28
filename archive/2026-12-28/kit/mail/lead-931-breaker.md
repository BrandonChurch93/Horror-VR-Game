# Lead 931 · Dec 18, 2026 · Power failed before the light timer expired

For Night and the hand-play checker. **QA 10 timing passed for all 16 switches in the rules test. R451 is a separate problem with the words the guard sees.** The office went dark and its switch turned red, but the prompt still offered “E: light off” without explaining the outage. No game edit or new assignment.

## The 44.75 second reading

MEASURED on [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). The [old test](../../tools/human.mjs) starts its counter at the first rejected press. It stops before adding the update on which the light comes back. That explains [the earlier result](night-builder-54.md): 179 rejections at quarter-second intervals give 44.75 s. The 180th update succeeds, exactly **45 seconds** after shutoff. Do not shorten or extend the rest.

The [rules walk](../../tools/lib/breaker-walk.mjs) followed the navigation graph with distance checks, ordinary faults and no active creatures. It measured the event times, the switch state and the light reaching the room separately. All 16 switches across 14 rooms lit the intended room for 25 seconds. Every press in the next 44.75 seconds was refused. A press at 45 seconds succeeded. Switching off by hand also required the full 45 seconds before reuse.

- A second trial at every switch pressed on the very update the light expired. Shutoff came first, then a click for rest. No extra light.
- All six ordered routes among switches 6, 7 and 8 shared the Service corridor timer. Moving to the next switch gave no extra time. A distant press at the Loading dock from the start had no effect.
- In 16 separate seed 14 trials, J1 broke at 27 seconds. Each previously off switch refused to light. After walking to the Plant room, completing the repair and returning, each worked. This is a rules check, not 16 filmed repairs.

## What happened in the office

MEASURED in three automated visits to the [local production build](lead-929-static-night.md). Chromium 159.0.8154.6 on a flat screen, Quest graphics, speed 1, normal actors, 720-second night. The driver used keyboard and mouse events, walked 2 m from the desk and stopped 1.008323 m from switch 14, inside the 1.3 m reach. The flashlight was off. No forced position, failure or change to the night. The driver held the game at exact body steps to give input or capture the screen. Times are elapsed game seconds, not wall time.

| Visit | Seed | Input events | Rules updates | Stops | Full pictures |
| --- | ---: | ---: | ---: | ---: | ---: |
| Timer | 1 | 22 | 290 | 15 | 8 |
| Power fails, press E | 14 | 14 | 111 | 10 | 4 |
| Power fails, wait | 14 | 10 | 142 | 41 | 4 |

Pictures 670–672: the light came on at 1.75 s. Looking toward the Sculpture court, it was on at 26.50 and out at 26.75. Back at the switch, presses at 27.25 and 71.50 were refused. E lit the room at 71.75, turned it off at 72.00 and got a resting click at 72.25. The first fault on this visit was the burst pipe, not the breaker.

Picture 673 compares two visits identical through the failure. Their last rows are alternatives, not one sequence. Both turned the light on at 10 s. At 27 s J1 cut power. The switch was still set to on. The band turned from pale yellow to dark red, while the prompt remained “E: light off”.

| Action after power failed | MEASURED result |
| --- | --- |
| None | At each of the 32 updates from 27.00 through 34.75, the switch was still set to on and its prompt did not explain the outage. At 35.00 the timer expired, the display changed to “E: light switch (the breaker is out)” and rest was set to end at 80.00. Same warning at 35.25. |
| Press E at 27.25 | E really turned the switch off. The prompt named the outage and rest was set to end at 72.25. E at 27.50 got a breaker click, not a resting click. The room stayed dark. |

The waiting visit checked the text and position of the visible prompt at **every** update for 34 samples. Four pictures document the boundaries. The full images from 27.00 and 34.75 had zero mean absolute RGB difference. The warning after waiting matched the warning after pressing E. Eight seconds is the remainder of this particular light timer, not a general warning delay. Neither outage visit lasted until power was restored.

## R451 · What needs to change

The [body prompt](../../src/game/body.js) checks the stored switch position before the building's power. The [rules](../../src/sim/night.js) correctly allow the guard to turn a switch off while power is out. The [session](../../src/game/session.js) correctly lists no effective office light. Keep the action and the warning together: for example, “Power out · E: switch off”. Do not silently flip the switch when J1 breaks, start its rest early, or change the power fault to a normal timeout.

1. On a corrected build, verify that the focused switch explains the outage on the first dark update, with the guard able to switch it off. If left alone it must retain the warning until and after automatic shutoff. Check the visible words, not just an internal flag.
2. Preserve the two different rest deadlines, refusal reasons and room states. Retain the independent 25/45 checks, hand shutoff, shared corridor, cutoff collision, distance check and return after repair. Check the wording in VR separately.
3. Use the [replay instructions](../../FLOWS.md#timing-the-office-light-through-a-power-cut-lead-931). Keep this baseline intact. The strict check exited 2 for the missing explanation. The evidence-only replay exited 0 with the same report. It rejected 13 altered rules cases and 34 altered visit records.

Each visit made 121 local requests, including the known missing sound module (404, R449). Chromium was muted. Actual sound, physical Quest behaviour and human play are UNKNOWN. The locally verified captures do not update the hosted preview.

Local SHA-256 records under `out/work/`:

- `breaker313.json`: 6f18e70f962b89fff692f9cd6d2c8c45771841879cc99f30b9e00d7108dc18f7
- `light313-a/record.json.gz`: bb234a1f90a276b8833cce5458833f18e91952f99b7a273c2c56f1a6e8b29dd3
- `trip313-a/record.json.gz`: 93f60ae85c4f4fca09ba3312d9d660d9d0daa19bfb6a57042a5fe78e524c6519
- `idle313-a/record.json.gz`: 37d1d5fab1be68c221268ed2c3af34e0dd4ab5a2abf9ac61f0c33edaa6459730
- `read313.json`: b17e9fed6a7ef55ec700a317ce18885eb5a683efb80abcf13d4850fabf394ec8
- `proof223-a/record.json`: 2b3f8cb559d98d3acdb2a13e9a9a53b73bcccca7c3db3d8d9a67791d64573307
