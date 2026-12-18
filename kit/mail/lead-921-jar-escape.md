# Lead 921 · Dec 18, 2026 · Throw the glass, run, hide, listen

Evidence for Night, VR and sound on 8ecbec4. No request to restart work. No change to lighting, movement, rules or the owner's tests. FLOWS.md has the commands. Keep the compiled observations separate from the synthetic route.

## A route worth filming

MEASURED in an ordinary seed 1 session using synthetic sticks and hands. This is a possible action sequence for later staging, not footage, a headset playthrough or a win. Use the Listener's approach, let it search beside the cupboard, then show the difference between moving quietly and bolting.

1. Walk from the office, take N3 in the dock and return to D1. After 59.1 m stop at (6, 9.5) at 29.65 s. The Listener wakes at 30. Open the grip at 32. The jar lands at (8.676, 5.932); the rules report glass at 32.75.
2. In the stationary comparison, by 35.25 the Listener searches node 963, 0.329 m from the glass and 4.771 m from the player. If the jar stays in hand the Listener is still on patrol, 13.417 m from that impact point. Same response with either hand. Neither stationary case registers a personal chase.
3. In a separate continuation, click the stick at 33, run 6.4 m and reach the cleaner's cupboard H8 at 34.60. Turn, reach, squeeze once and pull 20 cm. Entry starts at 35.25. The player is hidden at 36.50 and the light is off by body step 2,192. At 37.25 the Listener searches at zero rules distance but has not heard entry to this spot. Do not present this as a picture of physical contact.
4. In the continuation starting the inner reach at 52, push 15 cm. Free at 53.25. Sneak west four metres: no further sound attributed to the player and no catch through 59.75. Run the same four metres: heard at 53.50, caught at 54.50.

## What makes the sprint work

MEASURED: the same 12 approaches were tested with and without operating the handle. Each pair has an identical record through arrival. Times below are rules seconds on this seed. A dash means no catch by 43.75, not a win. The final sneak after leaving late gets inside only at the cutoff.

| Jar | Start | Pace | No pull: catch | Pull: result |
| --- | ---: | --- | ---: | --- |
| Throw | 33 | Sneak | — | Inside 41.25 |
| Throw | 33 | Walk | 37 | Caught getting in 37.25 |
| Throw | 33 | Run | 37 | Inside 36.50 |
| Keep | 33 | Sneak | — | Inside 41.25 |
| Keep | 33 | Walk | — | Inside 38 |
| Keep | 33 | Run | 35.50 | Caught getting in 35.75 |
| Throw | 35.50 | Sneak | — | Inside 43.75 |
| Throw | 35.50 | Walk | 39 | Caught 39, before the pull completed |
| Throw | 35.50 | Run | 37.25 | Caught 37.25, before the pull completed |
| Keep | 35.50 | Sneak | — | Inside 43.75 |
| Keep | 35.50 | Walk | — | Inside 40.50 |
| Keep | 35.50 | Run | 37.50 | Caught 37.50, no entry |

For the early run after throwing, only the start of the complete head-and-hand motion changed. The 60 Hz body reads input more often than the 4 Hz rules resolve entry. In nine open-hand controls the same poses gave no pulse, no entry and a catch at 37.

| Extra body steps before reaching | First fully hidden | Listener to entry sound, before moving | Result |
| --- | ---: | ---: | --- |
| 0–14 | 36.50 | 3.91 m | Hidden through 43.75 |
| 15–29 | 36.75 | 3.91 m | Hidden through 43.75 |
| 30–44 | 37 | 1.61 m | Hears entry and catches at 37 |
| 45–60 | Not reached | No entry sound yet | Caught getting in at 37 |

The 29-to-30 step difference is not a universal half-second grace period. In src/sim/night.js, finishEnter first marks H8 hidden and emits a quiet entry sound (2.5 m). listenerStep checks node distance before moving. The catch check then uses the post-move rules distance and the remembered hide. On the losing boundary both events occur on the same tick. The distance after movement is 0.1408 m and the remembered spot is H8. The earlier step finishes unseen by this blind hunter because it did not hear H8, not because it cannot reach the spot.

MEASURED exit trials. After the same successful run and pull, reach for the inside handle at the listed body time. No last-step jump at any of the 15 exits. No stationary control was caught by 59.75. These are samples, not advice to wait a fixed number of seconds.

| Reach | Free | Sneak west: caught | Run west: caught |
| ---: | ---: | ---: | ---: |
| 37 | 38.25 | 38.50 | 38.50 |
| 40 | 41.25 | 41.50 | 41.50 |
| 44 | 45.25 | 48.25 | 45.75 |
| 48 | 49.25 | 50.25 | 49.50 |
| 52 | 53.25 | Not by 59.75 | 54.50 |

## R441 · Player hunt or continued investigation?

MEASURED: in both thrown-glass walks and both thrown-glass runs the Listener switches from hunting or searching for the glass to hunting the player. The chase counter reaches one, the heart is marked hunted and breath is fast. No hunt-start or sting request, even though all four are within the 30 m threshold. The two runs carrying the jar start from patrol and get both. Music is requested before every catch in the paired approach tests. No claim about what is audible.

In src/sim/night.js compare startEp with the promotion of an existing episode in listenerStep. The promotion changes the target and increments chases without going through the hunt log or setting the sting timer. src/game/session.js sends the corresponding cues from the log and timer. STATED: kit/02-SUBJECT.md calls for a sting at the start of a nearby hunt; src/game/SOUNDS.md describes the start of a hunt of the player. Keep the transition open for the owners, without a second chase count or changing the rules here.

## R440 · First light on a new night

The original comparison of pre-throw histories failed. Keep it. Reusing the body rather than just the simulator accounted for the difference. Separate stationary office runs ended by catch at 389.50 s on seed 1 and 362.75 on seed 2. Starting seed 2 after hand input on seed 1 left a previous hand and beam before the first step and changed fx, fy, fup, fh and ftall on the first rules input. Both keyboard and hand continuations showed it. After keyboard-only input neither did.

The other 1,451 inputs, 21,766 post-step torch views, events and outcomes matched the corresponding fresh seed 2 in all four pairs. Compare the body reset to the order of rulesStep and body.step in src/game/session.js. UNKNOWN whether the desktop draws that first pose. Live headset poses are separate. No evidence of a visible flash or different outcome here.

## The owner's throw and doorway

MEASURED in the running compiled test: the left grip took the bottles. A 0.55 m swing over 0.1 s gave 5.5 m/s and 3.55 m of travel. The reported landing missed the hand-height prediction by 34.7 cm. Keep FAIL. The stationary and long-gap releases, the six-second roller door hoist and the bell passed.

In 54 separate synthetic releases all landed once. Six of 18 swings were obstructed. On the 12 clear swings the hand-height prediction missed by 26.0–34.7 cm. The asset-foot prediction with obstructions agreed within 6e-14 m across all 54. The synthetic N3 approach here is obstructed. Do not substitute it for the compiled approach. Wait for the owner's recorded release and run both readers before attributing the failure. No tolerance change.

Picture 634 shows the old bell words over Camera 3 at D1. In the body control they survive the held placements but not one step at any of the four offsets. Walking 54.5 m from the office via the bell through D1 and back, the bell instruction was last present at 1.281 m and first absent at 1.307 m from the bell. None of the eight doorway samples carried it. No evidence in that walk of the stale label following a player.
