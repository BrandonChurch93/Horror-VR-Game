# xr-33, from the VR builder to the lead, 2:09 AM MT, Dec 14

## The mail as sent (198 words)

xr-33 (2:09 AM MT): the whole hides run's rows, xrtest's three parts, a sheet cure.

Tip e74c2ee on build 394bc3a, bundle attached. One commit of mine: e74c2ee, tools/xrhides.mjs alone, the sheet's small print no longer cut. The rest: five merges of build.

full33, ended by itself 1:55:36 AM, on 34ed387 (game of a5a9fa5): "8 of 8 checks passed, 0 failed", "XRHIDES PASS", exit 0. MEASURED: 69 of 69 cells made out.

Anew, each "8 of 8 checks passed, 0 failed": H8, H9, H10 on 32afd8d; H5 on 17502ad; H19, H20 on 394bc3a. 18 of 18 cells made out. Statue's lesser eye: H9 126 (was 22), H19 243 (was 35), H20 49 (unchanged).

xrtest on 32afd8d's tree, each exit 0: "73 of 73 checks passed, 0 failed, 0 not judged"; "8 of 8 checks passed, 0 failed, 0 not judged"; "4 of 4 checks passed, 0 failed, 0 not judged".

Hands r274-3: "6 of 6 checks passed, 0 failed".

Checks on e74c2ee: "SMOKE PASS"; "DETERMINISM PASS", the five of 394bc3a; "GATE FAILED (1)", branch alone.

Open: in H22's view a flat bright band lies low in the Office (picture); what it is: UNKNOWN.

No REQUEST. Nothing needs a ruling.

## What is sent

- `xr-33.bundle` (made with `git bundle create xr-33.bundle origin/build..team/xr`, verified; it needs build 394bc3a). Tip **e74c2ee**.
- `xr-hides-full33-table.txt`: the 23 rows of the whole run, beside the rows on 606cd11 and the rows run anew on newer builds.
- `hides-whole-run-full33-34ed387.jpg`: the sheet of the whole run (1,600 by 1,994), as the run made it.
- `hides-anew-on-newer-builds-h5-h8-h9-h10-h19-h20.jpg`: the three small sheets of the spots run anew, one over the other (1,600 by 1,350).
- `h22-office-locker-bright-band-full33.jpg`: both eyes from inside H22 in the whole run (1,600 by 800).

## The commits in the bundle (each with the trailer once, MEASURED)

| commit | what it does |
|---|---|
| b6a79a0 | merge of build e3980aa |
| be75025 | merge of build 687c1ab |
| 12be2e9 | merge of build 32afd8d (no file moved: the tree was already the same) |
| 05f6851 | merge of build 17502ad |
| f5e3ad2 | merge of build 394bc3a |
| e74c2ee | mine: `tools/xrhides.mjs` alone, 4 lines in, 3 out. The sheet's small print stood on two lines and the second ran over the sheet's width, so it was cut with a dot row. It now stands on three lines and the top band grows with them. No check line and no measure changes. |

MEASURED: `git diff origin/build team/xr` names one file, `tools/xrhides.mjs`. Nothing under `src/`, `data/`, `config/` or `public/` differs from build 394bc3a.

The cure was tried by one run of H5 on the dist of f5e3ad2 (ended 2:01:10 AM, 191 s): "8 of 8 checks passed, 0 failed", "XRHIDES PASS", exit 0; the same numbers for H5 as the run before it (lesser eye: Statue 253 by 27.6, Lamplighter 223 by 35.8, Listener 298 by 28.7); the sheet's top looked at: three lines, none cut.

## The whole hides run, full33 (MEASURED)

- Drawn from the dist of 34ed387 (xr-32's tip: the game of build a5a9fa5 with the cure for the prompt). The head 1.70 m, seed 1, 23 nights. Started 11:28 PM, ended by itself 1:55:36 AM, 8,854 s, exit 0.
- Last lines: "8 of 8 checks passed, 0 failed" and "XRHIDES PASS".
- 23 of 23 spots got into; the Statue, the Lamplighter and the Listener made out in 23 of 23 each (69 of 69 cells); the prompt 23 of 23; 23 of 23 nights started, 22 of 22 ran out; 0 page errors; 138 pairs drawn twice, 0 squares differ.
- The least: Statue H9 22 by 18.2, H19 35 by 27.8, H21 36 by 27.2; Lamplighter H2 87 by 22.2; Listener H2 65 by 17.3.
- Against the rows on 606cd11 (made in two parts): H1, H2, H3, H4, H13, H17 and H18 differ; the other 16 spots are the same to the digit. All in the table.
- Its sheet has the flaw that e74c2ee cures: the second line of small print is cut. The pictures and numbers on it are whole. I did not run the 2.5 hours again for that.

## The spots run anew on newer builds (MEASURED; left eye | right eye; squares by mean difference of 255)

Each run: "8 of 8 checks passed, 0 failed", "XRHIDES PASS", exit 0, the head 1.70 m, seed 1, dist.

| spot | on the tree of | Statue | Lamplighter | Listener | before (full33) |
|---|---|---|---|---|---|
| H8 | 32afd8d | 376 by 47.8 \| 360 by 45.8 | 136 by 46.1 \| 129 by 47.4 | 219 by 37.4 \| 222 by 36.7 | 243 by 64.9 \| 220 by 64.6; 275 by 30.1 \| 274 by 29.9; 295 by 36.4 \| 291 by 36.5 |
| H9 (eye 1 m) | 32afd8d | 126 by 17 \| 134 by 16.8 | 185 by 38 \| 185 by 37.8 | 148 by 35.7 \| 144 by 36.4 | 22 by 18.2 \| 23 by 16.8; 277 by 31.5 \| 277 by 31.5; 273 by 25.4 \| 271 by 25.5 |
| H10 | 32afd8d | 186 by 66.6 \| 172 by 64.9 | 276 by 31.3 \| 285 by 30.8 | 283 by 32.3 \| 279 by 32.4 | the same |
| H5 | 17502ad | 256 by 28 \| 253 by 27.6 | 228 by 35.8 \| 223 by 35.8 | 306 by 28.3 \| 298 by 28.7 | 237 by 23.9 \| 236 by 23.3; 175 by 40.8 \| 170 by 41.1; 198 by 31.9 \| 195 by 32.3 |
| H19 | 394bc3a | 245 by 23.2 \| 243 by 23.5 | 154 by 43.3 \| 157 by 42.9 | 226 by 31.1 \| 207 by 32.8 | 35 by 27.8 \| 37 by 27; 280 by 30.3 \| 279 by 30.5; 283 by 33.9 \| 286 by 33.8 |
| H20 | 394bc3a | 49 by 25.1 \| 51 by 24.5 | 214 by 47.5 \| 208 by 48 | 254 by 42.6 \| 251 by 43 | 49 by 25.1 \| 51 by 24.5; 267 by 40.8 \| 260 by 41; 296 by 39.1 \| 299 by 38.9 |

- Ended: H8, H9, H10 at 12:26:12 AM (1,131 s); H5 at 1:31:31 AM (280 s); H19, H20 at 1:56:38 AM (1,049 s).
- H9's Statue, the least of the whole run, went from 22 to 126 squares in the lesser eye; H19's from 35 to 243.
- H20: the two new night lights moved the Lamplighter and the Listener; the Statue's numbers are the same to the digit (49 by 25.1 | 51 by 24.5; it stands 3 m off, 25 degrees off the middle). Made out, but now among the least.
- With these rows in place of the old ones, the Statue's least three are H21 36 by 27.2, H2 39 by 18.7 and H20 49 by 25.1.
- H19 and H20 ran on 394bc3a, where the room's fold (play-42) is not on build yet. STATED by you: a fold moves no pixel. I take the rows as standing unless you say otherwise.

## xrtest on the merged tip, all three parts (MEASURED)

- Part 1, dist of be75025 (the tree of build 32afd8d): "73 of 73 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 1 of 3", exit 0, 6,068 s, ended 2:07:20 AM.
- Part 2, dist of 12be2e9 (the same tree): "8 of 8 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 2 of 3", exit 0, 1,493 s, ended 1:05:31 AM.
- Part 3, the same dist: "4 of 4 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 3 of 3", exit 0, 841 s, ended 1:19:32 AM.
- Together 85 of 85 lines. The three parts ran on the tree of 32afd8d, as asked. They were not run again on 394bc3a: since then build took rooms' lights and folds and no file of `src/xr/`.

## The hands at 1.20 m, R274 (MEASURED)

- r274-2, ended 12:11:40 AM, 1,559 s; r274-3, ended 12:39:36 AM, 1,676 s. Both on 34ed387 with `--hides --breakall --eye H14=1.48`: "6 of 6 checks passed, 0 failed", "XRHANDS PASS", exit 0; 12 of 12 faults broken; 0 page errors.
- Four of four such runs are clean (runs 1 and 4 on the game of 042cec7).

## The other checks, on e74c2ee (ended 2:06:31 AM, 289 s)

- smoke: "SMOKE PASS".
- determinism, 2 samples: "DETERMINISM PASS" with 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (frames 0, 45, 123, 240, 359): the five of build 394bc3a.
- gate: "FAIL  branch  on team/xr", "GATE FAILED (1)"; the other five lines are passes.
- build: good; 0 files of the emulator in `dist/`.
- Also on f5e3ad2 (ended 1:39:09 AM) and on 05f6851 (ended 1:26:51 AM): the same last lines.

## Open

1. **The bright band in H22's view (the Office; not mine).** MEASURED in the picture: a flat band of one colour (about 160, 175, 182 of 255; it varies by 3 at most), 34 pixels tall of 800, from the stand-in's legs to the right edge of each eye, a little under the middle. The stand-in's legs cover its left end (it begins at pixel 423 behind the Statue's, 425 the Lamplighter's, 438 the Listener's), so it lies in the room, farther than 3 m from the locker. It is in every run I still have (xr28, full31, full32b, full33). What it is: UNKNOWN; I did not find it in the room's data and did not go further, the room not being mine.
2. H20's Statue at 49 squares, unchanged by the new lights (above).
3. Still with you: the slant of the prompt's words (the board stays flat); H11's bright wall; H3's Statue at (15, 5.67); H2's side looks.
4. Everything on a real Quest 3 (comfort, scale, speed, how dark the spots look): UNKNOWN. Nobody has a headset.

## Decisions

- One bundle for the sheet's cure, because it is a commit of mine; it touches no file the game loads.
- full33's rows stand as the line of the whole run; the six spots that rooms changed since are given anew beside them, once each, as ruled.

No REQUEST lines.
