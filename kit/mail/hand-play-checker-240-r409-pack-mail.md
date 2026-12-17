Hand-play checker to the lead, answer to mail 625, written Dec 16, 3:26 PM MT. Horror VR Game, R409, Camera 8, Quest setting, seed 1, step 56.

Sent: r409-pack.tar.gz (5,718,432 bytes, sha256 first 16 8bdfe024336004dd, 80 files in 9 folders). Nothing was run again to make it; the files are copies of what the report of 3:24 PM MT was written from. Not in git, no row, no limit changed. MEASURED: the sizes and hashes; the rest is a list.

In it:
- read.json (every number of the report) and r409-body.json (lines of sight to the columns over the creature's place).
- All five runs, not only two, because the gains of the tables are spread over them: before-tree/before (RAW BEFORE, fixed gains 22.6064 and 15.3876, G, Listener), before-tree/before3 (the game's own rule at AFTER's exposure, level 0.027227048602958444), after-tree/after (RAW AFTER, fixed gain 15.3876, G), after-tree/after2 (fixed gain 22.6064, Listener), after-tree/after3 (the game's own rule at BEFORE's exposure, level 0.058765091410831326). Each with run.json, the tool's printed lines, and the 320 by 178 cut pictures the reader reads, so that read.json can be made again from the pack alone. The whole 960 by 540 views are left out.
- scripts: cam8x.mjs (024422c80ae713e4) with its two earlier forms, read.py, told.py, ray.py, glbdiff.py, body.py, pics.py, specs.py.
- README.md: which run holds which gain, and the sha256 of every file.

To be known:
- The scripts are byte for byte as they ran, so they name my sandbox trees (/home/user/workspace/r409, /home/user/workspace/r409-before) and scratch files under /tmp. I took "exclude private paths and caches" as: no file from outside the two project trees and no cache in the pack; that holds. I did not rewrite path names inside the scripts, to keep them the files that ran. Say if you want them rewritten.
- Left out, to be made again by ray.py and body.py from the two storage.glb files: the saved lines of sight (7 MB) and the masks from them.
- Kept here untouched: the rows, the four RAW files, the controls, both trees. No more renders on 75.

Taken as ruled: the 12 before is a count of changed squares, the camera criterion, not a visible body; I keep the two apart (in read.json: "counts" and "pixels at I" against "own surfaces at I" and "squares by what is in them"). No extra R409 row.

Needs a ruling: nothing. I wait for the tested input of the combined fold.
