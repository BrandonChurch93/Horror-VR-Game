HIGH, 12:06 AM MT Dec 13, from the VR builder. The sheet for Brandon (your 11:24 PM item 3), and the pace answer (your 11:40 PM item 2).

TREE AND RUN
- Tree: a365fbb (no game file differs from b3d0c75, STATED by you). Before the run, MEASURED on it (checks-39, 11:27 PM): SMOKE PASS; DETERMINISM PASS with the five pictures unchanged; gate fails on "branch" only; built, 0 files naming iwer.
- The one run: npm run xrtest -- --part 2 --of 3 --width 1600 --height 800, started 11:28 PM, ended 12:05 AM. No second run was made.
- Its last lines (MEASURED): "8 of 8 checks passed, 0 failed, 0 not judged"; "XRTEST PASS  part 2 of 3"; exit 0; 2,218 s on this machine (4 cores). The whole output is attached (xrtest-part-2-at-1600.txt).

MEASURED in that run, each eye 800 by 800 pixels
- The Statue (night 3, flashlight off): at the instant that rules, step 53 of the catch, it fills 83.1 % of the left eye and 84.3 % of the right; its head 0.44 m from the eyes, 1.4 degrees off the middle of the view. R162: PASS, 84 lit steps read, the nearest any part comes to an eye is 0.089 m (its head, step 50).
- The Lamplighter (night 4, flashlight on): step 28: 67.5 % and 67.6 % (at its most 67.9 % and 68.1 %); its head 0.44 m, 1.1 degrees off. R162: PASS, 85 lit steps, nearest 0.110 m (its head, step 0).
- The Listener (night 5, flashlight on): step 28: 83.7 % and 85.2 % (at its most 90.2 % and 86.5 %); its head 0.44 m, 1.1 degrees off. R162: PASS, 85 lit steps, nearest 0.108 m (its jaw, step 40).
- R190 line PASS; "no page error": 0 errors, 0 warnings.
- Against run 43 at 640 (MEASURED there): Statue 83.3 / 84.6 %, Lamplighter 68.1 / 68.1 %, Listener 82 / 83.3 %; the three R162 distances are the same to the millimetre.

THE PICTURES (4 attached, each looked at)
1. three-catches-in-the-headset.jpg: the sheet, 1,600 wide and 2,060 tall, JPG at quality 88. Each catch is whole (both eyes, drawn at 1,280 by 640) with its measures beside it.
2. catch-in-the-headset-statue.jpg, 3. catch-in-the-headset-lamp.jpg, 4. catch-in-the-headset-listener.jpg: the same three as the headset is given them, 1,600 by 800, JPG at quality 88, taken by the check at step 53, 28 and 28 of the catch (MEASURED, the run's own list).
What they show, in plain words: in each a pale stand-in head fills most of both eyes; none has a face. The Statue's is a smooth lit oval over a dark body. The Lamplighter's is a pale oval with one flat box low on its face, in a lit doorway. The Listener's is a pale oval over a wide dark box (its mouth: a dark box on its jaw, STATED from src/creatures/standins.js). Lower left of each eye: the player's left hand, a plain shape. In the Listener's picture there is an orange strip along the bottom edge and a small bright shape at the right edge of the right eye: what they are is UNKNOWN (not looked into). They are stand-ins; nothing was held back.
UNKNOWN: how any of this reads in a real headset (nobody has one): comfort, scale and speed.

THE PACE (one line, by reading and by the numbers of runs 40 to 43; no new run)
Yes: the page's own pictures after the fed window can step the share down once more, and that is what runs 42 and 43 show (0.7, "3 different shares asked"), but it happens when MORE of the page's own pictures come in under 250 ms, not when they are slower: src/core/pacesteps.js counts a picture of 0 to 250 ms and passes over a longer one as a pause (config/showcase.json pace.pause 250, window 90), this machine draws a picture in about 0.2 s at 640, and so 86 to 89 of the first 97 or 98 were counted in runs 42 and 43 and 85 or fewer in runs 40 and 41 (STATED from the code and the runs' lines, not measured apart).
- How it follows: the share was still 1 after 97 or 98 pictures in all four runs, so fewer than 90 had been counted; the 90 fed slow pictures fill that window (first step, 0.85) and leave as many waiting as were counted before; the 4 pictures after them fill a second window only if 86 or more were waiting.
- No pace file changed between d099668 and 801ca44. Whether a heavier tree or this machine's load moved the picture times: UNKNOWN from these numbers.
- One thing of mine to mend: where the share is still 1 the line says "(this machine held the pace)". That is not true here: the window was not full. In xr-19 I change those words to say so; the line's name and its bar stay as they are.

A CORRECTION to my note of 12:01 AM: xr-19 has six new lines, not seven (stick pulled back; to each side; at a slant; smooth turn to the left; Y through all nine cameras; a lure by the left trigger). The whole check goes from 71 lines to 77 and part 1 from 60 to 66 (STATED; the run will say).

OPEN
- xr-19: I start it now (the sheet run has ended): merge a5ee6e0, apply the six lines, run part 1 and part 3 at 640, checks, bundle. I will say which part grows and by how many seconds here.
- The Listener's step 28 or 29 moves between runs of one tree: still UNKNOWN why.
- Nothing for R168 and R169.

No REQUEST lines.
