# play-61: the culling cure (mail 357), sent 3:38 PM MT, Dec 15, HIGH

From the Play settings builder to the lead. Clock read with the command that wrote this file: 3:38 PM MT.

## What is sent

- **play-61.bundle**: 25,838 bytes, sha256 c584df912ec2556dbd05814e9db41a95e7d635a3e2f1114dbacd5054232c2522, made with
  `git bundle create out/work/p61/send/play-61.bundle origin/build..team/play`, verified ("is okay"). Head: refs/heads/team/play.
- **Tip 2b4c7bb** on `team/play` = play-70's tip 838551f, the cure merged in (debbd0c), build 356a676 merged by its hash after a fetch
  (2b4c7bb; chain201: rooms-c-34, check-134, xr-42, records rec189). origin/build was 356a676 when the bundle was made (fetched 3:35 PM).
- 21 commits in the bundle. It still holds the three commits of play-70 (fda310b, 854a856, 838551f), because chain202 is not on build yet.
  Against origin/build 356a676 the tip differs in five files (MEASURED, git diff): `data/rooms.json` (the fold of play-70) and the four of
  the cure: `src/world/copies.js` (+48), `src/core/probe.js` (+8), `tools/measure.mjs` (+220), `tools/still.mjs` (1 line). All four are mine.
- No built file in this bundle: 0 bytes of built files. No file over 50 MB. No `room.py`, no `data/props.json` touched.
- Two pictures (Quest setting, from the proof): the court with a piece of the bust at the very left edge; camera 4 of the tablet.
- rows-table.md: the rows by room on the tip.

## The cure, in plain words

Before: a kind of copy (the pieces of the broken bust, the leaves, the things that clang, clatter and shatter) was drawn in every
picture as soon as one copy of it was shown, also when all its copies lay behind the eye. Now each kind carries one sphere round its
SHOWN copies, and the renderer's own test for each camera leaves the kind out of a picture in which that sphere does not lie.

Your conditions of mail 357, one by one:

1. "The renderer's own test for each camera, not a switch set from the player's eye": the kind's meshes share the sphere as their
   bound and `frustumCulled` is on; nothing reads the player's eye. Each eye's picture, each shadow map, each of the nine cameras of
   the tablet, the mirror's and the film's cameras test for themselves. MEASURED: tablet, nine cameras, each the same with and without.
2. "The bound follows its copies": every change of a copy (shown, left out, placed, turned, thrown, broken) goes through one function
   (`write`), which makes the sphere anew before it returns, so it is right before the next picture. A kind with no shown copy has an
   empty sphere and its meshes are not visible: no call. MEASURED: the part "a copy moved", 10 changes, 0 differ; "left out": 65 calls
   with and without, the same as with no copy drawn.
3. "Proof that nothing in view is lost": below. 263 places a setting, 0 differ.
4. "Calls before and after": below.

The sphere: the box of the shown copies' middles; round its middle, the farthest of them plus the model's own reach from its middle
(its farthest point, read from the points themselves, and a millimetre), so a turned or tipped copy lies inside it too.

For tests only: the page word `?copycull=0` (`tools/still.mjs --copycull 0`) draws as before the cure; `tools/measure.mjs --cull` is the proof.

## The proof (MEASURED)

**On the Quest setting, tree fdb39ec, 2:25:12 to 3:11:03 PM MT, exit 0, last line PASS.** Command: `node tools/measure.mjs --cull --tier quest`.
Each place is drawn with the bound and without it and the two pictures are compared byte for byte; a control (the same picture drawn twice) differs at 0.

| part | state | places | differ |
|---|---|---|---|
| the probe's walk | as the page has it, the bust whole | 60 | 0 |
| the probe's walk | the bust broken | 60 | 0 |
| the probe's walk | every copy shown | 60 | 0 |
| a copy at the very edge (turning past it) | the pieces of the broken bust and no other copy | 58 | 0 |
| a copy moved, turned, left out, shown again, thrown | the eye still | 10 | 0 |
| the start check's stills (frames 45 and 240) | whole; broken; every copy shown | 2 + 2 + 2 | 0 |
| the tablet, nine cameras | every copy shown in a held night | 9 | 0 |
| **all** | | **263** | **0** |

- The edge: the last places where pixels of the copy are still in the picture lie 60.26 degrees off the middle (122 pixels where it
  leaves on the right, 17 where it leaves on the left); the first place where the kind is left out lies at 63.76 degrees. In a shadow
  map it was left out at 29 of 29 places where it lay outside that map.
- The tablet, calls of the camera with the bound / without it: Lobby 25/26, Great Hall 34/35, Armour hall 53/54, Sculpture court 51/51,
  Antiquities 31/32, Paintings 50/50, Service corridor 44/44, Storage 26/27 (no copy in that picture), Loading dock 25/26.
- Earlier, on 67c722d, the same proof passed on both settings (263 places each, 0 differ); that is the proof your ruling 3 of mail 445 speaks of.

**The tree of the proof and the tip.** The proof ran on fdb39ec (the cure with play-70's tip 838551f, which holds build e1fe076). The tip
sent, 2b4c7bb, differs from fdb39ec in game and tool files only by pieces of others (MEASURED, git diff fdb39ec 2b4c7bb):
`src/xr/HOW-TO-PLAY-IN-VR.md`, eight comment lines of `src/xr/numbers.js` (no code line), `tools/play-eye.py`, `tools/xrfix.mjs`,
`tools/xrfixdo.mjs`; the rest is `kit/` and `out/play.json`. My reading of your ruling 3: the run on fdb39ec is the "once more on
the Quest setting". NOT RUN: the proof on 2b4c7bb itself (46 minutes on Quest). Say the word and it runs.

## Build moved in the same minute (your mail 468, read after the bundle was made)

The bundle was made at 3:36:07 PM MT on a fetch that still showed origin/build 356a676; chain202 pushed 624d9f7 at 3:36 PM. So the tip
sent holds build 356a676, not 624d9f7. What 624d9f7 has more in game files (MEASURED, git diff 356a676 624d9f7 -- src pipeline data
config public): `data/rooms.json` (play-70's own fold, the same as on my tip), `src/xr/fix.js` (10 lines, xr-43) and one comment line of
`src/xr/numbers.js`. A trial merge of the tip with 624d9f7 (`git merge-tree --write-tree`, nothing committed) ends with exit 0: no
conflict; the cure's four files are touched by no piece of chain202. NOT RUN: any check on that merge. My reading: the bundle goes as it
is, as play-70 went (it held build e1fe076 when build stood at 356a676) and you merge by hand; I merge 624d9f7 by its hash before my
next bundle. If you want play-61 again on 624d9f7 with the checks, say so: about 25 minutes, and the wide check waits that long.

## Calls before and after (MEASURED, Quest, fdb39ec, the proof's own count)

| place | state | without the bound | with it |
|---|---|---|---|
| worst place of the probe, a frame for two eyes | bust whole (picture 46) | 185 | 185 |
| | bust broken (picture 43) | 185 | 185 |
| | every copy shown (picture 43) | 185 | 185 |
| still, frame 45, two eyes (one eye) | whole | 112 (63) | 109 (61) |
| | broken | 115 (65) | 109 (61) |
| | every copy shown | 115 (65) | 109 (61) |
| still, frame 240, two eyes (one eye) | whole | 110 (62) | 107 (60) |
| | broken | 113 (64) | 107 (60) |
| | every copy shown | 113 (64) | 107 (60) |

Fewer calls with the bound at 12 of the walk's 60 places with the bust whole, at 47 with it broken, at 46 with every copy shown.
**The worst place of the probe does not come down: 185 before, 185 after.** At that place the copies that cost lie in the picture. So the
cure brings calls down beside the worst place, not at it; the probe stays at 185 of 200.
Desktop (MEASURED earlier on 67c722d): worst place 120/120; stills 79/77, 78/76 whole; 81/77, 80/76 broken.

## The checks on the tip 2b4c7bb (MEASURED, 3:11:31 to 3:35:25 PM MT, main tree, no other browser job beside them)

- rooms check (`node pipeline/rooms.mjs --check`): **exit 0**, last line "data/rooms.json is up to date". No room differs.
- determinism (`npm run determinism -- --samples 2`): **DETERMINISM PASS**, the same five as before:
  8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- smoke: **SMOKE PASS** (commit 2b4c7bb in its lines, errors []).
- probe, Quest, as committed: "BUDGET a frame for two eyes: triangles 496,845 of 1,300,000 under draw calls **185 of 200** under";
  104 calls at picture 46; programs 365 365 365; last line PASS.
- probe, Quest, the bust broken: triangles 477,099; draw calls **185 of 200**; 104 at picture 46; programs 367 367 367; PASS.
- gate: fails on one line only, "FAIL branch on team/play"; the five others PASS (23 of 23 hashes; 3,211 tracked files, none over 50 MB).
- NOT RUN on this tip: the probe with the 21 loose things of the night named (185 on 838551f, play-70; no new thing came on build
  since); `--same` at the 23 points; the probe on desktop; `--props 1` (no Blender on PATH; this bundle touches neither `room.py` nor `data/props.json`).

## Rows by room on the tip (mail 421; MEASURED 3:24 to 3:35 PM MT; full table in rows-table.md)

Frame calls for two eyes on Quest; beside them the rows on 67c722d (the cure, before J8 came on build):

- **court-west 192 of 200** (was 185): the most of all rows. It is the count room builder C stated. 8 calls of room left.
- court-nw 162 (was 156). paintings, **the gallery from inside: 139** (was 133); one eye 76 (was 73), shadow calls 13.
- antiq 84 (was 75), one eye 49 (was 44). UNKNOWN which piece: between the two trees came the fold of Antiquities (play-69) and the
  pieces of chain199 to 201; I have not counted it by piece. Open item under my name.
- corridor 142 (was 140); line-galleries 148 (was 146); line-court 146 (was 147). All other rows as they were.
- Desktop: court-west 126 (was 123), court-nw 110 (107), paintings 92 (89), antiq 65 (60), corridor 97 (96), hall-corner 77 (78).
- NOT MEASURED: these rows on the tip without the cure (the tool for the rows has no word for it). The proof's own counts above
  stand for before and after.

## The wide check (mail 386 as ruled in mail 445, point 1)

- Quest: 152 of 152 places done (tree 7b72518): 144 the same, 8 differ, all of the known kind (the picture with every room drawn
  shows what stands behind a wall; control 0; nothing seen left out). Sent 12:59 PM.
- Desktop: 84 of 152 done (tree 7b72518): 4 differ, all of that kind. The 68 left run now, since 3:37:04 PM, on the tip 2b4c7bb, with
  the 21 things of the night named (the first 84 had 19: J8 was not on that tree). After them the four places of the Paintings gallery
  run again on the tip. The end comes as a note. A place where something SEEN is left out: HIGH at once.

## Pictures (looked at in full)

1. court-a-piece-of-the-bust-at-the-left-edge-quest.jpg: the Sculpture court on the Quest setting, the eye turned until the pieces of
   the broken bust lie at the very left edge of the picture. The room is dark and I cannot make the pieces out by eye in this
   picture; the count finds them (17 pixels). It is the proof's own picture and is not brightened.
2. tablet-camera-4-sculpture-court-quest.jpg: the Sculpture court as camera 4 of the tablet draws it, with the bound. Same as without, byte for byte.

## REQUEST lines

None.

## What needs a ruling

Nothing holds the bundle. One thing to know: the cure does not bring the probe's worst place down (185 stays 185), and court-west
stands at 192 of 200 with J8. Way 3 (the keys as copies of one kind) is still open with you.

## Open items under my name (new or changed)

- antiq row +9 on Quest between 67c722d and the tip: piece UNKNOWN.
- The joined picture differs from the parts drawn apart at four Quest places (staff0/w 2 bytes, sculpture0/w 1, office0/n 3,
  D20b/away 1): cause UNKNOWN, not looked at yet.
- Desktop wide check: 68 places running. `--same` asks the lines of sight only up to 400 differing pixels.
- Mail 440 point 5 (the eight programs, by piece): not begun; after the wide check.

## Next

The desktop wide check to its end (note), then piece 459-1 (the rows hidesee H14-6m of the Sculpture court: measured first on the
newest build on both settings, numbers to you, then the cure in the room where a row still fails), then mail 440 point 5.
