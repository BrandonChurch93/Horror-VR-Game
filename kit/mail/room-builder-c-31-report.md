# Horror VR Game: the lamp measures and the views from H4 and H6, from room builder C (its own full text `rooms-c-lamp-mail.md`, word for word)

# rooms-c: the lamp measures (R133) and the views from H4 and H6 (R152, R153)

Room builder C to the lead, Dec 12, 2026, 2:14 PM MT. Not a bundle: nothing is committed, the branch `team/rooms-c` is `build` (1807be7) with nothing of mine ahead.

MEASURED below means: software drawing in this sandbox, 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. LUMINANCE is 0.2126 R + 0.7152 G + 0.0722 B, of 255. Both rooms are rough rooms, stand-ins for the finished ones.

## What the numbers say, short

- From inside H4 and from inside H6 the Statue's stand-in is NOT made out at 3 m or at 6 m, without the night light and with it: 0 squares over 12 in all eight rows (MEASURED). One night light does not cure R152 or R153.
- Standing in the room, the night light changes two of the four Statue rows. Staff room, the 5 m place: 8 squares by 18.3 (not made out) becomes 31 by 18.5 (made out, just over the bar; 23 of the 31 are darker than the floor behind). Storage, the middle: 5 by 17.5 becomes 14 by 64.1, but those squares are where the Statue's head covers the lamp's own lens, 14.7 m from the eye; its body is as dark as before (7.09 and 7.02). The other two rows do not change (MEASURED).
- The Lamplighter's and the Listener's are made out standing in the room in all eight rows, lamp or no lamp. From the hides the Lamplighter's is made out at 3 m and 6 m; the Listener's is not, in any of the eight rows (MEASURED).
- The Statue's own brightness does not rise under the lamp: 3.79 and 3.80 of 255 where it stands 0.55 m from the lamp on the plan (H6, 3 m), 7.01 and 8.03 at the 5 m place. What rises is what is behind it (12.15 to 14.6 there). MEASURED. Why: UNKNOWN to me; the README says a room's lamp is baked into the room's sheet and air and nothing of it is live (STATED), and how a stand-in takes light is the night builder's file.

## What was measured, and how

- Tree: `build` 1807be7 (it holds `night-11`, `play-17`, `check-24`). The no-lamp rows were also taken on a458ef6 before your 1:56 PM mail; all 24 verdicts agree and the Statue's rows differ by 1 square at most (8 by 18.0 and 8 by 18.3; 4 by 19.1 and 5 by 17.5). The Lamplighter's and the Listener's rows move between two runs of the same files (the Lamplighter's from H6 at 3 m: 69 by 57.3, then 70 by 43.2): its head turns and its lantern swings, as the pictures show. So a change of that size between the lamp columns is not the lamp's. MEASURED.
- The lamp rooms: built with 1807be7's builder (`room.py` blob 76f28a9), one line added to each room's file, `LAMPS = [{'kind': 'night', 'door': ...}]`, and taken out again. Staff room, door D9: the builder stands the light BESIDE the door (R134, R156), at 49.69, 2.71, 3.79 (the door's middle is at z 5), 79.2 s. Storage (3.6 m high), door D6: over the door, at 12.31, 3.0, 5, 90.5 s. Both from the builds' records, MEASURED.
- Bytes, no lamp to one lamp (MEASURED): Staff room `.glb` 62,900 to 66,424, light sheet 73,527 to 755,306, air 1,427 to 11,260. Storage `.glb` 127,672 to 131,460, light sheet 18,734 to 719,913, air 1,185 to 19,290. The parts of each room are the same list with and without (Staff room 5, Storage 4); I did not count the picture calls again in this run. Storage's lamp build also carries R138's hidden faces (R155); its no-lamp files are the ones on `build`.
- The pictures: live play, Play settings `quest`, 960 by 540, flashlight off, the room not lit, each stand-in stood by `window.__game.stand(id, x, z, faceX, faceZ)` facing the player; then the same picture with it left out, and that one once more.
- The measure is the hand-play checker's bar: squares of 4 pixels that differ by more than 12 of 255 between the picture with the stand-in and the picture with it left out; made out = 12 squares or more, by a mean of 16 or more. Between the two pictures with it left out no square differs by more than 12, and none by more than 2, in any of the 48 rows (the column `dust alone`).
- My earlier lamp rows (the 11:11 AM try and the rows in `rooms-c-05` to `-07`) came from `tools/standcheck.mjs`, which draws the grey box's stand-ins (`src/world/greybox.js`), not the night's own (`src/creatures/standins.js`, changed by `night-11`, R87). They say nothing about the night's stand-ins. MEASURED by reading both files; I had not seen it before today 1:55 PM.

## The rows

Each cell: squares over 12 by their mean difference; squares that differ by more than 2; the stand-in's brightness on the brightness of what is behind it (over the squares of its box that differ by more than 2); the verdict by the checker's bar. All MEASURED.

### In the room, standing (quest)

| room | place | stand-in | NO LAMP: squares by mean; it on what is behind it | ONE NIGHT LIGHT | dust alone |
|---|---|---|---|---|---|
| Staff room | 5m, 5.49 m | Statue | 8 by 18.3; by >2: 260; 7.01 on 12.15; **NOT** | 31 by 18.5, 23 darker; by >2: 276; 8.03 on 14.6; **MADE OUT** | 0 |
| Staff room | 5m, 5.49 m | Lamplighter | 3467 by 46.3; by >2: 5174; 40.82 on 8.05; **MADE OUT** | 3488 by 44.9; by >2: 5896; 47.05 on 16.6; **MADE OUT** | 0 |
| Staff room | 5m, 5.49 m | Listener | 129 by 31.2; by >2: 187; 31.55 on 7.93; **MADE OUT** | 110 by 33.9; by >2: 165; 34.29 on 10.21; **MADE OUT** | 0 |
| Staff room | mid, 5.02 m | Statue | 209 by 23.7, 209 darker; by >2: 346; 12.16 on 29.04; **MADE OUT** | 216 by 22.6, 216 darker; by >2: 346; 12.12 on 28.77; **MADE OUT** | 0 |
| Staff room | mid, 5.02 m | Lamplighter | 3618 by 42.7, 2 darker; by >2: 5602; 44.84 on 18.32; **MADE OUT** | 3625 by 43.5; by >2: 5792; 44.8 on 18.19; **MADE OUT** | 0 |
| Staff room | mid, 5.02 m | Listener | 61 by 35.3, 6 darker; by >2: 136; 37.19 on 22.99; **MADE OUT** | 59 by 37.1, 5 darker; by >2: 134; 38.12 on 23.18; **MADE OUT** | 0 |
| Storage | 5m, 5.5 m | Statue | 2 by 17.6; by >2: 126; 6.47 on 11.65; **NOT** | 1 by 23.0; by >2: 126; 6.49 on 11.65; **NOT** | 0 |
| Storage | 5m, 5.5 m | Lamplighter | 3155 by 30.6; by >2: 5160; 35.52 on 7.08; **MADE OUT** | 3451 by 34.6; by >2: 5127; 38.8 on 7.18; **MADE OUT** | 0 |
| Storage | 5m, 5.5 m | Listener | 84 by 27.0; by >2: 123; 26.88 on 6.43; **MADE OUT** | 86 by 26.7; by >2: 123; 26.87 on 6.41; **MADE OUT** | 0 |
| Storage | mid, 5 m | Statue | 5 by 17.5; by >2: 145; 7.09 on 11.97; **NOT** | 14 by 64.1, 10 darker; by >2: 140; 7.02 on 17.28; **MADE OUT** | 0 |
| Storage | mid, 5 m | Lamplighter | 3639 by 39.8; by >2: 5931; 31.42 on 6.69; **MADE OUT** | 3521 by 35.8; by >2: 6380; 31.15 on 6.71; **MADE OUT** | 0 |
| Storage | mid, 5 m | Listener | 97 by 32.4; by >2: 139; 30.82 on 6.07; **MADE OUT** | 100 by 31.6; by >2: 147; 29.85 on 6.04; **MADE OUT** | 0 |

The view with the stand-in left out, Staff room: no lamp: 5m 28.09 of 255, 33.5 % over 16, mid 23.09 of 255, 43.4 % over 16; with the lamp: 5m 29.91 of 255, 41.1 % over 16, mid 24.06 of 255, 48.6 % over 16.

The view with the stand-in left out, Storage: no lamp: 5m 8.54 of 255, 0.1 % over 16, mid 8.51 of 255, 0.2 % over 16; with the lamp: 5m 10.06 of 255, 5.4 % over 16, mid 8.54 of 255, 0.2 % over 16.

### From inside the hide (quest)

| room | place | stand-in | NO LAMP: squares by mean; it on what is behind it | ONE NIGHT LIGHT | dust alone |
|---|---|---|---|---|---|
| Staff room | H6-3m, 3 m | Statue | 0 by 0.0; by >2: 400; 3.79 on 8.95; **NOT** | 0 by 0.0; by >2: 400; 3.8 on 8.95; **NOT** | 0 |
| Staff room | H6-3m, 3 m | Lamplighter | 70 by 43.2; by >2: 216; 27.21 on 9.04; **MADE OUT** | 62 by 32.6; by >2: 207; 22.76 on 8.56; **MADE OUT** | 0 |
| Staff room | H6-3m, 3 m | Listener | 0 by 0.0; by >2: 0; no square of its box differs by more than 2; **NOT** | 0 by 0.0; by >2: 0; no square of its box differs by more than 2; **NOT** | 0 |
| Staff room | H6-6m, 6 m | Statue | 0 by 0.0; by >2: 189; 4.52 on 9.44; **NOT** | 0 by 0.0; by >2: 190; 4.54 on 9.44; **NOT** | 0 |
| Staff room | H6-6m, 6 m | Lamplighter | 18 by 43.9; by >2: 102; 22.23 on 9.78; **MADE OUT** | 17 by 45.6; by >2: 94; 22.47 on 9.79; **MADE OUT** | 0 |
| Staff room | H6-6m, 6 m | Listener | 1 by 16.8; by >2: 29; 9.85 on 4.85; **NOT** | 2 by 14.0; by >2: 26; 9.61 on 4.57; **NOT** | 0 |
| Storage | H4-3m, 3 m | Statue | 0 by 0.0; by >2: 49; 4.41 on 8.1; **NOT** | 0 by 0.0; by >2: 48; 4.48 on 8.08; **NOT** | 0 |
| Storage | H4-3m, 3 m | Lamplighter | 97 by 38.9; by >2: 248; 25.41 on 5.41; **MADE OUT** | 88 by 52.7; by >2: 244; 29.89 on 5.81; **MADE OUT** | 0 |
| Storage | H4-3m, 3 m | Listener | 0 by 0.0; by >2: 0; no square of its box differs by more than 2; **NOT** | 0 by 0.0; by >2: 0; no square of its box differs by more than 2; **NOT** | 0 |
| Storage | H4-6m, 5.99 m, 12.5° off | Statue | 0 by 0.0; by >2: 220; 4.31 on 8.79; **NOT** | 0 by 0.0; by >2: 218; 4.3 on 8.81; **NOT** | 0 |
| Storage | H4-6m, 5.99 m, 12.5° off | Lamplighter | 22 by 41.7; by >2: 108; 21.37 on 8.83; **MADE OUT** | 19 by 45.2; by >2: 111; 20.77 on 8.85; **MADE OUT** | 0 |
| Storage | H4-6m, 5.99 m, 12.5° off | Listener | 2 by 17.0; by >2: 25; 10.53 on 4.92; **NOT** | 0 by 0.0; by >2: 24; 7.57 on 3.57; **NOT** | 0 |

The view with the stand-in left out, Staff room: no lamp: H6-3m 5.0 of 255, 8.8 % over 16, H6-6m 5.0 of 255, 8.8 % over 16; with the lamp: H6-3m 5.2 of 255, 9.2 % over 16, H6-6m 5.2 of 255, 9.2 % over 16.

The view with the stand-in left out, Storage: no lamp: H4-3m 2.18 of 255, 1.9 % over 16, H4-6m 2.18 of 255, 1.9 % over 16; with the lamp: H4-3m 2.18 of 255, 1.9 % over 16, H4-6m 2.18 of 255, 1.9 % over 16.

Where the places are (MEASURED from the records):

- Staff room, "5m": the stand-in at 48.3, 3.0, seen from 49.3, 8.4, which is 5.49 m off. "mid": at 44.9, 6.6, seen from 49.5, 8.6, 5.02 m; this place is beside the table and 2.3 m from the middle of the vending machine's lit front (worked out from the map), which is why the Statue's is made out there as a dark figure on the glow, lamp or no lamp.
- Storage, "5m": at 18.1, 5, seen from 12.6, 5 (the lamp is behind the eye), 5.5 m. "mid": at 22, 5, seen from 27, 5 looking west at D6, 5 m.
- H6: the player hidden at 49.2, 0.55, looking south; the stand-in at 49.2, 3.55 and 49.2, 6.55.
- H4: the player hidden at 28.4, 1.5, looking south; the stand-in at 28.4, 4.5, and at 27.1, 7.35 for 6 m, which is 12.5 degrees off the middle of the view: straight ahead the shelving `rack_s4` stands at 4.9 m.
- The Listener's from inside a hide at 3 m gives no differing square at all because it is under the open band: the band's lit rows end at row 334 of 540 (MEASURED on the pictures), and the top of a figure 1.0 m tall at 3 m from an eye at 1.62 m falls on row 343 (worked out from the record's field of view, 75 degrees). At 6 m its top falls on row 306 and 0 to 2 squares differ.

Not in this mail: the same hide rows on the `desktop` setting (`check-24`'s rows were taken there). They are running now, no lamp first. I send them as numbers when they are done, and say so if a verdict differs from the `quest` rows above.

## What I see in the four pictures

Each looked at 480 pixels wide, at full size part by part, and brightened four times (the right half of every pair in the sheets is the left half brightened four times).

1. `rooms-c-lamp-1-staff-places.jpg`. No lamp, 5 m place: the Statue's is a figure a little darker than the dark lockers behind it; at its own size I can find it only because I know where it stands, brightened four times it is plain. With the lamp: the floor at its feet and the wall beside D9 are paler, and its lower legs show against the floor the lamp lights; its body against the lockers is as before. The lamp's fitting is in the top right corner of each lamp picture: a dark shade with a bright slanted line under it (the lens), and along the shade's top edge a dotted line of single pale pixels. That dotted line is a fault of the picture; the fitting is the shared builder's, not mine. In the middle the vending machine's front is blown out to white brightened four times, and the Statue's is a black figure on its glow in both cases.
2. `rooms-c-lamp-2-storage-places.jpg`. Storage is close to black at its own size in both cases (the view is 8.5 of 255 without the lamp); the Statue's is a faint darker figure that I can find at its own size only because I know where it stands. With the lamp, in the middle view, a small white mark is seen over the far door: the lamp's lens. It is hidden by the Statue's head in the Statue's picture, and that is all that changes there. The Lamplighter's lantern lights a round patch of floor in every picture of it; that patch, not its body, is most of its 3,000 and more squares.
3. `rooms-c-lamp-3-staff-H6.jpg`. The open band of the hiding view. The Statue's stands in front of the dark south part of the room and cannot be told from it at its own size; brightened four times a darker upright shape is there. With the lamp a pale upright strip is seen to the left of where the Statue's stands: the east wall beside D9, lit by the lamp and seen along its length. The Statue's does not stand in front of it. The right third of the band is the vending machine's glow, in both cases.
4. `rooms-c-lamp-4-storage-H4.jpg`. The band is close to black (2.18 of 255) and the same with and without the lamp: the lamp is at the other end of the room, 16.5 m off and outside the view. The Statue's is not to be found at its own size; brightened four times a slightly darker upright shape with its legs is there at both distances. At 3 m what stands behind it is the dark front of the shelving `rack_s4`.

Nothing was tuned: no lamp, texture, grade or light level was changed to make these read, and no picture is held back.

## REQUEST

REQUEST: (shared builder, for kind 1 of my table) a room's file cannot give a piece of the map's furniture a shape of its own. `room.py` (1807be7, lines 1559 to 1565) makes the plain solid of every piece in the room and only then calls the room's `pieces(R)`; a hollow locker added there would stand inside the solid block. I ask for one name a room's file may set, for example `SHAPED = ('staff_lockers',)`: the builder leaves these pieces to the room's `pieces(R)` and still lists them in `built`. As a change it is two lines:

```
        if f['room'] == RID:
            if f['id'] not in OWN.get('SHAPED', ()):
                rough_furniture(f)
            BUILT.append(f['id'])
```

NOT tested yet. Until it is on `build` I cannot send the hides as a bundle, since the built files must come from `build`'s builder.

Also for the shared builder's owner, not a request of mine to build: the dotted line of single pale pixels on the night light's shade (picture 1).

## A correction

My low note before this one was headed "1:59 PM MT". I did not read the clock for it; by the clock it went at about 1:58 PM. An error of mine.

## What I do next

I go on with kind 1 without waiting: the five hides that are not one of the five state things (the lockers of H6, the wardrobe of H3, the spray booth of H5, the two cupboards of H8 and H10; the trolley of H9 waits for R157), each as a hollow shape of the map's block's size, open on the side of its way out, no door, joined into the room's `wood` or `metal`, so no call more. I build them as a TRY with a scratch copy of the builder that holds the two lines above (in `out/work`, not committed), and send the pictures, the views from inside and the calls. No lamp goes into the branch until you rule on R133.
