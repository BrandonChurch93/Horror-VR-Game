# What gets in the way of Camera 1

Dec 21, 2026, 2:09:31 AM MT. Lead 1022, job 404, rough Phase 5. MEASURED in the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b1be97053a753ba9d32fc46be25fbeccf928e597) with Quest 3 emulation. No change to the playable branch's game files, hosted preview or public availability.

The large white instruction in the guard's view and a faint trace inside the security feed are separate faults. In [967](#what-the-pictures-show) removing only the key instruction exposes the label without removing the countdown. At the empty rail, Camera 1 can capture the previous prompt even when the player sees no direct message. Keeping the prompt out of that camera does not solve the first problem.

## Following the key and the tablet

MEASURED: replayed the early release in [R505](lead-1021-case-words.md#same-chase-and-hands) from the title and office. The recorded stick and hand commands expanded to the same inputs over 7,444 steps. There were 596 controller packets, 497 rule decisions and 516 checkpoints shared with R505. The case locked at 122 s. This was a recording of an existing live route, not a new full-night win.

The new trace adds displays around both uses of X. At 12 common checkpoints the empty hand carried a different motion history. The [reader](../../tools/lib/tablet-motion-read.mjs) reconstructs each history from the corresponding controller samples and their times, then compares the remaining state. Two common display samples differed, at 7,204 and 7,207. This is not a claim of equal pictures at different display cadences.

| Case state | Sampled every step | Tablet up | Screen submitted to eyes | Screen fully in both views | First absent |
| --- | --- | --- | --- | --- | --- |
| Unfinished | 7,172–7,220 | 7,173–7,203 | 7,173–7,219 | 7,173–7,206 | 7,220 |
| Locked | 7,367–7,415 | 7,368–7,398 | 7,368–7,414 | 7,368–7,401 | 7,415 |

In both inspections the model was still being drawn for 16 steps after toggling the tablet down. All 98 moving images matched their own first held images. A held redraw stops simulation time, not necessarily the camera shutter. This distinction matters in the rail control.

MEASURED: at 7,203 the instruction changed 202 / 242 pixels in the projected header row and 168 / 235 in the job row. Its footprint with the timer was 123 × 31 / 126 × 31. The two unused rows offered a longest horizontal run of 90 / 93 pixels. Simply pasting the current bitmap into those rows would not fit. This does not rule out reflow.

| Unfinished case | Instruction, left / right | Countdown, left / right |
| --- | --- | --- |
| First step down, 7,204: picture | 765 / 1,060 | 235 / 232 |
| Next step, 7,205: numbered tiles | 50 / 126 | 11 / 53 |

These are changed RGB pixels whose centres fall on the indicated surface. They are not counts of hidden letters, a legibility score or a count of concealed creatures. For each comparison, remove just the named portion on a copy of the live texture. Keep the other words, time, hands, tablet pose, lenses and job state. Restore and require the original held image back. The [pixel checks](../../tools/lib/tablet-motion-pixels.mjs) use both original 320 × 320 eyes before any magnification or JPEG encoding.

## Storage and the empty rail

MEASURED at a controlled start: in Storage the free glove travelled 120° in 24 moves with the flashlight in the other hand. Both assignments earned six seconds of work and completed at 9.5 s in the fixture. At step 242 the tablet was raised with 5.5 s still to do. The wrist was at the wheel, not at the point of the later clear-tablet view.

| Free glove | Instruction over picture, left / right | Instruction over tiles, left / right |
| --- | --- | --- |
| Left | 411 / 324 | 0 / 0 |
| Right | 189 / 217 | 94 / 135 |

At the closed cloakroom rail the trigger was pressed at step 37. In all 23 raised checkpoints the headset suppressed the direct warning. Looking away and lowering the tablet at 163 brought the warning back across 583 / 754 picture pixels. It was still present at 186 and expired at 187. Preserve [the warning rules](lead-896-headset-warning.md) when fixing the overlap.

MEASURED geometry only: at 241 offsets from −120 to +120 cm, in 1 cm steps, no single vertical translation kept the complete case board inside both eyes and clear of the tablet for all 47 simultaneous displays. The complete surfaces include their transparent margins. The wheel alone admitted +29 to +45 cm for the left grip and +26 to +45 cm for the right. This is not a safe placement recommendation; it ignores where a threat, handle or other text might appear.

## A previous prompt in the feed

MEASURED: the normal game submitted a prompt to the security camera on three of 13 rail exposures. In a separate recording, a test hook omitted that single mesh only while Camera 1 drew the scene. It was restored for the eyes. Both visits used the same commands, events, shutter order, final state and 121 resource requests. Their title clocks started at 257 and 272. Each was compared against one fixed origin for all 37 packets and 30 saved checkpoints.

Only exposures at 39, 112 and 254 changed. Of 82 matched stereo pairs including held and control redraws, ten changed. Here are the six moving displays. Every changed pixel projected inside the camera picture. The direct warning was absent on these displays.

| Moving step | Last exposure | Left | Right |
| --- | --- | --- | --- |
| 39 | 39 | 9 | 8 |
| 43 | 39 | 7 | 8 |
| 112 | 112 | 9 | 8 |
| 152 | 112 | 9 | 8 |
| 254 | 254 | 9 | 8 |
| 298 | 254 | 11 | 10 |

At 152 and 298 the first held display refreshed the feed. Looking only at still redraws would miss those two differences. The 7–11 changed pixels per eye do not establish that someone can read a second message. A submitted board alone is not evidence of a visible difference. The full [camera comparison](../../tools/lib/tablet-motion-camera.mjs) checks both the submitted mesh and the resulting images.

## Unmerged camera trial

STATED by the VR owner: VR 281 puts a temporary visibility guard around the game frame, restoring the original prompt state in a finally block before the hands, words and eyes draw. The initial test compared unrelated parent identifiers and failed one of 18 checks. Both logs are retained. MEASURED: verified the bundle, three changed paths, parent, tree and attribution, then reproduced all 18 corrected checks on an isolated source copy. In 240 simulated frames, visible boards during the game frame went from 157 to zero. Two deliberately wrong restorations each changed 208 frames.

MEASURED independently: ran both real word modules on the captured head poses, prompt strings and exposure schedule, including held displays. Simulated an exception as well as a normal return at every display. The returned word state, position, scene visibility for the eyes, texture revision and recorded canvas calls matched the original after every frame. No pixels were drawn by this test.

| Route | Packets | Displays | With prompt | Throws | Exposures | Old with board | Trial with board |
| --- | --- | --- | --- | --- | --- | --- | --- |
| left | 62 | 158 | 149 | 158 | 10 | 8 | 0 |
| right | 62 | 158 | 149 | 158 | 10 | 8 | 0 |
| rail | 37 | 89 | 44 | 89 | 13 | 3 | 0 |

Across 405 displays and 405 exception checks the board was present at 19 of 33 simulated shutters before and none after. This is evidence about scene visibility, not a compiled fix, font rendering, headset performance or the direct overlap. The old and proposed word modules were tested separately. No runtime change was merged.

## What the pictures show

- [967](../../deliver/Horror%20VR%20Game%20-%20967%20-%20Camera%201%20with%20the%20key%20instruction%20and%20with%20only%20the%20timer%20left%20in%20a%20test%20redraw%20in%20emulated%20VR%20-%201280x2100.jpg): the last raised view before the final key turn, then two matching crops with the action present and omitted while the timer stays. 1280 × 2100.
- [968](../../deliver/Horror%20VR%20Game%20-%20968%20-%20Lowering%20the%20tablet%20before%20the%20last%20key%20turn%20and%20checking%20the%20locked%20case%20in%20emulated%20VR%20-%201280x2100.jpg): first step down, tablet gone and the later locked inspection with the light off. 1280 × 2100.
- [969](../../deliver/Horror%20VR%20Game%20-%20969%20-%20Left%20and%20right%20grips%20on%20the%20Storage%20wheel%20with%20the%20flashlight%20in%20the%20other%20hand%20in%20emulated%20VR%20-%201280x2100.jpg): left grip, right grip and the later check after fixing the burst pipe. 1280 × 2100.
- [970](../../deliver/Horror%20VR%20Game%20-%20970%20-%20Looking%20away%20from%20the%20cloakroom%20rail%20as%20the%20tablet%20drops%20and%20the%20warning%20expires%20in%20emulated%20VR%20-%201280x2100.jpg): the raised tablet facing the rail, the first step down facing away and expiry. 1280 × 2100.

The entire paired views are shown at 2×. The last two rows of 967 are matching 4× crops. The last is the test redraw, not gameplay. In 968 the instruction still traverses the tablet on the first step down. The lower locked view has the flashlight off. Do not infer cause from the difference in lighting. The two grips in 969 put the words in different places; the third row occurs after the repair. In 970 the white message appears over the descending tablet and is no longer there at expiry. Captions are outside the eye images. No exposure correction.

[Preview 06](lead-991-night.md#preview-06) remains the latest finished desktop preview, not a recording of these tests. Silent, 26 s, 960 × 540, 30 fps. Flashing light at 13–14.5 s.

## Next playable check

Test [R507](../REQUESTS.md#L1053) first on a detached compiled candidate. Compare the ordinary rail visit with both the unchanged game and the camera-only control. Require the same controls, body, timing, repair and refusal state, the same eye prompts and the expected camera changes only. Compare moving and held displays separately. Repeat the left and right wheel grips and the case lifts, including their first steps down. Preserve the R505 key text and the warning before expiry. Check actual exception restoration, smoke, deterministic Film controls and the gate before deciding whether to merge.

Keep [R506](../REQUESTS.md#L1052) open even if that succeeds. Test a tablet-aware layout against picture, header, list, button, countdown, grip and creature visibility in both eyes throughout the return. No teleport, moved creature, narrower view, global prompt removal or fixed-height guess. Preserve the earlier R436 rejection and R503 evidence. Physical headset results, human readability and the hosted revision are UNKNOWN.

## Verification and recovery

MEASURED: Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, local compiled 130-file package. No page errors, blocked resources or failed requests in the five visits. The [recipe](../../FLOWS.md#reading-the-vr-tablet-in-motion) keeps these controls separate from the earlier R505 evidence. Rejected 98 altered copies across the four primary visits and five separate alterations of the camera comparison. These are diagnostic checks, not a quality round.

| Folder under out/work | Visit SHA-256 | Observation SHA-256 |
| --- | --- | --- |
| `lift404-early` | `36752cb135187c0c40c321a9986b41852805f35455c9d40fcc5df28b90ee2a9d` | `56952cb36e6138e1129da68a211a2623ea74cdb60c474e6a9a89bd3c6a914a45` |
| `lift404-left` | `eb99397ca0d11db5c61491c5c189e50cb740716b27e2cea254f22710b8bf1657` | `0d2a7f54a5be6454fdb73457bab9048acae477a15b8669c512b38fa6a325826f` |
| `lift404-right` | `7a80c324a9c058012a0b58a16ac5fb2725399d90f6c8692a77a3b630b914c0c8` | `91505973c74d5e36cf97323bd6b4230135f3c239b73074d4212331e82980a047` |
| `lift404-rail` | `b1fd46f8a083aeaba0ca7faac301fad061d9b31690e00749641ed218ec84fb9c` | `e1316f6bdad24ec95f49e91e48e2f36d2609078cf67cf6f962b38f7f245e6c6b` |
| `lift404-omit` | `a5af928dc68b7924691a9b4b0b1bafdff910c21c7d7e50837c3c2b36c488c1ba` | `7a012b15d1a4e959f3f28a2026ca7233b408e59ae10b8dc5dd47bf69c920587c` |

| Item | Identifier |
| --- | --- |
| Game | `b1be97053a753ba9d32fc46be25fbeccf928e597` |
| Game tree | `cd1297cef965642c455139a42060e31db1d864c0` |
| Compiled manifest | `1c7bbaea0dda45f7d0e2fe73bda310708cf4197eaf3e370af3881bac77e3fa85` |
| Parent records | `08dfa8690656309016420bc7a1b21499dea07e96` |
| Parent tree | `481c4a33c811afd582a69c1dca02d843e809cba0` |
| Unmerged VR 281 | `b45566c4c095676138fdf5a17f200783388279bd` |
| Unmerged tree | `4ae8134ecc5b197ad56c599c556252796ba6d039` |
| VR bundle | `7c96bb34014239ae14d65015624df087b55693801e09b5ea1954504af12b828e` |
| Owner manifest | `a2cab1a6b3a996b1875b125ccdc1661dc75c9d9dab6dd6dcb2dd53669051ad6b` |
| CPU test | `6c8f747b0ae5646534000cbc28f628eebb571c5d50b9d297ae2be066d00893e8` |
| Real-input preflight | `8282830ef1301618883463d14423e6a36eae8f76baec773a29b78c3de2966ba1` |
| Camera comparison | `9f1cfa91870e19e183034ec486a74527469aff59a92ad76f2710679c41d833d0` |
| Plate record | `71524322fe17d6136349abbd4cb77da2819e3caaf6153e74447a3d45274f7722` |
| Signed preview recovery | `6bc1d5d3a1fdcc83059b3454854c4f62ac70cb83da823e624bb5e9e2f3f6592c` |
| scripts404.br | `cbdadeee6315b813337ebc4cdabd72eb7b41f6c35899e14790abff8eaf5cee29` |
| prints404.json.gz | `e9ebc171b730b5bb701266bdb16f7ebfdb5757d342ff0a2865e0cbafb3ab6791` |
| packdocs404.json | `4064a1a8601661378294d496ea01dd18e4ff8364f99f9a3ab670d7d4bfb01569` |
| notes404.bin.gz | `8ea114b6d36d83be02b6a527ac67eb118806ef41cf7a75420159f10789e16d40` |
| receipts404.bin.gz | `1de299d244b980d73756949b7fd53efc04a26f0a32834d1787f0541881f35b9c` |
| Lead manifest | `20e7457db3686e21c3ca22cef02aac7b55ec3e6cb9b40b2e981f4983900a88a0` |

In the retained lead workspace, check the original byte digests under `out/work`. Use the matching `scripts404.mjs` in a lead slot for the five archived scratch JavaScript copies and `prints404.mjs` for 12 detached display copies. For either, use `check SHA256` with the archive digest in the table. Use `restore` instead of `check` only for a needed historical audit; the print script also requires the saved relative path. The pack manifest covers 36 Git objects checked after native packing without moving any ref. No tracked content was removed.

For an archived task output use `node out/work/receipts404.mjs check SHA256` or `node out/work/notes404.mjs check SHA256`. Substitute `restore SHA256 BASENAME` to restore one named file. These hold 975 and 357 receipts respectively. Four needed for rereads were already restored. Keep the archives and their reconstruction scripts. Check reserve before restoration. Do not edit through shared links or discard the six unrelated untracked JSON files.

### Preserved first checks

- `404earlyRead` exit 1. Extra displays change the empty-hand history. Recomputed the spans from both sequences before comparing all other fields. SHA-256 `622393ec1d84a7322dcd054f579831a75447a5f809086b7c1027f138d177c0d5`.
- `404leftRead` exit 1. The reader asked for a non-existent story field. Read the actual logged wheel and fault instead. SHA-256 `e39f77f579cfdc0c2ff9135a00202abd5aada0aec9bacd309bae5d62c587a72a`.
- `404leftProof` exit 1. The 651 refresh is on the held display. Bound the shutter to its display rather than just the simulation step. SHA-256 `ef6d643e025916cab988cce23ae4a19cd2ca5891ae8b6f181dabf479a27d0558`.
- `404sheets` exit 1. The first caption check assumed the wrong work value. The case has 2.75 s on the door and key together. SHA-256 `92791ae507587e6e6b9790178627d440aca777e4a9612109918ae306d3dd673e`.
- `404plates` exit 1. The last raised view after the lock is with the light off. The sheet now says so. SHA-256 `88485ae7d2a4006916f7dd99115cc7f57e8580509f304eccacf4aaeb1377cafa`.
- `404cameraRead` exit 1. The title offsets differed. Subtracted only the verified origins (257 and 272); kept all relative times and challenged a one-step slip. SHA-256 `8a9d7bacc5451090c12a359bfc0db8faca6e18e202c5c668735401f9c9535ec5`.

The corrected readers and captions used the same recorded visits. No failed recording was substituted for a valid result. The trial owner failure is kept separately under the owner manifest.
