# Lead 942 · Dec 18, 2026 · Can the guard look round without leaving cover?

MEASURED: **No, not reliably with the grip held.** In the compiled game, the guard took the curtain inside the gallery alcove with the right hand. A 30° smooth stick turn made the guard leave. From the outside, 24° was enough to go in. The controller and feet stayed put during each grip. That is a problem when checking the room for a hunter. This test ran before a hunter woke. It does not demonstrate a catch.

The [game tested](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) is unchanged. This is a rough Phase 5 control check, not a new build of the game or a phase pass. [Instructions and checks](../../FLOWS.md#hiding-with-a-tracked-grip-lead-942) · [request log](../REQUESTS.md).

## What the player sees

- [714 · Office locker](../../deliver/Horror%20VR%20Game%20-%20714%20-%20Pulling%20the%20office%20locker%20open%20and%20stepping%20back%20with%20a%20still%20grip%20-%201280x1988.jpg). Squeezing the handle, pulling it with the left hand and, on a separate visit, stepping back with the same hand still. Both actions triggered entry.
- [715 · Gallery curtain](../../deliver/Horror%20VR%20Game%20-%20715%20-%20Sliding%20the%20gallery%20curtain%20and%20sidestepping%20with%20a%20still%20grip%20-%201280x1988.jpg). A right-hand slide and a sidestep with the right hand still both hid the guard. These are the walking controls, not pictures of the turn.
- [716 · Handle path](../../deliver/Horror%20VR%20Game%20-%20716%20-%20Office%20locker%20handle%20moving%20away%20from%20the%20grip%20target%20during%20the%20pull%20-%201280x2072.jpg). Both eyes at rest, just short and across the threshold. The moving bar is not where the grip calculation puts it. The measurement comes from the mesh, not a pixel estimate of the fingers.
- [717 · Leaving cover](../../deliver/Horror%20VR%20Game%20-%20717%20-%20Leaving%20the%20office%20locker%20and%20gallery%20alcove%20by%20hand%20in%20emulated%20VR%20-%201280x2036.jpg). Deliberate exits, not the accidental turn. At 149 mm the orange bar runs into the left edge of the locker instruction. After leaving, the bright desk strip makes the locker name hard to read. In the separate turn test, the last words of the alcove exit prompt crossed the green bar in both eyes. These are faults in the game image, not added captions. The pictures retain them.

## Which tests actually entered each place?

MEASURED: the [flat walks](lead-933-shelter.md) supplied the ordinary use action on 92 routes. They were not 92 human key presses or controller pulls. The open seeds in the table are the 64 routes with entry and exit. On each of 1, 2, 3 and 12, 16 opened and seven refused. The scripted controller runs started at the office desk and independently reproduced those states with the left hand, then the right. The flashlight was in the other hand. There were 184 routes with normal controller input: 128 entries and exits, 56 refusals.

- **Hands:** actions that completed the whole sequence in the game's input, body and rules modules on every open seed, with the feet still during each grip. Pull or slide is 200 mm in and 150 mm out. Four places take a squeeze alone. No travel test applies to those four.
- **False actions:** one open seed per place, each hand checked separately. Walk means an entry after a stick walk with the held controller still. Turn means a smooth stick turn with a held controller could both enter and exit. Not extra hand successes.
- **Prior XR:** the saved test checked aim at all 23. At H2 and H5 it first placed the guard by the opening with `standFor` and then tested entry and exit. Aim, placement and a view staged inside cover do not prove a continuous route from the desk.
- **Compiled from desk:** emulated XR through the shipped page on the pinned checkout, including [the earlier spray booth visit](lead-927-booth-visibility.md). A dash means no such visit established in the evidence checked here. The physical Quest column needs Brandon's own report.

| ID | Place | Flat and hand open seeds | Hands (in / out) | False actions | Prior XR | Compiled from desk | Physical Quest |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | Crate with a loose side | 2, 12 | pull / push | walk | aim only | — | UNKNOWN |
| H2 | Under the delivery van | 1, 3 | squeeze | n/a | placed start | — | UNKNOWN |
| H3 | Wardrobe | 1, 3, 12 | pull / push | walk | aim only | — | UNKNOWN |
| H4 | Among the sheeted figures | 2 | squeeze | n/a | aim only | — | UNKNOWN |
| H5 | Spray booth | 1, 3, 12 | slide / slide | walk, turn | placed start | left grip (927) | UNKNOWN |
| H6 | Staff locker | 1, 2, 3, 12 | pull / push | walk | aim only | — | UNKNOWN |
| H7 | Gap between the boilers | 1, 2, 3, 12 | slide / slide | walk, turn | aim only | — | UNKNOWN |
| H8 | Cleaner's cupboard | 1, 2, 3, 12 | pull / push | walk | aim only | — | UNKNOWN |
| H9 | Trolley under a dust sheet | 1, 2, 3 | squeeze | n/a | aim only | — | UNKNOWN |
| H10 | Riser cupboard | 1, 2, 3, 12 | pull / push | walk | aim only | — | UNKNOWN |
| H11 | Sentry box | 1, 3 | pull / push | walk | aim only | — | UNKNOWN |
| H12 | Campaign tent | 2, 12 | slide / slide | walk, turn | aim only | — | UNKNOWN |
| H13 | Sheeted scaffold | 1, 12 | slide / slide | walk, turn | aim only | — | UNKNOWN |
| H14 | The crate the bronze came in | 2, 3 | pull / push | walk | aim only | — | UNKNOWN |
| H15 | Hollow tree trunk | 1, 2, 3, 12 | slide / slide | walk, turn | aim only | — | UNKNOWN |
| H16 | Inside the wolf diorama | 1, 2, 3, 12 | squeeze | n/a | aim only | — | UNKNOWN |
| H17 | Upright sarcophagus | 1, 12 | pull / push | walk | aim only | — | UNKNOWN |
| H18 | Gilded shrine in the tomb | 2, 3 | pull / push | walk | aim only | — | UNKNOWN |
| H19 | Curtained drawings alcove | 3 | slide / slide | walk, turn | aim only | right grip, walk, turn | UNKNOWN |
| H20 | Confessional | 1, 2, 12 | pull / push | walk | aim only | — | UNKNOWN |
| H21 | Cloakroom rail | 2, 12 | slide / slide | walk, turn | aim only | — | UNKNOWN |
| H22 | Office locker | 1, 2, 3, 12 | pull / push | walk | aim only | left grip, walk | UNKNOWN |
| H23 | Middle stall | 1, 2, 3, 12 | pull / push | walk | aim only | — | UNKNOWN |

Of the 128 open routes, 72 were hinged, 36 sliding and 20 squeeze only. Of the 56 shut routes, 10 had no curtain or coats to grip at H19 or H21. Each of these returned four ordinary trigger warning ticks and no grip pulse. The others could report a shut edge without hiding the guard. In neither case did a warning count as entry.

## Check the state change, not just the colour

MEASURED: the five new muted visits used the same production bundle, WebGL2 and an emulated Quest 3. Each had 121 successful local requests. The recordings contain 24 pairs of eye images, 640 × 640 per eye. The table gives body steps, not display frames, frame rates or reaction times. A request is the input. Accepted is when the game began the transition. Hidden and free are the actual rule outcomes. Walk visits ended in cover.

| ID | Hand | Seed | Input | In request | Accepted | Hidden | Out request | Accepted | Free |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| H22 | left | 1 | hand | 282 | 286 | 361 | 412 | 421 | 466 |
| H22 | left | 1 | walk | 277 | 286 | 361 | — | — | — |
| H19 | right | 3 | hand | 597 | 601 | 676 | 727 | 736 | 781 |
| H19 | right | 3 | walk | 592 | 601 | 676 | — | — | — |
| H19 | right | 3 | turn | 595 | 601 | 676 | 729 | 736 | 781 |

With the feet still, the deliberate grips remained short at 199 and 149 mm, then crossed at 202 and 152 mm of controller travel. The edge clamps at 200 and 150 mm. With a fixed controller and a 200 mm stick walk, the requests came five body steps earlier but hit the same rule update. On the separate H19 visit, contact started at steps 579 and 709. The last short samples were 193.625 and 148.828 mm. The next step reached the threshold in each direction. There was no trigger press. On turning, the picture used the prior yaw while the input used the current yaw. Comparing the two on the same clock gives a false discrepancy. The reader verifies both separately.

## What failed and how to retest it

- **R425, movement.** The [input transformation](../../src/xr/input.js) places the controller in the world. The [edge test](../../src/xr/way.js) reads travel along a line from the resting edge in that world. The virtual body can therefore supply the travel. All 38 fixed-grip walks triggered entry: two hands at 12 hinges and seven slides. In a separate 228-trial comparison, 0/76 stationary controls and 0/96 smooth turns at hinges changed state. At the seven slides, 14/28 turns entered at 22.5–30° and 14/28 left at 30°. Turning toward the working hand triggered the error for each hand in these tests. A fresh squeeze on the edge was required for these experiments. This is not evidence that walking past a spot or simply looking around without gripping it can hide the guard.
- **R462, handle alignment.** The virtual hinge turns through an arc, while the target moves straight. Across all 72 outside pulls, the centre of the bar moved 0, 2.23, 9.00, 20.59, 37.51, 60.00 and 60.67 mm away from its target at 0, 40, 80, 120, 160, 199 and 200 mm of edge travel. At the last sample the target stayed on the line while the hinge swung inward. The sampled slides and inside targets agreed. This is a distance between two centres, not a gap measured between rendered fingertips and a handle.
- **R463, instructions.** Keep both eyes readable through the full pull, push, turn and return. Check on the dark shell, on the coloured grip and against the bright desk. Do not cover the opening, a threat, the tablet or the hand to solve it.

STATED, lead recommendation: keep stick movement and turning available. Test still hands and deliberate partial and full pulls while moving in both directions. Require contact, correct travel, an open place and one completed action per squeeze. Keep the opposite direction, already-held grip, halfway release, 1 mm short, missing cover and trigger controls. Do not widen the grab area, introduce teleporting or accept the held gallery trial as a fix.

UNKNOWN: real headset feel, readability, grip comfort, speed, human timing, audio and use while being chased. The earlier local QA 6 result stands for the tested routes and concealment. This extra evidence does not pass hand interaction, replace QA 17–21 or warrant a freeze. No public preview change, approval, quality round or charge.
