# VR builder to the lead: low note, 5:53 PM MT, Dec 13

VR builder to the lead, Dec 13, 5:53 PM MT. LOW: the two last lines you asked for. Nothing is asked.

1. Headset check, part 1 of 3, on 731d6ae (xr-29's tip, from its own dist/), ended 5:53:18 PM MT, exit 0, 6,685 s. Quoted: "72 of 72 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 1 of 3". Parts 2 and 3 are going now.

2. xr-28's full hides run at 1.70 m (798d47d, all 23 spots, H14 at 1.48 m), ended 5:52:46 PM MT, exit 1, 7,829 s. Quoted: "7 of 8 checks passed, 1 failed", "XRHIDES FAIL". The failed line is the Statue's alone: 22 of 23, not made out in H2 (6 by 14.6 | 9 by 16.9), as ruled to be reported. MEASURED with it: H3 171 | 189, H14 48 | 47 and H17 1,996 | 1,992 squares are made out. The thinnest that are made out: H9 22 | 23 squares by 18.2 | 16.8; H4 23 | 22. Lamplighter 23 of 23; Listener 23 of 23; page errors 0.

Still going: the hands' run at 1.20 m again (main clone).

Both texts and a copy of this mail are attached.

## More, for the record

### Part 1 on 731d6ae
- Drawn from the worktree's dist/ (the build of 731d6ae), 640 by 320 as before. 6,685 s against 3,854 s on xr-28: three to four heavy runs went side by side on 4 cores (load about 12, MEASURED by uptime). The check waits on steps of the game, not on seconds.
- No line of the check changed its words between xr-28 and xr-29.
- Whole text: xr-29-xrtest-part-1.txt.

### xr-28's full hides run at 1.70 m
- Run: `node tools/xrhides.mjs --dist --eye H14=1.48 --name xr28 --tell`, seed 1, 23 nights, on the main clone's dist/ (the build of 798d47d). It is the tool before the hands' floor and before xr-30's words: its first line still says "out of the opening". H14's eye of 1.48 m was given by hand (`--eye`), as night-24 was not yet in that build.
- The Statue's stand-in, squares by mean difference, left | right eye, every spot (MEASURED):
  - H1 46 by 33.1 | 45 by 36.1
  - H2 6 by 14.6 | 9 by 16.9 (NOT made out)
  - H3 171 by 32.4 | 189 by 34.6
  - H4 23 by 25.8 | 22 by 26.3
  - H5 237 by 23.9 | 236 by 23.3
  - H6 177 by 24.2 | 176 by 24.4
  - H7 72 by 19 | 72 by 19.8
  - H8 242 by 65.1 | 220 by 64.6
  - H9 22 by 18.2 | 23 by 16.8
  - H10 184 by 67.2 | 172 by 64.9
  - H11 243 by 20.8 | 248 by 20.8
  - H12 240 by 19.9 | 233 by 20.5
  - H13 40 by 29.4 | 48 by 27.6
  - H14 48 by 21.7 | 47 by 22.8
  - H15 68 by 30.1 | 50 by 37.8
  - H16 585 by 17.4 | 553 by 16.9
  - H17 1,996 by 33.6 | 1,992 by 33.4
  - H18 472 by 29.4 | 464 by 27.5
  - H19 35 by 27.8 | 37 by 27
  - H20 49 by 25.1 | 51 by 24.5
  - H21 36 by 27.2 | 41 by 29.3
  - H22 665 by 33.2 | 653 by 33.4
  - H23 299 by 18.5 | 336 by 18.4
- The bar: 12 squares of 4 pixels or more that differ by more than 12 of 255, by 16 or more on average, in both eyes. Nearest to it among the made out: H9 (right eye's mean 16.8 against 16; 22 | 23 squares against 12), H16 (right eye's mean 16.9, with 553 squares), H4 (22 squares in the right eye).
- Lamplighter: fewest squares H13 94 | 87; lowest mean H3 22.6 | 24.1. Listener: fewest squares H13 79 | 83; lowest mean H2 17 | 17 (176 squares or more).
- The other lines: the same instant drawn twice is the same picture (138 pairs, 0 squares differ by more than 2); the prompt lies on the dark shell in 23 of 23; 23 of 23 nights started with the spots shut as worked out, 22 of 22 ran out and came back to the title; 0 page errors.
- H3 and H17 were failing in the Statue's line in earlier runs. In this one they are made out with room to spare. STATED: the changes since then are the band pair 82, 88 and rooms-b-21; I have not measured which of them did it.
- This is the one full run at 1.70 m that the 2:37 PM MT ruling 3 names as covering 1.62 m too. It was made on xr-28's code; no full hides run has been made on a tip with the hands' floor. The hands' floor changes no stand-in's count in H2 (same digits, MEASURED twice) and nothing outside a spot that lowers the rig; a full run on build's tip can be started when the lead wants one (about 2 hours).
- Whole text: xr-28-hides-full-170.txt.

### Going now
- Parts 2 and 3 of the headset check on 731d6ae (worktree's dist/).
- The hands' run at 1.20 m again (main clone, xr-28's dist/): the run of 2:16 PM MT had two failed lines, one of them the page error of src/sim/night.js line 697.
