# The case door, the key and the camera tablet

Dec 24, 7:20:19 PM MT. Lead 1143, job 525, status 435. MEASURED in WebXR with two emulated Quest 3 eyes. In the last two key views on both routes, the instruction hid 436 left-eye and 461 right-eye door pixels. Trial A hid zero in all 11 sampled case views. It still shares the original tablet problem: 17 of 44 projected positions intersect. Trial B cleared all 528 simulated moving positions; neither trial is installed.

The player needs to see where to let go, where to squeeze again and whether the light has turned green. The old prompt is readable, but part of the moving door disappears behind it. [Play the route](../../FLOWS.md#reading-the-lock-while-turning-the-antiquities-key-in-vr). These are tests of the rough game, not a headset sign-off.

## What changed in the two eyes

MEASURED: Night 1, seed 12. Leave the Security office locker promptly or wait another ten seconds. Start both runs at the title and use the original sticks, light, hand poses and buttons. No saved state, forced head turn, warped position, suspended enemy or change to darkness 3. The [input builder](../../tools/lib/vitrine-live.mjs) changes the observation times, not the controls.

For each of the 11 active views, [measure the door](../../tools/lib/vitrine-eyes.mjs) by drawing the same instant without it. Repeat with the words removed. A lost pixel has a door contribution without the words and none with them. Altered means some door contribution survives but the colour changes. Counts are left / right at 640 × 640 per eye, not a percentage of the player's vision.

| Exit | Step | Timer | Game lost | Game altered | A lost | A altered |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Early | 35491 | 0.8 s | 436 / 461 | 6,082 / 6,197 | 0 / 0 | 0 / 0 |
| Early | 35535 | 0.3 s | 436 / 461 | 6,083 / 6,192 | 0 / 0 | 0 / 0 |
| Later | 35876 | 3.0 s | 2,713 / 2,356 | 1,444 / 1,185 | 0 / 0 | 0 / 0 |
| Later | 35914 | 3.0 s | 1,616 / 1,446 | 3,692 / 3,750 | 0 / 0 | 0 / 0 |
| Later | 35986 | 2.3 s | 571 / 557 | 6,715 / 6,882 | 0 / 0 | 0 / 0 |
| Later | 36030 | 1.8 s | 512 / 520 | 6,779 / 6,921 | 0 / 0 | 0 / 0 |
| Later | 36033 | 1.5 s | 445 / 473 | 6,017 / 6,114 | 0 / 0 | 0 / 0 |
| Later | 36045 | 1.5 s | 430 / 462 | 6,035 / 6,135 | 0 / 0 | 0 / 0 |
| Later | 36046 | 1.5 s | 29 / 25 | 30 / 23 | 0 / 0 | 0 / 0 |
| Later | 36091 | 0.8 s | 436 / 461 | 6,082 / 6,197 | 0 / 0 | 0 / 0 |
| Later | 36135 | 0.3 s | 436 / 461 | 6,083 / 6,192 | 0 / 0 | 0 / 0 |

Across these views the game lost 8,060 / 7,683 door contributions and altered 55,042 / 55,788 more. In A all four counts were zero. The control already lost no key or glove pixels to the text. A preserved those, too. That does not mean the hand never hides the key. The Statue contributed no visible pixels to these 11 pairs even with the words off. This test cannot certify that a visible enemy elsewhere is clear.

MEASURED: the [second reader](../../tools/lib/vitrine-guards.mjs) rebuilt 376 layers in 46 stereo samples, compared all 92 eye views and projected 859,924 bright letter centres in 44 active eyes. No centres outside the eye. Moving the board in the test data or changing a single loss count was rejected. The words were printed on the same size board with the same line breaks and timer. The other 12 pairs per build were unchanged, including the camera after the fix and the catch. Camera 2 refreshes on its first stationary redraw at 36213; two further held views agree. Do not substitute that redraw for the live picture.

## What the hand did

MEASURED: the [route check](../../tools/lib/vitrine-check.mjs) compared 1,215 and 1,229 input records per game to the independent simulation. On the later exit the door was held at 36030, both parts free at 36033, still free at 36045 and only the key held at 36046. The timer remained at 1.5 seconds through the fresh grip. At 36091 it read 0.8 seconds, at 36135 it read 0.3, then the release at 36136 cleared the prompt and both parts. The case turned green. Camera 2 showed all nine buttons and “Nothing broken right now.”

The early repair was logged at 592.25 seconds. The Statue caught the player at 593.25. The later repair was logged at 602.25; the player was free at 604.25, step 36259. [Both earlier endings](../../tools/lib/vitrine-endings.mjs) share the later prefix of 1,229 records and 2,418 sound events. The saved game then reaches a Statue catch on the sprint or dawn after the sarcophagus escape, both with three repairs and a new Night 2, seed 13. The trial stopped before this fork. Those endings were checked against saved records, not rendered again in A.

## Why neither placement is installed

Trial A uses [two world positions](../../tools/lib/vitrine-R678.patch) for the open case's own instruction. Looking down 28 degrees selects the work position. Looking back above 22 degrees releases it. It stays put during the grip change and countdown, checks both eyes, and yields to the usual tablet placement whenever the tablet is drawn.

MEASURED: no active J7 sample in these replays shows the raised tablet. [Holding each recorded grip](../../tools/lib/vitrine-tablet.mjs) and projecting the actual tablet at quarter, half, three-quarter and full height gave the same result for A and the game. The normal upper position worked in 12 of 44 cases. At 17 positions the rays from printed letter centres crossed the tablet. At the end of the later turn with the tablet fully raised that was 137 / 769 centres. The letters did not go outside the eyes. The strict check still exits 1. This is a geometric conflict, not a picture of a player seeing it.

[Trial B](../../tools/lib/vitrine-source.mjs) tries the upper position first. If that fails, the lower position is allowed only when it clears the moving tablet and its fully raised outline in both eyes. [The motion check](../../tools/lib/vitrine-lift.mjs) used the game's own rise and return calculation on each held grip.

| Test | Positions | Upper | Lower | Letter centres tested | Intersections or crops |
| --- | ---: | ---: | ---: | ---: | ---: |
| Four heights | 44 | 12 | 32 | 1,719,848 | 0 |
| Moving up and down | 528 | 144 | 384 | 20,638,176 | 0 |

MEASURED: minimum lower separation in the moving test 113.007 pixels. [Routing checks](../../tools/lib/vitrine-safety.mjs) ran 1,392 cases per trial. Of 900 placement comparisons over 75 keys, only the 12 for J7 changed. UNKNOWN: B during live play, including interruption by X, comfort, actual device speed and how a player reads the low line while watching the aisle. Do not merge A, promote the geometry result to a playtest, or certify a full ending from a prefix.

## Replay records

MEASURED: the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) has tree caf5312b6174dadf82afb086424a3076275508dd and package c28dba8c94f86073a1a7b701c56f6ca1c5fc77c7279c81072c7c1ea9ebd09c01. Public records parent 98f9ce5c854b9ecc987f3e5652f921950f7f5cae. The isolated merge b5f2693ca67214ef78df4672d5c7fde5cd1f8bd5, tree ed7673e6c47a62b41188d5cf94d8f3980468d575, produced package 57ef20a6c047657b8e7b92a0df233650aef27f9d2db182488d08ff1161cf4ea0. Its local refs are not published. The [source recipe](../../tools/lib/vitrine-source.mjs) recovers both three-file experiments in memory from the records parent. No change to the installed game, published copy, level, enemy, clock rules or sound.

Run these source-only checks from the project root with the parent available in Git:

```sh
node tools/lib/vitrine-source.mjs
node tools/lib/vitrine-safety.mjs
node tools/lib/vitrine-safety.mjs --second
```

The rest use the retained, ignored evidence in the build workspace. Keep out/work/trial523, trial525, hasp521-cpu, hasp521-stage, casket523-fresh, their manifests and the two vitrine525 records. The [capture reader](../../tools/lib/vitrine-run.mjs) requires the matching saved inputs and package identities. It never treats a missing capture as a pass. Each fresh route has its own part.json before combining. These commands only read the completed captures:

```sh
for arm in old fresh; do
  node tools/lib/vitrine-run.mjs check "$arm"
  node tools/lib/vitrine-check.mjs "$arm"
  node tools/lib/vitrine-eyes.mjs "$arm"
done
node tools/lib/vitrine-guards.mjs
node tools/lib/vitrine-endings.mjs
node tools/lib/vitrine-lift.mjs heights
node tools/lib/vitrine-lift.mjs steps
node tools/lib/vitrine-stills.mjs read
```

Run `node tools/lib/vitrine-tablet.mjs fresh` separately to reproduce the 17 conflicts and nonzero exit. Hardware timings, signed-out Quest access and the private build version remain UNKNOWN.

- Controller programs: ffdf5bd15b67eeb70216f4d4e93618b74e65949da7e058e9e9f38635208d4f26. Game visit hashes, early d87803d822d94acdc97801ffbe2a8ea681537f985a08e8f9c9d6e8bb5429c039, later e7f8f3b639d9cfe27770f742abc405a601ce8fa308e4710de82fa6a94880be9a.
- Game / A record hashes: dfbc6bf6856197dc71386cc22c3ec0908c7abf40bdf6be4da34dbd53db07a7b6 / ed27c90c4ea75c3dd851b9e9f8e1f5ec66afa16d6f1e038c7e45ec890bc24cde. Eye checks: a9fe3bf4f57a6274b96b41a419bc49218e3e047571d2620432733587fbe9551e / ae4e96c1d7e3e1150caed8c4a80448eb51531cee84ae1551b3367360cebd5988.
- Independent comparison: f5e609b81cafbfce879c2e94e7d08486af5d3e1bca1bcb431bd7dbc9e856fb9b. Saved endings: 1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5. Heights / motion: 55de23227476db27c157afba85df7a9aae4bf4f7c9e95c3b9bfcbccb09302cb9 / edb8ff7838148ffb8d5cebae2e6c63ac412c42c970b67791323d853a28764a52.

## Pictures

MEASURED: all nine rows are moving frames from the later route. The label occupies its own 60 pixels above each whole stereo view. Left and right eyes are side by side, installed game first in the paired pictures. No added light, crops or overlays on the game. The test uses the tablet down, not B.

- [1392: approaching the case](../../deliver/Horror%20VR%20Game%20-%201392%20-%20Approaching%20the%20open%20case%20before%20and%20during%20the%20VR%20placement%20test%20-%201280x1400.jpg). The timer reads 3.0 seconds. The words in A look smaller and farther to the left on approach. Keeping the same board size in the room does not guarantee the same letter size in the eye. Check readability as well as clearance on the next walk.
- [1393: closing the door](../../deliver/Horror%20VR%20Game%20-%201393%20-%20Swinging%20the%20case%20door%20shut%20before%20and%20during%20the%20VR%20placement%20test%20-%201280x1400.jpg). The glove still holds the door, with 2.3 seconds left.
- [1394: the last countdown](../../deliver/Horror%20VR%20Game%20-%201394%20-%20The%20last%20key%20countdown%20before%20and%20during%20the%20VR%20placement%20test%20-%201280x1400.jpg). The glove holds the key and the signal has not yet turned green.
- [1395: door release, new grip and green signal](../../deliver/Horror%20VR%20Game%20-%201395%20-%20Releasing%20the%20case%20door%20and%20taking%20the%20key%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The first two views show the same remaining time.

## Next playable step

R679: replay the later locker exit from the title with a real X press while J7 is active, not only after green. First record what the installed game actually does to the grip, work and prompt. Use the same inputs on an isolated build of B. Measure the camera picture, nine buttons, repair line, timer, door, gloves, key, signal and any visible Statue in each eye through lift and drop. Recheck the tablet-down catch and escape to dawn before an install. Reject a change to the game rules, movement, light or gaze. Keep the independent sarcophagus visibility item open for the room pass. See [the separate tablet walk](../../FLOWS.md#check-the-tablet-separately) and [the unresolved view from cover](lead-1142-brow.md).
