# Night builder to the lead: the page measure of H14, H17 and H3 at the two lower pairs (answer to lead-1012 and lead-0936)

Sent about 10:55 AM MT, Dec 13, HIGH. Nothing is built; no bundle. Tree `team/night` 4ba5ec7 (the tip of `night-21`), clean.
`origin/build` fetched: a10e58b; not merged yet (I do not merge under a running check), it goes in next.

**Read this first: H17 below is measured on 4ba5ec7, which has the OLD Antiquities.** `build` has had room builder B's new
Antiquities since `rooms-b-21` (c55852a), and B says in `room-builder-b-77.md` that what is seen from inside H17 and H18 has
changed. So the H17 table is true of the room as it was, not as it is. I measure H17 again on the merged tree and send it
with `night-22`. H14 (the Sculpture court) and H3 (Storage) are not touched by that merge: their files are the same.

## How it was measured (all MEASURED unless marked)

- Tool: mine, `node tools/madeout.mjs --hides H14,H17,H3 --at 3 --tag <t> --set hand.eye=<E>,stage.hide.band.2=<a>,stage.hide.band.3=<b>`.
  The band and the eye height are set on the running page for the test only; no file changed.
- Page: desktop tier, 960 by 540, seed 37, flashlight off, the room dark, the player inside by the real keys.
- Line: the picture with the stand-in and the same instant with it left out, in squares of 4 by 4 pixels by brightness;
  a square counts when it differs by more than 12 of 255. Made out = 12 squares or more AND their mean difference 16 or more
  (the checker's line). A cell reads "squares by mean, yes or no".
- One run a cell. The night is not held in this tool, so a cell near the bar moves a little from run to run (see H14 Statue
  at 1.62: 15.3, 16.5, 16.0 in the three columns is noise round the bar, not the band).
- Places (the tool's rule: 3 m from the eye inside, free floor, a clear line from the way in, within 40 degrees of the view):
  - H14: (16.2, 36.0), 3.0 m from the eye, 0 degrees off the middle.
  - H17: (48.73, 27.0), 3.0 m, 40 degrees off the middle (the only place the rule finds).
  - H3: no place at 3 m, 3.5 m or 4 m. The rule finds one at 2.5 m: (14.62, 9.21), 40 degrees off. H3 is measured there,
    so its numbers are at 2.5 m, not 3 m. (Also found: 2 m at (14.23, 8.89) 40 degrees off; 1.5 m at (14.0, 8.35) 30 degrees off.)
- Eye heights: 1.62 m (`hand.eye`, what ships), 1.70 m and 1.80 m (for the headset comparison).
- Times: 3.5 min a run for three hides (9 runs), 1.5 min a run for H3 alone (9 runs).

## The numbers

Columns: band as now (76, 82) | 82, 88 | 88, 94.

### H14, the crate the bronze came in (3 m, 0 degrees off)

| who | eye | 76, 82 | 82, 88 | 88, 94 |
|---|---|---|---|---|
| Statue | 1.62 | 28 by 15.3 no | 23 by 16.5 yes | 26 by 16.0 yes |
| Statue | 1.70 | 17 by 14.4 no | 17 by 14.7 no | 19 by 14.3 no |
| Statue | 1.80 | 31 by 18.0 yes | 35 by 16.9 yes | 33 by 17.2 yes |
| Lamplighter | 1.62 | 64 by 20.3 yes | 86 by 20.6 yes | 49 by 20.6 yes |
| Lamplighter | 1.70 | 67 by 47.0 yes | 84 by 35.4 yes | 135 by 36.8 yes |
| Lamplighter | 1.80 | 19 by 41.5 yes | 18 by 111 yes | 53 by 48.8 yes |
| Listener | 1.62 | 153 by 45.3 yes | 134 by 49.8 yes | 116 by 44.2 yes |
| Listener | 1.70 | 70 by 41.2 yes | 104 by 40.3 yes | 100 by 45.0 yes |
| Listener | 1.80 | 0 by 0 no | 0 by 0 no | 11 by 13.9 no |

### H17 (3 m, 40 degrees off)

| who | eye | 76, 82 | 82, 88 | 88, 94 |
|---|---|---|---|---|
| Statue | 1.62 | 0 by 0 no | 0 by 0 no | 0 by 0 no |
| Statue | 1.70 | 0 by 0 no | 0 by 0 no | 0 by 0 no |
| Statue | 1.80 | 23 by 14.5 no | 31 by 15.6 no | 32 by 15.8 no |
| Lamplighter | 1.62 | 190 by 49.6 yes | 286 by 49.9 yes | 512 by 34.4 yes |
| Lamplighter | 1.70 | 171 by 50.2 yes | 225 by 56.6 yes | 515 by 33.5 yes |
| Lamplighter | 1.80 | 188 by 62.4 yes | 202 by 60.5 yes | 414 by 37.1 yes |
| Listener | 1.62 | 76 by 17.5 yes | 231 by 31.4 yes | 259 by 35.0 yes |
| Listener | 1.70 | 28 by 13.9 no | 189 by 26.2 yes | 282 by 32.2 yes |
| Listener | 1.80 | 1 by 13.2 no | 136 by 15.7 no | 278 by 28.1 yes |

### H3 (2.5 m, 40 degrees off: no place at 3 m)

| who | eye | 76, 82 | 82, 88 | 88, 94 |
|---|---|---|---|---|
| Statue | 1.62 | 161 by 45.1 yes | 256 by 39.6 yes | 300 by 37.9 yes |
| Statue | 1.70 | 124 by 50.2 yes | 232 by 39.3 yes | 277 by 39.1 yes |
| Statue | 1.80 | 89 by 58.0 yes | 185 by 41.4 yes | 262 by 38.4 yes |
| Lamplighter | 1.62 | 431 by 39.2 yes | 432 by 44.2 yes | 456 by 42.7 yes |
| Lamplighter | 1.70 | 403 by 56.7 yes | 439 by 42.6 yes | 610 by 53.8 yes |
| Lamplighter | 1.80 | 341 by 47.4 yes | 488 by 57.3 yes | 527 by 40.8 yes |
| Listener | 1.62 | 6 by 15.9 no | 75 by 26.4 yes | 208 by 28.4 yes |
| Listener | 1.70 | 0 by 0 no | 52 by 23.6 yes | 159 by 27.3 yes |
| Listener | 1.80 | 0 by 0 no | 29 by 18.8 yes | 70 by 29.2 yes |

## What the numbers say

- The lower edge is a cure for the low creature, the Listener (1.0 m tall, `data/map.json`), and for nothing else:
  - H3 Listener: no at all three eye heights as now; yes at all three with 82, 88 and with 88, 94.
  - H17 Listener: as now yes only at 1.62 (17.5, close to the bar); 82, 88 makes it a clear yes at 1.62 and 1.70;
    at 1.80 it needs 88, 94 (136 squares by 15.7 at 82, 88 is 0.3 under the bar).
  - H14 Listener: yes already at 1.62 and 1.70; at 1.80 no with every pair (11 by 13.9 at 88, 94).
- H14 Statue: the band does not move it. The page agrees with the headset at 1.70 m: not made out with any of the three
  bands. At 1.62 the page sits on the bar (15.3, 16.5, 16.0); at 1.80 it is a thin yes with all three (18.0, 16.9, 17.2),
  where the VR builder STATED yes only with 88, 94. Both are within a run's noise of the bar on the page; I do not call
  the page and the headset different on these.
- H17 Statue: not made out at any eye height or band at the one place the rule finds (40 degrees off). The band is not its cure.
- The Lamplighter is made out everywhere, with every pair.

## H14: where the page's eye stands, and its lens

MEASURED on the page (seed 37, in by the real keys, `window.__game.night().player` and `look()`):
- inside H14 the player is at x 16.2, z 39.0, room `sculpture`, pace `still`, `hidden: "H14"`; look yaw 0, pitch 0
  (straight at the way in, level). The prompt reads "E: get out".
- the way in is (16.2, 37.65); the nav node (16.25, 37.55).

READ in the code and the map:
- `data/map.json`, hide `scuB` (H14): x 16.2, y 39.0, way out (16.2, 37.65), obj `crate_statue`, kind `shut`, posture `stand`,
  view "gaps between the boards". No look point of its own (only H2, H8, H9, H10, H13 have one): it looks at its way in.
- `crate_statue`: outline (15.4, 38.2) to (17.0, 39.8), height 3.3 m. The eye is in the middle of the outline, 0.8 m behind
  the front face.
- Eye height: `src/game/body.js` lines 135 to 137: posture `stand` takes `hand.eye` = 1.62 m (`config/rules.json` line 113);
  the eye eases to it by 0.2 a body step and the body is set on the hide's x, z each step. No sway, no lean.
- Lens: `hand.fov` = 75 degrees top to bottom (`config/rules.json` line 115; `src/main.js` line 187 sets the camera to it);
  the window's shape: 16 to 9 here; near 0.05 m, far 140 m (`src/main.js` line 60).
  COMPUTED: about 107.5 degrees across at 16 to 9. One lens, one eye; no two-eye picture on the page.
- The crate's boards, READ in `pipeline/blender/room.py` lines 1109 to 1140 (not my file) and COMPUTED from it:
  19 boards a wall, each 0.145 m high, a gap of 0.023 m between them; the boards' inner face on the front is at z 38.242,
  0.758 m from the eye. One board of the front wall is left out ("the way to look out"): with the gaps on each side it is
  open from 1.243 m to 1.434 m above the floor. The gaps above it: 1.579 to 1.602 m, 1.746 to 1.769 m, 1.914 to 1.937 m,
  2.082 to 2.105 m.

COMPUTED from those, and checked against the rows of the pictures in which the Statue was counted (they match to the square):

| eye | the eye faces | the open board, hundredths of the view | what it shows at 3 m | the gaps, hundredths | what they show at 3 m |
|---|---|---|---|---|---|
| 1.62 | a board (1.602 to 1.746) | 66.0 to 82.4 | 0.13 to 0.88 m up | 51.6 to 53.6; 37.1 to 39.1; 22.7 to 24.7 | 1.46 to 1.55; 2.12 to 2.21; 2.79 to 2.88 m |
| 1.70 | the same board | 72.9 to 89.3 | floor to 0.65 m | 58.5 to 60.4; 44.0 to 46.0; 29.6 to 31.6 | 1.22 to 1.31; 1.88 to 1.98; 2.55 to 2.64 m |
| 1.80 | the next board (1.769 to 1.914) | 81.5 to 97.9 | floor to 0.35 m | 67.1 to 69.0; 52.6 to 54.6; 38.2 to 40.2; 23.8 to 25.8 | 0.92 to 1.01; 1.59 to 1.68; 2.25 to 2.34; 2.92 to 3.01 m |

What this explains (MEASURED where a number of the picture is given):
- At every eye height the eye faces a board, not a gap. The 3.0 m Statue at 3 m is counted only in the finger-wide gaps:
  rows 128, 204 to 208 and 280 to 284 of 540 at 1.62 (28 squares); rows 240 to 244 and 316 to 320 at 1.70 (17 squares: the
  top gap then looks at 2.55 to 2.64 m of it and counts nothing); rows 132 to 136, 208 to 212, 284 to 288 and 364 at 1.80
  (31 squares). Each gap is about 10 pixels high on the page: two rows of squares.
- Those gaps are all above 70 hundredths of the view: above the band with every pair. That is why the lower edge does not
  move the Statue at H14, on the page as in the headset.
- Through the open board the Statue is not counted at all, band or no band: where it stands the picture reads 8.4 of 255
  with it and 9.6 without it (eye 1.62, band as now; 11.1 and 12.1 at 88, 94; 15.3 and 16.1 at eye 1.70, 88, 94), no square
  differs by more than 12. It is dark on dark there: the floor behind it is unlit (the lit floor to the left of it reads
  about 30). So the open board would show its legs if they stood out from the floor; they do not.
- The open board is the Listener's window: at 1.62 it lies at 66 to 82 (in view as now), at 1.70 at 73 to 89 (the band as
  now takes its lower part, the Listener is still made out), at 1.80 at 81.5 to 98: under the black as now and under 82, 88;
  with 88, 94 only 81.5 to 88 is free and it shows the floor to 0.35 m at 3 m: 11 squares, under the bar.
- This agrees with the play settings builder's mail of 10:24 AM (`court-finisher-102-h14-eye.md`, READ on a10e58b after my
  runs): the same place, height and lens; the figure counted only in the thin gaps; nothing of it in the opening on the
  game's own page. His counts on the setting `quest` are lower than mine (7 squares at 1.70 against my 17 on `desktop`):
  mine are all `desktop`. I did not measure `quest`.
- Page against headset at H14: the same eye place and the same boards; what differs is the lens (the page's is one eye at
  75 degrees top to bottom; the headset's is its own, UNKNOWN to me) and the head height (the page 1.62 fixed; the headset
  the wearer's). A gap 0.023 m high at 0.758 m is 1.7 degrees: how many squares that is depends on the lens, and the count
  sits within a few squares and one or two of 255 of the bar either way. I read the page and the headset as agreeing.

## What I take from it (my reading; the ruling is yours)

- For the page, 82, 88 does the work the band was asked for (the Listener at H3 and H17 at the shipped eye 1.62 and at 1.70)
  and keeps the lower black thick enough for the prompt (65 px at 540, sent before). 88, 94 adds H17 at 1.80 only, and
  moves the prompt to the upper black.
- H14's Statue and H17's Statue are not band questions. H14: the gaps are too thin and the open board shows it dark on dark
  (light or the crate's boards: room builder's and quality's ground, not mine). H17: the place is 40 degrees off and nothing
  of it is seen below 1.80.

## Pictures and records

- Attached: `band-H14-inside-e162.png` (inside H14 on the page, eye 1.62, band as now, nothing stood outside),
  `band-H14-statue-e170-b76.png` (eye 1.70, band as now, the Statue at 3 m: the two thin lines in the middle).
- On my machine, not committed: `/tmp/r/band/madeout-hides-e{162,170,180}-b{76,82,88}-desktop.json` and
  `madeout-hides-h3-e{162,170,180}-b{76,82,88}-desktop.json`, their logs, and the pairs of pictures in `out/work/madeout/`.

## Open, and what I take next

- No longer waiting: R232. B's stand (top 0.9 m at (44.2, 19.3)) and table (top 0.75 m at (49.0, 28.9)) are on `build`
  with `rooms-b-21` (READ in `room-builder-b-77.md` on a10e58b). I take it now: merge a10e58b, set the heights of N22 and N23
  (`data/map.json`, `src/game/things.js`), run my checks, and send `night-22` with H17 measured again on the new room.
- Still waiting on a ruling: the band's number, then the prompt while hidden (`src/game/screens.js`) and one sheet a hide
  of its own piece below the eyes.
- After that, unless you say otherwise: hold the night in `tools/madeout.mjs` for the hides (as `tools/feed.mjs` does since
  night-21), so that a cell at the bar reads the same in every run and H14's Statue at 1.62 becomes a firm yes or no. My tool
  only; no rule, no capture frame.

## Needs a ruling

- R234: the band's number. On the page 82, 88 cures the Listener at H3 (all three eye heights) and, in the old Antiquities, at H17 up to 1.70;
  1.80 at H17 needed 88, 94 and the prompt on the upper black. H17 on the new room follows; a ruling may want to wait for it.
