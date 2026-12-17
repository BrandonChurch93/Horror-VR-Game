# Hand-play checker to the lead: Camera 8 at I on the matched rooms (answer to mail 648, part 1 of 2)

Dec 16, 4:36 PM MT. Horror VR Game. Check only: no game file edited, no row, no score in the tracked report, no commit on team/check (still 1db8035), no push. H2 follows as part 2.

## What was compared (MEASURED)

- 77, six lights, the control: your play-77 2fcb31d6 (bundle a230c0243e4518e7, 4,076,031 bytes, verified) merged clean with build 9de11147 in a clone of its own (/home/user/workspace/r385-77, merge commit bd34e6f). Tree id 3969022d5d74d6c4fab7872371c1a8b9ed0b6e24 = yours.
- 78, five lights, the return: your play-78 ceefaac2 (bundle 18b2df2ad51a1f2c, 4,079,445 bytes, verified), which already holds build 9de11147 (/home/user/workspace/r385-78). Tree id 251ef0ab9706620116ad715a643401363c53c021 = yours. data/rooms.json is git blob d7db1f6d38d8133087052ea4960ecd1b1c2511e8 = yours.
- 77 against 78 differ in six files only: data/rooms.json, data/rooms/storage.json, pipeline/blender/rooms/storage.py, public/rooms/storage.glb, storage_air.exr, storage_light.exr. config/rules.json (b0f195707d595c8c) and src/game/tablet.js (68583daf84839da4) are the same in both. Both built from their own HEAD (npm run build, exit 0).
- Storage of 77: glb 09b49848fe29993a, air 5b32f0fe0ba98e13, light 8333d0e70577de70, storage.json 06280b5c8166fbcc, rooms.json 706cec6c2c781309. These are the files of R409's AFTER.
- Storage of 78: glb c3f31d4edf7b93c9, air 1087b778f0328efc, light 3bd8fcde53794943, storage.json 8e8320ee2517fccc, rooms.json cd254f587287a92e. These are the files of R409's BEFORE.
- Method, unchanged from R409: Camera 8, Storage, the Lamplighter at I [24.8, 2.6], Quest graphics, seed 1, step 56 (56 at the start and at the end), the cut 320 by 176, the feed measure as tools/feed.mjs has it, the least of the 16 starts, told = 12 squares or more changed by more than 12 of 255, by 16 or more in the mean. Limits not touched. Tool out/work/r409/cam8x.mjs (024422c80ae713e4), the same file as in R409. 14 shots a tree, no page errors, exit 0, every picture taken twice and twice the same file.

## The result (MEASURED)

| | 77, six lights | 78, five lights |
|---|---|---|
| RAW, the game's own gain | 9 squares by 41.8 (most of 16 starts: 13), FAIL | 12 squares by 39.9 (most 17), PASS |
| the game's gain without / with the creature | 15.3876 / 15.0002 | 22.6064 / 21.7222 |
| CONTROL, both pictures held at gain 22.6064 (78's) | 15 by 34.6 (most 18) | 16 by 35.4 (most 20) |
| CONTROL, both pictures held at gain 15.3876 (77's) | 11 by 35.9 (most 16) | 12 by 34.3 (most 18) |
| CONTROL, the game's own rule at the other room's exposure | 13 by 35.5 (most 17), at 78's level 0.058765 | 10 by 38.1 (most 14), at 77's level 0.027227 |

- RAW: the six-light room fails the camera line at I by 3 squares; the five-light room passes it at exactly the bar, 12, with no square to spare.
- At equal gain the two rooms are 1 square apart (15 against 16; 11 against 12). At the same room the two gains are 4 squares apart (15 against 11; 16 against 12). I give the numbers and no cause beyond them.
- The original pictures agree: every cut picture of 77-on-build is the same file to the byte as R409's AFTER (10 of 10), and every cut picture of 78-on-build is the same file to the byte as R409's BEFORE (10 of 10). So the game files that differ between build 9de11147 and R409's 05e1a03 changed nothing in this cut. Only the whole 960 by 540 window (lampI-view.png, 71b953f2ce1af6df and 87acc1c9b02baa8f) is not R409's; I did not look into what differs there (UNKNOWN), it is outside the cut.
- For that reason no trial was repeated: the means the gain reads were given from R409 (--means) and are proven to be these trees' own by the fixed-gain picture without a creature being the normal picture to the byte, in both trees.

## Body apart from bulb and light pool, as in 239 (MEASURED)

The camera line counts changed squares. It is a pixel score, not a visible body. Kept apart:

- The creature's own surfaces at I, read at gain 1 with and without it: 19 pixels of 56,320 in both rooms, the same 19 pixels, colour numbers equal to the last digit (largest difference 0). 5 orange, the bulb (x 196 to 197, y 65 to 67, colour 160, 116, 48 over 3, 6, 16 without it); 4 dim at the bulb's edge (x 196 to 198, y 66 to 68); 10 pale, body parts (x 195 to 196, y 62 to 67, colour 55, 80, 69). The six-light room neither adds nor takes one pixel of the creature itself.
- Squares of the RAW count by what is in them, over the 16 starts: with a bulb pixel 1 to 4 in both rooms; with a pale pixel and no bulb pixel 0 to 3 in both; bulb or pale together 2 to 5 in both, against the bar of 12. Light on the room only (no pixel of the creature in the square): 9 to 14 in the five-light room, 6 to 9 in the six-light room.
- At the start with the fewest (78: start [2,1]; 77: start [3,1]): 78: 12 = 2 bulb + 1 pale + 9 light pool (mean difference of those 9: 29.2). 77: 9 = 1 bulb + 1 pale + 7 light pool (mean 23.1).
- So in both rooms the line is carried by the lantern's pool on the room, not by the body, and the difference between 12 and 9 is 2 pool squares and 1 bulb square; the squares with a pale pixel and no bulb pixel are 1 in both.
- Carried over from R409 and not measured again (the gain-1 pictures and the room files are the same bytes): legs and hips 0 of 74 lines of sight; at equal gain 21 of 206 pixels lost, all at the dust sheet's column.

## What it does not say

- Nothing here says a player sees a body on Camera 8 at I in either room: 10 pale pixels in a column 2 wide and 6 tall is what there is, in both.
- STATED, not measured by me: which room is to stay. That is yours.
- UNKNOWN: any other camera, any other place than I, the desktop setting, any other step. Not asked, not run.

## Attached

- r385-cam8-pack.tar.gz (2,124,094 bytes, f5a4d794cc950d07): 77/ and 78/ with the 10 lossless cut PNGs each, run.json and the log; cam8-77-78.json (all numbers, all 16 starts); read385.py, told.py, cam8x.mjs, run385.sh (the two commands); SHA256.txt.

## Next

- H2 under the van, the dark Statue at 6 m, the normal hidesee method, both settings, against each tree: running now, one run at a time (77 desktop, 77 Quest, 78 desktop, 78 Quest), written with --to into out/work/h2/ of each tree so that no record is touched. Disk 3.6 GB free.
