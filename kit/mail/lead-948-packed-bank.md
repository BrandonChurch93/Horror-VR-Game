# Lead 948 · Dec 18, 2026 · Loading sound in the packaged game

The old game could show a working title and all 216 cues even when the background worker broke. The page quietly made the sounds itself. This check distinguishes those two paths. It does not use loading time as a proxy for either one.

## What changed

MEASURED: in the [old game](lead-929-static-night.md) the browser fetched a 632-byte worker, which asked for a missing module, `assets/bank.js`. The [isolated example](lead-941-probe.md#the-missing-worker-module--r449) could bundle the worker, but it did not change the game. Copying one source file into a finished site would have left nine more imports unresolved.

Sound 30 keeps the public [bank](../../src/audio/bank.js) and the option to pass a test constructor. The expression that creates the worker now names the constructor `Worker`, so Vite recognises it. The [worker](../../src/audio/bank-worker.js) imports the [cue makers](../../src/audio/bank-make.js) directly and no longer imports a file that points back to itself. There is no new sound design, paid take or game rule here.

### Production files

MEASURED: the lead checked the parent and all three file changes in a separate clean local checkout. It shared unchanged inputs read-only. There was no old output, package installation, distance grid or extra Film texture in the input. The locked offline installation added 22 packages. The ordinary production build used Node 20.20.2, npm 10.8.2, Vite 8.4.2 and a seven-character Git stamp. The [reproduction guide](../../FLOWS.md#checking-the-sound-worker-in-the-packaged-game-lead-948) gives the commits and commands.

| Package | Before, 530048b | After, fc1b7bc |
| --- | ---: | ---: |
| Files | 130 | 130 |
| Total bytes | 68,719,160 | 68,762,205 |
| Worker bytes | 632 | 43,620 |
| Unresolved module imports | 1 | 0 |

MEASURED: 127 files matched by path and content. Only the worker, main script and index differed. The new worker is `assets/bank-worker-CaBJComG.js`. The committed game loads `assets/index-B1Vd_jU5.js`, not the main file from Sound's earlier pre-commit test.

The strict server returned all 130 files with their expected contents, lengths and media types at both the site root and `/portfolio/Horror%20VR%20Game/`. The folder index matched too. A nonexistent script returned 404, not an HTML page. The same file inventory test passes on the old site: only checking files that exist cannot reveal a missing dependency. The separate import check caught it.

## What counts as a working background load

The [observer](../../tools/lib/packed-bank-observe.mjs) watches the actual seed sent, trusted worker replies and writes to the cue cache before the player starts. It does not supply cues or call the game's getter to inspect a missing one. The getter itself can create a cue. Every stored object from the worker must be the very one the worker delivered. Completion must come only after the last reply and the last write.

The [reader](../../tools/lib/packed-bank-read.mjs) checks execution counts in the specific compiled script, including the error, fallback, page generation and ready callbacks. It checks the server log against both the browser's requests and the request filter. A blocked outside request would fail the test, even if the page still opened.

MEASURED separately: the injected constructor cases in both revisions covered normal completion, error, no worker, constructor refusal, repeated signals and a partial reply before failure. A partial reply stayed in the cache. Repeated error and completion signals did not start a second recovery. Those cases test control flow with substitutes, not the contents of the real worker messages.

## What reached the player

MEASURED in Chromium 159.0.8154.6, from the compiled game on a local server. The four normal loads reached the title using the worker alone. In each of the four negative checks the page built the complete bank exactly once. Each of the eight loads reached ready exactly once.

| Load | Initial GETs served | Worker cues | Worker done | Page builds |
| --- | ---: | ---: | ---: | ---: |
| Root, desktop | 129/129 | 216 | 1 | 0 |
| Root, Quest graphics | 120/120 | 216 | 1 | 0 |
| Subfolder, desktop | 129/129 | 216 | 1 | 0 |
| Subfolder, Quest graphics | 120/120 | 216 | 1 | 0 |
| Old build, missing import | 120/121 | 0 | 0 | 1 |
| New build, worker file deliberately withheld | 119/120 | 0 | 0 | 1 |
| No Worker support | 119/119 | 0 | 0 | 1 |
| Constructor refused | 119/119 | 0 | 0 | 1 |

Each normal visit also fetched two glove files after startup. No request went outside the temporary mount. All four negative visits used the subfolder, Quest graphics and the title only. The missing import and missing worker each produced one 404 and one worker error. The browser reported ERR_ABORTED for the import and ERR_FAILED for the worker itself. With no constructor, the worker code never started. The reader checks that the enclosing function ran zero times instead of assuming that missing callback counts mean zero. With a refusing constructor, the page tried once and sent nothing.

### Running to the Sculpture court

MEASURED: both subfolder play tests started in the Security office. The desktop test selected Camera 4. The Quest graphics test selected Camera 2. Each lowered the tablet, ran six metres through D20 in 90 movement steps, turned and switched the light off and on. Both requested movement sounds on updates 12 through 18. The player moved by keyboard input, not by setting the camera position.

- [737 · Camera 4 and the doorway](../../deliver/Horror%20VR%20Game%20-%20737%20-%20Camera%204%20on%20the%20office%20tablet%20and%20the%20run%20to%20the%20Sculpture%20court%20doorway%20-%201280x1840.jpg). The tablet at midnight is a twofold enlargement. The lower view is the full desktop frame three metres from the start. The green crate marker sits at the left of the opening.
- [738 · Flashlight off and on](../../deliver/Horror%20VR%20Game%20-%20738%20-%20Sculpture%20court%20from%20the%20same%20spot%20with%20the%20flashlight%20off%20and%20on%20in%20Quest%20graphics%20-%201280x1696.jpg). The same position and angle, six metres into the run on flat Quest graphics. Skylight still reaches the stone floor with the beam off. The dark figure on the centre plinth is the Statue stand-in, not a finished creature. No exposure adjustment or lighting change.

The pictures show where the test went. The cache observations, not the pictures, are the evidence for sound loading.

## What matched and what did not

MEASURED: every visit matched the earlier independently generated browser reference. At seed 1 and 48,000 Hz that is 216 cue names, 246 channels and 30,857,960 samples per bank. The [comparison](../../tools/lib/packed-bank-read.mjs) checks order, loop flags, gains, durations, lengths and SHA-256 of the floating-point data in each channel. The row digest was `7e87e1514f44a407cebf0dd609448c7f5200ffc6a724a8673308cfefeddb77f7`. The reader rejected 62 deliberately changed records and package descriptions. The first version of the reader split an error handler inside its cleanup block. Matching the exact function in each compiled file fixed the reader. The eight visits did not need to be repeated.

MEASURED separately: Node 20.20.2 produced identical results before and after the change. Comparing those Node results with Chromium instead, 24 cues differed only in gain, by at most 2.7755575615628914e-17. Seven other cues differed in one channel digest each: music.lamp.0, music.title, creature.statue.hunt, knock.N14, knock.N15, knock.N33 and land.N7. A different digest does not tell us how many samples differ or whether anyone could hear it. The mismatch predates this fix.

R468: keep the same browser version, seed, inputs and timing for comparisons with the browser's offline stem renderer. A Node launcher is not evidence that Node made the samples. Do not substitute one runtime's output for the other or relax the same-runtime comparison.

MEASURED: five deterministic Film frames matched the previous control. Smoke checks passed and the aggregate results across 4,500 simulated nights matched the previous totals. These are regression checks, not a new full playthrough or a film render.

R449 passes for the tested local production package. [QA 21](../09-QA-GAUNTLET.md) still requires the live address. UNKNOWN: hosted behaviour, actual headset load, physical output, audibility and any speed improvement. No deployment, paid sound, new mix or freeze.
