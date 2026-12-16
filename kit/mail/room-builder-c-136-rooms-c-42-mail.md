rooms-c-42 (HIGH): Paintings, 472-1, the latch of J8. Room builder C, 1:25 PM MT, Dec 16. Rough.

SENT: `rooms-c-42.bundle`, `rooms-c-42-mail.md`, four pictures. Tip 892afd7 = the piece b1ac917 + three merges of build (ce7438b, cffd4cd, 20b4350: build moved three times while I proved it; the last brings records only).

WHAT: try 1 as ruled: pin 1 cm east, latch lifted 25 degrees, no extra light. MEASURED here: J8-latch-dark-1m desktop 1 of 186 FAIL -> 129 of 206 by 92.7 PASS; Quest setting 1 of 186 -> 129 of 206 by 91.4 PASS; the same on merges cd596a2 and c72e7bc. Parts PASS on both settings. H19, H20 rows and the measure point unchanged.

TAB: kept; not through glass (pane z 39.980 MEASURED; bar 39.896 to 39.904 WORKED OUT).

FOR THE VR OWNER (x, up, z): hand on the latch, fault on 57.989, 1.893, 39.889 -> 58.035, 1.863, 39.889; fixed x 58.030 -> 58.040; pin x 57.975 -> 57.985. Leaf's grip unmoved.

CHECKS. On 892afd7 and on c72e7bc: "DETERMINISM PASS" (five hashes), "SMOKE PASS", "GATE FAILED (1)" (branch only). On b1ac917, all six: the same three, measure "wrote out/measure.json" (all under, highest Quest frame 192 of 200), start "PASS", "FEED PASS". Measure, start, feed NOT run on the merges: UNKNOWN there.

NOT CURED: pin, boss and foot of the bar dark on dark wood.

RULING NEEDED: none. REQUEST: none new. My sandbox is present. Mails 519, 531, 548 read; queued after 464-1 and camera 8.

---

# rooms-c-42, the whole mail: Paintings, the latch of the window of J8 made out by itself (your mails 472 and 499, piece 472-1; room builder C to the lead), 1:25 PM MT, Dec 16

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a
Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED = from a mail, a file or
git. READ = read by me in a file or in my own log, not measured again. WORKED OUT = reckoned by me from measured or stated
numbers. UNKNOWN = not known to me. Times are Mountain Time. ROUGH: Paintings stays a rough room, 4 of 10 at most by my
own eye; nothing here is called finished.

## 1. What is sent

- Bundle `rooms-c-42.bundle`: 2,999,237 bytes, sha256 ec44e04c01c8ae0a2b9b01032c247f76eb3a1b487d83fdd083ace4a759a8ec0c; `git bundle verify` says it is okay; it holds `origin/build..team/rooms-c` (`build` at 20b4350), tip 892afd7; the 6 commits it needs (52b4663, 6e89ccb, 507d42a, ce7438b, 20b4350, cffd4cd) are all on `build` (MEASURED: `git merge-base --is-ancestor`).
- Commits not on `build` (build fetched again at 1:25 PM MT, Dec 16, right before the bundle was cut: still 20b4350):
  `d967013` (on 6e89ccb and 52b4663): Merge origin/build (52b4663) into team/rooms-c before rooms-c-38
  `84fee09` (on d967013): Storage: the valve of the fault J4 on the water pipe and its wheel, a loose part the fix moves
  `1862ba2` (on 84fee09 and 507d42a): Merge origin/build (507d42a) into team/rooms-c before rooms-c-38
  `932bbc5` (on 1862ba2): Paintings: the hung night light moves 3.3 m north for the row H19-6m
  `4167976` (on 932bbc5): Storage: a hung night light before the crate pile and a dust sheet on its west face (465-1, row H2-6m)
  `b1ac917` (on 4167976): Paintings: the latch of the window of J8 made out by itself (472-1)
  `cd596a2` (on b1ac917 and ce7438b): Merge origin/build (ce7438b) into team/rooms-c before rooms-c-42
  `c72e7bc` (on cd596a2 and cffd4cd): Merge origin/build (cffd4cd) into team/rooms-c before rooms-c-42
  `892afd7` (on c72e7bc and 20b4350): Merge origin/build (20b4350) into team/rooms-c before rooms-c-42
- THE TIP IS A MERGE, `892afd7`, ON TWO MERGES, `c72e7bc` and `cd596a2`: build moved three times while this bundle
  was proved. First from 507d42a to ce7438b (fetched 12:23 PM MT today, merged 12:33 PM as cd596a2); then, while I
  proved that merge, to cffd4cd (fetched 12:57 PM MT, merged 12:57 PM as c72e7bc); then, while I proved that one, to
  20b4350 (fetched 1:21 PM MT, merged 1:21 PM as 892afd7). Merges, not rebases; no conflict; none of my files and no
  built file of mine is changed by any (MEASURED: `git diff b1ac917 892afd7` on my rooms' files shows nothing).
  THE THIRD MOVE BRINGS RECORDS ONLY: 40 files, all under `kit/` but three pictures under `deliver/`; no file under
  `src/`, `tools/`, `config/`, `data/`, `pipeline/` or `public/` and not `package.json` (MEASURED: `git diff
  --name-only c72e7bc 892afd7`). So on 892afd7 I ran the three quick checks only and did not run the rows a fourth
  time; I did not wait for build to stand still. What ran on b1ac917, on cd596a2, on c72e7bc and on 892afd7 is said
  in section 8, check by check, each with its commit.
- THE PARTS CHECK COUNTS 17 CHECKS, NOT 16, FROM BUILD cffd4cd ON (its `tools/parts.mjs` changed there, not by me):
  16 of 16 on b1ac917 and on cd596a2, 17 of 17 on c72e7bc, PASS on both settings each time, and the places of the
  hand the same to the last figure (MEASURED, section 8).
- This piece is one commit alone, `b1ac917`, "Paintings: the latch of the window of J8 made out by itself (472-1)":
  three files, `pipeline/blender/rooms/paintings.py`, `data/rooms/paintings.json`, `data/props.json`.
  By `git show --numstat`: `paintings.py` 15 lines in and 7 out, `data/rooms/paintings.json` 3 and 3, `data/props.json` 1 and 1 (MEASURED). No built file of the room and no loose shape changes its
  bytes (section 6). The trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` stands once in its message (MEASURED).
- The commits before it in the bundle are rooms-c-38 to rooms-c-40 (Storage's valve of J4; Paintings' hung light for
  H19; Storage's hung light and sheet), which you have and accepted for rough use in mail 499; they are in the bundle only
  because `build` does not hold them yet. Nothing in them is changed. rooms-c-37 is on `build` now (STATED, git).
- `data/rooms.json` is not committed and never was by me; the Play builder's fold is asked for in mail 499.
- No file outside my brief was edited. `pipeline/blender/room.py` is build's blob 06fe7808 (R192; STATED, git).
- No paid credit was spent, nothing was pushed or published, and I wrote to nobody but you. STATED.
- MY SANDBOX IS PRESENT (your mail 499, "tell me of any missing sandbox"): the clone, the tools, Blender 4.5.3 and my
  log `out/work/LOG.md` are all here and were used for this bundle. Nothing of mine is missing. STATED.
- Tries used for the row: 1 of 3.

## 2. What is changed, and what is not (as asked in rooms-c-42-ask, try 1; ruled in mail 499)

Changes (two lines of `paintings.py` that count, the rest are words):

- `LATCH_AT`: the pin stands 1.5 cm west of the middle of the window instead of 2.5 cm: x 57.975 -> 57.985. It is still on
  the west leaf's meeting stile (57.958 to 57.998), 1.3 cm from its east edge; the boss (radius 1.1 cm) stays on the wood
  (57.974 to 57.996). WORKED OUT from the file's numbers.
- `RAISE`: the latch is lifted 25 degrees over level while the fault is on, instead of 75. So the bar leans out to the
  east over the opening the east leaf has left, a dark tab before the night sky.
- The words at the head of the file and in the latch's docstring say this, with the reason (your mail 472).
- A stale pair of lines at the head of the file (lines 16 and 17) is set right: they said the mouth of the hung shade
  stands above what H19's view shows. Since 932bbc5 (rooms-c-39) the lit inside of the shade does show in the upper part
  of that view. Words only.

Does not change:

- NO EXTRA LIGHT (your word): no lamp, no light, no glow, no paler surface, no plate, no mark. `LAMPS` of the room is
  untouched; the light level and `look.bake.level` are untouched.
- The latch's shape: same bar (6.5 cm from the pin, 1.8 cm wide, 8 mm thick), same boss, same knob, same painted metal.
  MEASURED: `public/props/window_latch.glb` keeps its 5,048 bytes and its hash (0c241c301ec9b114).
- The room itself: `paintings.glb`, `paintings_light.exr` and `paintings_air.exr` keep their bytes and hashes (section 6).
- The east leaf, its pull, the keep on it, the red mark of the fault, the fix's words and shares (leaf 2, latch 1).

What held the row before (MEASURED on the check's pictures): lifted 75 degrees, the bar stood nearly upright and lay
wholly before the west leaf's meeting stile, a dark painted bar on dark wood (desktop: the latch read 18.1, what is
behind it 14.9; Quest setting 10.5 on 7.1). East of the stile's edge stands the opening the east leaf has left, with the
night sky in it. The upright bar did not reach it; the leaning bar does.

## 3. The rows of J8, before and after (MEASURED; `npm run play -- --only buttons --who J8 --shots`, both settings)

Before: run at 10:31 to 10:46 PM MT, Dec 15, with rooms-c-39's Paintings in the tree (the tool's record says 1862ba2,
the tip when that run began; READ in my log). Paintings' built files and the two loose shapes are the same there and at
4167976 (STATED, git). After: on the commit b1ac917 itself (the tool's record says b1ac917), ended 11:45 AM MT (desktop, 594 s) and 11:50 AM MT (Quest setting, 309 s) today. Bar of the
row: half of the part's own pixels or more differ by more than 12 of 255 from the same picture without it, by 16 or more
in the mean, in both halves of the blink of the red mark.

| row, setting | before | after (b1ac917) |
|---|---|---|
| J8-leaf-dark-1m, desktop | PASS: 20389 pixels over 12 of 255, differing by 86.4 in the mean of 30992 own pixels (the bright half; the dim half: 20393 by 86.4 of 30977) | PASS: 20389 pixels over 12 of 255, differing by 86.4 in the mean of 30991 own pixels (the bright half; the dim half: 20393 by 86.4 of 30976) |
| J8-leaf-lit-1m, desktop | PASS: 23468 pixels over 12 of 255, differing by 82.8 in the mean of 30992 own pixels (the bright half; the dim half: 23482 by 82.8 of 30977) | PASS: 23468 pixels over 12 of 255, differing by 82.8 in the mean of 30991 own pixels (the bright half; the dim half: 23482 by 82.8 of 30976) |
| J8-latch-dark-1m, desktop | FAIL: 1 pixels over 12 of 255, differing by 32.3 in the mean of 186 own pixels (the dim half; the bright half: 1 by 33.4 of 186) | PASS: 129 pixels over 12 of 255, differing by 92.7 in the mean of 206 own pixels (the dim half; the bright half: 129 by 92.7 of 205) |
| J8-latch-lit-1m, desktop | PASS: 179 pixels over 12 of 255, differing by 35.6 in the mean of 186 own pixels (the bright half; the dim half: 179 by 35.6 of 186) | PASS: 200 pixels over 12 of 255, differing by 53.3 in the mean of 205 own pixels (the bright half; the dim half: 201 by 52.9 of 206) |
| last line, desktop | `PLAY FAIL: 3 pass, 1 fail` | `PLAY PASS: 4 pass, 0 fail` |
| J8-leaf-dark-1m, quest | PASS: 20708 pixels over 12 of 255, differing by 99.3 in the mean of 30654 own pixels (the bright half; the dim half: 20708 by 99.3 of 30654) | PASS: 20708 pixels over 12 of 255, differing by 99.3 in the mean of 30654 own pixels (the bright half; the dim half: 20708 by 99.3 of 30654) |
| J8-leaf-lit-1m, quest | PASS: 23741 pixels over 12 of 255, differing by 96.3 in the mean of 30654 own pixels (the bright half; the dim half: 23741 by 96.3 of 30654) | PASS: 23741 pixels over 12 of 255, differing by 96.3 in the mean of 30654 own pixels (the bright half; the dim half: 23741 by 96.3 of 30654) |
| J8-latch-dark-1m, quest | FAIL: 1 pixels over 12 of 255, differing by 26.6 in the mean of 186 own pixels (the bright half; the dim half: 1 by 26.6 of 186) | PASS: 129 pixels over 12 of 255, differing by 91.4 in the mean of 206 own pixels (the bright half; the dim half: 129 by 91.4 of 206) |
| J8-latch-lit-1m, quest | PASS: 182 pixels over 12 of 255, differing by 39.3 in the mean of 186 own pixels (the bright half; the dim half: 182 by 39.3 of 186) | PASS: 201 pixels over 12 of 255, differing by 59.1 in the mean of 206 own pixels (the bright half; the dim half: 201 by 59.1 of 206) |
| last line, quest | `PLAY FAIL: 3 pass, 1 fail` | `PLAY PASS: 4 pass, 0 fail` |

The row that failed, closer:

| J8-latch-dark-1m | desktop before | desktop after (b1ac917) | Quest before | Quest after (b1ac917) |
|---|---|---|---|---|
| own pixels | 186 | 206 (dim half), 205 (bright half) | 186 | 206, 206 |
| wanted (half) | 93 | 103 | 93 | 103 |
| wanted with 5 in 100 of it to spare (WORKED OUT: 103 x 1.05 = 108.15) | 98 | 109 | 98 | 109 |
| got, over 12 of 255 | 1 | 129 and 129 | 1 | 129 and 129 |
| share of own pixels (WORKED OUT) | 0.5 in 100 | 62.6 in 100 | 0.5 in 100 | 62.6 in 100 |
| mean difference of those | 32.3 | 92.7 | 26.6 | 91.4 |
| the latch reads / behind it | 18.1 / 14.9 | 30.1 / 110.3 (other half 30.5 / 110.8) | 10.5 / 7.1 | 19.4 / 96.8 |
| second count beside the aiming dot (mail 420) | 1 of 170, 85 wanted | 129 of 190, 95 wanted | 1 of 170 | 129 of 190 |
| from the fault's own stand (58, 39.2; 0.74 m), over 12 | 3 | 238 | 3 | 238 |
| result | FAIL | PASS | FAIL | PASS |

- The numbers on the commit are the numbers of the try as I sent them in rooms-c-42-ask: MEASURED by setting the two records side by side: of the 3,288 numbers and words the tool wrote for the four rows on the two settings, not one differs between the try (4:37 to 4:57 AM MT) and the commit. So the closer table is the try's, with the commit's name on it.
- No light of the hand counts: the row is the one with the flashlight off.
- The stand of the checker at 1 m moved with the pin: 57.975, 38.91 -> 57.985, 38.91.
- The whole picture of the check is not lighter: its mean, flashlight off, is 46.51 -> 46.43 (desktop) and 45.88 -> 45.82 (Quest setting); with the flashlight on 50.62 -> 50.57 and 50.46 -> 50.44. MEASURED by me on the tool's pictures.
- Stop rule (mail 260): no row of J8 goes from PASS to FAIL; the one FAIL row is cured; no PASS row falls.

## 4. The place of the hand, for the VR builder and the night builder (your mail 472, 472-1; mail 499)

`npm run parts -- --fault J8`, on b1ac917: `PARTS PASS: 16 of 16 checks, seed 3, fault J8, the page's own record` on the desktop (79 s, ended 11:51 AM MT) and on the Quest setting (54 s, ended 11:52 AM MT). MEASURED.

The place where the hand takes hold MOVES for the latch; it does not move for the leaf. In map metres (x, up, z):

| thing | before (4167976) | now (b1ac917) | how known |
|---|---|---|---|
| the latch's pin (the place of `window_latch` in `data/props.json`, turned 180) | 57.975, 1.840, 39.910 | 57.985, 1.840, 39.910 | STATED, the file |
| the hand on the latch, FAULT ON (latch lifted) | 57.989, 1.893, 39.889 (WORKED OUT) | 58.035, 1.863, 39.889 | MEASURED now: the parts check's own grip, 58.0348, 1.8632, 39.889, the same on both settings |
| the hand on the latch, FIXED (latch dropped) | 58.030, 1.840, 39.889 (WORKED OUT) | 58.040, 1.840, 39.889 | MEASURED now: 58.0399, 1.84, 39.889 |
| the hand on the east leaf, fault on (leaf open 50 degrees) | 58.304, 1.700, 39.323 | the same | MEASURED now: 58.304, 1.7, 39.3232 |
| the hand on the east leaf, fixed (leaf shut) | 58.022, 1.700, 39.880 | the same | MEASURED now: 58.022, 1.7, 39.88 |
| the red mark of the fault | 58.000, 1.180, 39.820 | the same | STATED, the file (`TELL`) |
| the stand of the job | 58.0, 39.2 | the same | STATED, the map |

- In the room's record (`data/rooms/paintings.json`, the latch's entry of `move`): `from` -75 -> -25; `grip` [-0.0142,
  0.0531, 0.021] -> [-0.0498, 0.0232, 0.021] (the knob with the body at `from`, in the body's own space, as the README
  asks). `to`, `axis`, `kind`, `share` are as before. The leaf's entry is untouched.
- So with the fault on, the hand's place on the latch moves 4.6 cm east and 3.0 cm down; it now stands over the opening,
  3.7 cm east of the west leaf's edge, not before the stile. Fixed, it moves 1.0 cm east.
- How to turn the record into the map: the body is placed turned 180 degrees about the upright, so map x = place x - own
  x, map z = place z - own z, up = place up + own up. WORKED OUT, and it agrees with the parts check's grip to 0.1 mm.

THE CLOSED GRIP TAB AND THE GLASS (your mail 499: "keep the closed grip tab if it does not pass through glass"): KEPT.
It does not pass through glass.

- MEASURED in the built room (`public/rooms/paintings.glb`, read with my own reader): the pane of the window is one flat
  piece of four corners in the part `paintings_case`, x 57.2 to 58.8, 1.2 to 2.6 m up, at z 39.980.
- WORKED OUT from `paintings.py` and the latch's place: the bar of the latch stands at z 39.896 to 39.904, its knob out to
  39.882 (toward the room); the east leaf's wood at 39.910 to 39.950. So the whole latch is on the room's side of the leaf,
  and the nearest point of the bar is 7.6 cm before the pane. The east leaf carries no glass of its own (READ in the
  file: a frame of four members); the grey-box's own sky pane stands at the wall's middle, z 40.0 (READ), behind that.
- Dropped, the bar's end stands at x 58.050, 8 mm past the east leaf's meeting stile (58.002 to 58.042). In my near
  stills of this morning (the picture of my low note, `rooms-c-42b-1`) the tab is 27 pixels long and 57 high where the
  stile is 118 pixels wide (MEASURED there). Picture 4 here shows it from the job's stand.
- Dropped, the bar lies in the keep on the east leaf (the keep at x 58.004 to 58.020). Lifted 25 degrees, the bar's under
  side over the keep stands at 1.840 to 1.847 m, the keep's rest at 1.831 m: the leaf shuts under the lifted bar without
  the two shapes passing through each other (WORKED OUT; the parts check's picture of the half-done fix shows no clash).

## 5. The room is as dark as it was: the hides of Paintings and its measure point (mail 262)

Before: the rows of rooms-c-39 (932bbc5, run Dec 15). After: b1ac917 (before the merges), run 11:14 AM to 11:35 AM MT today. MEASURED.
The hides' rows were not run again on the merges; the measure point's stills and the measure at the four points were, on cd596a2 and on c72e7bc (section 8).

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H19, 6 m | 153 by 22.5, PASS | 153 by 22.5, PASS |
| desktop H19, 3 m | 498 by 26.8, PASS | 498 by 26.8, PASS |
| desktop H19-lamplighter, 3 m | 270 by 28.3, PASS | 270 by 28.3, PASS |
| desktop H19-listener, 3 m | 156 by 29, PASS | 156 by 29, PASS |
| desktop H20, 3 m | 35 by 21, PASS | 35 by 21, PASS |
| desktop H20-lamplighter, 3 m | 148 by 50.2, PASS | 148 by 50.2, PASS |
| desktop H20-listener, 3 m | 174 by 40.3, PASS | 174 by 40.3, PASS |
| desktop last line | `PLAY PASS: 8 pass, 0 fail` | `PLAY PASS: 8 pass, 0 fail` |
| quest H19, 6 m | 155 by 25, PASS | 155 by 25, PASS |
| quest H19, 3 m | 501 by 28.4, PASS | 501 by 28.4, PASS |
| quest H19-lamplighter, 3 m | 310 by 28, PASS | 310 by 28, PASS |
| quest H19-listener, 3 m | 180 by 29.3, PASS | 180 by 29.3, PASS |
| quest H20, 3 m | 39 by 24.5, PASS | 39 by 24.5, PASS |
| quest H20-lamplighter, 3 m | 173 by 45.1, PASS | 173 by 45.1, PASS |
| quest H20-listener, 3 m | 198 by 42.3, PASS | 198 by 42.3, PASS |
| quest last line | `PLAY PASS: 8 pass, 0 fail` | `PLAY PASS: 8 pass, 0 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H19 | 14.00 / 0.01 PASS | 14.00 / 0.01 PASS |
| desktop H20 | 13.01 / 0.01 PASS | 13.01 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H19 | 14.66 / 0.01 PASS | 14.66 / 0.01 PASS |
| quest H20 | 19.35 / 0.01 PASS | 19.35 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: NONE: every row above is the same to the last figure.
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

The measure point of Paintings (eye 59.5, 1.62, 39.5 looking at 49.1, 1.5, 30.1), flashlight off, 1,600 by 900, with the
east leaf and the latch shown in both (the still tool's `--things window_leaf@J8=1,window_latch@J8=1`); before = the tip
4167976 at 11:08 AM MT today, after = b1ac917. MEASURED in the pictures:

| setting | mean, before -> after | share over 16, in 100 | pixels that differ at all | calls and triangles of the still after |
|---|---|---|---|---|
| Quest setting | 13.564 -> 13.564 | 11.04 -> 11.04 | 0 of 1,440,000 | 132 and 390,718 |
| desktop | 11.658 -> 11.658 | 14.80 -> 14.80 | 0 of 1,440,000 | 148 and 972,236 |

- The window of J8 is not in that view (the eye stands in the south-east corner and looks north-west, away from the south
  wall); so the two pictures of each setting are the same to the pixel. Picture 1.
- The room's built files have the same bytes, so the rows above had to come out the same; they did, to the last figure.

## 6. Built files, bytes, second build, build time (MEASURED)

| file | bytes | sha256 (first 16) | against 4167976 |
|---|---|---|---|
| `public/rooms/paintings.glb` | 382,316 | 1d1b4e8bfe161b5e | the same |
| `public/rooms/paintings_light.exr` | 929,777 | ac7133aa7edb1680 | the same |
| `public/rooms/paintings_air.exr` | 43,959 | d5682392b56e3170 | the same |
| `public/props/window_leaf.glb` | 11,248 | da5e2a72ec873ee1 | the same |
| `public/props/window_latch.glb` | 5,048 | 0c241c301ec9b114 | the same |
| `data/props.json` | 33,822 (4167976: 33,822) | 817bcb60a42b6962 | one number (x of the latch) |
| `data/rooms/paintings.json` | 2,913 (4167976: 2,913) | 3ad73841826affd3 | `from` and `grip` of the latch |
| `pipeline/blender/rooms/paintings.py` | 51,307 (4167976: 50,263) | git blob b9c3aec0 | the change |

- Built twice from the committed file before the commit, at 11:08 to 11:14 AM MT today: the room in 154.8 s and 154.6 s,
  the loose shapes in 0.8 s and 0.7 s. The same bytes both times for the three files of the room and the two shapes
  (R220), and the same record both times.
- `room.py` blob 06fe7808, build's (R192). Stand-in rows: none (both shapes have `stand_ins: []`; READ in the file).
- The five built files in the tip 892afd7 and in 4167976 have these bytes and hashes (MEASURED now by `git show`), and the three text files the bytes and hashes of the table.

## 7. Draw calls and the measure rows

MEASURED by `npm run measure` on b1ac917 (section 8), all 46 rows "under". NO CALL MORE AND NO TRIANGLE MORE: set against the same check on 4167976 (rooms-c-40, the same machine), calls, shadow calls, triangles, programs, textures, geometries and the frame of two eyes are the same in every one of the 46 rows.

- `paintings`, Quest setting: 76 draw calls, of them 13 in the shadow map, the frame of two eyes 139 calls of 200 and 233,202 triangles, 148,724 triangles of one eye, 44 programs, 61 textures.
- `paintings`, desktop: 92 draw calls, of them 13 in the shadow map, 216,740 triangles of one eye, 48 programs, 78 textures.
- The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- The run of 11:33 to 11:35 AM MT at the four points round Paintings (`paintings`, `antiq`, `line-galleries`, `line-court`), set against the same four of rooms-c-39 (932bbc5): the same counts in all 8 rows, but for the whole building's triangles, 310,999 -> 311,459 (Quest setting) and 995,996 -> 996,456 (desktop): the 460 are Storage's hung light and sheet of rooms-c-40, not this piece.
- The loose shapes (`window_leaf`, `window_latch`) are the same files; this piece adds no shape, no material and no texture.
- On the first two merges (cd596a2, c72e7bc) the four points round Paintings were measured again: section 8, their lines on the measure. Not on 892afd7, which brings records only.

## 8. The six checks

BUILD MOVED THREE TIMES WHILE THIS BUNDLE WAS PROVED (507d42a -> ce7438b, fetched 12:23 PM MT; -> cffd4cd, fetched 12:57 PM MT; -> 20b4350, fetched 1:21 PM MT), so there are three merges and four sets of lines here: the tip 892afd7, the second merge c72e7bc, the first merge cd596a2, and the piece b1ac917 itself, where all six ran. Newest first.

ON THE TIP, THE THIRD MERGE 892afd7 (build 20b4350 merged at 1:21 PM MT today; that move of build is 40 files of record, 37 under `kit/` and 3 pictures under `deliver/`, and no file under `src/`, `tools/`, `config/`, `data/`, `pipeline/` or `public/`: MEASURED, `git diff --name-only c72e7bc 892afd7`; so the three quick checks only, each once, MEASURED here):
- `npm run determinism -- --samples 2`, the tree clean: last line "DETERMINISM PASS", exit 0, 58 s, ended 1:22:32 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`, the tree clean: last line "SMOKE PASS", exit 0, 126 s, ended 1:24:38 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`, the tree clean: last line "GATE FAILED (1)", exit 1, ended 1:24:39 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
- NOT RUN ON 892afd7 (UNKNOWN there; that merge changes mail, records and three pictures only): `npm run ownthings`, the rows of J8, the parts check, the measure point's stills, the measure. They ran on c72e7bc, next.
ON THE SECOND MERGE c72e7bc (build cffd4cd merged at 12:57 PM MT today; MEASURED here, each once):
- `npm run determinism -- --samples 2`, the tree clean: last line "DETERMINISM PASS", exit 0, 58 s, ended 12:58:21 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`, the tree clean: last line "SMOKE PASS", exit 0, 124 s, ended 1:00:25 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`, the tree clean: last line "GATE FAILED (1)", exit 1, ended 1:00:27 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
- `npm run ownthings`, with my fold: last line "OWN THINGS PASS".
- The rows of J8 again (`npm run play -- --only buttons --who J8 --shots`), with my fold: desktop last line `PLAY PASS: 4 pass, 0 fail` (the tool's record says c72e7bcb; 602 s), Quest setting `PLAY PASS: 4 pass, 0 fail` (c72e7bcb; 319 s). J8-latch-dark-1m: desktop PASS, "129 pixels over 12 of 255, differing by 92.7 in the mean" of 206 own pixels; Quest setting PASS, "129 pixels over 12 of 255, differing by 91.4 in the mean" of 206.
  Set against the same rows on b1ac917: of the 3,288 numbers and words of the four rows on the two settings, NOT ONE DIFFERS (the run's own times and the commit's name left out).
- `npm run parts -- --fault J8` again: desktop `PARTS PASS: 17 of 17 checks, seed 3, fault J8, the page's own record`, Quest setting `PARTS PASS: 17 of 17 checks, seed 3, fault J8, the page's own record`; the places of the hand it measures are the same as on b1ac917 to the last figure on both settings (the table of section 4 holds).
- The measure point of Paintings again, flashlight off, the leaf and the latch shown, b1ac917 -> c72e7bc: Quest setting mean 13.564 -> 13.564, share over 16 11.04 -> 11.04 in 100, 0 of 1,440,000 pixels differ; desktop mean 11.658 -> 11.658, share over 16 14.80 -> 14.80 in 100, 0 of 1,440,000 pixels differ.
- `npm run measure -- --point paintings,antiq,line-galleries,line-court` on c72e7bc: 8 rows, every row "under"; `paintings` on the Quest setting 76 draw calls, the frame of two eyes 139 of 200. Against the same rows of the whole check on b1ac917: calls, shadow calls, triangles, programs, textures, geometries and the frame of two eyes THE SAME IN ALL 8.
- NOT RUN AGAIN ON THE MERGE (UNKNOWN there): the whole `npm run measure` (46 rows), `npm run measure -- --start --size 640x360` and `npm run feed`: they ran on b1ac917 with build 507d42a under it, below. The hides' rows of H19 and H20 likewise. I did not run them twice for one bundle (your word of Dec 13, the six once a bundle); all three run on the tip of rooms-c-41, which holds this one. If you want them on c72e7bc before you merge, say so: about 37 minutes here.

ON THE FIRST MERGE cd596a2 (build ce7438b merged at 12:33 PM MT today; the same set, each once, before build moved again; MEASURED here):
- `npm run determinism -- --samples 2`, the tree clean: last line "DETERMINISM PASS", exit 0, 57 s, ended 12:34:41 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`, the tree clean: last line "SMOKE PASS", exit 0, 123 s, ended 12:36:44 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`, the tree clean: last line "GATE FAILED (1)", exit 1, ended 12:36:46 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
- `npm run ownthings`, with my fold: last line "OWN THINGS PASS".
- The rows of J8 again (`npm run play -- --only buttons --who J8 --shots`), with my fold: desktop last line `PLAY PASS: 4 pass, 0 fail` (the tool's record says cd596a26; 590 s), Quest setting `PLAY PASS: 4 pass, 0 fail` (cd596a26; 303 s). J8-latch-dark-1m: desktop PASS, "129 pixels over 12 of 255, differing by 92.7 in the mean" of 206 own pixels; Quest setting PASS, "129 pixels over 12 of 255, differing by 91.4 in the mean" of 206.
  Set against the same rows on b1ac917: of the 3,288 numbers and words of the four rows on the two settings, NOT ONE DIFFERS (the run's own times and the commit's name left out).
- `npm run parts -- --fault J8` again: desktop `PARTS PASS: 16 of 16 checks, seed 3, fault J8, the page's own record`, Quest setting `PARTS PASS: 16 of 16 checks, seed 3, fault J8, the page's own record`; the places of the hand it measures are the same as on b1ac917 to the last figure on both settings (the table of section 4 holds).
- The measure point of Paintings again, flashlight off, the leaf and the latch shown, b1ac917 -> cd596a2: Quest setting mean 13.564 -> 13.564, share over 16 11.04 -> 11.04 in 100, 0 of 1,440,000 pixels differ; desktop mean 11.658 -> 11.658, share over 16 14.80 -> 14.80 in 100, 0 of 1,440,000 pixels differ.
- `npm run measure -- --point paintings,antiq,line-galleries,line-court` on cd596a2: 8 rows, every row "under"; `paintings` on the Quest setting 76 draw calls, the frame of two eyes 139 of 200. Against the same rows of the whole check on b1ac917: calls, shadow calls, triangles, programs, textures, geometries and the frame of two eyes THE SAME IN ALL 8.

BEFORE THE MERGES, ALL SIX RAN ON b1ac917 (the piece itself, on build 507d42a), once each, 11:52:43 AM MT to 12:32:36 PM MT, Dec 16. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 59 s, ended 11:53:42 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 126 s, ended 11:55:48 AM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 11:55:50 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed; build's own file does not hold the Staff room's, Storage's and Paintings' records of rooms-c-38 to 42 yet; the tracked files that stood changed when they began, by `git status`: `M data/rooms.json`):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 682 s, ended 12:07:13 PM MT; 46 rows, EVERY ROW "under".
  `paintings`, Quest setting: 76 draw calls, of them 13 in the shadow map, the frame of two eyes 139 calls (budget 200) and 233,202 triangles, 148,724 triangles of one eye, 44 programs, 61 textures: "under".
  `antiq`, Quest setting: 49 draw calls, of them 14 in the shadow map, the frame of two eyes 84 calls (budget 200) and 125,140 triangles, 81,914 triangles of one eye, 39 programs, 54 textures: "under".
  `line-galleries`, Quest setting: 82 draw calls, of them 16 in the shadow map, the frame of two eyes 148 calls (budget 200) and 314,138 triangles, 196,923 triangles of one eye, 51 programs, 59 textures: "under".
  `line-court`, Quest setting: 81 draw calls, of them 16 in the shadow map, the frame of two eyes 146 calls (budget 200) and 302,006 triangles, 184,562 triangles of one eye, 46 programs, 59 textures: "under".
  `paintings`, desktop: 92 draw calls, of them 13 in the shadow map, 216,740 triangles of one eye, 48 programs, 78 textures: "under".
  `antiq`, desktop: 65 draw calls, of them 14 in the shadow map, 81,930 triangles of one eye, 43 programs, 71 textures: "under".
  `line-galleries`, desktop: 98 draw calls, of them 16 in the shadow map, 463,941 triangles of one eye, 55 programs, 76 textures: "under".
  `line-court`, desktop: 97 draw calls, of them 16 in the shadow map, 388,578 triangles of one eye, 50 programs, 76 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 631 s, ended 12:17:44 PM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 193 and 193, textures 67, the same pictures with and without the loading step: yes, errors 0, the loading step 56,514 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 203 and 203, textures 84, the same pictures with and without the loading step: yes, errors 0, the loading step 37,382 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 892 s, ended 12:32:36 PM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.9 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 48.8 and 94.3; 7 Service corridor 45.4 and 95.5; 8 Storage 62.7 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against the same check on 4167976 (rooms-c-40, the same machine), calls, shadow calls, triangles, programs, textures and the frame of two eyes in the 46 rows that both hold (0 rows of the check have no row there): THE SAME IN EVERY ROW.
- Beside the six, `npm run ownthings` on b1ac917 with my fold: last line "OWN THINGS PASS". MEASURED.

## 9. What I see in the pictures, and what is not cured

- Flashlight off, from 1 m (picture 2): before, the latch cannot be told from the stile but for one pixel; now a dark
  slanted tab stands out to the east of the stile before the sky, on both settings. It reads as a small lever, not as a
  thing of its own kind until one is close or lights it. The white dot at its foot is the game's aiming dot, not the pin.
- The whole picture of the check (picture 3): the tab is small (about 27 by 17 pixels of 960 by 540) but it is the only
  thing that breaks the straight edge of the stile. Nothing else in the picture changes that I can see.
- From the job's stand (picture 4): lifted, the latch shows as a tab; fixed, it lies across the two stiles and its end
  shows as a nub 8 mm past the east stile.
- NOT CURED, recorded and not hidden: (a) the pin, the boss and the foot of the bar (77 of 206 pixels, 37 in 100) are
  still dark on dark wood with the flashlight off; the row passes on the part before the sky alone. (b) The row leans on
  the sky behind the opening being brighter than the bar: from far to one side, where the dark wall is behind the bar,
  the tab will not show; NOT MEASURED from other places than the check's two. (c) A bar lifted 25 degrees looks less
  "undone" than an upright one. (d) The latch is plain: a flat bar, a round boss, a knob; no wear, no screw heads.
- ROUGH: 4 of 10 at most for the window as a thing; the room is not finished.

## 10. Decisions, open items, what needs a ruling

Decisions of mine:
- The bar before the opening, not a paler metal, a plate or the red mark: it adds no brightness and keeps the latch an old
  painted latch. The pin moved 1 cm and the lift lowered to 25 degrees together, because the lift alone fell short by my
  reckoning (50.2 in 100 against 52.5 wanted).
- The dropped tab kept (your word), 8 mm past the east stile.
- The checks of Paintings' hides and measure point run again although the room's bytes did not change (mail 262).

Open items of mine after this bundle:
- Your low mails 519 (R397: the grip of the open H19, with my list of spots for R302) and 531 (R401: a short proposal for
  finding the controls of J2 and J3 with the flashlight off) are read and stand on my list after 464-1 and camera 8, in
  that order: R397 as a bundle of its own (rooms-c-43), R401 as a note. Nothing of them is in this bundle.
- NEXT: 464-1, the Workshop, try 3, as rooms-c-41 (your mail 499), with J3 seen from the job's stand, the door and the
  wider room, and the back of the panel only if it cures the bright three-cornered spot without a regression.
- Camera 8 (Storage) and its darker picture, for lost player information (mail 499): a first reading and what I measure
  next are in section 12; the numbers come with rooms-c-41.
- Waiting for quality (mail 499): the flat sheet, the nearly invisible shade and the wall texture of Storage; words in
  `storage.py` lines 40 to 58; the hood's seams of the hung lights.
- Every row that fails in the record stays counted; none was taken out or re-made by me.

NEEDS A RULING: nothing new. If the VR builder or the night builder holds the latch's old place anywhere by number, the
table of section 4 is what to follow.

REQUEST: none new. REQUEST 1 of rooms-c-39 stands.

## 11. Pictures (JPG, quality 88; each looked at three ways: 480 wide, full size part by part, brightened four times)

- Picture 1, `rooms-c-42-1-paintings-measure-point-flashlight-off-before-after.jpg` (1590 by 1008, 158,497 bytes): THE MEASURE POINT OF PAINTINGS, FLASHLIGHT OFF, before (left, the tip
  4167976) and after (right, b1ac917), Quest setting above, desktop below; stills of 1,600 by 900 shown 780 wide, the east
  leaf and the latch shown in all four. The same to the pixel before and after on each setting (MEASURED: 0 pixels differ).
  What is in it: a dark room, one lit bay with frames far off, a pale pool on the floor boards, a thin bright stroke at
  the upper right (the edge of a lit fitting), the dark block of the confessional at the right. At 480 wide: dark, the lit
  bay and the pool told, nothing else. Brightened four times: walls, frames, floor boards and partitions all there, the
  desktop grainier than the Quest setting, no black hole and no banding I can see.
- Picture 2, `rooms-c-42-2-j8-latch-from-1m-before-after.jpg` (1590 by 1790, 259,768 bytes): THE ROW: the latch from 1 m, the check's own pictures, 130 by 90 pixels enlarged
  6 times; flashlight off on the desktop (row 1) and on the Quest setting (row 2), flashlight on on the desktop (row 3);
  before left, after right. East is left. Before, flashlight off: the dark stile and the cross bar of the west leaf
  before the sky, and no latch to be told. After: a dark slanted tab leans out of the stile into the sky. Row 3 shows
  where the latch was (a pale upright bar on the stile) and is (the same bar, leaning). The pale dot is the game's aiming
  dot. At 480 wide the tab is a small dark stroke, told. Brightened four times: the sky goes white, the tab stays dark
  with the flashlight off and goes white with it on; a thin paler line runs down the east edge of the stile in all six.
- Picture 3, `rooms-c-42-3-j8-whole-check-picture-flashlight-off-before-after.jpg` (1590 by 1008, 200,547 bytes): THE WHOLE PICTURE OF THE CHECK from 1 m, flashlight off, before and after, desktop
  above, Quest setting below (960 by 540, shown 780 wide): the window from below, the night sky in it, the yard light
  outside as a bright fitting at the top, the open east leaf edge-on at the left with its pull, the game's own words
  ("E, held: Reach up, pull it shut, drop the latch (3.0 s)") and the red mark at the foot. After: the same, with the
  small dark tab at the stile's mid height. At 480 wide the tab is a tick of two or three pixels at the stile; I find it
  because I know where it is, and would not swear a player does. Brightened four times: the sky white, the wall and the frame the same before and after.
- Picture 4, `rooms-c-42-4-j8-from-the-job-stand-fault-on-and-fixed.jpg` (1590 by 1779, 256,649 bytes): FROM THE JOB'S STAND (0.74 m), the parts check's own pictures on b1ac917, the
  hand's light on: fault on (left) and fixed (right); row 1 the whole picture on the desktop, rows 2 and 3 the latch
  enlarged 6.5 times on the desktop and on the Quest setting. Fault on: the open window, the red mark, the pool of the
  hand's light on the wall under the sill, the latch a dark tab leaning out of the stile. Fixed: both leaves shut, the
  mark green, the latch lying across the two stiles, its end a small nub past the east stile before the sky: THE CLOSED
  GRIP TAB. At 480 wide: in the enlarged rows the lifted tab is plain and the nub a small bump, both told; in the whole
  picture of row 1 neither can be told. Brightened four times: sky white, the wood's
  grain shows, the nub and the tab dark. The hand's light does not reach the latch from here: it lights the wall below.
- NOT SENT, for the four-picture limit: the views from inside H19 and H20 (every row the same as in rooms-c-39, whose pictures you have); the near stills of the dropped latch (you have them as `rooms-c-42b-1` of my low note of 5:17 AM MT); the lit row on the Quest setting; the parts check's pictures of the half-done fix. All are in my clone under `out/work/j8l/`. None is held back for how it looks.

## 12. Camera 8 (Storage), the darker picture: where I stand (mail 499; not part of this bundle)

- MEASURED from my own records of the feed check: camera 8's picture read 79.4 in the mean in all seven records I hold
  from rooms-c-32 to rooms-c-39 (932bbc5), and 62.7 on rooms-c-40 (4167976); rooms-c-39 and rooms-c-40 ran on the same
  `build` 507d42a. So the fall comes with the hung light and the dust sheet, not with anything else. From rooms-c-39 to
  rooms-c-40 the other eight cameras' means did not move.
- WHY, READ in `src/game/tablet.js` lines 18 to 26 (not my file; not edited): the tablet gives a camera's picture a gain
  "as a security camera has in low light": a picture whose mean is under `stage.feed.level` (0.04) is shown brightened
  until its mean reaches that level. The hung light's pool and the pale sheet stand in camera 8's view and raise the mean
  of what the camera sees, so the gain falls, and the walls, the ceiling and the shelving are shown darker than before.
  WORKED OUT from the two pictures: the middle value falls 68.3 -> 52.0 and the darkest twentieth 37.0 -> 26.3.
- SEEN in the two pictures (320 by 178, enlarged, as they are and brightened four times): the shelving, the aisles, the
  floor's pools, the wall light and the green marks are told in both; no shape of the room that was told before is lost
  that I can find. There is NO CREATURE in either picture, so they do not answer your question.
- WHAT I MEASURE NEXT (a tool of my own in `out/work/`, not committed, made after `tools/feed.mjs`; no file of anyone
  is edited): the tablet up on camera 8 in the live game, the night held at one step, the Listener and the Lamplighter
  stood (`window.__game.stand`, the test-only word of R111) at 16 places of Storage, each picture against the same
  picture without the creature, by the hand-play checker's measure (squares of 4 pixels differing by more than 12, twelve
  or more, by 16 or more in the mean); once on the tip's Storage and once with the Storage of rooms-c-39 put in the tree
  for the run only. The table comes with rooms-c-41, or in a low note if it is ready sooner.
