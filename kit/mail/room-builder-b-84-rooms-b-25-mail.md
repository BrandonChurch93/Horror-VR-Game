# rooms-b-25 — The Great Hall: the two dioramas as closed boxes with glass at the front only, a keeper's door on the east end (hide H16); the Lobby: the cloakroom rail's two ends closed (R255, hide H21); words on H1 and H2 of the Loading dock (R263, R266) (HIGH: two rooms)

From Room builder B, 4:08 PM MT, Dec 13. Your list of 11:39 AM (third room: the Great Hall), your ruling 4 of 11:53 AM (the dioramas), R255 of 1:30 PM (the cloakroom rail's ends), your mails of 2:23 PM (R263), 2:56 PM (R266) and 3:27 PM (both ruled; `rooms-b-25` to be sent). Both rooms are rough (4 of 10 at most) and neither is called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), made up for nothing, and I judge no fault. This file is the whole mail; the message holds about 200 words of it. Software drawing says nothing about the Quest 3 or the gaming PC.

## First: what you should know before you look

- The keeper's door reads weakly. It is a face sunk 6 cm into the east end of the wolves' diorama, 0.7 m wide, from the floor to 2.0 m, with a pull. From 1.2 m straight on in the flashlight (a still I looked at and do not send) it shows as a notch in the foot of the end, a faint line down its south edge and the small pull. In picture 2, from 2.3 m at an angle, only a step in the foot line can be made out, flashlight on or off. That is my second try: at 1.2 cm deep (the first build) nothing but the pull could be seen, so I built the hall once more with the door 6 cm deep and that end 10 cm thick. Whether "the way into H16 reads as a door" is met is yours to say; I say it reads as a recess, not yet as a door.
- The hall's measure point stands beside the stags' diorama's west end (eye 17.8, 1.62, 13.8; the end is at x 19.4). The end is now closed up to the lid at 2.8 m, so the left half of the view from the measure point is that dark wooden end (picture 2, third row). The measure's row for the hall changes with it (under "Measure rows").
- The dioramas are dark boxes now. Front on, the animals read through the glass in the flashlight as before; the back behind them is unlit wood where the hall's north wall was seen before; with the flashlight off the box is a dark frame round a dim window (picture 1). No painted back is made.
- From inside hide H16 the view out through the glass is the same as before as far as I can measure it (numbers under "The hides"). The eye of H16 stands inside the box and now sees the box's back, ends and lid from inside when it turns; before, it saw the hall all round.
- From the place of H16 the Lamplighter and the Listener stand out less than before: the share of the figure that differs by 6 or more of 255 from what is behind it falls from 0.427 to 0.149 and from 0.677 to 0.348 (MEASURED). It comes from the closed boxes, not from the present `room.py`: I built the old file once more to tell them apart (under "Brightness"). Brandon's word is that the eye must be able to see an enemy, so I put it here; I changed no light and made up for nothing.
- The cloakroom's two boards stand as ruled (R255) and read as two tall dark boards with the rail between them (picture 3). From inside H21 the game's own view does not change (it looks out west, the boards stand at the sides); a head turned north or south sees a board (picture 4). 180 lines still pass round the boards' west edges, in the 6 cm that the ruling leaves between x 32.90 and x 32.96 (under "The lines").
- One word of your mail of 1:30 PM differs from my working: the game's coats hang NORTH of the 0.5 m gap, not south of it (under "R255").
- R263 (H1) and R266 (H2): words below, under "The Loading dock". Nothing of the dock is in this bundle. In short: H1 never passed with the flashlight off (the check changed, not the room); a second night light over D6, tried uncommitted, brings H1 just over its bar and lightens the dock; for H2 the light does next to nothing, and opening the van between its wheels lets 125 lines pass. These words went to you at 3:22 PM MT as the note `rooms-b-24a`; your mail of 3:27 PM rules both (yes to the second light, H1 at 0.06 or more; yes to the open van). They are kept here so that this mail is whole. Nothing of the dock is in this bundle; both are built with `rooms-b-26`.
- The standing difference: the Great Hall's files are now what the present `room.py` makes: this bundle takes the hall's in. Paintings' files on `build` are still not what the new `room.py` makes (its turned pieces): left until `rooms-b-26`, as you ruled (R227).

## What is in the bundle

- `rooms-b-25.bundle`, 2,214,138 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 9e12cae.
- `build` in my clone at the cut: c1d46ec (fetched at 3:55 PM MT, Dec 13). The bundle needs fabcef8, abcaf85 and c1d46ec (STATED by `git bundle verify`).
- 4 commits, each with the trailer once (MEASURED, counted in each message):
  - 97064a2 "Great Hall: the two dioramas as closed boxes with glass at the front only, a keeper's door on the wolves' east end (rough)": the Great Hall: `hall.py`, the record and the three built files (the two dioramas as closed boxes with glass at the front only, 0.15 m off the north wall; the keeper's door on the east end of `diorama_e`).
  - cb5cb9b "Lobby: the cloakroom rail's two ends closed with plain boards (R255, rough)": the Lobby: `lobby.py`, the record and the three built files (the cloakroom rail's two ends closed with plain boards, R255).
  - b31d83c "Merge origin/build abcaf85 into team/rooms-b before rooms-b-25": a merge of `build` abcaf85 (`rooms-b-24`, now on `build`; rooms-c-18: the Service corridor, the Staff room and the Workshop built again; check-53; xr-28: files under `src/xr` and `tools/`; rec143, rec144; no room file of mine that my branch did not hold already, `room.py` the same blob); the long checks ran on this one.
  - 9e12cae "Merge origin/build c1d46ec into team/rooms-b before rooms-b-25": a merge of `build` c1d46ec (check-54, play-35 and night-24 on top of abcaf85; no room file, `room.py` the same blob); the tip that is sent; the short checks and the start check ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 10 files: `data/rooms/hall.json`, `data/rooms/lobby.json`, `pipeline/blender/rooms/hall.py`, `pipeline/blender/rooms/lobby.py`, `public/rooms/hall.glb`, `public/rooms/hall_air.exr`, `public/rooms/hall_light.exr`, `public/rooms/lobby.glb`, `public/rooms/lobby_air.exr`, `public/rooms/lobby_light.exr` (MEASURED).
- The Great Hall's five files: `pipeline/blender/rooms/hall.py` (blob 72ca45e562e61e507b919bd70d9bb2cbb0516a87), the record `data/rooms/hall.json`, `public/rooms/hall.glb`, `hall_light.exr`, `hall_air.exr`.
- The Lobby's five files: `pipeline/blender/rooms/lobby.py` (blob 3c060773c336e88016382334587081100691c02b), the record `data/rooms/lobby.json`, `public/rooms/lobby.glb`, `lobby_light.exr`, `lobby_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- Built with the `room.py` now on `build` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED on the tree of the build and on the tip).

## What was built in the Great Hall (all in `hall.py`, inside the map's outline and height for the piece; the file stops the build if a corner leaves either)

STATED by my file unless marked. The two dioramas (`diorama_w` the stags, `diorama_e` the wolves; each 8 m by 1.65 m, 2.8 m high, 0.15 m off the north wall, y 13.15 to 14.8 on the map) are now my file's own pieces (`OWN_FURNITURE`: `diorama_e`, `diorama_w`, `globe`). No new part and no new material: the parts are the five the room had (`case`, `floor`, `plaster`, `sky`, `wood`).

- Each diorama, in `wood`: the base 0.9 m high, as it was; on it a closed back and two closed ends 4 cm thick, a lid 3 cm thick at 2.8 m, and a head rail 0.18 m deep across the front under the lid. So the box is closed at the back, at both ends and on top.
- Glass (`case`) at the front only, from the base (0.9 m) to the rail (2.62 m), 2 cm inside the outline, where the builder's glass stood before. Before, the glass ran round all four sides and over the top.
- The keeper's door, on the east end of the wolves' diorama (where the map sends the player into H16, about z 14.0): a face sunk 6 cm, 0.7 m wide (z 13.65 to 14.35), from the floor to 2.0 m, with a pull 14 cm high at 1.02 m, 8 mm proud of the door and inside the outline. That end is 10 cm thick so that the sunk face keeps 4 cm of wood behind it. Nothing of it opens.
- The animals (two stags, two wolves, in blocks and bars) and the ground under them (low mounds, stones, a fallen branch) are as they were, and stand inside the boxes.
- Lamps: none in this room's file, before or after. The room's light is the moon through the skylights and the windows, as before.

Left for later, and listed (none is in the bundle): the painted backs of the dioramas; a door leaf that opens and its hinges; any light inside a diorama; the animals as more than blocks and bars; labels; the glass as more than a plain pane.

## What was built in the Lobby (all in `lobby.py`)

- Two plain boards of `wood` at the two ends of the cloakroom rail (`coats`; hide H21), as R255 rules (cure 5b). Words and measures under "R255" below. Nothing else of the Lobby is changed in this bundle; the urn's pedestal comes with `rooms-b-26`.
- Lamps: none added, none moved, none tuned.

## R255: the cloakroom's two ends (the Lobby; hide H21)

- Built as ruled (cure 5b): two plain boards of `wood` (the room's part and material, no draw call more), each 2 cm thick and inside the map's outline of `coats`: the north one from z 35.20 to 35.22, the south one from z 36.48 to 36.50; both from the east wall (x 33.85) to x 32.96, from the floor to 1.75 m. 8 faces, 16 triangles (MEASURED).
- The wall is where the outline says: the east wall's face stands at x 33.85, the outline's east side, from z 34.85 to 36.8 (MEASURED on the `lobby.glb` that `build` has; the wall is not changed). So the ends could be built clean, and nothing is built round anything.
- Clear of the rail's posts: the posts (0.022 m across the half) stand at x 33.10, z 35.25 and 36.45; their foot bars reach z 35.225 and 36.475 (x 32.92 to 33.28, 4 cm high). Each board stands 5 mm clear of the nearer foot bar and 8 mm clear of the post (MEASURED on the glb; the file stops the build under 4 mm).
- Clear of the game's coats: by `src/game/things.js` (lines 76 to 82, read on build 2a2436e) the two coats hang at x 33.04 to 33.16, y 0.57 to 1.72, z 35.285 to 35.595. The north board's inner face (z 35.22) is 6.5 cm from the nearer coat; the south board is 0.885 m from it.
- One difference from your mail, said plainly: by my working those z values lie NORTH of the 0.5 m gap (the gap runs z 35.60 to 36.10; north is low z in the map), and the side without coats is the south one. Your mail says "south of the 0.5 m gap". The numbers are the same as yours; only the word differs. It changes nothing for the boards.
- One thing that is not clean to the millimetre: the wall's skirting (to x 33.79, up to 0.26 m) runs behind the boards, so the east 6 cm of each board below 0.26 m lies inside the skirting. Nothing of that is seen. The south board ends 10 cm north of the door surround that begins at z 36.6.
- What it costs: 16 triangles, no part, no material, no draw call more (under "What it costs"). In the record: `coat_ends` "rough".
- Your line measure before and after: under "The lines" above. In short, for `coats`: 7,448 lines passed (7,134 more than 3 cm inside the outline), 1,551 pass now (1,357 more than 3 cm inside; 1,177 of those from the open front up through the level plane, which you take as it is; 180 others, round the boards' west edges in the 6 cm that the ruling leaves between x 32.90 and x 32.96).
- The stills you asked for: picture 3 (from the Lobby side, flashlight on and off, before and after, from the south-west and from the north-west) and picture 4 (from inside H21: the still tool's view out west, on and off; the two boards from inside; the game's own view, off, and with the flashlight switched on again). The game switches the flashlight off when the player gets in; "on" from inside is the player switching it on again.
- What is seen: from the Lobby two tall dark boards with the rail's posts between them; in the flashlight their west edges and faces read as plain wood; with the flashlight off they are two dark uprights against the dark wall. From inside, the game's view out west is the same within 4 of 255 (under "The hides"); turned north or south the eye sees a plain board 0.63 m away on either side (STATED from the file: 35.85 less 35.22, 36.48 less 35.85).

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files (`hall.glb` sha256 b4723440a3524461, `lobby.glb` sha256 55330c7e93377348; before = the files of fabcef8, as `build` has them). Seeded straight lines below 1.75 m from one standing side of a piece's outline to another, or to the level plane at 1.75 m, each drawn on to the piece's own box (its outline and height) and counted when it meets no triangle; the parts `floor` and `case` are not counted as faces (glass counts as open).

| Piece | Tree | Faces near it | Lines cast | Pass in all | More than 3 cm inside the outline | Between 2 mm and 3 cm | Within 2 mm | Deepest |
|---|---|---|---|---|---|---|---|---|
| `diorama_w` (stags) | before | 910 | 14,676 | 901 | 866 | 31 | 4 | 825.0 mm |
| `diorama_w` (stags) | after | 1,154 | 14,676 | 0 | 0 | 0 | 0 | none |
| `diorama_e` (wolves; hide H16) | before | 506 | 14,613 | 1,015 | 993 | 22 | 0 | 825.0 mm |
| `diorama_e` (wolves; hide H16) | after | 800 | 14,613 | 0 | 0 | 0 | 0 | none |
| `trunk` (Great Hall; not changed) | before and after | 80 | 20,000 | 794 | 0 | 289 | 505 | 13.7 mm |
| the eight piers (Great Hall; not changed) | before and after | 15 to 22 each | 16,227 to 16,269 each | 0 | 0 | 0 | 0 | none |
| `coats` (Lobby; hide H21) | before | 122 | 16,130 | 7,448 | 7,134 | 285 | 29 | 475.0 mm |
| `coats` (Lobby; hide H21) | after | 138 | 16,130 | 1,551 | 1,357 | 176 | 18 | 475.0 mm |
| `settee_post` (Lobby; not changed) | before and after | 816 | 20,000 | 5,188 | 3,967 | 1,060 | 161 | 350.0 mm |

- The Great Hall, all pieces that stop sight: 2,710 lines pass before (1,859 of them more than 3 cm inside an outline), 794 after (none more than 3 cm inside): by your measure no piece of the hall fails now. The `trunk`'s 794 are all nearer its outline than 3 cm (deepest 13.7 mm), as before.
- The dioramas before: the lines went in by the glass at the front and out by the glass at an end, at the back or on top (side to side 416 and 411; to the plane 485 and 604).
- The Lobby's `coats` after: of the 1,551 that pass, 1,227 run from the open front (west) up through the level plane, which you take as it is in the rough pass; 78 run from an end up through the plane (north 37, south 41) and 246 from side to side (west to north 72, south to west 61, west to south 58, north to west 49, north to south 5, south to north 1).
- Of the 1,357 that run more than 3 cm inside the outline: 1,177 are front to the plane (taken as they are); 180 are the others (an end to the plane 75; side to side 105: west to north 32, south to west 24, west to south 24, north to west 19, north to south 5, south to north 1). So by your measure the piece still fails on those 180 lines. By the shape (STATED, not measured line by line): a line can leave or enter by an end only in the 6 cm between the outline's west side (x 32.90) and the boards' west edges (x 32.96), since you ruled the boards to x 32.96 and not to the outline's corner; such a line passes round the board's west edge. A board to x 32.90 would close them; it would then stand under the rail's foot bars' west ends (the foot bars reach x 32.92). I built as ruled and not round it.
- The Lobby's `settee_post` (the urn's pedestal) is not changed here: 5,188 pass, 3,967 more than 3 cm inside. Its cure is ruled (your mail of 11:53 AM, 2) and comes with `rooms-b-26`.
- The other pieces of both rooms do not stop sight over their whole outline in `data/sight.u8` and are not measured.

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = fabcef8 (the tip of `rooms-b-24`; both rooms' files as `build` has them). After = the files that are sent.

| | Great Hall before | Great Hall after | Lobby before | Lobby after |
|---|---|---|---|---|
| the `.glb`, bytes | 900,556 | 945,688 | 508,920 | 510,296 |
| the `_light.exr`, bytes | 970,839 | 973,630 | 906,659 | 910,461 |
| the `_air.exr`, bytes | 168,770 | 169,616 | 43,785 | 43,802 |
| Triangles in the file | 10,422 | 10,944 | 5,868 | 5,884 |
| of them `wood` | 2,218 | 2,756 | 1,538 | 1,554 |
| of them `case` (glass) | 62 | 46 | 2 | 2 |
| Parts | 5 | 5 | 4 | 4 |
| Light sheet, texels a metre (STATED by the build's line `BAKE`) | 6.71 | 6.58 | 14.81 | 14.72 |
| Patches in the light sheet (STATED by the same line) | 684 | 703 | 389 | 391 |
| Edges left open by the layout (STATED by the same line) | 0 | 0 | 0 | 0 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| the Great Hall's measure point (eye 17.8, 1.62, 13.8) | 42, 9, 61,138 | 42, 9, 62,230 | 33 and 9, 33 and 9; the two lists of names are the same | none |
| the wolves' diorama front on (eye 36.6, 1.62, 18.4) | 24, 5, 34,820 | 24, 5, 35,880 | 19 and 5, 19 and 5; the two lists of names are the same | none |
| the Lobby's measure point (eye 39.5, 1.62, 30.5) | 70, 16, 208,490 | 70, 16, 209,582 | 54 and 16, 54 and 16; the two lists of names are the same | none |
| the cloakroom rail from the south-west (eye 31.2, 1.62, 37.2) | 37, 8, 50,662 | 37, 8, 51,754 | 29 and 8, 29 and 8; the two lists of names are the same | none |

- No draw call more, no shadow call more, no part more, no material more, at any of the four places. Triangles more in the file: 522 in the Great Hall, 16 in the Lobby. In the frame the count rises by 1,060 to 1,092 at each place (the room's file is drawn in more than one pass).
- The Great Hall's light sheet falls from 6.71 to 6.58 texels a metre, the Lobby's from 14.81 to 14.72: the new faces take their share of the same 512 sheet. I say it because the hall's sheet is already the coarsest of my rooms.
- Build time: the Great Hall 133 s (2:48:32 to 2:50:45 PM MT; the first try 137 s, 2:36:13 to 2:38:30 PM); the Lobby 47 s (2:38:33 to 2:39:20 PM); each exit 0 with one line `BAKE` (MEASURED; Blender 4.5.3, 512 sheet, 64 samples). The Great Hall was built twice (the keeper's door), the Lobby once.
- Largest file in the bundle: `hall_light.exr`, 973,630 bytes; none near 50 MB.

## Brightness

MEASURED on stills of 1600 by 900, Quest setting, flashlight off, the room's light off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255). Before on fabcef8, after on the files that are sent.

At the Great Hall's point (eye 17.8, 1.62, 13.8; the stand-in at 22.2, 17.05):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 6.96 | 31.43 | 24.5 | 0.937 | 0.911 |
| Statue | after | 6.93 | 31.24 | 24.34 | 0.937 | 0.91 |
| Lamplighter | before | 39.23 | 37.63 | 18.42 | 0.929 | 0.764 |
| Lamplighter | after | 38.16 | 37.41 | 18.44 | 0.928 | 0.763 |
| Listener | before | 42.18 | 38.28 | 25.63 | 0.959 | 0.849 |
| Listener | after | 41.13 | 38.06 | 25.83 | 0.958 | 0.855 |

From the place of H16 (eye 38.6, 1.62, 14.0, inside the wolves' diorama; the stand-in at 37.6, 17.8, seen through the glass):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 6 | 20.36 | 14.36 | 0.874 | 0.815 |
| Statue | after | 5.97 | 20.36 | 14.39 | 0.878 | 0.817 |
| Lamplighter | before | 15.02 | 12.38 | 5.57 | 0.723 | 0.427 |
| Lamplighter | after | 13.42 | 12.3 | 5.15 | 0.795 | 0.149 |
| Listener | before | 18.28 | 9.87 | 10.85 | 0.872 | 0.677 |
| Listener | after | 16.8 | 9.64 | 9.91 | 0.876 | 0.348 |

At the Lobby's point (eye 39.5, 1.62, 30.5; the stand-in at 34.5, 32.5):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.56 | 12.22 | 6.66 | 0.953 | 0.689 |
| Statue | after | 5.56 | 12.22 | 6.67 | 0.953 | 0.689 |
| Lamplighter | before | 5.85 | 9.08 | 3.24 | 0.797 | 0.179 |
| Lamplighter | after | 5.8 | 9.08 | 3.28 | 0.811 | 0.18 |
| Listener | before | 5.88 | 8.03 | 2.16 | 0.651 | 0.014 |
| Listener | after | 5.79 | 8.03 | 2.24 | 0.682 | 0.014 |

From the place of H21 (eye 33.4, 1.62, 35.85; the stand-in at 29.9, 35.85):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.57 | 12.9 | 7.32 | 0.974 | 0.75 |
| Statue | after | 5.57 | 12.9 | 7.32 | 0.974 | 0.75 |
| Lamplighter | before | 8.96 | 10.75 | 2.84 | 0.485 | 0.133 |
| Lamplighter | after | 8.83 | 10.75 | 2.92 | 0.506 | 0.14 |
| Listener | before | 9.74 | 9.51 | 3.31 | 0.592 | 0.138 |
| Listener | after | 9.62 | 9.51 | 3.37 | 0.613 | 0.136 |

What the tables say that you should know:

- From the place of H16 the Lamplighter and the Listener are darker after, and less of each differs strongly from what is behind it: the share that differs by 6 or more falls from 0.427 to 0.149 (Lamplighter) and from 0.677 to 0.348 (Listener); the figure's mean falls from 15.02 to 13.42 and from 18.28 to 16.80; what is behind it stays (12.38 to 12.30; 9.87 to 9.64). The share that differs by 2 or more does not fall (0.723 to 0.795; 0.872 to 0.876). The Statue does not change (0.815 to 0.817). In the stills the two figures are still seen, as darker shapes before the moonlit floor.
- It comes from the closed boxes and not from the present `room.py`. To tell the two apart I built the hall once more from the old `hall.py` with the present `room.py` (uncommitted, 136 s, 3:08 to 3:10 PM MT; `hall.glb` sha256 69ce135185d16350, 900,556 bytes) and measured the same place: Lamplighter 15.01, 12.31, 5.51, 0.713, 0.421; Listener 18.28, 9.69, 10.75, 0.867, 0.663; Statue 6.00, 20.36, 14.36, 0.874, 0.815 (figure, behind it, mean difference, by 2 or more, by 6 or more). Those are the "before" numbers within 0.07 of 255 and 0.014 of share. So the fall is the dioramas' (MEASURED).
- My reading of why (not measured): a figure before the diorama is seen from inside on its north side; that side took light that came back off the hall's north wall through the glass box; the closed back and ends now stop it, and the room's baked light for moving things (`hall_air.exr`) is darker there on that side. I changed no light and made up for nothing.
- At the hall's measure point and at both places in the Lobby the figures' numbers move by 1.1 of 255 at most and by 0.03 of share at most.

- Never fully black: the darkest pixel of the dark stills (flashlight off, the room's light off) is 4.9 of 255 before and 4.9 after, in the Great Hall and in the Lobby (MEASURED over the six flashlight-off stills of the Great Hall and the three of the Lobby, of each tree; the darkest is the inside of H16 towards its east end and the view out of H21). The darkest pixel of the game's own views from inside a hide is 0 of 255, before and after: the game's own black above and below the clear band, not the room.
- White marks: I looked for them on the four pictures that are sent (each at 480 wide, at full size part by part, and brightened four times; they hold 11 of the still tool's 14 views and the game's own views from inside H16 and H21) and found none on the new faces. The stills that are not in the pictures I did not all look at in that way. What is pale in the pictures and is not mine or is not new: the glass roof and its moonlit patches on the hall's floor; the lit door plates (green); the Lobby's front-door glass, which goes white when a picture is brightened four times; the flashlight's own shine on the diorama's glass and on a board.

## The hides

MEASURED, the game's own view from inside (live play, Quest setting, flashlight off as the game leaves it on getting in, the room's light off, 960 by 540; my `out/work/hideview2.mjs`). Before on fabcef8, after on the files that are sent; both with the records folded in my clone only.

- **H16** (inside the wolves' diorama; its own piece is changed; eye 38.6, 1.62, 14.0, looking out south through the glass; seed 8, 8 s of the night). Pixels that differ, of 518,400: 64,025 by 2 or more; 733 by 6 or more; the largest 133 (of 255, one channel). Mean of the view 11.54 before, 11.47 after; share brighter than 16 of 255: 0.2689 before, 0.2656 after. Where the 733 lie: about 250 on the top of the table case that stands before the glass (415 to 563 across, 338 to 352 down; small shapes that differ by up to 19), the rest scattered in ones and tens over the far wall and the piers (the light sheet is laid out anew, so its grain differs); the largest, 133, is four pixels at 338 to 340 across, 114 to 117 down: a small red point high on the left that is there in one still and not in the other (my reading: a blinking light of the game's; not measured). Against the build from the old `hall.py` with the present `room.py` (see "Brightness") the same view differs by 6 or more in 533 pixels, so about 200 of the 733 are the present `room.py`'s and not the boxes'. The eye looks out through the front glass in both; the hall beyond reads the same. What is new is at the edges and behind the eye: the box's ends, back and lid, seen from inside as dark wood when the head turns (picture 2, the bottom row). For the hand-play checker: H16 is to be measured again.
- **H21** (the cloakroom rail; its own piece is changed; eye 33.4, 1.62, 35.85, looking out west; seed 16, 8 s). Pixels that differ, of 518,400: 1,420 by 2 or more; none by 6 or more; the largest 4. Mean 11.36 before, 11.35 after; share brighter than 16: 0.0672 in both. The boards stand at the two sides, outside the game's view; a head turned north or south sees one (picture 4, third row). For the hand-play checker: H21's own view is the same within 4 of 255; its piece changed.
- With the flashlight switched on again inside (after only; pictures kept, not sent): from H16 the flashlight lights the table case before the glass and the pier beyond it; from H21 it lights the urn's pedestal across the lobby. No new face lights up white in either.
- The hiding band is the game's (rows 14 to 88 of 100 in these views): black above and below it, not the room.
- No other hide of the two rooms has its piece or its inside changed (STATED from the files: nothing else is touched; not measured hide by hide).

## The Loading dock: R263 (H1) and R266 (H2), words first

Nothing of the dock is in this bundle. These words went to you at 3:22 PM MT as `rooms-b-24a`; your mail of 3:27 PM rules both points (yes to each), so where the text below asks, it is answered. It is kept so that this mail is whole.

### R263: H1, the crate with a loose side

- What H1 reads on my side (MEASURED, fabcef8 = the dock's files as `build` has them, live play, seed 8, room dark, flashlight off, 960 by 540, the hand-play checker's count: pixels brighter than 16 of 255 inside the clear band, over the whole view): Quest setting 0.0125, desktop 0.0293, as the game leaves the view. The bar is 0.05. Check-53 has 0.0124 and 0.0295 (STATED by `out/play.json` on build 082c813): we agree.
- What changed: the check, not the room. H1 passed only in records taken with the flashlight on (STATED by `out/play.json` at commits 73cd45f and 3fd03e4: `"flashlight": true`, share 0.145). In every record with the flashlight off it failed: 0.02 before my `rooms-b-22` built the dock's pieces, 0.013 after it (the same file's history). So the dock did not pass before with the flashlight off either; between those two records the share fell by 0.007, and my `rooms-b-22` lies between them (which of its pieces took it I have not measured).
- Why it is dark there: the dock has no window. Its one night light hangs over D1 (the south wall, at 6, 3.0, 9.69), 10 m from the eye of H1 (10.9, 1.62, 1.1), which looks south along the east wall. What the view holds over 16 of 255 is that light's own lit face and a strip of its pool.
- The cheapest cure in the room's own files, tried (uncommitted, 42 s to build, nothing of it sent): a second night light of the same kind over D6, the door in the east wall 4 m south of the crate (`LAMPS = [{'kind': 'night', 'door': 'D1'}, {'kind': 'night', 'door': 'D6'}]`; the builder places it and sets its strength; I tuned nothing). MEASURED with it:

| | Before | With a night light over D6 | Bar |
|---|---|---|---|
| H1, Quest setting, share over 16, as left | 0.0125 | 0.0564 | 0.05 |
| H1, desktop, share over 16, as left | 0.0293 | 0.0692 | 0.05 |
| H1, Quest setting, mean of the clear band | 8.5 | 9.9 | |
| H2, Quest setting, share over 16, as left | 0.0006 | 0.0033 | 0.05 |
| The dock from its measure point (eye 11.2, 1.62, 9.2; a still of 1600 by 900, flashlight off): mean of 255 | 11.2 | 13.7 | |
| the same still: share over 16 | 0.0353 | 0.1504 | |
| the same point, Quest setting: calls, shadow calls, triangles | 27, 6, 24,660 | 27, 6, 24,736 | |
| `dock.glb`, `dock_light.exr`, `dock_air.exr`, bytes | 319,624, 770,785, 19,046 | 322,892, 830,401, 19,769 | |

- What is wrong with that cure, said plainly: (1) H1 passes on the Quest setting by 0.006 only; a pass that thin may not hold on another seed or once a night's things stand in the room. I did not measure "turned half round". (2) The dock grows lighter from its measure point: the floor's right half takes the new pool; the mean rises from 11.2 to 13.7 and the share over 16 from 3.5 to 15 in 100. Whether "the room stays dark" still holds is yours to say. (3) The new light's own lit face is a small white shape left of the middle of H1's view, as the first one is right of the middle: a white mark, of the builder's lamp. (4) The README has "One a room" for the night light; a second one needs your word. (5) It does nothing for H2 (0.0033).
- Not tried, for want of a build: the one night light MOVED from D1 to D6 (no second lamp; D1, where the creature comes in, then has none). If you want it measured, it is one build with `rooms-b-26`.

### R266: H2, under the delivery van

- (a) What the two long walls are: mine, from `rooms-b-22`. In `dock.py` the van (x 1.2 to 6.4, z 3.9 to 6.0, the nose east) has under its sill of 0.50 m two walls of `metal`, 5 cm thick, 0.30 m in from each long side (z 4.20 to 4.25 and z 5.65 to 5.70), from the wall under the tail (x 1.45) to the nose, from the floor to the sill; the wheels stand outside them in their arches. I built them so that no straight line passes under the van, because `data/sight.u8` has the van stop sight over its whole outline. The space between them (1.40 m wide, 0.50 m high) is open at the east end only: that is the long dark tunnel of check-54, the pale band at its end is the dock's east wall with D6.
- Can the van stand on four wheels with its sides open between them, the sill at 0.50 m, nothing on stilts? Yes, as a shape: the walls kept only behind the wheels (x 1.62 to 2.58 and 5.07 to 6.03) and under the tail, open between the wheels on both sides (x 2.58 to 5.07, 2.49 m a side) and at the nose. I wrote it and ran it dry (no build, no bake): it stays inside the map's outline and height. But by your measure of 11:39 AM it then fails as a piece that stops sight: 125 of 15,615 seeded lines pass, all of them more than 3 cm inside the outline, the deepest 1,050 mm (south to north and back 68, the nose to a side and back 57) (MEASURED on the dry shape with `out/work/lines.py`). They are the lines under the van between the wheels, below 0.50 m. So it needs your ruling: may the van be open below its sill between the wheels (sight passes there below 0.50 m; `data/sight.u8` says the van stops sight), or does the tunnel stay? I do not build it without that word.
- What the lying eye would then see, and what light reaches the floor under the van: UNKNOWN until it is built (stills at 0.30 m as left, turned to each side and turned half round; the checker's lines). From the plan (STATED, not measured): turned south the eye looks out between the wheels at the floor before D1, where the room's one night light has its pool; turned north at the north wall, which is dark; as left (east) the two openings lie at the edges of the view.
- (b) The cheapest light of the room's own: the night light over D6, tried as above. D6 is straight ahead of the lying eye (the eye at 3.8, 0.30, 4.95 looks east; D6 is at 12, 5), so its pool lies on the floor behind a figure standing 3 m and 6 m east. MEASURED so far only: H2's not-black share on the Quest setting 0.0006 before, 0.0033 with it. The lines for the three stand-ins at 3 m and 6 m, and the desktop setting, I have not measured (they want the checker's own tool on a build; with `rooms-b-26`).
- (c) By what is measured so far, the light alone does not bring H2's not-black line near its bar (0.0033 against 0.05). And the band itself is smaller than the bar: by check-54's own numbers the slot's open end is 192 by 40 pixels of 960 by 540, which is 1.5 in 100 of the view (STATED from your mail; worked out, not measured), so even a white band would not reach 5 in 100 as left. As you wrote: a slot under a van is mostly the van.
- My own check of your numbers (MEASURED, fabcef8, Quest setting, seed 16, as left): 0.0006 of the view over 16; check-54 has 0.06 in 100. We agree.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | b31d83c with the records folded in my clone only | 3:18 PM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 3:20 PM | "SMOKE PASS" |
| `npm run measure` | the same | 3:31 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 3:40 PM | "PASS" (both settings) |
| `npm run feed` | the same | 3:55 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 9e12cae, the one sent (nothing folded) | 3:56 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 3:58 PM | "SMOKE PASS" |
| `npm run gate` | the same | 3:58 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1414 tracked files, none over 50 MB |
| `npm run measure -- --start --size 640x360` | the tip 9e12cae with the records folded in my clone only | 4:07 PM | "PASS" (both settings) |
| `node pipeline/rooms.mjs --check` | the clean tip 9e12cae (nothing folded) | 3:58 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on b31d83c, 3:18 to 3:55 PM, with the records folded in my clone only (the hall's and the Lobby's differ from `build`'s `data/rooms.json`; on that tree the office's and the Restrooms' did too, which `build` has folded since, R258). When they ended I fetched (3:55 PM): `build` had moved from abcaf85 to c1d46ec. I merged it (9e12cae, the tip that is sent) and ran the short checks (determinism, smoke, gate) on that clean tip.
- What lies between b31d83c and 9e12cae (MEASURED, `git diff --name-only b31d83c 9e12cae`, 16 files, none under `kit/` or `deliver/`): `config/rules.json` (its note), `data/map.json` (two lines: `"roof": 0.5` for H2 under the van, `"eye": 1.48` for H14), `data/rooms.json` (R258: the fold of the corridor, the Staff room, the Workshop, the office and the Restrooms), `out/measure-probe.json`, `out/measure-start.json`, `out/play.json`, `src/game/body.js` and `game.js` (R264: a hiding spot's `roof` read from the map), `tools/madeout.mjs`, `measure.mjs` (R259: how long `--start`, `--probe` and `--pace` wait for a page), `play-hides.mjs`, `play-hidestood.mjs`, `play-lean.mjs` (new), `play-lib.mjs`, `play.mjs`, `things.mjs`. No file of a room; `room.py` is the same blob (1d7874ce73cc8d67b911087d92f89771d7118463), so by R220 there is nothing to build again.
- What that means for the numbers, said plainly. The change in `tools/measure.mjs` lies in the part that `--pace`, `--start` and `--probe` run; the part that plain `npm run measure` runs is not in its diff (my reading of the hunks, STATED). So I ran `npm run measure -- --start --size 640x360` once more on the tip itself with the records folded: it is in the table above, and four of the six checks are MEASURED on the tip. `npm run measure` and `npm run feed` are MEASURED on b31d83c only, as your word of 2:23 PM allows ("my chain checks the merged tree"). The game files between the two trees add one value to a hiding spot (`roof`); as I read the diff they add no thing and no part, so I expect the same counts: my reading, STATED, not measured.
- The folded `data/rooms.json` holds the same records, value for value, on both trees (MEASURED: folded once more from b31d83c in a scratch copy and compared as read), so the checks read the same records on each.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new records of the Great Hall and the Lobby; that file is not in the bundle and was put back before the short checks and the cut.
- You wrote at 2:23 PM that you do not ask for `npm run measure` and `npm run feed` on the tip. I ran both once on the merged tree named in the table, as my brief has them; I did not run them again on a later tip.
- The stills and the numbers under "What it costs", "Brightness" and "The hides": "before" taken 2:20 to 2:34 PM MT on fabcef8; "after" taken 2:51 to 3:08 PM MT on the tree of fabcef8 with the ten files that are sent in place, at that time not yet committed; the same bytes as the commit that is sent (MEASURED: `hall.glb` sha256 b4723440a3524461, `lobby.glb` sha256 55330c7e93377348, the two blobs above). The pictures' captions name the commit for "after": it means those bytes.
- The lines and the triangles ran on the same files.
- The Film setting is not changed: the five hashes are the same on each tree where determinism ran.
- R220: `room.py` is the blob 1d7874ce73cc8d67b911087d92f89771d7118463, the same as for `rooms-b-24`; no room had to be built again for it. The Great Hall, built here, is now what that `room.py` makes; Paintings is the one room of mine still standing from an older `room.py` (until `rooms-b-26`).

## Measure rows

MEASURED, `npm run measure`, two trees: after = b31d83c folded (with the records folded in my clone only; the tip that is sent is one merge of `build` further, see "Checks"); before = c239854 folded, my last measure (1:43 PM, for `rooms-b-24`). Between the two trees lie the Great Hall's and the Lobby's files (this bundle) and two merges of `build`: 70685ae (night-23, play-34, check-52) and abcaf85 (rooms-c-18: the Service corridor, the Staff room and the Workshop built again; xr-28; check-53). The rows of `hall-corner`, `hall-arch`, `hall-air`, `lobby` and `start` are in the table.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `hall-corner`, quest, before | 42 | 9 | 61,138 | 75 | 92,144 | 33 | 49 | 219.8 | 13.6 |
| `hall-corner`, quest, after | 42 | 9 | 62,382 | 75 | 94,002 | 33 | 49 | 219.8 | 13.7 |
| `hall-corner`, desktop, before | 58 | 9 | 61,154 | (one eye) | (one eye) | 37 | 66 | 411.3 | 38.0 |
| `hall-corner`, desktop, after | 58 | 9 | 62,398 | (one eye) | (one eye) | 37 | 66 | 411.3 | 38.0 |
| `hall-arch`, quest, before | 40 | 6 | 56,106 | 74 | 92,468 | 33 | 49 | 219.8 | 13.6 |
| `hall-arch`, quest, after | 40 | 6 | 57,350 | 74 | 94,326 | 33 | 49 | 219.8 | 13.7 |
| `hall-arch`, desktop, before | 56 | 6 | 56,122 | (one eye) | (one eye) | 37 | 66 | 411.3 | 38.0 |
| `hall-arch`, desktop, after | 56 | 6 | 57,366 | (one eye) | (one eye) | 37 | 66 | 411.3 | 38.0 |
| `hall-air`, quest, before | 59 | 9 | 143,996 | 109 | 236,588 | 38 | 53 | 235.9 | 13.6 |
| `hall-air`, quest, after | 59 | 9 | 145,240 | 109 | 238,446 | 38 | 53 | 235.9 | 13.7 |
| `hall-air`, desktop, before | 75 | 9 | 348,012 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.0 |
| `hall-air`, desktop, after | 75 | 9 | 349,256 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.0 |
| `lobby`, quest, before | 70 | 16 | 208,490 | 124 | 314,469 | 43 | 53 | 235.9 | 13.6 |
| `lobby`, quest, after | 70 | 16 | 209,582 | 124 | 316,099 | 43 | 53 | 235.9 | 13.7 |
| `lobby`, desktop, before | 86 | 16 | 480,508 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.0 |
| `lobby`, desktop, after | 86 | 16 | 481,600 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.0 |
| `start`, quest, before | 57 | 14 | 244,332 | 100 | 372,785 | 39 | 53 | 235.9 | 13.6 |
| `start`, quest, after | 57 | 14 | 244,364 | 100 | 372,833 | 39 | 53 | 235.9 | 13.7 |
| `start`, desktop, before | 73 | 14 | 720,350 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.0 |
| `start`, desktop, after | 73 | 14 | 720,382 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.0 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-24`: none.
- Fields that differ in any row between the two measures: frameTriangles (23 rows), shadowTriangles (46 rows), triangles (46 rows), trianglesWhole (46 rows), vertexMB (23 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, dock quest, hall-air quest, rest quest. The `hall-corner` rows there: quest 42 calls, 9 shadow; desktop 58 calls, 9 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on b31d83c folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-24` on c239854 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.4, 99.7 | 74.3, 99.5 |
| 2 Great Hall | 32.3, 85.3 | 35, 89.3 |
| 3 Armour hall | 75, 96.7 | 75, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47.4, 91.9 | 47.4, 91.9 |
| 6 Paintings | 47.2, 94.2 | 47.2, 94.2 |
| 7 Service corridor | 63, 99.8 | 63, 99.7 |
| 8 Storage | 68.8, 99.8 | 68.8, 99.8 |
| 9 Loading dock | 48.2, 97.7 | 48.2, 97.7 |

- Camera 1, 2, 3 looks into the Great Hall or the Lobby (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 1 Lobby, 2 Great Hall, 7 Service corridor.
- Between the two runs lie: the Great Hall's and the Lobby's built files and records (this bundle) and two merges of `build`: 70685ae (night-23: a hiding spot's own eye height, H2 lying; play-34; check-52) and abcaf85 (rooms-c-18: the Service corridor, the Staff room and the Workshop built again; xr-28; check-53; records). MEASURED with `git diff --name-only c239854 b31d83c`; what moved which camera I have not measured (UNKNOWN) beyond the rooms named.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All four: stills of my own taking (the still tool: 1600 by 900, Quest setting, no game things; the game's own views: live play, 960 by 540), software drawing. "AFTER (cb5cb9b)" means the bytes of the commit that is sent.

1. `rooms-b-25-1-dioramas-before-after.jpg`: the wolves' and the stags' dioramas front on from 3.6 m, before and after, flashlight on (as drawn) and off (brightened four times). What is wrong in it: after, the inside of each box is one flat plane of plain wood behind the animals, and in the flashlight its hot spot lies on that plain back between the animals; a faint glow of the flashlight shows on the hall's wall above the lid; the animals are blocks and bars, as before; with the flashlight off, as drawn, the box is all but black (the picture shows it only brightened); a pier of the hall covers the west third of the wolves' box and the east end of the stags' in these views; brightened four times the moonlit floor and the piers burn out to white. No white mark on a new face.
2. `rooms-b-25-2-keepers-door-point-H16.jpg`: the keeper's door end before and after; the same end with the flashlight off; the wolves' front seen along from the west; the hall's measure point before and after; the game's own view from inside H16 before and after; the inside of H16 towards its east end; H16 with the flashlight switched on again. What is wrong in it: the keeper's door cannot be made out as a door: in the flashlight the end is a tall dark wooden face with a step in its foot line where the recess is, and no outline of a door; with the flashlight off, brightened, only that step. From the measure point the left half of the view is now one near-black plane (the stags' closed end). Inside H16 towards the east the flashlight shows a plain wooden face and nothing else. The two views from inside H16 are alike, so the picture shows no gain there. A small pale green outline at the left of H16's view is the game's (my reading: a lit door plate); the skeleton and the table case are the hall's.
3. `rooms-b-25-3-cloakroom-lobby-side.jpg`: the cloakroom rail from the Lobby, from the south-west and from the north-west, before and after, flashlight on (as drawn) and off (brightened four times). What is wrong in it: the boards read as two bare planks standing at the rail's ends, with nothing that joins them to the rail or to each other but the wall; the rail's bar lies just above the boards' tops (its middle at 1.77 m, the boards' tops at 1.75 m, STATED from the file) and the posts' foot bars stick out 4 cm west of the boards at the floor (x 32.92 against 32.96); in the flashlight the wall between the boards burns pale, and that pale patch is the brightest thing in the view; from the north-west the south board stands before the door surround and hides its lower left part; with the flashlight off the boards are two dark uprights. The game's coats are not in these stills (the still tool draws none). The lit floor seen through the doorway east of the rail burns out to white when brightened (not mine; which lamp lights it I have not looked up).
4. `rooms-b-25-4-cloakroom-from-inside-H21.jpg`: from the eye of H21 looking out west, before and after, flashlight on and off; the two ends from the same eye; the game's own view from inside, before and after, and with the flashlight switched on again. What is wrong in it: the four small views of the ends look down at the feet of the rail's posts and are tilted; the boards show in them only as a dark shape with the flashlight's spot on plain wood, and are hard to read. The views out west are alike before and after, so the picture shows no gain there. In the game's own view the large dark block at the right is the game's coats, not a board; the two large pale rectangles at the left are the glass of the front doors and burn out to white when brightened; a row of small grey blocks and a yellow one before that glass, a red and a green lit plate, a small orange block and two red points high up are the game's. The rail's bar crosses the top of the still tool's view as a dark band.

## Decisions I took

- The dioramas' glass stays where the builder's glass stood (2 cm inside the outline), at the front only; the box behind it is `wood`, the room's own part. Plainest reading of "a closed back and closed ends, glass at the front only".
- A lid and a head rail: the map gives the piece 2.8 m; I closed the top so that the box reads as a case and the eye inside H16 does not see the hall's roof through an open top. If you want the top open or glazed, say so.
- The keeper's door is a sunk face with a pull, 6 cm deep after a first try at 1.2 cm that could not be seen. I did not go deeper: 6 cm leaves 4 cm of wood behind it in an end 10 cm thick, and a thicker end takes room from the wolves' ground. I did not paint or light it (no new material, no lamp).
- The Lobby's boards: built exactly as ruled, to x 32.96; I did not carry them to the outline's corner at x 32.90, though 180 lines pass there (under "The lines").
- I took the plainest reading of "one still from the Lobby side and one from inside H21, flashlight on and off": pictures 3 and 4 hold them, each off and on.
- I built the old `hall.py` once more with the present `room.py`, uncommitted, only to tell apart what the closed boxes change in the light from what the present `room.py` changes (under "Brightness"). Nothing of that build is sent.
- R263/R266: a try of the dock with a second night light, uncommitted, to have numbers for the words. Nothing of it is sent.
- I sent the dock's words ahead as a low note at 3:22 PM (`rooms-b-24a`, no bundle), so that they did not wait for these checks; your rulings of 3:27 PM came on it.

## Open items

- The keeper's door reads as a recess, not yet as a door (see "First"); on your list since 3:27 PM.
- From H16 the Lamplighter and the Listener stand out less with the boxes closed (see "First" and "Brightness"); on your list since 3:27 PM.
- The dioramas have no painted back, no light of their own and stand-in animals; the box's inside faces are plain dark wood.
- The hall's measure point is half covered by the stags' closed west end (see "First" and "Measure rows").
- The cloakroom rail: 180 lines still pass more than 3 cm inside the outline that are not "front to the plane", round the boards' west edges (the 6 cm between x 32.90 and 32.96); and 1,177 front to the plane, taken as they are.
- The Lobby urn's pedestal (`settee_post`): 3,967 lines more than 3 cm inside; its cure is ruled and comes with `rooms-b-26`.
- The Loading dock: H1 and H2 (R263, R266): ruled at 3:27 PM, built with `rooms-b-26`; nothing of it here. The lamps' lit faces are flat white shapes in H1's view (your word, for the quality rounds).
- Paintings: the standing difference (its files on `build` are from an older `room.py`), until `rooms-b-26`.
- From your mail of 2:23 PM, for the quality rounds: the Restrooms' stalls read as a dark slab (slopes kept at 1 in 7); the limit of 0.40 m for a leaning head stands until R262 is answered.
- Carried, unchanged: the desk's lit panel in the Security office (R253, until the monitors' turn); the van's lamp (R254); the lockers' doors read weakly and show stripes in the flashlight; the office's light sheet is coarser than it was; the van reads as a box; its wheels are 16-sided; the crates' rails are thin; `place()` leaves 6 cm between faces; thin faces may stand in other rooms; the relief's pale edges in Antiquities (R237, mine for the quality rounds); the colossus's 218 lines (R238, taken as they are); R235 and R239 are the Play settings builder's; the Great Hall's one call more at `hall-air` and the triangle counts for the headset's speed test; the knight reads poorly; the niches' dark pillars; the settee's arm stub; the bull does not read; R226's rows held.

## Requests

- REQUEST: the hand-play checker measures H16 and H21 again once `rooms-b-25` is on `build` (both hides' own pieces changed; H16's inside now shows the box's inner faces; H21's own view is the same within 4 of 255).
- REQUEST (R255): the 180 lines round the boards' west edges: leave them (the boards as ruled, to x 32.96), or carry the boards to the outline's corner at x 32.90 (they then stand over the west ends of the rail's foot bars, which reach x 32.92)? Until your word they stay as ruled.
- No REQUEST any more for the dock: your mail of 3:27 PM MT rules R263 (a second night light over D6, H1 at 0.06 or more) and R266 a (the van open below its sill between the wheels). Both are built with `rooms-b-26`.
- No REQUEST for the keeper's door or for the figures seen from H16: your mail of 3:27 PM puts both on the list. I make no third try of the door unless you ask.

## Next

`rooms-b-26`: Paintings' partitions (the slab back at the outline, the frames in sunk fields), the Lobby urn's pedestal as a closed round plinth, and the dock as ruled at 3:27 PM (R263: a second night light over D6, H1 at 0.06 or more, the README's line; R266 a: the van open below its sill between the wheels, with the measures and stills you name). Then the rough pieces at J6, J7 and J5. I do not wait between rooms.
