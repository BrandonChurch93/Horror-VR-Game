# The Listener at the middle stall

MEASURED: At a 200 mm pull the left glove started entry. The right glove fell just short after the controller coordinates were rounded. At 201 mm both worked. In the noisy walk the Listener caught the guard at 55.25 seconds. The moving door was gone, but the fixed stall front cut across the Listener's head in both eyes. Part of the head remained in view in each eye. The replay identifies the obstruction, not whether a player can see the Listener in the dark.

The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) is unchanged. This test runs its controls and night logic with simulated headset input. It measures the nearest opaque surface in the two eye views. The dryer picture is a separate test of the [moving shutters](../../tools/lib/draught-fan.mjs), not a new in-game asset.

## Walk back to the middle stall

MEASURED: Night 1, seed 19. Use the sticks on the [Restrooms route](../../FLOWS.md#the-bin-on-the-turn-and-the-dryer-on-the-way-back). Approach the dryer from the basins, look down and change speed for the last 40 cm. Stop on step 3,166. Turn back toward the middle stall at walking speed. Take the handle on step 3,285, pull to 199 mm, finish the stroke on 3,298 and let go one step later.

The [controller replay](../../tools/lib/baffle-room.mjs) runs all four approaches with each hand at 199, 200 and 201 mm. The flashlight changes hands with the grip. The distances here are scripted targets, not instructions to reproduce submillimetre differences by hand.

| Approach | What the Listener heard | Result if the grip registered |
| --- | --- | --- |
| Walk to 899 mm | Dryer on step 3,180, hunt on the same step | Caught during entry, step 3,315 |
| Walk to 901 mm | No dryer or hunt | Hidden, step 3,375 |
| Sneak to 899 mm | No dryer or hunt | Hidden, step 3,375 |
| Sprint to 899 mm | Hunt on step 3,165, redirected by the dryer on 3,180 | Caught during entry, step 3,315 |

MEASURED: six catches, six hides, twelve pulls with no entry request. The last group remained outside through step 4,066. That is the end of the test, not a win. Events use 60 steps per second. The rule check at 3,300 first appears in the moving body on 3,301. The hide event at 3,375 appears on 3,376. The catch at 3,315 starts its first picture on 3,316.

## Why the right glove missed

MEASURED: the [grip check](../../src/xr/way.js#L282) projects the hand onto the pull direction, caps the handle at 200 mm and allows a shortfall of 0.000001 mm. The two simulated controller transforms go through single-precision coordinates. They straddled that allowance on every approach.

| Requested stroke | Measured left hand, mm | Measured right hand, mm | Entry requested |
| --- | ---: | ---: | --- |
| 199 mm | 199.0000319 | 198.9999723 | Neither |
| 200 mm | 200.0000191 | 199.9999595 | Left only |
| 201 mm | 201.0000360 | 200.9999764 | Both |

MEASURED: the [earlier direct-input comparison](lead-1252-skirt.md#the-last-millimetre) expected both hands to work at 200 mm. The installed controller path agreed on 20 of 24 attempts. On the other four, the right glove at 200 mm gave the same night events and positions as a 199 mm pull. At 201 mm the hand travels past the handle stop. The [test](../../tools/lib/draught-check.mjs) now checks the two distances separately. No threshold was changed.

MEASURED: on the noisy walk, the rule used a 710 mm path to the stall during entry. The guard's moving body was still 1,563.068 mm from the Listener's interpolated position. The two numbers answer different questions. The visible position is not a second hit test.

| At step 3,315 on the noisy walk | Straight distance in the rules | Path in the rules | Moving body to Listener anchor |
| --- | ---: | ---: | ---: |
| Entry started | 707.107 mm | 710 mm | 1,563.068 mm |
| No entry | 860.947 mm | 903.589 mm | 1,402.005 mm |

## What blocks the head

MEASURED: the [stereo check](../../tools/lib/baffle-sight.mjs) follows 104 consecutive poses, from 19 steps before the first catch picture through 84 steps after it. The left 200 mm and both 201 mm wall-side walks gave the same eye positions, head projections and intersections. This is a check of the stand-in against the loaded room at 640 × 640 samples per eye, not a measure of brightness or headset frame rate.

The grip's moving panel is still in view at −16. It disappears at −15, as the view goes black for entry. At +4 the first part of the head reaches both eyes, with the dark fade still at 72.2%. At +5 other wood blocks a small part. At +6 the head first intersects the 32 triangles of the fixed middle front. The fade ends at +17.

| Steps from first catch picture | Head samples in front, left / right | Head samples blocked by fixed middle front, left / right |
| --- | ---: | ---: |
| +4 | 187 / 171 | 0 / 0 |
| +17 | 49,951 / 49,999 | 14,052 / 14,073 |
| +24 | 232,882 / 232,641 | 2,525 / 2,840 |
| +84 | 221,525 / 221,825 | 6,773 / 7,111 |

MEASURED: at +17 the isolated head covered 65,022 and 65,134 samples. The head can also be behind other parts of the creature, so the two table columns do not sum to those totals. The test checked the fixed wood separately against the isolated head and then against the nearest surface of the full scene. Naming the triangles changed no depth samples at +17.

MEASURED: across all 68 unfaded poses, some of the head was visible in both eyes and some of it was behind the fixed front in both. The head intersected the wood on every one of those poses. The cut to black was at +85. The title returned at +180. UNKNOWN: how well the face reads with museum lighting, motion and the final creature mesh.

## The dryer

MEASURED: the 899 mm walk with a short pull kept the night running long enough to follow one full dryer cycle. The event fired at 3,180. The first drawn state was at 3,181. The inspection camera, mounting and room metal stayed fixed. The exposed wheel area grew from 11,492 samples to 24,659 at 0.15 s and 52,717 at 0.30 s. At 3.40 s the entire view matched the first one pixel for pixel.

MEASURED: rerunning the [previous dryer checks](lead-1252-skirt.md#repeat-the-test) reproduced both saved digests for each of sneak, walk, sprint and short pull. Those 80 direct-input runs include 28 activations. They are separate from the 24 controller tests. No new sound or gameplay rule was added.

## Pictures

- [1749. The hand dryer under a work light, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201749%20-%20Hand%20dryer%20shutters%20opening%20and%20spinning%20up%20under%20a%20work%20light%20-%201280x2100.jpg). Top: the identical first and last views, shown once. Middle: the shutters opening. Bottom: the exposed wheel at speed.
- [1750. The middle stall in stereo depth, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201750%20-%20The%20stall%20door%20and%20the%20fixed%20wood%20across%20the%20Listener%20head%20in%20stereo%20depth%20-%201280x2100.jpg). Top: the moving panel at the left-hand pull. Middle: the first unfaded catch view. Bottom: the lunge seven steps later. Pink hatching marks only where the fixed wood is nearer than the head.

MEASURED: both pictures were examined at full size. Rebuilding matched the original files byte for byte. The copies shared in the chat matched the decoded RGB pixels. Neither picture is a live headset capture.

## Repeat the test

From the project root, use the installed assets and an unused directory directly under `out/work`. Run the commands in sequence. The controller checks expect the right-hand miss and the depth checks expect the intersection. Passing means the defect is reproducible, not repaired.

```sh
set -e
node tools/lib/baffle-check.mjs
node tools/lib/baffle-sight.mjs left 200
node tools/lib/baffle-sight.mjs right 201
node tools/lib/baffle-sight.mjs left 201
node tools/lib/baffle-plates.mjs labels
node tools/lib/baffle-plates.mjs framing
node tools/lib/baffle-plates.mjs write out/work/replay-baffle
node tools/lib/baffle-plates.mjs read out/work/replay-baffle
for group in sneak walk run short; do
  node tools/lib/draught-fit.mjs "$group"
done
```

| Check | SHA-256 unless noted |
| --- | --- |
| Installed game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| brush | `c0e250339a4ca1e8cad71d62ed91aaff056674914b344b082821f970e90a4ffa` |
| wide | `f20f59ffe6a3ba9d1dfb2e4d9bc339d4fb0f2846a5ec92dc0836d4d92a9ce99c` |
| quiet | `20973d3080956e10990d5aff60afb49d76da27104169b2932d9057de53e73ea1` |
| dash | `22c68ac304d67eb16a635327615198556463fd15afe1e3baf588ebc95b2a73e6` |
| left 200 mm | `6efc50c9f213c181c9bca2f8d5948ace34d04dc9d37e55f7f23ddd39469bb82e` |
| right 201 mm | `e9cd0b293c38126164809918ba6db622df693eba0d17f89358188c46762096fc` |
| left 201 mm | `8bc754f08669faebfdf00c16a06a6fc2c26da19a9d7505468d2455f522f0e25a` |
| Shared eye and creature poses | `e168e5c6ada221a8921b3440de98fa17fb47750da5dd8244e94d8ad02c638a1f` |
| Shared geometry and fade | `63f1152be745549b0c2410b7117def2098c5f0793c9009f54aaafc8db773dac7` |
| Dryer cycle | `4d30b711dfdc21957eb6510631024449fadf1958f5bd46e935119cc689ed0e26` |
| Six picture rows | `a0634e68d0bda5fe4039620a5838684e94cf5eb80f132f2760fbd42eeee0370f` |
| Picture evidence | `688d030afac441c4afe2fbab6be09a7a675901eca4a90163bb46df635e317fd1` |
| Picture record | `e9150050835f1ac730193e5cdb5e263cd5775d176cec1a79c69cd2f42d35f3c3` |
| Picture and route cross-check | `82bd44b934fea0c1cecff2e2d1ebe3aac0d6bedfc73ceef5f87572a87173adf2` |

## The next run

R789: check approvals, kit, GitHub, installed assets, locks, archives and disk first. Compare the installed stall with an isolated change to the fixed middle front during the catch. Start with the same left 200 and both 201 mm entries. Keep the eye and Listener paths, sticks, rules, fades and timing fixed. Measure the obstruction in each eye through the lunge, side and rear surfaces, both quiet hides, and the return to title. Check the sprint separately. Do not move the camera or make the Listener show through walls. Keep the right 200 mm miss and the 199 mm controls. No fourth bin or handle fitting. Preserve the installed pail, both sarcophagus paths for lit comparison and the signed-out Quest test at Phase 2 step 17. No deployment on a wake.
