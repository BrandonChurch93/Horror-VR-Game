# night-r425: the half that draws (R425; lead mails 747, 771, 779, 784, 785, 794)

Written 4:17 AM MT, Dec 17, 2026 (read from the clock in the call that wrote this file). From the night builder to the lead. HIGH: a finished step.

Labels: MEASURED = run here, on the tip named (software drawing, 4 cores; it says nothing about a headset). READ = read in a file, not run. STATED = said by another. WORKED OUT = arithmetic on read or measured numbers. UNKNOWN = not measured.

## 1. What is sent

`night-r425.bundle` (22409 bytes, sha256 9328cce2fb7fb31e; `git bundle verify`: "/home/user/workspace/night-r425.bundle is okay"): `origin/build..team/night-r425`, tip 53103bd0, which holds build 2160ce22 (fetched, and its ancestry checked, in the call that made the bundle). A clean branch from build: no R420, no R399a, no other work of mine. Every commit carries the trailer once; de2f7747 and 1c6d2d30 are not ancestors.

```
53103bd0 R425: the records of tools/curtainpull.mjs again, on the merge with build 2160ce22 and on build 2160ce22
721770ff Merge origin/build (2160ce22) into team/night-r425
526787cc R425: the records of tools/curtainpull.mjs, with the change (on the merge with build a5afd6c5) and without it (build a5afd6c5)
02483bf5 Merge origin/build (a5afd6c5) into team/night-r425
ed46699d tools/curtainpull.mjs: the check of R425's drawing half, on a flat page with a made-up source
d0262ce5 R425, the half that draws: a source's pull(code) narrows the west half of the curtain of H19
```

- d0262ce5: the change. `src/game/input.js` (+4), `src/game/game.js` (6 lines), `src/game/things.js`.
- ed46699d: `tools/curtainpull.mjs`, the check (a flat page, a made-up source; no headset).
- 02483bf5: the trailed merge of build a5afd6c5. The first records commit (526787cc) was made on it.
- 721770ff: the trailed merge of build 2160ce22 (build moved while the bundle was being cut; MEASURED by `git diff --stat a5afd6c5 2160ce22 -- src data config public pipeline package.json`: no such file differs).
- the tip: the records made again on 721770ff (`out/curtainpull.json`) and on build 2160ce22 (`out/curtainpull-before.json`).

```
src/game/game.js      |   6 +-
 src/game/input.js     |   4 +
 src/game/things.js    |  45 ++++++--
 tools/curtainpull.mjs | 278 ++++++++++++++++++++++++++++++++++++++++++++++++++
 4 files changed, 322 insertions(+), 11 deletions(-)
```

Also attached: `r425-pics/hem-at-0.png` and `r425-pics/hem-at-0.20.png` (480 by 270, the flat page, one held instant; section 5). The two files are from the tool's run on 02483bf5; the numbers in section 5 are from its run on 721770ff.

## 2. What it does

A source may carry `pull(code)`: how many metres a hand has drawn the hem of the curtain of the hiding spot `code` aside. As agreed in 779 / my note 146:

- `input.js`: `pullOf(source)`: null for a source that carries no `pull` (the keyboard and mouse, the scripted player); else a function that gives the source's answer when it is a finite number, and null for anything else.
- `game.js`: `frame()` hands that function to `things.show` while the phase is the night, and nothing at the title, the catch or dawn. No night value is stored: `pulls` is the reader of the source now in hand, set when the source is (`setSource`).
- `things.js`: `show` asks it once a picture, before the picture is drawn, and only for a spot that is open this night and has a half that pulls (the first half of the alcove's curtain, the one on the frame's own -x side: at H19 the frame has no turn, so the west half). That same one box is drawn narrower by the answer and moved by half of it: its outer end stays at 46.50, its hem stands that much nearer to it, the opening is wider by it. No second box, none turned, no new draw.
- Missing, null, 0, below 0, not a number: the half is given the size array it was built with and the place it was built at, the very numbers of before (MEASURED: number for number the picture of the keyboard and mouse).
- More than the half's width less its thickness (0.74 - 0.06 = 0.68 m, WORKED OUT from the built box): drawn at 0.68, so the box can never turn inside out. VR's 0.20 is not copied here: the limit of the pull is VR's.
- Nothing is smoothed and nothing falls on this side: the return at 0.5 m/s is the source's (lead 771, 796). All that is kept is what the mesh shows now (`pulled`, beside `open` and `inside`), so that the box is written again only when the answer changes.
- No rule, prompt, word, timing, sound or sim state reads it. The east half, the coats of H21 and every other spot are not touched (the coats have no half that pulls and are never asked for).

## 3. Shapes that change (say-so, as R307 asks for words; none of these is `screens.text()`)

- A source may carry `pull(code)` (optional; number of metres or null).
- `things.show(s, t, drop, walkers, now, alpha, pull)`: a 7th argument, null by default. READ: the lead's `tools/lib/curtain-motion-check.mjs` line 146 calls `things.show(...)` itself with six; for a paired run it has to hand the source's pull as the 7th (`pullOf(source)` from `src/game/input.js`), or the hem will stand still there.
- `window.__game.things().covers[]` gains `wide`: how wide each drawn piece is now, in the order of `drawn` (read back from the mesh). `tools/hidecover.mjs` reads `drawn` and `pieces` only and passes.
- `screens.text()`: not changed.

## 4. Checks, last lines (MEASURED)

On 721770ff (the merge with build 2160ce22), `bash short-noset.sh`:

- build: `✓ built in 892ms`
- smoke: `SMOKE PASS`
- determinism --samples 2: `DETERMINISM PASS`; film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- balance: `PASS: all within 5 points (58 s, path search on demand)`
- gate: `GATE FAILED (1)`; the one failing line: branch on team/night-r425 (the branch name, as on every team branch)
- alive: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- probe (Quest setting): `PASS`
- `node tools/curtainpull.mjs`: `CURTAIN PULL PASS: 39 of 39` (245 s)
- control, `node tools/curtainpull.mjs --before` on build 2160ce22 (tool copied in, nothing else): `CURTAIN PULL FAIL: 26 of 39` (246 s)

On 02483bf5 (the merge with build a5afd6c5; not run again on 721770ff, since no file under src, data, config, public or pipeline differs between the two builds):

- `node tools/words.mjs`: `WORDS PASS: 9 of 9 checks, 1.1 min. Record: out/words.json.`
- `node tools/flow.mjs`: `FLOW PASS`
- `node tools/hidecover.mjs`: `HIDE COVER PASS: 14 of 14 checks, nights of seeds 1, 2, 3, 1.0 min. Record: out/hidecover.json.`
- `node tools/curtainpull.mjs`: CURTAIN PULL PASS: 39 of 39

Earlier runs of the tool, for the record: 38 of 38 on the first run (before the screen check was added), 39 of 39 twice on d0262ce5 plus the tool; control 26 of 39 on build efbcc2db and again on a5afd6c5.

## 5. What the tool measures

By hand in the tool (VR's table, `mail/lead-771-att-vr-r425-note.md`): outer end 46.50, hem 47.24, width 0.74, east half's middle 48.33; 0.10 gives width 0.64, middle 46.82; 0.195 gives 0.545, 46.7725; 0.20 gives 0.54, 46.77. Seed 3 (H19 open, H21 shut) and seed 2 (H19 shut, H21 open); no seed from 1 to 12 has both open (MEASURED). The three wakes are set far off for the quiet part and to 0.25 s for the catch.

- Asked once a picture: {"pictures": 73, "asks": 73, "codes": ["H19"], "notOnce": []}.
- 5 metres: west 46.5 to 46.56 (middle 46.53, wide 0.06); east middle 48.33, wide 0.74; 2 of 2 drawn.
- The catch: {"reason": "caught", "caughtBy": "statue", "endT": 149.25}; pictures in that night 265, after it 8 on the screens ["caught", "title"], asked after it 0; first of the catch: west 46.5 to 47.24 (middle 46.87, wide 0.74); east middle 48.33, wide 0.74; 2 of 2 drawn.
- The next night: none drawn (0 of 2); shut ["H1", "H4", "H5", "H11", "H13", "H17", "H19"].
- On the screen (stood at [47.6, 37.2], facing [46.9, 1.25, 38.84], the night held at one rules step, 480 by 270): between 0 and 0.20 {"size": [480, 270], "differ": 17830, "byMuch": 1794, "boxOfThose": [205, 64, 228, 243]}; between 0 and 0 again {"size": [480, 270], "differ": 0, "byMuch": 0, "boxOfThose": null}. On build: {"size": [480, 270], "differ": 0, "byMuch": 0, "boxOfThose": null}.

All 39 lines, with the change:

| | check | ok |
|---|---|---|
| 1 | in Node, the reader of a source's pull: none for a source that carries none; a finite number as it is given; anything else null; the spot's code is handed on | yes |
| 2 | data/map.json, config/rules.json, data/nav.json and config/showcase.json are, byte for byte, the files of origin/build | yes |
| 3 | at the title, before a night: the made-up source is taken, says 0.20 for H19, is not asked, and what is drawn is what the keyboard and mouse had | yes |
| 4 | night of seed 3 begins and its curtain hangs (H19 is open this night) | yes |
| 5 | the mesh tells how wide each piece of a covering is drawn (things().covers[].wide, beside drawn) | yes |
| 6 | with the keyboard and mouse the curtain is the one built: the west half from 46.50 to 47.24, the east half's middle at 48.33, each 0.74 wide, 2 pieces, 2 drawn | yes |
| 7 | the keyboard and mouse are never asked for a pull (they carry none), and no key or mouse was touched | yes |
| 8 | the made-up source says nothing for H19: every picture is, number for number, the picture of the keyboard and mouse (the original) | yes |
| 9 | it says 0: every picture is, number for number, the original | yes |
| 10 | it says null: every picture is, number for number, the original | yes |
| 11 | it says 0.1: the very next picture has the west half 0.64 wide, its middle at 46.82, its outer end at 46.50, its hem at 47.14; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | yes |
| 12 | it says 0.195: the very next picture has the west half 0.545 wide, its middle at 46.7725, its outer end at 46.50, its hem at 47.045; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | yes |
| 13 | it says 0.2: the very next picture has the west half 0.54 wide, its middle at 46.77, its outer end at 46.50, its hem at 47.04; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | yes |
| 14 | it says 0.195 (coming back): the very next picture has the west half 0.545 wide, its middle at 46.7725, its outer end at 46.50, its hem at 47.045; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | yes |
| 15 | it says 0.1 (coming back): the very next picture has the west half 0.64 wide, its middle at 46.82, its outer end at 46.50, its hem at 47.14; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | yes |
| 16 | it says 0 again: the very next picture is, number for number, the original (nothing falls on this side, nothing is kept) | yes |
| 17 | after 0.10 it says NaN: the very next picture is, number for number, the original, and so are the two after | yes |
| 18 | after 0.10 it says -1: the very next picture is, number for number, the original, and so are the two after | yes |
| 19 | after 0.10 it says Infinity: the very next picture is, number for number, the original, and so are the two after | yes |
| 20 | after 0.10 it says -Infinity: the very next picture is, number for number, the original, and so are the two after | yes |
| 21 | after 0.10 it says the text '0.1': the very next picture is, number for number, the original, and so are the two after | yes |
| 22 | after 0.10 it says a list: the very next picture is, number for number, the original, and so are the two after | yes |
| 23 | after 0.10 it says an object worth 0.1: the very next picture is, number for number, the original, and so are the two after | yes |
| 24 | after 0.10 it says true: the very next picture is, number for number, the original, and so are the two after | yes |
| 25 | after 0.10 it says undefined: the very next picture is, number for number, the original, and so are the two after | yes |
| 26 | it says 5 (more than the half is wide): the half is drawn as far as it goes and no farther: 0.06 wide (its own thickness), its outer end at 46.50, its hem at 46.56; nothing inside out, the east half as before | yes |
| 27 | it says 0.68 (the most): the same picture as for 5 | yes |
| 28 | it says 0.20 for H21 (the coats), H1, H20 and a name that is no spot, nothing for H19: every picture is, number for number, the original | yes |
| 29 | while the made-up source held the night, it was asked exactly once in every picture, and for H19 alone (never for the coats of H21, shut or open, nor for a spot with no covering) | yes |
| 30 | the hem at 0.20, and the keyboard and mouse are given the game back (as when a headset is taken off): the very next picture is, number for number, the original, and nothing is asked any more | yes |
| 31 | on the screen, the night held at one instant, standing before the alcove: the picture with the hem 0.20 aside differs from the picture at 0 (by much in one upright strip, where the hem was), and the picture at 0 again is, dot for dot, the first | yes |
| 32 | the made-up source says 0.20 and is caught, really (the three were woken at once; it stood still): to the last picture of the night the hem stood 0.20 aside | yes |
| 33 | from the first picture of the catch to the title that comes back, with the source still saying 0.20: the curtain is the one built in every picture, and the source is not asked once | yes |
| 34 | the next night of that page (H19 is shut on it), the source saying nothing: no curtain is drawn; nothing is left of the pull of the night before | yes |
| 35 | it says 0.20 on that night: no curtain hangs, none is drawn, and it is not asked at all | yes |
| 36 | that page gave no error | yes |
| 37 | night of seed 2 begins with H19 shut and H21 open: no curtain is drawn (0 of 2), and the two coats hang where they hung on build | yes |
| 38 | the made-up source says 0.20 for H19 and for H21, eight pictures: nothing is asked (the curtain does not hang; the coats have no half that pulls), and every picture is, number for number, the one before: no ghost cloth, the coats unmoved | yes |
| 39 | that page gave no error | yes |

The control on build 2160ce22: 13 lines fail, each because the change is not there (no `pullOf`, no `wide`, the source never asked: {"pictures": 73, "asks": 0}, the cloth never moves); the 26 that pass are the ones that ask for the original picture.

| | check | ok |
|---|---|---|
| 1 | in Node, the reader of a source's pull (src/game/input.js: pullOf) | NO |
| 2 | data/map.json, config/rules.json, data/nav.json and config/showcase.json are, byte for byte, the files of origin/build | yes |
| 3 | at the title, before a night: the made-up source is taken, says 0.20 for H19, is not asked, and what is drawn is what the keyboard and mouse had | yes |
| 4 | night of seed 3 begins and its curtain hangs (H19 is open this night) | yes |
| 5 | the mesh tells how wide each piece of a covering is drawn (things().covers[].wide, beside drawn) | NO |
| 6 | with the keyboard and mouse the curtain is the one built: the west half from 46.50 to 47.24, the east half's middle at 48.33, each 0.74 wide, 2 pieces, 2 drawn | NO |
| 7 | the keyboard and mouse are never asked for a pull (they carry none), and no key or mouse was touched | yes |
| 8 | the made-up source says nothing for H19: every picture is, number for number, the picture of the keyboard and mouse (the original) | yes |
| 9 | it says 0: every picture is, number for number, the original | yes |
| 10 | it says null: every picture is, number for number, the original | yes |
| 11 | it says 0.1: the very next picture has the west half 0.64 wide, its middle at 46.82, its outer end at 46.50, its hem at 47.14; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | NO |
| 12 | it says 0.195: the very next picture has the west half 0.545 wide, its middle at 46.7725, its outer end at 46.50, its hem at 47.045; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | NO |
| 13 | it says 0.2: the very next picture has the west half 0.54 wide, its middle at 46.77, its outer end at 46.50, its hem at 47.04; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | NO |
| 14 | it says 0.195 (coming back): the very next picture has the west half 0.545 wide, its middle at 46.7725, its outer end at 46.50, its hem at 47.045; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | NO |
| 15 | it says 0.1 (coming back): the very next picture has the west half 0.64 wide, its middle at 46.82, its outer end at 46.50, its hem at 47.14; the east half and every other covering as before; 2 pieces, 2 drawn; the two pictures after are the same | NO |
| 16 | it says 0 again: the very next picture is, number for number, the original (nothing falls on this side, nothing is kept) | yes |
| 17 | after 0.10 it says NaN: the very next picture is, number for number, the original, and so are the two after | yes |
| 18 | after 0.10 it says -1: the very next picture is, number for number, the original, and so are the two after | yes |
| 19 | after 0.10 it says Infinity: the very next picture is, number for number, the original, and so are the two after | yes |
| 20 | after 0.10 it says -Infinity: the very next picture is, number for number, the original, and so are the two after | yes |
| 21 | after 0.10 it says the text '0.1': the very next picture is, number for number, the original, and so are the two after | yes |
| 22 | after 0.10 it says a list: the very next picture is, number for number, the original, and so are the two after | yes |
| 23 | after 0.10 it says an object worth 0.1: the very next picture is, number for number, the original, and so are the two after | yes |
| 24 | after 0.10 it says true: the very next picture is, number for number, the original, and so are the two after | yes |
| 25 | after 0.10 it says undefined: the very next picture is, number for number, the original, and so are the two after | yes |
| 26 | it says 5 (more than the half is wide): the half is drawn as far as it goes and no farther: 0.06 wide (its own thickness), its outer end at 46.50, its hem at 46.56; nothing inside out, the east half as before | NO |
| 27 | it says 0.68 (the most): the same picture as for 5 | yes |
| 28 | it says 0.20 for H21 (the coats), H1, H20 and a name that is no spot, nothing for H19: every picture is, number for number, the original | yes |
| 29 | while the made-up source held the night, it was asked exactly once in every picture, and for H19 alone (never for the coats of H21, shut or open, nor for a spot with no covering) | NO |
| 30 | the hem at 0.20, and the keyboard and mouse are given the game back (as when a headset is taken off): the very next picture is, number for number, the original, and nothing is asked any more | yes |
| 31 | on the screen, the night held at one instant, standing before the alcove: the picture with the hem 0.20 aside differs from the picture at 0 (by much in one upright strip, where the hem was), and the picture at 0 again is, dot for dot, the first | NO |
| 32 | the made-up source says 0.20 and is caught, really (the three were woken at once; it stood still): to the last picture of the night the hem stood 0.20 aside | NO |
| 33 | from the first picture of the catch to the title that comes back, with the source still saying 0.20: the curtain is the one built in every picture, and the source is not asked once | NO |
| 34 | the next night of that page (H19 is shut on it), the source saying nothing: no curtain is drawn; nothing is left of the pull of the night before | yes |
| 35 | it says 0.20 on that night: no curtain hangs, none is drawn, and it is not asked at all | yes |
| 36 | that page gave no error | yes |
| 37 | night of seed 2 begins with H19 shut and H21 open: no curtain is drawn (0 of 2), and the two coats hang where they hung on build | yes |
| 38 | the made-up source says 0.20 for H19 and for H21, eight pictures: nothing is asked (the curtain does not hang; the coats have no half that pulls), and every picture is, number for number, the one before: no ghost cloth, the coats unmoved | yes |
| 39 | that page gave no error | yes |

## 6. What I decided, and why

- One memo and no more. `pulled` is what the mesh shows now, the same kind of memo as `open` and `inside` beside it; it is not a night value and no rule can read it. Without it the box would be written every picture.
- Outside the night nothing is asked. At the catch, dawn and the title the source's answer is not read at all, so the cloth is the built one from the first picture of the catch (MEASURED), whatever the source still says. This is my reading of "reset/removed/session end null immediately" (771) on my side of the line.
- The cap is the box's own (0.68), not VR's 0.20, so that this side holds no number of VR's.
- A text, a list, `true`, an object worth 0.1: null. Only a real finite number counts (779: "bounded finite numeric input").
- While the player is inside the spot, the cloth follows the source as at any other time (READ: `set(open, inside, pulled)`; not played by the tool, since the made-up source stands still). What the source says after the way in is VR's.

## 7. Open, and UNKNOWN

- UNKNOWN: anything in a headset. No headset here, and VR's `pull` is not on build (READ: `rg pull src/xr` finds the number `pull: 0.2` and no function of that name on a source). Whether the bar and the hem meet is the paired run (lead 796: after the room, the fold and this reader are together).
- READ, for that pairing: in `src/xr/index.js` one picture goes `input.read` (line 264), `G.step`, `G.frame` (286: here the hem is asked for), `hands.frame`, `fix.frame`, `way.frame` (319: here the bar moves), `renderer.render` (337). So the answer has to be settled before `G.frame`, as lead 796 tells VR; if it were settled in `way.frame`, the hem would stand one picture behind the bar.
- UNKNOWN: how one narrowed flat box reads to the eye in a headset. On the flat page it is a clean upright edge moving aside (the two pictures); it is not gathered cloth. No quality round was run (784).
- Not met: a night after a catch on which H19 is open again (the page's next night had it shut, so the tool measured "none drawn, not asked"). That a pull is drawn anew on such a night is READ, not MEASURED.
- R399a: open at 23 of 24, as sent; not run again (779, 784).
- R420: as sent (b90ea830); not touched (794).

## 8. What I take next, and one thing that needs a ruling

Lead 784 names R425 and no order after it. The plainest reading, which I take: the earlier queue as it stood. R405 B was to sit on top of R399a's commit ("Keep R399a's original night-55 check first, then R405 in its own commit"), and R399a is open and unsent, so R405 B waits on your word. I go on with R417 (the read-only part-progress helper), then R413's Night half, R408, R416, and the plan (only a plan) of R426. RULING ASKED: R405 B now on clean build without R399a, or held until R399a is settled?

REQUEST: none.
