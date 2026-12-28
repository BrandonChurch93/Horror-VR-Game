# HIGH to the lead, 8:58 PM MT, Dec 15 (court finisher): mail 440, point 5: the piece that brings the eight programs. No build.

Clock read with `TZ=America/Boise date` as this file was written: 8:58 PM MT, Dec 15.

## The mail's text

HIGH, 8:58 PM MT, Dec 15, court finisher. Mail 440, point 5, answered; nothing built.

**The eight programs come with rooms-b-43** (room builder B, R357; on build as 64c827a). It is not the red light of the fault at the lever: night-44 brings none.

MEASURED, Quest setting, the probe's page read when it says ready, 8:51 to 8:56 PM MT:

| tip | programs |
|---|---|
| a2ec314 (play-67) | 357 |
| 27ce6f6 (with night-44) | 357 |
| 63b7333 (with xr-39) | 357 |
| 64c827a (with rooms-b-43) | 365 |

- By name, MEASURED: all eight are the material prop_print built a second time, without the reflection picture (8 before, 16 after; no other name changes).
- Why, READ: rooms-b-43 turned the four keys of the reset panel (Armour hall) and the cap of the recorder's restart (Security office) from metal to print. Both rooms are rough and a rough room has no reflection picture (src/world/mirror.js); until then print was used by the floor sign alone, in the Sculpture court, the one finished room.
- So no fault: the plain cost of a material used in both kinds of room. About 1.4 s of loading on this machine (WORKED OUT); on a Quest 3 UNKNOWN.
- The bust broken (367, was 359) was not counted by tip; the same eight, WORKED OUT.

I propose no cure. Needs a ruling: only whether the item closes.

REQUEST: none.

Attached: sent-note-440-5.md.

## How it was counted
- A scratch script of mine (`out/work/p440/progs.mjs`, not committed), run in the side tree on each tip in turn (one browser job at a time): it opens the page that `tools/measure.mjs --probe --tier quest` opens (`?mode=probe&tier=quest&warm=1&frames=60`, 1280 by 720), waits until the page says ready, and reads the game's own count (`window.__play.built().programs`, the number the probe prints as "at the start"). Beside it the script writes down every program the page links, by the lines of its two sources: the material's name and kind (`#define SHADER_NAME`, `SHADER_TYPE`), its other `#define` lines and a hash of each source.
- Linked 360, not deleted 357 on the first three tips; linked 368, not deleted 365 on 64c827a. Page errors 0 on all four. Ready after 72, 77, 76 and 78 s.
- On 64c827a the probe itself gave 365 in my chains since play-68 (last: play-73, "BUILT programs: 365 at the start, 365 after lap 1, 365 at the end"). I did not run the whole walk again on the four tips: the count at ready is the count at the start.
- Between a2ec314 and 64c827a on build, by `git log --first-parent`: night-44 (e961d10), play-66 and play-67 (27ce6f6), records, xr-39 (63b7333), check-121, rooms-b-43 (64c827a). The checker's pieces change no file the game draws from.
- A slip of mine, said plainly: my first start ran two browser jobs at once for about a minute (a second script did not wait for the first). I stopped both and kept nothing from them; the numbers above are from the clean run after.

## The eight, by their lines (63b7333 against 64c827a)
- New on 64c827a: 8 programs, none gone. Each is named prop_print, kind MeshStandardMaterial, and stands in the order of building right behind its twin that was there before (places 35, 91, 138, 178, 218, 287, 318, 351 of 368).
- What the new eight lack and the old eight all have: `USE_ENVMAP`, `ENVMAP_TYPE_PMREM`, `ENVMAP_MODE_REFLECTION`, `ENVMAP_BLENDING_NONE`, `ENVMAP_SIZE 256.0`, `ENVMAP_MAX_LOD 5.0`. Nothing else sets them apart.
- Eight because the loading step builds each material in eight cases (two vertex sources by four fragment sources; four of the eight with tone mapping).
- The prop materials on 63b7333, with and without the reflection picture: prop_cast 8 and 16, prop_metal 0 and 16, prop_print 8 and 0, prop_signyellow 8 and 8, prop_galv 8 and 0, prop_turned 8 and 0, prop_glass 0 and 16, prop_crock 0 and 8, prop_mopwood 0 and 8, prop_wood 0 and 8. So metal was already built without the picture (the keys were metal), and print only with it.

## What changed in rooms-b-43 (READ, `git diff 63b7333 64c827a`)
- data/props.json: reset_key_1, reset_key_5, reset_key_9, reset_key_enter: part `key__metal` now `key__print`; recorder_restart: `cap__metal` now `cap__print`. Before, the only body with a part of print was floor_sign (no thing of the night).
- pipeline/blender/rooms/armour.py, office.py, the two rooms' records and built files, the five models.
- src/world/mirror.js, lines 93 to 95: the reflection pictures are made for the rooms that are not rough; `move()` gives a material of a room without a picture no reflection picture ("A room with no picture gives no mirror light"). src/world/props.js 108 lights each body by its room (`airLit`, `mirrorLit`).

## What it costs (WORKED OUT, not measured apart)
- The probe's line on this machine: "LOADING 62.9 s for 353 programs, 19 pictures, 125 models": 0.18 s a program, so about 1.4 s for eight, here. On a Quest 3: UNKNOWN.
- No call, no triangle, no picture changes with them.
- They would fall away if the Armour hall and the office were finished rooms with a reflection picture, or if no body of the night used print in a rough room. I propose neither.

## State
- team/play 353f09f, unchanged. The side tree stands on check-143's tip 331f0e0 again, clean.
- Waiting for your rulings: pieces 459-1 and 495-1 (my mail of 8:46 PM MT), piece 485-1 (8:48 PM MT).
- Open with me, not started: the four places on Quest where the joined picture differs by 1 to 3 bytes; build 507d42a to merge by its hash before my next bundle.
