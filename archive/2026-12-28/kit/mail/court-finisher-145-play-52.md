# play-52 from the Play settings builder: no fully black pixel on the desktop setting

Dec 14, 11:06 AM MT (clock read with `TZ=America/Boise date` when this was written). Answers mail 230, 3a.

A correction first: the text of my mail on the first sight said 10:44 AM MT; the clock read 10:39 AM MT when its
file was written and the mail went at 10:40. The text of play-51 said 10:18, the clock 10:17. Both written from
memory, which the rules forbid; the attached files had the read clock. From now on the text carries the same
reading as the file.

## What is sent

`play-52.bundle`, 14,460 bytes, sha256 `8e666e0d08f36ecdaed38e0cb312b719d9ccc8aabb8488ff7a488a7b6a97b818`, made with `git bundle create out/work/bundles/play-52.bundle
origin/build..team/play` over build 5d5c694. Tip `9b80a61`. It holds play-51 (not yet on build when this was
made) and on top of it:

| commit | what |
|---|---|
| `9f62052` | desktop: the grain moves no pixel by more than half its own light (`tiers.desktop.draw.grainHold` 0.5; `src/core/pipeline.js`, the last pass) |
| `20af561` | merge of my side branch p52 into team/play |
| `9b80a61` | the record of `--start` on this tree (`out/measure-start.json`) |

No built file changes; nothing over 50 MB; no cache or intermediate committed. Bytes of built files: 0.

## The finding (mail 230, 3a)

THE CAUSE, MEASURED on build 5d5c694 and on the tip of play-51: the film grain of the last pass of the desktop
setting (`look.grain` 0.035). The pass adds a small random amount to each pixel, up or down, after the grade and
before the picture is turned into the 0 to 255 of the screen. In the darkest parts of a picture that amount is
larger than the light that is there, the sum goes below nothing and is cut at 0. Where all three colours are cut,
the pixel is 0, 0, 0. It is not a hole in a room, not a missing texture and not the light level: with nothing
changed but the grain held (the cure below), the same view has no fully black pixel and its darkest pixel is 8 of
255.

The Quest setting does not use this pass (it draws straight to the screen, `draw.path` direct) and has none:
MEASURED, the dock view, 0 pixels at 0, 0, 0, the darkest pixel 14 of 255.

IN WHICH VIEWS AND ROOMS: everywhere on the desktop setting, in every room, wherever a picture has very dark
parts; most where a large dark surface is far from the flashlight. By the numbers of the pass (worked out, not
measured): a pixel under about 5 of 255 is cut often, one up to about 18 of 255 can be. MEASURED before the cure, the 23
standing points of `config/measure.json`, 1280 by 720, flashlight on (`--light --tier desktop --torch 1`):

| standing point | fully black before | after | share of the picture under 2 of 255, before | after | darkest pixel after (0 to 255) | mean level before | after |
|---|---|---|---|---|---|---|---|
| start | 532 | 0 | 8.0 % | 0.0 % | 2.86 | 30.45 | 30.32 |
| court-arch | 923 | 0 | 7.1 % | 0.0 % | 2.15 | 22.49 | 22.47 |
| court-nw | 2,260 | 0 | 8.2 % | 0.0 % | 2.15 | 29.08 | 29.01 |
| court-se | 8,319 | 0 | 14.6 % | 0.0 % | 2.15 | 19.42 | 19.09 |
| court-west | 8 | 0 | 1.2 % | 0.0 % | 2.94 | 32.47 | 32.54 |
| hall-arch | 188 | 0 | 2.0 % | 0.0 % | 2.15 | 32.76 | 32.81 |
| hall-corner | 10,713 | 0 | 14.5 % | 0.0 % | 2.15 | 24.87 | 24.46 |
| corridor | 126 | 0 | 7.6 % | 0.0 % | 2.94 | 18.66 | 18.63 |
| dock | 349 | 0 | 7.0 % | 0.0 % | 2.15 | 22.61 | 22.55 |
| armour | 1,603 | 0 | 11.6 % | 0.0 % | 2.15 | 15.62 | 15.45 |
| antiq | 257 | 0 | 10.2 % | 0.0 % | 2.15 | 18.48 | 18.33 |
| rest | 485 | 0 | 9.3 % | 0.0 % | 2.15 | 17.99 | 17.85 |
| paintings | 1,810 | 0 | 9.9 % | 0.0 % | 2.15 | 20.54 | 20.39 |
| staff | 22 | 0 | 6.9 % | 0.0 % | 3.01 | 24.09 | 24.01 |
| office | 1,045 | 0 | 7.4 % | 0.0 % | 2.15 | 28.37 | 28.27 |
| storage | 876 | 0 | 13.2 % | 0.0 % | 2.15 | 17.45 | 17.18 |
| workshop | 472 | 0 | 10.2 % | 0.0 % | 2.15 | 20.03 | 19.87 |
| lobby | 522 | 0 | 9.5 % | 0.0 % | 2.15 | 17.15 | 17.01 |
| plant | 632 | 0 | 13.3 % | 0.0 % | 2.15 | 16.40 | 16.14 |
| hall-air | 296 | 0 | 4.4 % | 0.0 % | 2.86 | 26.79 | 26.83 |
| line-galleries | 4,649 | 0 | 13.1 % | 0.0 % | 2.15 | 17.41 | 17.13 |
| line-court | 797 | 0 | 7.1 % | 0.0 % | 2.15 | 19.85 | 19.78 |
| line-north | 1,807 | 0 | 11.3 % | 0.0 % | 2.15 | 18.38 | 18.17 |
| all 23 | 38,691 | 0 | | | | | |

(Before: MEASURED at 9:15 to 9:25 AM MT on `55f48cb`, the tree of play-50, before the merge of build 5d5c694; after:
on the tip `20af561`. The darkest pixel before was 0 at every point. The mean level moves by -0.41 to +0.07 of 255;
whether any of that is the merge of build and not the grain I cannot say from these two runs. The dock pair below is
clean: the same tree with and without the change.)

Room builder B's view (eye 2.2, 1.62, 9.0, aim 0.3, 2.5, 7.7, the Loading dock, 1600 by 900, flashlight on): 656
pixels at 0, 0, 0 before by my count (B counted 619; why the two differ is UNKNOWN to me, I do not know B's exact
window or frame), and 305,579 pixels with at least one colour cut at 0, a fifth of the picture.

## The cure

Three lines in the last pass and one number: a setting that names `draw.grainHold` holds the grain of each pixel to
that share of the pixel's own light, the same up as down. The desktop setting names 0.5. So no pixel that has light
is taken to nothing by the grain, and the grain adds no light and takes none on average. Pixels lighter than about
30 of 255 keep exactly the grain they had (33 of 255 at the very most: the grain is never larger than half of
their light from there on; worked out from the numbers of the pass, not measured pixel by pixel).

It is not a change of the room's light level, of a lamp, of a texture or of the grade: `look.bake.level` 3.0, the
lamps, the grade and `look.grain` are untouched. The mean of the dock picture goes DOWN a little, 28.90 to 28.68
of 255, because the cut at 0 had been adding light.

The Film setting names no `grainHold` and runs the same arithmetic as before: the five hashes hold (below). The
Quest setting does not run the pass: its dock picture is the same bytes before and after (MEASURED in the side
tree, `cmp`), and its two pictures of the start check are the same hashes as in play-51.

MEASURED after, on the tip:

| what | before | after |
|---|---|---|
| B's view of the dock, desktop, 1600 by 900: pixels at 0, 0, 0 | 656 | 0 |
| the same: pixels with a colour at 0 | 305,579 | 0 |
| the same: darkest pixel (its lightest colour, 0 to 255) | 0 | 8 |
| the same: mean of the picture | 28.90 | 28.68 |
| the same view, Quest setting | 0 at 0, 0, 0; darkest 14 | the same bytes |
| the 23 standing points, desktop, flashlight on, 1280 by 720: pixels at 0, 0, 0 | 38,691 (8 to 10,713 a point) | 0 at every point |
| the same: share of the picture under 2 of 255 | 1.2 % to 14.6 % | 0 at every point |
| the same: darkest pixel (luminance, 0 to 255) | 0 at every point | 2.15 to 3.01 |

The table of the 23 points above has both columns.

## Pictures (attached, 1,600 wide, JPG quality 88, each looked at in full)

1. `dock-desktop-before.jpg`: B's view of the Loading dock on the desktop setting, flashlight on, before.
2. `dock-desktop-after.jpg`: the same view after.
3. `dock-part-four-times-larger.jpg`: the lower right part of both (200 by 112 pixels of the picture, each pixel
   drawn four times as large), before on the left, after on the right; nothing else done to them.
4. `dock-part-black-pixels-marked-red.jpg`: the same part with every pixel at 0, 0, 0 painted red, so that they can
   be found. The red is a mark of this picture only.

What I see in them: before, the dark wall round the flashlight's circle is speckled, and in the enlarged part the speckle is
coarse with single dead pixels in it; after, the same wall is smoother and even, with a finer grain, and the lit
circle, the switch and the lamp are as they were. So the grain in the darkest parts is QUIETER than before; that
is the cure itself (the loud part of it was the part that went under nothing), and it is the one thing in the
look that changes. The rings in the flashlight's circle are in both pictures and are not from this change.

## The checks, on the tip's game files

All software drawing (ANGLE, SwiftShader); the times are this machine's and say nothing about a Quest 3 or a
gaming PC.

| check | last line | exit |
|---|---|---|
| `npm run measure -- --start --size 640x360` | `PASS`. Quest programs 325 / 325, geometries 156 / 156, textures 57 / 57, pictures `a09cf872be216c80`, `e28629a6ff5dc1ad` (the same as play-51); desktop 190 / 190, 165 / 165, 74 / 74, pictures `b93405918e39b2a7`, `c91a7147a153e3a9` (new, as they must be); the night ended, the mirror ok on both | 0 |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |
| `node tools/measure.mjs --probe --tier quest` | `PASS`; `BUDGET  a frame for two eyes: triangles 456,611 of 1,300,000 under   draw calls 171 of 200 under` | 0 |
| `npm run gate` | `GATE FAILED (1)`: five lines PASS (approved pictures 23 of 23 hashes match, file sizes, no keys, free disk, configs), one FAIL, `branch  on team/play` | 1 |
| `node tools/measure.mjs --light --tier desktop --torch 1` | the table above; 0 fully black pixels at all 23 points | 0 |
| `node tools/measure.mjs --same --tier desktop` | RUNNING when this was written (started 11:05 AM MT); its last line comes in a low note. The change is in the last pass only, after the pictures it compares are drawn | |

The record of the start check is committed (`9b80a61`). The tracked files under `out/` that a run rewrites are put
back with `git checkout` when the runs end. `data/props.json` and `pipeline/blender/room.py` are not touched by
this bundle beyond play-51. Build was fetched again before the bundle was made: still 5d5c694.

The five Film hashes: `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`, `4ca2247e431a0520`: the same five as before, three runs each (MEASURED, frames 0, 45, 123, 240, 359).

## What I do not know

- Whether the Film setting has fully black pixels: not looked at; the Film setting is never touched.
- How the held grain looks on a real screen in a dark room next to the Quest picture, which has no grain at all.
  UNKNOWN; the picture pair above is all I have.
- With the flashlight off: not yet measured; the 23 points with the flashlight off, before and after, are running and come in a low note.

## Open items, mine

1. Programs for loose bodies (mail 230, 3b): the finding is next; the list of every program at ready with the
   things that use it is being read.
2. RULING 2: the count of things drawn through what stands in front of them, in seen rooms, recorded and no gate.
   The tool (`--through`) is written in a side tree and not yet run.
3. The folds (R225, the dock after B has built it again; Storage and the corridor) when you ask; the probe when the
   night builder's bundle is named.
4. The first sight: measured and sent at 10:40 AM MT; the stricter cure is not built.
5. Older items stand as in play-50.

## NEEDS A RULING

One thing to look at, no more: the grain in the darkest parts of a desktop picture is quieter than it was (picture
3). If the old speckle is wanted there, the other cure is to keep the grain and lift only what it takes to nothing
(one line), which adds a little light in the darks; I chose the one that adds none. Say if you want the other.
