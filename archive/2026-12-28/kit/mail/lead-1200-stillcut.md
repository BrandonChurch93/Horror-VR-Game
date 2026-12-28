# What hides the Lamplighter at the Staff locker

Dec 26, 10:17:07 AM MT. R735, job 582, lead 1200. Rough Phases 3–5. These are tests of a stand-in, not a finished creature or a quality round.

MEASURED: A shorter fade cleared the view earlier in the Staff locker test. In one catch the locker still hid the Lamplighter’s head from both eyes for five steps while its bulb stayed in view. The head came back before the lunge ended. The trial did not change the outcome, the guard’s movement or the direction either eye looked.

Keep the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) as it is. The next test needs a door that physically clears the opening, not a faster fade alone. UNKNOWN: how the trial reads in the game’s lighting or feels on a headset.

## Pictures

These are two different catches on the [second pull](lead-1199-regrip.md#the-second-pull). Step zero means contact. Each step is 1/60 s of the simulation, not a measured display interval. Each eye uses a 640 by 640 depth grid. A sample counts when that surface is nearest, regardless of brightness. The head excludes the jaw, mouth, stalk and bulb.

- [1579: the same instant with two fades](../../deliver/Horror%20VR%20Game%20-%201579%20-%20Lamplighter%20at%20the%20same%20instant%20with%20two%20fades%20in%20a%20stereo%20depth%20test%20-%201280x1400.jpg). The second pull ends at 24,075. At +8 the head occupies the same 24,145 left and 13,660 right samples in both rows. The installed overlay is 55.6% black. The trial overlay is clear. Nothing moved between rows.
- [1580: the head disappears and returns](../../deliver/Horror%20VR%20Game%20-%201580%20-%20Where%20the%20head%20disappears%20during%20the%20Staff%20locker%20catch%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The pull ends at 24,060. Blue marks the head and gold marks the bulb. Stripes locate parts of the head behind something closer. The three rows are +8, +12 and +14. The trial overlay is clear in all three.

MEASURED: Both JPGs were inspected at full size and rebuilt byte for byte. Their shared copies matched every decoded RGB channel. These are not WebGL screenshots. Colour, contrast, perception of the face and actual headset comfort remain UNKNOWN.

## Same night, different fade

The controller replay starts at the title on seed 7. The guard fixes the phone, runs to H6, misses at 199 mm and takes a fresh grip. The test changes the timing of that second pull, not the creature’s path. [The route](../../tools/lib/stillcut-route.mjs) keeps the original horizontal reach, buttons and viewing angles while shifting the headset and both controllers together.

MEASURED: Three standing inputs brought the eyes to 1.50, 1.62 and 1.74 m. Two seated inputs started at 1.20 and 1.35 m with the game’s seat adjustment. A third seated run started at 1.20 m and dipped 8 cm. These heights describe the test, not the player. The fixture checks the moved flashlight height separately, then compares the full inputs, including that height, between each pair.

The [trial](../../tools/lib/stillcut-source.mjs) runs in a separate module in memory. It acts only on a Lamplighter catch while the guard is still entering H6. It holds full black over the last 12.50857 mm of horizontal movement and one more stationary display, then fades over six simulation steps. A height adjustment resets the hold. A separate cut, a safety blackout or the final black can still override it.

MEASURED on the [paired visits](../../tools/lib/stillcut-play.mjs):

| Check | Result |
| --- | --- |
| Six groups | 32 pairs: 23 interrupted entries and 9 controls |
| State outside the fade | Matched across 29,182 pairs of submitted views. Only fade values changed on 373 pairs. |
| Normal timing, looking level | Full clearance at +8 in the trial versus +17 or +18 in the installed game |
| Four updates missed after contact | The last move appeared at +5, settled at +6, clear at +12 in the trial |
| Free look | Head turns to 24° either side and a 37.2° stick turn in the other test stayed identical |
| Separate 42 cm head rise | The safety blackout still covered +23 through +29, including the highest point at +26 |
| End of the catch | Final black began at +85 in both versions |

The installed fade had already started during the last movement in these interrupted entries. The trial keeps that movement under full black without steering the guard. This is not a recommendation to shorten normal entry or exit. On a successful entry the guard still turns around inside the locker.

MEASURED: All nine controls matched completely. Two catches inside the locker and three outside stayed unchanged. Four ordinary entries included the turn, exit and third repair. Two flashlight retreats reached dawn with three repairs at 719.75 s. The sprint ended with the Listener at 641 s and the sneak with the Statue at 650.75 s. The replay also checked the restart and leaving XR.

## What a sparse check missed

The [first depth pass](../../tools/lib/stillcut-depth.mjs) covered seven pull timings at +0 through +22, +82 and +84. It matched the earlier observations on 200 eye maps out of 350 total. It checked a representative ray for every kind of first surface over the projected head, 682 rays in all. The [continuous pass](../../tools/lib/stillcut-hold.mjs) then checked both eyes at every step from contact to +84 for two of those timings, twice.

| Pull ends | First head sample in both eyes | First head sample with no fade, installed / trial |
| --- | --- | --- |
| 23,986 | +19 | +19 / +19 |
| 24,015 | +17 | +17 / +17 |
| 24,030 | +24 | +24 / +24 |
| 24,045 | +19 | +19 / +19 |
| 24,060 | +8 | +18 / +8 |
| 24,061 | +8 | +18 / +8 |
| 24,075 | +7 | +18 / +8 |

MEASURED: For 24,030, the first pass found nothing through +22 and next sampled +82. That is not a first appearance at +82. The uninterrupted check put the first part of the creature in front at +23, the head at +24 and no bulb before black. The head remained in front through +84. At 24,060 the head reached both eyes at +8, disappeared at +9 through +13 and returned at +14 through +84. The bulb stayed in both eyes across that gap. Only +8 and +14 through +17 gained fully unfaded head samples on this run.

## Two layers of steel

The [exported room](../../tools/lib/filament-depth.mjs#L22) has a plate at z = 0.90 m over a cabinet face at 0.88 m. The [room recipe](../../pipeline/blender/rooms/staff.py#L127) builds the cabinet across the row, not just H6. The green frame is separate. At +9 the left post was the nearest surface over many projected head samples, but another surface lay behind it.

MEASURED: The table counts head samples, left / right, on the 24,060 tape. Each omission is a new depth calculation with the same two cameras, hands and actor. Nothing was removed from the scene or installed game.

| Catch step | All surfaces | Without green frame | Without plate | Without plate and cabinet front |
| --- | --- | --- | --- | --- |
| +8 | 1,367 / 403 | 1,367 / 403 | 1,367 / 403 | 1,367 / 403 |
| +9 | 0 / 0 | 0 / 0 | 0 / 0 | 521 / 1,056 |
| +10 | 0 / 0 | 0 / 0 | 0 / 0 | 5,307 / 5,373 |
| +11 | 0 / 0 | 0 / 0 | 0 / 0 | 5,672 / 5,684 |
| +12 | 0 / 0 | 0 / 0 | 0 / 0 | 7,207 / 7,129 |
| +13 | 0 / 0 | 0 / 0 | 1,046 / 1,011 | 9,622 / 9,554 |
| +14 | 4,267 / 4,171 | 4,267 / 4,171 | 5,500 / 5,403 | 12,985 / 12,893 |

At +12 the gold bulb still had 4,672 / 4,614 samples. With both steel faces excluded the head had 7,207 / 7,129. Excluding the green frame as well made no further difference on these seven steps. The omission locates the obstruction. It is not a door design and would leave an open row of lockers if used as a fix.

## Repeat the check

Use Node 20.20.2 and the dependencies for this revision. Run each command on its own, from the project root. The comparison uses simulated controller input and the real game modules without a browser. The [picture tool](../../tools/lib/stillcut-stills.mjs) needs a new directory directly inside `out/work` for `write`. Run `read` on that directory. On the original workspace, `delivered` uses the retained index and the two originals in `deliver`.

```sh
node tools/lib/stillcut-route.mjs
node tools/lib/stillcut-play.mjs heights
node tools/lib/stillcut-play.mjs inFlight
node tools/lib/stillcut-play.mjs timing
node tools/lib/stillcut-play.mjs motion gaps
node tools/lib/stillcut-play.mjs controls
node tools/lib/stillcut-depth.mjs
node tools/lib/stillcut-hold.mjs
node tools/lib/stillcut-stills.mjs write out/work/plates492-repeat
node tools/lib/stillcut-stills.mjs read out/work/plates492-repeat
node tools/lib/stillcut-stills.mjs delivered out/work/plates492
```

MEASURED: The first posture check incorrectly expected the flashlight height to be unchanged when the glove moved. The corrected check validates the height against the input offset. The first continuous pass tried to load the gloves a second time. The complete runs loaded them once and produced identical digests on both tapes.

| Record | SHA-256 |
| --- | --- |
| Installed XR source | `47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569` |
| Trial source in memory | `8ddc34f1a4d6a2419211628012350fc5f9cea2cc44026c6226cc154d569e97eb` |
| Staff room | `72d2998dbf39aefc31c3480fe9a4b9132ee47ff9989141ad8e0edb808cedfac2` |
| Paired controller sessions | `4ef09867d6ba49da0be9b35bf9a4942d9db933dce6aaf642e3972b2495bd1ba9` |
| Seven depth comparisons | `4568d63680001db90eaa84172eff88fd08071505040b5dc94475ff71d0d7ac1b` |
| Continuous check at 24,030 | `993ac2758fa35f01359392557a24c6ec6b86742a382816d4dacdb25c41258948` |
| Continuous check at 24,060 | `893bc3107c33f32098f713f38067179890c5319f6316f3a215cd8b8d02dc139b` |
| Picture index | `21e811207665e609d685f7e61f961dd7d10523b38950b93c6520b4ebdda5ce0f` |

## The next run

MEASURED: The final picture check started with 2,108,832 KiB free, below the browser XR threshold of 2,125,824 KiB before output. The [wider lid](lead-1195-stow.md#three-lid-paths) and [fixed grips](lead-1196-crosshand.md#what-changed-hands) still need a paired recording.

R736: check free space before recording. Above the XR threshold plus output space, record the installed and wider sarcophagus lids in the same browser on both fixed grips. Keep the lower words, free gaze, three endings, XR exit and Night 2. Check both eyes with and without the Listener at the first ear, head, foreleg, last light and black. If that still cannot fit, build an isolated physical Staff locker trial. Cut a real opening in the H6 bay only, with returns and a moving door in place of both fixed fronts. Keep the rest of the row solid. Test the ordinary pull, patrol, interrupted entries 24,030 and 24,060, and both exits. Check each eye continuously, the hand, bulb, body and head, and any intersections. No disappearing geometry, forced turn, actor drawn through steel or installation from depth alone.
