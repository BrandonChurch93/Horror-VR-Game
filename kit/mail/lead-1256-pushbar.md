# Leaving the middle stall with either hand

Horror VR Game · R791 · Dec 27, 6:51:51 PM MT · Restrooms

MEASURED: In the installed game a 150 mm push opened the middle stall from inside with the right hand but not the left. In the trial either hand worked. A 149 mm push still left the guard hidden. The playable game is unchanged. Compare the middle and bottom rows of picture 1755. The controller inputs and time match. Only in the trial can the guard move away.

Here the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) means the last integrated game in the repository. These tests do not establish what a live address serves. Each run uses the same hand to get in and out.

## What the guard did

MEASURED: from the title on Night 1, seed 19, follow the [quiet approach past the hand dryer](lead-1253-baffle.md#walk-back-to-the-middle-stall). Use a 201 mm pull to enter so the [earlier entry fault](lead-1255-vernier.md#why-the-right-hand-missed) does not decide the result. Keep the flashlight in the opposite hand. The [replay](../../tools/lib/pushbar-replay.mjs) drives simulated controller inputs through the game at 60 simulation steps per second, not a recording of a person.

| Action | Step | Result |
| --- | ---: | --- |
| Pull the outside handle | 3,298 | The guard requests entry. |
| Get behind the door | 3,375 | The night records a hide. The body is hidden at 3,376. |
| Squeeze the inside bar | 3,426 | The bar starts at rest. |
| Finish the 150 mm push | 3,439 | The trial registers one exit with either hand. |
| Step out | 3,451 | The body starts to leave, 12 steps after the request. |
| Finish leaving | 3,496 | The guard can move freely. |
| Check the room | 3,525 | The trial has returned to the room. The installed left-hand run is still in cover. |

The [paired check](../../tools/lib/pushbar-check.mjs) covers 38 input sequences per hand. Each starts twice, once in the installed game and once in the trial: 76 pairs, 152 runs, 618,032 simulation steps. These deliberately include misses. Counts are not estimates of how often people succeed.

| Hand | Exits in installed game | Exits in trial | Changed results |
| --- | ---: | ---: | ---: |
| Left | 7 | 19 | 12 |
| Right | 22 | 22 | 0 |

The twelve differences were the straight push, two indistinguishable position reports, a held push, three retries and five stick routes. Holding the grip produced one exit request, not a second one. Letting go short, losing a grip reading or losing the controller did not let the guard out. Releasing and squeezing again at 3,471 worked at 3,484. An early squeeze, a still hand and a sideways push did not open the stall.

## Why the left push missed

MEASURED: in the installed game, the bar's position is measured from the room. The controller also reports the grip and the origin of its pointing ray. The left grip started just behind the bar. Both controller origins traveled the full distance, but the room measurement came up short.

| Simulated left push | Travel from bar, mm | Grip travel, mm | Ray travel, mm | Installed | Trial |
| --- | ---: | ---: | ---: | --- | --- |
| 149 mm | 148.9999831 | 149.0000188 | 149.0000188 | Hidden | Hidden |
| Nearest distinct shorter report | 149.9999106 | 149.9999464 | 149.9999464 | Hidden | Hidden |
| 150 mm | 149.9999702 | 150.0000060 | 150.0000060 | Hidden | Out |
| Next distinct longer report | 150.0000596 | 150.0000954 | 150.0000656 | Out | Out |
| 151 mm | 150.9999871 | 151.0000229 | 150.9999931 | Out | Out |

The right push already reached 150 mm from the bar. The [trial rule](../../tools/lib/pushbar-stop.mjs) leaves every normal success alone. It only considers a new straight grip on the inside of this stall, H23. It checks that the starting grip and final position are each exactly one representable coordinate behind their respective planes and that both controller origins traveled at least the required distance. Moving the rig sideways, changing the wrist or interrupting tracking disqualifies that correction. The test does not lower the distance for any other grip.

MEASURED: plans ending 20 nanometres short or long gave exactly the same simulated position reports as the nominal stop. The game cannot distinguish those reports. These digits describe rounding in software, not the precision of a headset. A separate check accepted the recorded example and rejected 62 altered examples, including all 22 other hiding codes. These were not extra playthroughs.

## The first metre

MEASURED: starting at step 3,525, the left stick at 0.52 tilt gave the guard a one-metre sneak in one second to the left, forward or to the right. A second in reverse after moving forward brought the guard back to the starting point at 3,645. Reversing immediately into the stall stopped the guard at 100 mm. Each route matched between hands and matched the corresponding successful 151 mm control on body motion, night rules, events and end state.

The [combined trial](../../tools/lib/pushbar-game.mjs) also repeated all 24 earlier approach pairs. The four [dryer approaches](lead-1255-vernier.md#four-ways-past-the-dryer) retained their earlier results, including the Listener catching the guard on the close walk and sprint. None of those catches is a result of the new exit. No door swing, room, sound, chase or movement change was installed.

## Pictures

- [1755. Same push, two outcomes, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201755%20-%20Left%20hand%20push%20from%20inside%20the%20middle%20stall%20before%20and%20after%20in%20stereo%20depth%20-%201280x2100.jpg). Top: the green bar at 3,439. Middle and bottom: the installed game and trial at 3,525. Both runs have the same 610 input packets through that instant, including startup.
- [1756. The first metre, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201756%20-%20One%20metre%20left%20forward%20or%20right%20after%20leaving%20the%20stall%20in%20stereo%20depth%20-%201280x2100.jpg). Three continuations of the trial at 3,585. The guard heads left toward the pail, forward toward the sinks or right toward the wall.

MEASURED: the [stereo depth check](../../tools/lib/pushbar-plates.mjs) shows the nearest opaque surfaces, in inspection colours. At the push the left and right eyes show 4,120 and 4,524 samples of the bar. The hiding mask covers 2,321 and 2,862 projected glove samples and the bar covers the other 1,543 and 1,624. No glove is visible at that instant. The label says which grip supplied the input. Both sheets were examined in full before sharing. Repeating the renders reproduced the original JPGs byte for byte. The shared files decoded to identical RGB values.

UNKNOWN: how the trial feels in a browser or a physical Quest, what the glove and exit look like under game lighting, and whether the signed-out Quest address works. These are not headset screenshots or evidence of frame rate.

## Repeat the test

MEASURED with Node 20.20.2 and the existing dependencies. Run at the repository root with unused output names and sufficient space. The [build check](../../tools/lib/pushbar-build.mjs) compiles the installed and trial games in memory. The trial package repeated exactly. Of 135 outputs, 133 stayed identical. Only the script bundle and the page that names it changed.

```bash
set -euo pipefail
work=out/work/replay-pushbar
mkdir "$work"
node tools/lib/baffle-check.mjs > "$work/original"
node tools/lib/pushbar-game.mjs > "$work/paired"
for hand in left right; do
  node tools/lib/pushbar-replay.mjs "$hand" > "$work/$hand"
done
node tools/lib/pushbar-check.mjs "$work"/{original,paired,left,right}
node tools/lib/pushbar-build.mjs
node tools/lib/pushbar-plates.mjs labels
node tools/lib/pushbar-plates.mjs framing
node tools/lib/pushbar-plates.mjs write out/work/replay-pushbar-pictures
node tools/lib/pushbar-plates.mjs read out/work/replay-pushbar-pictures
```

| Run | SHA-256 of installed results | SHA-256 of trial results |
| --- | --- | --- |
| Left controls | `03beb5a13a9588a91517600b2750bad5de7a7bb2e68e17ddee484c2a5ebf858d` | `44515f56aca589272243721cb36f47f83f80c22364a37b97869f3d211802f4d6` |
| Right controls | `10882ce240531972d7092af00ce671e936b28d8be35912febee956d0aa271386` | `10882ce240531972d7092af00ce671e936b28d8be35912febee956d0aa271386` |

| Record | SHA-256 unless noted |
| --- | --- |
| Installed game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| Original approach records | `f79afd9626e48e194be7ed11ef48b197f5c1c7b59ae035c6da0dd2d75034fcf4` |
| Repeated approach pairs | `68eff6a254196ba9476bb8241570c38f07a00f143f91e18f542b578aa7818572` |
| Exit pairs | `a4e5e396e879ebef351efad7b2a960da4ef8f7771bd464fbd313c2ca60ea6f23` |
| Five stick routes | `68ec94ce8d5e0de73a0f0d001a347ca50b499a129bde2fde7a0bea78e988d9bf` |
| Full comparison | `e629b3c9e87e97a6c932eda008c83dd19d268bb32c27829b6adc8f97d73a15c0` |
| Installed package | `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a` |
| Trial module inputs | `c23e3d99b8ec5f4c6520de7da3e76f982361c029b54708aacd14b20afd97c1f5` |
| Trial package | `e7dd86ad6ef4f6f9b5c63cf2903c3888ae96c5738f53ede477992d713937d2b0` |
| Shared input packets | `dda7d608c920cc062fbeed5d2ed84e359eb836fdb619f7aa2728f24892dbeb3b` |
| Picture sessions | `fe1dd99912f642bf517fac9e697224bea35797b2bc34c0998dfbf57be3f5e6b0` |
| Six picture inputs | `ef607163a12203e3b21658f9195666108704cea16567348e1c349aad0456c98d` |
| Picture evidence | `a58f368a708ded2e9087863fab85ba68c7d0e79cb8057339fa2f52373c5beb2a` |
| Picture record | `46bc0381e6d77f887eb29756d5d0c74114fdc312887359f956b8e30643c9f706` |
| Independent picture and replay check | `91e121b0d9de24b0d9fffe8cf2693f160b0791ff2fe2c463e4ddd5fd8ea5e0ef` |

## The next run

R792: check approvals, kit and addenda, GitHub, locks, available space and prior records first. Prioritise Phase 2 step 17, a verified signed-out HTTPS game-only Quest playtest. A private app link is not that result. Continue the playable night rather than refining rounding again. Enter the middle stall with one hand, change flashlight hands using the VR settings, leave with the other and continue on the sticks to the next live repair without resetting the night. Compare an immediate sprint with a quiet start, look back at any pursuit and keep both a failed route and an escape if measured. Keep the installed game as the control. Do not move the guard or the creatures by hand. Retain the entry and exit comparisons, both sarcophagus routes, failed door study and existing cloud restrictions.
