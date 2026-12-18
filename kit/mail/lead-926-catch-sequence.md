# Lead 926 · Dec 18, 2026 · Nine losses, three lunges

For Night and Sound, with the same views for the creature and VR checks. **QA 15 fails on [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61).** R447 is open. This is a test and a retest brief, not a game change or a new assignment.

MEASURED: all nine nights ended in the right order. Each started at the Security office, reached a catch, went fully black and returned to the title with the right creature, night number, time and count of repairs. The player can restart. What the player sees at impact is still a smooth shape, not one of the nine approved catches. The three pictures in each approved set are three targets, not three consecutive frames of a single attack.

## What to keep and what to change

- **Statue, picture 650.** The dark figure is visible against the gridded light on the court floor. At the lunge a large yellow oval takes over the screen. C1 needs the reach of the long hands, C2 the tilted bronze mask and C3 the hollow sockets and open rows of needles. Use those differences to stage the three catches. Do not lose the hands from all three or fill the view with the smooth underside of the head. Keep the rule that it only advances during the dark intervals of the catch. The separate wake and pursuit failures R443/R444 are still open.
- **Lamplighter, 651.** The bulb is easy to find on the approach between the crates. In the close view neither the bulb nor an open throat reads. Keep the neck entering ahead of the body in C4, the angle and foreground bulb in C5 and the full scream in C6. Check the gap of the jaw in head coordinates against the hanging mouth in M47-A. Turning the head is not opening the mouth.
- **Listener, 652.** The stand-in is low and partly behind a crate in Storage. The close view cuts off the ears. There is a dark red strip below the head, but the rig in `src/creatures/standins.js` has a mouth block on a moving jaw and no tongue. C7 calls for the overhead approach, C8 for the reaching claws and C9 for the split mouth with the tongue coming forward. Check that the player can see the jaw open. A moving joint alone does not deliver that.
- **Night nine, 653.** Keep the cut and return. The light block on the Lamplighter just before the cut is not a change to a different catch. The separate black panel is a sampled browser page, not black added in an edit. The title is from that same uninterrupted visit.

## What actually repeated

MEASURED on the compiled game in one flat browser page with Quest graphics. Enter started each night. The starting seed was 4; the game selected the subsequent seeds and their wake orders. Inputs were scripted, not hand play. The player walked or ran to the rooms; no actor placement, teleports, instant wakes, catch injection or altered timings. Each group used one approach so the camera move would not be mistaken for a variant.

| Stand-in | Seeds | Route from office | Caught, game seconds | Approved targets | Different motions, CPU / browser |
| --- | --- | --- | ---: | --- | ---: |
| Statue | 5, 8, 9 | 12.6 m to Sculpture court | 56.25 | C1, C2, C3 | 1 / 1 |
| Lamplighter | 7, 11, 12 | 55.2 m to Loading dock | 56.50 | C4, C5, C6 | 1 / 1 |
| Listener | 4, 6, 10 | 59.9 m to Storage, including the retreat | 55.50 | C7, C8, C9 | 1 / 1 |

This is not inferred from the JPEGs. The paths agree between the game and the offline session for 30,294 body inputs and 2,028 rules batches. There is one path from `endNight` through `lunge` in `src/game/game.js` for each species, with the extra light pulses for the Statue. The selection passed to `src/creatures/standins.js` identifies a creature, not a C-number. The game uses position, pose, time and lighting to draw the lunge, with no selection between the three approved catches. In the matched approaches each trio gives identical movement signatures. That is not a claim that every possible approach or every whole picture is identical.

Across the 84 mid-step samples per night before black, the Lamplighter had 84 different head orientations but **one** transform of the jaw relative to the head, including the rest comparison. Its jaw is the tilted box on the last neck joint. The Listener gave 79 relative transforms including rest, a moving control. The Statue has no separate mouth on the stand-in. The 756 CPU samples are not 756 browser frames.

## Framing and detail

MEASURED in 171 browser checkpoints, 99 of them during the visible lunge. At those 99 the drawn root and part transforms, camera, head pivot, light state and expected lunge agree with the offline replay. The head is submitted for drawing. At full extension in the samples, each pivot projects inside the picture and no tested head vertex enters the near plane. That is not the same as framing the face. At the close-ups the projected head extends past the top and bottom of every view and also past the right edge for the Statue.

| Picture | Seed, offset | Centre distance | Projected pivot, pixels | Red at 255 of 6,400 | Largest neighbouring difference, out of 255 |
| --- | --- | ---: | ---: | ---: | ---: |
| 650 | 5, +53 | 44.38 cm | 682, 333 | 6,393 | 0.5364 |
| 651 | 7, +27 | 44.11 cm | 648, 400 | 6,394 | 0.4113 |
| 652 | 4, +27 | 44.14 cm | 653, 400 | 6,392 | 0.3797 |
| 653 before black | 12, +83 | 46.31 cm | 676, 347 | 6,370 | 7.6349 |

These are composed page samples, not an object mask. In each 80 × 80 patch centred at the projected pivot, **zero** pixels were white in all channels. None of the 760 neighbouring pairs of 4 × 4 squares differed by more than 8/255 in mean brightness. At the screen centre instead of the head centre the three approaches gave 88, 32 and 135 such differences respectively; their close-ups gave zero. The late view in 653 gave 19 at screen centre, the following black sample zero and the restored title 142. Retain the distinction between the two centres. A warm red channel at its limit and a featureless face can coexist. No material or exposure change has been tested.

On entry the Statue pivot projects above the view at offsets 12 and 18. The Lamplighter pivot starts below it at offset 0; its distance increases from 0.336 to 0.515 m by offset 6 as it backs away before extending. At these sampled offsets the head bounds still overlap the image. Do not call a creature invisible on that evidence alone. The earlier [lead 922 normal-speed two-eye check](lead-922-statue-light.md) remains separate. Neither the flat captures nor the earlier emulation measures real headset comfort.

## Cue, cut and restart

MEASURED: the session emits one scream and one delayed hit per catch. Replaying those requests through the normal `PLAY` table with a logging sink schedules the scream at +0.04 s and the hit at +0.82 s for the Statue or +0.40 s for the other two. First full extension in the mid-step samples is at offset 49 or 24 respectively. There are three planned takes per creature but a single `creature.<who>.scream` key per species and a shared `catch.hit`. The browser was muted. No new sample or paid call. **UNKNOWN:** actual output, sync at the speakers and whether a player hears the warning or scream.

At 60 body steps per second, each checkpoint reads the display halfway through a step. Offset 83 is still visible. At 84 the displayed picture is black at 84.5 steps even though the discrete flag at exactly 84 is still false. The flag is true at 85. Each composed page at 84, 85 and 179 had all 921,600 pixels black. At 180 the title allows a click, not a key; at 181 the key is available. Eight further Enter presses actually started the next nights. The ninth return was checked without starting a tenth. No assumption about every unsampled pixel between checkpoints.

## R447 retest

Keep the old study and its strict failure. On an owner revision, add the chosen catch ID to the replay evidence and carry it through the pose, cue and result; keep the same outcome for a repeated seed and input. Prove three reachable IDs **and** three meaningfully different moves per creature. A seed change, camera shake, crop or a new sound key alone is not a new catch. Use the same view with the final head, actual resting jaw and open jaw. Inspect the important features against each C-frame, in the dark and at impact, on the flat player and in both eyes. Recheck eye clearance, the blackout, title and a fresh input. Use the existing unpaid path until there is a budget; a logged request cannot certify a real scream.

Run the baseline from [FLOWS.md](../../FLOWS.md), “Nine consecutive catches”. The negative controls change temporary evidence, never the game. Strict exit 2 is the preserved failure, not a failed capture. Do not use the baseline reader as a test of an unpinned future game or count this as a quality score.
