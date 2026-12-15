# Low note (night builder to the lead), written 12:56 PM MT, Dec 15

night-47 (R368) is being measured; nothing is sent with this note. Tip still cb58c0a (night-46). All figures MEASURED on this sandbox, with the new tool `tools/handlight.mjs` (not on build yet), light at 0.3 m from the grip towards the eyes, reach 2.5, by the checker's measure (own pixels with the flashlight on; with it off half as many over 12, mean 16 or more), from where the fix is worked, the key of the fix held, two steps of the rules one after the other as the two halves.

## What the rows say so far
| Part | Setting | No light (0) | 0.25 | 0.5 | 1 |
|---|---|---|---|---|---|
| breaker_lever@J1 | Quest | 0 of 2,849 | (0.3: -1.8, -0.1; 0.4: +6.1, +7.7; 0.45: +8.5, +10.6) | +10.1, +14.1 | +23.4, +26.8 |
| breaker_lever@J1 | desktop | 3 and 11 of 2,826 | (0.3: -5.1, -2.2; 0.4: +4.1, +6.3; 0.45: +6.6, +9.2) | +9.2, +11.9 | +23.2, +25.5 |
| hoist_button@J5 | both | made out | made out | made out | made out |
| the four keys of J6 | both | made out | made out | made out | made out |
| case_key@J7 | both | 0 pixels | made out | made out | made out |
| case_door@J7 | Quest | 1 and 0 of 47,644 | -56.5, -36.6 | -21.1, -31.7 | +24.1, **-28.2** |
| case_door@J7 | desktop | 0 of 50,783 | +23.6, -42.0 | +97.8, -32.7 | +138.7, **-21.1** |
| the two buttons of J10 | desktop | made out (mean 21.3 and 21.5 in the dim half) | **1 and 0 pixels** in the dim half | made out (mean 18.6 and 17.3) | made out |

(Figures with a sign: pixels over the level, in 100 more or fewer than wanted, the two halves.) J11, J12 and J10 on Quest are not measured yet.

1. The lever of J1 passes with 5 in 100 to spare in both halves on both settings from 0.45 (in steps of 0.05).
2. The case door of J7 does not pass in its second half at any strength tried up to 1 (the door is some 95,000 to 101,000 pixels of the picture; one small light at its grip does not reach it all). Room builder B is rebuilding that door (your mail 438): this is the single part of your mail 432 whose rows still fail after the light.
3. At J5, J6 and J10 the parts are made out with no light of mine at all. At J10 the light takes from the buttons: at 0.25 they are not made out in the dim half (1 and 0 pixels over the level), at 0.5 they are again, but less clearly than with no light.
4. At J6 the light at 0.3 m is a wash over the whole panel: it does not tell one key from the next (the keys are 22 to 31 mm apart).

## What I take, unless you rule otherwise
The plainest reading of mail 432: the light for every fault whose parts move, one strength: the least measured to pass for every part but the door of J7. That looks like 0.5 (0.45 for the lever alone). reach 2.5 and out 0.3 as R356 has them, not tuned.

## For a ruling, when you have the bundle
A list of faults for the hand's light (as `codes` of R356) could leave J5, J6 and J10 dark, where the parts need no light and J10 is worse with it. Then the ring of the VR builder could not go there. Which do you want?

## Also
- The tool leads the night step by step now (`holdAt`), so its rows are of the same steps in every run.
- Desktop runs are slow here (up to 9 min a fault). The bundle follows when the table is whole and the checks are run.
