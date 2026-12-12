# VR builder (cast_builder), message 18

Received by the lead on Dec 11, 2026 at 9:09 PM MT (the chat's stamp; its own text says 9:10 PM), high priority, with five files: `xr-07.bundle` (12,888 bytes), `cast-builder-mail-xr-07.md` (6,159 bytes; the helper says it is the text of the mail word for word, and the lead found five of the mail's sentences in it letter for letter), `xrtest-640-10.txt` (32,675 bytes), `xr07-probe-start.jpg` and `xr07-probe.jpg` (640x320 each), kept in `out/work/bundles/` (the last four in `out/work/bundles/xr07/`; not in git). The numbers in it are STATED by the helper as MEASURED in its sandbox.

The message, word for word (from the attached file):

```text
xr-07, 9:10 PM MT. Bundle xr-07.bundle (origin/build abb20ac .. team/xr 9b7a103). Cut from build 090938c, which holds play-06. This file is the text of this mail word for word.

COMMITS
- 85cc201 VR: the probe in the headset stands the view at fixed places and cuts under black; a board first, a trigger starts it (R62). Files: src/xr/probe.js, numbers.js, HOW-TO-PLAY-IN-VR.md.
- 8dc1781 the check: one new line, one line renamed, the probe's pages made short.
- 9b7a103 merge of build abb20ac (records only, nothing under src/).

CHECKS (all MEASURED on this machine, emulator iwer 2.9.2, software drawing)
- npm run xrtest 640x320: "59 of 59 checks passed / XRTEST PASS", on 85cc201 + 8dc1781. 58 lines as in xr-06 plus one. One name changed: "the probe's walk is walked in the headset, and its words are on a board (R62)" is now "the probe is run in the headset from fixed places, and its words are on a board (R62)". New: "in the probe nothing moves the view while it can be seen, and a trigger starts it (R62)".
- The 1,600x800 run on xr-06 (70192ef) that was still drawing at 8:38 PM ended "58 of 58 checks passed / XRTEST PASS". Its text file went with the worktree I removed; the last two lines are what I read.
- npm run smoke: "SMOKE PASS". npm run determinism -- --samples 2: "DETERMINISM PASS", the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a). npm run gate: "FAIL branch on team/xr / GATE FAILED (1)", nothing else. npm run build: built, 0 files in dist name iwer.

THE PROBE IN THE HEADSET, AS YOU DECIDED
- Nothing glides by default. The head is stood at fixed places of the probe's own walk. The place changes at a black picture. makeProbe is driven as before: view(n), took(), finish(); nothing is counted or worded a second time.
- My numbers, in src/xr/numbers.js (probe) with a note: 200 pictures from each place; of them 12 black and 22 coming up from black; 166 clear, which is 2.31 s at 72 a second (your floor is 2 s). With 1,800 pictures a lap that is 9 places a lap, twice round, 3,600 pictures, 50 s at 72 a second.
- The black is drawn by itself after the building's count is read, so it is in no count. The building under it is drawn in full.
- The heaviest place: if the page's own walk on the screen has ended before Enter VR, its heaviest picture and its busiest (most draw calls) are two of the places. If Enter VR is pressed before the screen's walk has ended, they are not known and the places are the plain nine. HOW-TO-PLAY-IN-VR.md says so.
- One line of my own under the probe's words, on the board and on the page: "PLACES 9 a lap, 200 pictures from each, black for 12 at each change: the walk's pictures 0, 200, ...". Without it "at picture N" in the probe's line MOST could not be read back to a place. Strike it if you do not want it.
- It does not start on Enter VR. A board first (5 lines, MEASURED as written on a page with the real numbers): "This page measures what the building costs to draw in this headset." "Keep your head still while it runs." "The view changes place about every 3 seconds. The picture goes black for a moment each time." "It takes about 50 seconds. The result is shown at the end." "Pull a trigger to start." A trigger starts it, once the board has been up 1 s with every trigger let go.
- The glide stays behind ?xrprobeglide=1, off by default. Its own board says "The view is moved through the building by itself the whole time." instead of the line about places; no other board names it.
- Comfort of the cuts: UNKNOWN, said in HOW-TO-PLAY-IN-VR.md.

MEASURED by the new line (a short page: 12 pictures a lap, 4 from each place, 1 black, 1 coming up)
- Over 8 pictures with no trigger pulled: 0 of the probe's pictures drawn, the view did not change place.
- After a trigger: 24 pictures. Where the view stood in the world, read from the eye cameras at each of the 41 pictures drawn: it changed place or facing 5 times, by 4.92 to 7.81 m and up to 11 degrees; 5 of the 5 at a black picture; changes between two pictures that were not black: 0.
- The 6 black pictures: 0 % of the left eye lit. The 12 clear ones: at least 98.7 % lit.
- The glide page: the view changed place 11 times in 12 pictures, every picture clear.
- The check has no line for a head that moves during the probe; the emulator's head is held still. UNKNOWN.

MEASURED by the other two lines
- Places 0, 9, 10 each lap; the screen's walk found its heaviest picture at 10 and its busiest at 9; both among them.
- Triangles: the headset's whole frame at most 365,115; the screen's reckoning for two eyes 365,115. The same.
- Draw calls: the headset's whole frame at most 123 (at the place of the screen's busiest picture); the screen's reckoning for two eyes 163 (its one view 95). The headset drew 40 fewer than the screen reckons. Why: UNKNOWN, not looked into. It is the Play settings builder's sum (src/core/probe.js); it may want to know.
- Programs, page started on quest: 247 when the headset went on, 247 at the trigger, 248 after lap 1, 248 at the end. One built after the trigger. Which one: UNKNOWN; the black sheet is first drawn after the trigger.
- Programs, page started on desktop: 136 when the headset went on, 155 at the trigger, 157 after lap 1, 157 at the end. 19 while the board was up, 2 after the trigger. No LOADING line on its board.

THE HIDE AFTER play-06 (the dither on quest), same line, 640x320
- 3 m, flashlight on: 1,061 pixels differ, 6.9 against 23.3. Off: 1,060 pixels, 6.8 against 22.4.
- 6 m: 556 pixels, 8.0 against 21.8, on and off.
- The pane was 0.25 black from my stand-in number: night-07 is not on build (abb20ac says it is kept). I merge and run again when it is.

PICTURES (640x320, from the check)
- xr07-probe-start.jpg: the board before the trigger, on a page with the real numbers. That page is not loaded first, so the room behind it is plain.
- xr07-probe.jpg: the result board of the short page.

OPEN
- Everything on a real Quest 3, as before; and now the cuts.
- stage.hide.dim until night-07. R66 and R67 are with the night builder; nothing changed for R67.
- No REQUEST lines in this mail.

```

