# Three repairs that used to finish with a still wrist

Dec 20, 11:14:10 PM MT · Lead 1017 · Job 399 · Rough Phase 5 · R501

MEASURED: the Gallery window latched after four squeezes without a turn. The Workshop dial and Restrooms tap finished after eight. The glove could stay in the same place at the same angle the entire time. In the corrected game, squeezing still begins the action, but repeating that motion no longer finishes any of the three scripted repairs. In the browser, the Gallery and Workshop alarms now stay on until the player turns. The matching compiled test of the corrected tap is outstanding.

## The game change

MEASURED: accepted the VR owner's [one-file edit](../../src/xr/fix.js) at 79a41fa41c08ae959682e977ee090694adef2ed7. The local merge 7a089a16c0e757d29a39eb2f8df902109ee341c2 has exactly the owner tree. The first-grip allowance used to start over every time the hand closed. As with the [Antiquities key](lead-1015-key.md), the game now remembers how far the drawing has moved beyond the actual wrist across grips. The next squeeze is not a fresh allowance. The player can release, take the handle again and turn farther.

MEASURED: J12 is a single part. It draws its 90° sweep across seven intervals of a two-second repair because the rules include the completion count. Dividing this single-part motion by the entire time would give the wrong point at which a second grip can advance. J3 and J8 already put their final turn after a different action: hold the reset or swing the window shut. Keep the earlier work. A dial or tap without the room model still uses the new rule; a sliding stand-in is not turned into a knob. No change to the timing constants, keyboard, actor rules, view, reach, wheel, key, room art, lighting or sound assets.

STATED: VR 278 tested substitute parts, including a rejected codes-only variant. VR 279 clarified scope. Those tests are not the room or headset results here. The bundle, report, first failed run, rejected variant and the owner's rerun are retained. The lead used the actual room parts and checked the pre-change failures before integration. No new assistant or model selected.

## Compiled visits

MEASURED: the normal title and office start, controller input, room positions and rule clocks came from the game in Chromium 159.0.8154.6 with IWER 2.9.2 and SwiftShader. The night was not moved forward by writing an outcome. Stick motion, button presses, hand and head poses and display times were scripted. The tap uses the same 551 input rows through crouched contact as the earlier breaker and Restrooms route. The two other nights reach the real controls with the alarm already active.

| Control | Version | Seed | Packets | Rules | Alert (s) | Stationary counts / grips | Completed at (s) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tap J12 | Original | 32 | 644 | 1,529 | 288.25 | 8 / 8 | 377.75 |
| Dial J3 | Original | 127 | 222 | 303 | 33.75 | 8 / 8 | 71.25 |
| Latch J8 | Original | 61 | 149 | 222 | 26 | 4 / 4 | 52 |
| Latch J8 | Corrected | 61 | 149 | 222 | 26 | 1 / 4 | 54.25 |
| Dial J3 | Corrected | 127 | 222 | 303 | 33.75 | 1 / 8 | 74.25 |

Times are seconds since the start of each simulated night, not the duration of the hand action. A count is 0.25 s of repair. For J3, 3 s already belonged to the reset; for J8, 2 s to shutting the leaf. The stationary column excludes these. The player opens the hand and lowers it to show the result, then returns and turns the wrist even on an old visit where the game already accepted the repair.

MEASURED: each compiled visit has eight full stereo checkpoints. Every saved frame has two non-black eyes. The two reads at each checkpoint agree. This does not mean that every display in a night was lit. No assertion about a physical headset, visual comfort, readability in motion or real-time performance follows from these pictures.

| Pair | First changed repair input (s) | Identical rules before it | Comparison step | Left pixels changed | Right pixels changed |
| --- | --- | --- | --- | --- | --- |
| J8 | 51 | 204 | 3,165 | 3,039 | 3,101 |
| J3 | 68.25 | 273 | 4,320 | 1,644 | 1,642 |

MEASURED: each pair has identical hand packets, head and grip positions, body steps, floor path and time. The first two selected stereo frames were unchanged. The comparison after the last stationary squeeze is shown by eye in pixels with any change, including changes to the alarm and prompt. It is not a visibility score. The reader checks every rules entry before the first different repair input. The repair, completion event and fault-fixed request agree on the completion count. There was no audio playback.

| Control | Version | Repair samples | Rules checked | Exact serialized inputs | Fixed at step |
| --- | --- | --- | --- | --- | --- |
| J12 | before | 93 | 1,529 | 1,289 | 22,666 |
| J3 | before | 93 | 303 | 0 | 4,276 |
| J8 | before | 57 | 222 | 0 | 3,121 |
| J8 | after | 57 | 222 | 0 | 3,256 |
| J3 | after | 93 | 303 | 0 | 4,456 |

MEASURED: the separate replay checks the title inputs, repair progress, ownership, completion, motion, events and inputs against the saved browser observations. The table distinguishes exact serializations from comparisons of the actual fields. Minor numerical differences in tracked poses and angles were kept and bounded below 0.00001 in their own units. No tolerance for a different repair, event, grip or tick. No claim that a JavaScript fixture is a browser visit.

## Scripted hands

MEASURED: 21 cases per control on each version. Each solved the approach through the same night simulation. These are controller and game tests with real room models and no new picture. The isolated owner report and the post-merge run of the same checks agreed. Each stationary retake used 15 closed steps, 15 open. Comparison: one stationary grip with as much total closed time. Both gloves, deliberate motion, reverse and partial turns, rapid presses, interruption, loss of pose or controller and a fresh fault were tested separately.

| Fixture | Still grips | One hold: counts before / after | Repeated: counts before / after | Continuous turn, both (s) | Retakes, then turn: fixed at (s) |
| --- | --- | --- | --- | --- | --- |
| Tap | 8 | 2 / 2 | 8 / 1 | 376 | 381 |
| Dial | 8 | 2 / 2 | 8 / 1 | 69.5 | 74.25 |
| Latch | 4 | 1 / 1 | 4 / 1 | 51.25 | 54.25 |

MEASURED: turns without interruption ended at the same times. Repeating the stationary pattern no longer yields more than one continuous stationary grip. This is not zero initial movement. At five steps between samples, the tap and dial can receive two counts on one long hold and the latch one. The button pattern on the corrected routes received one each. Reversing the turn did not finish the alarm. Deliberate movement after a pause still worked.

MEASURED: in the boundary fixture, after a real first hold, the next movement was tested on both sides of the computed threshold. The retake matched the uninterrupted hand in the corrected version. Returning to VR after keyboard input raises the player's hand at the crouched fixture. Used the right stick to crouch again. An initial standing read was not a valid retake. The older Storage harness needed the current rules clock on its test game. The one-line adapter supplied that object in memory only; no condition in that harness changed. Storage: 72 routes, no failures, same report hash. The key and the [new-night light](lead-1016-beam.md) also matched on both versions. See [the commands](../../FLOWS.md#turning-the-tap-dial-and-latch).

## What the pictures show

- [952](../../deliver/Horror%20VR%20Game%20-%20952%20-%20Four%20still%20squeezes%20on%20the%20window%20latch%20before%20and%20after%20the%20fix%20then%20a%20wrist%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): window latch: the same four squeezes, then the player turns it. 1280 × 2100.
- [953](../../deliver/Horror%20VR%20Game%20-%20953%20-%20Eight%20still%20squeezes%20on%20the%20Workshop%20dial%20before%20and%20after%20the%20fix%20then%20a%20wrist%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): Workshop dial: the same eight squeezes after the reset, then the turn. 1280 × 2100.
- [954](../../deliver/Horror%20VR%20Game%20-%20954%20-%20Eight%20still%20squeezes%20finishing%20the%20tap%20handle%20in%20the%20original%20game%20without%20a%20wrist%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): Restrooms tap on the original game only: crouch, first squeeze and early completion. 1280 × 2100.

MEASURED: the status JPEGs are 2× displays of both eyes, each originally 320 × 320. The comparison strips have their labels outside the frame. No crops, relighting, omitted objects or extra contrast. In 952 the latch sits diagonally after the four grips. The instruction is low and tilted against the blue window. In 953 the words cross the red panel light and disappear as it turns green. In 954 the red warning floods the basin at the first squeeze. The beam is below the sink and the tap is hard to see in front of the green light. At phone size the lights are easier to read than the small in-game prompts.

MEASURED: the ordinary browser client entered the office. The flashlight lights the office doorway and the cast beyond it. A bright wall lamp sits above and to the right of the door. The large green outline at the left edge is still conspicuous. The stock smoke check passed. The five Film samples also reproduced their reference hashes, including reverse order and a fresh page. This is not a new film render. [Preview 06](lead-991-night.md#preview-06) is the same silent 26 s desktop preview at 30 fps. Flashing light at 13–14.5 s. It predates this change.

## What remains open

MEASURED: the tap and dial accepted the same real turn at the same scheduled count as before. This narrow fix does not settle whether the player can tell that the last motion has been credited. In the scope of R410 and R499, the feedback on an early release and a very late display still need attention. The tests are not a ruling on every possible interruption. No forced reset, broad timer change or input delay.

UNKNOWN: the new compiled tap outcome, on-device tracking, latency and performance, actual readability when the guard turns to flee, the hosted revision and the finish date. Keep QA 14, QA 16, QA 17, the van entry prompt, the separate jar observation and enemy visibility open. Darkness 3 stays provisional. No freeze, release, public address, new paid call or quality restart.

## Next playable check

MEASURED: both earlier crouched escapes match the original tap test through the first 551 controller packets, ending at step 22,450 with the guard crouched at the sink. The [earlier standing approach](lead-995-stall.md#how-the-guard-got-inside) matches only the first 545. Use the two crouched recordings for the comparison.

On that older game the crouched recordings match each other for 577 packets. Both repairs ended at 376 s. The next stick input is the first difference. With [seven steps at full tilt](lead-999-early.md#the-same-click-and-a-shorter-reach), the guard got inside unseen at 381.75 s. With [fourteen at half tilt](lead-996-watch.md#a-door-pull-is-not-cover), the Statue saw the guard enter at 382 s and caught them at 384 s. These are older outcomes, not a prediction for the new game.

R502: use the saved original tap visit, the same corrected game, package and controller packets. Use the [recovery command](../../FLOWS.md#recover-only-a-missing-visit) with the new job's single live slot. Compare actual completion, visible handle, prompt, rules and the independent scripted replay. Keep the unchanged early frames. If the tape diverges, retain it and find the first difference before proceeding.

Then test the escape from the tap to the middle stall. Compare one continuous turn with letting go and taking the handle again. Keep the earlier approach, stick and crouch controls, head movement, living Statue and real hiding action. Check when the player can see the Statue and still choose cover. Record a catch if it happens. Do not remove the enemy, force a catch or change the night to get a particular picture.

## Verification and recovery

MEASURED: 399recordsCheck reread 55 packed objects without changing refs. 399equalCheck reopened the existing stereo checkpoints, and 399sameProof decoded the older stills. Only matching immutable bytes were shared. Leave the older trees, all visits, six unrelated JSON files, the failed runs and the hash lists intact. Never write through a linked path. Do not rebuild working visits. The next browser still needs more than 2,117,696 KiB at launch and more than 2,101,248 throughout. No GPU transfer retry in this comparison.

The original and corrected game revisions below are product pins. The following records commit is not a different game. Check `ready399.qa` and `accepted399.qa` with SHA-256 from the repo root. Follow [the previous recovery notes](lead-1016-beam.md#verification-and-recovery) for the earlier records. For final push verification use the job log, receipts and the rec340 files after the records tick. No main or force update.

| Run | Encoded visit | Pre-encoding observations |
| --- | --- | --- |
| before J12 | `c092dee38ba42d34b6a3b769bdb32bf42f7d4124623efc924735765b56d258f9` | `8eb29436be5a4282857e9efdfa2f992958e6693af3f4235f7666019c041f5495` |
| before J3 | `fbb81b492b83fdf703bc6e81a8c22d3c2058f8244820b9551299fe93032bef51` | `c1f0cc89e87ebb2ba7995681e43b82fc0108957c9025507894cd9e8e1ed7c1de` |
| before J8 | `e0bee242242358b4f5ed65ee1711bc71532030075f78e13f9deb1e4666c149b0` | `0d0b02220377e04aacdbb41e0f607d0cf5240f99aefa997744f5c3b458b059f4` |
| after J8 | `d44fccc624ac1eb17364c1283b986faf7175e751e608554f78d10b10f6365934` | `a005786677497af91f6ac2b90bc606c849b0e888b41c534924653a6ad20800cd` |
| after J3 | `75f30d3b448515e112444f4fffde5f0add9888b78092ddccb9ac9b4462f1d41e` | `5abaec7bc7c719a2560f9adc2913307549c4a00458b664b1d10dccdbabe71799` |

| Item | Identifier |
| --- | --- |
| Previous records | `a2d77892c9a07fcfaf41edf55ecbc69f4d42b541` |
| Previous records tree | `039a6b40cd2fe3b325b53c0617619bd7629db4f1` |
| Original game | `06c7a543af1f1e006b6d9faf4119502c331e39dc` |
| Original game tree | `b282b297cc523b4ab1e8764d25bb491936085e28` |
| 399coverRead | `c6d35cba85822576c7e77a558594a871c5d2bcac2b9c7746a5c30c5ef988d437` |
| 399coverPair | `6fa00ef51faeb178a2ea31601c3624b04a9ede9b20beaa26ce1abbc1e21454be` |
| early381 visit | `fa6d779b333fa7bc082b64a8f930fc28b68aff0589cd8d6ebc8be29bc1a2a712` |
| watch378-near visit | `3d7d1affb66bfed273fa784109364ab0ab419cce8e15b4245765b03c31ca69b8` |
| Owner | `79a41fa41c08ae959682e977ee090694adef2ed7` |
| Merge | `7a089a16c0e757d29a39eb2f8df902109ee341c2` |
| Game tree | `0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb` |
| VR input | `2e40cef0da7cde91e563dbc47ecaec2d97a5a763` |
| Before package | `547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239` |
| Before script | `46fc70f92f30f12b5419eaf3d5f155cfbea76ce43aa0eb97cc951fba89a83de2` |
| After package | `3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c` |
| After script | `10e3418f5db7b27b37aba8023edca08b25aa6c395a9b2568669b2393f7460196` |
| 399prior | `62d420cee0c6abb450218af557cf3b271c6abf566513a088bf155ce204f08387` |
| 399recordsCheck | `5052e1c763a1f3696e1b46b5d65e25942429edc997ae6f5760bb55fd54c45e73` |
| 399equalCheck | `e2a4d07e7ba6d7401cd1fcbd73c53b4d51cb5d83a52dab0100dac86f6ef2370d` |
| 399sameProof | `5ef47c363b82576b20f842efdbfea63a8c34246dd23b979b37c812da5c61bc72` |
| 399fixedTape | `4ba9a87c174f9cb335c710778a19dd01cc72383fee82030e35492ebb927fe9f9` |
| 399realPairs | `6711d04dc10af932b5b8bd1cf6df1a220f9bfd4cab0c88a94c9ff6ecabe4db0c` |
| 399owner | `fead2e81172ed168b54f1433fe76ec3ce2c68725bb07102d3607d4d101e54d1d` |
| 399lab | `d66560f2ea8e97acfae81ff1dcd59c486814d35eb83fe74f11ef8a08298a23d0` |
| 399xrJ8Before | `0ac0beb7ae2c0d2fdaa0f1a0f9cbc1aa44d9f12aec34c2ae1f5b551d1e5d546e` |
| 399xrJ3Before | `f835cdb3b03d3bb5de03d5a693e5dac7150d3478bc5fe6261732899cda6f5562` |
| 399xrJ12Before | `1c1405c6843da614113f159f508895a40bf277d4090beb4b12d33cb1ef43cc8a` |
| 399originalTick | `6abf7ce035ef3074f1bd8f7dfacd937d5fd285178bdefcfed1b53735d980b02e` |
| 399replayTick | `a103eddd888ae0ebae818553be911f79b6fa2d4f551860d0c02cc917ac826957` |
| 399controls | `b4f69da701ac248a459d86d7633cb1431caa6437682e96f10987a317ba4b4582` |
| 399boundsSeat | `06571ce5b95844f592c44bc8da606dfa5c4d81826f29bc772b1f61bbd7aedc8c` |
| 399handsReady | `0bfb688a20488bbe640125ab54411d9a370142bb41e4afa7c299d310e3b42a27` |
| 399edges | `0321984103d1adeba5eb4bd19f8b302ccac3337d58ab08a4e79c11020f7362d6` |
| 399guardLive | `3e8349999aa2fa35a20500598fca86746611daaa6255d28c74db520ce9c24bc0` |
| 399guards | `c31ca7c84b4595be1748319a1f245065cd6d6f075685254a9bcf848cd33698bf` |
| 399paired | `60b34635bab5ca1802cd328211734f8b8aaa4fca6dd01b2911add620d9890eeb` |
| 399merge | `ebebc45a7c752be1249998e50e0b896f7f636d1fe9d21da6882acb52af6b4edc` |
| 399mergedControls | `a4fbba8ef282a369eeb8f03896159e613ed6b24d0941c9887dd8cc4f6698615a` |
| 399compile | `8c0208af111e6eb7fc0bca70698f95342584b4e7377a94df4f131dadde2c0051` |
| 399film | `b94d59ab994a141e6b73110f7bc723f7ed47676457a80275cdc4edd40235121f` |
| 399smoke | `64dd872cd2b509ed1a63d6ceb134ad1cfa71613eb7c322312837ec83c84ef1a1` |
| 399browserClient | `ea1c45c21ababec525c6d2e654ba0cbaa980bc9c4896550aad6a3973cad18d53` |
| 399xrJ8After | `1a6681f537e523cecb5d65af1c06afba0d1c9b11e50111c2dae297b462900e83` |
| 399xrJ3After | `47072f38b08824d647b4acb82f2b23e22147cdd21c39382ce71884d540c05f98` |
| 399full | `7fdc87fd2ad3392c9744223d39a1570df8d393d12d5c6296d59f06ce8414aea0` |
| 399sheets | `584ae0dc21b56bca73cf46f8f1c2978fed9c2638f2917082f17bf30750e0b65b` |
| 399rebuild | `c5913b12f45157969e35dcd4f014b3d53a2f172f8e23ab2ba062ff0e7a3c374e` |
| 399copyChecked | `fc2616b74a46f6d9f5232ee03599b516b8e2ffd9e1513c3b8e8a5d60d08b29f5` |
| 399sent | `cdfe83160c8863d523c95d64876d318d6c018d1be96e763e569e5937dfa1a1c8` |
| 399delivered | `22dc4cc2125367af1329283d70e802f02b1fa902c330a1939a7c4a8c8caae4dd` |
| 399previewProof | `814097611261cd02725414627d037d09ecc773ac57a8da56e6a3265b7449e7b8` |
| trial399.keys | `29173c39181c677af5564cec449a6d109b6e445f480836c45ec947ad97964893` |
| owner501-399.qa | `2ff25096b069fdbdc1fcbe7fe44acdc0a80f088d5df98a788bfc69a5dec76b31` |
| owner501-399/xr-105-single-part-knobs-source.bundle | `13a9167de8be6306f088fb00a7c735498e9823d70f69f6d62dd9d0ef84243118` |
| packdocs399.json | `3b2f33863a54735f14dc554285b339b581feb00a118bedacdf9d47b6fcdf66cf` |
| share399.json | `fc9941089c7261296b0afc1af1331c356c0ad334c361ea1fa52b850ce3d49595` |
| pairs399.json | `22c4fbdade2e558df0c2ed59f27ddb659ddb75b6c9e9a1153259618d533f7924` |
| checks399-client/shot-0.png | `1267bf714ce6bebb9e2d451e350059e13efbb91fbc210f50684ed5ba3a009e33` |
| trial399/out/determinism.json | `ecf016c9e64976427db9b50be143d898c6b790ac47012cfc62e50aa6613358ad` |
| stall377-low/visit.json.gz | `234e899f3854446a69f3364995257d49a20f7ac74975eb3c7376781486ff4b21` |
| Picture 952 | `818876d634a26d8d3445a66f93a36204c5d3a9db2e3feb67fde76979de88d04c` |
| Picture 952 RGB | `bf56dacee4d3151539d8ced2b87e787c868017a3594213215dc9b9e5cb892f82` |
| Sent 952 | `13c13b69d74edac3d15ec6ff29d421cbc5ad5e16679fc239534356f282302595` |
| Picture 953 | `547b7b559b063ac4425c6813a8565a6e88265bb4f26b478cf1dac2ec4fc4ffad` |
| Picture 953 RGB | `a0e344d1f3eef9d8b0faa4efb73653a6ba2c2635bda6d39686875498a95ecf15` |
| Sent 953 | `de955afdf884f510f4b05530244e7999f254f80634de9ac33c438fbba6f2873c` |
| Picture 954 | `9d17b33bc233844b6ff465ea261c40dd0580e8f2b7d5895637a96b41a8bea653` |
| Picture 954 RGB | `ccd23bb40ef0357a572e474e749d649f06bef8576c955f9e0a3e968073843397` |
| Sent 954 | `49d3cd636a383fa0c1ad06c76c3eee4ab747520279bd400b473aec926485ba4a` |
| Preceding list | `a1b1c539fa23b77d2b0f3252da0c609d88cf7777a8c96e7e54a9dd7262f0cba4` |
| Merge list | `eea69eba0a38950e8f475740fbbe14df22291d3c0721ba16d5363ccf4559f9dc` |
| Picture record | `be53f45e6686abb194e1807adc0cec73a59c2235e437f181fe3fb77fa297a34c` |
| Preview record | `fd1dded419deffdc5b964ae157f7eb7cd96db673d4db3696f545caa47bcc1448` |
| Verification list | `bf6cb470cfbd95b84f67d330ede18cbc7a824c79d8d84e73a8fe458ae6871474` |
