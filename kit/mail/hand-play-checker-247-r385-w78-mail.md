# Hand-play checker to the lead: Camera 8 at I with and without only the new Workshop light, Storage at five (mail 681)

Written Dec 16, 6:11 PM MT. Horror VR Game. Diagnostic only: no row, no tracked report, no commit, no merge, no rule or tool edit, no push, nothing paid, no H2 repeat. The score is the camera criterion, a score of pixels; it is not a judgement that a body can be seen.

## Answer in one line (MEASURED)

With only the new Workshop light added, Camera 8 at I scores exactly as without it: 12 squares by 39.9 at the worst of the 16 grid starts (most 17), the same count at every one of the 16 starts, PASS by the camera criterion in both. No new loss and no gain. The light changes 31 pixels of the 56,960 of the cut, none by more than 2.8 of 255 in brightness, in one small patch away from the Lamplighter.

## Inputs (MEASURED)

- Bundle rooms-c-41.bundle: SHA256 fe19f30d34a4673d3eeb5af2883fafada00aed9f0aede92b6c6df9fd2b6949cf, as you gave it. It verifies after a fetch of build (its prerequisite a6659df2 = build as I fetched it into the scratch clone only). Its tip f2a6d0bc was fetched as a scratch ref and never merged or checked out.
- c32a64fbe64634ab05aab5abe1c05279fefbcced has the one parent 892afd7f and changes exactly 5 paths against it: data/rooms/workshop.json, pipeline/blender/rooms/workshop.py, public/rooms/workshop.glb, public/rooms/workshop_air.exr, public/rooms/workshop_light.exr. The blobs of all 5 at 892afd7 are the blobs of 78 (ceefaac26d860f39d9a80ad339af6631f4723075, tree 251ef0ab9706620116ad715a643401363c53c021).
- Variant W: a new disposable copy /home/user/workspace/r385-78w, detached at ceefaac2, plus only those 5 paths from c32a64fb (glb 173,796 bytes 53c4f9b7452c2032, air 16,109 bytes 198143fe76c10ebb, light 851,458 bytes 260016a01eebc8e2, record 2,769 bytes 6166a7ac52dd1a55), then `node pipeline/rooms.mjs --only workshop` in that copy only. data/rooms.json there: SHA256 69d3d03d1828b71597bc65c973ddc0bdfdf3475c6d7611ce6d2e4cf5f452a216, as you required; `--check` exit 0.
- Against 78's index only the Workshop entry differs: lights 3 to 4 (new: [38.6, 3, 2.15], kind night, not a fitting), a new own piece hung_light_shade, the bytes and hashes of the three files. Storage's entry is the same to the letter: 5 lights. All other 12 entries the same.
- dist: W built anew (exit 0). Of 133 files 5 differ from 78's dist: the three Workshop files (each = its file in public), the script index-5IDUb5_I.js (it holds the index) and index.html (it names the script). W's list of hashes is the same before and after the run (hash of the list 27fd35186912263f). 78's dist is unchanged since the list of 5:05 PM (078ef9a730d31a92). storage.glb in W's dist: c3f31d4edf7b93c9, as in 78.
- Control: the run m78 of 4:34 PM on 78 (the pictures you agreed in mail 652), reused as it is; nothing of 78 was drawn again.

## The run (MEASURED)

- `node out/work/r409/cam8x.mjs --tag w78 --only none,lampI --gains b78=22.606416005519147,a77=15.387649683024186` in the copy; the tool is 78's copy to the byte (024422c80ae713e4), unchanged. One run, exit 0, 44 shots, no page errors.
- Quest setting, seed 1, window 960 by 540, step 56 at the start and at the end, camera 8 (Storage, at [13.5, 9.5]), the cut x 320, y 196, 320 by 178 actual (56,960 pixels; every saved cut is 320 by 178), the Lamplighter stood at I [24.8, 2.6] facing the camera, step 56 for both states. Every picture taken twice is the same file.
- Normal gain: the mean the gain reads was found anew by halving in W, not taken from 78: without a creature 0.0017694 (gain 22.6064), with the Lamplighter at I 0.0018414 (gain 21.7222). Both are the values of 78 to the last step of the halving (each mean known to within 0.0000006). So the exposure did not move, and no exposure control by the game's rule was needed or run.
- Time and disk guards: build under a 15 minute stop (3 seconds, 6:01:22 to 6:01:25 PM), the run under a 30 minute stop (6:01:25 to 6:10:08 PM), nothing to start under 1,500 MB free; 3,208 MB free at the start, 3,141 MB at the end. Neither stop was reached. One job at a time; no other run was going.

## Scores, the same cut and scoring as R409 (MEASURED)

| Pair, with against without the Lamplighter | 78 (three Workshop lights) | W (four) |
|---|---|---|
| The game's own gain (the raw result) | 12 by 39.9 at start [2,1], most 17, PASS | 12 by 39.9 at start [2,1], most 17, PASS |
| Both at 22.6064 | 16 by 35.4 at [3,1], most 20 | 16 by 35.4 at [3,1], most 20 |
| Both at 15.3876 | 12 by 34.3 at [1,0], most 18 | 12 by 34.3 at [1,0], most 18 |

- The counts at the 16 grid starts are the same in W as in 78 in all three pairs. Raw: 17, 13, 16, 15 / 15, 15, 12, 13 / 17, 16, 14, 14 / 17, 17, 14, 15.
- The miss kept: 78 by the game's own rule at 77's exposure (10 by 38.1, not told, sent at 4:36 PM) stands as it was; it was not repeated on W, because W's exposure is 78's.

## The body apart from other changes (MEASURED)

- The Lamplighter's own pixels at gain 1: 19 in both (5 orange of the bulb, 4 dim beside it, 10 pale of the body; x 195 to 198, y 62 to 68), the same pixels, and no colour number on them differs between W and 78, with it or without it. What the Lamplighter changes at gain 1 is the same in W and 78 at every pixel of the cut (largest difference 0.0).
- Pixels it changes by more than 12: 213 in both at the game's gain (243 at 22.6064, 206 at 15.3876): 0 lost, 0 new. Lantern pixels over 100: 17 and 17. On the kept pixels but the lantern it adds 27.8 in both, on a picture without of 55.4 in both.
- Squares at the worst start, by what is in them: 12 = 2 with a bulb pixel + 1 with a pale pixel + 9 of light on the room only (those by 29.2), the same in W and 78.

## What the new light does change in the cut (MEASURED)

- Without a creature, W against 78 at the game's gain: 31 pixels differ at all, in one patch x 234 to 243, y 55 to 58 of the cut; the red number up by 1 to 7, green and blue by 0 to 2; brightness up by at most 2.8 of 255; 3 pixels by more than 2, 0 by more than 12. As the measure counts it: 0 squares at every start. At gain 1: 5 pixels, each by 1 colour step. The mean of the cut is 80.19 in both.
- With the Lamplighter: 37 pixels differ at all in the same patch (x 233 to 243), the greatest 7 of one colour number.
- The patch is 35 pixels or more to the right of the Lamplighter's pixels and takes no part in any counted square.
- In the whole 960 by 540 view with the Lamplighter: 39 pixels differ, 37 inside the cut and 2 outside it.

## UNKNOWN, not tested

- Which surface the patch of 31 pixels is (not traced). Any other camera, place, creature, seed or step. The desktop setting. Storage with six lights together with the new Workshop light.

## My own look (a look, not a measure)

- I put W's pair beside 78's pair, enlarged twice: I can see no difference between the rooms; the Lamplighter shows as a small pale and orange point with a paler floor round it, the same in both.

## Sent with this

- The lossless pair of W at the game's gain: cam8-I-W-lampI-normal.png (1c8f1a15099f188d), cam8-I-W-none-normal.png (1173b9988cf59dfd); and the control's pair of 78, reused: cam8-I-78-lampI-normal.png (55d8fbb8fd6056bb), cam8-I-78-none-normal.png (fc1d073b6da294b3). Each 320 by 178, as drawn, nothing over them.
- r385-w78-pack.tar.gz (40 files, 3,133,543 bytes, 648ad2e90ee7b5ff): W's run (run.json, log, all 11 lossless pictures: 10 cuts and the whole view), the control m78 as it was, the reader readw78.py with told.py, w78.txt and w78.json, the tool, the chain with its times, the build log, the lists of dist of 78 and W with their diff, both indexes, and inputs/verify.txt (bundle, commits, blobs, the copy's state).

## State

- My clone: team/check 1db8035, clean, untouched; build not merged (mail 682: the pinned pair kept, the newer build beca7f33 not used). The copy r385-78w is kept for now; say if it is to go.
- Needs a ruling: none. Standing by.
