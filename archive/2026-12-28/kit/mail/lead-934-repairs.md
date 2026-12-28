# Lead 934 · Dec 18, 2026 · The twelve repairs

MEASURED: [QA 7](../09-QA-GAUNTLET.md) failed locally on [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). The keyboard cleared all twelve jobs. Simulated left-hand input also finished all twelve, but the PA still uses substitutes. The gallery mist was missing, and two pieces of wood hid active warning lights at the repair prompts. This is a record of the failures, not a fix.

## What a guard sees

- R452, picture [682](../../deliver/Horror%20VR%20Game%20-%20682%20-%20Gallery%20floor%20before%20and%20during%20the%20climate%20alarm%2C%20Workshop%20controls%20and%20camera%20feed%20-%201280x1328.jpg). On seed 83 the guard ran from the desk to the gallery window, turned toward the floor and held still with the tablet down. At 33.25 seconds the room was clear. At 33.50 the alarm started, and at 37.50 it was still active. The camera matrices were identical. All three PNGs had the same SHA-256, and zero of 230,400 decoded pixels changed. The tablet said “The cameras see only haze.” The Workshop reset and dial restored the feed, but the [specified floor mist](../04-LOOK.md) never appeared in this view.
- R453, picture [684](../../deliver/Horror%20VR%20Game%20-%20684%20-%20Motion%20sensor%2C%20open%20case%2C%20window%20and%20PA%20before%20and%20after%20repair%20-%201280x1744.jpg), second row. In Antiquities the three samples at 42.50, 42.75 and 43 seconds show the same image despite the warning alternating bright, dim, bright. At the saved eye position, the wooden frame of the open case at −50° intercepted all 561 sampled sight lines to the warning. With the case shut the frame blocked none, and the green light is visible. The door moved. This is not a claim that every approach is blocked.
- R454, same picture, bottom row. The PA prompt disappears and the tablet clears. The cupboard looks unchanged. All three blink images at 44.50, 44.75 and 45 seconds matched. Comparing broken and repaired frames outside rows 256–319, zero of 189,440 decoded pixels changed. The fixed oak in the Sculpture court intercepted all 7,562 sampled sight lines both times. Keep this with R399 and R412, not as evidence for accepting the held cupboard work.

The [line-of-sight check](../../tools/lib/fault-hand.mjs) uses the recorded browser camera and the exact loaded geometry, one ray per pixel centre that hits the warning box. It tests the case's opaque frame or the fixed oak only. The count is not a measure of human recognition. Prefer a visible location on the actual furniture, not a highlight through wood. Retest before, during and after the movement, in both Play settings and both eyes. Do not raise the room light, move the guard or obscure a creature.

## What worked

MEASURED: the [paired runs](../../tools/lib/fault-route.mjs) started at the Security office without forcing an alarm, a creature or a position. These were selected surviving paths, not probabilities. In the second run of each pair, releasing use for one second halfway preserved progress and delayed completion by exactly one second. The browser column is the uninterrupted run. The hand column includes an initial off-target squeeze that earned no progress. Times are seconds since the start of the night, not the length of the repair.

| Job and control | Seed | Break | Work required | Browser finished | Simulated left finished |
| --- | ---: | ---: | ---: | ---: | ---: |
| J1 · Breaker lever | 14 | 27.00 | 3 | 51.00 | 51.75 |
| J2 · Handset | 44 | 26.25 | 4 | 47.25 | 48.00 |
| J3 · Reset and dial | 83 | 33.50 | 5 | 58.75 | 59.50 |
| J4 · Wheel valve | 34 | 26.50 | 6 | 59.25 | 60.00 |
| J5 · Hoist button | 9 | 26.50 | 6 | 47.75 | 48.50 |
| J6 · Four key presses | 54 | 29.00 | 4 | 44.00 | 44.75 |
| J7 · Case door and key | 97 | 28.75 | 3 | 46.00 | 46.75 |
| J8 · Window and latch | 55 | 27.25 | 3 | 41.25 | 42.00 |
| J9 · Substitute cupboard and plug | 54 | 29.00 | 2 | 47.00 | 47.75 |
| J10 · Silence and reset | 97 | 28.75 | 5 | 50.50 | 51.25 |
| J11 · Recorder restart | 132 | 25.50 | 8 | 50.25 | 51.00 |
| J12 · Tap | 55 | 27.25 | 2 | 62.75 | 63.50 |

The [browser check](../../tools/lib/fault-live.mjs) ran the compiled game in Chromium 159.0.8154.6, flat Quest graphics at 640 × 360, sound disabled. It used recorded movement and look inputs, then returned control to the keyboard for E and Tab. The twelve visits recorded 37,797 body steps, 2,531 rules callbacks, 133 screen samples and 1,428 successful local GETs. One coordinate each in J1 and J3 differed from the offline replay by one unit in the fifth decimal place. All other recorded rules fields matched exactly. Each job appeared on the tablet with its room, cleared on completion and stayed fixed for two seconds. The climate and recorder failures blanked the feed for different reasons.

The [picture check](../../tools/lib/fault-plates.mjs) found a red-to-green patch at nine jobs. J5 has a large amber change instead. J7 and J9 are the two occlusions above. See the back rooms in [683](../../deliver/Horror%20VR%20Game%20-%20683%20-%20Breaker%2C%20phone%2C%20burst%20pipe%20and%20roller%20door%20before%20and%20after%20repair%20-%201280x1744.jpg), and the fire panel, recorder, tap and restored camera in [685](../../deliver/Horror%20VR%20Game%20-%20685%20-%20Fire%20panel%2C%20camera%20recorder%2C%20tap%20and%20restored%20tablet%20feed%20-%201280x1744.jpg). Neither the hue test nor a script setting the material to red proves that a player can find the control.

For the hand run, the game received synthetic tip, grip and wrist positions for the left hand only. A closed grip away from the target earned nothing over 30 inputs. The repair logic then accepted all the required parts in order, with the torch on. Eleven jobs used the room's working parts. J4 used the loaded valve wheel with a 120° sweep and no right-hand input, not the old two-hand test. J9 used a substitute door and pull. No full headset session, comfort, natural reach or manual playthrough is claimed.

## How the night changed

- Power and doors: J1 refused an office switch with a breaker click and no lit room. J10 shut eight corridor doors in the rules. Passing D2 and D11 produced bang events. The checks compare the return to normal after the repair, not just the start event.
- Water and loud work: J4 wet Storage and the corridor. J12 wet the restrooms and Lobby. The ordinary routes logged 46 and 30 wet step events respectively. Wet walking had a 13.5 m hearing radius, running stayed at 20 m on the J4 path. The wheel and hoist each produced 24 loud-work updates. These are events, not a listening test.
- Patrols: in [six separate runs](../../tools/lib/fault-patrol.mjs) the ringing phone, dock siren, strobe, case and window changed where the affected creature went. All 97 new choices after the alarm were within the specified rooms, with 92 arrivals before observation stopped. Of 77 ordinary cyclic choices, 73 differed from the next room in the unaffected cycle. The other 20 choices were forced approaches. A destination already chosen before the break was not counted as a new choice.
- Strobe: on seeds 13, 90 and 104 the Statue stayed still on all 250 lit rules samples in the Armour hall. It moved on 195 of 250 unlit samples. This does not resolve the separate problems with the drawn Statue under other lights.
- Running: in separate trials, the Listener switched to hunt in response to a running step at 9.6 m during the phone alarm, 9.5 m with the banging window and 9.1 m with the PA. The effective radius in those events was 10 m. With the case alarm it responded at 19.8 m with a 20 m radius. A second rules instance replayed the same inputs with tracing on. Positions, sounds, modes and hearing times agreed with the ordinary session at each update. Distance is measured before the Listener moves. These are first observed responses, not measured detection thresholds or audio levels.

UNKNOWN: what a person hears, whether the controls are comfortable on real hardware and whether these warnings read from other angles. The earlier sound-module failure R449 is not tested with sound disabled. [Reproduction steps](../../FLOWS.md#the-twelve-repairs-and-their-effects-lead-934) and [requests R452–454](../REQUESTS.md) are recorded without changing the game.
