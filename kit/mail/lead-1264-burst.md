# The Listener breaks into the office locker

Horror VR Game · R799 · Dec 28, 2026 MT · Security office, H22

MEASURED: In a replay of the late sprint, the Listener came through the opening instead of through the steel. The player could still turn and look straight at it. The moving doors cleared both gloves in the catch, but the creature itself did not. This is a test, not an update to the [playable version](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96).

## Pictures

- [1782 · The two hinges](../../deliver/Horror%20VR%20Game%20-%201782%20-%20Office%20locker%20swinging%20open%20from%20the%20front%20and%20above%20under%20a%20work%20light%20-%201280x2100.jpg). Front on the left, looking down with the roof removed on the right. Shut at contact, halfway at 0.10 seconds, open at 0.20. The blue and brown finishes distinguish the moving pieces under a work light.
- [1783 · The same lunge at 0.15 seconds](../../deliver/Horror%20VR%20Game%20-%201783%20-%20The%20Listener%20behind%20the%20fixed%20and%20swinging%20locker%20doors%20in%20stereo%20depth%20at%204x%20-%201280x1400.jpg). Left and right eye crops at four times size. Fixed vents above, swinging doors below. Same camera, actor, instant and crop.
- [1784 · Where the glove goes through the jaw](../../deliver/Horror%20VR%20Game%20-%201784%20-%20The%20Listener%20lunging%20through%20the%20open%20locker%20in%20stereo%20depth%20-%201280x2100.jpg). Full stereo at 0.20, 0.30 and 0.35 seconds. Watch the left glove against the red jaw in the middle pair.

STATED: These colours distinguish surfaces at different depths. They do not show the museum lighting or a finished creature. UNKNOWN: recognition at speed in the dark, comfort, real headset performance and signed-out Quest access.

## Moving the steel

MEASURED: The [removable model](../../tools/lib/burst-front.mjs) starts with the [vented locker](lead-1263-grille.md), not the solid front in the game. It takes 819 front triangles out of the fixed mesh. The west and middle doors swing out as one. The east door swings in. The opening above the pull measures 240 × 140 mm. The grab point stays on the metal at its old position. A lining closes the sides, roof and back. The shell, long leaf and short leaf have 481, 700 and 406 triangles. The rig checks 102 rays from both sides, removes itself after each run and restores the previous mesh.

MEASURED: Only a Listener catch with the guard already hidden at H22 opens the doors. The [trigger test](../../tools/lib/burst-test.mjs) tried four game states, four body states, two lockers and all three pursuers. Only one combination opened them. The replay uses 60 steps per second. From step +0 through +12 the angles at three-step intervals were 0°, 14.0625°, 45°, 75.9375° and 90°. The door transforms were checked against the hinge calculation for every triangle.

MEASURED: The [crossing test](../../tools/lib/burst-check.mjs) found no contact between the moving leaves and each other, the shell, nearby room surfaces, the stand-in, the hands or the flashlight at +0 through the first black step +85 in either run. It also checked seven points between successive steps of the swing, with exact hinge angles and linearly interpolated actor and hand vertices. All 84 extra samples in each direction were clear. This is a sampled test, not proof for every possible motion. With the hand opening filled, the left glove hit the long leaf at +0 through +2 and at 16 of those extra samples.

## What each eye gets

MEASURED: Start from the title on seed 19, wait [26.75 seconds by the recorder](lead-1262-firstlight.md#the-timing-survey), sprint and pull. The [controller replay](../../tools/lib/burst-test.mjs) compares the previous fixed, narrow vents against the new assembly at the same player and creature poses. There are 120 recorded night steps followed by 86 catch steps per gaze. Counts below are unobstructed samples of the head at 640 × 640 per eye, including a check against the back of the steel. They are not brightness scores.

| Gaze and step | Fixed vents, left / right | Swinging assembly, left / right |
| --- | ---: | ---: |
| Turned down and right, last step 35,895 | 972 / 1,236 | 954 / 1,236 |
| Turned, +9 | 307 / 17 | 2,215 / 2,219 |
| Turned, +18 | 19,480 / 18,413 | 27,596 / 27,618 |
| Straight, last step 35,895 | 1,977 / 2,568 | 1,942 / 2,568 |
| Straight, +9 | 2,455 / 2,449 | 2,455 / 2,449 |
| Straight, +18 | 24,200 / 24,212 | 27,596 / 27,618 |

MEASURED: The new shut front lost a few left-eye samples on the final approach. It retained a head sightline in both eyes from 35,883 when turned and 35,889 when straight, through 35,895 in both cases. Both eyes had some unblocked head samples on all 85 catch steps before black. On the fixed control the glove cut through metal at +0–84, the head at +20–84 turned and +21–84 straight.

## Remaining crossings

- MEASURED: During the pull the temporary [entry panel](../../src/xr/way.js) overlaps the long leaf from 35,715 to 35,775. The left glove crosses that same leaf from 35,715 to 35,731. Both hands and the torch cross steel during the blackout at 35,776–35,850. The eye paths enter the bounding box at 35,816–35,818, but the travel segments did not hit a steel triangle. The inside exit bar overlaps the leaf at 35,852–35,895, including after the fade ends.
- MEASURED: On the turn, the jaw crosses the left glove at +18–20, then the head at +20–84 and the body at +22–84. A foreleg crosses the rear lining at +21–84. Straight ahead, the jaw crosses the right glove and flashlight at +20–21, the body crosses the left glove at +23–84 and the head hits the flashlight at +62. The stand-in also intersects the floor. No catch step has an active grip overlay.
- MEASURED: Two early checks failed. The first reader had no batch export. The corrected import uses a distinct hook and checks the exported functions. The other check rejected an eye inside a bounding box even at an opening. The replacement records the box separately and tests the actual eye paths against both sides of the triangles. The old failures remain in the job log.

## Escape controls

MEASURED: The immediate left and right pulls hid at 34,246. Sprinting after 26.50 seconds hid at 35,836. Sneaking after 26.75 seconds hid at 36,121. All four won at 43,186. The two catch runs and four wins kept their expected input and outcome records and the same next-night reset. In separate exit runs, 149 mm held and 150 mm triggered one exit with either grip. The guard was free at 43,021 and the view clear at 43,038. These controls test the rules, not hand clearance.

MEASURED: In the [long mug diversion](lead-1245-louvre.md), the doors stayed shut. Gameplay, body, actor, camera, sound-event and reset records matched. Each eye saw some part of the stand-in on all 46 checked steps from 42,481 to 42,526. Both eyes had some head samples at 42,481–42,485 and 42,516–42,526 only. At 42,496 the two views had 2,917 / 3,006 stand-in samples but no head samples.

MEASURED: The left glove and the inner exit bar crossed the shut front throughout that search. During both exit tests the inner bar crossed the front from 42,940 to 42,943, the left glove from 42,940 to 42,952, and the temporary outside panel from 43,021 to 43,038. The flashlight also intersected the front during black at 42,982–42,984.

## Repeat the test

Run sequentially from the repository root with the original game data and a fresh picture folder. The [picture script](../../tools/lib/burst-plates.mjs) renders the technical views from the recorded game transforms, without running a browser or a headset.

```sh
set -e
for test in turn heard solid pull escape push search; do
  node --max-old-space-size=3900 tools/lib/burst-test.mjs "$test"
done
node tools/lib/burst-plates.mjs labels
for mode in write read; do
  node --max-old-space-size=3900 tools/lib/burst-plates.mjs "$mode" out/work/burst-repeat
done
```

MEASURED: Series SHA-256, turned `97403d93f7141009f768e20ee73ffd3443af723bc80850599b2996ac34bbef7d`, straight `1bced81f9308f436f4630141098aee861ad47c220890301967c283f941c6f0d4`, diversion `48d142e206828f86b73cf49e98b60bffe63875f0a268b5bc3bbba1960bfbdec0`. Both catch runs have the same hinge record `4dc839c80033f020a43245a78d6f4231f6790c94413f3870103f708d62f6f8f1`. Model stamp `af042dda8a531046ab3b865ed57b9e87f2fd475ea7c8b17e6bd28371862d7548`.

## The next run

R800: check approvals, active kit, addenda, GitHub, locks, disk and prior receipts. Prioritise Phase 2 step 17, the signed-out HTTPS game-only Quest test. Keep private access separate. At H22, replace the duplicate temporary entry panel and seat the inside exit grip on the actual moving front. Test hand and flashlight clearance on entry, exit and both Listener catches without changing tracked input or timing. Keep the earlier sprint, quiet escape, long mug diversion, both pulls and exits, night reset, unlit route, stall controls, hand switch, both sarcophagus paths and lock landing. No forced gaze, hidden enemies, steering, teleporting, maintenance, deployment on a wake or refused GPU retry. Do not install without lit checks.
