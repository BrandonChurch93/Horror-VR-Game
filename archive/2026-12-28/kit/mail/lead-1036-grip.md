# When a glove loses the PA handle

Dec 21, 2026, lead 1036. Rough Phase 5, R535, with the R534 test page correction for Phase 2. MEASURED in two local compiled builds. The earlier game is c61be2803b33afff7da183d275ba736f3f374616. The combined game is 1627d50ad687c403fc32c94c283d03b860a97338. All controller observations are Quest 3 emulation, not a physical headset test.

## The cupboard door

On [the earlier visit](lead-964-return.md#the-pa-grip-is-still-held) the glove could drop below the pull without letting go. Here the test continues the motion. Start at the title on seed 54. The PA breaks at 29 s. Follow the same 117.9 m route from the Security office, including 2,664 recorded body inputs before entering VR. The approach uses the game's normal movement, not a teleport or a forced alarm. Only the last approach and work at the cupboard use emulated controllers. Put the flashlight in the other hand for each trial.

MEASURED: take the middle of the handle. Keep squeezing. Move the left hand down, or the right hand up. At 119 mm the door is still held. At 121 mm the new game lets go. Continue to 199 mm and trace the full arc. At step 2806 (46.75 s), both old visits have opened the door, earning four quarter seconds despite the misplaced hand. With the same controller requests, each new visit has earned zero and the door is still shut. Sweeping again at the correct height without opening the glove still earns nothing.

Open the glove, squeeze on the pull, hold still for a second, swing halfway and release. The game keeps 0.5 s of work through the interruption and a second of holding still after re-gripping. Finish the swing, release the door and take the plug. Pull it straight out in four 30 mm increments. At 60 mm the total is 1.5 of 2 seconds. The fault clears at 52.5 s. The sample at 53 s shows the green signal, with no part held. The timing table is identical for both new visits. Takes and releases are recorded counters, not guesses from the pictures.

| Sample | Body step | Night (s) | Work (s) | Takes | Releases |
| --- | ---: | ---: | ---: | ---: | ---: |
| centre | 2732 | 45.5 | 0 | 1 | 0 |
| near | 2735 | 45.5 | 0 | 1 | 0 |
| beyond | 2738 | 45.5 | 0 | 1 | 1 |
| edge | 2746 | 45.75 | 0 | 1 | 1 |
| miss1 | 2761 | 46 | 0 | 1 | 1 |
| miss2 | 2776 | 46.25 | 0 | 1 | 1 |
| miss3 | 2791 | 46.5 | 0 | 1 | 1 |
| miss4 | 2806 | 46.75 | 0 | 1 | 1 |
| return | 2821 | 47 | 0 | 1 | 1 |
| closed1 | 2836 | 47.25 | 0 | 1 | 1 |
| closed2 | 2851 | 47.5 | 0 | 1 | 1 |
| closed3 | 2866 | 47.75 | 0 | 1 | 1 |
| closed4 | 2881 | 48 | 0 | 1 | 1 |
| release | 2896 | 48.25 | 0 | 1 | 1 |
| retake | 2897 | 48.25 | 0 | 2 | 1 |
| wait | 2957 | 49.25 | 0 | 2 | 1 |
| swing1 | 2972 | 49.5 | 0.25 | 2 | 1 |
| swing2 | 2987 | 49.75 | 0.5 | 2 | 1 |
| letgo | 3002 | 50 | 0.5 | 2 | 2 |
| resume | 3003 | 50 | 0.5 | 3 | 2 |
| still | 3063 | 51 | 0.5 | 3 | 2 |
| swing3 | 3078 | 51.25 | 0.75 | 3 | 2 |
| swing4 | 3093 | 51.5 | 1 | 3 | 2 |
| drop | 3097 | 51.5 | 1 | 3 | 3 |
| open | 3103 | 51.5 | 1 | 3 | 3 |
| socket | 3104 | 51.5 | 1 | 3 | 3 |
| pull1 | 3119 | 51.75 | 1.25 | 3 | 3 |
| pull2 | 3134 | 52 | 1.5 | 3 | 3 |
| pull3 | 3149 | 52.25 | 1.75 | 3 | 3 |
| pull4 | 3164 | 52.5 | 2 | 3 | 3 |
| green | 3194 | 53 | 2 | 3 | 3 |

[The grip change](../../src/xr/fix.js) checks height on the temporary cupboard door alone. It uses the existing 120 mm reach to take a grip as its upper and lower limit for keeping that grip. The existing 200 mm distance from the remaining path still applies, including sideways. It does not make the handle easier to take. The [separate rule checks](../../tools/xrgrip.mjs) include both signs at 119.9 and 120.1 mm, a dip during the turn, and thirteen unchanged walks. The sampled path can matter near 200 mm: these are results for the recorded movements, not a claim that every sweep at 199 mm used to succeed.

## What happens on reload

MEASURED: in [the private test package](../../tools/lib/private-preview.mjs) only, a successful preference change now says “Settings reset when you reload or close this tab.” It used to say “Kept in this browser for the next visit.” The temporary store has not become permanent. The [board](../../src/xr/settings.js) and [Quest guide](../../src/xr/HOW-TO-PLAY-IN-VR.md) now agree. The test page does not get a new permission, storage API or network service.

| Local game | What the guard did | Result after reloading and entering VR |
| --- | --- | --- |
| Earlier test page | Picked left. Night 2 kept it, but the board promised another visit. | Right. No retained setting. |
| Current test page | Picked left. The reload warning stayed visible with the seated help. The left trigger worked in the office on Night 2. | Right. The board warns about reloads. |
| Normal game | Picked left and allowed a write. | Left. |
| Normal game, refused write | Picked left. Only that row was marked unsaved. Changed vibration next, with writes allowed. | Left and vibration off. Both settings were written together. |

The two test-page runs shorten the first night to 12 seconds. They do not shorten Night 2. Only the new test-page run switches to seated and back to standing before the second night. Its record shows three writes: left hand, seated, standing. The comparison checks both choices, rather than expecting just the old visit's single hand setting. Reload shows zero writes and empty settings. The other two are title and settings checks. Do not read the flat title as the restored hand: [VR entry](../../src/xr/index.js) calls settings.begin before the headset uses it. The ordinary build tested here is local, not evidence of a working signed-out URL. The quick desktop check of the private package is separate from these visits.

## Which repairs have been played

MEASURED: the current room bindings have eighteen moving parts for eleven jobs in eleven rooms. J9 is the exception. There is still fixed oak behind a temporary door and plug. The lack of a room binding is not the absence of gameplay. The table distinguishes the new visits from previous builds. It is not twelve new end-to-end runs, approval of the models, or a pass of the [full QA list](../09-QA-GAUNTLET.md).

| Job and room | Room parts | Evidence and limits |
| --- | ---: | --- |
| J1 Plant room | 1 | [Seed 32, breaker](lead-993-lever.md). Lift the lever with either glove. |
| J2 Staff room | 1 | [Seed 44, telephone](lead-1030-phone.md). Tilt and hold a spring-mounted handset. The room part does not detach for three independent actions. |
| J3 Workshop | 2 | [Seed 83, climate](lead-1034-climate.md). Reset first, then turn the dial. |
| J4 Storage | 1 | [Seed 34, route](lead-934-repairs.md): browser E and simulated left input. [Returning to the wheel](lead-916-918-wheel-transfer.md) used staged and interrupted hand tests. Not equivalent to two continuous VR approaches from the title. |
| J5 Loading dock | 1 | [Seed 9, hoist](lead-1031-hoist.md). Lift the finger during the hold and resume. |
| J6 Armour hall | 4 | [Seed 32, motion sensor](lead-997-reset.md). Press the four keys on the way to dawn. |
| J7 Antiquities | 2 | [Seed 1, case](lead-1015-key.md). Shut it, then [turn the key](lead-1021-case-words.md). The camera text can still obstruct the view. |
| J8 Paintings | 2 | [Seed 38, window](lead-1035-window.md). The walk reaches the leaf and latch. A sprint brings the Listener. The raised view can cut off the words. |
| J9 Sculpture court | 0 | Seed 54 here. A temporary door and plug work in sequence. The plug is still too forgiving away from its line. |
| J10 Lobby | 2 | [Seed 425, fire panel](lead-1029-reset.md). Press Silence and then Reset. |
| J11 Security office | 1 | [Seed 132, recorder](lead-1032-recorder.md), plus [seed 248, moving camera feed](lead-1033-feed.md). |
| J12 Restrooms | 1 | [Seed 32, tap](lead-1018-tap-cover.md). Turn the handle, then try for cover before the Statue closes in. |

## Evidence

- [1014](../../deliver/Horror%20VR%20Game%20-%201014%20-%20Left%20glove%20below%20the%20PA%20handle%20before%20and%20after%20the%20grip%20fix%20in%20emulated%20VR%20-%201280x2100.jpg): the left grip below the pull and the same attempted swing before and after the change. The old door opens. The new one does not.
- [1015](../../deliver/Horror%20VR%20Game%20-%201015%20-%20Right%20glove%20opening%20the%20PA%20door%20and%20pulling%20the%20plug%20in%20emulated%20VR%20-%201280x2100.jpg): the right grip halfway through the swing, pulling the plug and finishing the repair. The moving door is still a stand-in.
- [1016](../../deliver/Horror%20VR%20Game%20-%201016%20-%20VR%20Settings%20on%20the%20playtest%20page%20before%20and%20after%20the%20fix%20and%20on%20reload%20-%201280x1911.jpg): the actual Settings canvas before and after the change, then after a reload. These are board captures, not a claim about headset legibility.

MEASURED from the unbrightened captures: the glove nearly disappears against the shadow on the wood. With the door open and the plug already halfway out, the instruction still says to open the cupboard. The text sits close to the grip. The new release rule changes none of that. Keep the visibility and second instruction open, not counted as fixed.

MEASURED: Chromium 159.0.8154.6. The [controller recorder](../../tools/lib/pa-slip-live.mjs) and [settings recorder](../../tools/lib/visit-settings.mjs) account for 22 cupboard stereo pairs, 12 settings-visit pairs and 1,460 local replies. The last column is the SHA-256 of the visit record, not of the JPEG. The two normal-build records were made on a separate machine. Each served file in them was checked here against the local compilation. The [picture tool](../../tools/lib/pa-tab-stills.mjs) uses the original recordings. See [how to repeat these checks](../../FLOWS.md#pa-cupboard-and-the-life-of-a-setting).

| Visit | Replies | Pairs | Record |
| --- | ---: | ---: | --- |
| old left | 121 | 3 | fb6b6f6ceff84fd21f354eeded87fca44145e2f7368d6b2ce76c113c462eaaba |
| fixed left | 121 | 8 | d54c3b81357f2ac85589a6ec76e267059baba293d6f308e01d12898dbe5c89e3 |
| old right | 121 | 3 | a7a07af05da43ac4c0fc9164a481627b17e2f016fb2710347fa0c48340d295fc |
| fixed right | 121 | 8 | 22e5a5e3d637119e8636cae6d97c245da80b318be01b97384547ac9870070ca8 |
| old | 246 | 3 | 3e82abbdc128cffe160212559ca9341b4fa83444a6c1541de3d8e9c537127e64 |
| test | 246 | 4 | ec8abe227b4afb4a329b89a81a9f68a3ea4a9bf1aee726b29c601db537df5fba |
| saved | 242 | 2 | 630b8d255c276fb7fdf24b0adbafe8502263ac4c10407f56fa3ce1f9e20fbfa4 |
| retry | 242 | 3 | 4df538df1273149bb5084c869985e5ddd1ef2b39f93d75222bea88f1c15ceade |

MEASURED: [board comparisons](../../tools/xrtab.mjs) 51 of 78 before and 78 of 78 now. Grip 56 of 56, including the explicitly unchanged plug observation. Latch 254, dial 187, hand part 239, XR part 124, spring 112 and rest 356 passed. In the desktop smoke run the game walked 4.03 m. The client check started in the office with the flashlight on. The picture shows the doorway into the court and unfinished office surfaces. Five Film samples matched in forward, reversed and fresh-page checks. The first wrapper failed after the renderer passed. The saved result was read against two earlier accepted lists, without rendering it again. These are regression samples, not a trailer render or a speed claim.

### Rebuild and recovery

MEASURED: the desktop package passed seven local checks, including starting a night and dragging to look. The existing private preview accepted the 132 files and returned the museum loading screen. It remains unpublished. That screen does not verify hosted play, a signed-out visit or physical Quest performance.

MEASURED: settings fb912a883bfd836bfbb47bff73091c29d6ce7b2f, tests c5b5dc9c4cf8d6c180171da862deb7341501637b, guide follow-up 55c69ff44473830504f43b551eb6c14119764e2e. Grip 1cc824de0e63d2367b520bd688551d169f27e6d8, tests a69c841e2da47e6fe1d97e0c12a5a9265868504a. The combined tree f44f92bd11e8b3a5a5a5d5077ec70847effd4139 also sets the private compile flag. Standard package: 130 files, manifest 97d4e1d43e1e1906eb9713e55f3c58f5ba56a254694f37595a30fa8b2a0ea45d, script cdbfbd98fec114213c611d7519ab8f21d2d5faa285848cd4ecfc16fe9be13fcd. Test package: 132 files, 63,275,682 bytes, 99 transport packs, manifest b0aa2e18afac0d2a98ecb837e82d0a4253639765dd96980728e80cf231a8a57e, script bc753013859acf358700195881cda442fd52343fcd3701a0b71a39f68da38a81. Neither package is a public release.

Keep the old and new checkouts and launch packages. The earlier game is intentionally before the R533 guide change. The route digest is ae4510163f521d53a74b8a7419191b292e1405c09b7d39b88960de9e44bb6506, the inventory 2213207223161d62d8b93a45a387c10841f5c75400fd1db6ad09ce18b9adc9ff, the package record 3faec7a26dd470e94ea24e06f5f24f9fd34c4f63d7241822400174ee95fbf855, the eight-visit check a1e5047c533c23ec527407ee6ec3d3c9fd7d50a41f55cc0d17736600daa117da and the picture record e318555a81b6d32608a3d3e1c3c314585a46d3690d3930027d3e85b41c1e1ebd. Do not overwrite a prior visit to make an illustration.

## Next check

MEASURED: in the independent rules control named “the plug pulled 150 mm under its line”, the repair succeeds in both versions. That is a fault, not a required behaviour. R536 must reproduce it from the real approach, distinguish pulling along the plug from drifting perpendicular to it, and check loss of grip, return while squeezed, deliberate retake and both hands. Keep door behaviour, the two-second total and any work done before losing the grip.

MEASURED: 418heldPlug verified the separately supplied ten-file record, including an incremental bundle from a69c841e2da47e6fe1d97e0c12a5a9265868504a to efb00dee43607bd5a6428b9495f99e28d04fc219. Bundle SHA-256 fdb8bf1cda8d0840a43b9d3ac8540c48ea3afa62bd85e8ba302206be8eb31b87. It was not fetched or merged. STATED by the VR builder: 148 Node checks passed on that proposal. UNKNOWN for the compiled game. Compare it against 1627d50a, not against a version that still permits the door slip.

MEASURED: the two straight pulls give the same socket frame and target coordinates. STATED next inputs, not played results: drift below the line before pulling, then in a separate visit go sideways after 60 mm of valid work. Sample 119 and 121 mm, then 150 mm. Return without releasing, try the pull, open, squeeze again and finish. In the along-axis control, aim 150 mm past the end of the line. Do not clamp the requested pose to the endpoint: it would cancel this control. Keep the glove positions and the job count separate.

STATED plan: keep the plug candidate separate. For the next useful control route, use the Storage alert to check a continuous approach from the title with each working hand rather than repeating the staged wheel measurements. Do not repeat the rejected wood or raised-prompt layouts. The signed-out Quest delivery, physical controls and performance remain UNKNOWN. No new public release or sound spend.
