# One office locker front for getting in and out

Horror VR Game · R800 · Dec 28, 2026 MT · Security office, H22

MEASURED: Both hands could pull the locker open, hide and push back out in the controller replays. Cutting the recess through to the seam removed a collision with the folding door on the last step before black. The hands still sink into the grips. The [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) has not changed.

## Pictures

- [1785 · Outside, right glove](../../deliver/Horror%20VR%20Game%20-%201785%20-%20Right%20glove%20pulling%20the%20office%20locker%20crank%20under%20a%20work%20light%20-%201280x2100.jpg). The crank at rest and at the full 200 mm pull, then the last view before black. The first two views use the same camera. The wide view shows the released glove and the two bends in the door.
- [1786 · Inside, left glove](../../deliver/Horror%20VR%20Game%20-%201786%20-%20Left%20glove%20pushing%20out%20of%20the%20office%20locker%20under%20a%20work%20light%20-%201280x2100.jpg). The plunger at rest and 150 mm, then the open edge as the hand withdraws. The plunger shaft extends from the upper mount. The glove passes clear of the steel, but not the grip.
- [1787 · The Listener at the opening](../../deliver/Horror%20VR%20Game%20-%201787%20-%20The%20Listener%20lunging%20at%20the%20flashlight%20in%20stereo%20depth%20-%201280x1400.jpg). The actual left and right replay lenses at 0.15 seconds and step 20 after contact. On the lower row the red jaw crosses the purple flashlight. The doors are not the cause of that collision.

STATED: The first two pictures isolate the moving front under a work light without the wall behind it. The third uses depth colours and a stand-in. These are not museum lighting, an installed change or a headset capture. UNKNOWN: how well the handles, warning and creature read in the dark, comfort in a headset and signed-out Quest play.

## One moving front

MEASURED: The [removable assembly](../../tools/lib/knuckle-front.mjs) splits the [older long door](lead-1264-burst.md) at its second hinge. It leaves three opaque steel leaves, with 416, 417 and 406 triangles from west to east. The centre carries a lower crank and two upper plungers. Normal entry and exit fold in opposite directions to 72°. The Listener catch locks the centre joint and keeps the earlier 90° opening at +12. The old front comes back at the end of the run.

MEASURED: The [draw check](../../tools/lib/knuckle-check.mjs) identifies the temporary panel and grips before removing them from the derived view only. It moves the three green marker pieces to the jambs and lintel rather than deleting them. The motion uses the actual grip travel, accepted action and release, not absolute replay times. The game clears its spent flag on release, so the test remembers the last accepted grip. Twenty-four combinations of direction, availability, accepted stroke and focus or restart check that a refused use cannot open the front.

MEASURED: With a 41 mm rim, the left glove crossed the middle leaf at 42975, one step before black. Opening the recess to the meeting edge removed this contact. Neither hand nor the flashlight hit a leaf, socket, arm or shaft in the nine revised traces. No sampled frame interference or night eye-path crossing was found. This is a sample and chord test, not a proof of continuous clearance. The three grips and the fixed rear wall have their own failures.

## Where the gloves meet the metal

MEASURED: At 60 steps per second, the main left and right entries held the crank at 34110–34161. The glove touched or crossed the grip at 34098–34166 on the left and 34105–34165 on the right. Both folds began at 34163, reached full travel at 34177 and returned flat before hiding at 34246. Both working gloves still crossed the back wall at 34236–34245 during black. The late entries also crossed the back wall during black.

MEASURED: Both exits held a plunger at 42940–42966 and overlapped it at 42925–42971. At 42963 the 149 mm push had not fired. At 42964 the 150 mm push fired once. Control returned at 43021, the fade cleared at 43038 and dawn arrived at 43186. The anchor followed the target to within 0.00000001 m during every sampled hold. That does not mean the fingers fit.

MEASURED: The [close-up check](../../tools/lib/knuckle-plates.mjs) clips the posed glove triangles against the planes of the 12-sided metal barrel. It verifies a point on the glove inside all the inset faces. The decorative rings do not count. The right glove reached at least **11.59 mm** into the crank at 35715 and 35764 on the late sprint. The left glove reached at least **10.62 mm** into the plunger at 42940 and 42964. These are lower bounds, not amounts to move either controller. The draw name `hand: left` means the working glove even when the right controller operates it.

## Escape and catch checks

MEASURED: The two ordinary grips, the earlier sprint and the quiet approach still reached dawn. The sprint after 26.50 seconds worked. Waiting 26.75 seconds before sprinting gave a Listener catch at 35896 looking straight ahead or turning. Sneaking after the same wait worked. The recorded paths, outcomes and next-night checks matched their respective controls. The long mug diversion kept body samples in both eyes from 42481 through 42526. At 42496 the stand-in covered 2,965 and 3,006 samples but neither eye saw the head. No shot was steered.

MEASURED: On the last clear approach the straight view had a head sightline in both eyes from 35889 to 35895, the turned view from 35883 to 35895. Both kept a sightline from +0 through +84, then black at +85. Neither catch touched the moving front on the recorded steps or on 84 intermediate opening checks per view. These checks do not clear the creature against the guard.

- Straight: the jaw crossed the flashlight and its glove at +20–21, the body crossed the working glove at +23–84 and the head crossed the flashlight at +62.
- Turned: the jaw crossed the working glove at +18–20, the head at +20–84 and the body at +22–84. A foreleg crossed the rear wall at +21–84. Body and leg intersections with the floor remain in both views.

## Repeat the test

Use the pinned game data and a fresh output folder. Run one replay at a time. The [test](../../tools/lib/knuckle-test.mjs) checks the earlier failure as well as the revised front. The picture pass starts the two fixtures separately with cold glove caches, then transfers their pixels in memory. It does not clear the game's cache.

```sh
set -e
for take in exitL left exitR right; do
  node --max-old-space-size=3900 tools/lib/knuckle-test.mjs "$take" rim
done
for take in exitL exitR left right clear hush heard turn search; do
  node --max-old-space-size=3900 tools/lib/knuckle-test.mjs "$take"
done
node tools/lib/knuckle-plates.mjs labels
for mode in write read; do
  node --max-old-space-size=3900 tools/lib/knuckle-plates.mjs "$mode" out/work/knuckle-repeat
done
```

MEASURED: Nine revised traces, 1,483 night samples, eight matching picture poses. SHA-256 for the JSON object of records in the second loop's key order: `a7d162bf99b5247dc80cee0ac8e3691d082a72c7c537f81dd3692a68d0b7426c`. Rim model `2c66bdbccf54bbdef0da2b19334ff244578265022c4f2ec7bbeb2c7cbaae97a0`, open recess `986d467e436bea58369af3b6ee540244ec89547d428ecf1b62e970a5fa7e5a13`. Straight catch series `cf272293d55fb1f0b298d61d8646de60b0d38788a223cadbb8cec447e2dc09d9`, turned `49d724cd441895a671f02e9bb455ab93b85df43ef323be77f19fcdadf3d26650`. Picture evidence `5ac281de4a409968d3469c101fe86ab5d743c84631a29a4ccafcbe4fb87a9d91`.

## The next run

R801: check approvals, active kit, addenda, GitHub, locks, disk and prior receipts. Prioritise Phase 2 step 17, the signed-out HTTPS game-only Quest test. Keep private access separate. At H22, fit the crank and plungers to the glove without moving tracked controls, changing reach or altering timing. Compare both hands at rest, through the stroke and after release. Check for gaps as well as penetration. Keep the rim failure, both catches, earlier sprint, quiet escape, mug diversion, reset and rear, floor, jaw and flashlight faults open. Retain the unlit route, stall controls, hand switch, both sarcophagus paths and lock landing. No forced gaze, hidden enemies, steering, teleporting, storage maintenance, deployment on a wake or refused GPU retry. Do not install without lit checks.
