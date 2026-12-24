# The race to the Storage valve

MEASURED in emulated WebXR, Dec 24, 2:04:41 AM MT. Sprinting to the Storage valve led to a catch before the guard could grip it. Walking the same route left enough time for the six-second turn. The pipe was shut, but the Listener was still hunting. Following the same hand path with the grip open did no work. The warning stayed on the tablet and the water stayed in both rooms.

The [replay](../../FLOWS.md#reach-the-storage-wheel-before-the-listener) begins at the title on seed 1180, not at a checkpoint by the valve. It extends [the successful cloakroom exit](lead-1120-veil.md#the-same-escape). This is a test of the installed game, not a balance change, a new release, or a claim that the guard survives until dawn. The Listener is still a stand-in.

## Pictures

MEASURED: three 1280 × 2100 JPGs from the managed GPU. The top two rows of 1318 are two separate sprints at the same instant. On 1320 the lower two rows are the same instant on two separate walks. All nine rows use the moving player image in both eyes, not test redraws.

| Picture | What to look for | Rows from top to bottom |
| --- | --- | --- |
| [1318 · Looking back](../../deliver/Horror%20VR%20Game%20-%201318%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20on%20the%20sprint%20to%20the%20valve%20in%20emulated%20VR%20-%201280x2100.jpg) | Facing forward the wheel is in reach. Looking back reveals the Listener just before contact. | run 6761, back 6761, back 6766 |
| [1319 · A six-second turn](../../deliver/Horror%20VR%20Game%20-%201319%20-%20Left%20glove%20turning%20the%20Storage%20wheel%20as%20the%20hunt%20starts%20in%20emulated%20VR%20-%201280x2100.jpg) | The left glove takes the rim, the countdown reaches three seconds, and the green light comes on. | walk 7156, 7336, 7516 |
| [1320 · The burst pipe alert](../../deliver/Horror%20VR%20Game%20-%201320%20-%20Burst%20pipe%20alert%20with%20an%20open%20hand%20and%20after%20the%20repair%20in%20emulated%20VR%20at%202x%20-%201280x2100.jpg) | Watch the second line, not the camera. The open hand leaves the warning at 1:03 AM. The grip clears it. | walk 4729, palm 7637, walk 7637 |

The [sheet builder](../../tools/lib/flood-stills.mjs) uses native 640 × 640 eyes in 1318 and 1319. In 1320 it enlarges 320 × 320 crops twofold without smoothing. The left crop starts at (140, 244) and the right at (70, 244). The full tablet faces fit and the separate floating prompt stays outside the crop. A first draft included a fragment of that prompt and was kept separately. No gain or extra light.

MEASURED: examined the final sheets at full size, checked all nine rows against the lossless frames, and matched decoded RGB in the returned copies. Picture record SHA-256 3d51a47de673cd114edc6864f5c140a1c45c51da63d4e4a607e0025d661b820b. The attached silent [Preview 06](lead-991-night.md#preview-06) shows a different night. It has flashes at 13–14.5 seconds. No new video.

## The wet corridor

MEASURED: each [route](../../tools/lib/flood-route.mjs) starts with the same 211 input packets through step 4609. The guard pulls the coat, hides, waits, pushes out and is free at 3781. The first 308 rule callbacks and the recorded controller, player, creature, water, alert and wheel states agree with the earlier escape. J4 breaks at rules step 3105, 51.75 s. After leaving cover the guard turns back, raises the tablet and reads “Broken: Burst pipe (Storage)” at 4729, 12:39 AM on the display.

The guard walks east of the mammoth and sneaks through D11 to the wet corridor. At 6381 the paths diverge in pace, not in destination. The [independent reconstruction](../../tools/lib/flood-check.mjs) checked the distance on every game step. All four full routes from 4609 to the valve measure 58.933333 m. The last measured floor position is (16.400001, 0.85) m. The largest step is 0.066667 m on the sprint and 0.033333 m on the walk. Neither teleports.

| Approach from 6381 | Wet footstep cues since 4609 | New hunt and cause | N5 clatter | At valve | Outcome |
| --- | ---: | --- | ---: | ---: | --- |
| Sprint facing the wheel | 31 | 6390, run | 6630 | 6745 | Caught 6766 |
| Sprint looking back | 31 | 6390, run | 6630 | 6745 | Caught 6766 |
| Walk and grip | 55 | 7230, loud job | 6870 | 7109 | Fixed 7516, still hunted at 7833 |
| Walk with open hand | 55 | None after 4609 | 6870 | 7109 | Broken at 7833, Listener on patrol |

MEASURED: the [hearing record](../../tools/lib/flood-pressure.mjs) includes six wet steps while sneaking before the change of pace. The guard makes fewer steps running, but it is running that starts the hunt. The picture frames on the shelf fall later. Walking bumps those frames too, but the Listener is still on patrol then. The first new hunt on the walk follows the start of work. These are game events, not loudness measurements. Game audio output was off.

The sprints share every step through 6681. Looking over the right shoulder with the corresponding stick motion changes the path by less than 0.00001 m at every later step, without changing the catch. The rules report contact at 6765, 112.75 s. The first caught picture is at 6766. The forward guard had reached the prompt, but neither guard had gripped the wheel.

## What the left hand changed

MEASURED: the two walks use the same head, hand and body poses. The only input difference is the squeeze bit in 27 left-controller packets. The wheel is held for 360 consecutive game steps, 7156–7515, and the night credits 24 quarter-seconds. The glove follows a 146 mm radius through 120 degrees. The mesh starts interpolating after the first quarter-second. It does not jump five degrees at each sample.

| Player step | Rules time | Earned work | What the guard sees |
| ---: | ---: | ---: | --- |
| 7156 | 119.25 s | 0 s | Left grip, 6.0 s to go |
| 7336 | 122.25 s | 3 s | Halfway through the repair, 3.0 s to go |
| 7501 | 125.00 s | 5.75 s | 0.3 s to go |
| 7516 | 125.25 s | 6 s | Released, green light, no prompt |
| 7637 | 127.25 s | 6 s | Camera 1, “Nothing broken right now.” |

The rules close J4 at 7515. The next player sample shows the cleared Storage and Service corridor water state. No more work is credited. With the hand open the wheel stays at its start, both rooms stay wet and the countdown still says 6.0 s. The hand paths, flashlight and tablet poses match at all seven selected comparison steps.

MEASURED in the [pixel checks](../../tools/lib/flood-pixels.mjs), left / right:

- All 17 sampled wheel prompts fit both eyes. That does not mean the wheel is clear. The instruction hides some rim pixels in all 32 tested eye views with a prompt and no tablet. At halfway it costs 46 / 51 changed pixels. Do not close the earlier text issue.
- In the signal box at 7501, 3,077 / 3,078 pixels meet the red test. At 7516 none do and 2,982 / 2,981 meet the mint-green test. The strict green test missed this colour, so keep both counts. The mint test requires G at least 128, at least twice R and at least 64 above B. This is a colour count, not proof of a repair.
- At 7637 the raised tablet covers all 2,180 / 2,179 mint pixels found without it at that pose. The tablet confirms the repair. The Lobby camera picture and all nine buttons match the open-hand control. In the alert row 899 / 931 pixels differ, including 727 / 746 strong changes in the middle three quarters of the row. The neighbouring rows have a few edge differences but no strong changes in their centres. No prompt pixels cross the picture, text strip or buttons in that open-hand view.

## The view back

MEASURED: seven look-back poses during the sprint show the Listener in both eyes. At 6761 there are 12,113 / 11,900 strong pixel changes when it is omitted for a stopped comparison. Of those, 2,855 / 2,840 are in the projected head area. Facing the wheel at that instant gives zero. Strong means an absolute difference above three levels in mean RGB. At contact only the live draw is recorded, so there is no isolation count.

After the repair the guard looks back again. The rules distance to the Listener falls from 24.6739 m at the fix to 12.3346 m at the final rules callback, step 7830. This is the distance between the two positions in the rules, not the distance from the eye to a visible surface. At player step 7833 the guard is free, flashlight on and tablet down. The hunt continues at 130.5 s.

| Turn back at the wheel | Head samples left / right | Live changes left / right | Rays crossing metal |
| --- | ---: | ---: | ---: |
| Walk 7713 | 36 / 34 | 0 / 0 | 70 |
| Walk 7833 | 56 / 55 | 0 / 0 | 111 |
| Open hand 7833 | 26 / 26 | 0 / 0 | 52 |

The [ray test](../../tools/lib/flood-guards.mjs) uses each eye matrix and 62 opaque triangles in the north Storage rack, not a solid box around the shelf. All 233 rays through the projected head at these three poses cross the metal panel at x = 17.79 m before the actor root. None of the 19,881 rays tested at the seven visible sprint poses do. This does not identify the first surface in the whole scene or account for the rest of the silhouette. No cover, enemy, light, camera or player controls changed. UNKNOWN: player recognition, headset comfort and whether the guard can reach cover from here.

## Cloud check

MEASURED: one managed T4, app ap-jHt3qYHd7CrygrkpplqvqL, call fc-01MAKKTP7PK3WFYXKGNN5EMP3Q. Chromium 140.0.7339.16 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The [runner](../../tools/cloud/glance_probe.py) checked the hardware readback and the first 4729 stereo tablet sample before the four longer visits. The launcher timed out waiting for final app logs only. The [collector](../../tools/cloud/glance_result.py) retrieved the original call and verified its receipt. No resubmission. Stop confirmed.

Volume horror-vr-flood-503, receipt `/9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/receipt.json`. File paths in that receipt are relative to `/9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/`. There are 130 files, including five compressed logs, with 107 distinct contents. They total 25,266,791 logical bytes and 21,528,576 bytes in file blocks for those contents. No images were reused from the previous run. Preserve them read-only.

| Visit | Input packets | Game steps | Rule callbacks | Stereo poses | Layer records |
| --- | ---: | ---: | ---: | ---: | ---: |
| Probe | 227 | 4729 | 316 | 1 | 8 |
| Run | 273 | 6766 | 452 | 11 | 63 |
| Back | 283 | 6766 | 452 | 10 | 46 |
| Walk | 335 | 7833 | 523 | 23 | 145 |
| Palm | 335 | 7833 | 523 | 7 | 56 |
| Total | 1,453 | 33,927 | 2,266 | 52 | 318 |

MEASURED: 19 camera updates, 193 records copied from identical layers, 50 restored live pairs with 0 differences and two live-only contact pairs. All five rule reconstructions and four separate software controls agree on the tested outcomes. Twelve altered pressure records rejected on each renderer, nine altered evidence records rejected. Repeating the full GPU analysis yielded identical bytes. Seven earlier program hashes still match. This does not measure physical Quest performance.

The first software run stopped with “restore failed 4729”. The tablet camera could refresh between comparison draws. The [input sequence](../../tools/lib/flood-live.mjs) now presents the same 59 neutral steps in groups of 6, 6 and 47. The checks merge those holds and compare them with the original input hashes. They also require a single camera exposure across all layers. No game clock or refresh interval changed. The earlier scouting label collision, duplicate variable and mistaken check for just two use pulses were corrected in the tests. The continuous valve request is counted separately from the two cover pulses.

| Record | Commit or SHA-256 |
| --- | --- |
| Previous records | fd746cbb2c54517bc2cfe77deba162c88adc11c1 |
| Installed game | 9b1e0e6375258ff765344459ca96b6fbe2dfdfc0 |
| Installed tree | 62890cf48ff63f4ee0f4aadc05340d0dfbbeeaab |
| Game package, 135 files | cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f |
| Stage | a6dd1b499bee78ae63f69065bdec3f4c9b3d60140cbee74abb8f55efc79aef25 |
| Five input programs | 54816f976ee7d117648efd064385021a32d43935a3301d64b0e97c24e2391200 |
| Rules and grips | 6cf9cbb4986d0944de011330df756d30f59da278a4ad5eb027a8be0610b6e41f |
| Software comparison | d6914a380f7d301e3486a994ec9139f857031a938258c29c83b4a27bd42790a2 |
| Earlier escape states | f503fe317b0301a502eac15980cda288b18adc47b31114975c70803bbcaaa078 |
| Earlier rule events | 23d78c28e8cd0240c2e7afc434ed36bfe8aad53eb230f18475faa68d40142a8b |
| Software hearing | f54e2ac14affb488524f4e09535a16469ace5c318b585fc3fd98c0782d2c9cfd |
| T4 hearing | 8e1ed33e029ae8c965c792d4c342255f7b55c2b5b38b06eae5fd86c1cb81a4a7 |
| Twelve altered pressure records | 6f3ab66c562745bda2d4ab9d00ecfdf5d954d6f678b6c0172bb33856fbfbf8e6 |
| Cloud receipt | c13f145326975a4283a18101fdd418db173e2734c232dae6c426daa83ed77e48 |
| Visit statistics | d8114849ffc4e8651ff316df80cb1072908d9876a832cd36ccbd37ec69c19889 |
| Pixel evidence | b94e3605e6b9c28730733d08c782b2a8e4dc70a900b9e61251b2f80d910b6ff9 |
| Rack faces | 6cf40149b2fe09680f9b05f339830b9df5f5290b3aa737521bf21a195c7d3087 |
| Head rays | cdce075767371cea4198ccd916091de5b8d231fe2dcde2cc485b4e9632bfb18f |
| Nine altered evidence records | 6ec22ad3020784315ef4c7c6cc70f7c988f1215efaa79aec3d0b2e957e8b33c6 |

## Keep the earlier runs

MEASURED: 1,043 files across five frozen scratch checkouts, 214 sets of identical content. The local storage pass consolidated 829 duplicate copies, 19,840 KiB, then verified all paths. Preserve the catalogue 3daa74ae1ceeafbfcdd8eb423b4dbb875a1216f3a34a2d972b37e23dd0200a2c and its restoration script. Never edit a linked file in place. Restore an independent checkout before any write. Native Git packing of 59 already pushed objects was checked by rereading both digests without changing refs. Keep receipt 6638b6d7b71d20e0cc2a0ee8a638d0c09205aa4fc8309be3d3e874870737c3d3 and [the earlier recovery sets](lead-1119-slip.md#preserving-the-recordings). No new archive.

## Next playable step

R657: continue the repaired 1180 night while the Listener is still hunting. Replay the walk from the title through 7833 with the same inputs and verify the cleared tablet and dry floors. Try to reach a real hiding place by stick and grip. Check which of the wardrobe and the sheeted figures is available on this night before choosing a route. Keep the attempt that fails, compare a different departure or pace, and record the approach, pull or slide, and view from cover if reached. Check pursuit, any noise, both eyes and the next playable state on a cloud GPU. No spawn at the valve, copied save, direct hide or repair event, teleport, forced enemy position or change to the night clock. Do not count a repair as an escape.
