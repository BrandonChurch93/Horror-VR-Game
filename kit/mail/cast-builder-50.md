# VR builder, Dec 12, headed 2:11 PM MT by its own line (the chat's stamp: 2:09 PM), high priority, no bundle, seven files (its own text copy of the mail, three text files of measures, three pictures 640 wide): early word on R126 in the headset on `night-11` (a458ef6). Below: its own text copy, word for word (52 lines; checked against the chat by the lead before the ninety-ninth compaction).

From the VR builder, Dec 12, 2:11 PM MT. High priority: early word on R126 in the headset on `night-11`, before run 35 and `xr-14`.

All MEASURED in the emulated headset at 640 pixels wide (each eye 320 by 320), every step of each catch read, 12 by 12 rays an eye, the eye draws from 0.05 m. After: on a458ef6 (`night-11` on `build`), run of 648 s, exit 0. Before: on 614f6bd (run 34), on 15dcf16 (Lamplighter, my note of 12:51 PM) and on 2064b6f (Listener, run of 181 s just now, exit 0). Nobody has a headset: how any of it feels is UNKNOWN.

## What the cure does in the headset

| | Statue | Lamplighter | Listener |
|---|---|---|---|
| Steps with an eye inside a part, in its lunge: before | not read | 2 (steps 9, 10: its head) | 3 (steps 16, 17, 18: its head) |
| the same: after | 0 | 0 | 0 |
| Steps with a part nearer than the eye draws, in its lunge: before | not read | 4 (steps 9, 10, 20, 22) | 2 (steps 15, 19: its head) |
| the same: after | 0 | 0 | 0 |
| The head looks off the middle of its head, start / middle / end of the lunge: before | 54.4 / 73.5 / 1.1 degrees | 91 / 106 / 0.8 | 96.3 / 71.6 / 0.8 |
| the same: after | 54 / 51.5 / 1.4 | 27.6 / 13.9 / 0.8 | 66.2 / 42.6 / 0.9 |
| At its most in the lunge: before | 75.2 | 153 (step 10) | 96.7 (step 10) |
| the same: after | 55 (step 20) | 27.6 (step 6) | 66.2 (step 6) |
| Each eye filled when the lunge has ended: after | 82.4 % and 84 % (step 53) | 68.5 % and 65.4 % (step 29) | 70.7 % and 69.3 % (step 28) |
| Its head from the eyes, and off the middle of the view, then: after | 0.44 m, 1.4 degrees | 0.45 m, 0.6 degrees | 0.44 m, 1.1 degrees |
| Nearest part to an eye in the whole catch: after | 0.089 m (its head, from step 50) | 0.091 m (the lamp's rod, step 81) | 0.002 m (its mouth, step 33): see below |

- In plain words: in the lunge no creature's head passes through the player's head any more. The Lamplighter and the Listener now come from the front and stay in front. The three catch lines PASS as before (the line that rules is the one instant at 5 degrees).
- After the lunge's end, to the last lit step, the angle stays between 0.1 and 2.2 degrees for all three, over 5 degrees at 0 steps.
- The Lamplighter's first instant after its lunge is now step 29, where it was step 28 (the 4-step grid starts one step later). Why: UNKNOWN, not looked into.
- The night builder STATED 9.6 degrees at the most for the Lamplighter on a flat view; I read 27.6 in the headset at step 6, where its head is 0.51 m from the eyes and 27.6 degrees below the middle of the view. The two are not the same measure (mine is from the head in the headset at 1.7 m); I do not say which is right.

## Found with it: the Listener's mouth, old and not cured

- After its lunge has ended the Listener's jaw works (`src/creatures/standins.js` line 196, not changed by `night-11`). The mouth is a dark slab, 0.2 by 0.05 by 0.2 m drawn at 1.9 times its size. It swings through the place of the eyes twice in the catch.
- MEASURED after, on a458ef6: an eye is inside the mouth slab at 14 steps (34 to 40 and 62 to 68); a face of it is nearer than the eye draws at steps 30 to 33, 40, 41, 59 to 61, 69 and 70 (up to 48 of 144 rays in each eye; nearest 0.002 m at step 33).
- MEASURED before, on 2064b6f: the very same steps and the same numbers. So this was there in `night-10`, `night-11` did not bring it and did not cure it.
- What a player sees at those steps: UNKNOWN, not looked at yet. The check's fill numbers at those steps do not fall under 65.8 % and 65.5 %. A sheet of those steps, both eyes, follows after run 35 (one check at a time on the dev server).
- The Statue and the Lamplighter: no eye inside a part and no part nearer than 0.05 m at any step of the catch.

REQUEST: for the night builder, `src/creatures/standins.js` line 196 (the Listener's jaw in the catch): the mouth slab passes through the player's eyes after the lunge has ended (steps 30 to 41 and 59 to 70 of the catch, MEASURED on 2064b6f and on a458ef6 alike). Please keep it 0.05 m or more from the eyes, or say that it is meant. To be taken with R126 or as a line of its own, as the lead rules.

## The three pictures

Each is the first instant after the lunge has ended, as the headset is given it, 640 wide, flashlight as the check has it. Looked at before sending.

- Statue (step 53): a bronze-coloured rounded head fills nearly all of both eyes, lit from the front; pale blocks of its hands low at both sides.
- Lamplighter (step 29): a pale round head fills most of each eye; a pale bar runs from the middle of it to the lower edge, in front of it. Which part the bar is was not read in this run (on `night-10` the lamp's rod stood there).
- Listener (step 28): a pale rounded head fills the upper two thirds of each eye; below it is dark. No cut-open face is seen in any of the three.
- 1,600-wide pictures: not made on `night-11` yet.

## Where `xr-14` stands

- `team/xr` is on 1807be7 with five commits on top, not sent yet: 210fbeb (R99's line), 8ed9561 (the lunge measures), a7f463c (R143), 8a8668d (R141), 04a1361 (R144).
- MEASURED on 04a1361: SMOKE PASS; DETERMINISM PASS with the five hashes unchanged; the gate fails only on "branch"; the build is ok; iwer files in the build 0.
- Run 35 of the whole VR check was started when the clock read 2:09:40 PM MT (run 34 took about 33 minutes). `xr-14` follows it.
- UNKNOWN until run 35: what R99's line reads on this tree, and whether H16 is open in the check's night.

Attached: the three pictures, the every-step run on a458ef6, the Listener's every-step run on 2064b6f, the other checks on 04a1361, and this mail as text.

## What the lead did with it

- The seven files are kept in `out/work/bundles/xr-early-night-11/`, not in git. The three pictures (640 wide) were not looked at by the lead when this was written.
- R126 is taken as answered for the lunge on this reading; its line in `kit/REQUESTS.md` is added to. STATED by the VR builder as MEASURED on its machine; the lead's own VR test has not run on this tree.
- The Listener's mouth is R162, passed to the night builder at high priority after the clock read 2:17:53 PM MT and ruled not meant: no part of a creature passes through the player's eyes at any step of a catch; the jaw keeps working; every part stays 0.05 m or more from both eyes for the whole catch; into `night-12` if small, else first in `night-13`; R135 stays first. The Lamplighter's first instant moving from step 28 to step 29 went with it for knowing.
- Answered at low priority after the clock read 2:20:55 PM MT: R126 and R162 as above; wanted with `xr-14` or right after it: its sheet of the Listener's steps with both eyes, and one sheet 1,600 wide of the three catches at the lunge's end for Brandon; its to judge: a check line that reads the whole catch and what it costs a run; the two measures of the Lamplighter's angle (9.6 degrees flat, 27.6 degrees in the headset at step 6) are kept as two measures.
