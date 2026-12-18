# Lead 924 · Dec 18, 2026 · When the player has the light on target

For Night, Play, VR and the hand-play checker. This is evidence for QA 13 on the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61), not a new assignment or a change to the game. Reproduction commands are in FLOWS.md under lead 924.

STATED: the Statue must hold completely still under any light, including moonlight. The stand-in is enough to test this rule. It cannot prove the quality of a finished creature.

## R443 · The step down happens even in the light

MEASURED: from the Security office, walk through D20 into the Sculpture court on seed 8. The door crossing is at body step 91. In one visit face the plinth and switch the flashlight on at 48 seconds. In the other go to the wall switch, use it at 47 seconds, then look back at the plinth with the flashlight off. The lamps came on at 47.25 seconds. The delayed wake occurred at 50 seconds in both visits. Protection from attack lasted until 55 seconds.

In both visits the stand-in left the plinth. From the last dormant sample to the sample at the foot of the plinth it moved from (9.60, 0.50, 35.40) to (8.55, 0, 34.55) metres, rounded. That is 1.35 m horizontally and 0.50 m down. There were twelve common samples with identical displayed positions and joint rotations, from two different viewpoints. A foreground marble cast hides most of the stand-in in the first wall-switch view. Do not mistake that cast for the moving figure.

| Body step | What changed | Pixels brighter with the beam | Pixels brighter with the court lamps |
| ---: | --- | ---: | ---: |
| 3000 | Last pose before waking | 3,434 | 597 |
| 3001 | First movement | 3,431 | 669 |
| 3060 | Almost down | 2,072 | 2,140 |
| 3061 | Both feet down | 2,106 | 2,145 |
| 3299 | Still moving at the joints | 2,535 | 2,258 |
| 3300 | Last pose before the freeze flag | 2,535 | 2,261 |
| 3301 | Frozen | 2,535 | 2,261 |

The columns count only brightened body pixels outside the padded head bounds when comparing a source present with the same source removed from the stand-in alone. Do not compare the counts across cameras as a measure of lamp strength. Ambient light was not removed.

MEASURED: of four sampled adjacent pairs with verified light at both ends in each visit, three moved. Between 3000 and 3001 the figure turned 0.1 radian, shifted and changed six joints. Between 3060 and 3061 it shifted again and changed six joints. Between 3299 and 3300 the root stayed put but four joints changed. Between 3300 and 3301 neither the root nor the joints changed. These are samples, not every picture of the five seconds.

In src/sim/night.js the rule that sets the freeze flag is skipped during the protected wake. In src/game/session.js the descent is allowed to advance while that flag is false. The animation in src/creatures/standins.js also uses the flag. Suppressing attacks is not the same as suppressing movement. The near-wake timing itself is the existing Balanced behaviour already reported to Brandon, not a new timing proposal.

The map position never left (8.55, 34.55) in that part of either visit. Testing just that position would have missed the entire descent. The displayed position and joint angles were matched against a second session driven by the same inputs, not read back into it.

## R444 · Light on the hands when iron covers the crown

MEASURED: repeat the first walk without the flashlight. Never touch the wall switch. With both electric sources off, the stand-in moved under the skylight. It was 1.19 m from its earlier position after one second (body steps 3300 and 3360, straight-line displacement). In all five adjacent pairs sampled, the position and six joints changed. In all sixteen samples a patch outside the head brightened from the directional moon source. The freeze flag never came on. The light at the last sample was very weak.

| Body step | First hit above crown | Named part with a clear path to the moon | Centre pixel (x, y) | Original RGB → moon removed | Weakest gain in 3 × 3 |
| ---: | --- | --- | --- | --- | ---: |
| 3306 | Glass | hands 1 | 647, 387 | 38 39 54 → 12 16 29 | 25 |
| 3307 | Iron | hands 1 | 648, 388 | 36 37 52 → 12 16 29 | 22 |
| 3308 | Iron | hands 0 | 639, 385 | 34 37 51 → 12 17 28 | 20 |
| 3309 | Glass | hands 0 | 640, 383 | 34 38 50 → 11 17 28 | 20 |
| 3360 | Glass | hands 1 | 679, 376 | 55 56 72 → 14 18 31 | 22 |
| 3450 | Ceiling | hands 1 | 758, 379 | 40 41 56 → 13 17 30 | 21 |
| 3480 | Ceiling | legs 1 | 765, 415 | 4 9 17 → 2 6 13 | 1 |

Gain is the largest positive change among the three channels at each pixel, then the minimum of those nine results. Coordinates are zero-based from the upper left at 1280 × 720, before JPEG encoding. Each patch is selected separately, not tracked from one limb to another. In this stand-in the head does not receive shadows. For the selected body patch the centre was visible to the player. From that surface the ray reached glass then sky, without hitting the stand-in again, the solid court or the twelve placed bounds.

At 3307–3308 the iron blocked both crown rays. The figure still moved 2 cm. At both ends over 1,600 body pixels brightened, with at least 198 gaining eight or more levels in one channel. Outside both head boxes the strong response disappeared completely at 14 screen positions and appeared from zero at nine. This is not just a changed node or a lighter floor. At 3450 and 3480 the navigation node was no longer marked for moonlight, yet a hand, then a leg, still received some. The latter sample had zero body pixels at the eight-level threshold. Do not use it alone for a visibility claim.

The rule in statueStep tests effective room light, the beam and the Armour hall strobe. A moon flag is used elsewhere for sight but not to freeze the Statue. Adding only that flag would miss a lit extremity outside a marked cell. Do not equate all blue ambient light with direct light or use a single head ray to clear the rule.

## R443 · The beam returns before the stride has finished

MEASURED: turn the flashlight off at 56 s, leave it pointed at the Statue, then turn it back on at 56.5 s. Removing the beam in the three off samples (3361, 3376 and 3390) changed zero pixels. The first visit sampled both ends of the next quarter second. A separate visit with the same inputs sampled every body step from 3391 to 3407, inclusive. At 3391 and 3406 all three RGB hashes, the camera, the joints, the rule state and the measured light differences matched the first visit.

| Step | Flashlight in hand | Beam and freeze in the rules | Drawn x (m) | Body pixels brighter | Of those, gain ≥ 8 |
| ---: | --- | --- | ---: | ---: | ---: |
| 3391 | On | No | 9.37667 | 2,169 | 1,399 |
| 3392 | On | No | 9.43000 | 2,117 | 1,192 |
| 3405 | On | No | 10.12333 | 3,624 | 3,108 |
| 3406 | On | Yes | 10.15000 | 3,642 | 3,088 |
| 3407 | On | Yes | 10.15000 | 3,642 | 3,088 |

At all 17 poses the beam brightened 2,117–3,642 body pixels outside the head. The first 15 of 16 step pairs moved. The figure travelled 0.77333314 m sideways from 3391 to 3406 in 0.25 s, at constant height and z. Even from 3405 to 3406, with no joint change, the body moved 2.67 cm: the strong beam contribution appeared from zero at 33 screen positions and disappeared at 15. From 3406 to 3407 the figure stayed still. This last pair is a control, not a pass for the approach.

The rules position was already (10.15, 34.55) m throughout the return. In src/game/session.js, step calls rulesStep before reading the new input every fifteenth body step. The beam is visible when the new input is applied. The drawing is still interpolating the stride decided before that input. The rule reads the beam on the next tick. This is movement **on screen**, not a further 77 cm of movement by the rules, a new attack, a universal reaction time or a headset latency reading.

## Evidence and retest

MEASURED: four complete visits, 19 + 12 + 16 + 17 poses. For each pose draw the original, remove the selected source on this figure only, then restore. The 64 restores matched exactly. The resulting 192 images were checked by a second decoder and pixel counter. It also checked the nine gains at each reported moon patch, not the roof geometry independently. The main reader replayed the inputs in a fresh session, rejected 11 damaged controls and marked none of the four studies incomplete. The evidence read exited 0. Requiring stillness gave the same result data and exit 2. QA 13 **fails**. A setup attempt that stopped at the covered title supplied no samples.

Pictures 642–645 show the flashlight, the switched lamps, the skylight and the returning beam in that order. Read left to centre for motion and centre to right for the light test. In 643 the wide shot is the second pose. Keep the unchanged room and fixed camera in each comparison. The right crop is a diagnostic control, not a second lighting proposal.

For a future correction, replay the same walk at the same speed. Keep both flash-off and moving-in-dark controls. Test the first lit body step, every step across a rule boundary, the wake before pursuit, and the iron-shadow pair. Compare actual position, orientation and joints, not only the freeze flag. Do not let the guard get caught sooner to pass a movement check. Recheck the normal rules and balance if they change. Keep the moon test separate from the ambient floor. A changed model needs fresh receiving surfaces and bounds.

UNKNOWN: other routes and seeds, stereo presentation, physical Quest behaviour, recognisability of the finished creature, or any effect on play balance after a correction. These are compiled Chromium canvas samples on Quest graphics, not a headset test or film frames. No product change, no new assignment, and no gate or quality score advanced.
