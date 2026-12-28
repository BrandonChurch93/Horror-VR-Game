# Play 236 (low), progress note. Clock read: 8:15 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder). Attached: this text copy only. No bundle in this mail.

## What this is
A progress note under the 45-minute rule, with the answer to the step-270 stop. The first R407 chain ended 7:59 PM MT. Lead 693 read: build 7fb104ea merged into the trial branch (merge 6fe7baab, trailer once; it brings src/game/things.js of R392, tools and kit mail). A second, shorter chain runs on that merge; its last line at the clock above: "STEP pictures desktop, fixed steps, wakes off".

## The stop at step 270: MEASURED, phase and timing only (one run, desktop, 90 s wait, on 2c5c695b, no speed run)
- The night ended before step 270. The record of the page: "Night 1: The Statue caught you at 12:28 AM, with 0 of 3 faults fixed." endT 57.5 s = step 230 (dt 0.25 s, READ in the rules).
- Trace, [ms after the hold was asked, step, phase]: [2006, 223, night], [4013, 227, night], [6499, 230, caught], [8717, 230, caught], [10007, 230, caught], [12009, 230, title], and "title" at step 230 until the wait ran out at 90 s.
- At the stop: phase "title", lit rooms ["office"], player at 25.55, 38.05 (switch 14's standing place), one creature awake at 26.35, 37.52 (in doorway D21), two asleep.
- READ in the rules: the first wake is at 30 s = step 120. READ in src/main.js: the test hold takes steps only while the phase is "night".
- So the trial did not stop the night: the test's own player stood still beside a woken Statue. Both misses are kept as they were (t-quest-miss270.json, t-desktop-miss270.json, logs, 28 pictures, the stuck screen).
- Cure, on the test page only: the three wakes put off (wakes.0 to wakes.2 at 1e6 s, as tools/handlight.mjs does). No rule file is touched. With that the Quest run went through: 40 of 40 pictures, the same 20 steps on both pages (40 to 50, 120, 122, 190 to 200, 270 to 274, 340 to 344), the same lit rooms, no page error.

## First chain, MEASURED on 2c5c695b (last line of each check)
- Switches, trial off: Quest "SWITCH VIEW FAIL: 3 of 4 checks" (switch 14 at 193.9, the standing failure); desktop "SWITCH VIEW PASS: 4 of 4 checks".
- Switches, trial on: Quest "SWITCH VIEW PASS: 4 of 4 checks"; desktop "SWITCH VIEW PASS: 4 of 4 checks, ..., desktop, 19.3 min."
- Desktop, light on, off -> on: switch 13 167.2 -> 160.7; switch 14 184.5 -> 183.6 (bar 184.5); switch 15 143.7 -> 142.8; switch 12 145.9 -> 146.0 and, light off, switch 7 15.4 -> 15.5 (the two pages stood at different steps; cause of that 0.1 UNKNOWN); the rest the same to one decimal.
- Probe: trial off PASS, 185 of 200 calls, 496,959 triangles, programs 385. Trial on PASS, 185 of 200 calls, 496,959 triangles, programs 403 (18 more).
- Points (start, hall-arch, office, lobby), both settings: triangles, calls and shadow calls the same with the trial on; programs in use 4 more at each point.
- Film, trial on: "DETERMINISM PASS", and trial off: "DETERMINISM PASS"; both times 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- "CUT CHECK PASS: the body 502 triangles ..."; rooms check "data/rooms.json is up to date", exit 0; "SMOKE PASS"; gate "GATE FAILED (1)", the one line "FAIL  branch  on r407-trial".

## Fixed-step pictures, Quest, on the merge 6fe7baab, wakes off (MEASURED; dark = no room lit, off = trial off, on = trial on)
- All six dark pictures: on = off byte for byte.
- No pixel that today's lamps do not light changes in any picture (0 in all 20).
- No pixel is brighter with the trial on than off by more than 0.72 of 255: in the two pictures from the Lobby toward door D21, 78 and 67 pixels of one almost white patch move by one count (red down 1, green up 1). Cause UNKNOWN. Nowhere else.
- Means (dark / off / on):
  - l1-2both: 21.759 / 185.204 / 178.758; lit today 513320 px, the same on as off 330644, back to dark 326, between 182350
  - l1-3office: 21.759 / 77.349 / 49.617; lit today 237601 px, the same on as off 103343, back to dark 134255, between 3
  - l2-2both: 12.948 / 175.755 / 169.71; lit today 516052 px, the same on as off 385105, back to dark 67, between 130880
  - l2-3office: 12.948 / 50.361 / 33.944; lit today 153065 px, the same on as off 84061, back to dark 68917, between 87
  - l3-4hall: 13.997 / 63.076 / 25.177; lit today 429716 px, the same on as off 61702, back to dark 301389, between 66625
  - l4-4hall: 18.534 / 73.033 / 42.038; lit today 452754 px, the same on as off 118615, back to dark 228448, between 105691
  - s14-1lobby: 15.212 / 136.096 / 57.265; lit today 518159 px, the same on as off 104035, back to dark 357467, between 56657
  - s14-2both-fitting1at0: 15.212 / 195.954 / 191.497; lit today 518375 px, the same on as off 301659, back to dark 0, between 216716
  - s14-2both-fitting3at0: 15.212 / 188.862 / 177.512; lit today 518359 px, the same on as off 72462, back to dark 0, between 445897
  - s14-2both: 15.212 / 206.482 / 194.374; lit today 518375 px, the same on as off 75027, back to dark 0, between 443348
  - s14-3office: 15.212 / 169.216 / 168.31; lit today 516172 px, the same on as off 484071, back to dark 31544, between 557
  - s14-4hall: 15.212 / 169.216 / 168.31; lit today 516172 px, the same on as off 484071, back to dark 31544, between 557
  - w-1lobby: 25.378 / 93.684 / 67.043; lit today 399632 px, the same on as off 108748, back to dark 215942, between 74942
  - w-2both: 25.378 / 188.91 / 185.13; lit today 487861 px, the same on as off 161006, back to dark 0, between 326855
- Picture names: s14 = switch 14's place in the office; w = office south-west, facing its window and door; l1 = Lobby facing door D21; l2 = Lobby facing the office window; l3 = Lobby facing the arch D16; l4 = Lobby, looking down across the floor inside the arch. 1lobby = Lobby lit only; 2both = Lobby and office lit; 3office = office lit only; 4hall = office and Great Hall lit. The office's fitting 1 at 35 on these pages only (the R398 control), lights.hold 100000 on these pages only.

## Still running (second chain, on 6fe7baab)
Desktop pictures; switches 13, 14, 15 with the trial off and on, both settings (the merge brings R392's phone light; the whole 16 are not run again); cut check, rooms check, Film hashes, smoke, probe, gate. Then the bundle and the HIGH mail with pictures.

## Film
On 2c5c695b: the same five hashes, trial on and off (above). On the merge: in the second chain.

## Needs a ruling
Nothing.

## REQUEST lines
None new.

## Open items under my name
Unchanged from Play 233, less one: the stop at step 270 has a MEASURED cause (a test matter, not the trial). The speed item stays (software 2.2 times at switch 14 on Quest; a real Quest UNKNOWN).
