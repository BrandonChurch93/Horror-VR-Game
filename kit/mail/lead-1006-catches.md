# How close do the three stand-ins get in VR?

MEASURED in Quest 3 emulation: All eight checks passed. Across 254 recorded catch steps, no stand-in crossed the near plane or entered an eye. The closest surface was 89.3 mm from an eye. These are normal game timings in staged encounters, not a real headset recording. The game still uses temporary bodies. **The three lower views are not the finished creatures.**

## Approved art and the current game

Each sheet has three complete approved catch pictures across the top. Underneath is one instant from the compiled night, left eye then right, enlarged twice without a lighting change. Only the lower strip is gameplay.

- [918 · Statue, C1–C3](../../deliver/Horror%20VR%20Game%20-%20918%20-%20Statue%20catch%20in%20both%20emulated%20eyes%20and%20approved%20targets%20C1%20to%20C3%20-%201280x1320.jpg)
- [919 · Lamplighter, C4–C6](../../deliver/Horror%20VR%20Game%20-%20919%20-%20Lamplighter%20catch%20in%20both%20emulated%20eyes%20and%20approved%20targets%20C4%20to%20C6%20-%201280x1320.jpg)
- [920 · Listener, C7–C9](../../deliver/Horror%20VR%20Game%20-%20920%20-%20Listener%20catch%20in%20both%20emulated%20eyes%20and%20approved%20targets%20C7%20to%20C9%20-%201280x1320.jpg)

STATED after full-size and phone inspection: The Statue fills both eyes with a smooth gold shape, with no dark sockets or teeth. The Lamplighter has a rectangular brown opening and a straight pale bar instead of a detailed jaw. The Listener is a pale dome over a dark band, with neither large ear visible. All three differences remain obvious on the phone-sized sheets. This is a useful check of where the lunge lands. It cannot settle whether a player recognises the creature in time or whether the scare works.

## What the eyes recorded

MEASURED: 0.2 seconds for the turn and 1.2 seconds in the face, 60 body steps per game second. The test places the player near each creature in a separate night. For the Listener it uses the sticks to make noise. The original [test procedure](../../tools/xrtest.mjs) and the [separate timing reader](../../tools/lib/xr-impact-read.mjs) distinguish the normal catches from the extended Statue sequence in [part 1](lead-1005-opening.md#what-the-pictures-show). The screenshot follows the end of the lunge, not the first moment of contact.

| Stand-in | Drawn steps | End of lunge | Saved step | Saved time (s) | Nearest surface (mm) | Clear of near plane (mm) |
| --- | --- | --- | --- | --- | --- | --- |
| Statue | 1–84 | 50 | 53 | 0.883 | 89.3 | 39.3 |
| Lamplighter | 0–84 | 24 | 28 | 0.467 | 112.6 | 62.6 |
| Listener | 0–84 | 24 | 28 | 0.467 | 108.4 | 58.4 |

The closest point is the nearest recorded model surface to either eye, not the centre of its head. The camera's near plane is at 50 mm. The test checks both eyes at each recorded step. It does not interpolate an absent opening step. A separate hinged test shape checks whether the measurement notices a surface entering the eye or crossing that plane: 12 comparisons. This does not test the final rigs.

| Stand-in | Samples from saved image | Last sampled step | Changed cells at save, L / R | Smallest counts, L / R | First steps at those minima, L / R |
| --- | --- | --- | --- | --- | --- |
| Statue | 8 | 81 | 6,029 / 6,179 | 6,029 / 6,179 | 53 / 53 |
| Lamplighter | 15 | 84 | 4,310 / 4,312 | 3,637 / 3,619 | 36 / 68 |
| Listener | 15 | 84 | 5,450 / 5,475 | 4,232 / 4,479 | 84 / 52 |

For each eye the owner divides 320 × 320 pixels into 6,400 squares of 4 × 4. It draws the same moment with and without the body, leaving its lights in place. A square counts when its mean brightness changes by more than 8 out of 255. The first pair is at the saved instant. The second pair gives the minimum in each eye from then on, only at the sampled instants, not a simultaneous minimum or an uninterrupted video. The [reader](../../tools/lib/xr-strike-read.mjs) pairs the two eyes at each instant, every fourth step. 38 of 38 paired samples from the saved frames through the last sampled steps registered a body difference in both eyes.

| Stand-in | Centre luma range, L | Centre luma range, R | Pure white, L / R | Pure black, L / R | Adjacent pairs over 8, L / R |
| --- | --- | --- | --- | --- | --- |
| Statue | 190.8–244.5 | 209–244.6 | 0 / 0 | 0 / 0 | 0 / 45 |
| Lamplighter | 18–249.3 | 18–249.4 | 0 / 0 | 0 / 0 | 1,038 / 1,116 |
| Listener | 5.2–249.3 | 5.2–249.3 | 0 / 0 | 0 / 0 | 340 / 386 |

The last count compares horizontally and vertically adjacent pixels inside the centre 160 × 160 pixels of each original eye. It uses a brightness difference strictly greater than 8, over 50,880 adjacent pairs per eye. Silhouette edges and background can contribute. A bright area and a large change on removing the body are not proof of eyes, teeth, hands or ears. These are diagnostics, not quality scores.

## Which run counts

MEASURED: the original second visit stopped at 3:04:29 PM MT. The launcher's free-space check saw 2,100,276 KiB, below its 2,101,248 KiB reserve. It stopped after 1,134 awake seconds, **not** at the 2,520-second limit. Four owned observations and four pictures had been saved. No report, no Listener result and no part verdict. The files remain separate and unmodified.

The replacement started at 3:07:02 PM MT with the same isolated revision, unmodified owner test, game bytes, seed, renderer and eye size, using a new image directory. Compared with the interrupted attempt, ten of the 15 common log rows matched exactly. The other five differed only in trailing picture or step counts. All four PNGs matched byte for byte. Across eight eye images, 0 pixels changed in RGB. These comparisons only check reproducibility. The [reader](../../tools/lib/xr-suite-read.mjs) uses **only** the replacement report and its own original output, including the page error result. The 11 setup checks belong to part 1 and are not counted again.

MEASURED: 53 adverse cases rejected, plus 8 image controls. The [tests](../../tools/lib/xr-suite-test.mjs) include a mismatched measurement with a recalculated report hash, a stale time, an omitted sample, a partial eye and a repeated check. A partial set cannot produce a combined pass. The [earlier failed throw](lead-923-turn-visibility.md#qa-18--all-three-visits-finished-overall-fail) stays on its own revision.

## Scope of the next check

The speed-test part is still running. There is no combined verdict. Follow the [combined checks](../../FLOWS.md#check-the-three-normal-catches) before considering a test-only merge. Check the [original sprint and slower approach to the van](../../FLOWS.md#record-the-run-to-the-van) separately. Keep the [side opening](lead-1005-opening.md#the-gap-between-the-wheels) out of the playable game while comparing the unchanged route.

STATED: keep the single-player build. Four-player co-op is a feasibility question, not an approved mode. The [current night](../../src/sim/night.js#L165) has one guard and [ends on a catch](../../src/sim/night.js#L745). Packaging the game would not change that rule. The rooms, creatures and stick movement can stay. A separate prototype could first let two friends enter a private room by code. One server would arbitrate the clock, creatures, repairs and hiding places. Each headset would track its own head and hands.

The first test I would choose: a friend sprints across the hall to draw the Listener away while the other finishes a repair. Check that they hear the same pursuit, can see the threat from their own positions, agree on who got into cover and can finish the night if one leaves. Then try four people. Watch for four flashlights keeping the [Statue](../../src/sim/night.js#L231) pinned so easily that nobody has to run. Keep the solo rules intact.

Meta documents [immersive WebXR packaging for Horizon Store distribution](https://developers.meta.com/vr/documentation/web/pwa-overview/) and [separate real-time networking for the browser](https://developers.meta.com/vr/documentation/iwsdk/guides/18-platform-services/). An [authoritative JavaScript game server](https://docs.colyseus.io/) is one possible approach, not an installed dependency. UNKNOWN: [native invitation](https://developers.meta.com/vr/documentation/native/ps-multiplayer-enablement/) support in this package, store approval, hosting requirements under load or the result on four physical headsets.

## Reproduction record

MEASURED. The first three identifiers are Git revisions. The candidate changes the owner's test only and is still isolated. The other entries name a tree or give SHA-256 of the exact bytes, not a hash of a screenshot of a report.

| Item | Identifier |
| --- | --- |
| Game on build | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Records 328 | `1cb7297051557ea785a76c831329acc943fa055d` |
| VR replacement, not merged | `f6b19445df1dc914428dfc7283d0762784cb2bf7` |
| VR replacement tree | `c0367954fe6f2ae89a9936d928c63b6e8a5799d4` |
| VR replacement test | `d62fa2c8ef2f05690b1ba2a727c85fdf9c3023d0246ad9ae139f12833a85a65a` |
| Owner manifest | `0bfd1e0eaaf2d418ca4ce41afbef225e708869b30c5cea481cffb6b44e64df29` |
| First part, report | `d85147afd57dbc544ba66d94ca5fe51eb095179436c98674c015d3958e0d0247` |
| First part, launch through exit | `0bda9bf5c22403f9a881fd393fda21354f31b62130885773b1456b2a304b85e4` |
| Part 2 original log, no report | `c74f9e913bc13fc2ff8971aaeb70c773bdeec545090cb32e98c0fdd0156d92e1` |
| Part 2 replacement log | `ff3e62ea32b606fa7dce20a5564baf3a6978daba7ede8b12f2b552c1f343c0f2` |
| Part 2 replacement report | `cba3edea4a9a668134124b90981bbd522395b44c41ae2c81b7c575b3d0d51132` |
| Part 2 replacement: title | `e7a1fbac84f2bd03b8e03e71d5cf2bc0872cfa11e98e5956592c7b1ef8835a04` |
| Part 2 replacement: catch-statue | `a2df8a470ad0f8b0e1f80aeb1402657a3f8499e5e9d6c3c6a9606936edbf11de` |
| Part 2 replacement: catch-lamp | `fcba73abd970de4710ddd509ea11ce714dc31bd8a7efddab8b610555362d7ee1` |
| Part 2 replacement: catch-listener | `3ab89da31b764272ae448d5350a42eafa91d3d89c611f6b0945996869498895c` |
| Picture record | `eea284433a96a1bf35079d35ab8e813f27aff938fd9042a83ecc551d0ef18f3a` |
| Post-share check | `ad1dd9232d634d2f4d6853dcf389238db7a1de7bc6a9936170736681a34bbe2f` |
| 388landing | `bf11c126b2434633ab884f3995406fff245fe32e07222527d6f07164bf8282d5` |
| 388firstArchive | `8b6aaf9825fe3b9026537ce94c829dbd0c65d0808b87720aa27543d5a7cfb886` |
| 388impact | `60ba9a3b2ba6c293f118acd7f59f1c54d56cc51cabc426a90020a53090537bc6` |
| 388secondLog | `8d9300c70369c45f895a3e60a0af269c8dae070274bc990baf30a13b7d239fcb` |
| 388strike | `06150e913b41ccb35f3cc3dcb24614bf2ae0a39b0f6a451045ef16c0f16591d8` |
| 388paired | `d99243efadc4666711b1ba3720b45e0dd6ed568d5255df30f9eab91cd34c0cbc` |
| 388bothCases | `64de8d2699d38800cffc02e2c0e09fa8a7db7b3c16a211a8e6433fbac55082cb` |
