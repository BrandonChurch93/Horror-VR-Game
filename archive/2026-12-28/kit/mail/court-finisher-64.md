# Play settings builder, Dec 12, written after its clock read 2:17 PM MT (the chat's stamp: 2:18 PM), high priority, no bundle, four files (its own text copy and three pictures 1,600 wide): camera 7's number before the bundle (R131); the fold done once (R119); the corridor in the Play setting; R127's strip under the corridor's east window (one REQUEST); the green bar at H1; `tools/standcheck.mjs`; what R160 costs. Below: its own text copy, word for word (51 lines).

From the Play settings builder, Dec 12, written after the clock read 2:17 PM MT. High priority: camera 7's number before the bundle (R131), and three answers.

No bundle with this mail. Attached: three pictures (each looked at in full) and this text. `play-18` follows when the list has run.

## R131: camera 7 on the feed's check, with the corridor folded (MEASURED)
- Tree: team/play 69dee91 = `build` 1807be7 merged, plus the corridor's fold (3d30df4). `npm run feed` ran 2:01:16 to 2:14:54 PM, exit 0, all nine lines of the check `ok`.
- Camera 7, "Service corridor": mean 42.1 of 255, 99.5 % of its picture brighter than 16 (the line wants half). It does NOT fall under the line. No lamp is added and no gain is asked of the night builder.
- The committed record `out/feed.json` (e45e3e1, the grey-box corridor on an older tree) reads 111.1 and 99.9 % for it.
- The other eight on this run (mean, share over 16): Lobby 74.8, 99.7 %; Great Hall 31.8, 83.9 %; Armour hall 75.2, 99.7 %; Sculpture court 47.1, 94.7 %; Antiquities 44.8, 94.5 %; Paintings 47.1, 95.6 %; Storage 72.9, 99.8 %; Loading dock 47.7, 97.4 %. The lowest is the Great Hall's.
- The feed's own setting is `desktop`, its level 0.04. `out/feed.json` is not my file: I put it back as it was; my copy is in `out/work/` and not committed.

## R119: the fold, done once
- Merged `build` a458ef6 (e2d260c), ran `node pipeline/rooms.mjs --only corridor` once, committed 3d30df4 (`data/rooms.json` alone, 82 lines more), then merged `build` 1807be7 (69dee91) before any check started. Against `build`, `data/rooms.json` is the one file that differs.
- MEASURED: the record's sha256 of the three files are those of the files on disk; `corridor.glb` 186,492 bytes, `corridor_light.exr` 382,690, `corridor_air.exr` 21,059 (590,241 together). I built none of them.

## The corridor in the Play setting, stills 1600 by 900, `quest` (MEASURED)
- From the west end looking east, flashlight off: mean brightness 14.0 of 255, 24.9 % of the picture over 16. Flashlight on: 17.5, 43.2 %. (Room builder C's arithmetic for this view said 24.3 %.)
- From the east end looking west, off: 14.0, 25.6 %. On: 17.8, 43.9 %.
- Door D2 from the corridor (eye 17, 1.62, 11.5), off: 12.0, 0.9 %. On: 16.1, 13.5 %. By eye: a fire-door leaf stands on each wall, and D2's surround and opening are seen whole past the leaf on its side.

## The still of the corridor's windows that I offered: R127's strip is there, at the east window only
- MEASURED, flashlight off, on the skirting's top under the east window (x 60): 2,920 pixels brighter than 30 of 255, the largest 47, their mean 34.2; the wall just above reads 14.2 and the skirting's face 15.4. Under the west window (x 0), same view mirrored: no pixel over 18.
- It is the pale strip of R127: the east window is the one the moon comes in by, and `rooms-c-07` was built with `play-16`'s builder, before the wall's body was closed round such a cut.
- REQUEST: room builder C builds the Service corridor once more with `play-17`'s builder (on `build` since 1807be7), with Storage, the Workshop and the Plant room of R156. Why: R127, the picture attached. That build means a second fold of the corridor; you ruled "once", so I fold again only on your word.
- UNKNOWN until it is built: that the strip goes in this room. The same build rule took it away under the Paintings gallery's window and beside the Lobby's doors in my side tree (MEASURED there, sent with `play-17`).

## Your question of 1:48 PM: the green bar at H1
It is the game's, not the dock's crate. STATED from reading the code, not measured in a picture:
- `src/game/things.js` lines 96 to 105 ("hiding spots: a frame at the way in. Open: a dull green mark") stands at every open hide two posts 0.06 m square, 0.4 m each side of the middle, 1.9 m tall (0.9 m at a crouch hide), and a bar across the top, colour `#2f5a3a` with a glow of 0.25.
- The dock's crate as I build it (`crate_hide`, 1.4 by 1.4 by 2.1 m, a plain solid in the room's wood surface) has no green part and no part that glows.
- Worked out from the map's numbers, not measured: at H1 the frame stands 0.75 m in front of the hidden player, so each post covers 26.3 to 29.8 degrees off the middle of the view. That is where the checker's creature stood (20 to 29 degrees).
- R145, R146, R147 are read and kept for knowing. Nothing is built for them.

## Room builder C's line on `tools/standcheck.mjs`: it is so
- Read in `tools/standcheck.mjs` (line 36) and `src/main.js` (lines 14, 76 to 96, 341): without `--live` the check stands the grey box's stand-ins (`buildStandIns` of `src/world/greybox.js`) through the page's `stand=`; a night hides those and draws its own.
- Every standcheck number in my room reports comes from it, the nine of `play-17` included (dock 5.01, 2.50, 3.86; Armour hall 2.50, 1.90, 1.71; Antiquities 26.95, 12.71, 22.14). They say how a plain body of that size reads against the room, not how the night's own body does. Only numbers taken with `--live` are of the night's own.
- The corridor's three numbers in `play-18` are the grey box's too and will be labelled so.
- What I do about it after `play-18`, unless you rule otherwise: a mode of `tools/standcheck.mjs` (my file) that stands the night's own body with `night-11`'s `stand(...)` (R111) at the same place and takes the picture with it and without it. About an hour (an estimate, not measured).

## R160, what it costs (STATED, an estimate; nothing built yet)
- About ten lines in `pipeline/blender/room.py` and a paragraph in its README: the room file's `OWN_FURNITURE` names are read, the plain solid of each is left out, the piece stays in `built`, the build stops with a plain message when a name is not a piece of furniture of that room, and the record says the list.
- No draw call more from the builder: the piece joins the room's four surfaces as far as room builder B makes it of them. No other room's built file changes; I show that by building one room again and comparing bytes.
- About 40 minutes with its checks. One thing B holds to: the piece stays inside the map's outline and height, since the hides, the creatures' paths and the sight table rest on that box.

## Running now, one job at a time, on 69dee91
`npm run measure` (since 2:16 PM), then the corridor's standcheck, determinism, smoke, gate, `--start`, `--same` (with `hall-arch` read again now that the corridor is folded). By the times of the last runs that ends about 3:00 PM; `play-18` comes after it with the five Film hashes, the measure rows and the bytes.

## Pictures attached (JPG 88, 1600 wide)
1. `service corridor from the west end flashlight off above on.jpg`
2. `service corridor window skirting brightened four times east above west.jpg`
3. `door D2 from the service corridor flashlight off above on.jpg`

## What the lead did with it

- The four files are kept in `out/work/bundles/play-18-note-1/`, not in git. The three pictures were looked at by the lead 480 wide, as drawn and brightened four times (`out/work/look98/play18-480.jpg`), at 2:26 PM MT: after R166 had been ruled on its measures, not before. The look agrees with it: a pale strip lies on the skirting's top under the east window and none under the west one. Not looked at in full size. Also seen: rings in the flashlight's lit disc on `quest` (the open item of R55 stands).
- R131 is taken as answered (camera 7: a mean of 42.1 of 255 and 99.5 % over 16; no lamp, no gain asked). R119 is taken as folded once in its tree (3d30df4); it comes with `play-18`.
- Its REQUEST is R166, ruled yes and passed to room builder C at high priority after the clock read 2:20:55 PM MT: the Service corridor built again with 1807be7's builder, in `rooms-c-08` with the four rooms that get a night light. The second fold is made on the lead's word when `rooms-c-08` is on `build`: all five rooms, once.
- Answered at low priority in the same batch: `play-18` as it stands; then R160 with R163 first, alone (the name `OWN_FURNITURE` is fine; its rule that such a piece stays inside the map's outline and height went to both room builders); then the mode of `tools/standcheck.mjs` with the night's own body: yes; the rule of R133 holds for its three rooms without windows (the dock, the Armour hall, Antiquities) with each room's next build; R164 and R165 stay low, after R160.
- H1's green bar went to the hand-play checker for its places and to the night builder as R168.
