# What hides the Listener in the cloakroom

MEASURED in emulated WebXR, Dec 24, 1:31:49 AM MT. The [escape on night 1180](lead-1119-slip.md#two-exits) has three different obstructions. Early in the chase the guard looks past a coat. During the closest part of the search the guard can lose the Listener below the opening. Later the guard looks toward the solid end of the rail. Removing the dark border alone for a test brings back the middle view, not the other two.

The [test](../../FLOWS.md#trace-the-cloakroom-sight-lines) does not change what the player sees. The Listener is a stand-in. UNKNOWN: whether someone in a physical headset can recognise it in time. A few pixels are not proof of that.

## Pictures

Blue headings mark what the game drew in motion. Amber headings mark a test at the same pose. No added light or gain. The first sheet enlarges matching details. The others show both complete eyes.

| Picture | What to look for | Rows from top to bottom |
| --- | --- | --- |
| [1315 · Past the near coat](../../deliver/Horror%20VR%20Game%20-%201315%20-%20First%20glimpse%20of%20the%20Listener%20stand-in%20past%20the%20coats%20at%204x%20in%20emulated%20VR%20-%201280x2100.jpg) | The small trace in the left eye, the test without loose props and the next glimpse in both eyes 0.05 s later. | sweep 2784 live, 2784 without loose props, 2787 live |
| [1316 · Eight centimetres lower](../../deliver/Horror%20VR%20Game%20-%201316%20-%20Lowering%20the%20view%20by%20eight%20centimetres%20inside%20the%20cloakroom%20in%20emulated%20VR%20-%201280x2100.jpg) | Look along the bottom of the opening. The lower view has no trace until the test removes the dark border. The coats stay in place. | sweep 2820 live, lower 2820 live, lower 2820 without the border |
| [1317 · Facing the end board](../../deliver/Horror%20VR%20Game%20-%201317%20-%20Turning%20toward%20the%20end%20of%20the%20rail%20with%20the%20Listener%20stand-in%20outside%20in%20emulated%20VR%20-%201280x2100.jpg) | Taking away just the border does not expose the Listener here. The final test also removes the scenery. | escape 3210 live, without the border, without border or scenery |

MEASURED: [three 1280 × 2100 JPGs](../../tools/lib/veil-stills.mjs), nine pairs of eyes. Picture 1315 uses the same 160 × 160 crop starting at (416, 206) in each 640 × 640 eye, enlarged fourfold without smoothing. All Listener differences in these rows fit inside the crop. The other six rows are at native size. Inspected the complete sheets, checked the nine rows against the saved frames and verified the shared copies by decoded RGB. Picture record SHA-256 ed132e3dc1de85e6c0e0f9688a8f2ad30c0cd8eb7aae5cdd21eb14d23e89fb12. The existing silent [Preview 06](lead-991-night.md#preview-06) is another night, not this test. Flashes at 13–14.5 s.

## What blocks the view

MEASURED: the [previous run](lead-1119-slip.md#what-the-guard-can-see) contained 15 eye samples in cover with no change when the Listener was removed after the fade. The new test covers every one of those samples and 15 others with a live signal. These are selected moments, not a rate of failure or a duration. The test excludes the full and partial entry fades.

| Change that restored a signal | Missing eye samples | Any RGB change | Strong change |
| --- | ---: | ---: | ---: |
| Omit loose objects, including the coats | 3 | 6,596 | 5,073 |
| Omit the dark hiding mesh only | 6 | 107,597 | 106,610 |
| Omit both the mesh and the scenery | 6 | 30,160 | 29,434 |

- Past the coat: both eyes at 2781 and the right eye at 2784. Omitting the fixed scene groups alone does nothing. With loose objects omitted, all 6,596 changed pixel centres point through the first coat box. The test removes a group, not the coat alone.
- Below the opening: both standing eyes at 2835 and 2880 and both lower eyes at 2820. All 107,597 recovered rays fall below the soft lower edge. In the standing view at 2820 every remaining Listener difference lies in the soft edge, with no strong change in the projected head area. The lower view has none anywhere. Removing just the border at that height brings back 27,886 / 26,455 strong pixels.
- Facing the end: both eyes at 3210, 3390 and 3660. Neither removing the border alone nor removing the scenery alone works. All 30,160 recovered rays cross the inner face of the same end board. Of those, 30,039 fall to the side of the front opening and 121 point away from its plane.
- With a live signal: 33,262 changed pixels, 29,991 strong. Of the changed rays, 20,147 pass through the opening and 13,115 through its soft edge. At 3045 the standing view has 6,626 / 6,946 strong pixels, including 804 / 805 in the projected head area.

The [ray check](../../tools/lib/veil-rays.mjs) reads both inner board faces from the staged Lobby mesh, two triangles apiece. It uses the coat centres recorded in play and checks the [opening](../../src/xr/hide.js) against the actual scene transform. A ray can cross more than one object. This is not a depth readback, a claim that a specific object was the first surface, or a test of final creature art.

## Paired readings

MEASURED: strong pixels, left / right, from RGB before compression to JPEG. The live column compares the ordinary frame with a held view without the Listener. Other columns name what was omitted in both halves of a held pair. Each pair toggles only the Listener against its own background. A strong change means an absolute difference greater than three levels in mean RGB. Counting any channel change instead produces the same classification for all 30 eye samples.

| Visit | Step | Live | No loose objects | No fixed groups | No scenery | No dark border | Neither scenery nor border |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| sweep | 2781 | 0 / 0 | 1,913 / 1,466 | 0 / 0 | 2,274 / 1,813 | 0 / 0 | 13,460 / 14,009 |
| sweep | 2784 | 462 / 0 | 2,144 / 1,694 | 498 / 0 | 2,360 / 1,926 | 1,204 / 0 | 16,455 / 15,543 |
| sweep | 2787 | 1,834 / 630 | 2,082 / 1,774 | 1,944 / 661 | 2,325 / 1,945 | 5,052 / 2,105 | 19,048 / 18,966 |
| sweep | 2805 | 1,320 / 1,600 | 1,320 / 1,600 | 1,412 / 1,722 | 1,412 / 1,722 | 25,135 / 26,963 | 25,337 / 27,208 |
| sweep | 2820 | 148 / 305 | 148 / 305 | 241 / 394 | 241 / 394 | 27,715 / 27,525 | 27,850 / 27,670 |
| sweep | 2835 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 23,276 / 24,763 | 26,125 / 26,962 |
| sweep | 2880 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 1,657 / 2,573 | 14,178 / 14,088 |
| sweep | 2940 | 77 / 518 | 77 / 518 | 176 / 533 | 176 / 533 | 100 / 943 | 7,724 / 7,870 |
| sweep | 3045 | 6,626 / 6,946 | 6,626 / 6,946 | 6,715 / 7,047 | 6,715 / 7,047 | 7,221 / 7,641 | 7,278 / 7,689 |
| escape | 3210 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 8,939 / 9,177 |
| escape | 3390 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 4,113 / 4,085 |
| escape | 3660 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 1,531 / 1,589 |
| lower | 2805 | 433 / 557 | 433 / 557 | 513 / 644 | 513 / 644 | 25,389 / 27,505 | 25,537 / 27,728 |
| lower | 2820 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 27,886 / 26,455 | 28,028 / 26,618 |
| lower | 3045 | 4,066 / 4,469 | 4,066 / 4,469 | 4,359 / 4,779 | 4,359 / 4,779 | 6,506 / 7,545 | 6,597 / 7,649 |

At 2784 the left eye has 462 strong pixels and the right has none. Three game steps later both eyes have a signal. At 2820 with the same body, actor and head angles, lowering the head from 1.62 m to 1.54 m takes the live result from 148 / 305 to 0 / 0. At 2835 the projected head covers 3,075 / 3,079 samples, but the Listener contributes nothing to the player image. A projected point need not be visible.

## The same escape

MEASURED: [the replay](../../tools/lib/veil-pixels.mjs) retains all 1,504 input packets, 95 poses and 561 original frame records. The only allowed counter change is the exact number of extra held draws already made. The original moving, held and restored image bytes agree. No changes to the game, detection, inputs, light, camera or cover.

The failed sprint ends in a catch at 2716. On the successful approach the hunt starts at 2490, the guard is hidden at 2761 and the search begins at 2790. The closest sampled rules distance during the search is 1.215605 m at 2820. That is not a distance from the camera to a rendered surface. The earlier exit leads to a second hunt and a catch at 4021. The later one reaches the first free view at 3781 and stays free through 4609. Leaving during the search ends at 3181. The open hand stays inside, and the separate early approach avoids pursuit.

At the end of the later visit the guard is stationary at (27.4, 35.85), with the flashlight off and the tablet down. The last rules time is 76.75 s. J4, the burst pipe in Storage, broke at 51.75 s. No work has been done on it. The guard is alive here, not at dawn. The [clipped entrance prompt](lead-1119-slip.md#what-the-guard-can-see) and recognition in the dark remain open.

## Cloud check

MEASURED: one managed T4, app ap-b81mlOqMfp6IknkC9J0Pc8, call fc-01MAKHV2X5JB4CT5KQKEFEXEMT. Chromium 140.0.7339.16 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA) in the game. The [runner](../../tools/cloud/glance_probe.py) checked the readback and first stereo probe before continuing. The launcher timed out waiting for final app logs. The [collector](../../tools/cloud/glance_result.py) retrieved the original call without resubmission. Stop confirmed.

Volume horror-vr-veil-502, receipt `/9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/receipt.json`. Each listed path is relative to `/9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/`. The 403 returned files total 42,629,553 logical bytes across 296 distinct contents. Of those, 172 reused earlier images. New file blocks accounted for 13,242,368 bytes. Preserve all shared files without modification. No new archive. The [existing holds](lead-1119-slip.md#preserving-the-recordings) still apply.

Nine hardware visits, 34,114 game steps, 2,280 rule callbacks, 9 camera updates, 711 frame records including 150 additional held draws, 317 copies, 0 differences on restored images. Three separate software controls checked 75 pairs at 15 poses. The [regression checks](../../tools/lib/veil-guards.mjs) tested 38,760 independently unprojected rays across 30 lens views and rejected 33 altered records plus five conflicting sight-line edits. Repeating the cloud analysis produced the same evidence bytes. No hardware speed or comfort claim.

| Record | Commit or SHA-256 |
| --- | --- |
| Prior records | 1186c1c52d304fb303ebe52dbb0f0d8464103584 |
| Unchanged game | 9b1e0e6375258ff765344459ca96b6fbe2dfdfc0 |
| Site package, 135 files | cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f |
| Stage | a6dd1b499bee78ae63f69065bdec3f4c9b3d60140cbee74abb8f55efc79aef25 |
| Input programs | 168e7c5bf7c445b057d3b53f2f9164c3cae5adec41cbfdb44e127bc23bef59e1 |
| Eight route and grip checks | 7c634bd72ec59c462967146018fbae3def1cebd6045ccd5f88c24bd0be5fa295 |
| Software checks | da0fafd0489251a3e127271564cefd9c50b905248a31785ed3817283f9e4a0ac |
| Layer and lens checks | 34d406ea46fb4b0117610b4943ce68b9cdbb6097232be7071830d2ce30859877 |
| Hearing at the first steps | 7afbb656055036e2e2f2342ecf6e36e22106cac0a31b3f1dda4bd03b8927cf87 |
| Cloud receipt | ded8e6297d162b70e823fcc2f4e402669271c821e355ff629cd7eb9fb770e243 |
| Visit statistics | a36db25d7b1db306d740a1fbe86c73e291c141e631dde83f86520f462c128e1b |
| Original and added records by visit | 28830bd77529ccbca038289e38b9bcc1ac33650d14e712f9b534d08b1ceae25f |
| Pixel evidence | 3f04a59c15017fc587b3d78bb21ad80a1214d0af4dfe680e67b0cb9fa963dbdc |
| Altered record tests | ffdda0978c2a427c4506b6d56b18285f18b30d6566a9dd2bb87ba24c0bcdc4d2 |

## Next playable step

R656: continue the successful 1180 night toward the burst pipe in Storage. Start at the title, repeat the same controller inputs through step 4609, then read the J4 alert on the tablet. Try to reach the wheel and close it by hand. Keep the route continuous and save a failure as well as any success. Compare a noisy approach with a quieter one if the Listener intervenes. Check the grip, water, alert, pursuit and both eyes on a cloud GPU. No spawn at the wheel, teleports, direct repair events, copied state, retiming of the night or changes to the enemies. Do not spend this step repeating the cloakroom tests.
