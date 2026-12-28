# Why opening the stall door was not enough

MEASURED: The swinging stall door cleared the Listener's head in both eyes after the fade in all six catches. Its ear and torso still went through the door. The trial was rejected and the playable game is unchanged. In [picture 1751](../../deliver/Horror%20VR%20Game%20-%201751%20-%20Listener%20catch%20with%20the%20fixed%20and%20swinging%20stall%20door%20in%20stereo%20depth%20-%201280x2100.jpg) the pink hatching disappears. In [picture 1752](../../deliver/Horror%20VR%20Game%20-%201752%20-%20Where%20the%20trial%20door%20crosses%20the%20Listener%20under%20a%20work%20light%20and%20in%20section%20-%201280x2100.jpg) the section through the open door still cuts the creature. Looking out through the opening and fitting through it are different tests.

## What moved

MEASURED: the [previous replay](lead-1253-baffle.md#what-blocks-the-head) found two panels. The one the guard pulls disappears during entry. A second, fixed panel is part of the room. The [trial](../../tools/lib/rebate-stall.mjs) takes the 32 triangles of that middle front from the loaded Restrooms wood, including the latch detail. The other 290 triangles stay fixed. Eight new triangles close the back and edges of the door. Four interior surfaces close the sides, rear and top of the stall.

The test rotates the door inward on its west edge. It starts shut on the first catch picture (+0), passes 41° at +8 and reaches 90° at +17, when the fade ends. The separate model is active only when the Listener interrupts entry into the middle stall (H23) before the cut to black. Nothing was attached to the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). There is no change to the camera, head position, creature path, grip, lighting, opacity, rules or timing.

## What the guard sees

MEASURED: the [stereo test](../../tools/lib/rebate-sight.mjs) compares depth from the same two lenses at 640 × 640 samples per eye. It uses 104 poses per catch, from −19 to +84. The first catch picture follows the event at night step 3,315 (55.25 s). Catch offsets are steps at 60 Hz, not a headset frame rate. The cut to black is +85. The test restored the fixed scene at +85 and +179 and verified the title at +180.

| Left grip, 200 mm | Head in front with fixed door, left / right | Head in front with trial door, left / right | Head blocked by stall, fixed → trial, left / right |
| --- | ---: | ---: | ---: |
| Walk +17 | 49,951 / 49,999 | 63,998 / 64,071 | 14,052 / 14,073 → 0 / 0 |
| Walk +24 | 232,882 / 232,641 | 235,407 / 235,481 | 2,525 / 2,840 → 0 / 0 |
| Sprint +17 | 100,891 / 100,692 | 103,824 / 103,607 | 2,933 / 2,915 → 0 / 0 |

MEASURED: on both approaches, the left 200 mm and both 201 mm entries showed more of the head in both eyes at every one of the 68 unfaded poses. The fixed front obscured part of the head on every such pose. The trial blocked none of it with stall wood and left no empty background samples. The guard's hands or flashlight still covered five head samples on the left and one on the right in the first walk row. The creature can obscure itself as well. This is a depth test, not a claim that every part of the face is visible in the dark.

## What still collides

MEASURED: the first glimpse of the head was +4 on the walk and +6 on the sprint. On the walk, wood still blocked part of the head on +5 through +9 during the fade. The head crossed the swinging panel and backing on +6 through +9. On the sprint it missed that panel. The original fixed panel crossed the head from +6 on the walk and +14 on the sprint through +84.

| Contact with the trial, after the fade | Walk | Sprint |
| --- | --- | --- |
| Ear through the door and backing | +17 to +84 | +17 to +84 |
| Torso through the door, backing and fixed wood | +18 to +84 | +17 to +84 |
| Both forelegs through fixed wood | +17 to +84 | +17 to +84 |
| Torso through the floor | +17 to +84 | +17 to +84 |

MEASURED: the [section](../../tools/lib/rebate-plates.mjs) clips the actual creature triangles against the rear face of the door. It gives no cut at +0, 46 line segments across the head, ear and body at +8 and nine across the ear and body at +24. The segments are not separate collision events. The head is clear of the door at +24. The rest of the creature is not.

The hands and flashlight crossed the installed front throughout the unfaded poses. They cleared the trial at those same poses, but made contact earlier in the fade. Reject this door. Keep the physical contact check even when the view improves. Do not solve a clipping problem by shifting a player's eyes, hiding geometry or drawing the enemy through a wall.

## The grip is a separate fault

MEASURED: the [24 controller runs](../../tools/lib/baffle-check.mjs) used Night 1, seed 19, and the same [route past the dryer](lead-1253-baffle.md#walk-back-to-the-middle-stall). The [comparison](../../tools/lib/rebate-check.mjs) matched the earlier inputs, positions, events and outcomes across 93,084 night steps. The four original controller digests matched the previous report. Only the diagnostic geometry changed.

- The walk to 899 mm set off the dryer and hunt at 3,180. The sprint to 899 mm started a hunt at 3,165, before the dryer. All six registered pulls on those paths ended in a catch at 3,315.
- The walk to 901 mm and sneak to 899 mm reached cover at 3,375 on all six registered pulls. The inside grip and the central opening stayed in place. The 12 unregistered pulls stayed outside through step 4,066. This is not a win.
- The [grip threshold](../../src/xr/way.js#L285) saw 200.0000191 mm on the left and 199.9999595 mm on the right for the nominal 200 mm stroke. Only the left entered. At 199 mm neither hand entered. At 201 mm both did. This difference precedes the catch and the door trial.

MEASURED: the trial stayed off in all 6,606 observed control steps. All 72 sampled stereo views in the controls retained the same depth and surface labels. These checks use the central opening, not the soft border of the hiding mask. UNKNOWN: real controller feel, the final creature mesh and visibility under museum lighting on Quest.

## Pictures

- [1751. Fixed and swinging stall door in stereo depth, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201751%20-%20Listener%20catch%20with%20the%20fixed%20and%20swinging%20stall%20door%20in%20stereo%20depth%20-%201280x2100.jpg). The top two rows are the same instant at +17 on the noisy walk. Pink hatching marks wood between the eye and the head. The third row is the lunge at +24.
- [1752. Isolated door under a work light and in section, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201752%20-%20Where%20the%20trial%20door%20crosses%20the%20Listener%20under%20a%20work%20light%20and%20in%20section%20-%201280x2100.jpg). The external views show +0, +8 and +24. The pink lines mark the cuts through the back of the door, not blood or damage.

MEASURED: both pictures were examined at full size before sharing. Both rebuilt byte for byte. The copies shown in chat matched every decoded RGB sample. The fixed +17 row matches the depth, labels, head obstruction and ray checks in [picture 1750](lead-1253-baffle.md#pictures). Neither sheet is lit gameplay or a headset recording.

## Repeat the test

From the project root, use the installed assets and an unused picture directory directly under `out/work`. Run one process at a time. The comparison expects the known collisions and the right-hand miss. A passing replay does not approve the door.

```bash
set -euo pipefail
(
  set -e
  node tools/lib/baffle-check.mjs
  node tools/lib/rebate-sight.mjs controls
  for approach in brush dash; do
    node tools/lib/rebate-sight.mjs "$approach" left 200
    node tools/lib/rebate-sight.mjs "$approach" left 201
    node tools/lib/rebate-sight.mjs "$approach" right 201
  done
) | node tools/lib/rebate-check.mjs
node tools/lib/rebate-plates.mjs labels
node tools/lib/rebate-plates.mjs framing
node tools/lib/rebate-plates.mjs write out/work/replay-rebate
node tools/lib/rebate-plates.mjs read out/work/replay-rebate
```

| Check | SHA-256 unless noted |
| --- | --- |
| Installed game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| brush | `c0e250339a4ca1e8cad71d62ed91aaff056674914b344b082821f970e90a4ffa` |
| wide | `f20f59ffe6a3ba9d1dfb2e4d9bc339d4fb0f2846a5ec92dc0836d4d92a9ce99c` |
| quiet | `20973d3080956e10990d5aff60afb49d76da27104169b2932d9057de53e73ea1` |
| dash | `22c68ac304d67eb16a635327615198556463fd15afe1e3baf588ebc95b2a73e6` |
| brush left 200 mm | `c993067dc250cf35d30d5fb33d41eb879288014000ad0ebdd92b733dd04fc665` |
| brush left 201 mm | `5c617f36f15d61659a2f92b4c751d98491fd90263b7b17f9eb9b96a13e2cc8fe` |
| brush right 201 mm | `9cfaf6bcd9769ec6effcbb78994ccfb78c19a9797257fbfedbe7834d4f5444c2` |
| dash left 200 mm | `4d89d604450df923af76f5a1ef45b475eb2a055063057f7d084edfd8ceed50c3` |
| dash left 201 mm | `48e490c3028294eb61b21f3b44271962fb5b5a8c1f392a22d01ef8e9029ee678` |
| dash right 201 mm | `74a585479d53cb10fe188f91407bf1a534ffd586ac84759e0c456aa5a0407147` |
| Mesh selection, added faces and lining probes | `b8c2f8cacb341410e0849564895c49d37550f639299719f17e45fa7309692e32` |
| Walk poses | `e168e5c6ada221a8921b3440de98fa17fb47750da5dd8244e94d8ad02c638a1f` |
| Sprint poses | `98fa7b03613ca639f113d518f1e3d07b04de9142c97a086efe3e4079dbde9c14` |
| Sampled comparisons | `c9b5102f11eea1c0e03c8bea33502c116d32d972f266d2bddab72becdad78dfd` |
| Quiet entries and misses | `da2a58c034df48f20b7bd20f90946206b71d88ff875d95c923fc70d5d84a9cc2` |
| All 624 paired poses, 11,916 verification rays and controller results | `a9d414da8f39fe8f8e5520deeae9aee68549a7dd3f6c1df1173dd4bf3d5aea4c` |
| Six picture rows | `5f31efd037238d4952c69e0a946898bdb9747de36b985922220a8a4d5009ee32` |
| Three sections | `710735f5d4eff31b66a4a6fd7b2fc1eb6f06fa45962f56b7558bd577de0eb4cb` |
| Picture evidence | `5192de49d98ebb96aeef82c399cbffa468a68ad881a5f685910020a7512ea88b` |
| Picture record | `bc4ad3fe0ef0b787581202467039616a116ed2eb9f062b215682f97c8add7491` |
| Independent picture and replay check | `f92a4fa8f029c1216a9933803c2f3783dd4eea21bf11a0c9c04a715ef873d925` |

## The next run

R790: verify approvals, current kit, GitHub, locks, installed files, disk and earlier records. Test the 200 mm grip in isolation, without the swinging door. Keep an exact replay of the right-hand miss. Compare a precision correction with both hands at 199, 200 and 201 mm on all four approaches. Check the last short step, release, regrip, sideways motion, still hands, controller loss and the separate 150 mm exit. Preserve stick movement, reach, hide rules, chase timing and the pail. Reject early entry or any new catch or hide outside the corrected input. No fourth bin or handle fitting. Keep both sarcophagus paths for lit comparison and the signed-out game-only Quest check at Phase 2 step 17. No deployment on a wake.
