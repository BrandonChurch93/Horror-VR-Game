# Lead 1030 · Dec 21, 2026, 7:33:03 AM MT · A phone that stays on the wall

MEASURED: on the Staff room phone the old “Lift the handset, listen, hang up” instruction described an action the mounted receiver could not complete. The new VR instruction is “Tilt the handset up until green”. The timer still shows how long to hold. A loss of tracking halfway through does not throw away two seconds of work, and returning with the grip closed is not another press.

## The way to the phone

MEASURED: R518 starts on the title and plays seed 44 from the Security office using sticks, hand poses and buttons. No fault was forced. The phone broke at 26.25 s with a 47.32 m route distance from the desk in the rules. The tablet showed “Broken: Phone (Staff room)”. This is a route distance, not a measurement of the path the guard actually ran.

The guard went through the Lobby at 30.25 s, the Great Hall at 34 s, the Service corridor at 40.25 s and the Staff room at 47 s. The Statue woke at 32 s and noticed the guard at 32.5 s. The guard bumped chair N9 at 48.75 s. The stick path goes past the mammoth with the right-hand flashlight off and turns it on again on approach to the phone. Leaving it on throughout is a separate rules control: the Statue caught the guard at 53 s, with 1.25 s of work done. It is not an alternate filmed ending.

## The handset and the words

MEASURED: the room has a spring hinge, not a telephone the guard can take away. The grip follows a 45° arc. In an isolated control, a squeeze near the ear never took the phone. Starting on the handset and pulling toward the ear lost it after 0.5 s of credit. Holding at the starting point earned 0.75 s and did not finish. Tilting and holding with either a one-second or a four-second sweep did finish. If the room part is deliberately missing, the separate three-action stand-in still uses the earlier words and the lift, listen and return gesture. This distinction is the reason for R519.

[Night 206](https://github.com/BrandonChurch93/Horror-VR-Game/commit/9b0bb97c42d20a5e48e7082fc2f6aab8ec751a47) supplies the instruction to both VR hand tables. [VR 300](https://github.com/BrandonChurch93/Horror-VR-Game/commit/31709b51619f073f2e84734d22d3753b720d184f) identifies a single real spring handle on an active fault with a valid progress count and the matching adopted room part. It does not infer a real phone from the job number alone. The [combined game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/e4151fdda66267d20ca90406c178357555b6011c) comes from [records 352](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7613afaafa14185c6c3bbf00118abbb1dad16745). The old game is [the R517 fire panel](https://github.com/BrandonChurch93/Horror-VR-Game/commit/780d0aae13bc7d6fe042b05f775e306348791653). The checked tree is `0bee1c0cc120cc4359cfd35858db3ecd7d8225cc`. The two changed product files are [input.js](../../src/game/input.js) and [fix.js](../../src/xr/fix.js); [handpart](../../tools/handpart.mjs) and [xrspring](../../tools/xrspring.mjs) are tests. No change to the rules, grip radius, spring rate, prompt placement, flashlight or keyboard.

## Interruptions

MEASURED in six compiled recordings. The right hand held the light and the left worked the phone. One controller simply opened, another kept reporting a squeeze while its grip and ray poses went missing, and the third disappeared from the source list. The two losses lasted 30 body steps. An internal button reset on the disconnected pad does not count as a reported release. The [controller check](../../tools/lib/phone-check.mjs) checks the source list and both poses separately.

| Guard action | Body step | Result in all three cases |
| --- | --- | --- |
| Squeeze on the hinge | 3,107 | First grip starts. Eight quarters count from 52 to 53.75 s. |
| Release or lose tracking | 3,227 | Hand lets go. Two seconds stay on the timer. |
| Return to the base | 3,257 | The handle is at rest. A closed return does not take it. |
| Open, squeeze again | 3,301 / 3,302 | Fresh hold. Neither the still grip nor a short tilt advances the job. |
| Reach the saved angle | 3,347 | Work enabled. The next eight quarters count from 56 to 57.75 s. |
| Finish | 3,466 | Green. No repair instruction. The handle swings back. |
| Raise the tablet | 3,527 | “Nothing broken right now.” The green signal remains. |

MEASURED: each visit had 105 input packets, 3,558 body steps and 238 rule callbacks. The exact request, event and actor history matched across the three inputs. Losing the controller and losing just the poses produced identical stereo frames at all 24 samples of the same build. Opening the grip instead changed five views: `drop`, `stop`, `rest`, `back` and `waiting`. That is a difference between inputs, not a change caused by the patch. This tests R413 re-entry on this repair, not a thrown jar.

### Where timing still differs

MEASURED: the rules and saved work matched when reconstructing every body step. The displayed handle angle at the recording cadence differed at steps 3,241 and 3,361: 0° versus 20.8°, then 24° versus 3° in the finer replay. The spring was at rest in both by step 3,256 after the interruption. The handle can still move briefly after a release: 21° at step 3,226 and 21.2° at 3,227. Neither motion paid an extra quarter.

The separate unloaded ear fallback fixed at 55.75 s at the recording cadence and 56 s on the finer replay. That one-quarter timing difference also exists on the original product. Do not call these animation paths identical or generalize the fallback result to a physical headset.

## What changed in the pictures

| Interruption | Prompt samples per visit | Changed stereo pairs | Same pairs | Decoded pairs here | Changed in sample | Finish |
| --- | --- | --- | --- | --- | --- | --- |
| Open grip | 31 | 17 | 7 | 7 | 4 | 57.75 s |
| Lost poses | 31 | 17 | 7 | 7 | 6 | 57.75 s |
| Disconnected controller | 31 | 17 | 7 | 7 | 5 | 57.75 s |

MEASURED: each recording had 31 phone-prompt samples with 16 distinct countdown values, including the saved 2.0 s. Each recording machine verified 24 stereoscopic draws and the complete file inventory. Here the two compressed logs and seven decoded stereo pairs per visit were checked against those inventories. Both eyes had to change together when the phone instruction was present. Each other view had to match in full. A pixel outside both the old and new projected instruction rectangles in its eye fails the local comparison. This pixel-bound test applies to the sampled images, not to every frame of the route.

| Interruption | View | Step | Changed pixels left | Changed pixels right |
| --- | --- | --- | --- | --- |
| Open grip | `phone` | 3,061 | 4,686 | 4,672 |
| Open grip | `take` | 3,107 | 4,686 | 4,672 |
| Open grip | `lift-8` | 3,226 | 4,859 | 4,855 |
| Open grip | `rest` | 3,256 | 4,671 | 4,664 |
| Lost poses | `lift-8` | 3,226 | 4,859 | 4,855 |
| Lost poses | `drop` | 3,227 | 4,863 | 4,862 |
| Lost poses | `rest` | 3,256 | 4,697 | 4,677 |
| Lost poses | `back` | 3,257 | 4,697 | 4,677 |
| Lost poses | `waiting` | 3,286 | 4,697 | 4,677 |
| Lost poses | `squeeze` | 3,302 | 4,697 | 4,677 |
| Disconnected controller | `rest` | 3,256 | 4,697 | 4,677 |
| Disconnected controller | `back` | 3,257 | 4,697 | 4,677 |
| Disconnected controller | `squeeze` | 3,302 | 4,697 | 4,677 |
| Disconnected controller | `caught-up` | 3,347 | 4,661 | 4,649 |
| Disconnected controller | `lift-12` | 3,406 | 4,853 | 4,839 |

The indicator check uses a 29 × 13 patch in each 640 × 640 eye. The comparison deliberately changes one channel in just one eye and requires failure on that eye and a pass on the other. The patch was red before completion and green afterwards at the checked instants. The final tablet check moves the sample region with the new head angle. The table counts original, uncompressed pixels, not the enlarged JPG. It is not a readability or comfort score.

| View | Red L / R | Green L / R |
| --- | --- | --- |
| release · `phone` | 377 / 377 | 0 / 0 |
| new-release · `phone` | 377 / 377 | 0 / 0 |
| new-pose · `lift-8` | 377 / 377 | 0 / 0 |
| new-pose · `drop` | 377 / 377 | 0 / 0 |
| new-pose · `waiting` | 377 / 377 | 0 / 0 |
| new-absent · `squeeze` | 377 / 377 | 0 / 0 |
| new-absent · `lift-12` | 377 / 377 | 0 / 0 |
| new-absent · `clear` | 0 / 0 | 377 / 377 |

## Pictures from play

- [995](../../deliver/Horror%20VR%20Game%20-%20995%20-%20Past%20the%20mammoth%20to%20the%20Staff%20phone%20with%20the%20old%20and%20new%20instructions%20in%20emulated%20VR%20-%201280x2100.jpg) · Through the Great Hall / Before / the wrong gesture / Now / tilt the handset. 1,280 × 2,100.
- [996](../../deliver/Horror%20VR%20Game%20-%20996%20-%20Left%20hand%20losing%20tracking%20halfway%20through%20the%20phone%20repair%20in%20emulated%20VR%20-%201280x2100.jpg) · Halfway through the tilt / Next step / tracking lost / Grip still closed / repair paused. 1,280 × 2,100.
- [997](../../deliver/Horror%20VR%20Game%20-%20997%20-%20Squeezing%20again%20after%20reconnecting%20the%20controller%20and%20clearing%20the%20phone%20alert%20in%20emulated%20VR%20-%201280x2100.jpg) · New squeeze after reconnecting / Tilting again / 1 second left / Green light / tablet clear. 1,280 × 2,100.

MEASURED: nine different captured views. Details are 2× nearest-neighbour crops from each eye; the first and last rows are complete. Captions sit above the game. No change in exposure or hand position for a clearer comparison. The mammoth is visible against the cool light in the Great Hall. Both phone instructions cross the top of the dark receiver. The red flash washes out some handset detail, but the timer remains visible in the enlarged views. The final tablet reads “Nothing broken right now.” These are still open readability concerns, not changes to the lighting.

[Preview 06](lead-991-night.md#preview-06) is the existing silent desktop night, not this VR repair. Flashing lights at 13–14.5 s. The shared copy has the same video payload and frame timing as the prior recording. No new movie, publication or final render.

## Sound requests

MEASURED: Sound 52 identified an inaccurate `fixing` row in [SOUNDS.md](../../src/game/SOUNDS.md#L46). All six visits recorded 126 active J2 fault requests, 15 work requests and one start and one completion each. The completion replaces the sixteenth work request. No sound was generated or evaluated. ElevenLabs 0 of 0.

| Job | Hand | Seed | Break | Fixed | Work quarters | Work requests | Loud |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J2 | Continuous | 7 | 48.50 s | 53.50 s | 16 | 15 | No |
| J2 | Paused 1 s | 7 | 48.50 s | 54.50 s | 16 | 15 | No |
| J10 | Continuous | 22 | 40.25 s | 46.25 s | 20 | 19 | No |
| J10 | Paused 1 s | 22 | 40.25 s | 47.25 s | 20 | 19 | No |
| J4 | Continuous | 15 | 40.50 s | 47.50 s | 24 | 24 | Yes |
| J4 | Paused 1 s | 15 | 40.50 s | 48.50 s | 24 | 24 | Yes |
| J5 | Continuous | 3 | 47.50 s | 54.50 s | 24 | 24 | Yes |
| J5 | Paused 1 s | 3 | 47.50 s | 55.50 s | 24 | 24 | Yes |

The Night owner's R520 counter uses staged hand controls with an ordinary session, not the walking route. Each of four jobs was held once continuously and once with four quarters off after four quarters on. The eight results reproduced on both products. The last quarter of each loud job issues both `fixing` and `fault fixed` (R71). All four jobs had zero `fixing` before work, while off, after the fix even with use held and after letting go. No unknown job or wrong loudness was accepted. The eight other quiet jobs and autopilot were not measured in this comparison.

[Guide correction](../../FLOWS.md#repair-sound-requests) recorded now. The owner-supplied replacement row applies cleanly. Its `src/game/SOUNDS.md` edit stays queued for the next Night product bundle: [the compiler check](../../tools/lib/stride-live.mjs#L36) requires the entire src tree, including that file, to match the recorded game. Retain `owner412-r520/r520-sounds-fixing.diff` and detach any shared source copy before applying. Nothing in the sound engine needs changing.

## Independent checks

MEASURED: 62 Night cases, 124 fire-panel VR cases and 112 spring cases passed. The earlier R516/R517 replay matched its original digest before testing the new product. Each phone visit rejected 22 altered records, including missing source, wrong pose, early credit, stale work lamp, wrong eye extent, stale tablet and missing cue. The browser ran in Quest emulation on Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader with sound off. All six network tables contained 121 local requests to 120 distinct paths each. No network failure, blocked request or page error in the records.

The desktop smoke passed, including the ten forced twelve-fault nights. The supplemental client entered the Security office with the flashlight on. The 1,280 × 720 image shows a pale cast through the doorway. The clock read 12:07 AM. The client logged 119 local replies. The five Film determinism frames (0, 45, 123, 240, 359) matched the existing software reference. The same renderer was kept through the comparison. UNKNOWN: hardware Quest performance, controller feel, readability during real play and the build currently served by the private address. Neither these checks nor the lamp pixels are a quality round.

## Workspace and corrections

MEASURED: one heavy slot here. Other recording machines used one slot each. Identical, retired map copies were grouped by verified file contents under `out/work`. Measured free space rose by 27,394,048 bytes on that operation. Keep `maps412.json` and `maps412.mjs`; use `check` in the heavy slot before any `restore` and reserve room first. Never edit through shared files. The older `night-xr-tape.mjs` lives independently in `trial411`. Use that copy for `ready410.qa` and the current copy for job 412. Keep the original and trial files, records and failed logs.

- `412desk` exit 1. A previous route assumed a Listener wake specific to that night. 412cells read seed 44 and 412path checked the Staff approach instead. Log `aafb9d85e9774a6f55ac64f743f81e689234854c8b7f372b4ba5a251d9196906`.
- `412walk` exit 1. The fully lit walk ended in a real Statue catch, not a successful repair. 412beam kept it as the negative control and tested switching off for the crossing. Log `4316f5c9f11b4c8de204e44c0e3fe39640d6df370f12ffcee25f48685a44f1e3`.
- `412controls` exit 1. The separate unloaded fallback asked for more than a second in one packet. Split the wait into legal packets. The matched handset programs are separate. Log `f87e4e61331eafb9e605791fc55e5e5de7f118573021ec60dfc881ce2c142101`.
- `412plan` exit 1. Copied line numbers in the QA file caused a syntax error. 412programs ran the three corrected input plans and the stand-in control. Log `0be7c3687cb7a05fe9705fcf30ab0624eddcd74cc89e4528401ae58e6645b9c1`.
- `412originals` exit 1. The checker compared the current running pace with the preceding rule update. 412pace and 412signals separated them. No original recording changed. Log `1fd3c46dfe08378c91804daef8cc1266fdc7233ceab58f962249b0e9732980d7`.
- `412reference` exit 1. The per-step reconstruction lacked the new pace field at step zero. Exposed the same field on both paths. 412sourceReady verified the original input, event, network and lamp checks. Log `a2be6b83448da2cf12064058647c8d8d93afc7ee57abd4b906ff13e60da33a54`.
- `412runner` exit 1. The preflight hit an unbound BASH_SOURCE in an inline error trap. The corrected 412cadence checked only the new phone tools, excluding the unrelated existing aisle check. Log `174f7fe31f0a5b511daed0d5344e11e9e4bdd6ca272b0ce7dd19df90bcbb49f1`.
- `412cueCheck` exit 1. The first eight request rows matched through byte 4,236. The supplied file also had a timing footer. 412cueRows verified the footer separately and compared all eight rows with both products. Log `3744e6373947d859ffc136041519974174a5aee26fd2dd75f50c71cabae6b5c0`.

STATED by VR 302: the first new absent-controller job was rejected before browser launch because the slot read `412xrNewAbsent` rather than `412xrAbsent`. The corrected run used the required slot. This was not a gameplay failure. No rejected image was substituted for a recording.

## Reproducing the check

[Steps and inputs](../../FLOWS.md#staff-room-phone-by-hand). MEASURED: audit `5c4f8f9f7df4976eb3d1bbc9fed2173846ab0f3670eb185ec8f271765fd4f5af`, picture record `871611968f309d5d4646e946782452e31afbaf0551a6b2ef642c4f79a28f4ce4`. Short names in this table refer to recovery material in `out/work`. Keep the intact originals; the two sample sets are not a substitute for the six complete recordings.

| Record | SHA-256 |
| --- | --- |
| R518 original | `dde2f93f1d243e4b99423b67db151fb3e1c2a31efb38fafc9c2b0fea9356f1c2` |
| R519 matched visits | `5c4f8f9f7df4976eb3d1bbc9fed2173846ab0f3670eb185ec8f271765fd4f5af` |
| Rule trace | `fbbfe0f05fa11065d2ab5d3524b96896b4d3d97742c77a95c4e231bec881da7b` |
| Per-step controls | `2db7689e6e3c9514306d64256d7482b6ce742c8dd7ebfd34201eb81bb0c5d441` |
| Gesture controls | `6cf27c3f5b13682940db3002fb83b3ee55d85860eaf53ab32fbf23123d78b684` |
| Staged requests | `d81fa9e586ae97d398901e09457668e5b83906c3afd536722875a81a8bd9474e` |
| Compiled script | `3e76621ed964c1d52b2c07914d5300af46deeedfb88dd993519746968efa5802` |
| Compiled inventory | `c614a1a51fd2fbc2d8880a59564c5ce2766b1165da1132928beb427433fa9c7a` |
| `accepted412.qa` | `b4e339a4756823263489eb0fec2a07d355851656e4bdb99514f1867921789063` |
| `ready411.qa` | `a538191baa49c981956230b562fd8b08aa271f329ad57dd3cab75210bdffec0f` |
| `proof322/record.json` | `871611968f309d5d4646e946782452e31afbaf0551a6b2ef642c4f79a28f4ce4` |
| `preview322.json` | `82ee2689ed2a8a31366476bf132fff7642be55db86d43bd0b38ff9f8f090b091` |
| `owner412-receipts.qa` | `4f792c7bddef06c79f7b08e888e6aeafc99fbd28f97621a032bbe958b31b2a2b` |
| `owner412-new-receipts.qa` | `199026677936bfdb15a42b07afd99c769cc74204764cc4e4a6acd68eba4b4f7d` |
| `trial412.keys` | `e758c439c0c6841338f95ea522022bc0b75aaa613eab39ef72da30bcbae59cd5` |
| `trial412.bundle` | `cee7e4bdd44c81c0aba60b0b4a8d4e33928482560b9016b274a9acdd5de4be2a` |
| `trial412/out/handpart.json` | `2ccf4f1f4630597a459576fa119d9f82e4a4d03d724c1a7016bc0ca887cc7380` |
| `trial412/out/determinism.json` | `cb4629832c9b3774286eae8c2ff58993c7c158fe33f77656138c586dc196b133` |
| `trial412/out/work/checks412-client/shot-0.png` | `3aa0ca3a1bc1b0b4bed9a5da549d2eff88e2639279caa7599b86e5a323a59fe7` |
| `trial412/out/work/checks412-client/state-0.json` | `26cb88d13593466da948b6364d3eac4454815f983d8700cc4c07bf735b3e37cf` |
| `maps412.json` | `cc886d26d70c2d4a3b8daf7199aaf20d3136f236a02822535bf249d29484f1de` |
| `owner412-night/night-r519.bundle` | `d67d628bc3159bbe97d8352008c06cd71457f7c17f6ca682b2ac70d0582846b7` |
| `owner412-xr/vr-300-xr-111-j2-spring-part.bundle` | `1d84e53fbee053a4e7bbb6d60f4fb4786e96de7643a77879092dfee236709d9a` |
| `owner412-r520/r520-check.mjs` | `31edd5dbb23055aebb1c3f7cae40d9301343d4d3c242d27548fbaf0a31c5bc82` |
| `owner412-r520/r520-check.txt` | `a8c9c2911eff0dad35320e2565c5abc9f260ba6b173ce95436d00c9be93e91f5` |
| `owner412-r520/r520-sounds-fixing.diff` | `9b7c0961fbf1baa82f304fb94dbc697d9d713cd9898b224dba719359454c9e84` |
| release · input | `b2388e616767366d719d4af3ccfd125eb0f6e51e54e46e51af0163b4126338f8` |
| release · browser program | `273f016a5ebeb5a6bb32358fd398de971044a18177f385c81bdd1612d8370c8f` |
| pose · input | `ecd5e26f422ce7d9a80d0b32ff6d192d0b33482671782f7290bf86d7c39e53a7` |
| pose · browser program | `0864ca257c2bdda49fdc8638d5b6038736b5e4527349ed2dc8c741f538b2c1ee` |
| absent · input | `2be0b21566accee8215597095aa42884962629a75ff87ee2f403dfe0d1fea75a` |
| absent · browser program | `a0fa5f9a6effd00e00378e0e0acc53d1056a93ca43633bb53c5b3f81ab5a945f` |
| release · visit | `c52fe77cbc144994e65d70a3b66d7e6e13f7e344fa5513fe658d78c914d0034f` |
| release · observations | `ef0fea7965cc3cbbb221e6f9fe9d73f398f8fe917d0f0262a401833c9c294b6a` |
| release · inventory | `c197780c82138a1c67d12dc3bcf7521ecd06c438cf44f5c1a79b7f19cf650890` |
| release · receipt | `16bccc3404644a2d53b8a54cc0fb216e250eaf51b497f6408e5eb7df51bb9aa3` |
| release · all stereo | `3fbd4f92856eaa7ff50d4201de8220dbeb1aa7266b953ea75f046ac6dbf90845` |
| release · sample stereo | `73cd0e35d3c1dc303e8ce7610a145ada9f6df21fbd60b7d060adbac1923a0d86` |
| release · prompts | `2eac76f91e1903036f4fe847395fccd4f7985f04e9d0ffa52ca5ac6df9a6d329` |
| release · measured display | `c0ffecd3a1b8f822f2abcbafef50672a15f169f09602f9f8803300462db9f197` |
| pose · visit | `c2b159a6d9d93789b4b4d6ad4bdb196cabc9f3d3326d6355bc5b346372f1d705` |
| pose · observations | `ccce41e218d98cd420b6c6ec4ba72516c66fd293cd096ced544b05cfd5815a5c` |
| pose · inventory | `38f60dcf77fdbe9303544ba9da80fe0fa68afb8e675ad556904bead549c8e4e1` |
| pose · receipt | `f7e4158dbf8bafad73c0b2f767b0701fdacebd173a0205379e3f7345089460a6` |
| pose · all stereo | `d420c4efb7d4420ea18dce6f06844fb779cb5b585db05c60b048da9286b36acf` |
| pose · sample stereo | `8a7e4e417227536e976af8456db45699c4870faeb336a821d98028fd76270792` |
| pose · prompts | `2eac76f91e1903036f4fe847395fccd4f7985f04e9d0ffa52ca5ac6df9a6d329` |
| pose · measured display | `55e0de1a121302a4841dcbfbca27ac47cf61fa44287478b875c08a3cb2bc31c6` |
| absent · visit | `2a1bc3d290b112390a3726993283f63dd424b0b2cd5c6554f6478629e1cfedb9` |
| absent · observations | `00782289ed5e7871b31c839cac55e91a8302c13d6df55bccddd45e225ec09764` |
| absent · inventory | `385a519e3f62fb27f53cf314c8ef769d7ebf9872da0d69038dd206da25d588f4` |
| absent · receipt | `643f774eedf2a188588635cfefd83a0019ab2849e060af5d4abd27176c3d6bb5` |
| absent · all stereo | `d420c4efb7d4420ea18dce6f06844fb779cb5b585db05c60b048da9286b36acf` |
| absent · sample stereo | `d63a1a00e6735c807a39360f66e5858f65ace4905aa3478803f7ee873fa8409a` |
| absent · prompts | `2eac76f91e1903036f4fe847395fccd4f7985f04e9d0ffa52ca5ac6df9a6d329` |
| absent · measured display | `c8683eb06b50fad8b8af98cf240098e628435f980862ae232eca79242a703128` |
| new-release · visit | `fea8c0fcb5c821dbde7447828fa1533a50f5a95a9fd217af786c984376a300b0` |
| new-release · observations | `01a3a8c058cd4a5da10f1a22e3a6ffdb9ec6a68fd7ae379617c2921d5140e84f` |
| new-release · inventory | `ef33a13c41ef1f21869c481b12db1726245c326f95c9a37b291a9d02d435f41b` |
| new-release · receipt | `b8b9fddb4a8ae781f00467afd0889935af7ff23c053e7558b005624a5ad0a3dc` |
| new-release · all stereo | `5b80d4080e75e2b510180ece1bfcea3b33f5c10ce8cfaf438144166d93e8e9c0` |
| new-release · sample stereo | `11b0c47a99bd5d75fd9cbcf6d79cbfe528792769b7c97a4e00bb7b998a500877` |
| new-release · prompts | `274efb557f2b8dd524009be8600b6ba4f886e45101d1516e0658a35ab6d842af` |
| new-release · measured display | `a96edee6841af42b7df10bb8dc48dfebfbf044e80652212340c297d35ae44905` |
| new-pose · visit | `d18132cd1f491bb8ba58c2e40aa589e36c1e0f7cc96ba5563ca52392a227c825` |
| new-pose · observations | `36051d3289e42a91d03dcdb7136f5f1828e5ffd027d68c13c617f501a30a82d5` |
| new-pose · inventory | `53a8d6f86e8d896d6172a413af33948b3a4905b9e180d8cadb79e0f51e912972` |
| new-pose · receipt | `5ce440bfd18e255266c7a99aba0ed14561bd2536beb57dbb2963b5e4a0518850` |
| new-pose · all stereo | `42d391943456f6da62f29fa98020c303e10e7d47584b721a032406546821ac07` |
| new-pose · sample stereo | `a962decd2683ac240f8f714019222ceca5eb5ed3cb4a785d53cb947f33877a5a` |
| new-pose · prompts | `274efb557f2b8dd524009be8600b6ba4f886e45101d1516e0658a35ab6d842af` |
| new-pose · measured display | `c1ead261ec32c8b1cea59cf9415ca8cf00b68f1feb9bb624104207c38acca119` |
| new-absent · visit | `ba4bf6ae7648c95e20f25d82b6bc61e2d99c6e75d322f193f45447b2a28d9fc7` |
| new-absent · observations | `b3862abfe3cfb7ba4296f1b98ee024be851239cf1553e49ecb312ecee52cdaa2` |
| new-absent · inventory | `5e13c0273e061b158e2c08723b22065ebb1912331cfc7e9ab7cc1d85130872d5` |
| new-absent · receipt | `3b8d3c74b4254c3bce2b1b72e339b3b39d6767982b5108c9b4e65850e348f269` |
| new-absent · all stereo | `42d391943456f6da62f29fa98020c303e10e7d47584b721a032406546821ac07` |
| new-absent · sample stereo | `cda6392dc8d935d8d3719a57bc79337d101969655fa3b3abb2d96505bcc03a92` |
| new-absent · prompts | `274efb557f2b8dd524009be8600b6ba4f886e45101d1516e0658a35ab6d842af` |
| new-absent · measured display | `436e75123b931f4eafba9415978f9a83faaf1b8679aad5cf63f4c06850baafe9` |

## Next check

R521: Play seed 9 by stick from the office to the Loading dock hoist (J5). Use the real fingertip and six-second hold. Compare a continuous press with lifting the finger for one second midway. Check both halves of the blink, the amber ring, last loud work request, Listener response, repair and clear tablet. Keep a catch if it happens and compare a quieter approach rather than suppressing the creature. Compare with [the earlier keyboard visit](lead-934-repairs.md#what-worked), [R389](../REQUESTS.md#L522) and the two blink checks. J11 seed 132 follows separately. Keep R506, R510, R512 and R515 open. No fourth route to Storage, paid sound, publication, freeze or final.
