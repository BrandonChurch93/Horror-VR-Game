# Lead 958 · Keeping the guard's flashlight setting in VR

Dec 19, 2026, Mountain Time. Rough Phase 5, R470. [How to repeat the walks](../../FLOWS.md#taking-a-dark-flashlight-into-vr-lead-958). This checks switching controls during a night, not the first click on the Enter VR button, a full night by hand, or a physical Quest.

## How the guard gave away the hiding spot

MEASURED: in game `230b292915adb82e2f3bd4e1f44e543485788bf6` the guard reached Paintings in the dark. When the headset took over, the light came on with neither trigger touched. It happened in the gallery and inside the confessional. It was not just a bright patch on the screen: the night rules that use the flashlight flag also got the wrong answer.

The [original mist test](lead-956-mist.md#a-separate-fault-when-entering-vr) caught this during the climate alarm. The [repeat](../../tools/lib/relay-live.mjs) uses the same seed 83 walk, normal J3 alarm and provisional darkness 3. For visibility, the scripted approach defers the wakes. Nobody is staged in the sight line. This is not evidence of an attack, a safe hiding place against a pursuer or the final look of the room.

| Original game, both locations | Body step | Trigger | Controller asks for | Guard, spotlight and mist beam | Last rules update |
| --- | ---: | --- | --- | --- | --- |
| First controller picture | 2221 | Up | On | Off | Off |
| Next body step | 2222 | Up | On | On | Off |
| No corrective press | 2223 | Up | On | On | Off |
| 37.25 seconds | 2236 | Up | On | On | On |
| 37.50 seconds | 2251 | Up | On | On | On |

MEASURED: the original no-press sessions on 230b292 are `4ab44deca4852ddddb37b891304c240382ea7a44458dc3f33d857208159c0e16` (gallery) and `17cbfc8335ed151d8c6980c375d2ea69a016c40ce5fc368dc4f109c908138e2e` (H20), SHA-256 of each compressed record. The earlier uncorrected H20 visit in lead 956 still had its black entry cut at this mark. Keep that recording but never use a black cut as a dark view. For pictures, use the settled 230b292 views with the cut gone. Keep the two deliberate trigger corrections on the older game as separate controls.

## The first step inside

MEASURED: giving the next controller just the current light and the guard's current state is not enough. The [short walk](../../tools/lib/relay-hide.mjs) reaches H20 with the light on. On step 1291 the guard is inside but the last thing the controls saw was the guard getting in. On step 1292 the keyboard normally sees that transition and switches the light off. Switching controls between those two steps lost the transition. Even returning immediately to the keyboard, with no VR body step, left the light on at 21.75 and 22 seconds. This is separate from switching a light back on deliberately once hidden.

Night 191, commit `f0f9fdde87bc03a0dfdcbfccb29eaf8a94fe0875`, tree `b4668a2bb82c94955d73fcdf19b235277ad48c4a`, is a direct child of records `1fb837acd76a7646f37f95d27914aac15cd82f05`. In a running night [the game](../../src/game/game.js) passes the light, current phase and last phase read to the incoming source. The game remembers the last read across two changes with no step. [The keyboard](../../src/game/input.js) accepts it. A new night still gets only the seed. No tablet or crouch setting is carried over by this change.

MEASURED: before adding the controller change I ran the Night parent separately. Its 133 checks matched the supplied log byte for byte (SHA-256 `6d0d61b03639e2a6b7683ac38de864a9ed3ba2d226fac8ca3f748964cab50840`). That bench used a stand-in receiver. It did not establish that the compiled VR game worked.

MEASURED: removing the stand-in and using the unchanged VR receiver on the same parent rejected that partial fix. It passed 115 of 133 checks. One failure was the revision check and 17 were behavioural. In the gallery and inside H20 the flashlight came on for all 31 steps from 2222 through 2252, even with the three correct fields delivered. Preserved log SHA-256 `3df6be7b9ab8520f21561e55ccc4d960f7dba3f969c4a9c429f4a6488a9678e4`. This is a module test with a simulated head and hands, not a headset recording.

## What the incoming controller does

MEASURED: VR 251 is `34e79529af0da260b5b82ff4fbd41d862267cb56`, tree `5e49e2b4e9cd2cbab7d68386edcc686ac66c8d95`. It follows Night 191 directly and changes only [the VR input reader](../../src/xr/input.js). Starting with a handoff carries the light setting and the last phase seen. Starting without one still turns on the flashlight. A trigger already held on entry is not a new pull. The reader must see the assigned controller present with its trigger up at least once. A single such picture is enough, even if the body has not moved a step.

MEASURED: the combined module run passed 133 of 133. The same 132 expectations and a check for the real receiver replaced the parent-only implementation check. There was no substitute for the incoming source. This bench still mirrors the dispatch in the game and uses simulated hands and head. The log is `bb88478e438111f0901fae6acd121eda9b783e36a529a048eb29e109d9e830d1` (SHA-256). The browser walk separately calls the compiled game, including the real dispatch.

STATED by the VR owner: the 56-row entry test went from 2 of 9 to 9 of 9 groups, including a controller first seen late. The earlier 3,522 comparisons were unchanged. This is distinct from the lead's browser evidence. A controller lost and recovered with the trigger down after it has already been seen up in the same session can still toggle the light. That is not a new headset session, and is not fixed here. Crouching and the raised tablet still reset on handover.

MEASURED: the two clean distributions have the same 128 companion files, including the 124 public files. Only the HTML and the main script changed. For this run the main script is `assets/index-BOdWTsOQ.js`, SHA-256 `70d64236f76e362e91323992b7420da0e3081f1bf90c156fbef1fa3a1a377575`. The [release check](../../tools/lib/comfort-release.mjs) pins the tree, all 130 files and the actual bytes served. No map, light level, fog, rules, reach, timing or stick setting changed.

## What counted as a failure

MEASURED: the old game produced the same rules history in the two failed H20 switches, SHA-256 `c5fe751f8a6db54f355fe53af3eca453aecb0ca33000562ea77992ec7a1f8a37`. Staying on keys instead produced `3a05d3226eb283db6330947f1a1e41d5e4586014f77e111846cbe08a57e1191e`. At 1292 the guard was already dark in the keyboard control. The rules still showed the prior light until their own next update. Compare like with like, not the guard at one step with the previous rules sample.

Three unsuccessful checks were errors in the test, not new game faults. The subscription reported the current title as well as the night. The H20 walk needed all 1,291 steps, not 421. The keyboard message was still under the black cut at the first pose with no step. The corrected checks require the two callbacks, the full walk, and the old message only at that zero-step boundary. They check the hand-specific message after a read. The rejected logs are retained as `340wasright`, `340wasEdgeenter` and `340baseline`.

R471, separate: [the older grip test](../../tools/xredge.mjs#L79) still models a session change by starting the source with a seed alone. Its wrapper at line 79 has no read history and line 81 cannot pass the light or either phase. Do not use it as evidence for this switch. Preserve that historical test until its owner checks the new interface against the old grip and throw cases.

## A held trigger has to be observed

MEASURED: on the first new right-hand walk in the gallery, the light remained off until step 2252 as intended. The trigger was down as the player left VR, but **up** when the emulator first reported it on return. Both returns showed zero at their first pose and again 15 steps later. The original record (`5fdbe7acbc751b7ee5084aa07645c5179964ee9051c99d02bb7d6212e682d17f`, SHA-256) is a useful trigger-up comparison, not a held-input result.

The [test driver](../../tools/lib/relay-page.mjs) now applies a held trigger to the emulated controller after IWER resets it and before the game receives a pose. It does not write the game's flashlight or input state. The [reader](../../tools/lib/relay-check.mjs) checks the separate input log and the values from the immersive session. A release can last one controller picture with no body step. The next pull still has to work.

MEASURED: in the right-hand confessional walk, the readings at steps 2281 and 2296 were down with the light on. The released picture at 2296 left the light on. A new pull switched it off at 2297. At 2326 and 2341 the controller was down with the light off. A release at 2341 left the light off. A new pull switched it on at 2342. The guard remained hidden.

R472, separate from R470 and R471: STATED by the VR owner, a trigger held when a missing controller returns within the same session can act like a new pull. The lead's return test creates a new session. In-session loss, restoration and the first real pull still need their own reproduction. The real headset result is UNKNOWN.

## Keeping a dark room dark

MEASURED: on the repeated gallery walk the trigger really was down on both returns. The saved session has SHA-256 `faa910393572c3ecf584d2b203114db5f12eed4b35d736006528cc9e2d588cc0`. The table describes all four new walks: flashlight in either hand, in the gallery or inside the confessional. The light in the last column is what the night rules last read, not what the player sees at every step.

| Input | Body step | Flashlight and mist beam | Last rules update |
| --- | ---: | --- | --- |
| No pull on entering VR | 2221, 2222, 2223, 2236, 2251 | Off | Off |
| First new pull | 2252 | On | Off |
| Still down | 2266 | On | On |
| Return with trigger down, then release | 2281, 2296 | On | On |
| New pull after release | 2297 | Off | On |
| Still down | 2311 | Off | Off |
| Return with trigger down, then release | 2326, 2341 | Off | Off |
| New pull after release | 2342 | On | Off |
| Trigger up | 2356 | On | On |

MEASURED: the first hidden read also works when the light is still on at step 1291. Staying on keyboard, switching to VR and immediately switching back without taking a VR step all gave the same result. The guard and both beams switched off at 1292. The rules showed off at 1306 and 1321. All three histories now match the original keyboard control, SHA-256 `3a05d3226eb283db6330947f1a1e41d5e4586014f77e111846cbe08a57e1191e`.

MEASURED: starting [a new night](../../tools/lib/relay-title.mjs) with the assigned trigger still lit the office for both hands. Holding the starting pull did not turn it off. After one release the next pull turned it off at 17. The following pull turned it on at 32. At S14, [the switch regression](../../tools/lib/press-plan.mjs) still registered the quick second press in 12 of 12 cases and 30 of 30 extended cases with 28 controls. The digest of the switch samples is `1b7889195001f441d6ba7fc2c77db29d503c36340c9f0be0cfc626c6630e091a`.

## Two identical pictures with different histories

MEASURED: the first comparison (340pair) stopped on the gallery state. The right-hand picture had exactly the expected RGB bytes. The full state had SHA-256 `8026d59ce53db729a641311bca60673e01111c302ba11e30914905fc0ae87377`, not the earlier `ec9801461e910dde631363371af751da914edd8a60ac0ef49c9e11b136e7016d`. The field comparison (340historyDiff) found a difference only in two vectors in each right-hand view.

In the previous walk the flashlight came on at 2222 and a deliberate pull switched it back off at 2223. [The floor mist](../../src/world/mist.js#L93) remembers the beam's last position and direction when it switches off. In the new walk the light never came on. Its position and direction therefore stayed at the initial `[0,0,0]` and `[0,0,-1]`. The shader multiplies the light contribution by zero while off. Forcing the new recording to have the old vectors would reward a flash.

The [comparison](../../tools/lib/relay-audit.mjs) keeps the old hashes and both raw recordings. It requires the historical vectors to match the old lit pose, and requires the untouched initial vectors on all five pre-pull samples with either hand. It checks the two complete right-hand states with these different histories, including equality of every other field, and compares the actual lossless pixels in both eyes. The [reader](../../tools/lib/relay-check.mjs) checks the enabled beam against the flashlight's real pose. There is no renderer change or edit to either recording.

## Separate checks on the compiled game

MEASURED: 749 tracked inputs verified in the clean checkout. The standard browser client with two test callbacks in the local HTML, using the same compiled script, reached the Security office from the title. At 12:05 AM the guard was standing with the flashlight on and the tablet down. All 119 responses matched the files served. The 1280 × 720 picture shows the beam around the doorway to the Sculpture court. The green rectangle on the left and the tall figure behind the pale sculpture are still rough.

MEASURED: [film samples](../../tools/determinism.mjs) 0, 45, 123, 240 and 359 matched in forward order, reverse order and on a fresh page. They also matched the game at 230b292. The test used 24 previously checked local Film textures, removed from the test distribution afterwards. The record has SHA-256 `50f90ce2b909d377250e9e5ed603159c644b4a3494d7c61b4123b345abf2ed3f`. This is a repeatability check, not a trailer or a full render.

MEASURED: the [smoke check](../../tools/smoke.mjs) started a live night and walked 3.97 m. Autopilot and Film frame 10 returned no browser error. Four creature configurations produced four different pictures. All ten seeds ended in the accelerated twelve-fault test. That is not ten wins or ten headset runs.

MEASURED: [balance](../../tools/balance.mjs) ran 1,500 nights per player on the Night commit with paths computed on demand. Every simulator input was then checked against the combined commit. All player records matched Round 15, including the win rates: careless 4.7%, average 54.7%, careful 71.2%. The result file has SHA-256 `1f5a2458c5f772c17656bbe8c7d14d96928e73e72f8bca1b748c0ca6c0b0ecf8`. Count these 4,500 simulated nights once. They do not exercise the controller.

## What changed in the two eyes

MEASURED: these counts come from the lossless RGB frames, before making the sheets. At 37.50 s the camera and head match, the hide cut is clear and neither build has received a trigger pull. Every changed pixel in that comparison was brighter in the old build by the sum of its three channels. In the last column the camera stays put, but a quarter second passes. Those numbers describe the whole picture change, including any movement in the mist. They are not the area of the beam alone.

| Flashlight hand and place | Pixels per eye | Old versus new at entry, L / R | After a pull versus no pull, L / R |
| --- | ---: | ---: | ---: |
| Right, gallery | 640,000 | 144,100 / 144,200 | 173,012 / 176,778 |
| Right, confessional | 640,000 | 71,643 / 72,008 | 72,566 / 72,853 |
| Left, gallery | 160,000 | Not compared | 42,982 / 44,211 |
| Left, confessional | 160,000 | Not compared | 18,193 / 18,286 |

MEASURED: the gallery route was 37 m and the route into cover was 40.1 m. With either hand, the same 15-step forward stick input moved the guard 0.50 m in the gallery (rounded) and 0 m inside the confessional. There was no further travel after release. On returning to the keyboard the light stayed on at step 2401. Two separate F presses switched it off at 2416 and back on at 2431. Neither forced an exit from cover.

MEASURED: two old and four new visits gave 86 stereo samples, 20 flat samples, 954 rules updates and 726 requests. No reported browser or request error. Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2. Four starts and six first-hidden-read tests were checked separately. The audit rejected 59 bad controls, including an extra pull, a single lit step, a missing eye, the black cut and the wrong rule update.

The measured record and its independent read both gave SHA-256 `153e61b23d691dbda6d5fe81a6a25d98bfd642663c2de6bf40fdffdc6f1cb469`. Running without the archived mist visits or the older switch log gave `d5e87ea508e8b4099586d9f4519473321ff334160c424adbb1d3a72b90afb9c7`. Only the four archived entries and the previous switch receipt were absent. Every other result matched. The sheet record is `6339f5710b2bc25a7f0dacf94a0febaa2f725c1085104cdfa2c10a76e6a19e07`. All ten frame placements were checked against their input, step, time, original pixels and size. Each sent JPG decoded to the same pixels as the inspected copy.

## Attached comparisons

- [764 · Right flashlight, gallery](../../deliver/Horror%20VR%20Game%20-%20764%20-%20Paintings%20gallery%20on%20VR%20entry%20before%20and%20after%2C%20then%20one%20right%20trigger%20pull%20-%201280x2100.jpg). Look at the floor around the bench. In the middle view the round patch is gone, but the far lamp, picture frames, bench and floor are still visible. The last pair shows the light after a deliberate pull.
- [765 · Right flashlight, inside the confessional](../../deliver/Horror%20VR%20Game%20-%20765%20-%20Hiding%20in%20the%20confessional%20before%20and%20after%20VR%20entry%20was%20fixed%2C%20then%20one%20pull%20-%201280x2100.jpg). Look at the lower right corner of the middle frame on the wall. The bright spot no longer appears on entry. The black strips belong to the hiding view. The gold grip marker and left-hand exit prompt remain. The beam still shows rings on the wall.
- [766 · Left flashlight, both locations](../../deliver/Horror%20VR%20Game%20-%20766%20-%20Left%20flashlight%20hand%20in%20both%20emulated%20eyes%20at%20entry%20and%20after%20one%20pull%20-%201600x1040.jpg). Each half contains both eyes. The right grip now gets the exit instruction. The headings are legible at phone width, but the in-game text is tiny at that scale.

UNKNOWN: physical Quest behaviour, a player's judgement of the scene and whether a lost controller can restore a held trigger safely within the same session. No change to the private preview, public access, quality clock state or film settings. The next rough task is [R454](../REQUESTS.md), the PA warning hidden by the Sculpture court cupboard.
