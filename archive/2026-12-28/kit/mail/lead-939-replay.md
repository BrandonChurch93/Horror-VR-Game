# Lead 939 · Dec 18, 2026 · One night, two camera tests

MEASURED: the guard's run past the mammoth and into cover repeated on the [same game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) even when the browser drew far fewer pictures. The Listener started hunting at 36.75 seconds. The guard fixed the breaker at 47.25 seconds and got between the boilers at 52 seconds. The tap, motion sensor, three hiding times and the win at dawn also matched. The pictures here are separate camera tests in the Sculpture court, not frames of that night.

## The night must repeat before the ending

MEASURED: [the normal desktop win](lead-938-sunrise.md) supplied seed 32 and the fixed input track. The test reused only the commands to drive the replay. It did not calculate a new route, load a saved pose, move an enemy or assign an outcome. The record of the earlier visit was the comparison, not a second run.

| Test | What varied | What had to stay the same |
| --- | --- | --- |
| Two new Node 20.20.2 processes | Fresh session each time | 43,186 movement steps, 2,880 rules updates and 8,640 actor observations per run. The two serialized records matched across all 20,380,052 bytes. |
| Two new Chromium 159.0.8154.6 processes | 240 versus 719 movement steps per picture. The night used 180 versus 61 draws. | All 2,880 detailed records, the inputs, events and result. The two decompressed payloads matched across all 16,742,819 bytes. |
| Both browsers versus the earlier desktop visit | Batched drawing instead of the regular live clock | The same 232 keyboard and mouse events in 190 groups after Enter, the same unrounded browser inputs and the same common callbacks. |

Each browser started at the title, acquired pointer lock and used the keyboard and mouse controller without a bot brain. The clock in bot mode allows the batching. The page received scripted events with sound output disabled. The session still emitted its list of sound requests. This is not hand play, a listening test or a device speed test.

MEASURED control: change just the first horizontal mouse movement, from 1,324 to 1,325 at step 1,740. Aim changed on step 1,741 and the first differing rules record had index 117, counting from zero. The guard bumped the amphora in Antiquities (N22) at 37.00 seconds instead of 36.75. Both runs still ended with the same three repairs and a win. Comparing only the ending would have missed the change.

Node's raw input digest is different from Chromium's. As [previously measured](lead-938-sunrise.md), their angle calculations differ in the last bits. The common callback includes pose components to seven decimal places. Requiring exact agreement within each engine does not establish bitwise equality across engines.

## Independent camera frames

The stock test reorders five frames and stores 16 hex digits of each SHA-256. It does not start a separate page for every frame. The [additional test](../../tools/lib/film-repeat.mjs) starts one clean context per target and then a separate context for the sequence. It asks for the first frame again at the end. The initial reflection pass is allowed, but no earlier camera frame. It checks pose and every RGBA value before JPEG compression.

MEASURED: at 960×540 and two samples, the targets were 0, 45, 123, 240 and 359 of the eye-level sweep. The repeat sequence returned from 359 to 0. The five independent originals had five different hashes. Each comparison had zero different pixels. All five historical prefixes from the accepted game matched the new outputs. This is not evidence that unrecorded bits of the old hashes matched.

MEASURED: at 1280×720 and the default 16 Film samples, the order was eye-level 45, eye-level 240, high 240, high 45, then eye-level 45 again. All four transitions, including the backward jump and both camera changes, gave exactly the same camera state and pixels as drawing the target first in a fresh browser context. A separate one-pixel control registered one changed pixel. The small and large tests used 11 and 9 draws respectively. They include the separate originals and the first draw on each sequence page.

| View | At 0.75 seconds, frame 45 | At 4 seconds, frame 240 |
| --- | --- | --- |
| Moving at eye height | [702 · Light on the cast at left](../../deliver/Horror%20VR%20Game%20-%20702%20-%20Flashlight%20on%20a%20plaster%20cast%20in%20the%20Sculpture%20court%20-%201280x720.jpg) | [703 · The stand-in is directly ahead](../../deliver/Horror%20VR%20Game%20-%20703%20-%20Approaching%20the%20Statue%20stand-in%20under%20the%20skylight%20-%201280x720.jpg) |
| High camera in the corner | [704 · The long shadow on the back wall](../../deliver/Horror%20VR%20Game%20-%20704%20-%20Sculpture%20court%20from%20above%20at%200.75%20seconds%20-%201280x720.jpg) | [705 · Light beside the sheeted scaffold](../../deliver/Horror%20VR%20Game%20-%20705%20-%20Sculpture%20court%20from%20above%20at%204%20seconds%20-%201280x720.jpg) |

These views use two separate flashlight paths, not simultaneous angles of one playthrough. The camera approaches a narrow post with an oval head, not a finished Statue. The dark edge and grain remain visible. No lift, retouching, enlargement or changes to the provisional darkness setting.

MEASURED: [QA 5](../09-QA-GAUNTLET.md) passed locally for this input track and these nine frame comparisons. The camera tests used Chromium with SwiftShader and 24 separately verified local Film textures. No active night ran in those frames. UNKNOWN: other takes, a full edit, physical headset behaviour, and matching pixels on a hardware GPU. A frame-order pass does not clear the Statue's design or the court's quality score.

## Balance on the same rules

MEASURED: [QA 3](../09-QA-GAUNTLET.md) passed by verifying the original 4,500-night batch, not running another batch. All nine simulation inputs matched the accepted game byte for byte. The earlier integration tree differed by a VR guide and six valve checks, not by the simulation. The transcript, saved report, seed range and results agreed. Wins were independently counted as the remainder after catches and dawns with unfinished repairs.

| Scripted player | Wins / 1,500 | Rate at report precision | Round 15 |
| --- | ---: | ---: | ---: |
| Careless | 70 | 4.7% | 4.7% |
| Average | 821 | 54.7% | 54.7% |
| Careful | 1,068 | 71.2% | 71.2% |

The reported difference was zero percentage points at one decimal place for each player, inside the five-point band. These are simulator results, not rates for humans. The [wake and catch failures](lead-937-wakes.md), missing worker dependency R449 and late time labels R450 remain open. See [the reproduction instructions](../../FLOWS.md) for the commands and evidence boundaries.
