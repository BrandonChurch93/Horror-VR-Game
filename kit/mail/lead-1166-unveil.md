# R701 · The Statue in the first flash outside the curtain

Dec 25, 12:00:39 PM MT · Lead 1166 · Rough game · [How to try it](../../FLOWS.md#seeing-the-statue-at-the-gallery-exit)

MEASURED in software Quest 3 emulation on the [tested game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). The Statue is visible in both eyes the instant it catches the guard outside the Paintings curtain. The catch still happens at 632.25 seconds. The move out of cover stays black, and images from both later departures are unchanged.

## The first flash

At step 37,935 the guard was still moving out of the alcove. Both eyes were black. At 37,936 the guard was outside and the Statue caught up. The old exit fade still covered 17 of its 18 steps. It darkened a creature that was in front of both eyes, even though the first flash had already fired. [Picture 1464](../../deliver/Horror%20VR%20Game%20-%201464%20-%20First%20step%20out%20of%20the%20gallery%20curtain%20before%20and%20after%20the%20Statue%20catch%20fix%20in%20emulated%20VR%20-%201280x1400.jpg) compares those two versions at the same instant.

MEASURED: the new live view at each of these four samples matches the [earlier diagnostic without the fade](lead-1165-parting.md#the-first-catch-under-the-exit-fade) byte for byte in both eyes. The same holds when comparing the gallery without the Statue. These are the only changed live pairs among the 84 sampled. A step is 1/60 s of game time, not a headset refresh measurement.

| Steps since contact | Catch light | Old fade | Mean RGB before, L / R | Mean RGB now, L / R | Statue pixels before, L / R | Statue pixels now, L / R |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 0 | On | 94.44% | 2.27 / 2.23 | 40.12 / 39.47 | 14,364 / 12,846 | 78,293 / 74,278 |
| 1 | On | 88.89% | 4.50 / 4.43 | 40.17 / 39.57 | 26,213 / 24,907 | 75,728 / 72,380 |
| 6 | On | 61.11% | 15.88 / 15.75 | 40.85 / 40.52 | 53,708 / 51,042 | 68,486 / 65,895 |
| 12 | Off | 27.78% | 22.55 / 22.09 | 31.23 / 30.60 | 67,961 / 68,234 | 70,815 / 70,971 |

Mean RGB covers each entire 640 by 640 eye on a 0–255 scale. The last two columns count pixels whose mean changes by more than three levels when only the Statue is omitted. They are not a human visibility threshold. The [catch light](../../src/xr/index.js#L423) is separate from the player's flashlight, which was off. The beam still goes out during the lunge. On both catches, the view is not black at age 84 and is fully black at 85.

## What changed

Only [the headset loop](../../src/xr/index.js#L290) changed in play. It checks the transition on each simulation step, even when the display combines several steps. It must go from leaving H19 to free on the same step as a Statue catch. If there is even one free step before the catch, the exception does not apply.

The [separate fade](../../src/xr/index.js#L342) keeps every cut except the gallery exit. It limits the original fade only for that one contact. The move itself stays black. The view can still go dark for a change of height, a seat adjustment, a lean too far, another cut or the end of the lunge. No change to darkness level 3, lighting, sight, distance, hands, sticks, timing or the night rules. No grace period.

MEASURED: the [cut test](../../tools/lib/unveil-cuts.mjs) ran the two revisions' actual fade code on 603 sequences across 23 hides. It compared 8,926 display updates, including 6,276 masked updates, 212 height changes and six seat changes. The differences were confined to 215 permitted updates. These are scripted checks, not additional played nights. Trace 3ca54cceca2db2d6869008dc1d289bc07ae858992b8cafa39816513dfdff5db0.

## The three exits

MEASURED: three runs from the title on Night 1, seed 9. The same three repairs finished at 111.75, 296.75 and 528 s. Each run used [the original controls](../../tools/lib/parting-route.mjs) for the approach, tablet check, left-hand slide and sprint. No one placed a hunter or moved the guard for the camera.

| Start reaching | Control packets | Rule updates | First free step | Last night step | Stereo samples | Identical to R700 | Layers, including tests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 631 s | 1,127 | 2,530 | 37,936 | 37,936 | 19 | 15 | 118 |
| 635 s | 1,148 | 2,556 | 38,176 | 38,326 | 36 | 36 | 208 |
| 640 s | 1,146 | 2,576 | 38,476 | 38,626 | 29 | 29 | 180 |

- 631 s: caught as the slide ended. The guard did not take a running step. The result still records the interrupted hiding action. The body had just become free.
- 635 s: sprinted six metres to the right in 90 steps. The Statue caught the guard from behind at 638.75 s after 60 steps standing still. At contact its head was behind both lenses and removing the Statue made no difference to either view. On the turn it appeared in both eyes. This is not a fade problem.
- 640 s: the same six metres and one-second stop ended with the night still running at 643.75 s. That is the last observation, not a win. [Waiting inside until dawn](lead-1164-aperture.md#the-two-endings) is a different route.

MEASURED: across the three runs, all 3,421 input packets and 7,662 rule updates matched the control. Every sampled move out of cover was black in both eyes (9 stereo samples). Both later exits still started with 17/18 of the fade. The engine-only checks at 635 s kept the guard hidden on a 149 mm slide and on a 151 mm reach with an open glove. A gripped 151 mm reach at 645 s left the guard free at 648.75 s.

## Pictures

MEASURED: eight player views from the live eye buffers, left eye on the left. The captions sit in separate bands. The views have no brightness adjustment, diagnostic layer or crop. The [sheet maker](../../tools/lib/unveil-stills.mjs) reproduced all three JPGs, and each was inspected at full size.

- [1464](../../deliver/Horror%20VR%20Game%20-%201464%20-%20First%20step%20out%20of%20the%20gallery%20curtain%20before%20and%20after%20the%20Statue%20catch%20fix%20in%20emulated%20VR%20-%201280x1400.jpg): before and after, at first contact on step 37,936.
- [1465](../../deliver/Horror%20VR%20Game%20-%201465%20-%20Statue%20stand-in%20lunging%20through%20the%20flicker%20outside%20the%20curtain%20in%20emulated%20VR%20-%201280x2100.jpg): the flash, the light going out and the Statue at close range, 0.10, 0.20 and 0.70 s into the same catch.
- [1466](../../deliver/Horror%20VR%20Game%20-%201466%20-%20Catch%20from%20behind%20after%20the%20sprint%20and%20the%20later%20escape%20in%20emulated%20VR%20-%201280x2100.jpg): the turn and lunge after the sprint, then the same stop after five extra seconds in cover.

MEASURED by inspecting the full pictures: in 1464 the body and both arms are visible on the first step, but the top of the head is beyond the upper edge of both eyes. In 1465 the face fills the view at close range and still has no features. The fade fix does not solve the framing or replace the stand-in.

The attached [Preview 06](lead-991-night.md#preview-06) is a separate, earlier desktop night. It is silent, runs 26 seconds and flashes at 13–14.5 seconds. No new film cut or final render.

## Repeat the check

Keep the [R700 recordings](lead-1165-parting.md#repeat-the-check) available. Run the new checks from the repository with those inputs and the R701 tools. For the compiled build, use the game tree named here, not a later game with a different entry script. A clean game checkout can be supplied in GAME_ROOT. Only make replacement recordings when their destination folders do not exist. Use one renderer at a time.

```sh
export DIORAMA=out/work/diorama532
export GAME_ROOT=out/work/trial548
node tools/lib/unveil-build.mjs "$GAME_ROOT"
node tools/lib/unveil-cuts.mjs
# Only to make replacement recordings: node tools/lib/unveil-run.mjs run
node tools/lib/unveil-run.mjs read
node tools/lib/unveil-check.mjs "$GAME_ROOT"
node tools/lib/unveil-eyes.mjs
node tools/lib/unveil-guard.mjs
# Use write instead of read only in an unused picture folder.
node tools/lib/unveil-stills.mjs read out/work/proof458
```

The [recorder](../../tools/lib/unveil-run.mjs) compared a fresh readback with the previous recording's image dictionary before reusing any bytes. The new live views were already present in that dictionary as R700 diagnostic images. The new eyes.bin files therefore hold zero extra bytes. The visit records, frame keys and old dictionary together are required to read the images. The table counts unique stereo keys, not new renders.

| Reach | First title hands, old / new | Unique keys | New archive bytes | Archive SHA-256 |
| --- | --- | ---: | ---: | --- |
| 631 s | blocks / blocks | 68 | 521,813 | 3ac458fb4f07bffa7423729ad194b174de936c81ad3bf450b3d8bbd709ae091d |
| 635 s | blocks / blocks | 65 | 532,834 | e782d4e8313d14d51ae0b05e53e044424f1ef845cf08e814af6e9e6844c6c1f9 |
| 640 s | blocks / blocks | 57 | 518,757 | aaef39dcb1e1587084a5c728e99eb2817d2a51198dc3b217c22ff3815130e233 |

MEASURED: the [game check](../../tools/lib/unveil-check.mjs) compared input, camera, pose, rules, hands, display and controlled redraws. The [eye check](../../tools/lib/unveil-eyes.mjs) matched 80 of 84 live pairs to the unaltered R700 views and the other 4 to the saved test redraws. It read 506 layers instead of 514 because the four newly clear pairs each need two fewer diagnostic draws. Across waits it also retained the 39 matching-pose checks, including 9 requiring the same live pixels. The [independent count](../../tools/lib/unveil-guard.mjs) rechecked 168 live eyes and 34 additional no-fade eyes, and rejected 51 altered copies. The original R700 acceptance conditions remain the defaults.

MEASURED: the 135-file production build matched before and after installation. The 133 non-entry files and the emulation driver are unchanged. The game gate, desktop smoke run, five repeat/reverse/fresh-page film checks and loopback client passed. The client used the production script with observation callbacks in the page and entered the Security office. This was not a signed-out hosting check.

- Game ccc461ec6de4e2e139d459430f9be4c31c96f35f, tree ad676184b2c68a189df6c0883b61b73453771082, owner 0d9d697492a302291fc0e83f6ee3a9a931c2d355, parent a880ed3b4ae9ab702f2577c352b79fc3e1501605.
- Package manifest c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa. Package record 1c592a808da9200feb4d0941aef6096f3cbb022a3e9325838bc9bac898c8ddc1.
- Replay 6cf0aa91d68f657ef4e85e7b2c03a13783859cc261ab41523efaf7496c9ebb63. Previous eyes c476337a6e6b5e2741fa1c6ba379cb708e4cb75a81227b47c9257daafbcebc20. Current eyes d30448f6b16af71fe86bf12ba62b77770112a9ab73b070e1f704c65ebb21a8c7.
- Independent check daa0c0baf2a26d8666ef37611a68ce994105cee625805e70b3e278b0a076df56. Combined evidence ada2994ee2ee3bbdb58511bcc7a8b6beee1357ad0a742b5cd012a58cc013a1ad. Picture record 1befdab05c2d02910eed5febe84751ad34906f1037a451fe431a2a9bdf873f16.
- Film control fe9a364a7a7e3d342cb80269d9ac61831f2f7030d66ce2c6d2456a2f61c23cdd. Client still 0cbff0dfe93b3a725f14356b4a2c36ec555b91100f7bb945530dd0570b192da8.

UNKNOWN: actual Quest performance and comfort, what a player can distinguish during a moving catch and the hosted revision. The software comparison does not replace headset testing. The Statue is still a stand-in. The earlier sentry prompt warning at step 7,281 remains.

## The next run

R702: Continue the longer wait from the title on Night 1, seed 9, through the six-metre sprint and stop at 38,626. Try to reach the Lobby doors before dawn using the sticks. Compare running on with slipping into cover when the next hunter approaches. Check what the guard can actually see when looking back, and follow each outcome to the night report. No teleport, staged hunter or rule change.

Use the [640-second recording](../../tools/lib/parting-route.mjs#L64) as a prefix. The no-turn stop remains the control. Keep the light off for a matched first run, then compare one deliberate flashlight choice at the same turn. Keep an unsuccessful attempt, not just a route that reaches the doors.

MEASURED in the saved night: the confessional and the cloakroom rail are shut. The middle stall and the office locker are available, but the Statue is patrolling the Restrooms at the stop. The gallery arch leads to the Lobby without passing through the Restrooms. The other route passes the middle stall on the way to the Lobby. The [front door chain](../../src/game/things.js#L514) is at x 30, z 39.79. Reaching it is not a win. The [dawn view](../../src/game/game.js#L223) is a separate camera, not evidence the guard ran there.

MEASURED on the walking grid only: five candidate stick paths clear the static obstacles. From x 53.6, z 38.3, face west and return along the bench to x 44.6. For the arch, head north to z 32.5, west to x 32 and south to z 37.5. For the shorter route, head north to z 37.5 and go west through the Restrooms. Try the doors at x 30, z 38.5 or continue to the office locker. On the shorter route also test the stall. UNKNOWN until played: which path survives, whether the guard can reach a grip in time and what the light changes.

MEASURED on the input streams only: the saved wrist points 46 degrees up and 24 degrees left. On each route the two proposed controls lower that wrist to 6 degrees up and 3 degrees left during the first 60 steps of the turn. The only difference in each pair is a single right trigger press on step 38,686, just before the first westbound stride. Leave the head and sticks independent of the light. The recorded night ends before this turn.
