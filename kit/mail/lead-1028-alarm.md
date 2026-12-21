# The Lobby fire panel by hand

Dec 21, 2026, 6:29:38 AM MT. Lead 1028, job 410, rough Phase 5. MEASURED on [the game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/a0bdaf5e1c4c3d09959a642442c97397a31e004d) with [records 350](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f9fb04b41cc2a2c90f41c8c47da5c440b0368391). This closes the [R516 comparison](../REQUESTS.md#L1072), not the phase. No runtime change.

The left fingertip could leave either button and come back without losing a quarter second already earned. Both runs needed five seconds of valid contact. The second run took two seconds longer because the finger came off twice for a second each. The button rose each time. Progress did not unwind.

The remaining problem is what the player is told. On the exact view where the amber ring switches to Reset, the line still says “Hold silence, then reset (2.5 s)”. It continues to name both buttons even after the second pause. Part of the ring disappears behind the glove. Test a clearer second instruction, not a different repair.

## Getting the alarm without forcing it

MEASURED. From the title on seed 425, leaving the guard at the Security office desk produces J6, not J10. The desk node is 7500. The walk to the panel on the game's graph is only 4.45 m, below the 25 m minimum for selection. The J6 walk is 27.89 m. A fixed seed alone does not fix the first job.

The two browser visits use the same stick inputs through the office, Lobby and Great Hall, around the mammoth to D11. At the break the game uses node 2819, 26.69 m from the panel on the graph. Rounding the guard to (30, 14.8) before looking up the cell gives 2820 and 26.76 m instead. Use the actual position. Both runs get J10 at 26.25 s, on the display after body step 1,576. The tablet says “Broken: Fire panel (Lobby)” on Camera 1. The guard turns with the stick, runs back through the hall, faces west in the Lobby and tips the head down. No forced fault, jump to the stand, substituted scene, free camera or injected outcome.

The Listener wakes at 31 s in both visits. The clearance test reads the distance before that tick's movement: the recorded sequence goes from 19.6 to 20.6 m across the 20 m limit. It patrols. This is not a chase. The Statue and Lamplighter remain dormant.

Control only: the Night builder's two offline runs turn the head in one step and take a different path through node 2820. They get J10 at 26.25 s, wake at 30 s and finish at 40 and 42 s. Do not mix those runs with the recorded stick times, or use the early estimate from the wrong desk node.

## What the finger did

MEASURED. The two loaded square faces are 70 mm apart with Silence on the guard's left. They travel 3 mm. The first finger of the open glove is tested against the moving faces. A 5 mm push from rest falls short of the 6 mm threshold. A 12 mm push counts on the requested button. Pushing Reset first does nothing. Keeping the finger on Silence for two more rules updates once Reset is due earns nothing either.

| Run | Button | First press step | First paid quarter | Last paid quarter | Final step | Kept at return, total |
| --- | --- | --- | --- | --- | --- | --- |
| Continuous | Silence | 2,507 | 42.00 s | 44.25 s | 2,656 | No pause |
| Continuous | Reset | 2,732 | 45.75 s | 48.00 s | 2,881 | No pause |
| Interrupted | Silence | 2,507 | 42.00 s | 45.25 s | 2,716 | 1.0 s |
| Interrupted | Reset | 2,792 | 46.75 s | 50.00 s | 3,001 | 3.5 s |

The count advances in quarters. Each cap needs ten. The second run withdraws the finger by moving it out to 30 mm in front of the face at rest after the fourth credit on each button. The hand returns 60 body steps later. At that return the accumulated counts are still 1.0 and 3.5 s, the prompt shows 4.0 and 1.5 s left, and only subsequent valid work advances the count. The first key finishes on steps 2,656 and 2,716. That display still records physical contact with Silence but already targets Reset. The next input cannot spend the old press on the new button.

The fault is fixed on steps 2,881 and 3,001. The line disappears. Camera 1 says “Nothing broken right now.” The visits stop at 50.5 and 52.5 s respectively, with two jobs still to come. Neither is a whole night or a win. The earlier seed 32 controller tests without the optional observer still give the Statue catch at 626 s and dawn at 719.75 s.

## Doors and light

MEASURED. The rule list contains D1, D2, D3, D4, D5, D10, D11 and D12 while J10 is active. All eight pairs reach shut, can still swing under a passing body and return to their own rest angles after the fix. The guard does not run through D11. D3 and D4 have push samples. The observer checks both leaves of every door, not just the one on screen. For D11 the angles in degrees at the selected samples are:

| Before | Break | Closing | Shut | Fix | Hand away | Opening | Restored |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 180 | 177.5 | 87.5 | 0 | 2.5 | 40 | 77.5 | 180 |

MEASURED in a fixed crop of each original eye, before any enlargement or JPEG encoding. These are colour selections, not a count of visible triangles or a human readability score.

| View | Amber L / R | Red L / R | Green L / R |
| --- | --- | --- | --- |
| Silence held | 30 / 27 | 766 / 802 | 0 / 0 |
| Finger off Silence | 50 / 50 | 872 / 884 | 0 / 0 |
| Ring on Reset | 60 / 57 | 741 / 769 | 0 / 0 |
| Reset held | 55 / 47 | 786 / 757 | 0 / 0 |
| Finger off Reset | 75 / 79 | 850 / 849 | 0 / 0 |
| After repair | 0 / 0 | 0 / 0 | 949 / 949 |

With the same head pose, signal colour and remaining time, the finger on Silence leaves 20 / 23 fewer amber pixels than when it lifts. For Reset it is 20 / 32 fewer. In the matched region 21 / 22 and 23 / 33 formerly amber pixels respectively are dark under the press. Some other pixels become amber as the button moves. The active side is still detectable in both eyes. Only the green signal remains in the final measured crop. The press and the moving cap are not separable by simple colour subtraction.

## Two recordings and the replay

MEASURED. Independent machines ran the compiled game once each using Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, Quest settings, right flashlight and sound off. No paid call. A 130-file in-memory build was checked against the game tree. Each visit made 121 successful requests for 120 distinct files with one identical sight-table repeat. No failed or blocked requests or page errors. This measures emulation, not a physical Quest's frame rate or controls.

| Run | Input packets | Body steps | Rule ticks | Night views checked | Stereo pairs | Altered cases rejected |
| --- | --- | --- | --- | --- | --- | --- |
| Continuous | 98 | 3,033 | 203 | 96 | 27 | 18 |
| Interrupted | 108 | 3,153 | 211 | 106 | 33 | 22 |

The first 68 display records, 172 rules callbacks and 15 stereo shots match exactly through the fourth credit on Silence. At the next input one player holds and the other pulls back. The lead compared 414 callbacks and 202 in-night displays to the independent controller replay. Clocks and counts must match exactly. Maximum numeric difference in the matched data was below 0.000000001. All 40 deliberately corrupted cases failed on meaning, not on a new file hash. These include pressing too soon, wrong tip, old key earning credit, wrong ring, stale alert, a wrong door and a prompt clipped in the right eye.

A second replay reads the controllers and poses both buttons on every body step instead of once per recorded packet. The rule callbacks, paid times, target changes, prompt and outcome agree. The only differences in sampled cap travel are at steps 2,581, 2,641, 2,866 and 2,926 in the interrupted visit, up to 1.134 mm rounded up. Recorded depth relative to the last displayed face differs by up to 2.7 mm. Do not claim identical mechanical interpolation or a measured headset refresh rate.

The cue log shows one start, 19 fixing callbacks and one completion in each run. The twentieth paid quarter completes the job rather than requesting another fixing cue. There were 87 and 95 active-fault callbacks. This is not a listening test, a test of the sound engine or QA 14 sign-off.

## Pictures from play

- [989](../../deliver/Horror%20VR%20Game%20-%20989%20-%20Great%20Hall%20fire%20doors%20before%20the%20alarm%2C%20closing%20and%20shut%20in%20emulated%20VR%20-%201280x2100.jpg) · Before the alarm / Doors swinging shut / Doors shut. 1,280 × 2,100.
- [990](../../deliver/Horror%20VR%20Game%20-%20990%20-%20Fire%20panel%20alert%2C%20letting%20go%20of%20Silence%20and%20the%20switch%20to%20Reset%20in%20emulated%20VR%20-%201280x2100.jpg) · Lobby fire panel alert / Let go / 4.0 s left / Ring moves to Reset. 1,280 × 2,100.
- [991](../../deliver/Horror%20VR%20Game%20-%20991%20-%20Holding%20Reset%2C%20pulling%20back%20and%20checking%20the%20clear%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg) · Holding Reset / Let go / 1.5 s left / Alarm cleared. 1,280 × 2,100.

The first four rows are from the continuous run and match the same recorded frames of the interrupted run. The other five are from the interrupted run. The four details enlarge the central 320 × 320 pixels of each 640 × 640 eye exactly twice. Other rows are full eye pairs. No lift in brightness or contrast. The comparison text is above the images. The sent JPEGs decode to the same RGB as the saved originals. Preview 06 is the existing silent desktop cut, not either controller run. Flashing light at 13–14.5 s.

## Reproducing the check

Follow [the fire panel flow](../../FLOWS.md#fire-panel-by-hand). Both complete recording directories and the uncompressed tar files were retained on the two recording machines. Both machines decoded every stereo pair and compared the two versions of their observations. On the lead machine the complete logs, program hashes and image inventories were checked. Eleven selected original WebPs were decoded here, not all sixty. The full-folder and split evidence reports distinguish those counts. Compare the sealed sample report only with the same mode and exact recordings.

| Record | SHA-256 |
| --- | --- |
| R516 split comparison | `f4555454bc30ebe530ef8854f36524faf9c974c6bbea8612b4d0e0a9bb35668d` |
| Per-step controls | `2cc3d3be66d75093d415b4315a407aff2fe4d9cfe637939d435c1440bfa01ec6` |
| Compiled game script | `5444d87b3adda08ff59b8aa128943301ac4332db2c122779e1a7e0f4d63f84ba` |
| Continuous · controller | `661aa1ce81323d7cde63b44e228238e02dd80bfc5b48c1ac42d2b2f79dddd53c` |
| Continuous · program | `58ff5c720e24341f6ce6a6629d9a65d33c7c5a53bf209c4e65bf3ce87272d17b` |
| Continuous · observations | `122b5e4f484e1678d730c93f7732d442d9a7e30f5ee07041536b091b2565ebda` |
| Continuous · visit | `fca23ad3212342f6cff631914797afdb9387aa1d2a20e9a6aaae2d79e3509354` |
| Continuous · inventory | `cabb579ac97998360e651efec208e5175a57fe5cb63cd18d9564729837f59604` |
| Continuous · decoder receipt | `39ef247e55707f4ac53f4fa67d1f717a7b4609766ee1245756cc604e0b2aa50f` |
| Continuous · all stereo | `3e7df03271c606e10a2d97435ec944a6050e26ff8fc1e756d35d86014605d634` |
| Continuous · replay | `0dbae9aab26106275091808ceb9da83b2b9a226a762a2c1fb309d9e4c316fe76` |
| Continuous · display and rules | `2850818176b3de2124f023e387d720dab1c71803482682c52734c13b87a64f83` |
| Interrupted · controller | `9ee17e80169d620e145ffdd242e5eb0739d3521a578c95531b0252693e5ad959` |
| Interrupted · program | `66da331ee2474ac4b1e9a54974c9644cddd5e7c4e8dd25ee2fb954031bec1dc2` |
| Interrupted · observations | `40160a77c8bd65d703cc31608af40d07ec5471df0c72983d94499cfdcfbd63f8` |
| Interrupted · visit | `08894cac2b4fecb47fd3468d8874bdc5088103d529f4b22a497cb0ec746c013d` |
| Interrupted · inventory | `ec0a8af707c6cf19610e9ff20ee961cf03fdd1d72e573d9e63fb38ff511e9a1a` |
| Interrupted · decoder receipt | `ef8b35b78c6a7a9278535cbeab68af044fc08e9cab5bb07267136f7fe6b03690` |
| Interrupted · all stereo | `72f65c9729b30f1c4b3567398c8cab4e43b9eda5083e306636bbb44a21321f48` |
| Interrupted · replay | `6b898f7241cfea6d784994fc47e447bea6377e2dd7aa899ec17c57e0dff390da` |
| Interrupted · display and rules | `67c12f87c22026a7ed0d9fa3d9569e0be0a959e7d3b18754b053d3dc5dcfb09c` |
| `proof320/record.json` | `e491e6b599d1f026948521afba9239961d60751a90bcc23f14d907ed42296068` |
| `preview320.json` | `f3690918467bc8d27b0b2ced69796bb49ceae35af65fe2ff7ff4fdfc42b0bc0e` |
| `owner410-receipts.qa` | `04a545ae3de5798cd98f5840411808b1aa8b88330f38dd7b98436fd7b8e53211` |
| `owner410-sim/r516-normal.json` | `bd04c66353d9db7ae8bfdcd539bcb05b84b70aeccdc5ffbeb197645ccef8a35d` |
| `owner410-sim/r516-withdraw.json` | `12062d68db573b4ceca148e381157ec421b9b9531a228cd2a2108935a27a38f4` |
| `owner410-geometry/vr-294-j10-geometry.txt` | `0154ac5adcb0590f066c976b145b6006f517ff768d62f5c19e6713b08e8f5690` |
| `ready409.qa` | `c48f6c180d9eb586648d4749aa2b4160dc040dc9cb8bea0537465177ff6ec3d5` |
| `accepted405.qa` | `00f3e2e8a6bfe9e22156d817cedb830e45de5fb692c48d2ac46da05c3e893d65` |
| `space410.json` | `76f34cc40b07605ecfab8798aded195ecb9a202acc4e50ffa754268127c3921d` |
| `packdocs410.json` | `b1f1f681443f9058824604b4bd181e627148bba863b5a6d642b8c790216f162d` |
| `prints410.json.gz` | `c0489781badfbdd421e61644992714f89b25698e17d1938533fa86d8a8f7d09e` |
| `receipts410.bin.gz` | `a8703a962d05799c8401296ff7f10405c8ec1b66aeac5a5723974c7d65b31adf` |

The hand-play checker ran the uninterrupted visit from 6:10:45 to 6:13:31 AM MT and the sound builder ran the interrupted visit from 6:10:42 to 6:13:55 AM MT, one renderer per machine. Their full postchecks were at 6:15:35–6:15:36 and 6:15:51–6:15:54 AM MT. VR 294 independently checked the geometry. Night checked the other route. No helper edited the product. The lead checked the two logs and all 64 advertised member digests against the evidence lists. No new film render or GPU timing.

## Corrected checks

- `410spaceMap` exit 1. A legacy PNG reader expected a path argument. The read-only check passed with the required argument in 410spaceMapArg. Log `fdae8739af6738b81a5018033e7691eae9805d5d5cce1b2f3a28debb3f6300d9`.
- `410printsPlan` exit 1. There were two proof stages for 982–984. Inventory both, not just the last. 410printsIndex and 410printsStore verified the 19 copies. Log `f4971e3405d5e0f5e82c470b78458a6db8009684a6a2e06d95d1945d21683305`.
- `410rebuilt` exit 1. Three older amphora helpers have since changed. 410byCommit compared each against the recorded revision, not today’s checkout. Log `fa30feb357dd66ea928888ede25b9cabc2b41a5d9ec23d2445937c5245556390`.
- `410beats` exit 1. The desk node is in nav.start.node. 410replayBeats passed using the game’s start, confirmed independently by the stationary guard. Log `6b83bd13634da2e8b527486cbbf71d34ff83baaa988e54da931f19fd59298435`.
- `410compare` exit 1. The instruction first appears on turning west, before the head tips down. 410west checked the actual job focus and both eyes starting there. Log `66973ed09e5d0c5d80147de7d0dcabb9c3623fc5ad1141657e9df80670f193fa`.

## Next check

[R517](../REQUESTS.md#L1074), Night owner with the VR owner checking the boundary. Ask the Night owner for a VR hand prompt that switches to “Hold Reset until the light is green” on the same display as the ring. Test both recordings and the fallback without changing the keyboard, J7, countdown or credit.

The loaded parts split the five seconds equally. The fallback in the VR table is four seconds and one second. Do not assume half-time is always the handoff. Check which button is due at the time the prompt is drawn. If that information is missing, retain the general instruction rather than guessing. Preserve the keyboard and trigger-only paths, the countdown, J1 and J7, the two contact thresholds, lamp and door behaviour, timings and sight lines. Verify the prompt disappears on completion. Test both flashlight hands and an interrupted return. Do not overwrite the existing comparison or relax its assertions.

Keep R506, R510, R512 and R515 open. No fourth route to Storage, no switch to multiplayer, no freeze, public deployment, final render, new score or quality round. UNKNOWN: human legibility, real headset input, sound, the revision served privately and the finish date.
