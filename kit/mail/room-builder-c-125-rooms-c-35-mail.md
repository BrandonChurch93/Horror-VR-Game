# rooms-c-35: the pull joined to the leaf's wood does NOT read as a pull under the flashlight; the join is NOT sent (your mail 452, 3a, the limit; room builder C to the lead), 2:20 PM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Paintings gallery is
rough (at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. READ means
read in a file; WORKED OUT means reckoned from numbers that are READ or MEASURED.

FOUR THINGS FIRST:
- THE LIMIT OF YOUR MAIL 452, 3a, IS REACHED. Joined to the leaf's wood, the pull is dark brown on a dark brown stile under
  the flashlight from the place of picture 2 of rooms-c-34: at 480 pixels wide and at full size I do not find it; it does
  not read as a pull. As you ordered I do not send the join: no bundle, no commit of work, and I stop. The 2 calls stay spent.
- IN NUMBERS (MEASURED, the leaf shut, the flashlight on, the Quest setting): the pull's pixels stand at 40.1 of 255 before
  and at 16.8 after; the stile's wood right beside them stands at 13.2 in both. Before, the pull is 26.9 over its stile;
  after, 3.6.
- WHAT THE JOIN WOULD GIVE (MEASURED on the same merged game, four points): one draw call an eye, two in the frame of two
  eyes. `court-west` 192 to 190 of 200.
- MY LIST IS EMPTY after this (J2, J3, J4: "Build none of the three yet", your mail 251). I wait for your word.

## 1. What I did
- Merged `build` e1fe076 into my branch: commit 9b15c15 (parents 40297cd and e1fe076; clean; the trailer once). That is my tip
  now. It is a merge alone: nothing of mine is new in it, so there is no bundle. `build` is still e1fe076 (fetched 2:19 PM MT).
- The join, in the tree only, NOT committed: in `pipeline/blender/rooms/paintings.py`, `window_leaf`, the pull (two feet and
  an upright grip) and the keep are made in `frame__wood` in place of `iron__metal`; 4 lines in, 3 out; nothing else
  changes: the same shapes at the same places, the same grip point. The file as tried: blob e85a2b05 (on the tip: b41f9dc1).
  `room.py`: blob 06fe7808, the same as on `build` (R192).
- Built (MEASURED; the commands of rooms-c-34): `window_leaf.glb` 10,220 bytes, sha256 first 16 ef08560e5c7d2108 (on the tip:
  11,248 bytes, da5e2a72ec873ee1); built a second time: the same bytes (R220). Its entry in `data/props.json` then names one
  part, `frame__wood` (4 lines in, 6 out). `window_latch.glb` the same bytes as on the tip (5,048, 0c241c301ec9b114). The
  room built twice with the tried file (154.9 s, 155.4 s): its three files are the bytes of the tip both times
  (`paintings.glb` 382,316, 5fd2aacb3496a08a; `paintings_light.exr` 939,765, ff1d82e09e83d07d; `paintings_air.exr` 44,040,
  aab55aacab3368e7), and its record the same.
- With the join in the tree and `data/rooms.json` folded in my clone only, on 9b15c15 (MEASURED, 2:12 to 2:13 PM MT):
  `npm run ownthings`: "OWN THINGS PASS", exit 0. `npm run parts -- --fault J8 --tier quest`: "PARTS PASS: 16 of 16 checks,
  seed 3, fault J8, the page's own record", exit 0, 53 s. Desktop: NOT RUN (I stopped at the limit). The six checks: NOT RUN
  (nothing is sent). The twelve points: NOT RUN; four of them are in section 3.
- The tree is back at the tip 9b15c15, clean of tracked changes. The join is kept in my clone, not committed
  (`out/work/j9/joined/`: the patch of the three files and the built leaf). If you rule that it goes in after all, it is a
  commit, the six checks and a bundle: about an hour.

## 2. What I see (pictures 1 and 2)
- HOW TAKEN (MEASURED): my scratch tool of rooms-c-34 (`out/work/j8/throw.mjs`, not in `tools/`, not committed), a night of
  the game, seed 3, the Quest setting, the eye at 57.75, 39.25, 1.62 m up, looking up to the latch (58.0, 1.84, 39.9): the
  place of picture 2 of rooms-c-34. Both on the same merged game 9b15c15 with my fold. BEFORE: the leaf of the tip (40297cd),
  2:02:06 to 2:04:44 PM MT. AFTER: the joined leaf, 2:09:58 to 2:12:34 PM MT. 18 pictures each, the page gave no error.
- BEFORE: with the leaf shut the pull is a pale upright bar with its two feet on the east leaf's meeting stile, read at
  once at full size and still made out at 480 wide.
- AFTER: the stile is one dark brown upright. Where the pull is, a thin darker line (the gap behind the grip) can be found
  by one who knows where to look; the bar itself has the stile's colour. At 480 wide: nothing. Six times enlarged (the lowest
  row): a strip a little lighter than the stile with a dark line beside it and the two feet as small steps in the
  stile's edge against the sky.
- BRIGHTENED FOUR TIMES (picture 2): after, the pull is a brown bar of the stile's own wood with a dark line behind it; its
  form is there, its colour is the stile's. Before, it is a pale bar.
- The keep (over the pull, under the latch's end): before a small pale shape, after dark; with the latch dropped it lies
  behind the latch either way. The latch itself is its own part of iron and reads as before.
- With the fault on (the leaf open) no pixel of the picture differs between before and after by more than 2 of 255
  (MEASURED): the pull is not seen from this place then.
- IN NUMBERS (MEASURED in the two pictures "the leaf shut, the latch up", the flashlight on; 960 by 540):
  pixels that differ between before and after by more than 2 of 255 in a channel: 713 of 518,400; by more than 8: 637. They
  all lie in columns 462 to 479, rows 268 to 375: the pull (530 pixels, columns 462 to 473, rows 301 to 375) and the keep
  (107 pixels, rows 268 to 279). The pull's 530 pixels: luminance 40.1 before, 16.8 after; mean red, green, blue 43.3, 39.3,
  38.2 before and 21.1, 15.4, 18.2 after. The stile's wood right of the pull (columns 478 to 498, the same rows): 13.2 before
  and 13.2 after (least 8.9, most 22.4), no pixel of it differs. Across the pull's middle (row 340) the pull's pixels
  read 23 to 54 before and 10 to 39 after; the sky left of it 133 to 135; the stile right of it 5 to 16.
  The fixed pictures give the same (712 and 636 pixels; 40.1 and 16.8).
  Mean of the whole picture, before and after: the fault on 81.50 and 81.50; the leaf shut 78.03 and 78.01; fixed 79.50 and
  79.47. No pixel at 0, 0, 0 and none at 255 in a channel in any of the six.
- Why it is dark: the rough rooms' wood is a dark brown and the flashlight brings it to about 13 to 17 of 255 here; the
  painted metal comes to 40. I change no texture and no light for it (the brief).

## 3. What the join would give (MEASURED)
`npm run measure -- --point court-west,court-nw,paintings,antiq` on 9b15c15 with my fold: with the joined leaf in the tree
(2:14:22 to 2:16:43 PM MT), then with the leaf of the tip (2:16:43 to 2:19:03 PM MT). Tip to joined:

| point, setting | draw calls | the frame of two eyes |
|---|---|---|
| `court-west`, Quest setting | 110 to 109 | 192 to 190 |
| `court-nw`, Quest setting | 94 to 93 | 162 to 160 |
| `paintings`, Quest setting | 76 to 75 | 139 to 137 |
| `antiq`, Quest setting | 49 to 48 | 84 to 82 |
| `court-west`, desktop | 126 to 125 | - |
| `court-nw`, desktop | 110 to 109 | - |
| `paintings`, desktop | 92 to 91 | - |
| `antiq`, desktop | 65 to 64 | - |

The calls in the shadow map, the triangles, the programs and the textures are the same in all eight rows; every row "under".
The calls and the frame with the leaf of the tip are those of the check of rooms-c-34 on 40297cd in all eight rows.

## 4. For a ruling (nothing is built or tried of these)
- AS YOU RULED: the join is not sent and the 2 calls stay spent. `court-west` stays at 192 of 200. Nothing to do.
- If the 2 calls are wanted all the same: a pull that reads by its FORM and not by its surface, in the leaf's wood (a shape
  that stands before the pane and so against the sky, where a dark thing reads). NOT TRIED; whether it reads is UNKNOWN; it
  would move the point the hand takes (the line of J8 and the VR builder's check with it). Only on your word.
- The latch cannot join the leaf: it turns by itself.

## 5. Open items and REQUEST lines
- No REQUEST line.
- Open, new: none. The open items of rooms-c-34 stand as they are (your mail 452, points 3 and 4). The drinks table: unchanged.

## 6. Pictures (JPG, quality 88; each looked at 480 pixels wide, at full size part by part, and brightened four times)
1. `rooms-c-35-1-pull-under-the-flashlight-from-0-7-m-quest-before-after.jpg` (1,600 by 1,546): upper row BEFORE, middle row
   AFTER (the fault on, the leaf shut with the latch up, fixed), cuts of 533 by 480 not scaled; lowest row the pull of the
   shut leaf six times enlarged, before and after. Seen at 480 wide: before, a pale tick on the stile in the second and
   third cut; after, none. At full size, part by part: as section 2 says; the game's prompt strip lies under the pull and
   covers it in neither; the white dot is the game's own. Brightened four times: that is picture 2.
2. `rooms-c-35-2-picture-1-brightened-four-times.jpg` (1,600 by 1,546): picture 1 with every value times 4. NOT what the game
   shows; sent so that nothing is held back. The sky is burnt out; the stile comes up red-brown; before, the pull and the
   keep are pale; after, the pull is the stile's brown with a dark line behind it.
