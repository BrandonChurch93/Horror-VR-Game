# Keeping control when a VR controller returns

Dec 19, 2026 · Lead 977 · Rough Phase 5 · [R473](../REQUESTS.md#L947)

MEASURED: A controller coming back with its button still down no longer changes the saved turn mode a second time or puts the camera tablet away. A held trigger through the headset menu no longer starts a night in the tested cases. In each case, releasing the button and pressing again still works. These are observations on an emulated Quest 3, not a physical headset.

Accepted [VR 261](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b3425757d19f58f2aea04aa80298b4999976ed7f) into [the build branch](https://github.com/BrandonChurch93/Horror-VR-Game/commit/04f9a1b55c46163684e590c3e276abbab2e83a3b). Relative to [the previous records](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1a1137301c13b74ca8d7460a27b204a1e28d2627), the only change in that merge is [the VR controller reader](../../src/xr/input.js). No change to the private desktop preview or public deployment.

## What changed

The controller reader now waits until it actually sees the button up. It does that separately for each physical trigger and the two face buttons involved in the board, title and tablet actions. A missing controller cannot report that its button came up. If only the hand position is missing, a connected controller can still report the button. There is no timer and no additional body step before the next press can count.

MEASURED: [the original comparisons](lead-976-controls.md#what-the-player-saw) cover two flashlight assignments, the two triggers and both tablet buttons. I rechecked all twelve archived visits against their compiled builds, including inputs, body state, screen, settings store and captures in both eyes.

| Unwanted action in the tested visits | Night 203 | VR 261 |
| --- | ---: | ---: |
| Changed the selected turn setting again | 4 | 0 |
| Dropped the selected camera feed | 2 | 0 |
| Started a night on returning from the menu | 4 | 0 |

The paired visits had 270 matching display positions. Of 120 captured stereo pairs, 96 matched pixel for pixel and 24 differed. The [comparison](../../tools/lib/held-pair.mjs) checks the expected changed frames as well as the unchanged ones. The identical free-hand office views do not prove identical start times. The night step counter and the flashlight-hand control distinguish them.

## Reading the pictures

MEASURED: All four comparisons use the original stereo frames from the [twelve archived visits](lead-976-controls.md#reproduction-record). The labels sit outside the game image. They identify the action, not an estimate of what the player meant.

- [823](../../deliver/Horror%20VR%20Game%20-%20823%20-%20Right%20trigger%20held%20on%20reconnect%20and%20the%20saved%20turn%20setting%20before%20and%20after%20-%201280x1808.jpg) shows the right trigger with the flashlight on the left. The enlarged row uses the same 320 × 48 region of the left eye four times. Save 9 means “in steps”. Before the change the returning trigger made save 10, “smoothly”. Now it takes a release and another pull to make save 10.
- [824](../../deliver/Horror%20VR%20Game%20-%20824%20-%20Camera%204%20while%20holding%20A%20on%20return%20and%20after%20pressing%20again%20in%20emulated%20VR%20-%201280x2100.jpg) shows both eyes at step 451 with A still down. The old tablet is out of view. The new one still shows Camera 4. The player releases and presses A at step 452. At 475 the tablet is down.
- [825](../../deliver/Horror%20VR%20Game%20-%20825%20-%20Title%20screen%20after%20two%20paused%20frames%20and%20a%20fresh%20left%20trigger%20pull%20in%20emulated%20VR%20-%201280x2100.jpg) shows the same left trigger held through two displays with the headset menu up. The old game has already advanced 60 night steps. The corrected game is still at the title. The last panel is 60 night steps after the new pull.
- [826](../../deliver/Horror%20VR%20Game%20-%20826%20-%20Left%20flashlight%20after%20the%20next%20trigger%20pull%20in%20the%20early%20start%20and%20the%20corrected%20start%20-%201280x1400.jpg) repeats the menu test with the flashlight assigned to the left hand. In the old game the night started early, so the next pull switched the beam off. The corrected game used that pull to start the night. The beam lights the doorway in both eyes. The old night has advanced 120 steps and the corrected night only 60. This compares the same commands, not lighting at the same time.

The [sheet builder](../../tools/lib/held-plates.mjs) reads fixed input tags and checks their state before using them. Full views are at the original scale. The turn value uses 4× nearest-neighbour enlargement. There is no exposure or colour adjustment. JPEG is lossy, so the comparison with the game checks each panel separately. The delivery copies are checked against the decoded exports, not against an uncompressed game surface.

## Independent controls

MEASURED: I used fresh local browser contexts on both compiled revisions. The games ran on Chromium 159.0.8154.6 with SwiftShader and IWER 2.9.2. These are separate from the original twelve held-button visits. Each recording pins the entry script and local file responses, then records inputs and results from the game. It does not assume that an absent controller reports a release.

| Test | What had to stay the same |
| --- | --- |
| Flashlight, each hand | Five controller losses, loss of tracking with live buttons and a headset menu pause. The light changed only on the five deliberate pulls. Input, body light, rendered beam and rule updates agreed with the recorded schedule. |
| Ordinary trigger start | Pulling the flashlight trigger started a single night. Holding it through step 16 left the beam on. The next two pulls switched it off at 17 and on at 32. |
| Office jar, each hand | The other trigger started the game. The player reached the shelf at 187. The grip returned closed without collecting anything. A fresh squeeze at 193 took the jar. Losing the controller and the grip position did not drop it. Opening the grip at 206 dropped it without a throw. |
| Confessional, each hand | The route entered hiding at 1291. A controller coming back with the trigger held left the guard hidden. After release on a display with no body step, one new trigger pull at 1341 worked even with the grip pose missing. Holding it caused no second action. The player was clear at 1417. |
| Change to VR in cover | With no button down, entering VR on the first hidden step preserved the automatic blackout. The body and beam switched off on the next read, the rule state on its next update. |

The [release reader](../../tools/lib/held-release.mjs) checked 18 sessions, 364 display records, 2,178 local responses and 690 recorded rule callbacks. The title test checks individual rule values without subscribing to the callback history. All 16 full stereo flashlight captures matched across the two builds for the corresponding hand. All 28 smaller carry and cover samples matched their partners by eye measurements and RGB digest. The comparison rejected 126 deliberately damaged copies. Running it a second time reproduced the complete record.

## Checks before merging

MEASURED: A mouse click took the desktop client from the title into the Security office. The 1,280 × 720 screenshot shows the beam on the door frame and the lit cast beyond it. This test used Quest graphics in a flat window, two testing callbacks in the local page shell and the unmodified compiled entry. The separate desktop graphics smoke test started the night and walked 3.97 m. The smoke tests and kit gate passed.

MEASURED: The simulations ran 1,500 nights for each of three player profiles, with path searches on demand. The win rates matched the baseline for all three: 4.7% for careless, 54.7% for average and 71.2% for careful. The five Film test frames (0, 45, 123, 240 and 359) matched the prior game in normal order, reversed and on a fresh page. These are rendering checks, not a finished preview.

For the Film and smoke runs only, the isolated package temporarily linked the same 24 high-resolution textures as the control. The extra links were removed and the original package checked again. The test outputs for balance and Film were saved separately and the checkout's original tracked reports restored. No production game files were rewritten for testing.

VR 261 was a direct child of `abbffa38`. The merge retains the complete difference between that parent and records 299, including the previous screenshots. All 17 records paths, modes and object IDs were checked. Compared with records 299, only the controller file changed, with 25 lines added and nine removed. The accepted tree matched the proposed tree. The rejected Lamplighter and Listener trials are not ancestors. Neither the game nor the cut is frozen.

## Reproduction record

MEASURED: [Replay instructions](../../FLOWS.md#controller-return-release-checks). Git revisions and the combined tree use Git IDs. The other values are SHA-256 digests. The last 18 rows identify the original compressed sessions. Match the commands, states and decoded pixels rather than expecting fresh archive or network request order to be identical. The [twelve original visits](lead-976-controls.md#reproduction-record) are unchanged.

| Record | Identifier |
| --- | --- |
| Previous records | `1a1137301c13b74ca8d7460a27b204a1e28d2627` |
| Night 203, control | `5400bff508825e806e128087062881f463700d89` |
| Night 203 package | `e4f53e092845ad3c97a300c7955742d1742a51c118dbc573e7782e4eda857e5a` |
| VR 261, tested | `b3425757d19f58f2aea04aa80298b4999976ed7f` |
| VR 261 package | `7853bec8362f72d015514439de47beea69ff982de0155f30ac97d87092ee1e8b` |
| VR 261 parent | `abbffa3803f9420d7af97463b8dacedada2a67dd` |
| Source bundle | `032c19e48defb8021c7279328f5997d547f30c84b747450bc7ba3cd6664def84` |
| Combined game and records | `04f9a1b55c46163684e590c3e276abbab2e83a3b` |
| Combined tree | `5705b9b4059a4d6916c3c0f33e07d3373e9543f4` |
| Unchanged files | `e322bf5b17d0aff4f47631fb6cc81bb98e529738b4f70e19568b63e2e8f3134d` |
| Night 203 held report | `8a5531aef4bedb5c24c9eb54f7ea75db815ee45207f9dd09dceba6168e8dbc3e` |
| VR 261 held report | `904aa4df9271e7c0e28deeee228588b6136d12b261f9ee5ddcbf4421a6232365` |
| Held comparison | `08d6ec6ecca3a8e063ea2d980f6f058180fbfc753f81f9586f4cac6a60a0bd0a` |
| Release checks | `078e0a230c13c134252d25c4aac7cd0b403248dc38f71b705c4d741c80025050` |
| Comparison pictures | `670d769fa8b3a96f2aefd0a7864a243ec02f7550e01d67f84f597e2ef5268606` |
| Client office | `f5d5fe3083dfdcbd4be7edfd636abd0e54bc6942376d34066f15842f7d185fe1` |
| Balance | `f593fdd14e656c6adeb79bb03991d0d13866e395174ba00925faac58060e6d4f` |
| Film tests | `550fe002fcbeafa1b684b15bf04acb3c91f58472918903a11054a955bf1169d3` |
| torch-203-right | `e075657457d929f74ecf67bbc1fd6db9ab3a81f1cdc79669dce867540452b0a0` |
| torch-261-right | `97ca3eb170aeeaf5440d349434096c90446180f4ad5ec46b056df57870a4279b` |
| torch-203-left | `5656cb59f3117be27358cbe664fd2c3e767bd5abf745fefebe73550b329aea36` |
| torch-261-left | `1cb6713c9369252e0bfc6eab15590380c32d31e2b3290ffdb80e3655358784a4` |
| title-203-right | `1c9255a23650a097308f1e05e303ab01c926adae909790fd83394b4a99c89a5a` |
| title-261-right | `90ad355193028ecff791b493ea52e2f1cecce860dbd936879c3808f690b47137` |
| title-203-left | `331d21554850d628d469d5f9c00aadef5900a64e0cd415a51cece267d318f1b9` |
| title-261-left | `e1e3862cd7122d0a1ab2394eb0c083a48a3595eb611d091f70922820cc6679a0` |
| carry-203-right | `e90a14a8208b0b093d3af0f355ed214c58a1ce7e717ebad013509f0fa9399611` |
| carry-261-right | `79a5944b2a27fcb88d94e69875f1326106529b6cb84bbd215a5d6bebfa6dc2ca` |
| carry-203-left | `0d22b8db354784ee78c23d0189b78dadcece7be301857d9ea34ee46d7c0f88f0` |
| carry-261-left | `1a7f0dd399869ec3f124500d65f8814e6a63758aada8a8103f3d3a847598f517` |
| cover-203-right | `5051f2d06e9620d3e4a7b4717b450c91dd29e968c567762d0f1536f865c0acb3` |
| cover-261-right | `c6f0197f55a87689bb3fd8281b3e9a1fa7b791c408587fdfde95339326e8f3f0` |
| cover-203-left | `0271afda81d71e396db3d7cfc2710fa3acce241aa4e87e1c1b1f03a6d7f443bd` |
| cover-261-left | `92aebfb5702ca1a74a945e71b7f85be07f3ac8067907a181bbad40ad6879b919` |
| hide-203 | `7474149117a4c2ede2b13fced374928345e0271f52d271000f50d15dbbb1488c` |
| hide-261 | `90dab7793c448ece08b8e1f6e74b5937baaf3a92e0ccef860ff0d16464cd0651` |

## Next check

STATED plan: R477 is a player test, not a request for a speculative edit. On the exact tested VR 261 package, start at the title, then move with the sticks. Check the right stick's crouch click while standing and during a short approach. Check clicking the left stick to sprint, keeping it tilted and returning to centre. Keep each physical stick on its own side with either flashlight assignment.

- Compare an uninterrupted hold, a controller that goes missing and comes back held, a missing pose with live buttons, a short headset menu interruption, a released return and a fresh click. Record what the emulator actually reports on each display. Missing data is not a release.
- Match the player route and approach input, not just the final clock. Look for a change of eye height or stance, a different speed or extra movement in the game, and whether the next deliberate click still works. Show the view before the interruption, on return and after the new press. Do not infer the player's motion from a raw button or a flag alone.
- Ask VR for a narrow candidate only after a reproduced gameplay difference. Preserve R472 and R473, tracking fallbacks, grips, triggers, player sight lines, stick movement and the tuning shortcut. Do not start another Lamplighter approach or jaw trial. [The Listener's silhouette](lead-975-ears.md#decision) remains open.

UNKNOWN: controller behaviour, performance and comfort on a physical Quest 3. The browser runs are not a hardware benchmark or a calendar finish estimate.
