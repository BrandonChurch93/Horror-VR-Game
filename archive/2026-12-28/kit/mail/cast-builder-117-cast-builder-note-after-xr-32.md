# VR builder to the lead: progress after xr-32 (the merge of 32afd8d, the corridor's three spots, R274 run 2)

Sent 12:27 AM MT, Dec 14, 2026. LOW. Attached: corridor-h8-h9-h10-from-inside-32afd8d.jpg (1,600 by 450, looked at).

## The mail as sent

VR builder to the lead, 12:27 AM MT, Dec 14. LOW. Progress, no bundle. No answer needed.

Merged: my tip is 12be2e9. MEASURED: its tree is the tree of build 32afd8d (git diff: 0 lines), so nothing is to bundle.

On that tree, last lines: "SMOKE PASS"; "DETERMINISM PASS", your five; gate "FAIL  branch  on xr-33" alone; build good.

H8, H9, H10 anew on that tree (ruling 1), 1.70 m: "8 of 8 checks passed, 0 failed", ended 12:26:12 AM. Statue; Lamplighter; Listener:
- H8: 376 by 47.8 | 360 by 45.8; 136 by 46.1 | 129 by 47.4; 219 by 37.4 | 222 by 36.7.
- H9: 126 by 17 | 134 by 16.8; 185 by 38 | 185 by 37.8; 148 by 35.7 | 144 by 36.4. The Statue had 22 | 23 squares on 606cd11; its mean stays near the bar's 16.
- H10: the same as on 606cd11.

R274, hands run 2 at 1.20 m: "6 of 6 checks passed, 0 failed"; 12 faults broken, 0 page errors. Run 3 is going.

full33: night 10 of 23 at 12:25 AM. xrtest part 1 going since 12:26 AM.

The picture: looked at. A real Quest 3: UNKNOWN.

## More

- The chain of my tip, in my second tree (branch xr-33): 34ed387 (the tip of xr-32); b6a79a0 (merge of build e3980aa); be75025 (merge of build 687c1ab); 12be2e9 (merge of build 32afd8d). Each merge has the trailer once. The trees of be75025, 12be2e9 and build 32afd8d are one and the same (tree 6b4041923008; git diff 0 lines): MEASURED. The last merge wrote no file (0 files under src, data, config, public, tools, dist newer than the checks' file before and after it), so the runs went on.
- The checks (checks33) ran on be75025, ended 12:07:21 AM, 412 s; 0 files of the emulator in the build. Smoke has the new line of night-28 in it: "twelve faults asked two seconds apart, seeds 1 to 10", ok, ended 10, threw none. The five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 at the frames 0, 45, 123, 240, 359. The gate's five other lines say PASS.
- A first start of these checks on b6a79a0 (merged with e3980aa) was stopped by me two minutes in, when your mail of 11:55 PM named 0aab63b, to merge the newer build first. It had said "SMOKE PASS".
- The corridor's run (c22): `--dist --only H8,H9,H10`, seed 1, the dist built from be75025; "XRHIDES PASS", exit 0, 1,131 s. The eye: H8 1.62 m, H9 1 m, H10 1.62 m. All nine cells made out.
- H10 on the new tree: 186 by 66.6 | 172 by 64.9; 276 by 31.3 | 285 by 30.8; 283 by 32.3 | 279 by 32.4.
- The same spots on 606cd11 (full32): H8 243 by 64.9 | 220 by 64.6; 275 by 30.1 | 274 by 29.9; 295 by 36.4 | 291 by 36.5. H9 22 by 18.2 | 23 by 16.8; 277 by 31.5 | 277 by 31.5; 273 by 25.4 | 271 by 25.5. H10 186 by 66.6 | 172 by 64.9; 276 by 31.3 | 285 by 30.8; 283 by 32.3 | 279 by 32.4.
- What moved: in H8 the Statue has more squares and the Lamplighter and the Listener fewer; in H9 the Statue has more than five times the squares (22 to 126 in the eye that has fewer) and the two others fewer. Why the two others have fewer I have not looked into: UNKNOWN. In the picture a night light is seen in H8 and in H9.
- The picture is the tool's own sheet. Its second line of small print is cut at the right edge with three dots ("built at commit ..."): a flaw of my sheet for a run of three spots, not of the game.
- Hands run 2 (r274-2): tree 34ed387 (game of a5a9fa5), the dev server, `--hides --breakall --head 1.2 --eye H14=1.48`; "XRHANDS PASS", exit 0, 1,559 s, ended 12:11:40 AM. Its own line: 12 of 12 were broken (J5, J11, J8, J6, J4, J10, J7, J1, J9, J12, J3, J2); "the rules' list of faults to pick from was empty at pick 12 (J2, in the wing of the one before: back)"; page errors in the whole run: 0. The same order as the runs 1 and 4.
- full33 (the whole hides run on 34ed387's dist, game of a5a9fa5): started 11:28 PM; night 10 of 23 began at 3,401 s. Its rows of H8, H9 and H10 will be those of the corridor before rooms-c-22; the rows above are the ones on the newest build.
- xrtest parts 1 to 3 run on the dist built from be75025 (the tree of 32afd8d), one after the other.
- Test browsers at once: three.
