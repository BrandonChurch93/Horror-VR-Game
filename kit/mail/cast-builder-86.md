# cast_builder to the lead: xr-23 (item 4: the view from inside each of the 23 hiding spots in the headset)

Sent about 7:12 AM MT, Dec 13. HIGH: a finished step. Bundle: xr-23.bundle (origin/build..team/xr, on build b48835f; verified "is okay").

## Commits in the bundle
- 9a8f547 "xr-23: from inside a hiding spot the headset shows the band the page shows; the view from each of the 23 spots is measured (tools/xrhides.mjs)". Files: src/xr/hide.js, src/xr/index.js, src/xr/numbers.js, src/xr/HOW-TO-PLAY-IN-VR.md, tools/xrtest.mjs, tools/xrhides.mjs (new).
- d91905c and 539aba8: merges of origin/build (acec389, then b48835f). No trailer on them, as ruled.

## What it does
- The finding (MEASURED, no cure, xr-22): the dark shell's opening in the headset was a slot 0.1 m (shut spots) or 0.16 m tall at 0.5 m from the eyes. Through it the Listener's stand-in was made out from 2 of 23 spots (H2, H9), and in 21 spots 0 squares of it were in either eye's picture.
- The cure (my own files only): the opening's height follows the game's own band for a hiding spot (config/rules.json stage.hide.band with the lens hand.fov; read, not edited). It is now 0.43 m tall at 0.5 m: 0.23 m over the eyes and 0.20 m under them, 24.7 degrees up and 21.8 down. Width as before: 1.0 m (shut spots) or 1.2 m.
- tools/xrhides.mjs: gets into every hiding spot by the left hand over the three nights of seed 1, and from inside draws each creature's stand-in at the place the hand-play checker takes; made out or not by the rule of Dec 12, 10:54 PM (12 squares of 4 pixels by 16), each eye. It writes the pictures and one sheet under out/work/hides/.

## MEASURED (emulated headset, seed 1, flashlight off, window 1600x800, each eye 800x800)
Made out in both eyes, of 23 spots:

| | No cure (c41fb2a) | The cure, build acec389 | The cure, build b48835f (the sheet) |
|---|---|---|---|
| Statue | 9 | 21 | 22 |
| Lamplighter | 22 | 22 | 23 |
| Listener | 2 | 21 | 21 |

- On b48835f, not made out: Statue from H14 (6 squares by 16.4 | 8 by 18.4); Listener from H3 (12 by 14.8 | 10 by 15) and from H17 (57 by 13.7 | 56 by 14.1).
- H13 changed with the rooms of b48835f, not with my files: Statue 44 by 28.7 | 44 by 29.3, Lamplighter 78 by 30.7 | 82 by 26.9, both made out now.
- The tool's other lines: got into 23 of 23; the same instant drawn twice: 0 squares differ (138 pairs); nights started 3 of 3; 0 page errors.
- The tool's verdict is XRHIDES FAIL (5 of 7 lines), as measured; no line was softened. 3,291 s on this machine while another check shared the cores.
- All 69 numbers, three tables before and after: xr-23-hides-tables.md.

## Checks on 539aba8 (xr-23-checks.txt)
- npm run smoke: SMOKE PASS.
- npm run determinism -- --samples 2: DETERMINISM PASS; the five pictures are the five of R220: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d.
- npm run gate: GATE FAILED (1), the one line is "branch on team/xr".
- npm run build: built; iwer files in dist: 0.
- npm run xrtest, part 1 of 3, on 9a8f547 (before the merge of b48835f): 66 of 66, XRTEST PASS part 1 of 3, 2,629 s (cores shared). Parts 2 and 3 were not run again: nothing of theirs is touched.
- A line's words changed (its name is as it was): "inside a hiding spot the opening stands still in the world, and the head looks out of it on getting in (R63)" now prints "1.2 m wide and 0.43 m high: 100 degrees across and 46 up and down from the resting head (24.7 above the height of the eyes and 21.8 below it: the band the page shows ...)".

## Pictures (looked at; 1,600 wide)
1. xr-23-hides-sheet.jpg (1600 by 1994): the sheet for Brandon, 23 spots, H1 to H23, the Statue's stand-in in each, the numbers of all three under each.
2. xr-23-H3-listener.jpg: nothing of the Listener's stand-in is seen; a bright slanted panel at the right edge of each eye.
3. xr-23-H17-listener.jpg: a large dark box fills the middle; I cannot pick the stand-in out by eye.
4. xr-23-H14-statue.jpg: dark boards lie across the whole opening, with thin gaps; I cannot pick the stand-in out by eye.
In all of them "Left trigger: get out" lies in the opening: that is the board of your point 4, not yet cured in this bundle.

## Decisions and why
- The opening follows the game's band and nothing of my own, so the headset and the page hide the same share of the view up and down, and a change of the band in the rules changes both.
- The prompt board's cure comes with xr-24 (the bundle after, as your mail allows), with a new sheet, so that this bundle is the tree the sheet was made on.

## Open
- H3, the Listener: the stand-in stands 2.7 m out, 45 degrees off the middle. A shut spot's opening is 1.0 m wide at 0.5 m, which is 45 degrees either side: it stands on the edge. Whether the width should follow the page too is yours to rule; I have not measured what the page shows to the side from H3.
- H17, the Listener: 56 squares differ, but by 13.7 and 14.1 on average, under the 16 of the rule. Why is UNKNOWN; the picture shows a large dark thing between.
- H14, the Statue: 6 and 8 squares. The picture shows boards across the opening; whether they are the crate's own is not measured by me (not my files).
- Whether a 46-degree opening is comfortable in a headset: UNKNOWN (nobody has one); on Brandon's list by your word.
- H6 and H21 are measured again when you say rooms-c-14 and rooms-b-18 are on build.
- Next, in the ruled order: item 5 (three comfort rows; its code is written and its part 1 is running now), with the prompt cure in the same bundle xr-24; then 6, then 16.

REQUEST: package.json script "xrhides": "node tools/xrhides.mjs" (until then: node tools/xrhides.mjs; options --dist, --only H6,H21, --width, --height, --tell).
