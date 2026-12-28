# Holding a VR button through an interruption

Dec 19, 2026 · Lead 976 · Rough Phase 5 · [R473](../REQUESTS.md#L944)

MEASURED: On [Night 203](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5400bff508825e806e128087062881f463700d89), a player can pull a trigger once, lose the controller and get a second change to the saved turn mode when it reconnects. The same problem puts the camera tablet away. Separately, keeping a trigger down through two paused headset frames starts a night without a new pull. These happened in the compiled game in emulation, not just in an input test.

[The previous check](lead-975-ears.md#next-check) asked for the player's result. The four pictures here show the faults before any correction. Night 203 is still the playable revision. VR 261 is a local candidate, not a release.

## What the player saw

MEASURED: I used a clean browser context for every visit, entered VR from the actual title and fixed the head and controller poses. With the flashlight on the right, Y opens Settings and X raises the tablet. With the flashlight on the left, B opens Settings and A raises the tablet. Both triggers select the highlighted row. All four trigger and hand combinations were tested.

| Interruption with the button held | Turn mode on Night 203 | Camera 4 on Night 203 |
| --- | --- | --- |
| None | Stays in steps | Stays up |
| Cannot locate the hand, but buttons still arrive | Stays in steps | Stays up |
| Controller disappears and returns released | Stays in steps until the new pull | Stays up until the next press |
| Controller disappears and returns held | Goes back to smoothly and saves it | Feed goes away, tablet falls |
| Headset menu, one blurred display | Board closes, still at the title | Stays up on return |

### One pull, two saves

The starting value was “smoothly”. With the flashlight on the right the first left trigger pull changed it to “in steps” and made save 9. The controller disappeared from the list. The next display with that same trigger down changed the value back, save 10. Release and pull again made save 11. These are cumulative counts within one test, not a number of user preferences. The displayed text, active setting and browser storage all agreed, including when they were wrong.

In this example 253 pixels changed in the left eye and 254 in the right when the controller returned. The differences were in the value on that row. The [reader](../../tools/lib/held-read.mjs) distinguishes a missing controller from a connected one reporting that its button is up. Neither a null hand pose nor the emulator's private copy of a button is a release.

### The screen and the feed

The tablet was showing the Sculpture court at night step 427. The first step on return, 428, cleared the camera selection. The tablet was still partway up. By 451 its surface had moved down from about 1.568 m to 1.272 m in world height and was no longer visible. The next deliberate press at 452 brought back Camera 4 instead of putting it away. The same thing happened with A on the other hand.

The [check](../../tools/lib/held-check.mjs) follows the player's request, body state, tablet pose, the camera tile, its picture and words, and the view from each eye. It checks the moving surface through the transition, not just the first and last buttons. The player stays still and the flashlight stays lit on these office visits.

### Why two paused frames matter

The [headset loop](../../src/xr/index.js#L265) does not read the controllers while the headset has menu focus. The title checks for a new trigger before it updates the board. The first paused display closes Settings. The second clears the title's memory of the open board. Both paused displays advance the game by zero steps. The returning held trigger can now look like a new pull.

MEASURED: The selection image matched between the one- and two-display tests, including the held glove. After one paused display, the game was at the title. After two, the very first returning step was already step 1 of a night. It reached step 60 before the player let go. This happened with both triggers under both assignments. These are display counts, not a measured menu duration on a headset.

## The isolated correction

The [VR input sampler](../../src/xr/input.js) on the playable branch treated a missing controller like an observed release for these buttons. The local correction tracks the trigger and two face buttons separately on each physical controller. After a disconnect, an unread display or the start of a session, each button needs to be seen up once. An absent controller cannot supply that observation. A present gamepad can supply it even if the hand position is unknown. There is no delay once the player releases.

The change is confined to `src/xr/input.js`. It uses that distinction for selection, the title trigger, Settings, the tablet and camera advance. It leaves the separate flashlight and grip checks, stick movement and turning, stick clicks, the two-button tuning shortcut, the settings store and the headset loop alone. The trial is based directly on [records 298](https://github.com/BrandonChurch93/Horror-VR-Game/commit/abbffa3803f9420d7af97463b8dacedada2a67dd). The rejected Listener and Lamplighter experiments are not part of it.

MEASURED: The isolated package completed the same six emulator visits. These counts describe the scripted examples, not the probability of a controller failing.

| What happened without a fresh press | Night 203 | VR 261 |
| --- | ---: | ---: |
| Extra change to the turn setting on reconnection | 4 of 4 | 0 of 4 |
| Camera 4 dropped on reconnection | 2 of 2 | 0 of 2 |
| Night started after two paused displays | 4 of 4 | 0 of 4 |

With the flashlight in the right hand, the candidate kept “in steps” at save 9 until the player released and pulled again. Only then did “smoothly” become save 10. Both hands matched their own first-pull pictures on return. Each long visit had 22 writes instead of 26. Two extra selections and the two later stick movements needed to restore the initial value account for the difference in each visit.

Camera 4 remained selected at 428 and 451. The next X or A press cleared the feed at 452. The surface was still moving in that display and was out of view at 475. In the two-pause tests the title remained up for the next 60 steps with the trigger down. A single release, with no body step, allowed the very next pull to begin the night. The saved turn selection did not change.

MEASURED: [The paired check](../../tools/lib/held-pair.mjs) aligned 270 displays by command, focus, physical buttons and input step count. Of 120 paired captures, 96 matched exactly and 24 changed in both eyes: eight Settings comparisons, six tablet comparisons and ten title or night comparisons. The last group compares like inputs, not equal time in a night. At night step 60 the two runs agreed on body state, head, rig, rules time and flashlight. One hand was still pressing in the old visit and had let go in the trial, so the glove pictures differ.

I first expected all four final office pictures to differ because the original game was 60 steps ahead. The first check stopped at the free hand. Counting pixels from the saved frames without imposing that expectation showed that the two free-hand pairs matched exactly. The light was on in both games, with the same stationary view. For the other two pairs, the deliberate pull on the flashlight hand switched the light off at step 61 of the night already in progress on Night 203. In VR 261 the same pull started the night with the light on. The check now requires those exact results by hand, including the night steps, the light seen in the room and the rules state. No visit was rerun or altered.

Decision: keep VR 261 separate for the release checks. Neither the gameplay files on build nor the earlier private desktop preview changed.

## Reading the pictures

All four JPGs show Night 203 in an emulated Quest 3. They are not after pictures. Except for the three labelled enlargements, each row uses the two 640 × 640 eyes side by side, with no exposure change. The lettering between rows is not part of the game.

- [819](../../deliver/Horror%20VR%20Game%20-%20819%20-%20Turn%20setting%20changing%20twice%20on%20one%20left%20trigger%20pull%20in%20emulated%20VR%20-%201280x1536.jpg) shows the first selection in both eyes. The three left-eye details enlarge the same 320 × 48 area four times. The small type is soft, but the last word on the selected row changes each time.
- [820](../../deliver/Horror%20VR%20Game%20-%20820%20-%20Camera%204%20dropping%20on%20reconnect%20and%20reopening%20on%20the%20next%20X%20press%20-%201280x2100.jpg) shows Camera 4 at the left hand, the view through the office door once the tablet falls and the feed back after pressing X again. The middle view is after it has settled, not the instant the feed stopped.
- [821](../../deliver/Horror%20VR%20Game%20-%20821%20-%20Camera%204%20with%20A%20held%20after%20losing%20the%20hand%20pose%20or%20the%20controller%20-%201280x2100.jpg) shows the tablet supported in front of the player while the right hand has no pose. It returns to the right hand with the feed intact. The last row shows the different result after losing the controller itself.
- [822](../../deliver/Horror%20VR%20Game%20-%20822%20-%20One%20or%20two%20paused%20frames%20with%20the%20left%20trigger%20held%20in%20Settings%20-%201280x2100.jpg) compares two visits, not three successive frames. The top selection matches in both visits. One paused display leads back to the title and two lead into the office, without a fresh pull.

MEASURED: The [picture recipe](../../tools/lib/held-pictures.mjs) reproduced all four originals. A separate reader decoded the lossless images and checked all 13 placements and the selected frames. I examined each full JPG, full-width sections and a reduced phone view. The four shared copies decode to the same RGB as the originals.

## Checks and limits

MEASURED: Each package got six clean visits in Chromium 159.0.8154.6 with SwiftShader and IWER 2.9.2, seed 83, Quest graphics, sound off. For each package the two full routes and four short visits totalled 270 displays, 120 captured stereo pairs and 726 local requests. Both eyes were read separately. No recorded page errors or outside requests. The screenshots are samples of the displays, not a video or a headset benchmark.

- [The strict check](../../tools/lib/held-audit.mjs) stopped at `left-gone-back row` on the playable release. Its separate witness mode requires that exact build and all three failure signatures. The witness did not pass the correction test.
- Per package, 96 deliberate changes to in-memory copies or expectations had to fail. They included a live controller substituted for a missing one, the wrong trigger on return, and a missing release. The stored records were not changed by those tests.
- The input-only tests were run again from the two Git revisions. The trial passed 26 of 26 requested cases with the assignments reversed as well. Three further cases were observations, not passes. Across 400 scripted sessions, the unrelated outputs matched at 160,000 samples. The six targeted outputs differed at 69,569 samples. These are input samples, not rendered frames.
- The flashlight bench passed 20 of 20 checks on each revision and all 100 runs had the same flashlight flips. The old comparison of everything except the flashlight agreed on only 36 of 100 runs because it also compares the controls under repair. I kept that failure and checked the unrelated fields separately. Two archived R472 visits also passed their original reader. Neither check is a new flashlight visit on this candidate.

UNKNOWN: how often a physical controller drops, what the player feels through a real headset menu and whether the candidate is ready for release. The [next check](#next-check) uses the production game again.

## Reproduction record

MEASURED: [replay commands](../../FLOWS.md#holding-a-vr-button-through-a-controller-interruption). Each production package had 130 files. Only the index and compiled entry differed. The game and parent entries are Git IDs. The other identifiers are SHA-256 values of the original files, including the compressed visits and the separate measurement records. A fresh replay should match the inputs, poses, times and decoded images, not necessarily the archive bytes. The unmerged revision and its bundle remain local.

| Record | Identifier |
| --- | --- |
| Night 203, playable | `5400bff508825e806e128087062881f463700d89` |
| Night 203 package | `e4f53e092845ad3c97a300c7955742d1742a51c118dbc573e7782e4eda857e5a` |
| VR 261, isolated | `b3425757d19f58f2aea04aa80298b4999976ed7f` |
| VR 261 package | `7853bec8362f72d015514439de47beea69ff982de0155f30ac97d87092ee1e8b` |
| Parent of VR 261 | `abbffa3803f9420d7af97463b8dacedada2a67dd` |
| Local bundle | `032c19e48defb8021c7279328f5997d547f30c84b747450bc7ba3cd6664def84` |
| Night 203, right | `09f6eb032432fe84026e51a7beb4ff10c2e1ed186762ae6d8de37b19ce7cb4a9` |
| Night 203, right double | `cfefdf95ba5227f7fab09d2f981116eff736086939f95c1a0dcf4feb8a4b887a` |
| Night 203, right opposite | `03f65d672fa284ec1697f5e0b4b489bef05918656b65e7795e40d8463d0cb2ba` |
| Night 203, left | `0f3a6d98d9bb0efe9568c9c9515995b066bd631a1b2fd0c5d1278b2211676215` |
| Night 203, left double | `f092c708ef6fe3caf013fd81e6745dd8e6549bc0a3f4e91a43f9cbdd9caec0ff` |
| Night 203, left opposite | `e3bcadcf5f09d8de1e91d5cd48200a6d686fd6a622d8c873e711312ffcab8d54` |
| VR 261, right | `b91fb60b183ad1c7b8d828dfc01b4f76c4fb606b896783d3e4b1e5e516f15a57` |
| VR 261, right double | `a7d6b9891856df549e454aa4fb7d0021f6d3e18817ea9bef9093fa31ee49eee8` |
| VR 261, right opposite | `da95af8f3de1035f691df9277454c6671ca5b11e1ce65bbac4a9b13e0b85be5c` |
| VR 261, left | `2b03deda9db9fa04b047ec31b9e0555a80a12ec80180af5de82dd5c86e4e920b` |
| VR 261, left double | `687a0a6abbb467a051d918b55163d29d4f0e2b997f6210ad4d30677429e0a2ee` |
| VR 261, left opposite | `c088b97f76112b9e98e69fd069c7b32d06ea3aa807394faf3c4bc82202165e02` |
| Night 203 report | `8a5531aef4bedb5c24c9eb54f7ea75db815ee45207f9dd09dceba6168e8dbc3e` |
| VR 261 report | `904aa4df9271e7c0e28deeee228588b6136d12b261f9ee5ddcbf4421a6232365` |
| Paired report | `08d6ec6ecca3a8e063ea2d980f6f058180fbfc753f81f9586f4cac6a60a0bd0a` |
| Picture record | `4ac8547defc969539f469c993544d4196dc96287e13e9d7e6c9872037a9038d0` |
| Input bench | `f9f1990d5a89d834cd83a9a121bb423d0574a6839d28023d11c33f5b731c9902` |
| Unrelated input comparison | `41f194bf8671eb2ba2e9754dcb3b4f33b5cbbc6d02de7c6786a9fb2ffd2c1ff3` |
| Flashlight comparison | `8d20223b177280af297f423b768f45fe85f5d40a2224b8e9e7243dc56aa1db54` |

## Next check

Keep [R473](../REQUESTS.md#L945) open until the release tests pass. Reuse these twelve visits and the [two reports and paired comparison](#reproduction-record); do not repeat them for another screenshot. Show the correction from the archived before and after images at the same input and step. Include the displayed turn setting, Camera 4 while held and after the fresh press, and the title after the longer pause. The start test compares equal controller commands, not equal elapsed night time.

- Recheck the exact incoming commit and bundle on the recorded parent. Verify the only change relative to the playable files is [the VR sampler](../../src/xr/input.js). The later records commit must not overwrite it. Keep the rejected Listener lean and the rejected Lamplighter work out.
- Run [the flashlight controls](../../FLOWS.md#returning-to-a-flashlight-without-another-press-lead-964) on the candidate itself, including a normal start with the light hand. Compare both hands with the accepted game. Confirm the fallbacks for the grip and the other trigger. Replaying the archived flashlight results and the input-only tests does not replace this check.
- Run the standard desktop client, balance comparison, film determinism and smoke checks, and the kit gate before accepting. Inspect the desktop result. Verify the merge tree against the tested inputs, then fetch, merge, push only build and verify the remote. If anything fails, keep the change isolated and record the exact failure. No quality or publication change follows.
- The right stick crouch click and the held tuning shortcut are outside this correction. Treat a return while sprinting or crouching as a separate player test. Verify a real effect before asking for more code. [R447](lead-975-ears.md#decision) remains open. No fourth Lamplighter jaw or approach trial.

UNKNOWN: physical Quest 3 behaviour, speed and comfort, and calendar finish. The emulator does not establish any of those. No deployment, sound spend, new score, freeze, review or final render.
