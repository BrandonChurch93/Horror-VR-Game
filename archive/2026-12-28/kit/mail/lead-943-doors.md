# Lead 943 · Dec 18, 2026 · Running through the fire doors

MEASURED on [the rough game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61): both hands can open the eight pairs from either side, including the hand carrying the flashlight. A hand and a walker get the same swing. On a straight sprint at 4 m/s with both hands held back, both panels reached 90° one simulation step before the centre of the view crossed. This meets the limited [R305 brief, ruling 3](lead-249-vr-builder.md). It is proximity, not physical contact. No game code changed.

## What the player sees

- Great Hall, [718](../../deliver/Horror%20VR%20Game%20-%20718%20-%20Great%20Hall%20fire%20doors%20opening%20ahead%20of%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2000.jpg). The left grip moved from 1,001 to 999 mm from the plane of the closed doors. That 2 mm move started the swing with the guard stationary. At the first 6° the drawn index fingertip was still 889 mm short of the plane and 898 mm from the closest moving surface. The glove is nearly a silhouette, and the wrist ends in midair.
- Workshop, [719](../../deliver/Horror%20VR%20Game%20-%20719%20-%20Workshop%20fire%20doors%20opening%20ahead%20of%20the%20right%20flashlight%20in%20emulated%20VR%20-%201280x2066.jpg). With the right hand leading, the start of the flashlight beam crossed the same limit. “Left trigger: light on” sits across the handles in both eyes. It means the wall switch on the left. The matching game replay selects switch index 2 at all six sampled poses. No trigger press or grab opened these doors.
- The run into the Service corridor, [720](../../deliver/Horror%20VR%20Game%20-%20720%20-%20Sprinting%20into%20the%20Service%20corridor%20from%20the%20Great%20Hall%20and%20Workshop%20-%201280x2036.jpg). The Great Hall and Workshop approaches are separate visits. Before the alarm, the two pairs rest at different angles. Once the alarm shuts them, a straight run swings them aside. The dark middle bars and shadows are visible during the run, with rings in the flashlight beam beyond. The centre is clear on the crossing step in both views.
- Reversed layout, [721](../../deliver/Horror%20VR%20Game%20-%20721%20-%20Left%20flashlight%20at%20the%20Loading%20dock%20and%20right%20glove%20in%20Antiquities%20-%201280x2036.jpg). From the corridor the left flashlight opens the Loading dock. From Antiquities the right glove opens the way into the corridor. The bright lamp above the latter doorway and the cut-off cuff are part of the game image. These are separate visits, not two eyes from one visit.

The first two pictures put the two emulated eyes side by side. The next two use the left eye of each visit. Captions are outside the crops. The darkness is unchanged. The wall-switch words can be mistaken for a door instruction; that is a presentation concern, not evidence that a player actually misread them.

## What makes the panels move

MEASURED: all 112 routes start in the Security office on seed 425. Stick input alone took the guard to each mark. J10 broke naturally at 26.25 game seconds, before any wake. No teleport, forced fault, placed creature, edit to the door state or camera adjustment. The 16 panels belong to D1–D5 and D10–D12. The 15 other openings have no such panels.

For each of the 16 approaches there were four straight reaches (both controllers with each flashlight assignment), two side reaches (both controllers with the light on the right) and one run without the preliminary reach. That gives 64 forward, 32 lateral and 16 hands-back controls. At 970 mm depth, moving from 801 to 799 mm to the side of centre also started a swing. Outside the limits, it did not. The grip or the beam origin drives the response, not the fingertip or the foot of the flashlight model.

Every hand-led opening and return matched the corresponding body-led angles for every step: 15 steps out and 36 back at 60 simulation steps/s. For each approach the body path, rules record and door events matched its no-reach control. These are comparisons of the original player and door modules, not 112 headset sessions. The replay matched all 112 route hashes, 201,488 body steps and 100,800 checks of glass and metal transforms.

Four independent compiled-page visits matched those inputs and their rule times. Each recorded 121 local replies with no rejected or failed request. Both eyes were decoded from the same draw. The distances here are millimetres at the first 6° of opening, using the closest triangle of either panel.

| Approach | Tracked point checked against glass and metal | To shut plane | To moving surface | If kept closed | Input groups | Stereo pairs |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| D11, Great Hall | Left index tip | 889 | 898 | 832 | 76 | 10 |
| D3, Workshop | Right beam origin | 999 | 1,007 | 940 | 87 | 9 |
| D1, into Loading dock | Left beam origin | 999 | 1,007 | 940 | 96 | 4 |
| D12, Antiquities | Right index tip | 889 | 914 | 849 | 202 | 4 |

## Crossing and noise

MEASURED: after the first return, each route ran straight for 2.8 m in 42 steps. At every step the centre of the view, the free grip and the beam origin were each compared with both moving panels' horizontal bounds. Across 4,704 running steps, minimum sampled clearances rounded down were 556 mm, 336 mm and 336 mm respectively. Each point would have entered the bounds had the panels stayed shut. This is a point test at fixed steps, not a continuous collision test of either hand, the guard or the headset.

The map boundary is 265 mm from the hinge plane. On the two approaches the room boundary, the panel crossing and the first rules update in the next room do not coincide. The body crosses at full opening. The drawn view, sampled at interpolation zero, follows a step later.

| Starting side | Room changes on floor | Full opening and body crossing | View crosses | Bang requested | Game time |
| --- | ---: | ---: | ---: | ---: | ---: |
| North, including Workshop | 1719 | 1723 | 1724 | 1726 | 28.75 s |
| South, including Great Hall | 1726 | 1722 | 1723 | 1741 | 29.00 s |

Each route produced one door bang on the rules update after the guard changed rooms. Reaching alone produced none. The rule sight line between the tested floor points remained open in both directions. The 1,008 filter samples showed that J10, not the visible swing, set the existing attenuation: gain halved and cutoff at one third of the open value, even when the panels had swung clear. The door animation added no new obstacle or filter.

UNKNOWN: audibility, headset performance and comfort, and what a human notices through the glass or under pursuit. Sound was off. The cue table was checked, not the speakers. No creature was awake. No claim about an actual Quest, QA 18–21, the visibility of an enemy or the readiness of the film follows from these results.

## How to repeat the check

See [the seven checks and commands](../../FLOWS.md#opening-the-fire-doors-by-hand-lead-943). The route checker rejected 14 altered controls and each compiled visit rejected 17 altered readings. Both reconstruction passes produced identical pictures. Keep the current stick movement, reach distances, uninhibited passage and sound rules. No new latch, working handle, collision barrier or extra door. Next, separate tracked throws from the [mouse release jump](lead-935-noise.md) and test what breaks.
