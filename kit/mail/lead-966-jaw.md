# Can the guard see the Lamplighter's mouth?

Dec 19, 2026 · Lead 966 · Rough Phase 5 · [R447](../REQUESTS.md#L820) and [R475](../REQUESTS.md#L918) · [Reproduction](../../FLOWS.md#can-the-guard-see-the-lamplighters-mouth)

## What counts as an opening

[M47-A](../../references/approved/creatures/M47-A.png) shows an open mouth before the attack. The other four views show the same pale rim, long throat, eyes, stalk and amber light, including when the neck turns. In [C4](../../references/approved/catches/C4.png) the mouth is legible across the room. In [C5](../../references/approved/catches/C5.png) the bulb is close to the lens but does not hide it. In [C6](../../references/approved/catches/C6.png) the mouth fills most of the picture and the opening continues down to a lower lip. A moving jaw joint alone does not give the guard that view.

This is a test of motion on a temporary figure. It is not a likeness test or a score. Use three checks together:

- In the figure's own frame, slice the real triangles down the middle of the face. Read the closest surface from top to bottom. Measure the run of interior directly between skull and jaw. Cross-check each band with a separate ray. Measure at rest and at the catch, with the enlargement of the whole creature removed. A signed offset below the lowest point of the skull is **not** the size of this opening.
- At the player's lens, count the columns in which the head, continuous interior and lower lip occur in that order. Include the entire actor in the depth test. A mouth that runs off the bottom of the picture, a hidden lip, or a visible lip in only one eye is insufficient. Check every sampled hold, not just the instant that looks best.
- Match the model to the submitted meshes and their world matrices. Then read the actual lossless game pictures. At the close-up and late hold, compare the colour under the projected lip and inside the opening separately, in each eye. Geometry alone does not test the room and lighting. A changed pixel alone cannot identify a lip.

## The ordinary loss

MEASURED on [9e492bd](https://github.com/BrandonChurch93/Horror-VR-Game/commit/9e492bd9616638ce1704d097a876b38f23947b68): start seed 7 from the title. Walk 55.2 m from the Security office to the Loading dock in 1,656 body steps. Stand at (9, 3.2), face the approach and wait with the light on. No jump, forced catch or camera adjustment. The two flat walks feed the game's movement interface. The emulated headset uses a trigger, left stick, tracked head and right flashlight.

The Lamplighter caught the guard at 56.5 s after 3,391 body reads and 227 rules batches. The game reported “Night 1: The Lamplighter caught you at 12:28 AM, with 0 of 3 faults fixed.” The request for the hit is at offset 24. The comparison picture is at 27. Black is first drawn at 84 flat and 85 in stereo. The title returns at 180. Flat draws are half a step after the integer clock, stereo draws on that clock. The browser was muted. A callback is not evidence of an audible scream.

| Original view | Jaw positions projected at 27 | Exposed | Sampled holds showing the jaw |
| --- | ---: | ---: | ---: |
| Quest graphics, flat | 50,347 | 0 | 0 of 11 |
| Desktop | 50,347 | 0 | 0 of 11 |
| Emulated left | 23,173 | 0 | 0 of 12 |
| Emulated right | 23,037 | 0 | 0 of 12 |

The original jaw kept one shape relative to the head. The upper front edge overlapped the head by 14.839 mm at its middle, in agreement with the [earlier inspection](lead-940-creatures.md#r447--a-head-turn-is-not-a-scream). The 50,347 flat samples were all behind the head. The two independent reads of all three original visits agree: `8ae8ed68b0c6b7594b68820c83e415137ad086cd3709853cb77f2430b7c0dc69`.

## Why the wide mouth failed

MEASURED: `aa695e6c64ad9425106363fa096d7acb003f9873` was a direct child of [the previous records](https://github.com/BrandonChurch93/Horror-VR-Game/commit/cb9fd4f23689fd05fc9f1c13a062e35deb15bb89), not an update to the game. On the flat Quest-graphics walk the straight-on model opening grew from 83.975 mm to 195.842 mm at 27. The jaw was visible a quarter second before the catch. At 27 its geometry still projected onto 98,589 positions, but none of those showed the jaw in front. The interior alone covered 414,643 of 921,600 positions. The screenshot shows a large brown rectangle across the face. None of the 11 sampled holds showed the lower jaw.

Reject this version. Do not present the interior or the rotation of the hinge as evidence of a visible jaw. Keep both failed comparisons, the bundle in `out/work/incoming348-night/`, the compiled checkout `trial348` and the flat visit `jaw348-new/flat`, archive SHA-256 `50cdebdc60c2e4714d7abe8d2439630fca4f35f487acca88a4762a29ab61286e`. This version did not go through stereo certification.

## What the guard can see

MEASURED on [81e0e7a](https://github.com/BrandonChurch93/Horror-VR-Game/commit/81e0e7a7dfbbbfe2423a55802de8e199b9561948): the lower edge now swings from a hinge inside the face. A dark panel runs down to that edge. The opening is not just a turn of the head or the whole creature growing. Its height in the middle of the face is 19.837 mm throughout 120 resting steps. At offset 27 it measures 42.431 mm on flat and 42.141 mm in stereo. It ranges from 40.962 to 46.213 mm at sampled flat holds and 40.801 to 46.213 mm at sampled stereo holds.

| View at 27 | Lip projected | Lip in front | Columns with head, interior and lip | Held views with all three |
| --- | ---: | ---: | ---: | ---: |
| Quest graphics, flat | 133,380 | 89,804 | 422 | 11 of 11 |
| Desktop | 133,380 | 89,804 | 422 | 11 of 11 |
| Emulated left | 47,022 | 35,656 | 280 | 12 of 12 |
| Emulated right | 41,648 | 33,029 | 273 | 12 of 12 |

The two flat settings use the same projection, not the same light response. At 27, 83,030 Quest-graphics and 84,171 desktop samples under the lip changed by more than 9 in RGB sum. In the emulator the corresponding counts were 31,613 left and 31,221 right. All 148,818 interior samples on each flat screen, 63,349 on the left and 61,426 on the right also cleared that threshold. At 60 both regions still changed in each view. The cut itself is identical. The arm, neck, head, stalk and light records, lenses, controls, result and timing match the old game.

The hold samples are 24, 25, 26, 27, 28, 36, 42, 53, 60, 72 and 83, plus 84 in stereo. These counts are **not** a claim about every frame. The flat comparison has 1280 × 720 captures and 320 × 180 intermediate checks. Each emulated eye is 640 × 640. The smallest margin of the lower jaw beyond the drawing plane on these standing samples was 64.764 mm flat and 63.296 mm in the emulator.

The actual pictures show a pale block below a brown rectangle. The lip is dim on approach and very bright at the catch. At the close-up the head fills the image, but there are no eyes, tooth ring, wet lining or ridged throat. The lamp hangs low on approach. This is a useful motion correction on a stand-in, **not** the approved Lamplighter, a quality score or a finished scare.

### Where the mouth disappears

MEASURED: on the last sample before the catch, 23 flat columns and 55 left / 58 right show the full opening. At offset 0 the head still projects in every view, but both the lip and interior sit below the picture. Even the highest lip corner projects at y 210.98 on a 180-high flat view and y 655.93 on a 640-high view in both eyes. These parts are within the depth interval, not sliced by the near plane.

At 3 the flat lip is partly back in frame. Its 202 projected samples are all covered: 132 by head and 70 by interior. The emulated eyes already show 54 and 56 complete columns. At 6 the flat player shows 14 and the eyes 37 and 39. Offsets 9 and 12 retain complete columns. These are geometry and submission checks, not colour samples. The exact first visible step between samples is UNKNOWN. Keep the early framing issue open; do not call it a closed jaw or confuse it with the crouch below.

## Last-second crouch

MEASURED: the [old sweep](lead-965-reach.md#eye-clearance) found a low-eye problem in a model. It did not prove that the guard could get into that position. A separate compiled walk now reproduces actual near-plane clipping with ordinary movement. It is **not** the standing comparison. Change only the last 16 body inputs. Run forwards for eight, stop for four and crouch for four. The game still chooses the same creature and loss time.

At offset 2 the eye is 1.228867 m high. At pixel (452, 16), a ray first meets the head 32.807 mm in front of the eye, inside the 50 mm drawing limit. On 9e492bd it then reaches the old jaw at 91.008 mm. At this 1280 × 720 view, the plane removes the front surface at 24,202 picture positions across the top of the frame, from x 307 to 894 and y 0 to 64 inclusive. The jaw is behind 19,933; no other part of the figure is behind 4,269. This counts lost actor surfaces, not different RGB values or a physical headset result.

The original archive is `e3b7e7fdc038db8428baded5c60a189450de61e15ccd73b4ddab212f3d068779`. The initial reader compared unrounded body records with a seven-decimal route. It stopped after saving the visit. Apply the existing route serialization to both sides, not to the eye or lens. Reading the same saved visit independently confirmed the ray, then the complete count. Exit 2 means a recorded defect, not a broken test.

One correction to the previous sweep's labels: tracing the mesh by identity shows that the old diagnostic's **n3 was the fixed jaw**, not the upper neck. The upper neck is n2. This changes neither the old measured depths nor the two retained failures.

MEASURED on 81e0e7a: the exact same 24,202 positions lose their front surface. At (452, 16) the same head triangle is still only 32.807 mm from the eye. The replacement is now upper neck at 209.201 mm, not jaw. The clipped image shows upper neck behind 13,417 samples and no part of the figure behind 10,785. The top of both actual images has an angular cut. Replacing what shows through the hole is not a remedy.

The new visit is `01c4fd45d6090c2c25c632cf45a5c41982d88914f45f8a0740ed72a1289342ac`. Both builds match on the recorded route, non-mouth pose and camera digest `e5947db4693e056b97f05a1a2f68ba087454c6666db130e0b9718f6eafdd69f0` and the lost-position mask `8fa75d1b20a95b110ed8b22a64762cca788e77a7489d9ed7b03b49a872aa61b2`. [Use the separate control](../../FLOWS.md#a-separate-last-second-crouch) for R475. Do not move the guard, prevent crouching, replace the camera, shorten the near plane or change the loss clock to pass it.

## After an interruption

MEASURED in the original and wide-mouth models: interrupt at seven different times with each of two weave settings. All 14 resets and the next 60 patrol steps reproduce a fresh jaw shape relative to the head. But 12 of 14 carry the preceding catch's n2 Z and n3 Y rotations throughout that second. The head centre in the figure's local frame differs by up to 9.630806 mm on the first step and 10.051254 mm on the last. These are two sampled maxima, not a bound on the motion in between.

Keep this separate from the [Statue's sleeping neck](lead-965-reach.md#an-interrupted-catch). The Lamplighter test uses a patrol, not a sleeping pose. UNKNOWN: what the guard sees in a real second night. Compare a new game in the same session with a fresh load before reporting an in-game shift.

MEASURED: 81e0e7a has the same 12 residual turns, maxima and 14 clean jaw resets. The 84-step model replay on seed 7 has 66 head-relative jaw shapes instead of one. The other two Lamplighter controls still repeat that motion. The Statue and Listener replays are unchanged. Nine seeds still give only **one distinct catch per creature**, not three each. The reset and nine-loss comparison digest is `93ece58504b20d39660ebdad0b4a5ad6163dc9356c3d15c3117fad684f1d2798`.

## Attached comparisons

- [790 · Desktop at the catch](../../deliver/Horror%20VR%20Game%20-%20790%20-%20Lamplighter%20catch%20in%20the%20Loading%20dock%20on%20desktop%20before%20and%20in%20the%20jaw%20trial%20-%201280x1600.jpg) · Same position and clock. The top is the original game. The bottom adds the lip and interior.
- [791 · Both emulated eyes](../../deliver/Horror%20VR%20Game%20-%20791%20-%20Lamplighter%20approaching%20and%20catching%20the%20guard%20in%20both%20emulated%20eyes%20-%201280x2100.jpg) · Compare the small opening on approach with the original and revised close-ups below.
- [792 · Flat Quest graphics through the cut](../../deliver/Horror%20VR%20Game%20-%20792%20-%20The%20walk%20to%20the%20Lamplighter%20catch%20and%20the%20cut%20to%20black%20on%20Quest%20graphics%20-%201280x1416.jpg) · Read left to right. The last tile is the game’s black frame, not a missing image.
- [793 · Approved art, model and depth check](../../deliver/Horror%20VR%20Game%20-%20793%20-%20Approved%20Lamplighter%20and%20catch%20beside%20the%20jaw%20study%20and%20desktop%20visibility%20check%20-%201280x2080.jpg) · Only the top pair are reference pictures. The front and side studies are not game views. The bottom pair show blocked and exposed jaw samples.

## Reproduction records

The [commands](../../FLOWS.md#replaying-the-standing-catch) use separate old and new production builds. Each archived visit has six lossless screen captures. The 36 screens include six black frames. No capture was retimed to match another. The six visit archives under out/work/jaw348-old and jaw348-newB have these SHA-256 values:

| Visit | SHA-256 |
| --- | --- |
| old-flat | `ab42d004b458cfe06b5d91ae83bc69d8a554712e526efa63b4553c2b90a340c2` |
| new-flat | `211db44ad137d5596a572e85eb3128312d06843db78bc3c8c7b5d03297a254b2` |
| old-desktop | `e660fa75e616c74f2e5e0d8d54875240d4542e8dc390700874e319709b305a3a` |
| new-desktop | `2ce14cb09570eb60b5dec209643aaadd0c38f0c7a4f7cc1bb315353c964c4430` |
| old-stereo | `5aa2d8fc22dfd98bd8e72eaf177333dd7bad369bb39278de35c5872f3692fc76` |
| new-stereo | `002dfb3282b8ab3191353b139b6e45d10b6f6390df1fcc80e6703550d6de977b` |

The comparison in `out/work/jaw348.json` is `0cd569dccd068301c5b2c895bc8c24d3cde2d031c36624a42a1b523dbab4cfe6`. The sheet record in `out/work/proof258-a/record.json` is `89fed65a38f4ba333c4489b43174c164ab45ac1692df45eff6d618c274f1cd1e`. Both matched a second construction from the saved visits. These local comparison hashes are not expected to identify a different browser or graphics driver.
