# A way back to Security when the cameras fail

Dec 24, 2026, 4:07:32 AM MT. Lead 1124. Rough Phase 5. [R659](../REQUESTS.md#L1311) on night 1180, game a5f56aa1f0fb20e343b3d86032b6e30066597c2d.

MEASURED in emulated WebXR: The Listener caught the guard after the drinks trolley rattled. Crossing one metre earlier avoided it. Holding Restart for eight seconds brought back the Lobby and Great Hall feeds. The guard made two repairs in one night. The player could see that the cameras had failed but not where to fix them. This records the defect. The game itself has not changed.

## Pictures

MEASURED: complete live pairs from the same managed T4, 640 × 640 per eye. Read each sheet down. Captions are outside the eyes. No exposure adjustment, crop or diagnostic redraw. The creature is a stand-in.

- [1327, outage and escape](../../deliver/Horror%20VR%20Game%20-%201327%20-%20Camera%20outage%20and%20a%20left%20grip%20exit%20from%20the%20Storage%20sheets%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 17821, 17913, 17986. The time in the caption comes from the game log. It cannot be read on the tablet. The grey handle goes green on the squeeze.
- [1328, the failed crossing](../../deliver/Horror%20VR%20Game%20-%201328%20-%20Listener%20stand-in%20catching%20the%20guard%20after%20the%20trolley%20noise%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 20326, 20596 + 6, 20596 + 22. The knock starts a hunt. A tenth of a second into the lunge, only part of the Listener has reached the bottom of the image. The head is still a plain shape at full reach.
- [1329, Restart and the two feeds](../../deliver/Horror%20VR%20Game%20-%201329%20-%20Holding%20Restart%20and%20checking%20the%20Lobby%20and%20Great%20Hall%20cameras%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 21256, 21601, 21661. Four seconds remain on the timer. After finishing the hold, the guard checks the Lobby and switches to the Great Hall.

The [recipe](../../tools/lib/relay-stills.mjs) checks both eyes against the moving frames. All nine pairs were checked before sending. Existing [Preview 06](lead-991-night.md#preview-06) is a different night. It is silent and contains flashes at 13–14.5 s.

## The two approaches

MEASURED: [the controls](../../tools/lib/relay-office-live.mjs) use sticks and tracked hands from the title. No save state, automatic turn, time jump, forced repair, camera placement, teleport or enemy edit. The probe ends early. The other seven visits repeat 404 inputs through step 9436 and 630 rules samples. The guard fixes the Storage valve at 125.25 s and hides among the sheeted figures on the second grip. Steps are simulation updates, not rendered frames.

| Visit | Packets | Stereo poses | Last time, seconds | Result |
| --- | ---: | ---: | ---: | --- |
| Probe | 319 | 1 | 127.25 | Clear tablet after the valve |
| Open hand | 435 | 3 | 171.75 | Still hidden |
| Sneak | 435 | 3 | 171.75 | Three metres clear |
| Walk | 434 | 3 | 170.25 | Three metres clear |
| Sprint | 430 | 9 | 160.5 | Listener catch |
| Trolley | 655 | 11 | 343.25 | Listener catch, J11 open |
| Shallow press | 721 | 8 | 362 | Neither camera works |
| Full press | 721 | 45 | 362 | J11 fixed, both cameras work |

The early grip at 9467 worked. A sprint started a hunt at 9540. Four running sounds reached the Listener, then the catch at 9630. The sneak and walk test only a short interval.

In the longer visits the Statue woke at 270 s. The camera server failed at 280.5 s. The guard checked the tablet, lowered it and took the inside grip with the left hand at 17913. The exit request occurred once, at 17925. The sampled views from 17926 through 17970 were black. Movement resumed at 17971 with 17/18 of the fade still present. At 18165 the guard was sneaking and the fade was gone.

The [return walk](../../tools/lib/relay-route.mjs) starts after 18766. The first crossing hit the drinks trolley at 20325. The Listener heard the knock immediately and seven walking sounds starting at 20505. After 53 m the Listener caught the guard. The other route crosses one metre farther north and makes up that metre south of the crossing. The Listener heard nothing new after the valve repair. The walk after 18766 measured 61.466667 m in both recorder tests.

The [hearing check](../../tools/lib/relay-hearing.mjs) measures distance along the walkable path before the Listener moves. At 20475 and 20490 the distances were 9.624967 and 9.246995 m, outside the 9 m walking threshold. Sampling after the Listener moved would falsely count two more sounds. Six deliberately changed records were rejected. This checks game events, not the sound mix.

MEASURED: on both failed runs the Listener was outside both eyes at contact. At the trolley catch, removing the Listener found 3,287 / 1,776 strong body pixels at +6 and no strong head pixels. At +22 the counts were 304,206 / 300,612 for the figure, including 226,935 / 226,541 on the head. Both eyes were black at +85. Left and right counts are separate. They do not prove recognition.

## The missing location

MEASURED: at 17761 the tablet started to rise. The strip was outside the frame and the outage card and tiles contributed no visible pixels. At 17821 all nine tiles, “No picture.” and “The camera server is down.” were visible. The submitted text also included “2:28 AM    Camera 1 of 9: Lobby” and “Broken: Cameras (Security office)”. Both lines were lost in both eyes.

The [pixel checks](../../tools/lib/relay-eyes.mjs) compare each moving eye with draws omitting the prompt, the tablet or both. The [geometry check](../../tools/lib/relay-mask.mjs) traces a ray through each pixel centre inside the strip. The tablet is nearer than the hiding shell. But the [opaque tablet](../../src/game/tablet.js) uses AlwaysDepth while the [transparent shell](../../src/xr/hide.js) ignores depth. The shell can cover the tablet despite having a lower render order. Removing the exit words alone did not recover the text.

| Strip quarter | Pixels L / R | Under solid mask L / R | Changed by tablet L / R | Changed by tablet without prompt L / R |
| --- | ---: | ---: | ---: | ---: |
| Top | 2,285 / 2,357 | 2,074 / 2,138 | 148 / 153 | 148 / 153 |
| Second | 2,311 / 2,391 | 2,311 / 2,391 | 0 / 0 | 0 / 0 |
| Third | 2,339 / 2,411 | 2,339 / 2,411 | 0 / 0 | 0 / 0 |
| Bottom | 2,373 / 2,447 | 2,373 / 2,447 | 0 / 0 | 0 / 0 |

The highest channel value among the differing top-quarter pixels without the prompt was 2 per eye. In the lower three quarters the tablet contributed nothing. All 218 / 225 nonblack pixels there with the prompt removed had RGB 138, 143, 150 and intersected the projected exit handle. Removing the tablet did not change them. A raw peak of 150 was not evidence for a readable line.

## Restart and the camera switch

MEASURED: at 21016 both visits began with the fingertip 5 mm into the button. The [threshold](../../src/xr/numbers.js) is 6 mm. Holding at 5 mm earned no time. The other visit advanced the left fingertip an extra 3 mm. The 32 quarter-second checks gave eight seconds of contact, 31 ongoing repair cues and one completion at 21495, 358.25 s. The light went from red to green. Body, camera selection and actor positions matched the short press. Neither attempt started a hunt.

The [security shutter check](../../tools/lib/relay-shutter.mjs) verifies the lens, exposure time, surface and texture. No refresh occurred while J11 was open. After repair the Lobby updated at 21542, 21548 and 21601. One controller press switched to the Great Hall at 21602, with further updates at 21608 and 21661. At 21601 and 21661 the poses and lenses match between attempts. Only the shallow press still showed the failure card.

Only at 21601 and 21661 did a comparison redraw differ from the moving image. Each crossed the camera refresh interval within the same step. The later draws matched after restoring the scene. The pictures use the first, moving image. The last rendered step was 21722, night time 362 s.

## After the recorder

MEASURED in rules and controller replays only. The [stationary controls](../../tools/lib/relay-after.mjs) stay at the recorder. With light and tablet down the Statue caught the guard at 429.5 s, regardless of repair. With either light or tablet up after repair the catch came at 420.75 s.

The [locker tests](../../tools/lib/relay-cover.mjs) repeat the 721 packets through 21722. The guard sneaks 6.15 m to x = 21.2, z = 38.7 and squeezes the middle locker handle at 22242. Both pulls reach 199 mm. At 22279 one stays there, the other reaches 201 mm. The short attempt never enters. The Statue catches the guard at 444.25 s. The longer attempt enters at 22291 and reaches cover at 22366. The closest Statue pass was 1.2296 m at 447.25 s on patrol. The Lamplighter woke at 510 s. The case in Antiquities opened at 517 s. The guard was still hidden at 538 s with J7 outstanding.

UNKNOWN: the rendered view from this locker on this night, whether the guard can repair J7 and reach dawn, performance and comfort on a physical headset. Rules results do not establish any of these.

## Cloud check

MEASURED: [one managed T4](../../tools/cloud/glance_probe.py), app ap-T2YBOSyhowmw8ZISMyplEo, call fc-01MAKTR68DB3DSE8KYZDKQ5JBZ. Chromium 140.0.7339.16 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The WebGL2 readback and the stereo probe succeeded before the longer visits. No reported GPU errors. The [original result](../../tools/cloud/glance_result.py) was retrieved without resubmission. Stop confirmed. Preserve volume horror-vr-relay-506, receipt /a5f56aa1f0fb20e343b3d86032b6e30066597c2d/receipt.json and the files it lists.

Eight visits. 4,150 packets, 112,178 steps, 7,483 callbacks, 83 stereo poses, 344 frame records including 205 copies, 46 camera exposures and 2 moving versus held differences. 147 returned files, 103 distinct contents, 37,466,171 logical bytes. The [independent reader](../../tools/lib/relay-guards.mjs) checked 139 images, nine tablet poses, 29 figure tests and six black pairs. It rejected 12 deliberate changes. Four software controls checked movement and events, not pixel equivalence between renderers. [Recheck the route](../../FLOWS.md#from-the-storage-sheets-to-the-office-recorder).

| Record | Commit, tree or SHA-256 |
| --- | --- |
| Prior records | 3dfa2fe58f166f2335158eafcfc94d155fc64a16 |
| Installed game | a5f56aa1f0fb20e343b3d86032b6e30066597c2d |
| VR owner | e1dfe1510de6c41df4c29c8248495703a9002b83 |
| Game tree | 8998d8e8038fbd06a305131f90f4f64f07ac3608 |
| Game package | 74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c |
| Stage | 8739feb1421b31b253ed411d639fbe928e9287771415a7465c0d1fa7c001510e |
| Controller programs | b00cff88ac8625384e4681e58cacad042c3e5b5b4325846adef2f5854a994df8 |
| Software controls | 55f5464669fb008e3a93299e3b092ee2b39ce1c84c7c8c48e8de5d98807d31f2 |
| Card readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt | c1416e2756c8c33bd8a97ba5b29504cd37bcf111ce514b7472588b683495237a |
| Visits | 895c4b7e22155dcf97bc78611110a30da373486cc18e8c4513a9b3857b83f5bd |
| Pixel checks | 75bebaeb84a4ff86bacf6de8ea2deb7ec05ca6b589b19dba0815f5829929c818 |
| Independent count | a10b7368dd8c2101d4d09869f09957ddc3aa17e287d50bee2336733a52cab322 |
| Rejections | bf3e2f23697c9912866f53641be090cd34cb02e848d2e47821f9e242220e1c34 |
| Paired hearing | 1cef4526df83221154e85b0fc4e52477a11b6ac4bacc2c18c0688bdcea14d02b |
| All hearing | 053ad1d45e0854ea5651e1917d70e4a924900424e774f85455c424e53ce1008c |
| Shell and grip | 6f3b0fa7c6063e8c7b7aedf039b32113d1b48e66e871ed0fd6ac9654c4c06706 |
| Recorder controls | 8c0b09f6ec3128f49c6193a869d5f0081e6a799c15ae6461c758d086a35a4918 |
| Locker inputs | 4f678e79b0d13c7ce87ba695310226c98e33b40b2b9398df6939605ddf0a73f1 |
| Pictures | cd3a814bd5edfc16f2f28e0dca1b3527699102b8976ef6c81f92b341559e4657 |

## Keeping the recordings

MEASURED: retained the [earlier checks](lead-1123-shroud.md#earlier-recordings). The R470 name relay-live.mjs was inadvertently reused during setup. Restored the original Git bytes and modification time in 41 independent files and checked each. The new tests now have separate names. Check link counts and possible name collisions before creating a file as well as before editing it.

Only offline trials with disabled pushes and verified Git contents were combined in the large scratch catalogue. It covers 176 sets, 4,273 paths and 31,512 KiB of duplicate allocation. Keep out/work/cold506.json.gz (c4c61836f0419c4939286c433a4b15bbb0c9282a9dffb05a8382dcf1667c7371) and cold506.mjs. Use split with that hash under the disk guard, then copies with the same hash, before editing those paths. The separate native Git pack covered 74 already pushed text and tree objects. Rechecked each object and the ref set. Keep out/work/packdocs506.json (d301db198c9402fcac351c401f9fe0daccf194e4ad3456de792e4badae9e4cb1). Never write through an archived link.

## Next playable step

R660: make the tablet clock and “Broken: Cameras (Security office)” visible to both eyes inside H4, without losing cover, the exit instruction or its handle. Reproduce night 1180 on the installed client and an isolated trial on the same managed GPU. Match the recorded head, hands, feeds, 404 inputs through 9436 and 721 through 21722. Check lift 17761, settled card 17821, lowering, grip 17913, fade 17926–17971 and ordinary movement. Compare live, prompt-off and tablet-off layers. Keep the mask on the room, all nine tiles, camera switches, normal blackouts, movement, hearing and catches intact. Retain the shallow press, both failed runs and prior controls. Follow with a rendered locker and J7 continuation using the two measured H22 pulls. Do not call an event a picture or count J7 as fixed. No forced aim, teleport, time or state setters, injected alarm or gameplay tuning.
