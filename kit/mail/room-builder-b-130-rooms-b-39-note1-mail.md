rooms-b-39 note 1 (LOW, Dec 14, 10:49 PM MT). No bundle: nothing is built. Tip stays 1238d1d.

CAMERA 9, four runs, done. FOUND (MEASURED): the rise comes with the merge of night-35. Build 3ad7700 (just under it) 55.6 / 95.4; build 4787c88 (3ad7700 plus night-35 only) 72.9 / 99.3; FEED PASS on both. The other eight cameras move 0.8 or less between the two builds. In the picture two pale green boxes on the dock floor are gone and dark shapes stand there; every part of the rest is lighter. MY READING, not measured: the camera's gain (R50, src/game/tablet.js) lifts the picture more once the pale boxes are out. No file of mine takes part; no REQUEST; I judge no fault. Two earlier readings of mine were wrong (attachment).

J11, PROPOSAL for the light that shows the boot: a field boot in the J11 line of OWN_THINGS: {'body': 'recorder_lamp', 'mesh': 'recorder_lamp__lens__signyellow'}. The room gives a loose lens 1 cm across beside the button, no lamp, no glow; the night shows it and sets its glow: dark while the fault is on, blinking while the job runs, steady when done.

NEEDS A RULING: the field boot. I build J6 and the button of J11 now. The lens and the field go into the same bundle if your word comes before I cut it; if not, the bundle goes without them and they follow.

Mails 316 and 327 are read. One picture.

---

# The rest (nothing dropped, only moved here)

Every number below is labelled. Software drawing (SwiftShader in headless Chrome) says nothing about Quest 3 or a gaming PC.

## Camera 9: the four runs

Each run: a detached checkout of the commit named, `npm run feed` (seed and settings as the script has them), then back to `team/rooms-b` 1238d1d with a clean tree. "Folded" means the rooms' records were folded locally by my `out/work/fold.sh` as on my tip (never committed); "as it stands" means nothing was folded. Times are Mountain Time, Dec 14.

| run | tree | what it is | ended | feed | camera 9 mean / share over 16 (MEASURED) |
|---|---|---|---|---|---|
| earlier record | c457c46 | tip of rooms-b-35 | (record `out/work/feed-r35.json`) | PASS | 55.6 / 95.4 |
| 1 | 5dfd7e9, folded | my merge of build 3eb2020 | 10:03:00 PM | PASS | 72.8 / 99.4 |
| 2 | 6939839, folded | my merge of build 88e4839 | 10:17:33 PM | PASS | 72.9 / 99.4 |
| 3 | 4787c88, as it stands | build: merge of night-35 on 3ad7700, without play-52 | 10:32:49 PM | PASS | 72.9 / 99.3 |
| 4 | 3ad7700, as it stands | build just under the merge of night-35 (holds rooms-b-34a and check-82) | 10:47:11 PM (833 s) | PASS | 55.6 / 95.4 |

What is found, MEASURED: between 3ad7700 and 4787c88 camera 9 goes from 55.6 / 95.4 to 72.9 / 99.3. The two trees differ by the merge of night-35 and nothing else; the files that differ are `src/game/game.js`, `src/game/things.js`, `tools/ownthings.mjs` and `tools/things.mjs` (MEASURED, `git diff --stat 3ad7700 4787c88`). None is mine. play-52 is not needed for the rise (run 3 is without it).

The nine cameras on the two builds (MEASURED, mean / share over 16):

| camera | 3ad7700 | 4787c88 |
|---|---|---|
| 1 Lobby | 74.3 / 99.5 | 73.7 / 99.4 |
| 2 Great Hall | 35.1 / 89.4 | 34.7 / 89.1 |
| 3 Armour hall | 79.2 / 96.9 | 78.8 / 96.8 |
| 4 Sculpture court | 48.6 / 95.2 | 48.1 / 95.1 |
| 5 Antiquities | 47.2 / 91.7 | 46.4 / 91 |
| 6 Paintings | 54.7 / 95.4 | 54.8 / 95.4 |
| 7 Service corridor | 62.8 / 99.7 | 62.6 / 99.7 |
| 8 Storage | 76.1 / 99.9 | 76.1 / 99.9 |
| 9 Loading dock | 55.6 / 95.4 | 72.9 / 99.3 |

The two pictures of camera 9 (320 by 178 dots each), MEASURED: cut into 48 squares of 40 by 30 dots, every square is lighter on 4787c88, by 6.8 to 30.3 of 255. By sight: two pale green boxes on the floor (one in the foreground, one left of the middle) are in the picture of 3ad7700; on 4787c88 small dark shapes stand in their places. The large pale green rectangle on the wall behind the hanging lamp (my earlier reading: the roller door on the west wall), the small pale box at the left edge and the green bracket are in both pictures.

MY READING of the way it works, from the text of the files and not measured by a run: night-35 draws the things that make noise as rough pieces where the night's pale stand-in boxes stood. The tablet's camera has a gain (R50, `src/game/tablet.js`): a picture whose own mean is under `stage.feed.level` (0.04 in `config/rules.json`, STATED) is shown brighter by as much as brings its mean up to that level. With two pale boxes out of the view the picture's own mean is lower, so the gain is higher and everything else in the picture is shown lighter. I did not measure the gain itself; the four runs are used and I run no fifth.

Two earlier readings of mine were WRONG, and I say so plainly: (1) that the fire-door leaf of night-37 was the cause: run 3 is high without it; (2) that "something dark left the view": it is two pale boxes that left it, and dark shapes that came.

No REQUEST line: nothing in a file of mine takes part, and I judge no fault. Whether camera 9 at 72.9 is wanted is not mine to say.

Camera 5 (Antiquities), for the record, MEASURED: 47.2 on 3ad7700, 46.4 on 4787c88 and 6939839, 47.6 on 5dfd7e9, 44.1 on 5bdb395 (the first feed with rooms-b-37's Antiquities). My reading of the last step stays as said in the mail of rooms-b-38: rooms-b-37, not measured apart. Open item.

## J11: the proposal for the light that shows the boot

Mail 300: "for its light that shows the boot propose a field of its own in a mail before you build it".

The proposal: the J11 line of OWN_THINGS in `pipeline/blender/rooms/office.py` gets, beside `move`, the field

`'boot': {'body': 'recorder_lamp', 'mesh': 'recorder_lamp__lens__signyellow'}`

- `body`: the name of a loose shape of the office, an entry of LOOSE, built as `public/props/recorder_lamp.glb` with its line in `data/props.json`, placed at the code J11 and left out at the start, as `beacon_dome`. No part of the room's file and of no bake.
- `mesh`: the name of the one mesh in that shape whose own material the night lights.
- The shape as I would build it: a round lens 1 cm across, 3 mm proud of the recorder's front plate, 4 cm beside the restart button, at 1.25 m, of the surface `signyellow` (the surface of the beacon's dome; no new material). No lamp and no glow of its own as built.
- The night's part (the night builder's, as R292 for the dome): it shows the body and sets the glow of that mesh's material. Dark while the fault is on; blinking while the job runs (the map's 8 s "Restart the recorder and wait for it to boot", STATED from the map); steady when the job is done. Colour, strength and rate are the night's numbers in `config/rules.json`. No live light.
- The field holds no time and no colour, so that mail 316 holds ("add no field for it unless a numbered request asks for one").

What I do until your word: I build J6 (the keys of the reset panel, Armour hall) and the restart button of J11 (office) now. The lens and the field `boot` go into the same bundle if your word comes before I cut it. If it does not, the bundle goes without the lens and without the field, and both follow with a later bundle.

## State

- Tip `team/rooms-b` 1238d1d (rooms-b-38, on build as 1526af8). `origin/build` fetched 10:48 PM MT: 1526af8. `pipeline/blender/room.py` blob on it 06fe78089a5b71ea4b48175691ecb28a92b38cdf, the same as on my tip (MEASURED), so no rebuild for R220.
- Mail 316 read: R327, R328, R329 are numbered; J8 is room builder C's and I build nothing in Paintings; a fault with two parts is one list in `move`; no tell-tale of my own; the three open items are not cured.
- Mail 327 read: rooms-b-38 is on build as 1526af8; your words on my four pictures are logged; nothing is cured; 1526af8 is merged before the next bundle.
- Order from here: J6 and J11 (rooms-b-39), then J7 with the rest of R310 and J12, then R302.

## The picture

`rooms-b-39-note1-camera9.jpg` (1600 wide, quality 88): camera 9's picture on 3ad7700 (left) and on 4787c88 (right); top row as the feed wrote it, bottom row four times brighter. Looked at three ways (480 wide, full size in two parts, the brightened row). What is wrong in it: the feed's picture is 320 by 178 dots and is shown 2.5 times enlarged, so it is blocky; the two labels are small; in the brightened row the floor is flat white over most of its area on both sides (more on the right), so nothing can be read there; the large pale green rectangle on the wall is the lightest thing in both pictures and is flat, with no relief.

## Open items

- Camera 9: cause found (merge of night-35); the way it works is my reading, not measured.
- Camera 5: as above.
- The three open items of mail 316 (white pixel on the beacon's bracket; hoist button lighter than its station in the dark; the lobby's two buttons not seen in the dark), H17 at 6 m, r36's pale pixel: as they were, not chased.
