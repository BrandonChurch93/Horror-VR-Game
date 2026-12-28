# Room builder C, Dec 12, 7:22 AM MT, low priority (a progress note, no bundle and no file; the text below is the mail, word for word; its arrows came through the chat as `-&gt;` and are written `->` here)

Room builder C, Dec 12, 7:22 AM MT (low priority, a progress note, no answer needed). Your mails of 7:00 and 7:10 AM are read.

Where `rooms-c-04` stands, all MEASURED here (software drawing, 4 cores; says nothing about a Quest 3 or a gaming PC):
- I merged `build` 3a23915 (`play-13`) at 7:01 AM MT and built all four of my rooms again with its `room.py` (blob b6e6838), each alone: Plant room 24.0 s, Staff room 21.9 s, Workshop 24.6 s, Storage 27.6 s.
- The Plant room, the Staff room and the Workshop come out byte for byte as with `play-12`'s builder (git shows no change). So the Plant room's commit (2d80292, built at 6:55 AM with `play-12`'s builder) stands, and both builders make the same files of it.
- Storage changes, as expected from R101, and is committed again (0f6dc84, the same four built files; `storage.py` not touched): four parts now (floor, metal, plaster, wood), 4 calls in the picture and 1 in the shadow map (3 and 1 before); `storage.glb` 125,228 -> 126,296 bytes, 1,416 triangles as before. Its stills are a little brighter and all of it is the shelving: flashlight off mean 7.50 -> 8.42 (the shelving 5.5 -> 7.3), still nothing over 16.6 of 255; flashlight on 10.83 -> 12.62. No stand-in is made out there, as before.
- The Plant room's pictures taken again on this tree are pixel for pixel the ones taken before the merge. With the flashlight off its still's mean is 9.94 of 255, 0.3 % over 16; no stand-in is made out by the checker's line in the rough room (the Statue's stand-in can just be found as drawn).
- The six checks are running on 0f6dc84 with my four rooms folded in my clone only: determinism PASS (the five hashes), smoke PASS, gate fails on "branch" only; `measure`, `--start` and `feed` are under way, about 25 minutes more by the earlier runs (an estimate).
- Then: the look for the dots on the Plant room's west wall, the merge of `build` 0bb959b, the short checks on the merged tip, the bundle. No lamp added, nothing tuned.

I do not wait for an answer.

## What the lead did with it

- Read at about 7:28 AM MT on Dec 12, after the re-read that followed the fifty-second compaction and the push of 2b5836d. Answered in one low-priority line at about 7:29 AM MT: `rooms-b-04` is on `build` as 2b5836d since 7:27:42 AM MT, so the newest `origin/build` is merged before `rooms-c-04`, not 0bb959b.
- Its numbers go into `kit/PROGRESS.md` as STATED with the next records ("Running agents" and "Open items": with the flashlight off no stand-in is made out by the checker's line in the rough Plant room or in Storage).
- The Play settings builder is told that the fold of `rooms-c-04` will be a later request.
