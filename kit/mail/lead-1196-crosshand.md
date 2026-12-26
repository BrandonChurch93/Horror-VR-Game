# One grip hand from the title to Night 2

Horror VR Game · R731 · Dec 26, 8:10:56 AM MT · rough creature and hand work

MEASURED: The sprint ended with the Listener at 5:20 AM, sneaking ended with the Statue at 5:25 AM, and backing away with the flashlight reached dawn. Each outcome matched with either grip chosen before the title. The wider lid reset at black or on leaving VR in the simulated sessions. The [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses the shut lid for the Listener. UNKNOWN: whether a player can see the Listener through the fade with the wider opening. These runs did not draw any pixels.

## The three endings

The same guard fixed the PA, answered the Staff room phone and locked the glass case before choosing how to reach the upright sarcophagus. The game ran the encounters. The tests used recorded head and stick movements. They did not force the camera to face an attacker or set the result.

| After the case | Input packets per hand | Entry step | Last night step | Report with either grip |
| --- | ---: | ---: | ---: | --- |
| Sprint | 1,028 | 38,446 | 38,461 | Listener catch, 5:20 AM |
| Sneak without the beam | 1,067 | 39,016 | 39,046 | Statue catch, 5:25 AM |
| Back away with the beam | 1,236 | 39,031 | 43,186 | Dawn, 6:00 AM |

MEASURED: The [game replay](../../tools/lib/crosshand-play.mjs) matched the body and full rules logs from the [original three routes](lead-1187-clasp.md). From the title, each left/right pair also matched on head positions, flashlight rays, player rig, tablet use, all 517 steps credited to the repairs and the night report. Ten fresh squeezes gave five hiding actions and five repair actions. The PA finished at 314.5 seconds, the phone at 359.5 and the case at 632.75. All six reports counted three repairs. A fresh trigger started Night 2 in the office with empty hands, the flashlight on and the tablet down. The test followed the first 15 simulation steps of the new night.

With the beam on the Statue, the guard finished hiding at step 39,106. The first sampled display state showing the guard inside was 39,121. Those times differ because one controller packet can cover several simulation steps. Neither is a frame rate measurement.

## What changed hands

The [input builder](../../tools/lib/crosshand-live.mjs) sets the flashlight side before starting. The other hand works throughout. The left stick still moves the guard and the right stick still turns the guard. The flashlight trigger, tablet button and working grip follow their jobs. The glove reaches the same PA door and plug, handset, case door and key. The push edges inside the van and locker, the locker arc and the final pull change sides. The builder accounts for each controller’s offset between its pointing ray and its grip. It calculates the stops from the planned stick movements, not a saved player position.

MEASURED: The [earlier test](lead-1195-stow.md#the-two-pulls) switched the working hand at step 38,403 to isolate the last reach. The new programs never do. From 38,404 to 38,461 inclusive, all 58 samples agreed on head and flashlight grip positions, squeeze state and the request to hide. The left working grip matched exactly. The right grip differed by at most 0.1564621925354004 micrometres, including the interval from release to contact. The right input logs are not byte-identical. The comparison limit is one micrometre.

| Sprint step | What happened with either grip |
| ---: | --- |
| 38,425 | First squeeze on the sarcophagus |
| 38,437 | 199 mm, still outside |
| 38,438 | 200 mm, one request to hide |
| 38,441 | Release |
| 38,446 | Entry starts with the view black |
| 38,461 | The Listener catches the guard during entry |

## Leaving VR

The [session test](../../tools/lib/crosshand-room.mjs) ran the installed XR loop and the [wider slide](lead-1195-stow.md#three-lid-paths) separately in Node. It used the game clock, the room mesh, both gloves and the actual hand controls. A simulated session supplied the two cameras, controller readings and exit event. No graphics context, headset or font rasterizer was used. The test checked the submitted grip text, not its legibility.

MEASURED: For each of the six programs, the installed and trial loops matched on the logged game, head, rig, controls, catch, light, fade, prompt, report and restart states. The test checked the lid separately by hashing its index and attribute buffers.

- Sprint: the installed lid stayed shut. The trial used the correct parked mesh for each hand on every sampled catch pose before black. The beam stayed on. At +19 steps (317 ms) the fade had cleared. At +84 the lid was still parked. At +85, the first black step, the game restored the original mesh and disposed of the copy once.
- Sneak: each hand kept its existing Statue opening and the same flicker. The lid returned at +85 in both versions.
- Flashlight escape: neither version replaced the lid.
- Two extra trial runs, one per hand: leave VR at +19, call leave again, then re-enter at the same instant. The copy was disposed of once on exit. The original mesh was still in place on return. The change of input source did not advance the night.

## Repeat the check

Use Node 20.20.2 from the project root with the game dependencies and prepared game data. Run one command at a time. The [game adapter](../../tools/lib/crosshand-game.mjs) feeds the serialized controller packets to the real game code and supplies local navigation and sight data. The session check additionally runs the XR entry point with a simulated device. The trial source is built in memory. Nothing is installed.

```sh
node tools/lib/crosshand-live.mjs
node tools/lib/crosshand-play.mjs
node tools/lib/crosshand-room.mjs
```

For the optional 58-step comparison, also keep the [saved controls](lead-1195-stow.md#repeat-the-check) and run this instead of the middle command:

```sh
export AMBER=out/work/amber561 CLASP=out/work/clasp569
export BRONZE=out/work/bronze571 TAPER=out/work/taper572 HEM=out/work/hem573
node tools/lib/crosshand-play.mjs --sweep
```

MEASURED SHA-256 checks. The input digest covers both programs for each route. Identical controller packets feed the installed and trial versions. The additional sprint sample at +19 splits a stationary hold without adding a step or changing a pose.

| Check | Digest |
| --- | --- |
| Six controller programs | 9386bac4f313be77379b5ce6ff98d37bb5b5875b6d09db3838ddd365ea17ae2b |
| Six game replays | ae5c60f4ceb511c7b861be93abb934eee5e854872b673410bf3cde8d50f04c30 |
| Compared with the earlier reach | 654df90beeadaa7568786eea55ab786c556a2b361429136f98ebd86f028e0749 |
| Twelve full sessions and two exits | 67954c8f7c859b66061455a3b7e07623f73465625e98ae901c6411238ca9e9a4 |
| Installed XR module | 47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569 |
| Trial XR module | 84cf8c5143c1a27779b5b24b43018c8f395d7e03edd4564b365e968c73670c8c |

## The next run

MEASURED: Free space at the start of the final comparison was 2,109,104 KiB, below the 2,125,824 KiB threshold for the browser XR recording. The [preparation fallback](lead-1195-stow.md#the-next-run) is complete. [Pictures 1567–1569](lead-1195-stow.md#pictures) are still the previous depth and recorded comparisons, not pictures of these tests.

R732: check free space before recording. If the XR threshold and output allowance are met, compare the installed lid and the separate wider slide with each fixed grip in the same browser. Check each eye with and without the Listener at the first ear, head, foreleg, last light and black. Keep the lower instruction, free view, three endings, VR exit and Night 2. Do not install from geometry alone or try another lid path. If space is still short, leave recording open and use the saved case repair to identify what hides the key in each eye at steps 37,965 and 37,966. Compare 37,921 and the open glove at 37,996. See [the case measurement](lead-1186-turnkey.md#the-case).
