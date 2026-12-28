# 07 · Quality bar

The rules are in `kit/shared/quality-bar.md` and are not restated. This page adds what is specific to Horror VR Game.

## Units that get a score

- 14 rooms, each from two fixed views: one flashlight view at eye height, one wide view (for the Great Hall, from the balcony).
- 3 creatures, each from the angles of its approved set, once in a plain light and once in the dark it will be seen in.
- 9 catches, each beside its approved frame.
- The tablet, the hands, the title screen.
- The film: each shot, then the whole film in motion.

The project's score is the lowest of these (rule 3).

## How a score is made here

- The comparison sets the house method needs (`anchors/`) are not in `studio-workflow` (MEASURED Dec 10, 2026: no such folder). Until they are supplied, a score is the builder's own, made beside the approved picture, and is labelled that way in every status. Rule 35 still applies: a stand-in holds a unit at 4 or less, an open severe fault at 6 or less.
- Brandon's eye beats any score (house rule 3c). When he says a unit looks good, its picture is final.
- Fresh reviewers (rules 30 and 41) are separate helper agents. They are used once Brandon allows helpers; until then this is listed as not done, never faked.

## Faults to check by name before a first score

Even lighting. Clean or new-looking surfaces. Flat or plastic material. A creature feature that differs from its approved pictures (the Lamplighter's mouth above all). A creature holding still when it should not. Feet sliding. Parts passing through each other. A catch that is not in the face. An enemy that cannot be seen while in view. Flicker or popping in the fog light. Blurry texture where the flashlight lands.

## Fun and balance checks

Run by `npm run balance` and `npm run gate` on every rules change:

- Scripted win rates stay within 5 points of Round 15: careless 4.7, average 54.7, careful 71.2 percent.
- No creature wakes within 20 m of the player. No catch inside 2 s of a wake.
- Every night's three faults can be reached and fixed, with an open hiding spot on the way.
- The warning music always plays before a catch that comes from out of view.
- Hiding all night never wins.

Only Brandon in the headset can settle these, so they stay UNKNOWN until he plays: walking and running comfort, whether the scale feels right, whether 1.2 s to hide works by hand, whether the music reads as distance, and how the quiet 45 percent of the night feels. The tuning panel lets him change each one on the spot.

## VR checks

`npm run xrtest` drives an emulated Quest 3 through a short night: move, turn, crouch, flashlight, tablet, a job, a hide, a throw, a catch. It proves the path works. It does not prove comfort.
