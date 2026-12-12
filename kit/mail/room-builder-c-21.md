# Room builder C, Dec 12, 11:47 AM MT by its own line and by the chat's stamp, high priority, no bundle: the try of the night light over one door in the Staff room and in Storage, with four pictures (the text below is the builder's own text copy, word for word)

Room builder C, Dec 12, 11:47 AM MT (high priority: the night-light TRY you ordered at 10:59 AM MT, done). Pictures only, NO bundle, NOTHING COMMITTED: my branch `team/rooms-c` is still a876843 (what is on `build` as fb81f8b), and the tree is clean again (`git status --short` shows only `?? out/standcheck/`).

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255. Both rooms are rough rooms, stand-ins, not finished (4 of 10 or less).

WHAT I DID. In the Staff room and in Storage I added the README's one line to the room's file, `LAMPS = [{'kind': 'night', 'door': '<door>'}]`, built the room with the tip's builder (`pipeline/blender/room.py` blob 6a8cc29, `--bake 512 --bake-samples 64`), folded it locally, measured, and put the tree back. Nothing else was touched: no texture, no grade, no fill light, `look.bake.level` is 3.0 as it was, and the lamp's colour and strength are the README's own from `config/showcase.json` `look.lamps.night` (#a9c0ff, `floor` 0.063, `above` 0.9, `off` 0.16, `clamp` 0.02), not mine. I tried ALL THREE doors of each room, one at a time, so that the choice of door is measured and not guessed. Quest setting, flashlight off, frame 180, the views and stand-in places of `rooms-c-06`. The local fold holds `build`'s rooms, the two rooms and my rough corridor (which is not folded on `build`).

THE ANSWER IN FOUR LINES (all MEASURED)
- Staff room, lamp over D9 (east, to the Plant room): at the 5 m place the Lamplighter's and the Listener's stand-ins go from NOT made out to MADE OUT by the checker's line; the Statue's stays NOT made out, also when it stands in the pool itself.
- Storage, lamp over D6 (west, to the dock): at the 5 m place NO stand-in is made out, before or after, with the lamp over any of the three doors. Standing in the lamp's pool all three are made out, mostly as dark shapes against the lit floor.
- The views from inside the three hides (H6, H3, H4) do not change with any door: the band the hide leaves is too narrow to hold the pool or the lamp.
- Calls a frame do not change. The lamp's shade is white inside (up to 252.5) and, in the Staff room, stands at the ceiling.

WHICH DOOR AND WHY
- Staff room: D9. It is the only door of the three where a stand-in at the 5 m place is made out (two of three). It is on the east wall, away from the vending machine's glow on the west wall, so it lights the half of the room that had nothing. It stands beside the moment T4's place (47.0, 3.0: "From inside the locker you watch the lamp come through the doorway") and on the same wall as H6's locker. D8 is beside the vending machine and changes nothing that is measured; D4 is behind the eye of the room's view and lights the north end.
- Storage: D6. It is the only door whose pool shows at all in the room's view (0.0 % -> 4.9 % over 16). It is the Lamplighter's way in from the dock (ring dock -> storage) and beside the wardrobe H3. D2's pool lies behind the racks and shows as a glimmer beyond the crate pile; D7's lamp is 17.4 m from the eye and shows as a white dot. I say plainly: D6 is the best of three, and it does not meet "a creature in view can always be seen" for this room.

WHERE THE BUILDER PUTS THE LAMP (MEASURED from the records it wrote; heights STATED by `data/map.json`)
- The light stands at the door's head 2.1 m + `above` 0.9 m = 3.0 m, 0.16 m out from the wall: Staff room D9 at (49.69, 3.0, 5), D4 at (46, 3.0, 9.69); Storage D6 at (12.31, 3.0, 5), D2 at (21, 3.0, 9.69).
- THE STAFF ROOM'S CEILING IS 3.0 m. So there the light is at the ceiling's height, and the shade's top, which the builder sets 0.09 m over the light (`SCOOP`, read, not measured on the model), is over the ceiling. In the pictures the shade sits against the ceiling with a white arc on the ceiling round it. Storage's ceiling is 3.6 m and the shade hangs clear. The dock's lamp on `build` is at 3.0 m under 4.5 m; the Armour hall's and Antiquities' at 4.4 m under 6.0 m. The corridor's ceiling is also 3.0 m.
- By my arithmetic, not measured: the shade's rim on the room's side hangs 0.09 m under the light, 0.12 m out, so the pool reaches about 4 m from the wall on the floor. The builder's own note says the shade's wall side hangs low so that the wall close under the lamp is not lit: in both door views the wall and the door's frame under the lamp stay dark.

STAFF ROOM, the room's view (eye 49.3,1.62,8.4 looking to 42.5,1.2,0.5), flashlight off: mean, share over 16, brightest
- Before: 27.60, 32.2 %, 228.7.
- D9: 29.83, 43.6 %, 252.5. D8: 27.81, 32.2 %, 249.2. D4: 28.11, 34.6 %, 228.7.
- With the corridor's two window stand-in lights off on the test page the before view is the same 27.60: they do not reach this room.
- What I see with D9: the floor in the right half of the view is lit pale; the shade is a burnt white shape in the top right corner of the view (the eye is 3.7 m from the light, my arithmetic); a pale streak down the door's reveal and two small white marks on top of the door's foot blocks. The left half of the view is as before.

STAFF ROOM, the three stand-ins at 48.3, 3.0 (5.49 m by the tool), before -> D9: figure, behind it, mean difference; squares over 12 and by how much
- Statue: 5.50, 10.00, 4.50; 0 squares: NOT -> 5.73, 10.04, 4.31; 0 squares: NOT made out.
- Lamplighter: 7.95, 7.81, 0.97; 0 squares: NOT -> 33.78, 7.96, 25.83; 207 squares by 25.4: MADE OUT.
- Listener: 7.77, 7.85, 1.00; 0 squares: NOT -> 39.37, 7.93, 31.45; 185 squares by 30.3: MADE OUT.
- D8: 4.49, 0.95, 0.95, all NOT. D4: 4.48, 1.06, 1.17, all NOT.
- Extra, the stand-ins IN the pool at 48.6, 3.7, seen from 48.0,1.62,8.6 (4.94 m), before -> D9: Statue 4.43 (0 squares) -> 4.30 (0 squares): NOT made out, its figure reads 5.87 against 10.17; Lamplighter 1.21 -> 30.48 (162 squares by 31.4): MADE OUT; Listener 1.56 -> 28.94 (137 squares by 29.9): MADE OUT. That door view: 11.69, 3.7 % over 16, brightest 21.4 -> 13.01, 12.3 %, 251.9.

STORAGE, the room's view (eye 12.6,1.62,5 looking to 30,1.4,5, from door D6 down the room), flashlight off: mean, share over 16, share over 8, brightest
- Before: 8.42, 0.0 %, 40.3 %, 16.6.
- D6: 9.95, 4.9 %, 65.5 %, 33.9 (the lamp is over the eye here; a pale pool on the floor in front and on the ends of the first racks). D2: 8.45, 0.1 %, 40.7 %, 25.8. D7: 8.44, 0.0 %, 40.3 %, 231.0 (the far shade's inside, a white dot).

STORAGE, the three stand-ins at 18.1, 5.0 (5.5 m by the tool), before -> D6
- Statue: figure 5.37, behind it 8.31, mean difference 2.94 -> 5.41, 8.31, 2.90; 0 squares: NOT made out.
- Lamplighter: 5.96, 6.26, 0.87 -> 8.02, 6.24, 1.80; 0 squares: NOT. Listener: 6.02, 6.29, 0.86 -> 8.67, 6.28, 2.47; 0 squares: NOT.
- D2: 2.93, 0.96, 1.03, all NOT. D7: Statue 4.76 with 6 squares by 102 (its head hides the far lamp's white dot; under twelve squares: NOT), 0.87, 0.86, all NOT.
- Why: the place is 5.8 m from the lamp over D6 (my arithmetic from the two positions), beyond the pool. The room is 18 m long with nine racks.
- Extra, the stand-ins IN the pool at 14.3, 5.0, seen from 19.3,1.62,5.0 looking at D6 (5 m), before -> D6: Statue 4.98 (10 squares by 14.0: NOT) -> 15.98 (73 squares by 62.1): MADE OUT; Lamplighter 2.68 (0) -> 12.02 (70 squares by 23.4): MADE OUT; Listener 2.82 (0) -> 18.03 (79 squares by 27.0): MADE OUT. Read this with care: here the lamp is BEHIND the figures. All 73 of the Statue's squares are darker than what is behind it and 20 of them are where its head hides the white shade (without those: 53 squares by 24.5); its own surface reads 6.08. The Lamplighter is darker in 64 of 70 squares, the Listener in 54 of 79. They are made out as dark shapes on the lit floor, not as lit figures. That door view: 8.73, 0.3 % over 16, brightest 27.5 -> 9.43, 3.2 %, 250.1.

THE VIEWS FROM INSIDE THE HIDES, flashlight off, before -> after: whole frame mean / the clear part of the band
- H6 staff locker: 4.96 / 27.63 -> D9 4.96 / 27.65 (D8 4.96, D4 4.99). Turned half round 1.80 -> 1.80. Seen: one pale streak on the door's reveal near the middle of the band is new; nothing else.
- H3 wardrobe: 2.28 / 12.28 -> D6 2.30 / 12.41 (D2 2.28, D7 2.28). Turned 1.81 -> 1.81.
- H4 among the sheeted figures: 2.14 / 11.44 -> D6 2.14 / 11.44 (D2 2.15, D7 2.21 / 11.86). Turned 1.91 -> 1.91.
- Why they do not move, my arithmetic and not measured: the hide leaves rows 36 to 64 of 100 clear, about 8 degrees up and down from the horizon, so a pool on the floor nearer than about 11 m lies under the band and a lamp at 3.0 m lies over it.

CALLS A FRAME, at each room's measure point, the game's own count, before -> after (the same with every door)
- Staff room: 36 calls, 8 of them in the shadow map -> 36, 8. Triangles 23,098 -> 23,174 (+76: the shade).
- Storage: 49 calls, 11 in the shadow map -> 49, 11. Triangles 25,476 -> 25,552 (+76).
- No new part and no new draw call: the shade joins the metal part. The flashlight-on stills count 77 and 95 calls before and after; the two door views 50 and 55 before and after.

BYTES AND TIMES, before -> after
- Staff room (D9): `staff.glb` 62,900 -> 66,424; `staff_light.exr` 73,527 -> 746,230; `staff_air.exr` 1,427 -> 11,260. The three files together 137,854 -> 823,914.
- Storage (D6): `storage.glb` 127,672 -> 130,944; `storage_light.exr` 18,734 -> 719,913; `storage_air.exr` 1,185 -> 19,290. Together 147,591 -> 870,147.
- The light sheets grow about ten times and thirty-eight times (my arithmetic). UNKNOWN whether a bytes budget stands against that; I know of none in my brief.
- Build: the Staff room 42 s (22 s without a lamp), Storage 49 s (28 to 30 s); the lamp's pass 18.5 s and 18.7 s by the builder's own line. The sheet's largest value is 15.5 (Staff room) and 22.6 (Storage): the shade's inside.
- UNKNOWN: whether a room with a lamp builds to the same bytes twice. I built each door once.

WHAT IS WRONG OR OPEN, plainly
1. Storage with one lamp does not meet "a creature in view can always be seen": at the 5 m place nothing is made out with any door. It is seen only within the pool, about 4 m of an 18 m room.
2. The Statue's stand-in is not made out in the Staff room even in the pool (its surface reads 5.7 to 6.1 with or without the lamp); in Storage it is made out only as a shape against the lit floor and the lamp.
3. In the Staff room the lamp stands at the ceiling, the shade over it.
4. The shade's inside is burnt white (231 to 252.5) wherever it is in view, and is the brightest thing in every view that holds it.
5. The hides gain nothing.
6. Dark first holds: Storage's view stays at a mean of 9.95 with 4.9 % over 16; the darkest pixel is 5.0 in every still, none is fully black.

REQUEST: the rule for the lamp in Storage. One lamp over one door is not enough there by the numbers above. I have tried nothing beyond the order (no second lamp, no other place, no other strength).
REQUEST: for the builder's owner (`pipeline/blender/room.py`, not mine): in a room with a 3.0 m ceiling (the Staff room, and the corridor) the night light's place, door head + `above` 0.9, is the ceiling's height. A place under the ceiling is needed before such a room carries one.
REQUEST: for whoever owns the Statue's stand-in: it reads 5.7 to 6.1 under the lamp, so a local lamp alone does not make it seen.

PICTURES. With this message (4): `rooms-c-try 1 staff off.jpg` and `rooms-c-try 2 storage off.jpg` (the flashlight-off view, before above the three doors, as drawn left and brightened four times right); `rooms-c-try 3 staff stand-ins.jpg` and `rooms-c-try 4 storage stand-ins.jpg` (the three stand-ins at the 5 m place, before above after, with the checker's line). In two low messages after this one (6): 5 the Staff room's hide H6, 6 Storage's hides H3 and H4, 9 and 10 the stand-ins in the pool, 7 and 8 the view at the lamp's door. Each was looked at 480 wide, at full size part by part, and brightened four times. None is held back.

I am now WAITING for two words from you: that `play-16` is on `build` (then the corridor once more, checks, `rooms-c-07`), and the ruling on the lamp (then the Workshop and the Plant room once more, and the Staff room and Storage as ruled).


## What the lead did with it

- Reached the lead at 11:47 AM MT by the chat's stamp, about a minute before the lead's question by the 45-minute rule was delivered (about 11:48 AM MT): the two crossed, and this mail answers the question. All of it is STATED by room builder C as MEASURED on its machine in software drawing; none is run by the lead.
- Its text copy and its ten pictures (four with this mail, six with the two low mails of the same minute, `room-builder-c-22.md` and `room-builder-c-23.md`) are kept in `out/work/bundles/rooms-c-try/`.
- Its three `REQUEST:` lines are R133 (the rule for the lamp in Storage: the lead's to rule), R134 (the night light's place in a room with a 3.0 m ceiling: the Play settings builder's, `pipeline/blender/room.py`) and R135 (the Statue's stand-in reads 5.7 to 6.1 of 255 under the lamp: the night builder's) in `kit/REQUESTS.md`. R134 and R135 were passed on at about 11:51 AM MT, each low priority and for after the bundle its owner has in work.
- No ruling on the lamp yet: the lead rules once it has looked at the pictures three ways. Told at about 11:51 AM MT (high priority): that, the three R numbers, that a line follows when `play-16` is on `build`, and two small things to do meanwhile, numbers and pictures only and nothing committed: the Staff room with the lamp over D9 built twice (the same bytes or not, its own UNKNOWN), and Storage with night lights over two doors (D6 and D7) and over all three, measured as before at the 5 m place and with the stand-ins at the middle of the room.
