# Passing the Lobby guide rack on the way to the coats

Dec 27, 3:15:43 AM MT, lead 1232, R767. MEASURED: Walking past the Lobby rack without a knock gave the guard time to hide. Knocking it over started the hunt 0.75 seconds earlier and the guard was caught at 52.5 seconds. Sprinting drew the Listener either way. This is a drawing test on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The game still draws a small tray of rods. The new rack tips without convincing contact, so it stays out.

## Pictures

Read each picture from top to bottom. The first two use a work light. The last two show depth in both eyes at recorded head poses. Amber marks the rack, blue and yellow mark the Listener stand-in. These colours are for inspection, not the museum lighting.

- [1689: what stands beside the bench](../../deliver/Horror%20VR%20Game%20-%201689%20-%20Lobby%20stand-in%20and%20trial%20brochure%20rack%20under%20a%20work%20light%20-%201280x2100.jpg). The original tray and proposed rack at the same spot. The lower view shows the amphora, moth and temple covers behind their rail.
- [1690: how it falls](../../deliver/Horror%20VR%20Game%20-%201690%20-%20Brochure%20rack%20tipping%20onto%20the%20Lobby%20floor%20under%20a%20work%20light%20-%201280x2100.jpg). At the first clatter the shoes are still on the floor. At 350 ms the rack is 43.5° over. At 550 ms it is on its side.
- [1691: running past](../../deliver/Horror%20VR%20Game%20-%201691%20-%20Running%20past%20the%20guide%20rack%20and%20looking%20back%20at%20the%20Listener%20stand-in%20in%20stereo%20depth%20-%201280x2100.jpg). Same step, 2736, after a near miss or a knock. On the turn at 2868 the Listener is already coming around the corner.
- [1692: the last step before the catch](../../deliver/Horror%20VR%20Game%20-%201692%20-%20Listener%20stand-in%20on%20two%20walks%20and%20the%20view%20from%20inside%20the%20coats%20in%20stereo%20depth%20-%201280x2100.jpg). Both walks at 3150, then the view from inside the coats at 3724 on the escape. The ear is easier to pick out than the small piece of head at the bottom of the opening.

## Running or walking

MEASURED: Start the [controller recording](../../tools/lib/pamphlet-input.mjs) at the title with seed 19. Leave the Security office and approach the east end of the Lobby. The two paths differ by one small step toward the rack, paid for out of the wait before crossing. On each pair the guard starts west at the same time. A look back is scripted before play, never aimed at the creature by the game. Run a second control facing along the lane.

| Departure and route | First hunt step | Target | What happens at the coats |
| --- | ---: | --- | --- |
| Sprint, step 2700, knock or miss | 2715 | Guard at node 6874 | Entry starts at 2911. Caught at 49.75 s during entry. |
| Sprint, step 3015, knock or miss | 3030 | Guard at node 6874 | Caught at 52.5 s before entry. |
| Walk, step 3015, knock | 3045 | Rack at node 6985 | Caught at 52.5 s before the grip. |
| Walk, step 3015, miss | 3090 | Footsteps at node 6643 | Entry at 3271, hidden at 3346. Still hidden at 62 s. |
| Walk, step 3030, knock | 3060 | Rack at node 6985 | Caught at 52.5 s before the grip. |
| Walk, step 3030, miss | 3090 | Footsteps at node 6644 | Hidden at 3361. Still hidden at 62.25 s. |

MEASURED: The clock advances in 15-step rules ticks at 60 simulation steps per second. On the first walk, the miss buys 45 steps before the hunt. The full pull at H21 reaches 200 mm and consumes the input at 3262. A 199 mm controller move yields 198.276 mm along the measured slide. The guard remains outside, not hidden. The sprint is not evidence that the rack drew the Listener: the same footsteps win the sound choice with the rack untouched.

The [paired replay](../../tools/lib/pamphlet-check.mjs) runs the old and new drawing separately. It compares the game record and the restored instance buffers, including the untouched coin tray at N29. For each hand: 17 pairs, 55,802 steps and 15,132 display samples per drawing. All 56 buffers were checked at each restoration, including 25 interrupted drawing calls per hand. Comparing hands separately keeps the instructions specific to each grip. Both hands give the same route outcomes. This is not a device speed test.

## The contact problem

MEASURED: The [proposed rack](../../tools/lib/pamphlet-object.mjs) is one indexed mesh of 404 parts, 25,053 vertices and 10,514 triangles. The walnut frame, brass retaining rails and nine guides measure 444 × 1,143 × 290 mm together. The drawing replaces only N28 while inspected and restores it even on interruption. It neither moves the noise source nor adds a second knock. The rack pivots east on two shoes and rests on its side pads. The booklets move with the frame, not as loose paper.

MEASURED: The [clearance check](../../tools/lib/pamphlet-clearance.mjs) bounds the entire tip. Relative to the shoes, the horizontal derivative with respect to angle equals the height above the floor. That height stays nonnegative, so the two endpoints bound horizontal travel. The maximum radius bounds the height. The test samples 133 poses, checks floor support and compares the swept bounds with 5,894 non-floor triangles and the mapped bench. Minimum separations: 145.001 mm from the plaster and 285 mm from the bench.

MEASURED: The knock circle is 450 mm from the sound point. The guard's centre passes at 433.654 mm on the knock and 450.309 mm on the miss. The swept 80 mm square used to bound the body clears the rack's entire swept box by at least 248.333 mm on the knock and 265 mm on the miss. Those are conservative lower bounds, not measured shoulder widths or the instantaneous distance at the sound. At 1,316 nearby samples per hand, the closest glove box is still 40.593 mm clear. The flashlight box is at least 104.385 mm clear. The hand check covers sampled poses only.

The knock happens because the guard crosses the existing circle. It does not prove contact with the model. Changing that circle would change a tested escape and would conceal the problem rather than solve it.

## What both eyes see

MEASURED: The [sight comparison](../../tools/lib/pamphlet-sight.mjs) takes both hands, knock and miss, for the first sprint and the walk from 3015, with the voluntary turn. In each eye it holds the lenses, other room triangles, grip and actor pose fixed. It compares the projected footprint of each drawing against the Listener at 640 × 640. Across 4,704 eye views there is no rack or rod overlap with the actor. The full room and cloakroom opening are also checked at selected samples. No claim is made for unsampled views or after the catch.

MEASURED: At step 3150 the Listener occupies 24,742 and 24,676 pixels on the knock, versus 1,796 and 1,785 on the miss. At 3724 the opening leaves 2,165 and 1,786 pixels of the searching stand-in, including only 212 and 202 of the head. The picture does not show a full face through the coats. No automatic turn, brighter enemy or view through a solid surface was added.

UNKNOWN: readability under the museum lights, comfort and performance on a Quest, and whether a person will read the knock as contact. The depth test omits the soft fade and the catch animation.

## Repeat the check

Use Node 20.20.2 from the repository root with the original game data and dependencies. Run one process at a time. Use a fresh output directory for the [picture recipe](../../tools/lib/pamphlet-plates.mjs). Use the [manual route](../../FLOWS.md#past-the-lobby-brochure-stand) for the eventual lit test.

```sh
node tools/lib/pamphlet-clearance.mjs
node tools/lib/pamphlet-check.mjs both
for hand in left right; do
  for pace in sprint walk; do
    for pass in hit miss; do
      node tools/lib/pamphlet-sight.mjs "$hand" "$pace" "$pass"
    done
  done
done
node tools/lib/pamphlet-plates.mjs write out/work/compare-pamphlet
node tools/lib/pamphlet-plates.mjs read out/work/compare-pamphlet
```

| Check | SHA-256 |
| --- | --- |
| Rack and room | `8c9112fa2180adb7ac4a734aad8a9116d3bf3557374ee0496caddd568fac5267` |
| Fall path | `e64d5da9b8ac145c57480ee9ebdca3191f3b6ed81884e90420e210e5dc69022d` |
| Left replay | `26dd654eeece7b1597d7ebb1f8e6f108d7763a928064db20e3195a7a4d355658` |
| Right replay | `1c4dda6a1d981746387d56a06fe6ac0a68a6d0300fd25df366ecf95310bca577` |
| Both hands | `0083a74f915a8d0c032f901c646e3498e7c5fc359d569c6c29a332eab68844d1` |
| Matched outcomes | `7be5c2a11797fac46ecdd33d6f5333dd28aa21fb60d7c2d73b9e22354e75e66d` |
| left / sprint / knock (596 eye views) | `67af0091b54cbb6e07bacccbf6e633ba9344888fb86c896e66be04129604ad08` |
| left / sprint / miss (596 eye views) | `c40aa67a4e4402701f34e3437de1e95f006e92d9635d6c2e8dde5b9bae2fb7d3` |
| left / walk / knock (296 eye views) | `56714df24b7eb059f77fc9b2c56ca103c503c014bd1fd2cdfd5f8ff2275b0ee4` |
| left / walk / miss (864 eye views) | `84c5c8a4e18a1867bc4ecdfc8c7c98bbfb4ef6cf8fb5c7f5aaf933f49f84e789` |
| right / sprint / knock (596 eye views) | `4ad92c83275b47730a5ea14ad4769c5e03a97af56cf98849b4b5abe395357d4b` |
| right / sprint / miss (596 eye views) | `17b6964faf57d4c42f0f80d403046c940154cd8d4564752b17c497580058d70e` |
| right / walk / knock (296 eye views) | `b16b8fde6301b4fb9c2280f12e950f7560a635a9f870a2859f7673c411fd0de9` |
| right / walk / miss (864 eye views) | `013c29be484fa5c30696cd0643459186c234d63d70d4b5d97f8ddb430a8aa318` |
| Input assets | `8b8aa57ba7e7a9cf868b40aeb32c56e7358a30d2c17db1587bde61c3081ced03` |
| Twelve views | `084d0fa4bc29453fc2ed22e8d3d71d711cc638ed0b70cb28c3bfb90223b103be` |
| Picture evidence | `40bb57c3db01378f83383396bf9648ab635f3f37cff63a9ce64bf598e16ae4d0` |
| Picture record | `66cedda817fceba11c811a951dce2acbbaed7f656c50d2537c5182305f3bc1cf` |
| Combined check | `a6ba1b035337101ec80863c1964d91bfffb6f03abacfeb332026eb6b8f2c4cf4` |

## The next run

MEASURED: The delivered picture check began with 2,108,516 KiB free. That is below both local browser thresholds. The [earlier signed-out check](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: current hosted revision and signed-out access. Do not call this the Quest playtest or install the rack on the strength of these drawings.

R768: check free space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise test a visible contact point on the aisle side of the Lobby rack. Measure the position at the actual knock, not only at closest approach. Try a flexible map holder that can brush the guard on the knock and stay clear on the miss. Check both directions, the bench, the fall, the two grips and both eyes. Do not change the trigger, reach, footsteps, patrols or camera. If the contact cannot be justified, leave it open and move on. Keep the rack, coin tray and tent warning out of the game pending lit tests.
