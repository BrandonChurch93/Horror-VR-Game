# Keeping the countdown below Camera 2

Dec 24, 9:02:56 PM MT. R680, job 527, lead 1145. MEASURED in software Quest 3 emulation. During the key turn in Antiquities, the trial kept the countdown below Camera 2 in both eyes. The installed instruction crossed button 1 in the right eye. The trial touched none of the nine buttons.

## Playing the turn

Follow the [case test](../../FLOWS.md#checking-the-clearance-below-camera-2). The guard closes the case with the left glove, takes the key and taps X twice without letting go. The first tap raises Camera 2. The second starts lowering it while the countdown still reads 0.8 s. The case goes green at 602.25 s. The next look at Camera 2 reads “Nothing broken right now.” That check ends with the player free at 604.25 s, not at dawn.

The [installed build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) and B used the same controller program from the title. MEASURED: 1,235 input packets, 2,418 rule updates and 19 sampled stereo views per build. The case instruction was in a different place from the installed version in 61 packets. It stayed at one position in the room across all 25 packets with the key held. Outside the placement of the case instruction, the normalized controller and body logs matched, including wrist motion, gaze, lighting, creature states, camera updates and repair timing. B remains isolated.

## What the two eyes show

MEASURED: The smallest gap between the top of the instruction and the bottom of the tablet was 97.44 pixels at step 36107 (left), 36107 (right), at 640 × 640 per eye. The test required 12.8 pixels. It checks all eight corners of the tablet, including its thickness. The prompt did not move relative to the room between taking the key and finishing the turn on this route. The timer used the same lettering at the same source size.

MEASURED: Across 15 stereo views with the key held, the closest edge of the instruction panel was 2.00 px from the border of an eye in the game and 53.05 px in B. The timer’s projected height at its centre was 15.79–15.88 px and 16.17–16.18 px, respectively. No bright source point fell outside an eye in either version. This measures the projection, not comfort.

MEASURED: The installed words changed 3 / 665 samples over the camera image and 0 / 110 on button 1, left / right. In the right eye, 46 of those button samples were on the way up at 36061 and 64 were on the way down at 36092 (picture 1402). The words hid 4,898 / 5,132 contributions from the case door. In B all three counts fell to zero. Neither version changed the repair row. These are sums over the recorded eye views, not distinct pixels of the display or a reading test.

MEASURED: The moving tablet itself covered the entire sampled face of the large warning light in both eyes at steps 36058, 36061, 36092, 36093. The smaller signal stayed visible. The tablet also covered parts of the door, key and left glove. Removing the instruction did not remove that obstruction. Neither light nor the camera exposure schedule changed.

UNKNOWN: whether the lettering is comfortable to read in a headset. Removing the Statue did not change any samples in these active key views. They tell us nothing about text in front of a visible pursuer. The [view from the sarcophagus](lead-1142-brow.md) remains a separate room issue.

Each pair is left / right. The gap is measured in pixels. The next two columns count pixels where the instruction changed the tablet image, including its surrounding frame. The last column counts all differences between the two moving images, including the newly occupied area below the tablet.

| Step | Gap in B | Overlap in game | Overlap in B | Changed samples |
| ---: | ---: | ---: | ---: | ---: |
| 36057 | 122.86 / 122.86 | 0 / 0 | 0 / 0 | 11,469 / 11,613 |
| 36058 | 144.41 / 144.41 | 0 / 0 | 0 / 0 | 11,469 / 11,613 |
| 36061 | 185.37 / 185.37 | 53 / 211 | 0 / 0 | 11,768 / 11,919 |
| 36066 | 209.97 / 209.97 | 68 / 239 | 0 / 0 | 11,768 / 11,916 |
| 36076 | 217.50 / 217.50 | 68 / 247 | 0 / 0 | 11,763 / 11,919 |
| 36091 | 217.95 / 217.95 | 68 / 247 | 0 / 0 | 11,882 / 12,044 |
| 36092 | 183.69 / 183.69 | 52 / 209 | 0 / 0 | 11,882 / 12,044 |
| 36093 | 159.61 / 159.61 | 0 / 0 | 0 / 0 | 11,883 / 12,047 |
| 36096 | 121.46 / 121.46 | 0 / 0 | 0 / 0 | 11,883 / 12,047 |
| 36101 | 102.16 / 102.16 | 0 / 0 | 0 / 0 | 11,883 / 12,047 |
| 36107 | 97.44 / 97.44 | 0 / 0 | 0 / 0 | 11,884 / 12,039 |

MEASURED: the [motion check](../../tools/lib/clearance-path.mjs) projects the tablet corners through both eyes for each of the 51 body steps when the tablet is visible during the turn. It uses the controller pose held for each input, not a guessed path between inputs. It reproduced all eight world corners exactly at all 11 pictured poses. The four remaining inputs had projected gaps of 36071 (216.05 / 216.05 px), 36081 (217.85 / 217.85 px), 36086 (217.93 / 217.93 px), 36106 (97.78 / 97.78 px), left / right. None reduced the minimum. These are geometry checks, not four more pictures. Calculation 2490284de8eb18102fc583840144c9670992bbb666eba14f1d46b6129e634438.

The [paired reader](../../tools/lib/clearance-check.mjs) checks the first moving image against the other build, then uses a separate still image after any camera refresh to measure the instruction. Turning off just the instruction gives the same base image in both builds. Turning it back on restores the held image byte for byte. All changes to the moving images fell inside the two instruction masks. The four samples after the repair matched. Eight deliberate corruptions failed the checks.

| Build | Step | Time left | Door hidden | Picture | Buttons | Repair row | Bright timer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Game | 36057 | 1.5 s | 29 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 171 / 175 |
| Game | 36061 | 1.3 s | 432 / 458 | 0 / 88 | 0 / 46 | 0 / 0 | 176 / 171 |
| Game | 36076 | 1.0 s | 434 / 443 | 1 / 169 | 0 / 0 | 0 / 0 | 178 / 180 |
| Game | 36091 | 0.8 s | 436 / 452 | 1 / 169 | 0 / 0 | 0 / 0 | 217 / 215 |
| Game | 36092 | 0.8 s | 436 / 464 | 0 / 73 | 0 / 64 | 0 / 0 | 217 / 215 |
| Game | 36096 | 0.8 s | 436 / 461 | 0 / 0 | 0 / 0 | 0 / 0 | 217 / 215 |
| Game | 36107 | 0.5 s | 434 / 461 | 0 / 0 | 0 / 0 | 0 / 0 | 199 / 202 |
| Game | 36135 | 0.3 s | 436 / 461 | down | down | down | 203 / 198 |
| B | 36057 | 1.5 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 169 / 181 |
| B | 36061 | 1.3 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 170 / 178 |
| B | 36076 | 1.0 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 176 / 181 |
| B | 36091 | 0.8 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 209 / 215 |
| B | 36092 | 0.8 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 209 / 215 |
| B | 36096 | 0.8 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 209 / 215 |
| B | 36107 | 0.5 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 193 / 209 |
| B | 36135 | 0.3 s | 0 / 0 | down | down | down | 194 / 205 |

Door hidden counts lost door contributions. Picture, buttons and repair row count samples changed by the lettering. Bright timer counts bright changed samples, not a physical text size. “Down” means the tablet is not drawn.

## Two routes after the repair

The Statue caught the sprinting guard at 5:03 AM. Holding it in the flashlight beam, backing away and hiding in the upright sarcophagus led to dawn. Both reports matched the installed game. Both routes returned to the title and started Night 2. The [ending check](../../tools/lib/clearance-ends.mjs) uses separate starts at the title with the tablet down during the key turn. The sprint and the escape are compared with their own installed-game controls. Their picture samples start after the repair. The key test above, not those later pictures, checks the countdown.

- MEASURED: dash at 5:03 AM. 1,261 packets, 2,428 rule updates, 20 stereo views, 59 layers. 55 active case packets. Record eb3fa226023c511589adcb12e4e7f73e28587d6d7db8db8bda9f8f5ab4df89e4. Visit 97be64a5f9a7f45032bed11e16dba463ac1fa5b84d5b7f11085122929eab40ba. Compared layers 051a43a3374c2e7bb6102cb041385045f7f66bd18cc3ba50c2d3531ad2a20794. Rules replay 9e8ef3396a151dbfb739e2653b978d0ca25d18d7f8242a62b9220f6e159ee315.
- MEASURED: veil at 6:00 AM. 1,560 packets, 2,880 rule updates, 50 stereo views, 236 layers. 55 active case packets. Record 62233d925b9be35b5f060b9d7e54e1f0458baa6a2e69d53b950382e5168a7a5c. Visit dcba1cf716c46dd2133cb7a055740488c8afc459b21a9f479cf0212dccc07bca. Compared layers 66397ed7277e9a20e2e70600fb80a66db7aa93c201f2c57c9f849105356fe069. Rules replay 1740d59ec8c12753a5e498efd35cd9e4cb3e58bd7d3f8024e25be87b5d2bf004.

## Replay records

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Two 640 × 640 eyes. Software comparison only, not a hardware frame rate. Input 93519adcf5f2258dfb1ab9a67190dde7b3efc5bef95984a1c97788486e7de507. Observer 7b6db4c0bac3cd6d830a663f8fef7505a21f158809b5b5afe5fce5a2643e6752. Installed game tree caf5312b6174dadf82afb086424a3076275508dd, package c28dba8c94f86073a1a7b701c56f6ca1c5fc77c7279c81072c7c1ea9ebd09c01. Trial 6b34ca7b22b3d80c604be172c6f9335d368aca14, tree e2c233f4ae7f7ad472c224716ddaf852f14535d9, package 1af69d10c25befb41fbc596693dc33ac6d13ec714d146fbdb9b6e1faea342cbe. Its only source changes are in src/xr/index.js, numbers.js and words.js. It is not the installed version.

- Game: 298 stereo layers. Journal b5ff32554e72685f79d679294274f1e40896a4d44aca83ee35ee51a5e55339e0. Visit 411305cfc5a080c214d1792da102cb15029b2d802dfdaab6e755302dfb473d42. Route fe95b7801a3c02a68aac51ed8f4dbc7456df79cc2bb4047f59e3ae69cb6e89a2. Eyes 4eafbca3388433e1c89ecc563231f0199c662f0d561c98b071dce5607fcbf037. Separate decoder c19a9dace192eb55118813c2845e581364a880a02536282acb9e317d8a5408fb.
- B: 298 stereo layers. Journal 007e7fc4d65feb035b618c1e7aefba7b4483d27e332d0b56fa1e5d0c24c91f2b. Visit aa508e362a4a94425ef2ea8e5bb96c9bdcc4a3b90761a301977c2cc1131fe256. Route 437542abebfe055aaf4f2bb2e45064a2e49cf80b0f11df5b9b5942cafd1359ec. Eyes 93a25bb24a601a28ca83b1800e69a9833b62c78b002bbc07dbcb46dd1500a4f6. Separate decoder 0283de4c01891b1f01bf359785fdd7cc551e56ac1670425b5b02d6889b40959a.

MEASURED: comparison 64e949aa3de8c972f4f7b0591b465f2149ae428d09339b23588c9e81867514d3. Normalized controller log 8554458451a3b0a8380a9db6e308779d79c217d9ffb4714b6539e20ebba2ceea. Rule trace 9665ad193a988dd10aed83c0e0d2ff8de04bf42edc6d157083655eb81d836d57. Camera updates 47a3de8e8e363747af44cc2a7c877019bee12b1266a247e6ce003ce3667d16be. Use the retained out/work control, trial and reference journals. These are readback commands, run separately in the monitored slot. A missing recording must not be silently replaced with a fresh run.

```sh
node tools/lib/lockstep-run.mjs check game
node tools/lib/lockstep-check.mjs game
node tools/lib/lockstep-eyes.mjs game
node tools/lib/lockstep-guards.mjs game
node tools/lib/lockstep-run.mjs check trial
node tools/lib/lockstep-guards.mjs trial look
node tools/lib/lockstep-check.mjs trial
node tools/lib/lockstep-eyes.mjs trial
node tools/lib/lockstep-guards.mjs trial
node tools/lib/clearance-check.mjs
node tools/lib/clearance-path.mjs
node tools/lib/clearance-stills.mjs read paired
node tools/lib/clearance-ends.mjs check
node tools/lib/clearance-build.mjs fixture
```

## Pictures

- [1400: First X press with the case key held before and during the VR trial](../../deliver/Horror%20VR%20Game%20-%201400%20-%20First%20X%20press%20with%20the%20case%20key%20held%20before%20and%20during%20the%20VR%20trial%20-%201280x1400.jpg).
- [1401: Camera 2 and case countdown before and during the VR trial](../../deliver/Horror%20VR%20Game%20-%201401%20-%20Camera%202%20and%20case%20countdown%20before%20and%20during%20the%20VR%20trial%20-%201280x1400.jpg).
- [1402: Camera button 1 as the tablet lowers in both emulated eyes at 4x](../../deliver/Horror%20VR%20Game%20-%201402%20-%20Camera%20button%201%20as%20the%20tablet%20lowers%20in%20both%20emulated%20eyes%20at%204x%20-%201280x1400.jpg).
- [1403: Last key turn and green signal followed by Camera 2 in the VR trial](../../deliver/Horror%20VR%20Game%20-%201403%20-%20Last%20key%20turn%20and%20green%20signal%20followed%20by%20Camera%202%20in%20the%20VR%20trial%20-%201280x2100.jpg).

MEASURED: [moving frames](../../tools/lib/clearance-stills.mjs), without added light. Picture 1402 enlarges the same 160 × 160 area of each eye four times, using whole pixels and matching crops between versions. The other views show both eyes in full. Captions use a separate 60-pixel band. Picture index 1b1f6236ea02eb8764e5a18a80cf65a376289a299734e3d8356539eb983b0557. The existing [Preview 06](lead-991-night.md#preview-06) is a separate silent desktop cut. Flashes at 13–14.5 seconds.

## Next playable step

R681: Keep both verified endings and the two X presses. Reuse the saved replays only if the executable code and assets still match. Check the five Film samples, browser startup and the game client in isolation. Rebuild only the three tested XR changes on the newest records commit. Compare both production packages with compileSuccessor, then run the gate before accepting the change on build. No deployment.

The isolated trial is based on the records before R679. Do not fast-forward build to that trial or reset either branch. First compare its three file blobs with the intended merge against the new records parent. Preserve the original trial for the paired checks. Rebuild the new candidate and compare the script bytes except for the single commit label, the HTML except for its script path, and every other file in full. A changed program, even with the same filenames, needs fresh play evidence.

MEASURED: on synthetic inputs, the [build comparison](../../tools/lib/clearance-build.mjs) allowed only the label and path change and rejected ten altered copies. This tests the checker, not a future merge. Use its compileSuccessor function on the separate new checkout with its recorded parents and tree before installation. Keep the original [three source hashes](../../tools/lib/lockstep-id.mjs). Adapt the local checks in out/work/cert526.sh, client526.mjs, tree527.mjs and accept523.sh to the new parent and job number. Do not edit a linked copy of a file.

UNKNOWN: physical Quest comfort and visibility, current revision at the private play address and signed-out access. Quality work remains paused.
