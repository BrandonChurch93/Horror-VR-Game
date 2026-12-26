# The Lamplighter turns through the Staff locker opening

Horror VR Game · R737 · Dec 26, 11:29:04 AM MT · rough creature and hand work

MEASURED: The Lamplighter cleared the locker in both test catches, but the visible area of its open mouth fell to 4.56% of the original across both eyes after the fade cleared. A stick turn also put the right glove and flashlight through the test locker on the earlier pull. Neither the new turn nor the sliding door went into the game. The test kept the full stand-in, both eyes, the hand controls and the two losses. It did not replace or redirect the player's view. The [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses its earlier lunge and front.

## Pictures

Each coloured patch identifies the nearest opaque surface along the sightline. Blue is the head, coral the lower jaw, dark wine the open mouth and gold the bulb. These are depth diagrams, not player screenshots. The first three pair the left and right eyes. The last pairs the right eye with a plan measured from above.

- [1585, the same instant before and after](../../deliver/Horror%20VR%20Game%20-%201585%20-%20The%20same%20Lamplighter%20lunge%20before%20and%20after%20the%20turn%20in%20a%20stereo%20depth%20test%20-%201280x1400.jpg). At +28 the old lunge puts a wide mouth across the view, but the bulb is missing. The turn brings the bulb into both eyes and leaves only a strip of mouth. The old pose crosses steel, plaster and floor.
- [1586, what arrives first](../../deliver/Horror%20VR%20Game%20-%201586%20-%20Bulb%20first%20and%20then%20the%20Lamplighter%20head%20at%20the%20Staff%20locker%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Later pull: the bulb enters both views at +11, the head at +14. These two rows omit a fade that is still active. At +18 the fade has cleared and the jaw is a slim edge.
- [1587, one step before black](../../deliver/Horror%20VR%20Game%20-%201587%20-%20Lamplighter%20on%20both%20Staff%20locker%20pulls%20one%20step%20before%20black%20in%20a%20stereo%20depth%20test%20-%201280x1400.jpg). At +84 both pulls still show the bulb above the mouth. This comparison ends before the black frame, not after it.
- [1588, why the turn is on hold](../../deliver/Horror%20VR%20Game%20-%201588%20-%20Right%20glove%20and%20flashlight%20crossing%20the%20steel%20on%20a%20stick%20turn%20in%20a%20depth%20test%20and%20plan%20-%201280x2100.jpg). The right glove and flashlight start clear, intersect the side panel, then cross the post. Only the portions of their triangles inside the steel are red on the plan. The scale and view from above stay fixed.

MEASURED: inspected the four JPGs at full size, including the twenty individual 640 × 700 panels. Rebuilt all ten rows from the input sequences, verified the JPG bytes and decoded the four shared copies. The stored and shared RGB values match. The unchanged [Preview 06](lead-991-night.md#preview-06) is a separate silent night edit, with flashing lights from 13 to 14.5 seconds.

## The two pulls

The guard pulled the handle at step 24,030 or 24,060 during the same chase. Both runs ended in a Lamplighter catch at 24,061 with two repairs. Here +0 means that contact. Each run covers 237 consecutive poses, from −151 through +85 at 60 simulation steps per second. The same report led back to the title and a fresh Night 2. Neither the guard nor the night was moved to fit a shot.

The comparison uses [the third sliding front](lead-1201-tambour.md#the-moving-door) for both actors. That front is not installed. The only variable is the stand-in's path. The [second rig](../../tools/lib/crook-rig.mjs) starts on the actual last stride. It keeps the same mesh buffers, neck lengths and jaw action. It carries the stride forward, turns the shoulders in the aisle and bends the neck through the gap. Only the guard's entry depth at contact affects the path. Looking at the light does not pull the light toward the eyes.

MEASURED: after contact on the earlier pull the original motion first crossed the floor at +3, metal at +6 and the north wall at +7. On the later pull the corresponding steps were +1, +7 and +9. The trials used the same final stride and entry times.

| Motion | Earlier pull | Later pull |
| --- | --- | --- |
| A, turn across the stride | The stalk came within 91.284 mm of the left eye at +12, inside the 110 mm clearance. The head followed inside it at +14 and the arm hit a post at +19. | No sampled creature fault. |
| B, offset the upper joint | The stalk cleared the eye but the torso met a post from +19 through +85. | No sampled creature fault. |
| C, square the shoulders | No creature contact with the steel. Closest mesh to left / right eye: 142.874 / 176.783 mm. | No creature contact with the steel. Closest mesh to left / right eye: 204.981 / 221.169 mm. |

The [clearance check](../../tools/lib/crook-clearance.mjs) compared both eye centres, the space between them, the guard, hands, flashlight, moving parts and adjoining bays. It found a separating plane for all 141,600 actor-part and obstacle comparisons across the 236 intervals of each C run. This covers linear movement of the vertices between samples. It does not certify arbitrary rotation between poses. The feet stayed at floor level from +1 until the cut, within the numerical tolerance. The largest pre-contact correction to the floor was 1.771 mm.

## What happened to the mouth

MEASURED: the [two-eye test](../../tools/lib/crook-depth.mjs) held the door, hands, eye transforms and fade fixed for every old/new pair. A part counts only if at least one nearest-surface sample belongs to it in each 640 × 640 eye. The table counts only the facing-forward steps from contact through +84 when no fade was present. Black begins at +85.

| Pull | Clear steps | Head, jaw and mouth in both eyes, old → C | Also the bulb, old → C | Dark mouth samples in both eyes combined, old → C |
| --- | --- | ---: | ---: | ---: |
| Earlier | +17 to +84 | 68 → 68 | 34 → 68 | 7,155,400 → 424,177 |
| Later | +18 to +84 | 67 → 67 | 32 → 67 | 7,188,953 → 229,718 |

The count of steps alone misses the problem. Across the same 135 clear poses and both eyes, the mouth fell from 14,344,353 to 653,895 samples. That leaves 4.56% of the earlier area summed across those views. At +28 on the earlier pull the left / right counts went from 57,354 / 56,824 to 3,030 / 3,635. The bulb went from 0 / 0 to 7,277 / 7,795.

In a [second calculation](../../tools/lib/crook-mouth.mjs), the depth test omitted the stalk and bulb without moving anything else. The stalk had covered 407,488 additional mouth samples, the bulb zero. That gives 1,061,383 samples without either part, still just 7.40% of the old total. Moving the lamp aside alone would not recover the old view of the mouth. The missing area is not a measurement of brightness, a claim that the mouth is readable or a reason to remove the stalk.

## Turning with the stick

MEASURED: the [player input check](../../tools/lib/crook-freedom.mjs) repeated each pull looking ahead, turning the head 24 degrees each way, turning −37.2 degrees with the stick and rising 0.42 m. Each input produced its own pair of eye paths. Per pull, the actor followed the same world path and the night ended the same way in all four runs. With the rise the view went black from +23 to +29 and the fade cleared at +38. C stayed clear of the player and room in these samples.

On the earlier stick turn, the player's own hand and flashlight went through the test locker. The same intersections occurred with either actor path. A [second test](../../tools/lib/crook-turn.mjs) clipped the skinned hand and flashlight triangles against the insides of the measured metal boxes. It confirmed these contacts independently of the original overlap test. The later stick turn had none of them.

| Part | East side panel | Post |
| --- | --- | --- |
| Right glove | +21 to +29 | +21 to +85 |
| Flashlight | +22 to +31 | +31 to +85 |

This is not evidence of an intersection with the installed front. The test did not shorten the flashlight, disable the stick, move the tracked hand or change the fade. The separate [337-step patrol obstruction](lead-1201-tambour.md#the-patrol-and-both-exits) remains open.

## Repeat the check

Use the project root with the installed game inputs. Run one command at a time, with the free-space guard, using an unused directory for the pictures. The straight pulls, the different player inputs and the clipped polygons are separate replays.

```sh
node tools/lib/crook-pass.mjs A 24030 24060
node tools/lib/crook-pass.mjs B 24030 24060
node tools/lib/crook-pass.mjs C 24030 24060
node tools/lib/crook-depth.mjs full 24030 24060
node tools/lib/crook-freedom.mjs 24030 24060
node tools/lib/crook-turn.mjs 24030 24060
node tools/lib/crook-mouth.mjs 24030 24060
node tools/lib/crook-stills.mjs labels
node tools/lib/crook-stills.mjs write out/work/crook-check
node tools/lib/crook-stills.mjs read out/work/crook-check
```

MEASURED: 474 paired stereo poses. The 58 selected comparisons include all 38 old reference poses, with the same controller, timing, eye matrices and original depth results. Independent rays: 136 on the earlier pull plus 489 on the later pull, no surface label ties. The first signed-zero assertion was too strict. The first unexpected hand overlap was genuine and is retained in the results.

- Staff room SHA-256: 72d2998dbf39aefc31c3480fe9a4b9132ee47ff9989141ad8e0edb808cedfac2. Controller runs: ffa4cd755027de2796c4b4d712efa2aaa94fa447015165658ee584f981604ce6 and 6402e3abd1c163d42005df0d90fb36fbb5470eea8e2863af15b2fdcdd1cf138a.
- Earlier and later full comparisons: d4ece4e95beb566b390074e7091cf2a89fde015cf43e5f0c8aa8acd9a6892684 and 651776578b372d3f5c55bc7251459b20b2dbc62dc44dd387dcd8e1dbf2da9769.
- Player turn and clip tests: 020466139e03cb45b24fa379b6c69432d72e4860f3680b13a35adace48f0e15b and 3c41dfb80acacbf7beab527daac58fbee54fdf7044a5a4c69b00e3de1166a67f. Mouth tests: 26b17055f0270c677de13381415389359b2001e995f9e50f1b8832190cfa09fa and 1c3baab1634cb8a7d80b364bab8c39349513d3d6bfbea538cb938bbbe603a01d.
- Combined check: 3ae7f29c4910ec6545f3dc6cba6f986c14b7ca51a6948bfc6991e161aaa72bd8. Picture evidence: 03d1d5a2a7f95fb6f568ad1866a6b881cd4fe28af3c43d0c56e0e92990d988dc. Picture index: 3d2f64841e3542221e0a4040fbadba40793e5260d559abe7576a071dfe61ed32.

## The next run

MEASURED: the last diagram rebuild started at 2,109,960 KiB free. The XR minimum is 2,125,824 KiB before output. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains open. UNKNOWN: brightness, final creature readability and comfort in a real headset. Keep the [cloud rules](../addenda/03-cloud-only.md) and do not retry a refused request.

R738: check free space before recording. Above the XR threshold plus output space, record the installed and wider sarcophagus lids on both fixed grips in the same browser. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise leave that recording open and build a different playable escape: take the route from the Workshop repair to the Service corridor riser cupboard H10 instead of the trolley. Compare a sprint with a quiet approach from identical inputs up to the fork. Test an early release, a fresh pull, looking through the grille and pushing back out. Keep the real patrols and report a catch if it comes first. No fourth Staff variant or installation from depth.

Use the [Workshop repair](lead-1053-scaffold.md#the-workshop-repair) and [prior run to the trolley](lead-1054-trolley.md#one-path-two-outcomes) as inputs for the alternate escape. Do not treat reaching the cupboard, escaping a pursuit or finishing the night as a given.
