# The office desk light falls behind the locker name

Dec 20, 2026 · Lead 985 · Rough Phase 5 · [R463](../REQUESTS.md#L963)

MEASURED: after the guard steps out of the Security office locker, the game offers to hide again. The grip instruction stays above the desk light. The name “Office locker” lies across it in both emulated eyes. In the left eye the light also reaches the end of “here”. Changing which glove opened the locker changes the first line, not where the second line meets the light.

This is the invitation outside H22. The [handle behind the instruction inside](lead-981-escape.md) and the [turn that moves the gallery curtain](lead-984-curtain.md) are different problems. No change to the game, room lighting, movement or text. UNKNOWN: how easily a player reads either line in a physical headset. A contact count is not a readability score.

## What the game showed

MEASURED: the accepted VR 262 game on seed 1, with the Quest graphics setting and two 640 by 640 views in IWER on SwiftShader. The guard took the edge again before pushing out. On this route, step 496 is free of the locker but the fade is still at 17/18. At 526 the fade is zero, the flashlight is off, the tablet is down and neither grip nor trigger is pressed. The guard looks down 20°. Each grip reproduced its earlier step 526 stereo PNG byte for byte. The [older left-hand walk](lead-984-curtain.md#next-check) with a clear view at 496 is a shorter walk.

- Line one: “Left grip on the edge, pulled” or “Right grip on the edge, pulled”.
- Line two in both: “open: hide in here (Office locker)”.

The counts are output pixels, not letters or observations over time. “Changed” means the prompt draw changed RGB. “On strip” means it also met the stricter draw and geometry checks described below. Squares that touch a projected edge are listed separately and are not included in either on-strip column. None of those edge squares belongs to line one.

| Grip | Eye | Line one changed | On strip | Line two changed | On strip | Edge squares |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Left | Left | 1,902 | 0 | 2,255 | 1,070 | 42 |
| Left | Right | 1,909 | 0 | 2,234 | 966 | 44 |
| Right | Left | 2,032 | 0 | 2,255 | 1,070 | 42 |
| Right | Right | 2,045 | 0 | 2,234 | 966 | 44 |

## Which words meet the light

MEASURED: both hands gave the same count and the same set of changed pixels on the strip in each eye. The two eyes did not give the same result. These are the on-strip counts for the second line only, with the parentheses included in the name.

| Grip | Eye | open: | hide | in | here | (Office | locker) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Left | Left | 0 | 0 | 0 | 63 | 496 | 511 |
| Left | Right | 0 | 0 | 0 | 0 | 455 | 511 |
| Right | Left | 0 | 0 | 0 | 63 | 496 | 511 |
| Right | Right | 0 | 0 | 0 | 0 | 455 | 511 |

In the left eye the 63 pixels assigned to “here” include 19 that contain the projected centre of a solid cream source pixel and 41 that contain a black outline centre. Another 11 touch the edge and are excluded. In the right eye “here” has neither interior nor edge contact. None of “open: hide in” reaches the strip in either eye.

MEASURED: the panel's left edge starts in a different place in each eye. Positions are in native pixels from that eye's top left, before enlargement. The first two coordinate pairs are the projected ends of the panel edge. The last two ranges bound the counted pixels and include both endpoints.

| Eye | Top left (x, y) | Bottom left (x, y) | Contact x | Contact y |
| --- | --- | --- | --- | --- |
| Left | 334.831, 308.8486 | 334.3133, 339.9227 | 335 to 424 | 309 to 321 |
| Right | 327.7256, 308.8486 | 327.456, 339.9227 | 328 to 408 | 309 to 321 |

## Separating the letters from the outline

MEASURED: the four RGB values immediately behind the counted pixels were `#d5e9f2`, `#d6e8f2`, `#d6e8f3`, `#d6e9f2`. The source fill was `#e9e5d8`. “Warm” counts output pixels where red exceeded blue after the text draw. A black outline alone cannot produce this reversal on the blue strip. “Darker red” means red fell from its pre-text value. Some pixels show both changes. For a second check, project the centres of solid cream and nontransparent black texels from the game canvas and count unique contact pixels reached by each.

| Grip | Eye | Warm | Darker red | Both | Cream centre | Black centre |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Left | Left | 435 | 1,055 | 422 | 367 | 785 |
| Left | Right | 403 | 957 | 395 | 335 | 734 |
| Right | Left | 435 | 1,055 | 422 | 367 | 785 |
| Right | Right | 403 | 957 | 395 | 335 | 734 |

The centre counts overlap because several source texels can land in one screen pixel. Do not add them, treat all other pixels as outline, or infer screen brightness from the byte values. In these four views every changed square strictly inside the strip also passed the draw test. No counted background was overwritten between the joined room draw and the words.

## Reading the pictures

- [851](../../deliver/Horror%20VR%20Game%20-%20851%20-%20Back%20outside%20the%20office%20locker%20with%20each%20grip%20in%20both%20emulated%20eyes%20-%201280x1400.jpg): The guard is out of hiding and the fade has finished. Each row contains the two emulated eyes at native resolution. The first walk uses the left grip and the second uses the right grip. The other hand holds the switched-off flashlight.
- [852](../../deliver/Horror%20VR%20Game%20-%20852%20-%20Desk%20light%20before%20and%20behind%20the%20locker%20instruction%20in%20each%20emulated%20eye%20-%201280x2040.jpg): Look at the left edge of the bright strip. Each eye gets three rows: the desk before the game draws the instruction, then the left-grip and right-grip lettering. The first row of each group restores the recorded background, not a new camera angle or a proposed look.

MEASURED: [picture recipe](../../tools/lib/desk-sheets.mjs), JPG quality 88. Each eye starts at 640 by 640. The detail covers columns 192–447 and rows 277–332 inclusive in each eye, enlarged five times with nearest-neighbour sampling. Each crop contains every changed prompt pixel. The two pre-prompt crops for the same eye matched byte for byte across grips. All labels are outside the game. No exposure change, painted lettering or replacement font in the room.

## How to repeat the check

[Replay instructions](../../FLOWS.md#which-locker-words-cross-the-desk-light). The [recorder](../../tools/lib/desk-live.mjs) observes the active step, then the held photograph. Both reads have to agree. The room is drawn in batches. The lit panel called `office_glow` is not a stand-alone draw. The [reader](../../tools/lib/desk-read.mjs) verifies the four vertices and six indices in the served office model against the active indexed triangles of `rooms unlit: one mesh`. They start at index offset 6 in a draw of 72 indices. The prompt is a different draw, `xr words prompt`. No object is toggled for a comparison.

The [pixel test](../../tools/lib/desk-pixels.mjs) projects the panel and the actual two-line canvas separately for each eye. It compares RGB immediately before and after each draw. Only whole pixel squares strictly inside the panel count. The joined draw must have changed the value, it must have survived until the instruction, and the instruction must have changed it again. Undoing the prompt must recover the pre-draw check value for the eye. Splits between words use the centres of spaces measured while drawing the actual canvas. The reader checks those cuts for pale lettering. Contact near a word boundary can include the dark outline or a filtered mix, not necessarily solid fill.

MEASURED: each grip replayed 59 control commands with 121 local replies. Neither added a movement step. The entry requests at 200 mm and exit requests at 150 mm remained single events. There was no request a millimetre short in either direction. No controller, grip or player was moved for a photograph. The separate flat browser client reached the office on the same entry script. It did not measure VR.

MEASURED: 26 checks of altered evidence per grip. Sixteen changes to the route, state, held view or identity and six changes to the camera, triangle or pixel input had to be rejected. In four more controls the checker saw the same projected strip and the same changed text. Removing the desk colour change or replacing it before the words in either eye brought contact to zero. These are tests on copies of recorded values, not edited game shots. The ordinary separation check returned 2 and created no pass. The explicit contact record was then written and reproduced from both visits.

## Reproduction record

MEASURED: the first three identifiers are Git objects. The others are SHA-256 digests. Request order and the frame counter can differ across independent captures. Compare the recorded controls, state transitions, camera transforms and decoded eye pictures, not just the JSON file hashes. The route digest for each grip excludes the optional draw and proximity records. The original and new routes have the same digest after that exclusion.

| Record | Identifier |
| --- | --- |
| Records 307 | `f2eefc52763762b53c79a1f11569fd93f0d7e600` |
| VR 262 | `1ab14c94985096b6dee5687749739d462f3de04c` |
| VR 262 tree | `26944676d2d6adf24b28585d9bc836f2c22ccc0d` |
| VR 262 package | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| VR 262 entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| Security office GLB | `5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b` |
| Walk | `11664ec6816929371662aab3d5642fb1335bc0962006476c478cdfa0e3c30432` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Recorder controls | `6bcc5cb4cff06234513acd23dc81d5b4ccec28f09b71c082dc1b6c315686d279` |
| Visits and measurements | `194ff8795db1e72c077d0faf5f60af3d6d3bc704f4a9c37baf3651f2bba856a0` |
| Desk record | `2e675adf8264cf107c767c42cfbeee345c2dfd6fa89756136b3e209d7daed4a6` |
| Picture record | `bd7903353f163ec9bc0164d8c8c7819b13582cdadac10b6a2263e32acce08103` |
| Flat start | `c8922f7b738cf521d22586f28119cbf738bc9f3e9219206297740530222e913d` |
| Left grip, visit | `124af72f1ff70a6ab2ad7d30944764fda124dc0319a110683e9419d27883bcab` |
| Left grip, prior visit | `9cc1e22846c92c021b302029dd94011b392c9d60531fd05aa4877189507d7d98` |
| Left grip, plan | `2570c14bd6e4ec92751e4489e27f66d55830389a30696356f0dacfad7f3b6518` |
| Left grip, commands | `ea6546e08ccee27087a1c24e4a4c1853eacfcb81bced751979ed4c92201c3c5f` |
| Left grip, old and new route | `67e1c50ee18b755c0c8386e12f53134552ed8447f3a39d1043f193e280add53c` |
| Left grip, full text canvas | `86d3e5b4bfddd71cd297d1824e8fd827ad489013d3c3e738ef78d81f3a1ebf31` |
| Left grip, stereo RGB | `950b3b94e0224b8f3faefb86c8dd09ca35debfcaed6206cf9c249ca5c98d5081` |
| Left grip, stereo PNG | `303c1ab8bae5393c2b33389b06ba0753da9fccffc4ff62331757ec80946b005f` |
| Left grip, left eye contact map | `70c5333d0d50411b4f24bb14e896f2d139c621b8f3dd418d04e519224140bf6c` |
| Left grip, right eye contact map | `e4070dc7ecc59ee1d8c26f453ec9f43a982a5ed90597989ee83f7d5abd8c4b2f` |
| Right grip, visit | `5aeccfa43d1ca5f8fa75df5cf4720c88e8a36a5822e2ae9c67bd31a6bd7ddfd2` |
| Right grip, prior visit | `4ff344d2efc3f14a2bdab474ebdbad576f8f2abc922d53382c11353c336fea84` |
| Right grip, plan | `5d35cedf2e7f7d2e20e2ebf755379d555f4ca05be39a17df8974f3ea9705ad4a` |
| Right grip, commands | `abad7145a8aac58d84066e3eb7b0448bf8c6aecbfedfa2199002d47639ae91cb` |
| Right grip, old and new route | `0215e81a991e959da567740e924ff9ba94bca8ab0cb15ee97c2c5cef685eef79` |
| Right grip, full text canvas | `2794b7b2bcaa17d105bbefc4f730b683a3c57852c3a4eb176acf729f77df3e22` |
| Right grip, stereo RGB | `d3833e62105a32e7d0fa4dc21d2dd7485484f43afb71717e1b8ae0f5512bd4ad` |
| Right grip, stereo PNG | `0019dddb029d6898664c575f5a800e1386e91baf747698ae072b982150a4a261` |
| Right grip, left eye contact map | `70c5333d0d50411b4f24bb14e896f2d139c621b8f3dd418d04e519224140bf6c` |
| Right grip, right eye contact map | `e4070dc7ecc59ee1d8c26f453ec9f43a982a5ed90597989ee83f7d5abd8c4b2f` |

## Next check

STATED plan: leave R463 open for a separate contrast treatment, not a new inside placement. A future comparison needs both grip labels and both eyes, the clear outside views here, normal use of the tablet and flashlight, and an unobstructed sight line to a moving threat. Keep darkness level 3 provisional. Do not change the hiding gesture, disable turning or revive the jumping and doubled prompts. R425, R428 and R447 remain separate.

Next take [R471](../REQUESTS.md#L890), a tools-only issue about leaving and re-entering VR. MEASURED in source: [the older grip and throw test](../../tools/xredge.mjs#L76) starts a source with only the seed. [The game](../../src/game/game.js#L39) also sends the existing flashlight state, current phase and phase at the last input read when it switches sources during a night. The [production VR source](../../src/xr/index.js#L85) has a light-off callback that the [older test](../../tools/xredge.mjs#L69) omits. [The VR reader](../../src/xr/input.js#L297) needs both the callback and that previous phase to switch the light off on the first hidden read. An already hidden player is not necessarily one whose controller has read that state.

Keep the old test and its historical results intact. In a separate test, check the current handoff against [the entry evidence](lead-958-relay.md#what-counted-as-a-failure) and [the real switch](../../FLOWS.md#taking-a-dark-flashlight-into-vr-lead-958). Cover a light already off, the first hidden read, two changes with no intervening step, the setting off, and a new night that starts lit. Include both hands and a real next pull. Compare the original grip and throw histories for a kept grip, a release still due and an intervening keyboard step. Account for actual keyboard behaviour rather than giving a scripted blank intent an invented light state. Keep the reports compressed under the space guard and report any difference without changing the game to fit the test. A Node replay is not a headset test.
