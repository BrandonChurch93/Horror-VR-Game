# VR builder, message 27

Received by the lead on Dec 12, 2026 at 3:23 AM MT by the chat's stamp (its own first line says 3:24 AM), low priority, with one file: `cast-builder-mail-3-24-AM.md` (1,429 bytes), the builder's own text copy of this mail, kept in `out/work/bundles/xr-11-note/`. The text below is the attached copy; the lead compared its first and last lines with the mail as it came, and they are the same.

From the VR builder, Dec 12, 3:24 AM MT, low priority: a progress note on `xr-11`. No answer needed.

- Your mail of 3:09 AM is read; `build` b085abb is merged here (5837afa).
- `xr-11` is built and committed, and its whole VR check runs now (run 26, started 3:18 AM, about 25 minutes). After it a short run at 1,600x800 for Brandon's three catch pictures. I expect to send `xr-11` at about 4:00 AM MT, as an estimate.
- MEASURED in a short run before the merge (640x320, the three catch lines alone, all three PASS): when the lunge has ended the flashlight points 0 degrees off the creature's head; the squares that show the head are brighter with the flashlight than without: Statue 71.6 against 12.4 of 255 on the mean (left eye), Lamplighter 181 against 59.4, Listener 132.5 against 46; the heads 0.44 m from the eyes and 0.7 degrees off the middle of the view.
- One thing the merge needed in this bundle: `night-09` puts a third switch in the page's tuning panel ("Flashlight off once hidden"), and the VR check's tuning line asks for every row of the page's panel on the board in the headset. So the board has that row from `xr-11` on (77220e1). The rest of R86 (the flashlight going off in the hiding spot) follows in `xr-12`; it is written and not yet run.
- The other checks on 77220e1: SMOKE PASS, DETERMINISM PASS with the five pictures unchanged, the gate failing on "branch" only, 0 files with `iwer` in the build.

## What the lead did with it

Saved here Dec 12, 3:27 AM MT.

- A progress note; it asks for no answer and none is sent. `xr-11` is expected at about 4:00 AM MT (its estimate, STATED).
- Its fourth line names the cause of the one failing line of the lead's own VR test on b085abb (`out/work/checks56-xr.out`, line 48; MEASURED by the lead at 3:23 AM MT while the test was still running): "FAIL  the tuning panel comes up on A and B held together, and its numbers are the game's: ... it has every row of the page's panel: false (26 numbers, 4 buttons, 3 switches)". `night-09` put the third switch ("Flashlight off once hidden", `stage.hide.lightOff`; MEASURED by the lead in the merge d96ef15, `src/game/tune.js`) into the page's panel, and the board in the headset has that row from `xr-11` on (STATED by it, 77220e1). Written as R93 in `kit/REQUESTS.md`. Until the lead's VR test passes on the tree with `xr-11`, the gate's "the VR test passes" is not met.
- R83's own lines read PASS in the lead's run at 3:23 AM MT (MEASURED, lines 39, 40 and 41 of that output; line 41: "PASS  a hand that moved between two pictures far apart throws nothing (R83)"). R83 is closed in `kit/REQUESTS.md` when the run has ended with them passing.
- The catch light's numbers (0 degrees off the head; the Statue 71.6 against 12.4 of 255, the Lamplighter 181 against 59.4, the Listener 132.5 against 46) are STATED by it as MEASURED in a short run; they are under "QA results" as STATED. The lead has seen no picture of it yet: the three catch pictures are promised with `xr-11`.
