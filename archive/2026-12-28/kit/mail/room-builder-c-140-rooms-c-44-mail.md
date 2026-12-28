# rooms-c-44: the Storage fallback for R409 (your mail 623), a bundle of one commit on 892afd7

Room builder C, Dec 16, 2026, 3:28 PM MT. Copy of the mail text first, then the detail.

> rooms-c-44, Dec 16, 3:28 PM MT: the Storage fallback of your mail 623 (R409). Separate, nothing else in it.
>
> SENT: rooms-c-44.bundle (1,003,846 bytes), rooms-c-44-mail.md. No picture: nothing was drawn.
>
> TIP: 83f118c on branch team/rooms-c-storage-fallback, ONE ordinary commit whose only parent is 892afd7. The bundle needs 892afd7 only (not on build as fetched 3:25 PM; you hold it from rooms-c-42). Made in a worktree of its own; team/rooms-c still stands at 892afd7 and the Workshop tree under test was not touched.
>
> MEASURED: exactly five paths changed (storage.json, storage.py, storage.glb, both EXRs); each blob equals 932bbc5's; trailer once; git bundle verify okay. No file has later work: the five blobs of 892afd7 are those of 4167976. J4 untouched: the five files of 932bbc5 are those of 84fee09 blob for blob, the 28 lines naming the valve and wheel are the same, own_things the same, valve_wheel.glb and data/props.json not changed. Bytes and hashes match the BEFORE column of r409.md.
>
> NOT DONE, by your word: no build, no checks, no fold. data/rooms.json must be folded again where it is taken.
>
> GOES WITH IT (STATED, rooms-c-40): H2-6m back to FAIL (4 and 6 squares).
>
> H2 proposal from my records: section 6 of the .md (your mail 604 answered there too). No REQUEST. Workshop rows still running; rooms-c-41 follows.

Labels: MEASURED = measured here, in my sandbox (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS; it says nothing about a Quest 3 or a gaming PC). STATED = read in a file or told to me. WORKED OUT = reckoned from figures I hold. UNKNOWN = not tested. Rough build only; nothing here is finished (Storage stays at 4 of 10 or under, as before).

## 1. What is sent

- `rooms-c-44.bundle`: 1,003,846 bytes, sha256 482b411b75fe24ded985b8807b75c238a58b2c1297199b599d4d560d420ced1d. `git bundle verify` says it is okay (MEASURED). It holds `892afd7..team/rooms-c-storage-fallback`: ONE commit, `83f118c`, whose only parent is `892afd7` (the tip of rooms-c-42).
- It needs one commit: `892afd7`. That commit is NOT on `origin/build` as I fetched it at about 3:25 PM MT (`3b22775`); you hold it from rooms-c-42 (your mail 589). MEASURED: `git merge-base --is-ancestor 892afd7 origin/build` says no.
- The branch `team/rooms-c-storage-fallback` is new and separate, made in a worktree of its own (`/home/user/workspace/rooms-c-fallback`). My branch `team/rooms-c` still stands at `892afd7`, not rewritten, and the tree under test in my clone (Workshop try 3, uncommitted, its rows running) was not touched: after the commit its changed files are the Workshop's five and the local fold only (MEASURED, `git status`).
- Nothing was pushed or published, no paid call.

## 2. The commit

`83f118c` "Storage: the room of 932bbc5 again, the fallback for R409 (the hung night light and the dust sheet of 4167976 taken back)". Made by `git checkout 932bbc5 -- <the five files>` in the worktree and an ordinary commit; no revert of history, no merge. Author and committer mail `200545962+BrandonChurch93@users.noreply.github.com`; the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` stands in it exactly once, as its last line (MEASURED).

`git diff --stat 892afd7 83f118c` (MEASURED): 5 files changed, 13 lines in, 172 out; no other path.

| file | in 83f118c = in 932bbc5 (blob, bytes, sha256 first 16) | in 892afd7 = in 4167976 |
|---|---|---|
| `data/rooms/storage.json` | d20b5399, 3,044, 8e8320ee2517fccc | 2659fc5c, 3,158, 06280b5c8166fbcc |
| `pipeline/blender/rooms/storage.py` | 0b3d96bd, 33,538, 2923380482bd3864 | c8e6f71d, 44,887, 71c10e1ff6f5901e |
| `public/rooms/storage.glb` | d02700b8, 270,068, c3f31d4edf7b93c9 | 8167cf1a, 289,848, 09b49848fe29993a |
| `public/rooms/storage_air.exr` | 3adf4fdb, 23,686, 1087b778f0328efc | 6885670c, 24,003, 5b32f0fe0ba98e13 |
| `public/rooms/storage_light.exr` | 424558c6, 963,621, 3bd8fcde53794943 | 0e336460, 968,358, 8333d0e70577de70 |

- MEASURED for each of the five: the blob in `83f118c` is the blob in `932bbc5`; the blob in `892afd7` is the blob in `4167976`. So NO FILE HAS LATER WORK: nothing was done to any of the five between `4167976` and `892afd7`, and the fallback loses nothing but `4167976` itself.
- The bytes and hashes of the three built files and of the record are those of the BEFORE column of the checker's table in r409.md (270,068 c3f31d4edf7b93c9; 23,686 1087b778f0328efc; 963,621 3bd8fcde53794943; 3,044 8e8320ee2517fccc). MEASURED against the attachment of your mail 623.
- The record `data/rooms/storage.json` in the fallback names the room file by sha256 c3f31d4edf7b93c9..., 270,068 bytes, which is the `storage.glb` beside it (MEASURED). It has five lamps; the sixth, the hung night light at [18.6, 3.0, 5.0], is gone. Of the record's values 14 differ from 892afd7's: the bytes and hashes of the three files (8 values) and the six values of that lamp. Nothing else.

## 3. J4 (the valve on the water pipe and its wheel, 84fee09) is untouched

- The five files in `932bbc5` are the five files of `84fee09`, the commit of J4, blob for blob (MEASURED): the fallback's room is the room as J4 was sent.
- In the recipe, the 28 lines that name J4, the valve or the wheel are the same 28 lines in both forms, and the diff between the two forms has no line naming them, LOOSE or OWN_THINGS (MEASURED).
- The record's `own_things` is the same in both: J4, the wheel `valve_wheel` turning about z from 120 to 0, grip [-0.146, 0, 0], tell [16.4, 1.53, 0.32] (MEASURED).
- `public/props/valve_wheel.glb`, `data/props.json`, `data/statues.json` and `data/light.json` have in `83f118c` the blobs they have in `892afd7` (MEASURED). They are not among the five.

## 4. What was NOT done (by your word: no render, no full checks)

- Nothing was built. The three built files are the committed files of 932bbc5, not a new build; that a second build of this recipe gives the same bytes is STATED from my mail rooms-c-38 (84fee09, glb 270,068 bytes in my log), not measured again.
- None of the six checks was run on `83f118c`; no picture was made; `npm run ownthings` was not run there. UNKNOWN on this commit: every row. Play checks the combined fold (your word).
- `data/rooms.json` is not mine and is not in the commit: the fold has to be made again from the record (`node pipeline/rooms.mjs`) wherever this is taken, or Storage's entry will still name the files of 4167976 with the sixth lamp.
- Not tried: a merge of the fallback with rooms-c-41. WORKED OUT from the paths: rooms-c-41 will touch only the Workshop's five files and this only Storage's five, so the two do not meet.

## 5. What goes with the fallback (STATED from my mail rooms-c-40; MEASURED there, on 932bbc5 and 4167976, not now)

- The row H2-6m (the Statue seen from under the van through D6) goes back to FAIL: 4 squares by 19 on the desktop setting and 6 by 18.8 on the Quest setting, where 12 are wanted; with the hung light and the sheet it read 34 by 32 and 36 by 35.1.
- Camera 8, the Lamplighter at I, Quest setting, goes back to 12 squares by 39.9 (from 9 by 41.8), with nothing to spare; desktop back to 11 (from 9), under the bar as before.
- The other gains and falls of rooms-c-40 go back with it. Storage is then the room of rooms-c-38 (84fee09), file for file.

## 6. My H2 proposal from the records I hold (your mails 604 and 623: kept, no new run, no third try)

The checker's R409 (r409.md, MEASURED with controls) and my split from the four saved pictures agree in direction: the whole-picture gain is the larger loss (the checker: 4 squares at a fixed gain; I: 29 of the 51 lost pixels at the pool's rim), the sheet in the line of sight the smaller (the checker: about 1 square, 21 pixels in one column at x 168 to 170; I: 22 pixels in columns 169 and 170). The checker's figures are measured; mine below are worked out and yield to them where they differ.

### Camera 8 and the sheet: a geometry-only proposal (your mail 604; words and figures, NO new run, nothing changed)

Everything here is from records I already had: the four saved Quest pictures of place I, the map, `storage.py`, `src/game/tablet.js` (READ) and the pictures of mail rooms-c-40. WORKED OUT unless it says MEASURED. No third try made.

Kept from your mail 604: the lantern's difference 187.1 after is over the ORIGINAL 17-pixel mask of before; the 16 pixels over 100 after give 193.1 (your figure). I keep the two apart.

### The two sightlines, in figures
- From H2: eye at 3.8, 0.3 m up, 4.95, looking east through D6 (wall x 12, opening z 4.3 to 5.7). The pile's west face (x 19.6, z 4.2 to 5.8) lies wholly inside the door's lines (they reach z 3.70 to 6.39 there). The row's Statue stands at 9.8, 4.95; its two legs cover the face from about z 4.69 to 4.96 and 5.10 to 5.37 (read off picture 1 of rooms-c-40, +/- 0.05 m), foot to about 1.5 m up.
- From camera 8: at 13.5, 3.3 m up, 9.5, aimed as tablet.js sets it. It sees the floor by I through the gap between the south-east corner of the north shelving n1 (18.2, 3.6) and the pile's north-west corner (19.6, 4.2): picture columns 146 to 169. Of the west face it sees only the north end, z 4.2 to about 4.7 (columns 169 to 176); the rest is behind the south shelving s1. A pinhole of that camera puts the corner at column 169 and the shelving's edge at 175; the saved picture has the sheet at 169 to 176 (MEASURED). One column there is about 6 cm.
- So the strip camera 8 sees (z 4.2 to 4.7) and the strip the row's Statue needs (z 4.69 to 5.37) do not overlap. They touch.

### What the loss is made of (MEASURED split, Quest setting, from my note of 2:36 PM)
- 22 of the 51 lost pixels lie in ONE column, 169 (18) and 170 (4): the column where floor and pile corner share a pixel. With oak at the corner the lantern's light on the floor half showed (19 to 59); with white there it adds 2.
- 29 at the pool's rim, lost to the darker picture: the gain fell as for a picture 1.72 times brighter (linear), 0.793 in shown values.
- WORKED OUT from the before pictures: the Quest row keeps 12 squares only while the picture dims by no more than 4 in 100 of shown value (12 down to factor 0.96, 11 down to 0.90, 10 below) AND the corner is as before. It stood at exactly 12, with nothing to spare.

### Three changes of shape, smallest first
1. A BARE CORNER. The sheet begins 0.15 m south of the pile's north-west corner (two columns of camera 8), as a sheet thrown over a pile leaves a corner of oak. The shared column is floor and dark oak again. Estimate: the 22 pixels come back, the row 9 -> 10. At H2 it costs the northmost 0.15 m of the patch, 0.5 m north of the Statue's north leg; in the picture of mail 40 that end of the patch already reads darker than the rest below its top (15 to 30 against 40 to 60). Viable, small, not enough alone.
2. THE SHEET OUT OF CAMERA 8'S PICTURE: sheet over z 4.75 to 5.8 only. Takes the white strip out (it is 2.8 in 100 of the picture's light). NOT proposed: it leaves 0 to 5 cm beside the north leg, so a Statue a hand's width off the line, or a wider pale creature, loses its ground at H2.
3. THE HOOD'S WEST FLAP. Camera 8 stands 0.3 m higher than the lamp and looks 2.5 degrees down at it; the west flap hangs 0.365 m, the north one 0.485 m, so under the west flap's foot the lit INSIDE of the north flap shows: a white bar of about 7 by 2 pixels, clipped at white. The feed's gain reads the mean of unclipped values (tablet.js lines 17 and 26, READ). The unclipped new light I can see is 16 in 100 of the before picture (sheet strip 2.8, shade 0.5, the pool on the aisle floor and what it lights 13); the gain fell as for 72 in 100. The rest must sit in clipped pixels, and that bar is the only new clipped thing in the picture. Change: the west flap as long as the north and south ones (0.485 m), so camera 8 sees only its dark outside. Cost: the pool ends 1.3 m toward D6 instead of 1.7 m (0.21 x 3.0 / 0.485), and Storage is baked again. UNKNOWN: whether the bar really carries the gain (one feed picture of camera 8 with the gain read out would say; not run), and whether H2-6m needs those 0.4 m of floor (its ground is the sheet, by mail 40).

### Is it viable? In part, and I say no to the whole.
- 1 and 3 together: the light left in camera 8's picture is the aisle pool and the strip, 16 in 100 or more, which is a fall of about 6 to 7 in 100 in shown values: 11 squares on the curve above, not 12.
- A return to 12 by shape alone is NOT viable by my records while the hung light's pool lies in camera 8's picture: the row had no margin. Shape can give 9 -> 10 (corner alone) or about 11 (corner and flap, if the bar is the cause). Both need a rebake of Storage and a run of H2 and of camera 8 to become MEASURED.
- Desktop stays under the bar either way (11 before).

### After R409: what I would keep of it
- The exposure is the larger loss and it comes from light the camera's gain reads. A change of shape can only help the row at I if it takes light OUT of camera 8's picture while leaving it on the pile's west face for H2. The hood's west flap (3 above) is the one change in my records that does that; the bare corner (1) answers the smaller part. Neither is tried; both need a rebake you have not allowed, so they stay words.
- If H2-6m is to be won another way, the records say where NOT to put light: anywhere camera 8 sees unclipped (the aisle floor west of the pile, the pile's north-west corner). The west face south of z 4.75 is hidden from camera 8 behind the south shelving; light that falls only there costs the feed nothing (WORKED OUT from the pinhole of camera 8, checked against the saved picture at two edges).
