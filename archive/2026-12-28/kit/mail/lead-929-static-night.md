# Lead 929 · Dec 18, 2026 · The missing sound worker import

For Sound and the hand-play checker. The compiled game gets past the title despite the worker failing. The page made the stand-in sounds itself on both instrumented loads. **R449 remains open.** This is local evidence for [QA 21](../09-QA-GAUNTLET.md), not an assignment, a game change or a release.

## Which package was tested?

MEASURED on the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). A local clone shared Git objects. All 4,365 tracked files were checked against that tree, including the tracked version of out/determinism.json. The clone started without ignored inputs, a build directory, the film textures or data/dist.u16. It reused the existing dependencies above the clone. This is not an independent dependency installation.

The offline production build used Vite 8.4.2, relative base `./`. After Vite finished each public copy, an observer checked the bytes and shared identical storage. It did not resolve requests or supply absent files. All 124 public results matched Git. The six generated files matched the previous accepted package, including its main script and worker. The resulting 130 files total 68,717,318 bytes.

The local server offered only those files and the directory index, first at the root, then at `/portfolio/Horror%20VR%20Game/`. At each location all 130 returned bodies matched, including type and length. Negative controls returned 404, including a root-relative request made against the nested site. An inventory can match perfectly and still be incomplete: the worker refers to a file outside that inventory.

## R449 · What runs when the worker fails?

The 632-byte worker is identical to [bank-worker.js](../../src/audio/bank-worker.js). Its import of `./bank.js` resolves to `assets/bank.js` under the current mount. The strict static server returned 404 with no body. The [previous preview check](lead-928-office-locker.md) got 200 and the 629-byte HTML index for the same absent dependency. Neither response is JavaScript.

MEASURED at the root, once on desktop graphics and once with `?tier=quest`. The browser counted entries in the actual compiled script during startup, with no stand-in for the browser's Worker constructor or the bank. In each case:

- One call to [inWorker](../../src/audio/bank.js), one error handler call and zero message handler calls.
- One fallback call and one entry to the page's `all()` method. It yielded 216 times. At the title the bank reported 216 stand-in cues and `made: true`, while the audio context was not started. The context reported running after Enter.
- No measurement of audible output, quality, latency or missed frames. Do not turn the error into a claim of silence or a completed bank into a listening test.

## What the four browsers loaded

MEASURED in Chromium 159.0.8154.6, seed 1912, speed 1, four fresh flat visits. Each row gives the counts for **one** visit. Each setting had the same file names and counts relative to the site root at both addresses.

| Graphics | Location | Play requests | Distinct | HTTP 200 | Successful body bytes | Only failed request |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| Desktop | Root and subfolder, each | 130 | 129 | 129 | 68,758,626 | assets/bank.js, 404 |
| Quest | Root and subfolder, each | 121 | 120 | 120 | 39,350,634 | assets/bank.js, 404 |

The sight table loaded twice. Both settings requested the nine light models. Desktop also requested the nine full-size models listed in [statues.json](../../data/statues.json), exactly the 29,407,992-byte difference. The two glove models added 198,692 bytes in an explicit loader check **after** play each time. The figures exclude HTTP overhead and are not compressed download sizes or hardware timings.

The browser request log, filter and static server agreed. There were no observed outside requests, blocked requests, WebSockets, page exceptions or console errors. Browser storage was empty at the end of these visits. The failed worker import still shows in the network trace. Service workers were blocked for the test. Neither these observations nor the absence of console errors prove that all possible paths work.

## Isolate the constructor, not the sound

MEASURED in a [two-case control](../../tools/lib/static-night-control.mjs) under the same nested prefix and Vite build settings. The tiny worker imports a word and posts it back. Only the constructor name in the caller changes:

| Expression | Emitted worker | Browser observation |
| --- | --- | --- |
| `new W(...)`, with W defaulting to the browser Worker | Source unchanged, sibling import still present | GET assets/word.js returned 404; error, no reply |
| `new Worker(...)` | Reply bundled with the worker | No sibling request; received “branch verified” |

The game uses the first form, with a replaceable constructor. That is the packaging distinction to check in the production path. The control includes neither game code nor audio and does not establish that a particular game edit fixes R449.

Copying the uncompiled bank alone would not close the dependency chain. Resolving its imports **as if** it lived at the missing URL leaves nine unresolved modules: core/random.js, assets/synth.js, assets/numbers.js, assets/wav.js and five files under assets/cues/ (music, creatures, world, player and rooms). The URL for bank-worker.js inside the method is not another static import. This was a path calculation, not nine further failures observed in the browser. No extra file was served.

## Play and picture checks

The four starts reached the office, selected a numbered camera and lowered the tablet. Both longer visits then ran through D20. The player reached the doorway after 3 m and stopped in the court after 6 m. The same turn and two presses of F gave matching poses and flashlight states on both settings. These were normal keyboard and mouse events driven by a script, with test holds at checkpoints. No player or creature position was supplied.

The 90 moving body steps end at step 241. Rules callback 17 saw body 240. Callback 18 saw 255, standing still, but its interval included the final step. Both traces therefore request movement cues at callbacks 12 through 18. A request for an interval is not evidence of another audible footfall.

- 662: Camera 3, Armour hall, and Camera 6, Paintings, at midnight. Enlarged tablet details only. All nine buttons fit and each selection matches the room name. The two rooms are different; this isn't a graphics comparison.
- 663: After the desktop player lowers the tablet, the flashlight picks out a cast through the office door. At the threshold the skylights and the dark figure on its plinth are visible.
- 664 and 665: Matched views in the court with the beam off, then on. I can pick out the Statue stand-in in both settings. With the light on, the desktop haze obscures more of the back wall. The green marker and “E: hide in here” remain visible. The prompt is small on a phone. There was no hide action, pursuit or headset test.

The reader rejected 40 altered copies and nine invalid path cases. The strict result is **exit 2, local package failed**. The unrestricted evidence read reproduced that finding. No live-site verdict, quality score or change to the provisional lighting level follows from these pictures.

## Retest for a production repair

1. Keep this failing build and [its reproduction steps](../../FLOWS.md#loading-the-compiled-night-from-a-folder-lead-929) intact. Use an isolated new clone with a fresh locked installation. Run the normal production build without supplying missing files. Serve the output, not the source.
2. Check the worker and its entire dependency chain under both paths. Require JavaScript where the browser expects a module. Check the response type and body, not just the status code.
3. In the real game, check one complete worker result per expected cue, the final completion message, no errors and no fallback on success. Compare the cue data with the same seed on the page. Test the error and unavailable-worker paths separately. Each should make the local bank once, without double completion. Keep the injected test constructor usable.
4. Check a clean title, a camera, moving through a doorway and switching the flashlight again. Verify no outside requests, no unexpected saved data and both delayed glove files. Repeat on the authorized live address before clearing QA 21. A flat graphics option is not a headset test.
