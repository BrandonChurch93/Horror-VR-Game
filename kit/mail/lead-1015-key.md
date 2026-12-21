# R499 · Turning the Antiquities case key

Dec 20, 2026, 9:49:13 PM MT. Rough Phase 5, job 397, lead 1015. MEASURED on [the game merge](https://github.com/BrandonChurch93/Horror-VR-Game/commit/07d79ea88cc83de3125b38fb27ede7410f67080b) and its parent. The only game file changed is [the VR repair handler](../../src/xr/fix.js). No new art, timing, lighting, enemy or sound settings.

Six stationary squeezes used to lock the case. On the same approach they now earn just the first small movement of the key. After that, the hand has to turn it. In the ordinary timing tests, keeping hold, taking it again and using the keyboard between grabs all require the same wrist movement to advance again. The uninterrupted turn that worked in the last build still finishes at 118.75 s.

## What the guard has to do

The [previous route](lead-1014-egress.md) gets the guard out of the cupboard and into Antiquities on foot. The case breaks at 35.75 s. The guard closes the door before trying the key. In the compiled comparison, neither the body nor the left grip moves during the six squeezes. On both runs the hand then pulls away, returns, turns the wrist and checks the tablet. The old game had already finished without the turn.

| Input | Key at rest | Key work | Case fixed at |
| --- | --- | --- | --- |
| Original, six still grips | 90° | 1.5 s | 120 s |
| Changed, six still grips | 18° | 0.25 s | Not fixed |
| Changed, same six then a turn, browser | 90° | 1.5 s | 122.75 s |
| Changed, same six then a turn, no renderer | 90° | 1.5 s | 122.5 s |
| Uninterrupted real turn, both controls | 90° | 1.5 s | 118.75 s |

MEASURED: the 3 s job advances every quarter second of accepted work. The door supplies the first six counts from 115.75 to 117 s. The next six belong to the key. The [moving model](../../src/game/things.js#L603) draws the last part to the end of its travel one rules update before the repair is complete. The visible key covers 90° over 1.5–2.75 s of work, not 1.5–3 s. One count corresponds to 18° of travel. An angle of 90° by itself is not proof of repair. The reader requires the actual completion event, accepted work, sound request and the tablet.

## Which turns count

MEASURED: reject VR 275, ada07cfc659489e7a15380d6a9f1a4a2a867dd34. It stopped the six ordinary stationary squeezes but let a resumed grip advance at 7.25° when the original continuous grip would not advance at 9.75°. E between grips showed the same problem. One unchanged picture lasting 30 body steps could also earn two counts. This proposal was never merged.

STATED by the VR owner: VR 276 accounts for the moving part’s actual range. MEASURED: this was a new direct child of 92a08c042bda38ec3f40d6728d2c34857ef65dac, not a child of VR 275. The handler remembers the net forward turn across grips on this particular J7 fault, capped at the work the game has counted. It uses the model’s 1.5–2.75 s travel range, or 18° per count, not 15°. It credits keyboard progress once and limits any intervening wrist motion to what the key actually travelled. If no new picture reaches the handler for a full rules interval, it can use counted progress instead of the old drawing. A different fault starts with no carried turn. This keeps the first allowance once per job, preserves work done by E and leaves the other knobs and the Storage wheel outside the change.

| Left grip | 0° | 6.75° | 7.25° | 8.75° | 9.75° | 10.25° | 13° |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Continuous | 0 | 0 | 0 | 0 | 0 | 0.25 | 0.25 |
| Retaken | 0 | 0 | 0 | 0 | 0 | 0.25 | 0.25 |
| E in between | 0 | 0 | 0 | 0 | 0 | 0.25 | 0.25 |
| First after E | 0.25 | 0.25 | 0.25 | 0.25 | 0.25 | 0.5 | 0.5 |

Each entry is extra work in seconds from the start of the indicated test, after any work by E. The same controller moved through 0°, 6.75°, 7.25°, 8.75°, 9.75°, 10.25° and 13°. On the changed tree the boundary is bracketed by 9.75° and 10.25° under each of the first three conditions. This is not a measurement of physical controller precision. A first-ever grip after keyboard work, unlike a renewed grip, still gets its initial allowance.

| Steps per pose | Original: one / six | VR 275: one / six | Changed: one / six |
| --- | --- | --- | --- |
| 5 | 1 / 2 | 1 / 1 | 1 / 1 |
| 15 | 2 / 6 | 2 / 1 | 1 / 1 |
| 30 | 2 / 6 | 2 / 2 | 1 / 1 |
| 45 | 3 / 6 | 3 / 3 | 1 / 1 |
| 60 | 4 / 6 | 4 / 4 | 1 / 1 |

These are paired synthetic tests. Each puts a single unchanged controller sample through the given number of movement steps. Each row holds the total time squeezed, time open, starting pose and elapsed time constant between the two patterns. The numbers are key counts, not degrees. The comparison is **within a row**. A cold, capped one-second clock feed produced 59 callbacks. A half-step already accumulated let the capped feed reach 60. Both are now checked, with no change to the game clock.

MEASURED: all 23 named sequences in the [non-rendering controls](../../tools/lib/case-key-controls.mjs) ran on the original, the isolated correction and the merged source. The latter two gave the same results. A separate single grip at 3 and 5 steps per picture still earns one count. An uninterrupted 90° wrist turn retains every rules input from the R498 control. Backwards motion earns nothing. Neither a lost pose nor a lost controller lets a held button claim the key when it returns. A release and deliberate new grip work. The partial-turn, slow, visible-follow and keyboard tests are independent of the compiled pictures.

MEASURED: [both glove assignments](../../tools/lib/case-key-layout.mjs) matched at J7. Four comparisons covered the single hold, six squeezes, the real turn and the turn boundary after releasing the grip. The no-render test selects the light hand through the option reader with the fingers open at the key. It swaps controller positions and action buttons while keeping stick sides. An earlier attempt to exchange hands from the title without altering the route missed the approach. The [cupboard handle can change sides](../../src/xr/way.js#L120); that trial did not reach a comparable key state. This checks either glove at the lock, not the whole walk or physical comfort.

## The last quarter second

MEASURED: the VR owner's initial stand-in test had 79 passes and one failure. In its 0.1 s test the initial squeeze and nine keyboard counts had already fixed the case by step 196 in both versions. The next grip was scheduled only after 255 steps. The failed expectation could not test a retake with work remaining. Preserve it. The amended stand-in report contains 92 pass lines with no failures. STATED by the owner: the product source did not change. These are the owner's logs, not 92 independent tests of the game.

MEASURED in [two separate game sessions without a renderer](../../tools/lib/case-key-last.mjs): after the same first squeeze, four counts from E leave 2.75 s of work and five counts give 3 s. In both cases the model reaches 90°. With four counts, six stationary retakes do nothing, a 9.75° turn still does nothing and 10.25° finishes at 124 s. With five counts, the case is fixed by E at 119.25 s and there is no second grip. Each case has a single completion event.

MEASURED: the first report (397lastPair) incorrectly counted the later fix in the earlier, still-hand row. Its event list stayed live until the test ended. The check at the point of release showed no fix. The retained comparison (397lastSaved) copies the list at release and after the six retakes. Only the earlier event count changed, from one to zero in the four-count test. Both input histories and both completion times match the first run. The game did not change.

STATED by the owner in a stand-in room: reversing 30° while holding the key required more hand travel after taking it again. A hand that stopped at 76° and retook the key without moving did not finish, but continuing the turn did. Keep net motion while held and do not grant the last step for an unmoving hand. Treat the difference between visible travel and actual completion as a feedback issue, not a request to shorten the repair. UNKNOWN: the feel in a headset.

## One late picture

MEASURED: [the frame-spacing check](../../tools/lib/case-key-cadence.mjs) varies where one 30-step gap starts, rather than repeating equally long frames. There are 15 possible offsets after the first count and three fresh sessions at each. Compare six five-step samples with one 30-step sample, and then keep the long sample but split the grip into six. Equal elapsed time, total closed time and total open time. No rendering latency is being measured.

With one simulated half-second gap, the key could reach 36° rather than 18° without a wrist turn. At offset 6 the last picture showed 7.2° and the extra quarter second counted. At offset 7 it showed 8.4° and did not. An additional count occurred at 7 of 15 offsets (steps after the count: 0, 1, 2, 3, 4, 5, 6). No case finished and none of the five extra squeezes increased progress relative to one hold with the same spacing. Keep this separate from regripping and from any real-headset claim.

## Two identical sets of inputs

MEASURED: Chromium 159.0.8154.6, Quest 3 emulation with IWER 2.9.2 on SwiftShader, seed 1, flashlight right, muted. Each local package contained 130 files. The HTML and game script changed; the reader checked the other 118 distinct responses requested by the game. No failed or blocked network request and no page error were recorded. The general game client was a separate startup check with two hooks inserted in that client’s HTML only. It did not produce the case pictures.

- The same 524 pose packets held for 7,519 body steps produced 502 rules updates per visit. The reader matched each against the original control through the door. The first 472 full updates of the two new visits matched. At 118 s the previous build granted the second step for another squeeze; the new build did not.
- All six closed phases total 90 body steps. Grip, rotation, position, light and the closed door are checked. After taking the key again, the wrist is replayed from the original turn. The later five counts occur at 121.5, 121.75, 122, 122.25, 122.75 s. The last of those gives the only fix. The tablet reads “Nothing broken right now.” at 124.5 s. This is the first fault of a night, not dawn.
- MEASURED: the separate game test without a renderer awarded the first five key counts at the same times as the corrected browser visit: 117.5, 121.5, 121.75, 122 and 122.25 s. The sixth differed by one update. The non-rendering test finished at 122.5 s, the browser at 122.75 s. At body step 7351 the two measured wrist magnitudes were 76.0000008141611° and 75.9999993212054° respectively. The first accepted the repair action and the second did not. At step 7365 the browser still showed a 90° key, 2.75 s of work and no completion event. The reason for the difference between the two readings is UNKNOWN. The two compiled visits, not the test without a renderer, supply the pictures.
- Ten paired checkpoints per visit, each a moving stereo image and two inspection draws. At the first two checkpoints the two versions match in both eyes. At step 7245, 2,286 left-eye and 2,330 right-eye pixels differ between versions. At step 7473 the two earlier tablet redraws match each other, but differ from their moving display by 54 pixels on the left and 55 on the right. All three corrected views match those earlier redraws. Only changed views have stored difference images. The first copy check wrongly required two more. We verified both earlier differences, all three newer pixel hashes and the absence of both newer differences. The pictures use the moving display, never a redraw.
- The [negative checks](../../tools/lib/case-key-negative.mjs) rejected 14 deliberately bad observations on the earlier visit and 17 on the corrected one. They change copies in memory, not the saved records. The five Film rows matched the previous accepted test in every rendering order. The stock startup, keyboard walk, scripted night, capture and fault smoke checks passed. The separate desktop client received 119 replies. At step 44, 12:05 AM, the guard was standing still in the Security office with the flashlight on, no prompt, no fault and the tablet down. In the full 1280 × 720 view the warm doorway frames a pale cast and a tall dark stand-in farther to its right.

## What the pictures show

- [947](../../deliver/Horror%20VR%20Game%20-%20947%20-%20Antiquities%20key%20after%20one%20squeeze%20and%20after%20six%20with%20no%20wrist%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): the first squeeze, then six stationary squeezes before and after the change. Steps 7065, 7245, 7245.
- [948](../../deliver/Horror%20VR%20Game%20-%20948%20-%20Turning%20the%20key%20with%20the%20left%20wrist%2C%20green%20signal%20and%20clear%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg): the requested wrist turn, the green completion signal and the empty list. Steps 7321, 7426, 7473.

MEASURED by inspection: In 947, the old green signals and missing prompt contrast with the current red signals and 1.3 s still on the prompt. In 948, the left glove overlaps the lock under red light with 0.5 s remaining. Green signals then stand out against a nearly black case. Camera 1 and the numbered row are visible, but the small tablet print is hard to read even at full width. On a phone the signal change is much clearer than the key or the small text. Both strips use the two full eyes of the moving display, enlarged 2× with no change to exposure. Headings are outside the game picture. The messages, light and controller readings should be read together. Values in degrees come from the moving part, not from guessing an angle from the screenshot. No depiction of a human using a real headset is implied.

STATED scope: [Preview 06](lead-991-night.md#preview-06) is still the latest completed preview. Its 26 s silent desktop night includes flashes around 13–14.5 s. It does not show this correction. No new render of that film or new publication.

## The first flashlight direction

MEASURED, separate R500 following [R440](../REQUESTS.md#L809): one interrupted same-seed control detected six differences in full rules inputs. Five are at index 0: `fh`, `ftall`, `fup`, `fx` and `fy`. At index 131 the two coordinates of one jar landing differ by less than 1e−10 m each. From index 132 on the full input arrays match. Every repair selection agrees, and the reopened job behaves like a fresh one. Keep the jar comparison separate; no claim about its cause.

The [restart test](../../tools/lib/restart-beam.mjs) lets an unmodified night actually end before opening the next seed, comparing the same body against a new one. It uses the game body, rules and session with synthetic hand lights and a no-hand direction control. Both destinations are tested after each row. Results repeated exactly and the separate clean assertion correctly failed on the old hand direction.

| Previous light | Previous end | Time (s) | Next keyboard | Next hand |
| --- | --- | --- | --- | --- |
| Head aim | caught by statue | 389.5 | Fresh | Fresh |
| Hand aimed right | jobs left broken | 719.75 | Old direction | Old direction |
| Hand aimed left | caught by statue | 389.5 | Old direction | Old direction |
| Hand aimed left, off | caught by statue | 461.25 | Old direction | Old direction |

MEASURED: on six of eight restarts, the view before the first movement and the first rules input used the old hand light, even if previously switched off. The first body step already had the correct light. The next two rules inputs and the short event history matched their fresh controls. [Body start](../../src/game/body.js#L94) resets the light switch but does not clear the prior beam and its origin. The [session](../../src/game/session.js#L114) asks for the human state before the next [movement step](../../src/game/session.js#L146). This finding belongs to the night owner, not the XR key change.

UNKNOWN: whether this reaches the display or changes play in the compiled title-to-night path. Next, compare a complete catch or natural timeout and deliberate restart with a fresh instance at the same new seed. Check the pre-step view, first command and two following updates, with either hand and keyboard. The [VR trigger starts the session](../../src/xr/index.js#L268) before it feeds movement steps. Compare a frame with no movement steps against one with a step, since the [earlier control](lead-921-jar-escape.md) found matching post-step views. Preserve a legitimately tracked first pose and recheck the Statue. Do not change the timer or force a result. The current fixture is not a browser reproduction.

## Verification and recovery

Use the [reproduction notes](../../FLOWS.md#the-antiquities-key-after-a-second-grip). Keep the old and new compiled visits, the previous sneaking visit, both owner bundles and isolated sources, both trial inventories, the sealed merge inputs, local checks, untouched films and the picture manifests. Do not overwrite the recordings or edit through a hard link. The earlier copies of inspection JPEGs are recoverable with prints397.mjs and its saved index against the already pushed originals. The inactive index compression is separate from the working Git index. The planned consolidation of loose Git records was not performed.

MEASURED: the branch contains one accepted VR proposal, its merge and the records following it. The tests concern J7, not all 12 jobs or the entire QA gauntlet. QA 14 (Listener timing), QA 16 (visibility) and QA 17 (a human keyboard and mouse night) remain open. Hardware speed, comfort and the private desktop preview’s current revision are UNKNOWN. Use the paired software renderer here; no repeat of the earlier failed transfer. No ElevenLabs use, public deployment, quality round, freeze or final render.

The Git IDs identify commits and trees. The other identifiers are SHA-256 digests of local files, input streams or ordered readings. They pin the checked results; recomputing from them is not a replacement for the saved data.

| Item | Identifier |
| --- | --- |
| Parent | `92a08c042bda38ec3f40d6728d2c34857ef65dac` |
| Parent tree | `02eb842c6f48dd5543d72b383c816e964c3b0b09` |
| Rejected owner proposal | `ada07cfc659489e7a15380d6a9f1a4a2a867dd34` |
| Accepted owner proposal | `b745d315f934080b04e8b295e30d0bc562c75fa4` |
| Merge | `07d79ea88cc83de3125b38fb27ede7410f67080b` |
| Merged tree | `34e9ae10c3f55b9ded783c4ef8cc75f2df5f0084` |
| R498 original visit | `a23d5f44bab42e4dc50600a5bbc47a3054f9a644a8a5445316c7a498de751c97` |
| Game before | `5a361b7c0e15edb5725749595380cab385f6b748` |
| Original game tree | `578780cb7fd2340a0c6a064c8352b0f2829f4577` |
| Controller commands | `b1bb56258cc5d4f2c47344a4e6bf418f007919cf11d04f068ba5e42aacc141a7` |
| Recorder program | `a8066ffa7243c093c18a942c0ec7777654dd9e9d83b258d5342579e38464f57a` |
| Stationary grips | `59ad251bc6f4feba255c317d0498a3417aeabeb4028c8653f7ac1160c6d57cde` |
| before package | `264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f` |
| before script | `5f6d697a0515f39cc3515c2c3ff8a1033ca71431fe8ad2a1935a7b65a9aec2c1` |
| before HTML | `015c0f34ec17025dec5d9669a94de18bc7f3032e693a031a09a62fcb4868d5a7` |
| before visit | `93b7bf6a93038b7e19ac720bda3ecc9c4c891e4d77b1032a3ccc28175ae60a76` |
| before observations | `3559d92f19e6cec098cd88c78cdbe105134783afc6924353c4ff16ff7647a4d3` |
| before eyes | `63e13dcaed45d3416ee5e71f8c3499a4b6f6add3aca2ad7a42f8ddac6302d284` |
| before rules | `2cc8b39022017bf1468380883fbc47f6fb3e0b5114bd34d6bddc9fb3dd82b16e` |
| after package | `12c12764c584463f81165d6fce2aec99c43634d33b6596bf9203bdd44f6fb522` |
| after script | `14695d1de787b1cdd61d579ecdfeb6cd70dc106efdf533c193c2948b85cfb13a` |
| after HTML | `025026f5fabcfc221507683b69f66165de13832756a97da9676046c218d6d9b9` |
| after visit | `9257c9fc55cedbf5b981417d4a18d84db95b2d6ac5da34304e3fafc99abefb00` |
| after observations | `29c1af4df85fd7ae0da7b9d816480e2e34990d711aa8778747787e5ba2773d00` |
| after eyes | `3ace31441e68e0e85aad1db36c8ba09f14e5b4fe32743460400a70ff0c4c4fcb` |
| after rules | `b748dc9537b5fd7d325f14bf89bbe206104c634b78338caae3bb421292656549` |
| Original controls | `65087aa23b8993078048f1c89cf409240ceb236d8b96d73e6081d165cac2f946` |
| Corrected controls | `7698801c7f284b7c6e291bcdf6929039080b66d7a3424911cc925988cfa06b93` |
| Continuous turn | `7675dab2f0f98facdc4db213cb5812027ac7bdf6fb5b7866cc05045ff3a5d21e` |
| Interrupted restart delta | `303a41d1923b409b2d9ac791093f27a0db6d1d58c9df3d51b2b6e0a8ece48d74` |
| Roles before | `fdbd8cd59c7e4d50ecfd58748efe93cb5d16c4aa6103e37c8ab68e204642de24` |
| Roles after | `006346dbb18773b3bb0c3ef669a6934e139453c7ba5728dcc308033c04a044c2` |
| Grouped first | `f02595b0edd2571144f0b774dc2edfdcf2bc3ae84e7b49ec5b92e85232f8efe6` |
| Grouped rejected | `fb6f6a7b151a6c463bb80e29cc4b6b7c1949335b7c44508576c468201a134c49` |
| Grouped changed | `5c54f0e247faff689f06434636f7af85ac7e9d92391d4d5772ae9eb66d0feb9b` |
| Completed-night restart test | `af8fa1ab64c3a003ccb7605e4cb867dc043630f745ff9bd43ed0d7b13953c80b` |
| Last count: hand or E | `3a47f5e061b744d0f5aefe811332bee4cfadf131dc75c9e42692d5fb1fa7fadb` |
| First-frame offset sweep | `c8b5dfaab19bd4e8e6fec3bae7a3e4a860cec6cf5aec3ac521bf5986a40f0e38` |
| 397lastPlan | `104fff4523382cdc10ce32b81402ae0808dac6ac191ef3f705bddc602099c486` |
| 397noteVR | `3652cd43b71801e6242dc4c9479c3c4c885e2f4393cfadd387a4f38bc52e8ac0` |
| 397lastPair | `44e6556ebbcf110611204a6ed95525a4a384037d5b61419d24f92f3dcc1cb239` |
| 397lastSaved | `9db959ea2c52403841c80edc6d5bebb4a2fbda1598fcd53754a946ad2bc0ba81` |
| 397offsets | `be37a03c349b9f048a1733d3d7501bae438440ed848d6f4a037698e7bcd958ea` |
| 397lateEdge | `314d039531a23798c4549fda0ee1bf267966a7ea83a488bd48318fdab5051c8d` |
| 397tabletRead | `7230e836d73b625329ff17f7dd18210b87cc779e2b276458ae8ce3692c9d79e1` |
| 397copyChecked | `58ed5366eac15e0f97f0c52592f6402b40feb450e1ca403dbf6f54bf0811ac01` |
| owner499-397b/vr-276-key-regrip-check-first.txt | `410fadeeadc5b1fc5bd89e84c81beeace1090ecaa587a2fb7a07c2bab13daa43` |
| owner499-397b/vr-276-key-regrip-check.mjs | `be9868b453e4eacee054e4d1b6fad4ec366c56f9d78aea42c5879318b73f3168` |
| owner499-397c/vr-276-key-regrip-check.mjs | `7d87e60f30c8796a4b86f442abf32b4a9a838fb1b4b350a4b6c0d59d2adf42ff` |
| owner499-397c/vr-276-key-regrip-check.txt | `35b5763213c46174c6f1ad889c5ac219e3ccc09cf76b1cc9086874daafb0c84d` |
| owner499-397c/vr-builder-276-j7-key-regrip.md | `fb606aa66debffd34265d3c030d9e115155d1dae546ddee65decbc11f64b27a8` |
| 397prior | `7832c11e8decb310ac14aec02a15cbb0aab47e55e34039cd11dde3c268fa3809` |
| 397plan | `bf2913a717aa4c02e676647a34913faf98214250f4638610502ebd798f35abf4` |
| 397xrKeyBefore | `cbd31c384822b2a60c5cac8492620efad4a5f13f6d72252e1117fe3cd3b32a21` |
| 397readBefore | `071c28198c8b54804200428e3bbd8958fe0416d9f2252c244866bc6eb3e1424a` |
| 397referenceInputs | `ea9bee42d5379b908751ec448584bc097e88a8310f5d897322c8d7b0b4409357` |
| 397edgeBase | `205fc458978357c4facb435f28cb48c06a49e220388d4e53c1d7efd29cce419c` |
| 397edgeFirst | `31a695f1ae532774b004e7b9d8f8288f63c77406f49f05b4a42878447bebace4` |
| 397beamStart | `1f917742f9112987b3a2da3a43ac8dd8f18d50aa78864e3503ab31ab8e788e74` |
| 397beamControl | `f6a0874b1415dc7479d0bc2273433cdf76f43de5395da454fe458b614e445908` |
| 397rolesBefore | `b9ff9d8b3c3d8570d0a6aa7d45d9766db645f427ea8ab0f69730dfcc1b371469` |
| 397firstInput | `37f7eddcc91c4820fb3c79680f94024e72dc77fb0cf6e692c9929e3a893d31c4` |
| 397owner | `7f9e44dee301e9aa37df8e9f26ed382da3059864d398b6ef1387ed2066831c8e` |
| 397lab | `d5a2826c0a0bbbc044d1912419128ecc15592f0dcb0012c80ab886bacca1c848` |
| 397ownerB | `bb7a58030884d1aff08b84b4772b3882505d43245dcf42ec2b59b10ac0e4b72f` |
| 397labB | `95da5e43988be7ebcca48844217872953eaa0c20993329c01633bd6f0ebdf443` |
| 397controlsB | `4ea4dd98b69846e66220e4ca78995bbad235b091032da933765b9ceca8a7877d` |
| 397paired | `a98951f44d9a023c1864bd6123331353e57568b5d9dc8b624d5fbc5acb680beb` |
| 397merge | `c24d098a0886545b38ccecc25f604ada76ff8fe94c810e5cedb56bc6fa7ec4ce` |
| 397mergedControls | `49cecb70995706172cf8ffa7632dd1ad8af2968f49cef11ccea7beb3f71b014d` |
| 397compile | `f133705538fa123b9df1b6a2b4611990ecf6e1be01e9396876b860743e18a3de` |
| 397film | `0121a9b8933431fc2e4468f9f28cb9461e758734db22f6317b30e2f2e307f8d2` |
| 397smoke | `aeb30eb12b23dd3bd6319dfc61889d1a0b2072d4a20aa882eaa4e7626e998f9c` |
| 397browserClient | `ec44c79438213b4eb349f43bf476e880f64f7a98fc5a6b960e2f6fbe810a7cb8` |
| 397xrKeyAfter | `9af012b5a40aaa96ea2a29663fb748d219c5b9faeb85ef4d991cb6259fb68e10` |
| 397full | `a33b59b260f51a8b1a503acc8136ac281d9e5a5e92e90f5c0acaa1a96bdc3366` |
| 397matched | `0dc67c9bc6cd1cafbff7086b23dfc800dd540960ad73979daf4187c0c8e392a0` |
| 397rejected | `1b9cf5645229dd18513435cabee6b600a5816db5a5795f690bf9864f3556cc57` |
| 397rebuild | `7423f9e27db8d5db56e318f7827d8e191f8231eb9f203b9e170de6db856cd018` |
| 397sent | `c7c1b8ce49bc736fc1b105cb631e78f57609cbe69d0948a6585da20eba69351f` |
| 397delivered | `0928b5ab5f33a86bc5b5b4d3eb4b48a31771b701e1a597df48b37bfe713b52c8` |
| 397previewProof | `d8c42e9c052e5ef7c65e49ec054430724cac685c4715bb44a27d11d2d79e7a09` |
| trial397.keys | `1eea6f8fd2f4951278199db676ed405324081cb7179e91304b310c04a987fab3` |
| trial397b.keys | `48f4ad38e1537a50c9b0a6215e28a7f4163e5f03ecc46d9311c34778254a3947` |
| owner499-397.qa | `047043caf6c19b89a233c750606328d78e54e647b7b54ca8709f89adea6742c5` |
| owner499-397b.qa | `6c9b3c8b4bfbc6faf62ecfc82310c1fd2d7270edc6fa247ad07f9f16e071b707` |
| packdocs397.json | `322865b84972a516472437de6f98e1962f441a3fb44f0cd2a38b913b5fd7185f` |
| Picture 947 | `9d0b7625f1f491f6fa3a53c6c7369057e314cd210d3ae8148e323180beff2516` |
| Picture 947 RGB | `2ba4e4c6ce513fa2a7446a902e4d8fa251a4b3aeb15645baa135c4a1a5e9f770` |
| Sent 947 | `8c4d914ca36fdfcb8bda63d67dd292b49caa967e2ffca7f0cb2077b2f4d543e4` |
| Picture 948 | `e509715006c84e6328d82a0f4d786fb269ad4a265794228ffcf7140a8ad10f91` |
| Picture 948 RGB | `d067a57edddb33b2a77556a5cba25d883413be4fe1186a1010a77e228cc6bbe6` |
| Sent 948 | `f94b6793198756a254c255fc9dc4ee6dff0d460c412795e3bc961234c4a86ec0` |
| Inspection copies | `d49e048e1568cb681cf075e6f9d4579e680a74d9351a8e1d048940db4fa4a53c` |
| Scratch indexes | `ccef6998f20924e0af3d84aa85066be1db41984a2febfca68e5b0d09e14c4a5a` |
| Preceding list | `ce2c96df8bd2a5bbb4ac0e80db29c7d90a9c8b7d4ad037b9dce53af7bfcb5751` |
| Merge list | `2f89894a43bc480e8bb4be893cbcd846a6350e71e1b49e87dea0649662dc8f01` |
| Picture record | `b007de7edc34c2b7708a3119f7a629b6d509205e94a7197cc4646f0f6d2e3e74` |
| Preview record | `0deacf1c1d4b135314ccf472bab71fb58922d94dc4e7dc77c431e013dc64f4c2` |
| Verification list | `d834d2e10fd5713799747489340dc500f1610b1871ca29881607382ef9067e64` |
