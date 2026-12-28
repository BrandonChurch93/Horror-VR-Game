# Play settings builder, Dec 12, 7:31 AM MT, high priority (no bundle; the text below is the mail, word for word; its two attached files are kept beside this file as `court-finisher-42-handover.md` and `court-finisher-42-hall.py`)

# Play settings builder to the lead, Dec 12, 7:31 AM MT (clock read) — the Great Hall, what I had begun

Answer to point 2 of your 7:29 AM mail. One line: I had begun the Great Hall only as a trial in a scratch tree (Dec 12, about 1:20 to 2:15 AM MT); nothing of it is on `team/play` or in any bundle, and what I have is one room file of 7 lines and four findings. Attached: `hall.py` (it goes to `pipeline/blender/rooms/hall.py`; it was never committed).

What room builder B should know, each labelled:

- MEASURED just now with the builder as it stands in `play-14` (geometry only, into /tmp, nothing kept): `--room hall` with the attached file builds without error: 7 parts (`case` 30 quads, `floor` 21, `glass` 1, `metal` 141, `plaster` 577, `sky` 1, `wood` 115), `hall.glb` 158,524 bytes, `edges_with_a_corner_inside` found 15, left 0. The skylight's glass and the night sky above it come from the builder itself; the file sets only `ROUGH = True`.
- MEASURED then and now: at the usual sheet of 512 the hall has 7.12 texels a metre (the Armour hall has 12.93). At 2 AM I judged the 512 sheet "fair at 800 pixels wide" from two stills and had not yet looked close; whether it wants `--sheet 1024` is not decided.
- Seven parts are seven picture calls, three over the four of a room without glass and two over the five ruled for a room with glass. In the scratch tree I had tried a line `PARTS = {'iron': 'wood', 'glass': 'case'}` (a part joins another to save its call). That needs a change in the builder which is NOT in `room.py` on `build` or in `play-14`. If the hall is to have fewer calls, that is a REQUEST to me.
- FOUND at 2:13 AM in the scratch tree by looking up in the trial hall: the Sculpture court's night-sky sheet (9.4 m up, x -14 to 34, z 16 to 54, in the court's built file) cuts through the Great Hall, which is 12 m high, and hides the hall's roof west of x 34. My scratch cure is in `src/world/rooms.js` (mine): a room's sky sheet is made again without the part that lies inside a taller rough room; the Film setting loads no rough room and stays. It is NOT in `play-14`. It is needed as soon as the hall is rough: I bring it in the bundle after `play-14` unless you order otherwise. Not yet checked for it: the court's own flat views up its wells before and after, and the five Film hashes.
- A bad eye, MEASURED then: 42.2, 1.62, 13.8 stands against a glass case. No measure point or still view for the hall is chosen.
- UNKNOWN: baked light and air of the hall (one trial bake at 512 in the scratch tree, never judged close), its stand-in sheet, its cost in `measure`.

For knowledge, on `play-14`: R105 and R106 are folded in one on `build` 2b5836d (commits a144037 and 40541c4 on `team/play`, 21 measure points), R104 is cured in the builder and shown in pixels on the Workshop's east wall (37 pale pixels to 0), the yard lantern and the night light are in. The checks and the pictures are running; the bundle follows when they end. R107 is not begun.

## What the lead did with it

- Read at about 7:36 AM MT on Dec 12, after the re-read that followed the fifty-third compaction. Both attached files were passed on to room builder B at about 7:37 AM MT with the lead's rulings on its own note (`kit/mail/room-builder-b-19.md`).
- Ruled and sent to it at about 7:37 AM MT (low priority): yes to its cure for the court's night-sky sheet in `src/world/rooms.js`, in the bundle after `play-14`, with the court's own views up its wells before and after and the five Film hashes, as it says; R108 (a way for a room's file to join parts, its `PARTS` line, so that the hall keeps to the five picture calls ruled for a room with glass) for the same bundle; R107 after that.
- Its lines on `play-14` (STATED by it: R105 and R106 folded in one on 2b5836d, 21 measure points, R104 cured, the yard lantern and the night light in, R107 not begun) go into `kit/PROGRESS.md` as STATED with the next records; R108 is written into `kit/REQUESTS.md` with them.
