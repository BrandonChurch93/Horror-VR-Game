# LOW to the lead, 9:22 PM MT, Dec 15 (court finisher): my open item "the joined picture differs at four Quest places": cause found, cure built on a side branch, chain running

Clock read with `TZ=America/Boise date` as this file was written: 9:22 PM MT, Dec 15.

## The mail's text

LOW, 9:22 PM MT, Dec 15, court finisher. No ruling needed. While your rulings on 459-1/495-1 and 485-1 are open I took my own open item: at four Quest places the picture with the joins differed from the parts drawn apart, cause UNKNOWN.

**Cause, MEASURED:** every differing pixel (1 to 3 a place, 1 of 255) lies on a bright patch that takes no light: the vending machine's lit front, the sky in the court's roof, the lit panel of the office desk (READ in office.py: the room's part `glow`). With the join across the rooms off: 0 bytes at all four. So it is the one mesh that draws those patches, not the shadows (my guess of 8:59 PM was wrong).

**Cure, in my file src/world/joined.js:** the patch's colour is handed on whole instead of worked out again between its corners. MEASURED: 0 bytes at all four.

Checks so far on ae537d3 (the cure fc30906 with build 507d42a merged): rooms check exit 0; DETERMINISM PASS, the five hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same); SMOKE PASS; probe PASS, 185 of 200, programs 365 365 365; OWN THINGS PASS; PARTS PASS 16 of 16 on both settings.

Still running: probe with the night's things, rows, the 152-place grid on Quest. Then play-74 comes attached, HIGH.

One picture attached: the four places, a red ring at each pixel.

## The rest

### What was measured, 8:59 to 9:10 PM MT, Quest setting, flashlight on, 1280 by 720, tree wt-r459b

Tool: scratch out/work/p61/pair2.mjs (the same three pictures tools/measure.mjs --same takes: as drawn, with everything behind walls drawn, with every part drawn by itself).

| place (grid name) | eye > aim | as it was (353f09f): pixels that differ, joined against apart | where they lie | joinAcross off | with the cure |
|---|---|---|---|---|---|
| staff0/w | 46, 1.62, 5 > 36, 1.6, 5 | 2 (241, 424 and 251, 370), 1 of 255 each | the vending machine's lit front | 0 | 0 |
| sculpture0/w | 10, 1.62, 35 > 0, 1.6, 35 | 1 (614, 18) | the sky in the court's roof | 0 | 0 |
| office0/n | 23, 1.62, 37.5 > 23, 1.6, 27.5 | 3 (502, 665; 126, 663; 867, 663) | the lit panel across the front of the desk | 0 | 0 |
| D20b/away | 21, 1.62, 37.5 > 31, 1.6, 37.5 | 1 (298, 569) | the same panel, from the door | 0 | 0 |

- "control" (the same picture drawn twice) 0 bytes at all four, each run; the table of what is behind walls 0 bytes at all four, each run.
- The patches are flat fields of two neighbouring values (for example 214, 232, 243 beside 213, 233, 242): that is the dither of the Quest setting (tiers.quest.draw.dither) on a colour that sits near a rounding edge. A pixel differed where the joined mesh's colour came out a last bit off.
- WORKED OUT, not measured in the shader: the joined mesh carries each patch's colour at its corners (it must, the patches differ in colour only), and the graphics card works a corner value out again between the corners; the number that comes back is the one that went in to the last bit but one. The parts drawn by themselves read the colour as one number for the whole patch. With "flat" the card hands the corner's number on untouched.
- joinAcross off was tried in the side tree's config/showcase.json between 9:03 and 9:06 PM and put back from a copy before the next run (git status clean after); it is not in any commit.

### The change (commit fc30906 on branch fold36, side tree wt-r459b)

- src/world/joined.js alone, 17 lines added, 2 removed: the unlit joined material gets an onBeforeCompile that swaps three.js's two "color_pars" lines for `flat varying vec4 vColor;`, with its own program key (playUnlitFlat). It throws at load if a later three.js no longer reads those lines.
- No number added; nothing in config. The Film setting does not name join and never makes this material.
- Programs: 365 at the start, after lap 1 and at the end, as before (MEASURED by the probe): the program is another one, not one more.

### Merge

- origin/build fetched 9:10 PM MT: 507d42a "Merge check-142" on 9ee47cb "Merge play-71". Against team/play it brings out/play.json and tools/play-answers.mjs only: no record to fold, no new loose thing of the night, data/props.json and room.py not touched by it or by me.
- Merged by hash: ae537d3 "Merge build 507d42a (check-142) into the Play settings branch".

### Last line of each check so far (ae537d3, side tree, 9:10 to 9:22 PM MT)

- rooms check: "data/rooms.json is up to date", exit 0
- determinism: "DETERMINISM PASS", the five hashes above, the same as before
- smoke: "SMOKE PASS"
- probe as committed, Quest: "PASS"; BUDGET triangles 496,845 of 1,300,000, draw calls 185 of 200; BUILT programs 365, 365, 365
- gate: run in the side tree it reads "FAIL branch on fold36", "GATE FAILED (1)", every other line PASS; it is run again in the main tree on team/play before the bundle
- own things: "OWN THINGS PASS"
- parts J3 Quest: "PARTS PASS: 16 of 16 checks"; desktop: "PARTS PASS: 16 of 16 checks"

### A slip of mine, to be put right before the bundle

The message of commit fc30906 says "the sky in the office's window". That is wrong: it is the lit panel of the desk. The commit is local only. After the chain I write the two commits again with the right words (the same files, the same tree: I say the tree's hash of both), and run determinism, smoke and the gate again on the new tip in the main tree.

### Open, as before

Rulings awaited: 459-1/495-1 (three ways sent 8:46 PM), 485-1 (note 8:48 PM), mail 440 point 5 (8:58 PM, whether it closes).
