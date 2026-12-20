# No countdown on the headset speed test

Dec 20, 2026 · Lead 987 · Rough Phase 5 · [R467](../REQUESTS.md#L967)

MEASURED: The old short test said “It takes about 1 seconds.” In this run its first and last stereo callbacks were 87.167 seconds apart. That gap includes the change of lap. It does not include the instructions or the time spent reading the result. This was a Quest 3 emulator with software graphics, not a measurement on a Quest.

[VR 265](https://github.com/BrandonChurch93/Horror-VR-Game/commit/2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d) is in [build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/d14515d831d5c7d7eef09f3d071590391dbff706). Only [the test introduction](../../src/xr/probe.js) changed relative to [records 309](https://github.com/BrandonChurch93/Horror-VR-Game/commit/20e1c4a9e8be6046ec40caa29ae9546d0f06acd2). The test now tells the player:

> You see one still view after another. The screen goes black between them.
>
> How long it takes depends on the drawing speed. The result follows.

The prompt to pull a trigger is still last. The moving developer comparison still warns that the view moves by itself. Neither mode is how the guard travels during a night. No change to stick movement, the museum, the night rules or the earlier private desktop preview.

## Reading the pictures

- [855](../../deliver/Horror%20VR%20Game%20-%20855%20-%20Standard%20speed%20test%20instructions%20before%20and%20after%20in%20both%20emulated%20eyes%20-%201280x1400.jpg) shows both complete eyes. Before, the instructions promised about three seconds per view and about 50 seconds in all. The revised board keeps the same position and type size without guessing either duration.
- [856](../../deliver/Horror%20VR%20Game%20-%20856%20-%20Short%20test%20timing%20and%20the%20moving%20view%20warning%20in%20emulated%20VR%20at%202x%20-%201600x1896.jpg) enlarges the actual instructions in each eye by two, first in the short test and then in the separate moving comparison. The words on the boards are pixels from the emulator. The labels outside the boards are for the comparison.

MEASURED: The standard and shortened still-view instructions now have identical RGB pixels. The moving version is different. I checked the two full JPEGs, all full-width sections and both phone-width copies. The [picture builder](../../tools/lib/probe-intro-sheets.mjs) does not brighten the game or replace the lettering. The copies for delivery and sharing matched the verified pictures after decoding.

## What the test actually did

MEASURED: Four visits per build on Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader. Every visit returned 121 local replies, each matched to the compiled package. Sound was off. The unshortened board was visited before the flat walk finished. The shorter fixed-view runs waited for the flat result first, so they included its heaviest and busiest views.

| Visit | What I checked | Result on both builds |
| --- | --- | --- |
| Standard opening | Both triggers down, then only the left down, then both up | No early start. Only the final release armed the test. Nine places. No time taken from this visit. |
| Short test with timing | Right trigger held across entry, released, then pulled again | 24 stereo callbacks, two laps of views 0, 9 and 10. Five changes. The report survived leaving VR. |
| Short test with pixel reads | Left trigger after releasing both. Read each eye separately on all 24 frames. | Both eyes fully black on frames 0, 4, 8, 12, 16 and 20. Each was followed by a half fade, then a clear view. The first was the opening, not a sixth change. |
| Moving developer comparison | Left trigger after releasing both. Check the warning and the 12 draws. | Eleven changes, no blackout in either eye. This mode is for comparing draw costs, not for a person to ride through the museum. |

The independent short timing run on the revised build spanned 97.207 seconds from first to last callback. The emulator reported a nominal 72 Hz in both builds. Neither observed time predicts how long a headset will take. The results still use within-lap intervals, excluding the gap between laps. Each run counted a peak of 444,521 triangles and 141 draw calls across both eyes. These are the short route's counts, not a ceiling for the whole game.

MEASURED in code, not by drawing all 3,600 frames: the standard selector and fade function gave the same schedule on both builds. Two laps of nine holds gave 17 changes. Of the 3,600 scheduled frames, 216 were fully black, 396 fading in and 2,988 clear. The [reader](../../tools/lib/probe-intro-check.mjs) also refused 17 altered records, including an early start, one eye lit during a cut, a missing fade and a lost result. The [short timing reader](../../tools/lib/probe-headset-read.mjs) rejected its own 14 altered records per build.

## What changed on screen

MEASURED: Five instructions wrapped into 8 rows at full size in the emulator. On the revised standard board the tightest gap between drawn rows was 54.3 texture pixels. That is not a distance on the headset display. The table counts changed pixels per eye in the original 640 × 640 buffers. All changes fell within the board area.

| Instructions | Left | Right |
| --- | ---: | ---: |
| Standard | 10,662 | 10,665 |
| Short, timed | 10,518 | 10,540 |
| Short, pixel check | 10,518 | 10,540 |
| Moving comparison | 4,708 | 4,721 |

The [VR guide](../../src/xr/HOW-TO-PLAY-IN-VR.md#L142) gives an example conditional on drawing 72 pictures a second. It is not a measured duration. The internal nominal seconds field remains for compatibility. A developer override can deliberately set the blackout to zero; the new wording describes the normal setting, not that override.

UNKNOWN: physical headset speed, comfort, font choice and readability. The separate result board still uses 17 rows at 0.659 of the nominal lettering size here. This change did not make that small text larger. No claim of passing the real-hardware speed test.

## Checks outside the introduction

MEASURED: The only source difference from the previous records was six added and three removed lines in the headset test. The isolated game had 130 production files. Apart from the main script and its reference in the entry page, 128 files matched [the previous playable package](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1ab14c94985096b6dee5687749739d462f3de04c) byte for byte. The merged tree equals the one tested. The earlier checkout still contains the original board.

- The browser client entered the Security office with the lamp on. The packaged smoke test passed.
- The three scripted players each ran 1,500 simulated nights from seed zero. Win rates were 4.7%, 54.7% and 71.2%, respectively, for careless, average and careful play. Their result records agreed with VR 262. These are not player statistics.
- On the Film setting, the five Sculpture court samples at 0, 45, 123, 240 and 359 matched the previous hashes forward, in reverse and after reopening the page. These are 960 × 540 regression frames, not a new clip or a finished trailer. The 24 local Film textures used for that check and the smoke test are not part of the 130-file game.

## Reproduction record

MEASURED: [Replay commands](../../FLOWS.md#what-does-the-headset-speed-test-promise). Preserve the visit files separately from their derived results. Callback times and local file hashes can differ on a new visit. The original reports below refer to these recordings, not to a new performance target.

| Git object | Identifier |
| --- | --- |
| Parent | `20e1c4a9e8be6046ec40caa29ae9546d0f06acd2` |
| Parent tree | `77f3c1cc2da90236348b06c4aac4b5295de3b94c` |
| Merge | `d14515d831d5c7d7eef09f3d071590391dbff706` |
| Accepted game tree | `de2d0d124f377889e7bf4cbf436533475ab5aa27` |
| Original input file | `45ab020f6997f0ea1b18599638b02e96287927a7` |
| Revised input file | `b3dba6d9158503babdf4474c51234154c7da576d` |
| VR 262 source | `1ab14c94985096b6dee5687749739d462f3de04c` |
| VR 265 source | `2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d` |

| SHA-256 | Identifier |
| --- | --- |
| VR owner bundle | `d27e3f537c2051acc20da234a5843642769d846e016e6b64475652f3a3b0139d` |
| Emulator | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Eight-visit comparison | `79ba3aa12a62e10cc0662141c9ba5f18304a9dfb4c31d3e0150c93d50d4605ab` |
| Picture record | `28b5b71c13f5e29e9799e029ba6ea683f6793f2a2e8bfcb80ce0e1ba8b24f6b0` |
| Final local checksum list | `63c56dcc066dbe6df5aad73085972f7d79cdee4f45248a0201f2433a828e735c` |
| Browser client image | `bf524436ad7f81ef3fb8ca49256caf5a2422fe5e008fb2b0b459d2baff4d9743` |
| Simulation report | `6d8a972552a93039808f514ffd8527303591f5a7658daf92ea3bd7cddd20cac7` |
| Five frame checks | `9216298d65a753f1054a7c4f17cf66936f631b8830bf081fde650dba46765013` |
| VR 262 script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| VR 262 distribution | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| VR 262 short timing check | `409c71dc6384d2eaea66e622a777e5af13d2b98ba54b216d00f24a307bc609e7` |
| VR 262 normal visit | `9c098486f0704f3d6d49a672f252b3c6660fb15978f5943058881eeef401114b` |
| VR 262 glide visit | `ebd067709f6771d9ec1ab1cfc527dce22b082f99dfbe7618db3dda88110d5fcc` |
| VR 262 cuts visit | `d241a48c71be8f15fc81a487bea33c0ad69b5cdc81db15d2b5b8c6337fc7979e` |
| VR 262 probe visit | `e360774fe1482ea9f5bf3f8cd3e7a9d0feeb54943b90964e7ef4ab6e3ad1b830` |
| VR 265 script | `e10ca170e327df5cdeaeb3f96534cd82b963af5495f2ed0b92414cf19dca5e77` |
| VR 265 distribution | `f1b1775111d01fc4f5476daaee4d08978d259dac8189f6d2dbf808ce968c6986` |
| VR 265 short timing check | `7b1891c4921dbd7920caec9f167299ff7906906ed2bf93a7ebddb8b6d7b65e2a` |
| VR 265 normal visit | `34c00bb6701269373963789d82c1764563e56494d87ad043603a529920c46b42` |
| VR 265 glide visit | `fc4aa3bdece0df5f3d50d7ac3580df2f1b2a12c1950425885d919679f5d90060` |
| VR 265 cuts visit | `5d496f7acb089cd78598d6913abb4f06722e6e5ee2882ca0e513e7fa17a41ef1` |
| VR 265 probe visit | `bb8fc8b0a65b68308979f5e53453e72edad05c95ca06e9e9586b27083e24b6bc` |
| Standard view and fade schedule | `50be32c298d26d0b8da03acd9151946a77323c2ce8741005af7c108f931f0812` |
| Revised standard and short RGB | `b854e9c0688520d7d2953e89a544ad446503fb552560516736b44f7ffda377e0` |
| Revised moving RGB | `d6485d6253e417c1e377fcec38813e16375f7002d10436473804e0146f2eee27` |

## Next check

Use [the last Armour hall repair](lead-938-sunrise.md#a-quarter-second-changed-the-outcome) to test a near miss worth filming. The earlier browser win kept the lamp off at that repair. Only the rules were tested with the final beam held for 4.00 or 4.25 seconds from 566.75 on seed 32.

Replay both from the title on the accepted game. Keep the same movement, aim, tablet, repairs and hiding attempts. Tap the flashlight off at 570.75 seconds in one run, 571.00 in the other. Check the last common step, what the guard can see, whether the Lamplighter actually hunts and catches the guard, and whether the other route reaches the tent and dawn. Do not select the ending or reposition either actor. A script result cannot establish how a person would play or how the finished creature will look.

MEASURED in the saved inputs only: both complete lists contain 236 events in 191 groups. Start from the no-beam [QA 1 route](../../FLOWS.md#reaching-6-am-with-all-three-repairs-qa-1). At body step 34,005, append F down and up after releasing Z and W and turning the mouse. Insert a second F down and up at step 34,245 or 34,260. Keep all groups to the end. These are body step numbers at 60 Hz, not frame numbers.

| Time lit | SHA-256 of the complete JSON command list | Groups used in the earlier simulation |
| --- | --- | ---: |
| 4.00 s | `1b9dba2e9e21953e513d515a83cefc170c6cafcb450cbc022eed0a2d96ffc72b` | 191 |
| 4.25 s | `8114629945c2bebdc5c45cac8fcd4cbf3241eb178b8751b7105c2ea106f7433e` | 183 |

The [older comparison](../../tools/lib/sunrise-light.mjs) records only the input that actually ran. The second route ended before the last eight groups. Those groups are still part of the planned input. Send a group only if the guard is still playing when it falls due.
