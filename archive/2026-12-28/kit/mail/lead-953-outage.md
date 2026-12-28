# Lead 953 · Dec 19, 2026 · The office goes dark before its switch turns off

MEASURED: On the first dark update, the guard now sees **“Power out · E: switch off”** instead of “E: light off”. The light is already out, but the switch is still on. The player can turn it off or leave it alone. The difference matters: the 45-second wait starts when the switch turns off, not when the power fails.

## What the guard can do

In the local compiled game, start a night on seed 14, turn off the flashlight, walk two metres from the desk and turn on the Security office light at 10.00 seconds. The breaker trips at 27.00. Switch 14 turns red. The earlier [failure at this switch](lead-931-breaker.md#r451--what-needs-to-change) still reproduces on the game with the corrected Lobby bell. These are two alternative endings of the same walk, not consecutive actions.

| Action | MEASURED before | MEASURED now | What the rules did in both games |
| --- | --- | --- | --- |
| Wait | No explanation for 32 updates, from 27.00 to 34.75 s | Warning and switch action together on all 32 updates | Switch turned off at 35.00 s. Rest ends at 80.00 s. |
| Press E at 27.25 s | First explanation after pressing | Warning already visible at 27.00 s | Switch turned off by hand. Rest ends at 72.25 s. E at 27.50 s gave a breaker click, not a resting click. |

After either shutoff, the prompt reads “E: light switch (the breaker is out)”. There is no longer an offer to turn off the switch. The eight seconds are what remained on this light timer, not a fixed delay for every outage. The rest deadlines are recorded values, not claims of waiting until those times in these two visits. A tripped breaker must still be repaired.

The [game change](../../src/game/body.js) checks whether the focused switch is still on while power is out. It takes the action name from the current controls. No change to the simulated night, switch position, time, lighting, movement, sound or VR input.

## What stayed the same

MEASURED: On seed 1 the light switched on at 1.75 s. Looking toward the Sculpture court, it was on at 26.50 and out at 26.75. E at 27.25 and 71.50 gave resting clicks. The room relit at 71.75, switched off by hand at 72.00 and refused another press at 72.25. That is 25 seconds on and 45 seconds of rest. The [rules walks](../../tools/lib/breaker-walk.mjs) separately checked 16 timers, 16 presses at cutoff, six routes between switches sharing a room, and 16 breaker failures, repairs and relights per game.

The [browser reader](../../tools/lib/breaker-read.mjs) checked the text and bounds of the visible prompt on every update from 27.00 through 35.25 s of the waiting visit. It read four detailed exposures from that visit, not 34 screenshots. In the 48 × 12 switch crop, mean RGB went from (254.95, 251.98, 220.46) to (76.53, 22.49, 26.87). That change was already there. The new evidence is the text, not a change of colour.

The strict check rejected the old game with exit 2 for a missing warning and accepted the replacement with exit 0. Both reports checked 13 rules controls and 42 visit controls. The older lead 931 report also reproduced byte for byte on its own package. Do not compare the old missing worker to one of the two working, bundled workers as if it were a change to this switch.

The [pair reader](../../tools/lib/breaker-match.mjs) matched 290, 111 and 142 updates per build. Of 16 pairs of captured frames, 13 were identical. Only the two views at 27.00 s and the view at 34.75 s differed. Their text crops changed and the marker samples did not. On both visits the new warning was visible one update before the next rules callback could report it: the callback runs before the body updates the text. Do not time the prompt from the callback alone.

Each visit returned 120 local requests with no missing asset. The comparison starts counting movement from the first step of the night. It keeps both title camera projections but does not treat them as a matched night picture. It ignores the pointer lock flag at the initial Enter release only. The movement and mouse events still have to match. Pair record SHA-256: `b80b3c0756327a073babd210b4410f5d4d18430e24519f18220bb42c418dccb4`.

## Why four positions did not lose power

MEASURED: In a separate [stationary check](../../tools/lib/breaker-plan.mjs), a player stood near each switch on seed 14. The first repair must be at least 25 m away by walking distance when a qualifying job exists. At four positions the breaker was not in that list. The [night](../../src/sim/night.js) picked a different fault at 27.00 s.

| Switch, counted from 1 | Room | Walk to the breaker | First fault |
| --- | --- | ---: | --- |
| 4 | Staff room | 15.22 m | J4 |
| 5 | Plant room | 7.45 m | J4 |
| 8 | Service corridor | 11.93 m | J4 |
| 11 | Antiquities | 24.31 m | J2 |

The 12 other positions reached the blackout. All four sets of control words were checked against both games at all 16 positions. These are not 16 blackout passes and they are not 16 walks through the building. The walking distance depends on the player's actual position, not the centre of the room.

## What changes when the guard swaps hands

MEASURED: The game gave “Power out · Left trigger: switch off” with the flashlight in the right hand and “Power out · Right trigger: switch off” with it in the left. At 27.00 seconds the text was inside both eye views. In each view the words break after the colon, with “switch off” on the second line over the switch plate. The red band is behind the words. A fit check is not a check that the control is easy to read.

Each visit started at the title in the Quest 3 emulator. The player turned with the right stick and walked two metres with the left. The interacting hand was 10 cm from switch 14. No player placement, forced job or jump to the outage. Both visits recorded 121 successful requests and 111 rules updates. The switch turned off by hand at 27.25 s. With six body steps released, the next pull produced the breaker refusal at 27.50 s.

The [eye reader](../../tools/lib/breaker-xr.mjs) checked the board corners in both eyes and used lossless captures of the last lit view, outage and manual shutoff. It checked those pixels against the two eye buffers independently. I also looked at both 1280 × 640 outage pictures. These are fixed-step IWER 2.9.2 visits with Chromium 159.0.8154.6 and SwiftShader, 640 × 640 per eye, not captures through the lenses. UNKNOWN: physical Quest fit, comfort and frame rate.

| Accepted visit | SHA-256 of its recording |
| --- | --- |
| Left trigger | `6cf11a2a60ebb0aee9638507f51128f47c8ed4ae8b95eeedd5da54d7bf8c30e6` |
| Right trigger | `05de5cd10fb3da4750d75f1fcc166e6bc911000aacab901f0923f928a970726a` |

## One quick pull that did not register

MEASURED: In the [Quest 3 emulator](../../tools/lib/breaker-xr.mjs), a left trigger pull at 27.25 s switched the light off. The test captured the picture with the trigger still down, released it for one body step, then pulled again. The recorded controller state went up and down, but at 27.50 s the rules received no switch. A second visit with six released steps produced the expected breaker click on that same update. The game and the deadline were identical. A click here is an event, not a listening test.

Keep the first visit as a failure. Its SHA-256 is `97ef8eeb9b03ee266edb5bb457cb8def998c2fa26e3e90407451adf7fa719680`. It is separate from an earlier mistake in the test, which tried to read a player's room before starting a night.

MEASURED: The [isolated trigger test](../../tools/lib/breaker-plan.mjs) reproduced the same two misses in 12 schedules on **each** game. It used a fixed hand within reach and the real input reader, command source, body and night. These are synthetic samples, not a measure of how often a player encounters the problem. Both trigger layouts gave the same results:

| Extra controller sample while still held, without a game step | Released for one body step | Two steps | Six steps |
| --- | --- | --- | --- |
| No | Click | Click | Click |
| Yes | Missed | Click | Click |

The [controller reader](../../src/xr/input.js) saves a held sample for the next step. A release can therefore leave the action true for one more step. The [body](../../src/game/body.js) needs a false step before it can recognise another press. In the two misses the command stayed true for all 15 body steps between the two rules updates. R469 is open for input, not a reason to add a delay to the switch. Pulse comparison SHA-256: `2415272ec8abae2e3834936e3ee003a570c93b81469db90c966ab02222048ee6`.

## Two production packages

- Original game: `74c8f2e67c3cc9c91c602ac287be085a415629a6`, manifest `c2fc4a4d312449e0daf6e4e37cca9a41355296cd92edd0dee545be2e9968d30a`. Strict report SHA-256 `701be823e91f145210c575bc93b902a28f4d5ea06576765609707603390c81d6`.
- Night 181: `2fd4c79078e0a83704704945744f1a975fceef2e`, manifest `c8cb5050807598090880ac610b2d20ddeb652ee9a0d340925bf3663643a33279`. Strict report SHA-256 `d575bdc77ad15af4a64d04f9e97868929aa6a7138873617a508ddd92ee6b536f`.

The child has one parent, records 275 (`552d4056c54a24ae13e2d96f75c9b955affb3ecd`). Only two added lines in `src/game/body.js`, one of them a comment. The entry page and the game script differ. The other 128 of 130 files match. Both standard browser clients reached Night 1 in the office. See [the replay instructions](../../FLOWS.md#switch-still-on-when-the-power-fails-lead-953).

The replacement also passed the room check, the build gate, live and scripted play, capture mode and the 12-fault smoke test across ten seeds. The five Sculpture court sample frames (0, 45, 123, 240, 359) matched in reverse order, on a fresh page and against the earlier Film control. All three player results matched Round 15 across 4,500 simulated nights. These checks do not establish final quality, real headset performance or an updated hosted game.

## Attached comparisons

- [751 · Office power cut](../../deliver/Horror%20VR%20Game%20-%20751%20-%20Security%20office%20at%20the%20power%20cut%20with%20the%20old%20and%20new%20keyboard%20prompts%20-%201280x2000.jpg). The large views are the corrected game a quarter second apart. The lower crops compare the old and corrected prompts at the same instant, 27.00 s. The switch is pale against the bright wall before the cut. Its red band is visible afterwards.
- [752 · Both trigger layouts](../../deliver/Horror%20VR%20Game%20-%20752%20-%20Left%20and%20right%20trigger%20warnings%20in%20both%20eyes%20of%20an%20emulated%20Quest%203%20-%201280x1960.jpg). The two halves are separate visits at 27.00 s. Each shows both eyes and a larger crop from the left eye. The actual words sit over the switch, not on a separate label added for this comparison.

The [sheet builder](../../tools/lib/outage-plates.mjs) kept the captured views and enlarged their actual text. The full-size checks and the 390 px previews used the decoded JPGs. Sheet record SHA-256: `7c608f48c3834464370ba0344a08ef165ca26e6932de4677d297298ec31fd21b`. The private desktop preview remains on its earlier build.
