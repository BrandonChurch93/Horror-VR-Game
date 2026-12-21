# The Lobby fire panel now tells the guard when to hold Reset

Dec 21, 2026, 6:59:39 AM MT. Lead 1029, job 411, rough Phase 5, [R517](../REQUESTS.md#L1074). MEASURED in emulated VR: the amber ring and the words change to Reset together. If the player lifts a finger, the panel keeps both the time earned and the name of the next button. The instruction disappears when the panel turns green.

## What changed

The old line, “Hold silence, then reset”, still introduces the two-button job. [Picture 990 and the control run](lead-1028-alarm.md#next-check) showed the problem: even after the first button was finished, the words still named it. Now the second part reads “Hold Reset until the light is green” followed by the same countdown. There is no new indicator, light, automatic press or extra time.

MEASURED: [Night 205](https://github.com/BrandonChurch93/Horror-VR-Game/commit/6e573fb224c043dbddeab10327446a3d6730dacd) and [VR 295](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f84a8b26120db2b123e7e63abd2213fec80bcd8d) each have the same parent, [records 351](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7a3463fdae9cece89b5706a6d563c2530243c823). The [tested merge](https://github.com/BrandonChurch93/Horror-VR-Game/commit/780d0aae13bc7d6fe042b05f775e306348791653) has tree `8c11b2b152ca0e85ac988a9f7517df1233106065`. It changes four game files and adds two checks. The [previous executable](https://github.com/BrandonChurch93/Horror-VR-Game/commit/a0bdaf5e1c4c3d09959a642442c97397a31e004d) remains the control.

- [The hand](../../src/xr/fix.js) reads the current paid share and the boundaries of the loaded buttons, not the last rendered pose, the finger or the old ring. [The XR source](../../src/xr/input.js) exposes the answer without moving the controls.
- [The body](../../src/game/body.js) asks at the current step and [the input table](../../src/game/input.js) supplies words only for J10’s second hand action. A missing, invalid or throwing answer leaves the existing line. No change to keyboard, trigger-only play, J1, J7, the rules, the map or the target.

## What the hand did

MEASURED: all three new runs started at the title. The two left-hand visits reused [the stick routes](lead-1028-alarm.md#getting-the-alarm-without-forcing-it), seed 425. At 26.25 s the alarm began while the guard was at D11. The player returned to the Lobby by stick, checked the tablet and used the room’s buttons. No forced fault or placement. Times are seconds into the night on the rules clock. A change committed at a quarter second appears on the next body step.

| Glove on panel | Input packets | Night views | Job prompts | Reset prompts | First Reset step | Ring and words switch | Green step | Fixed at |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Left · continuous | 98 | 96 | 33 | 16 | 2,656 | 44.25 s | 2,881 | 48.00 s |
| Left · interrupted | 108 | 106 | 43 | 21 | 2,716 | 45.25 s | 3,001 | 50.00 s |
| Right · interrupted | 108 | 106 | 43 | 21 | 2,716 | 45.25 s | 3,001 | 50.00 s |

The continuous run kept the finger on each button for its required time, moving from one to the other. The interrupted run released each for 60 body steps. On the first return the panel had counted 1.0 s. On the second, 3.5 s. The timer still read 1.5 s as the finger came back. Holding the wrong button after the handoff did not earn credit. The last displayed line showed 0.3 s, the existing one-decimal display for a quarter second. There was no stale instruction at green.

In the third visit the left glove held the flashlight and the right finger did the work. The sticks kept their functions. The right-hand check reconstructed the grip, tip and beam at 44 stationary panel observations, including 41 with the hand extended. The active tip reached the same targets as its left-hand counterpart. A deliberately wrong tip, displaced 42 mm, failed the check. The complete rules record matched the interrupted visit. The view itself was not expected to be identical with the gloves exchanged.

The two original and current pairs gave the same 203 / 211 rules callbacks and endpoints. There was one fault start, 87 / 95 active fault requests, 19 fixing requests and one completion per run. The tablet changed from “Broken: Fire panel (Lobby)” to “Nothing broken right now.” D11 went from 180° to 0° and back to 180°. All eight pairs returned to rest. These visits completed one repair, not the whole night. Sound was off and there was no listening test.

## What changed in the pictures

MEASURED: the recording machines decoded all five complete visits. There were 27 + 33 original stereo images, 27 + 33 from the updated game on the same inputs, and 33 with the hands swapped. The 60 before-and-after times and labels matched. Both eye hashes changed at 7 of 27 continuous and 10 of 33 interrupted times, all during Reset. The remaining 43 matched. These counts concern the captured pictures, not every simulation step.

The lead independently decoded six original pairs of eyes from each visit. That gives 12 before-and-after comparisons and six separate right-hand views. Four comparisons were identical. In all eight that changed, every differing RGB pixel in either eye was inside the union of the measured old and new instruction rectangles. The panel was outside them. At the first handoff, 4,371 left-eye and 4,369 right-eye pixels changed. Pixel locations in the other nine changed views were not independently compared here.

The table counts thresholded pixels in the panel region of each original 640 × 640 eye before scaling. At the same handoff the old and new panel counts match. Lifting the left finger exposes more amber than pressing the button. In the last right-hand view there are 949 green pixels in each eye. These counts and the projection checks do not measure whether a person can read the words quickly in a headset.

| View | Amber L / R | Red L / R | Green L / R |
| --- | --- | --- | --- |
| hold · `silence-last` | 44 / 45 | 743 / 755 | 0 / 0 |
| old-hold · `silence-10` | 60 / 57 | 741 / 769 | 0 / 0 |
| hold · `silence-10` | 60 / 57 | 741 / 769 | 0 / 0 |
| retake · `reset-4` | 55 / 47 | 786 / 757 | 0 / 0 |
| retake · `reset-banked` | 75 / 79 | 850 / 849 | 0 / 0 |
| retake · `reset-return` | 47 / 42 | 792 / 759 | 0 / 0 |
| mirror · `silence-10` | 60 / 57 | 770 / 803 | 0 / 0 |
| mirror · `reset-last` | 32 / 30 | 802 / 770 | 0 / 0 |
| mirror · `reset-off` | 0 / 0 | 0 / 0 | 949 / 949 |

## Pictures from play

- [992](../../deliver/Horror%20VR%20Game%20-%20992%20-%20Fire%20panel%20before%20and%20after%20the%20Reset%20instruction%20changed%20in%20emulated%20VR%20-%201280x2100.jpg) · Holding Silence / Before / both buttons named / Now / hold Reset. 1,280 × 2,100.
- [993](../../deliver/Horror%20VR%20Game%20-%20993%20-%20Lifting%20the%20left%20finger%20and%20pressing%20Reset%20again%20with%20time%20saved%20in%20emulated%20VR%20-%201280x2100.jpg) · Left finger on Reset / After a one-second pause / Press again / 1.5 s left. 1,280 × 2,100.
- [994](../../deliver/Horror%20VR%20Game%20-%20994%20-%20Flashlight%20in%20the%20left%20hand%20and%20the%20right%20finger%20finishing%20the%20repair%20in%20emulated%20VR%20-%201280x2100.jpg) · Flashlight in the left hand / Right finger on Reset / Green / repair complete. 1,280 × 2,100.

MEASURED: the top of 992 shows the last step before transfer. Its lower rows compare the same transfer step. In 993 the last two views share a rules time but differ by one body step. In 994 completion occurs at 50 s and the final picture is at 50.25 s. Seven details at 2×, two full pairs, no brightening. The nine rows were inspected at full size. Each sent JPEG decoded to the same RGB as the copy in the repo.

[Preview 06](lead-991-night.md#preview-06) is the existing silent desktop edit, not a recording of these tests. Flashing lights at 13–14.5 seconds. The sent copy kept the original H.264 payload and timing. No new movie, sound generation or final render.

## Independent controls

MEASURED: [42 game checks](../../tools/handpart.mjs) and [124 XR checks](../../tools/xrpart.mjs) passed on the joined code. The isolated game check used a simulated source and set positions, not a walk. With either hand, the first Reset line appeared after 2.5 s of work on the equal split and 4.0 s on the fallback split. The latter left 1.0 s on the clock. Both uninterrupted controls finished at 31.5 s. The two interruptions delayed completion to 33.5 s. These times are not those of the stick visits. The game and XR checks cover the fallback separately from the browser's loaded room.

The [cue check](../../tools/lib/alarm-reset-cues.mjs) derived the expected words from earned quarters. It checked the game text, displayed line, both projections, active ring and both moving faces. The old and new logs were checked separately. Only then did copies with the old words go through R516's unchanged verifier. No saved log was edited. The original 18 + 22 altered cases were rejected, as were 8 + 10 + 10 new ones covering early or late wording, timer, wrong ring, clipped eyes, stale words at green and the two returns. The displaced tip was a separate check.

MEASURED: the [paired reader](../../tools/lib/alarm-reset-check.mjs) checked 121 replies for 120 distinct resources per visit. Separate every-step replays covered 3,033 and 3,153 body steps. The known differences in cap motion between display rates remain separate from the matching repair credits. Smoke passed on the merge. The standard client reached the office at 12:05 AM with 119 replies at 1,280 × 720. Film frames 0, 45, 123, 240 and 359 matched the previous software control in normal order, reverse order and a fresh page. This does not measure headset speed.

## Workspace and corrections

MEASURED: 23 approved pictures verified. One renderer per machine. The comparison retained SwiftShader on all matching visits rather than changing GPU. The lead's isolated trial used independent files for the six owner paths. Older hardlinked trial bytes were checked against the pre-merge tree after checkout. The two optional musl libraries unused by the active glibc installations were compressed with metadata and verified by decompression. Keep `out/work/optional411`, including the original metadata directories, with `platform411.mjs`. Its `check` action takes the map digest in the table. Restore only into vacant paths with enough space. The separate Preview 01 scratch copy was restored and verified.

- `411nightOwner` exit 1. A quote in a shell check made build run as a command. 411verifyOwners verified both original bundle hashes, parents, trailers and file lists on the unchanged branch. Log `671f33bd18b725f6410bef0957fd4f361e2fca6430a8d01befd0c086c01e68a2`.
- `411lab` exit 3. The space guard stopped preparation after two seconds with 2,098,644 KiB free during Git repacking. 411labReady checked connectivity and the isolated trial from the original bundle before testing. Log `d46b983f836072472a00e6973c7449a33ec92df9de0df399f85efaa208fd96de`.
- `411pictures` exit 1. Line numbers copied into a helper failed syntax checking before it could draw. 411plates used the corrected file against the same recordings. Log `b6a552e7c9300b29211ac2d819e96fad3a44b2e677a4f2e0fcbef1cc9281f46d`.
- STATED by Night: the first owner-only smoke could not load the capture in the new worktree. It passed after the missing ignored 2K texture inputs were supplied. MEASURED separately on the combined tree: smoke and all five Film hash comparisons passed. This does not replace the record of the failed try.

## Reproducing the check

[Commands and directory order](../../FLOWS.md#reset-instruction-in-vr). The five decoder receipts cover the full images on the recording machines. The lead has the original compressed visit and observation records, selected lossless images and the five adjacent receipts. Do not confuse the aggregate RGB digests with the number of images decoded locally. The single renderer slots on the lead were Film determinism, smoke and the browser client, not three new films.

| Record | SHA-256 |
| --- | --- |
| R516 control | `f4555454bc30ebe530ef8854f36524faf9c974c6bbea8612b4d0e0a9bb35668d` |
| R517 paired and swapped visits | `2819d430835e8289b821da1fd1ce03da1034a314fc3e6f30ec90f267e67c2685` |
| Per-step controls | `2cc3d3be66d75093d415b4315a407aff2fe4d9cfe637939d435c1440bfa01ec6` |
| Mirror observations | `84c60f847fb2ac93b9740b0110a3c187f6f0ebf78c36d093db8d2d292d3a63f0` |
| Compiled script | `9d64d6657edc8217d9d2d2ccbca4a6244c61ac9b765144b427bced18a2fed8ad` |
| Compiled package inventory | `dbbc5e06b44c15f113d5ff3bc1f87e4c1cd6b3bc326808ab92f94d85829eade4` |
| `accepted411.qa` | `6bcccc466a320bf9a9cca5943b55175033220b9ba412d444a83c0ce4d96361e2` |
| `ready410.qa` | `9d77e80361a30bb7483594b6c3ed2082166ba1b90596dbe39cbe8140f898311e` |
| `proof321/record.json` | `7d1820722cbcecd8220b26ca7f939c4c8b999d1afb490174deea7edf62a23546` |
| `preview321.json` | `0e50cef35c6ed07a8b64ab95ec22086231b0b2be457b45bcf5b32d7da652a6a0` |
| `owner411-receipts.qa` | `29976df54933b949cb01326aadaad59205e7ecf0ef4bfa07834e7f45e26f378f` |
| `trial411.keys` | `644e172020e76449a2c575778c865147e36fc83ae751b773e6fb0cd7093dbfa5` |
| `trial411/out/handpart.json` | `0ba174706f5b3e696a78e6130d595210f4248f2c9e5a45cc00ae842953e0e2aa` |
| `trial411/out/determinism.json` | `623104f4d0b910e7ece6be89ef9aed3d62e521d9b8b229e9c8338dd74cb48acc` |
| `optional411/map.json` | `0518e615badc19e8613be70d1bb937d1c92a4cc7bfe148aa19cd0b6e64e64c3e` |
| `space411.json` | `76f34cc40b07605ecfab8798aded195ecb9a202acc4e50ffa754268127c3921d` |
| `owner411-night/night-r517.bundle` | `2da550ce5569ad4e4160825b196f0f026c20dbdad32f2d46ea5b0ff2b6e21f17` |
| `owner411-xr/vr-295-xr-110-hand-part.bundle` | `807e1b3cbe048e91579a44aa1f40ab657bd9853db1b6a6b02a621c88b96b9ae2` |
| old-hold · controller | `661aa1ce81323d7cde63b44e228238e02dd80bfc5b48c1ac42d2b2f79dddd53c` |
| old-hold · program | `58ff5c720e24341f6ce6a6629d9a65d33c7c5a53bf209c4e65bf3ce87272d17b` |
| old-hold · visit | `fca23ad3212342f6cff631914797afdb9387aa1d2a20e9a6aaae2d79e3509354` |
| old-hold · observations | `122b5e4f484e1678d730c93f7732d442d9a7e30f5ee07041536b091b2565ebda` |
| old-hold · inventory | `cabb579ac97998360e651efec208e5175a57fe5cb63cd18d9564729837f59604` |
| old-hold · full decoder receipt | `39ef247e55707f4ac53f4fa67d1f717a7b4609766ee1245756cc604e0b2aa50f` |
| old-hold · all stereo | `3e7df03271c606e10a2d97435ec944a6050e26ff8fc1e756d35d86014605d634` |
| old-retake · controller | `9ee17e80169d620e145ffdd242e5eb0739d3521a578c95531b0252693e5ad959` |
| old-retake · program | `66da331ee2474ac4b1e9a54974c9644cddd5e7c4e8dd25ee2fb954031bec1dc2` |
| old-retake · visit | `08894cac2b4fecb47fd3468d8874bdc5088103d529f4b22a497cb0ec746c013d` |
| old-retake · observations | `40160a77c8bd65d703cc31608af40d07ec5471df0c72983d94499cfdcfbd63f8` |
| old-retake · inventory | `ec0a8af707c6cf19610e9ff20ee961cf03fdd1d72e573d9e63fb38ff511e9a1a` |
| old-retake · full decoder receipt | `ef8b35b78c6a7a9278535cbeab68af044fc08e9cab5bb07267136f7fe6b03690` |
| old-retake · all stereo | `72f65c9729b30f1c4b3567398c8cab4e43b9eda5083e306636bbb44a21321f48` |
| hold · controller | `661aa1ce81323d7cde63b44e228238e02dd80bfc5b48c1ac42d2b2f79dddd53c` |
| hold · program | `58ff5c720e24341f6ce6a6629d9a65d33c7c5a53bf209c4e65bf3ce87272d17b` |
| hold · visit | `e2f5ee06f615402c8ff6a8c3ff6d277c4e437637e8d656b40e3fd9ef2fc9f019` |
| hold · observations | `c483879f3bbf98aee0bebd5744304ce3e54fe0114cdf44094a8502362a3e3252` |
| hold · inventory | `18647e06b8a01900a9de8968c6cdfd3ce1bc83b7454baa03f1cbc2e8227ee465` |
| hold · full decoder receipt | `3ff4d7671cbd0eee4bc1d32fce0a4a374c0494c38eef51a509e07a3772c99394` |
| hold · all stereo | `f91c5d3d4fdeac675ed564939040284be1819a1198473e6c58fcc0b48f48ca92` |
| retake · controller | `9ee17e80169d620e145ffdd242e5eb0739d3521a578c95531b0252693e5ad959` |
| retake · program | `66da331ee2474ac4b1e9a54974c9644cddd5e7c4e8dd25ee2fb954031bec1dc2` |
| retake · visit | `48aed8ad2f009553a09cc0a83c1a973ce6a2dcc6197e37da48d836fa32583304` |
| retake · observations | `1ea251aea8fac9733bb6b817b5a1d8560315116b8e3566f4fe0a9beaf29860b3` |
| retake · inventory | `3e4ef17dc9f59a735a8a01c0ac4a59b6863cf9f7cd92b916247514bf63daea99` |
| retake · full decoder receipt | `9cf368a4f5f3311092f3be42d3a52a83d33284e817976c0721ed3d1fb43bc5ba` |
| retake · all stereo | `de37fa4d20ba292d06f4bd40661048090c343fecba77307aa50a9d99b098a9fd` |
| mirror · controller | `cb517675f23eeb3651939222b223696c7458b94664eba541f57d6a31d01bf6df` |
| mirror · program | `1cb8657aea52815ad70262a3e1de4cb632f633d9b1eee93f8eecbc689e9a92e8` |
| mirror · visit | `8bbb4fcf114954fa9661228410e077e828450d59679235faeded87be5fa78b96` |
| mirror · observations | `d3f4ab84c7ef213d6c2f3b1a1672ef59407d6a5f85031fbfe308306f898d9f5a` |
| mirror · inventory | `7f9d756704549d86667bf38386099b8fa2a8fd3c98a657b783d8c8014431bdff` |
| mirror · full decoder receipt | `f0542079aa507c5b8a128f38c7bfa27d8e491dcc47dc991b251015a2d36f95fd` |
| mirror · all stereo | `5c0d693c1b396b3f98c4be133cc64f53786e3815f3bc2344718fff12808f4298` |
| hold · rules | `fd826554ffc8958d36c6bc47d3b1fc0b9b6c5abac80adeedcccbdd71437c575e` |
| hold · observed | `a72bd4e805e1be8f61fc0769d99716425339edc7b44deb667214fa28e00a96ce` |
| hold · prompt and eyes | `75ff4d5a5a8ddef5698811c94f67b53dbf92a2f1fc701206b48ffd3436cf3e27` |
| hold · each step | `0dbae9aab26106275091808ceb9da83b2b9a226a762a2c1fb309d9e4c316fe76` |
| retake · rules | `c29f24696f88159ff9ae7d3acbcce72243f3c09db6aac57414b89b004e46639f` |
| retake · observed | `fac160e3e6f104e731477dcbf627818d9da677d569b691b9a5e423505e6e222b` |
| retake · prompt and eyes | `7a7632bebf5e59b79253f0ac00fcf8ee53867e5be2515dd2303f989c19c95905` |
| retake · each step | `6b898f7241cfea6d784994fc47e447bea6377e2dd7aa899ec17c57e0dff390da` |

## Next check

[R518](../REQUESTS.md#L1076). The [earlier repair table](lead-934-repairs.md#what-worked) records J2 with seed 44, a four-second job. It did not establish how a player recovers the handle in the loaded room after losing a controller. Play seed 44 from the office to the Staff phone by stick. Establish a normal pickup, return and regrip before comparing a lost pose with a fully absent controller that comes back closed. Check fresh open and squeeze, progress, handset position, tablet and cue clearance. Separate the room’s spring handle from the fallback ear gesture.

Keep [the R413 distinction](lead-826-827-starting-a-hold.md#827-r413--conditional-follow-up-to-vr-209) and the [accepted full-return rule](../REQUESTS.md#L739): a hold already ended by full absence must not start again simply because a closed controller returns. Do not treat a still-present button with a missing position as proof of full absence. The [room part](../../src/xr/fix.js) springs back. It is not the fallback handset carried to the ear.

R506, R510, R512 and R515 remain open. No fourth route to Storage, no quality restart, paid sound, public release, freeze or final. UNKNOWN: physical headset operation, player readability, remotely served revision and finish date.
