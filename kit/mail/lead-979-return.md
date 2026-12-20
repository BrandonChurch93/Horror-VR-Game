# Staying low when a controller returns

Dec 19, 2026 · Lead 979 · Rough Phase 5 · [R477](../REQUESTS.md#L951)

MEASURED: In the Sculpture court, a guard holding the right stick down stayed crouched when the controller came back. The guard stood only after the player released the stick and clicked it again. With the same forward tilt, a walk stayed a walk until a new click on the left stick started a sprint. Both flashlight assignments gave the same result in the Quest 3 emulator.

This is the result for **the isolated VR 262 trial**. The [current game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b77b5403f499b23ac77a468ef83ab8e88d6c026c) still has [the original fault](lead-978-sticks.md). Only the comparison tools, evidence and records are going onto the build branch at this step. No deployment or change to the older private desktop preview.

## The same walk in both games

The guard started at the title, pressed the trigger in the free hand, walked out of the Security office and repeated short approaches to a cast. Moving back to the starting mark used the stick, not a position reset. Each row compares the same button and tilt readings. Travel is measured at the feet over 15 body steps, or 0.25 seconds.

| Test | Game · VR 261 | Trial · VR 262 |
| --- | --- | --- |
| Right stick held down, stationary crouch | Stands, eyes at 1.62 m | Stays down, eyes at 1.00 m |
| Same return while sneaking | Walks upright, 0.50 m | Keeps sneaking, 0.25 m |
| Left stick held down after centring ended the sprint | Sprints again, 1.00 m | Keeps walking, 0.50 m |
| Release and click the tilted left stick again | Runs, 1.00 m | Runs, 1.00 m |
| Left controller absent for three steps during a sprint | Stops, then runs 1.00 m on return | Stops, then walks 0.50 m on return |
| First right click happens behind the headset menu | Crouches on return | Stays upright until a new click |
| First left click happens behind the headset menu | Runs on return, 1.00 m | Keeps walking, 0.50 m |

The first difference is easy to miss. At step 381 the original game already counted a second crouch click, yet both games still drew the view at 1.00 m. By step 395 the player in the game was upright and the player in the trial was still low. A single release reading between steps was enough to let the next click through. By step 410 the trial had raised the view to 1.62 m. The same click put the original game back into a crouch.

The interruption is not the same as losing only the position of a hand. A controller that still reports its buttons can say that the player let go. A missing controller cannot. The VR owner's trial applies that distinction to button 3 on each physical stick, independently of which hand carries the flashlight. It keeps both tilt axes live. A menu returning focus is not a click either.

## Reading the pictures

MEASURED: Each row is the full pair of eye images, with a separate label. Gold marks the game and green marks the trial. The pictures are comparisons from four different visits, not one continuous video. None of the room light, camera framing or game text was changed for these sheets.

- [831](../../deliver/Horror%20VR%20Game%20-%20831%20-%20Staying%20crouched%20on%20reconnect%20and%20standing%20on%20the%20next%20click%20in%20emulated%20VR%20-%201280x2100.jpg) · Look at the rim of the stone plinth. The top and middle rows are the same held right click. The low view rises in the trial only after release and another click in the last row.
- [832](../../deliver/Horror%20VR%20Game%20-%20832%20-%20Walking%20or%20sneaking%20toward%20the%20cast%20with%20the%20same%20stick%20tilt%20in%20emulated%20VR%20-%201280x2100.jpg) · The player approaches the cast with the flashlight in the left hand. The tilt is unchanged. The original player stands up and covers twice as much ground as the crouched player in the trial.
- [833](../../deliver/Horror%20VR%20Game%20-%20833%20-%20Walking%20on%20reconnect%20and%20sprinting%20on%20a%20fresh%20left%20stick%20click%20in%20emulated%20VR%20-%201280x2100.jpg) · A forward tilt with the left stick button already down. The third row follows a new click after backing up to the same floor mark. The trial still allows a full sprint.
- [834](../../deliver/Horror%20VR%20Game%20-%20834%20-%20The%20missing%20left%20controller%20and%20the%20approach%20to%20the%20hiding%20crate%20in%20emulated%20VR%20-%201280x2100.jpg) · The left controller disappears during a sprint. When it comes back, the original game carries the player far enough to offer the hiding crate. The trial stops short of that prompt. Neither player entered the crate.

## Checks behind the comparison

MEASURED: The VR owner supplied a single commit based on [records 300](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b144e91f233368f17e16102ab5fa207cc29d025c). The only changed path is `src/xr/input.js`. The trial passed its own kit gate before compilation. The two compiled packages each contain 130 files. The HTML entry and its game script changed. All 128 companion files matched, including the 124 public files.

The [source replay](../../tools/lib/stick-replay.mjs) used 178 recorded controller samples for each flashlight hand. It also tried keeping the input source but giving it no gamepad. The original command faults reproduced. The trial produced no extra stance or pace changes in either variant. Fourteen separate controls per variant checked input handling, including the other hand, steering, centring, the tuning shortcut and a sprint already active across the menu. The earlier button test passed 26 of 26 required cases. All 20 required flashlight checks passed, with the same output in 100 recorded runs. These were input tests, not browser visits.

The [two new visits](../../tools/lib/stick-live.mjs) each used a fresh page, one XR session, Quest graphics, seed 83, IWER 2.9.2 and Chromium 159.0.8154.6 on SwiftShader. In total: 356 observed displays, 3,318 night steps, 222 rule callbacks, 242 verified local responses and 18 saved stereo pairs. Each visit included nine missing-controller samples, three losses of position with buttons still reported and seven displays under the menu. The trial had 21 deliberate changes of stance and 13 starts of a sprint per visit. The route covered 48 m per visit instead of 51.5 m, including the reversals.

The ordinary [acceptance test](../../tools/lib/stick-audit.mjs) passed without a fault exception. It rejected 70 deliberately wrong records or expectations. The [paired check](../../tools/lib/stick-pair.mjs) then read both versions again. Only the original is allowed to reproduce the failures. The four recordings were distinct. Controller inputs, clocks, hand state and unrelated actions matched at all 356 corresponding displays. At 224 of these the test also required the same body and eye positions, stance and pace. Eight of the 18 corresponding stereo pairs matched byte for byte before JPEG compression. The other ten differed in each eye, at the expected moments.

| Unintended actions across the two flashlight settings | Game | Trial |
| --- | ---: | ---: |
| Change of stance on controller return | 8 | 0 |
| Sprint on controller return | 4 | 0 |
| Change of stance from a click first made in the menu | 2 | 0 |
| Sprint from a click first made in the menu | 2 | 0 |

These counts describe scripted interruptions, not how often a real headset loses a controller. The stance count includes deliberately interrupting the same held click a second time. Checking only the final pose after two extra toggles would have missed the problem.

The camera draws one body step behind the feet here. On the interrupted crouch approach the drawn view moved 0.483333 m in the game and 0.25 m in the trial. On the interrupted walk it moved 0.966667 m and 0.5 m respectively. The distances printed on the sheets are the feet, not the camera.

## Footstep requests

MEASURED: The game rules requested different movement or clothing cues at 15 callbacks per visit. At step 390 the trial did not request the sound of standing. At 750 it requested a sneaking step instead of standing and walking. At 1365 and 1485 it requested a walking step instead of running. Both versions still requested running after a new click at 1395.

The rules use the fastest pace since their last update. In the interruption during a sprint, both versions still requested running at 1575 because that interval included earlier running steps. At 1590 the trial requested walking. Sound was off. These are requests, not a listening test or proof that a creature reacted differently.

## Separate desktop check

MEASURED: A mouse click started the night in the Security office with the flashlight on. The standard game client used a local HTML wrapper for the time and text hooks, with the exact trial game script. It returned a 1280 × 720 picture and the matching game state. All 119 local responses matched the served files. This checked the start only.

The [keyboard route](../../FLOWS.md#check-keyboard-movement-alongside-vr) used the original compiled pages, without that wrapper. Each visit recorded 17 trusted key events, 14 gameplay displays, 210 body steps, 128 verified responses and 6.5 m of travel. The guard walked forward, crouched with C, stayed low through a repeat, held Shift and released C. Only pressing C again made the guard stand and run. Z slowed the upright guard to a sneak. The route reversed, ran with the other Shift key, then walked and stopped at the starting point.

The full movement trace matched between the two games. So did the pixels at the C release and during the upright sneak. The check rejected 10 deliberately wrong observations per visit. The keyboard result does not stand in for the other VR controls.

## Reproduction record

MEASURED: [Commands and capture recipe](../../FLOWS.md#paired-stick-return-check). The first four identifiers are Git objects. All others are SHA-256 digests. The recording digests identify the stored sessions, not an expected browser request order in a new session.

| Record | Identifier |
| --- | --- |
| Build, records 301 | `b77b5403f499b23ac77a468ef83ab8e88d6c026c` |
| VR 261 control | `b3425757d19f58f2aea04aa80298b4999976ed7f` |
| VR 262 trial | `1ab14c94985096b6dee5687749739d462f3de04c` |
| Trial tree | `26944676d2d6adf24b28585d9bc836f2c22ccc0d` |
| Trial manifest | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| Trial entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| Companions | `e322bf5b17d0aff4f47631fb6cc81bb98e529738b4f70e19568b63e2e8f3134d` |
| Control with right flashlight | `97b100a349cb885e461d504410e8b4453e4a9a0937007d7ab9fc4e0e02cfa0d0` |
| Control with left flashlight | `2795457cfe083bdec0a44cbdb8948700809d29f43dc89e52055bea7e312d52e4` |
| Trial with right flashlight | `1633d95b340a728faa5580802d321ab13902e2817fc0ce57c3cad1553b88612e` |
| Trial with left flashlight | `2a46b213ef4a1cd41ebe42188403f97066fbae3db98073793107bcfff64ab17b` |
| Timing in all four visits | `e641b691a4f34384d6fa6939ef21c22be30f23401a7a036b8b32c5caeb7a4539` |
| Body and eyes in either trial visit | `73f6a100046e747f37d164774ce771f21d25ea35723cc207b0b3852c47df0ee0` |
| Rule callbacks in either trial visit | `660e5dc6af539c1765766320b75b50f2d20cf43521e1c320759c81527505b8f1` |
| Original fault record | `e8e095767822c9723a3b25a9e2680f7d3ee42b963af76ccd4b6c418f6ae62ebc` |
| Strict trial report | `145de7d1c7be1c500acf67a87c29c76555deac8dc4284beeddf9ea2162e9416a` |
| Comparison | `ab1cbc2c48b9d12ac937ffa66119c8fb4112dbc22d5e385f41bd0a88b268942c` |
| Mouse check | `bf524436ad7f81ef3fb8ca49256caf5a2422fe5e008fb2b0b459d2baff4d9743` |
| Picture record | `19fb5b3c63f0dd1384bb2abb21746b8e259699f58c7849276d7ab52e9a57a12c` |
| Desktop control visit | `8ecc1d7006a9bb13df49a8f0844c497bc1b9ab8ec23c790d774ce7ed32afe565` |
| Desktop trial visit | `fb107c96f31d55ed89cbdedad1c5c43414dd8d94d08b6325a776d10ac9091afc` |
| Common keyboard trace | `249ad55929419111afa9d36c4ed66a4f44f95766365526d7f63ea04f689833e6` |
| Keyboard comparison | `4b33ddcba64aa12ddc9842293a2efbf528d123e46d8da3845e158991e89df146` |

## Next check

STATED plan: keep the trial separate until the other actions work in the compiled game. Recheck the two pinned builds and these recordings before making any change. Use VR 261 as the control, not the older game with broken triggers. Compare new VR 262 visits against the [saved Settings, tablet and title visits](lead-976-controls.md) and [release controls](lead-977-release.md#independent-controls) for VR 261.

- Check the trigger on either hand, the active and saved turn setting and Camera 4 still in both eyes. Test a start with the flashlight hand, the other trigger, loss of hand position versus loss of the controller, grip and release of the jar, the automatic blackout and a deliberate exit from hiding.
- Recheck the saved keyboard comparison. Test the three balance profiles, repeated Film frames, browser smoke checks and kit gate. Inspect the proposed merge from the latest records. The only playable file allowed to change is `src/xr/input.js`. Preserve the recorded trial and its parent even if it is rejected.
- Keep the Listener silhouette open. Do not start another Lamplighter approach or jaw trial. This is rough play work, not a quality round or a request to publish.

UNKNOWN: control behaviour, comfort and performance on a physical Quest 3. This check gives no estimate of hardware frame rate or final delivery time.
