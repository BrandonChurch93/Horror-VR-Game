# Keeping a crouch when a controller returns

Dec 19, 2026 · Lead 980 · Rough Phase 5 · [R477](../REQUESTS.md#L954)

MEASURED: With the right stick held down, the guard now stays low when the controller returns. With the left stick held down after a sprint has ended, the guard keeps walking instead of running again. Release and click once to stand or sprint. The result was the same with the flashlight in either hand in an emulated Quest 3.

[VR 262](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1ab14c94985096b6dee5687749739d462f3de04c) is in [the build branch](https://github.com/BrandonChurch93/Horror-VR-Game/commit/15f00a5f94c1a7588fda6a97cf7c2b81b681e537). Compared with [the previous save](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8794b1f8d922fe649094b52f2ffa2ef104ce970e), only the [controller reader](../../src/xr/input.js) changed in the merge. The newer test and project records all survived. The earlier private desktop preview has not been updated.

## Why the change matters

Standing up can expose the guard. Starting a sprint also changes the footsteps the rules ask for. In the [recorded approach to a cast](lead-979-return.md#the-same-walk-in-both-games), reconnecting turned a 0.25 m sneak into a 0.50 m walk in a quarter second. A separate reconnect turned a 0.50 m walk into a 1.00 m sprint. The corrected game kept the slower pace in both cases. These measurements are travel at the feet, not how far the camera moved.

MEASURED: I verified the [saved stick comparison](lead-979-return.md#checks-behind-the-comparison) again. The two hand settings reproduced eight unwanted stance changes and four unwanted sprints on reconnect in VR 261. A click made while the headset menu was open also caused two unwanted changes of each kind. All four counts were zero in VR 262. The same tests still registered deliberate clicks. These are counts from scripted interruptions, not an estimate of how often controllers fail.

Each stick must report a release after its controller vanishes or the headset menu interrupts input. A missing controller is not a release. Tracking can also lose the hand's position while the buttons are still available. The game keeps reading those buttons. The fix does not delay steering or end a sprint that was already under way when the menu opened.

## Reading the pictures

MEASURED: The [sheet builder](../../tools/lib/stick-release-sheets.mjs) used nine complete pairs of eye images from four of the new visits, without cropping or brightening. Each view is 1280 × 640, both eyes together. Labels sit outside the game image.

- [835](../../deliver/Horror%20VR%20Game%20-%20835%20-%20Right%20trigger%20in%20Settings%20and%20a%20deliberate%20new%20start%20in%20emulated%20VR%20-%201280x2100.jpg) · With the flashlight on the right, the right trigger selects snap turn. Two displays pass behind the headset menu. The title is still up on return. Only a release and new pull begin Night 1.
- [836](../../deliver/Horror%20VR%20Game%20-%20836%20-%20Camera%204%20through%20the%20headset%20menu%20and%20a%20fresh%20press%20of%20A%20in%20emulated%20VR%20-%201280x2100.jpg) · With the flashlight on the left, A on the right controller raises the tablet. Camera 4 is still visible after the menu. Pressing A again puts it away.
- [837](../../deliver/Horror%20VR%20Game%20-%20837%20-%20Flashlight%20after%20reconnecting%20and%20after%20a%20new%20pull%20with%20either%20hand%20in%20emulated%20VR%20-%201280x2100.jpg) · A held right trigger returns to a dark office. The next pull lights the doorway. The last panel shows the matching test with the flashlight on the left. It is a separate visit, not a hand swap in play.

I checked each JPG at full width and at phone width. I compared each panel with its own saved image before sharing and checked that the delivered copies decoded to exactly the same pixels as the exports afterwards.

## Checks on the other controls

MEASURED: I matched 15 new local browser visits on VR 262 to 15 saved visits on the working VR 261 game. I did not use the older trigger failure as the control. These are separate from the stick visits. Each build contributed 452 display records and 1,815 verified local responses. The comparison ran on Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader, with the sound off.

| Test | What happened in both games |
| --- | --- |
| Settings and tablet | The active turn mode, written setting and visible board agreed. No extra selection, unintended night or dropped feed. Holding the button through a menu pause did not lower Camera 4. |
| Flashlight | Both hands switched the light at the same five deliberate pulls, including a pull while only the hand position was missing. A controller returning with the trigger held did not switch it. |
| Ordinary start | Starting on the light trigger kept the beam on through step 16. The next two pulls switched it off at 17 and back on at 32. |
| Security office jar | A closed grip on return did not take the jar. A fresh squeeze took it at 193. Tracking loss did not drop it. Opening the grip at 206 dropped it without throwing. |
| Paintings confessional | The guard stayed hidden on a held return. A fresh trigger pull at 1341 requested one exit. The guard was clear at 1417. |
| Changing to VR at entry | The flashlight still went out automatically. The body, beam and rules followed the same sequence. |

The [comparison](../../tools/lib/stick-equivalence.mjs) checked the commands, timing, actions, game state and responses, not just the last frame. It compared 128 complete stereo images per game by decoded RGB bytes. For 14 smaller carry and cover observations only the image digests and eye measurements were retained. Those are not full photographs. The checker also had to reject a deliberately incorrect start, grip, exit or light result in each of the seven smaller records per build.

## Desktop, balance and Film checks

MEASURED: The [saved keyboard visits](lead-979-return.md#separate-desktop-check) still matched, including the two pictures of releasing C and sneaking upright. The separate mouse check started a night in the Security office. I verified that recording rather than repeating the same click. The new browser smoke test started the night, walked 3.97 m, ran autopilot and opened a Film frame. The stand-in checks and the ten seeded fault tests passed.

MEASURED: At 1,500 simulated nights per profile, the win rates matched both VR 261 and Round 15. They were 4.7% for careless, 54.7% for average and 71.2% for careful. These simulations test the rules, not human reaction times. The five 960 × 540 Sculpture court frames, 0, 45, 123, 240 and 359, matched VR 261 in normal order, reverse order and on a fresh page. This was a repeatability test, not a new trailer render.

The kit check passed on the recorded build and on the merge. The candidate had a different parent from the latest build. Comparing the two trees preserved all 25 newer paths and changed only the one game file.

## Reproduction record

MEASURED: [Check and capture instructions](../../FLOWS.md#checking-the-other-controls-after-the-stick-fix). The first five identifiers are Git objects. The rest are SHA-256 digests. The per-visit hashes identify the original compressed recordings. A new recording can differ in request order. Compare actions and decoded pictures, not the order of network replies.

| Record | Identifier |
| --- | --- |
| Previous build, records 302 | `8794b1f8d922fe649094b52f2ffa2ef104ce970e` |
| VR 261 | `b3425757d19f58f2aea04aa80298b4999976ed7f` |
| VR 262 | `1ab14c94985096b6dee5687749739d462f3de04c` |
| Merge | `15f00a5f94c1a7588fda6a97cf7c2b81b681e537` |
| Merged tree | `ecb1628c247f72fbb8108baa0095d1465b318b90` |
| VR 261 manifest | `7853bec8362f72d015514439de47beea69ff982de0155f30ac97d87092ee1e8b` |
| VR 262 manifest | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| VR 262 entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| Companion files | `e322bf5b17d0aff4f47631fb6cc81bb98e529738b4f70e19568b63e2e8f3134d` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Original stick fault | `e8e095767822c9723a3b25a9e2680f7d3ee42b963af76ccd4b6c418f6ae62ebc` |
| Corrected stick routes | `145de7d1c7be1c500acf67a87c29c76555deac8dc4284beeddf9ea2162e9416a` |
| Paired stick comparison | `ab1cbc2c48b9d12ac937ffa66119c8fb4112dbc22d5e385f41bd0a88b268942c` |
| Keyboard comparison | `4b33ddcba64aa12ddc9842293a2efbf528d123e46d8da3845e158991e89df146` |
| Mouse start | `bf524436ad7f81ef3fb8ca49256caf5a2422fe5e008fb2b0b459d2baff4d9743` |
| VR 261 button controls | `904aa4df9271e7c0e28deeee228588b6136d12b261f9ee5ddcbf4421a6232365` |
| VR 261 release controls | `078e0a230c13c134252d25c4aac7cd0b403248dc38f71b705c4d741c80025050` |
| VR 262 button check | `e5124f2cfa5531333e414fcc221fc0336ad30c3ffa17da5230a0cc4031832255` |
| All action pairs | `7ecb5d017e02536d880fef4c475b6dff7b9e3741762bf4c9150e7663b069b4f0` |
| Picture record | `f8c5a70df393c56b257a4c2d233357bfdb799a69b82db7f9b921640c264dd59b` |
| Balance | `6d8a972552a93039808f514ffd8527303591f5a7658daf92ea3bd7cddd20cac7` |
| Film test frames | `65b92d7c301985e5c4b9600e0bd6d4b8790426b6d8f776339a0eb06f0c86aeb2` |

The hand in the visit name is the flashlight hand. The other hand operates the jar and the exit trigger.

| Visit | VR 261 control | VR 262 test |
| --- | --- | --- |
| held-right | `b91fb60b183ad1c7b8d828dfc01b4f76c4fb606b896783d3e4b1e5e516f15a57` | `64542722b60b3b073bb8684bb66c94660986fda37274b6a6ad43d8d495e18bed` |
| held-right-double | `a7d6b9891856df549e454aa4fb7d0021f6d3e18817ea9bef9093fa31ee49eee8` | `67265a7cfbe7eb345ab5429cde015b9c40d194084f4ea6418af562872cf967ad` |
| held-right-opposite | `da95af8f3de1035f691df9277454c6671ca5b11e1ce65bbac4a9b13e0b85be5c` | `7e9c0533d6630a5183fec617ebcdd6d53515729ce44e221ab64d200292b037b5` |
| held-left | `2b03deda9db9fa04b047ec31b9e0555a80a12ec80180af5de82dd5c86e4e920b` | `54c926fc4ae542e7e70110577df7a0bf4d87c7fcee86a5bdd0f52ae4acfc04bd` |
| held-left-double | `687a0a6abbb467a051d918b55163d29d4f0e2b997f6210ad4d30677429e0a2ee` | `a492cd591dc7280a19382098e208fc150b2aeb55a1f6b9bfb75a90bc5e952d53` |
| held-left-opposite | `c088b97f76112b9e98e69fd069c7b32d06ea3aa807394faf3c4bc82202165e02` | `91972dce0d68d5e738b935815512ece035ed3f5ff191e411589a3aae516e86e6` |
| torch-right | `97ca3eb170aeeaf5440d349434096c90446180f4ad5ec46b056df57870a4279b` | `e4cf1848368a6b1fc39e22d5f1bc7e83fd70b171a2f784c8c92d4a22bb0c3ee0` |
| torch-left | `1cb6713c9369252e0bfc6eab15590380c32d31e2b3290ffdb80e3655358784a4` | `833ee0bc883906de68a2987fd16cb2997580827e0b8606ec6b68efeadc400ce4` |
| title-right | `90ad355193028ecff791b493ea52e2f1cecce860dbd936879c3808f690b47137` | `0d98f0d7e0a578a60ef3fe587f22289570ad381f0ff263b808a29355b128f1df` |
| title-left | `e1e3862cd7122d0a1ab2394eb0c083a48a3595eb611d091f70922820cc6679a0` | `42c59cc8867adddb12db8c3ce9ea503282094d053e034489ff8fa77f6094aea3` |
| carry-right | `79a5944b2a27fcb88d94e69875f1326106529b6cb84bbd215a5d6bebfa6dc2ca` | `324c556e4e23ddff478860de772a43b7dcbf3e76d03c4121e1d2df9f8f64d0f0` |
| carry-left | `1a7f0dd399869ec3f124500d65f8814e6a63758aada8a8103f3d3a847598f517` | `d8bed4079a083ca54ff2c5ea4d81e427833a009719f5f0abc34cd552cb77de22` |
| cover-right | `c6f0197f55a87689bb3fd8281b3e9a1fa7b791c408587fdfde95339326e8f3f0` | `f2b80204c4f985074e894156a419cdeea1da39d350eb2a10ad314de65d71fa7f` |
| cover-left | `92aebfb5702ca1a74a945e71b7f85be07f3ac8067907a181bbad40ad6879b919` | `7ff194534506a00ef497604cb0b25e8ea86e8d716b22595080a0a827a4dbff2f` |
| hide | `90dab7793c448ece08b8e1f6e74b5937baaf3a92e0ccef860ff0d16464cd0651` | `236c76a75ad8fe037fb6387be150b88ce061c2ac7b619434003b268a803fef4e` |

## Next check

MEASURED on [the earlier locker recordings](lead-954-hinge.md#attached-comparisons), not on VR 262: light lettering crosses the amber handle on both lines. The overlap is at the start of the instructions with the left hand and at the end with the right. It is not just the black stroke around the text.

I checked the two original lossless images at step 441, one millimetre short of the exit. I projected the eight corners of the drawn box using each eye's recorded view and lens. I counted a pixel only if its entire square was inside the projected outline. The plain handle was RGB (230, 162, 60). A black outline cannot raise the blue channel above 60. The table counts only pixels above that value, not every pixel touched by the lettering.

| Hand on the bar | Left eye, first / second line | Right eye, first / second line |
| --- | --- | --- |
| Left | 14 / 10 | 22 / 22 |
| Right | 32 / 15 | 25 / 7 |

These are conservative counts on the archived game 89024068, not measures of reading comfort or proof that the current game has the same fault. The [earlier paired report](lead-954-hinge.md) authenticates each visit and the visits identify the PNG and decoded RGB hashes.

MEASURED on those same older recordings: the hand moved 149 mm on step 441 and reached 152 mm on 442. The bar stopped at its 150 mm limit. The exit was requested only on the latter step. That test crossed the threshold; the hand was not placed exactly on it.

STATED plan: use the accepted game at seed 1, H22. Follow the [same stick walk](../../FLOWS.md#catching-a-moving-locker-handle-lead-954) to the middle office locker. Check each eye at rest, during the approach, at each 30 mm increment through 120 mm and at steps 441 and 442. Record the prompt and handle together, including the [instruction texture](../../src/xr/words.js) or a matching no-text control, before changing anything.

Preserve the hand-specific wording, the view out of hiding, normal locomotion, the grip boundaries and the one deliberate exit. Keep the separate problems of entering cover while walking with a closed grip and the gallery obstruction open. No new Lamplighter approach or jaw trial.

UNKNOWN: readability, tracking, comfort and frame rate on a physical Quest 3. No deployment, quality restart, paid sound or final render follows from this merge.
