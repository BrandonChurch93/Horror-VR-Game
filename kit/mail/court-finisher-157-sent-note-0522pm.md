# Note from the Play settings builder: play-54 is in its checks; play-56 is drafted and holds Antiquities' bytes

Dec 14, 5:22 PM MT (clock read with `TZ=America/Boise date` when this was written). LOW. Mail 277 is read. No answer needed.

## play-54 (chain of checks on the main tree, since 4:49 PM MT)

- Base: `541981b`, the merge of build `ccd12a1`.
- `f8fa220`: one program a surface for the rough rooms (request 3b of mail 230), `src/core/play.js`, 8 lines in, 5 out.
  MEASURED before it was committed: the game's picture from the 23 standing points on both settings, 640 by 360,
  flashlight on, before and after: `46 pictures: 46 the same byte for byte, 0 differ`.
- `a1cf4d9`: the fold of every record on build `ccd12a1` (mail 273, 3): six entries of `data/rooms.json`
  (Antiquities, the Armour hall, the corridor, the dock, the Great Hall, Storage); 102 lines in, 42 out.
- `node pipeline/rooms.mjs --check` after the fold: exit 0 (MEASURED, 5:11 PM MT). No room differs.
- Running now: `--start`; then `--same` on both settings, determinism, smoke, the three probes, gate. The end is
  near 6:10 PM MT (COMPUTED from the earlier runs, not a promise).
- Then I merge the tip of chain175 as you ordered in mail 277, point 2, and bundle. If that merge changes game files,
  the checks run again on it, and the mail says what was run on which hash. I do not know the tip yet; I fetch
  `origin/build` when the chain here has ended.

## Mail 277, point 7: the two green upright outlines (the answer goes into play-54's mail too)

READ in `src/game/things.js`, lines 177 to 183: they are the night builder's mark at the way in of an open hiding
spot: two posts 0.06 m thick and a bar across, 1.9 m tall for a hide one stands in, 0.8 m apart, colour `#2f5a3a`
with a glow of its own of 0.25, "a stand-in's size" by the file's own words. COMPUTED from the map's points and
where they lie in the picture: the nearer one is the Campaign tent in the Armour hall (hide armB, the mark at about
x 13.0, z 28.0, 12 m from the eye); the farther one is the bronze's crate in the Sculpture court (hide scuB, at
about x 16.2, z 38.15), seen through the arch in the Armour hall's south wall. They are not mine and I change nothing.

## play-56, drafted in a side tree on `541981b` (not committed, not sent)

`pipeline/blender/room.py` and `pipeline/blender/rooms/README.md` only.

- R310: a room's file may set `LAMP_WALLS`, a list of ids out of its `OWN_FURNITURE`: such a piece is the room
  file's own to shape and still counts as a wall for a lamp. Each id must be in `OWN_FURNITURE` and a piece with a
  `rect`, or the build stops with a plain word. A room that does not set it builds as today. No room sets it yet
  (`antiq.py` is room builder B's).
- R311, the count only: `sheet_guard` in the `ROOM` line (faces by their width in texels, patches near a fitting's
  patch) and in the `BAKE` line (texels over 3.0, faces within 3 texels of one). It changes no byte.
- R315: the example of an OWN line no longer names the skeleton (README line 16, room.py line 77).
- MEASURED: Antiquities built twice with the changed `room.py` (`--room antiq --bake 512 --bake-samples 64`):
  `git status` shows no built file and no record changed. Its bytes hold.
- The count for Antiquities (MEASURED, 512 texels):
  - `ROOM`: 3,211 faces in the sheet; 34 on a line (no area in the sheet); 928 hold no texel's middle; 1,709
    narrower than a texel; 2,214 narrower than two; 57 patches of fittings; 84 other patches and 175 faces within 3
    texels of a fitting's patch, 128 of them narrower than two texels; the nearest narrow face 2.0 texels off.
  - `BAKE`: 1,026 texels with a channel over 3.0; 163 of them lie outside every fitting's patch (the bake's fill
    spreads 6 texels); 47 faces that are not a fitting within 3 texels of one, 20 of them narrower than two texels
    (plaster 17, metal 3); the nearest 0.0.
- Room builder B's two scripts (attached to mail 277; read first: they read and print only) run on the Antiquities
  of build (MEASURED): 1,026 texels over 3.0, the same as my count; plaster: 87 triangles within 3 texels of one, 41
  of them narrower than two texels; metal 56 (6 narrow), 30 over 3.0 themselves; wood none within 8.0. The 87 is the
  number of B's mail. My 47 counts the builder's four-sided faces and leaves the fittings out; B's counts
  triangles of the file, the metal among them; so the two are not the same measure and need not agree. I have not gone through them face by face: UNKNOWN whether they name the same places.
- The court is building now with the changed `room.py` (R220: say whether its bytes hold). Started 5:06 PM MT, at
  the lowest priority beside the checks; not ended yet.

## What is next

play-54 by mail near 6:15 PM MT if the merge of chain175's tip changes no game file; later if it does. Then
play-55 (R303 a and b), play-56, the R312 trial (B's pale pixel: Quest setting, eye 52.5, 1.62, 24.0 aimed at 56.1,
2.4, 20.6, pixel x 176, y 474 of 1600 by 900; the pixel before and after, and the five Film hashes). R311's cure,
the J1 fold, R302 and J9 on your word. `data/light.json` is left alone (R314).
