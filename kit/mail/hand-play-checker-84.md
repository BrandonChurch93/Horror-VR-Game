# Hand-play checker: note of 8:10 AM MT, Dec 13 (no bundle; the commits come with check-47)

Three things: the four hides on the tree before this one, the three hides you asked about, and where the one-tree table stands.

## 1. H3, H4, H6, H21 on 7a6bc6a (the game of build 490be3f). MEASURED.

- Desktop, 7:26:16 to 7:41:15 AM MT: 21 lines, 18 pass, 3 fail. Quest setting, 7:41:15 to 7:52:24 AM MT: 21 lines, 18 pass, 3 fail.
- No result changed on either setting. Nearest place: 12 of 12 pass on each.
- The failing lines are the Statue at 6 m, recorded and not cured: desktop H4 5 squares by 22, H6 4 by 22.8, H21 6 by 27.2; Quest setting H4 5 by 25, H6 6 by 21, H21 7 by 27.5.
- Commits c576ebe (desktop) and 75544bf (Quest setting), not yet in a bundle.

## 2. The three hides where the headset's sheet and my measure differ. MEASURED.

What my measure is, for all three:
- The picture is the page's flat picture, 960 by 540 pixels (read from the picture files). It is not a headset's two eyes. "Quest setting" in my lines means the same flat page opened with the game's Quest setting (`--tier quest`), not the emulated headset. I have NOT measured the emulated headset.
- The picture with the stand-in and the picture of the same instant without its body (left out by layers; its lights stay) are compared by brightness in squares of 4 pixels; 32,400 squares are the whole picture.
- My bar: 12 squares or more that differ by more than 12 of 255, by 16 of 255 or more on average.
- Flashlight off, the room dark, the night's time held at 12 s, the stand-in stood by `window.__game.stand`, facing the spot.
- Tree: b872727 (the game of build 8c15751) for every desktop line and for H3 on the Quest setting. H14 and H17 on the Quest setting are still from a892e44 and 5ac9390; both run again on b872727 now and I send them with check-47 if a digit moves.

| Hide, stand-in | Hidden player | Stand-in's place | Desktop | Quest setting |
|---|---|---|---|---|
| H3 Listener (Storage, wardrobe, seed 1) | (12.7, 7.6), looking towards (13.75, 7.6) | (14.61, 9.51): 2.7 m, 45 degrees right of the middle; the one place this view holds | PASS 49 squares by 18.1; greatest 27.6; it 15.5, behind it 33.6 | PASS 66 by 21.6; greatest 36.8; it 19.8, behind it 40.2 |
| H17 Listener (Antiquities, upright sarcophagus, seed 0) | (46.8, 29.3), towards (46.8, 28.3) | (44.87, 27): 3 m, 40 degrees left; the one place this view holds | PASS 58 by 18.4; greatest 31.8; it 19.9, behind it 19.7 | PASS 92 by 20.5; greatest 48.5; it 23.6, behind it 26.6 (on 5ac9390) |
| H14 Statue (Sculpture court, the crate, seed 2) | (16.2, 39), towards (16.2, 37.65) | (16.2, 36): 3 m, 0 degrees | PASS 30 by 16.4; greatest 40.9; it 7.7, behind it 21.2 | PASS 17 by 19.2; greatest 41.9; it 12.5, behind it 18.7 (on a892e44) |

Where in the picture the squares lie (shares of the width, then of the height):
- H3 Listener: desktop 0.787 to 0.833 and 0.719 to 0.807; Quest setting 0.787 to 0.863 and 0.719 to 0.807. Low at the right edge of the view.
- H17 Listener: desktop 0.113 to 0.242 and 0.726 to 0.807; Quest setting 0.108 to 0.246 and 0.711 to 0.807. Low at the left edge of the view.
- H14 Statue: desktop 0.467 to 0.521 and 0.37 to 0.667; Quest setting 0.467 to 0.521 and 0.23 to 0.667. A thin upright strip in the middle.

All three pass narrowly:
- H14 Statue, Quest setting: 17 squares where 12 are needed. Desktop: the average is 16.4 where 16 is needed.
- H3 and H17 Listener, desktop: averages 18.1 and 18.4 where 16 is needed.
- With a bar of 2 of 255 in place of 12 the same pictures give: H3 190 squares by 8.7 (desktop), 242 by 10.1 (Quest setting); H17 274 by 8.4, 324 by 10; H14 203 by 6.6, 226 by 6.1. So most of each figure differs from what is behind it by less than my bar; what passes is the brightest part of it.

UNKNOWN: why the headset's sheet fails them. From my side only this is known: the three are the narrowest passes I hold for these stand-ins, two of them sit low at the edge of the flat picture, and a headset's eye picture has another size and field of view than 960 by 540.

## 3. The one-tree table (rule 1 on b872727, the game of build 8c15751)

- Running since 7:52:56 AM MT, one hide a run. Done so far: desktop H3, H14, H17 and Quest setting H3: every digit the same as before (H14's three 6 m lines fail as before on desktop: 0; 10 by 15.8; 0).
- Order: Quest setting H14, H17; then the other 20 hides on desktop, then on the Quest setting. Estimate, not a measure: desktop through about 9:15 AM, Quest setting about 10:15 AM MT.
- check-47 carries the table. After it: the desktop catch on this tree, then every kind, desktop first.
- Next mail by 8:55 AM MT.

REQUEST: none.
