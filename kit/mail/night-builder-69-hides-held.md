# Made out from inside the 23 hiding spots, the night held

Made by the night builder, Dec 13. All MEASURED. Nothing is tuned and no line is softened. The numbers are in `out/hides-held.json`, one row a cell.

## How

- The tool: `tools/madeout.mjs` with `--hides` and `--hold`. The player is put into a spot with the flashlight off, the night is held at one rules step, and each stand-in (Statue, Lamplighter, Listener) is stood 3 m and 6 m off along the view the game leaves the player with. The picture with the stand-in is laid on the picture without it, in the band 14, 20, 82, 88 of the picture.
- A cell reads: squares that count (squares that differ at all) by their mean difference, then the answer. A square counts when it differs by more than 12 of 255. It differs at all when it differs by more than 2.
- The line: 12 squares or more that count, and by 16 or more. "yes": made out. "NO": something of it is in the picture, under the line. "not in the picture": no square differs at all, so the stand-in is not in view from the spot at that place.
- The tool's own places: on the middle of the view, or the nearest place to it within 40 degrees that is free floor with a clear line over free floor from the way in. Where it finds none, or where its place is off the view, the place is given by hand and the cell is marked.
- The builds: the twenty spots other than H15, H16 and H21 on `build` c1d46ec. H15, H16 and H21 on b094f0d, the build that has rooms-b-25 (run on team/night 227789e, its merge of b094f0d: the tree of b094f0d and the two files of this record).

The commands:

- on c1d46ec: `node tools/madeout.mjs --hides all --hold --tag all-held`
- on c1d46ec: `node tools/madeout.mjs --hides all --hold --tag all-held --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand-H2-3 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand-H2-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 15.0,5.67 --hold --tag hand-H3-3 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand-H3-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H17 --at 3 --place 44.75,23.66 --hold --tag hand-H17-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand-H20-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H23 --at 3 --place 36.5,33.1 --hold --tag hand-H23-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand-H2-3 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand-H2-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 15.0,5.67 --hold --tag hand-H3-3 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand-H3-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H17 --at 3 --place 44.75,23.66 --hold --tag hand-H17-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand-H20-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H23 --at 3 --place 36.5,33.1 --hold --tag hand-H23-6 --tier quest`
- on b094f0d: `node tools/madeout.mjs --hides H15,H16,H21 --hold --tag three-held --tier desktop`
- on b094f0d: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag hand2-H16-3 --tier desktop`
- on b094f0d: `node tools/madeout.mjs --hides H15,H16,H21 --hold --tag three-held --tier quest`
- on b094f0d: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag hand2-H16-3 --tier quest`
- on b094f0d with the four files of the Great Hall as they are in c1d46ec (data/rooms/hall.json, public/rooms/hall.glb, hall_air.exr, hall_light.exr): `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag before-H16-3 --tier desktop`
- on b094f0d with the four files of the Great Hall as they are in c1d46ec (data/rooms/hall.json, public/rooms/hall.glb, hall_air.exr, hall_light.exr): `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag before-H16-3 --tier quest`

## Desktop

| spot | made on | held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | c1d46ec | 40 | 28 (757) by 34.7, yes | 758 (1958) by 31.8, yes | 132 (402) by 35.8, yes | 4 (206) by 19, NO | 1330 (2470) by 31.9, yes | 24 (95) by 34, yes |
| H2 Under the delivery van | c1d46ec | 40 | 6 (18) by 13.3, NO (by hand) | 7827 (15806) by 28.5, yes (by hand) | 133 (207) by 15.6, NO (by hand) | 2 (6) by 13.2, NO (by hand) | 515 (2355) by 27.4, yes (by hand) | 33 (75) by 16.3, yes (by hand) |
| H3 Wardrobe | c1d46ec | 40 | 0 (671) by 0, NO (by hand) | 706 (2865) by 33, yes (by hand) | 191 (599) by 34, yes (by hand) | 0 (0) by 0, not in the picture (by hand) | 224 (1373) by 20.1, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H4 Among the sheeted figures | c1d46ec | 80 | 12 (384) by 25.4, yes | 187 (866) by 32.9, yes | 167 (379) by 32.9, yes | 4 (225) by 22.2, NO | 1022 (2473) by 29.4, yes | 14 (91) by 39.1, yes |
| H5 Spray booth | c1d46ec | 120 | 151 (986) by 21.4, yes | 461 (1855) by 25.4, yes | 119 (369) by 31.2, yes | 7 (200) by 23.4, NO | 1199 (2830) by 27.5, yes | 23 (92) by 32.8, yes |
| H6 Staff locker | c1d46ec | 160 | 111 (943) by 22, yes | 473 (1079) by 39.7, yes | 184 (394) by 25.4, yes | 6 (219) by 18.5, NO | 982 (2121) by 36, yes | 15 (93) by 34.7, yes |
| H7 Gap between the boilers | c1d46ec | 200 | 32 (845) by 19.6, yes | 474 (1739) by 26.1, yes | 120 (372) by 36.2, yes | 12 (229) by 16.6, yes | 949 (1464) by 30.6, yes | 16 (77) by 33.4, yes |
| H8 Cleaner's cupboard | c1d46ec | 240 | 184 (825) by 62.1, yes | 711 (1863) by 52.3, yes | 157 (395) by 40.1, yes | 100 (211) by 62.6, yes | 1594 (2938) by 30.4, yes | 24 (97) by 37.1, yes |
| H9 Trolley under a dust sheet | c1d46ec | 280 | 15 (745) by 19, yes | 4330 (11156) by 36.2, yes | 106 (409) by 34, yes | 24 (149) by 21, yes | 1775 (4121) by 32, yes | 21 (88) by 27.6, yes |
| H10 Riser cupboard | c1d46ec | 320 | 149 (716) by 64.5, yes | 461 (1270) by 37, yes | 130 (399) by 36.5, yes | 96 (207) by 61, yes | 1377 (2845) by 37.7, yes | 22 (89) by 32.8, yes |
| H11 Sentry box | c1d46ec | 360 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 23 (237) by 16, yes | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| H12 Campaign tent | c1d46ec | 120 | 141 (936) by 18.6, yes | 197 (1005) by 35.7, yes | 75 (323) by 42.9, yes | 18 (163) by 19.8, yes | 1379 (3182) by 24.5, yes | 17 (82) by 42, yes |
| H13 Sheeted scaffold | c1d46ec | 400 | 60 (243) by 21.2, yes | 1374 (2398) by 32.7, yes | 43 (90) by 28, yes | 0 (1) by 0, NO | 128 (201) by 39.7, yes | 5 (22) by 19.4, NO |
| H14 The crate the bronze came in | c1d46ec | 160 | 40 (277) by 20.8, yes | 97 (436) by 48, yes | 66 (172) by 35.4, yes | 0 (69) by 0, NO | 204 (533) by 36, yes | 18 (98) by 38.6, yes |
| H15 Hollow tree trunk | b094f0d | 40 | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| H16 Inside the wolf diorama | b094f0d | 40, 80 | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| H17 Upright sarcophagus | c1d46ec | 40, 520 | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (611) by 25, yes | 39 (306) by 21.7, yes (by hand) | 1148 (2282) by 32.6, yes (by hand) | 24 (85) by 27.4, yes (by hand) |
| H18 Gilded shrine in the tomb | c1d46ec | 200 | 199 (1003) by 20.2, yes | 917 (2537) by 23.5, yes | 223 (405) by 31, yes | 7 (249) by 23.2, NO | 890 (2241) by 28.8, yes | 57 (132) by 24.1, yes |
| H19 Curtained drawings alcove | c1d46ec | 40 | 24 (749) by 25.3, yes | 233 (1102) by 37.5, yes | 132 (410) by 40.6, yes | 7 (197) by 23.5, NO | 1411 (2882) by 34.5, yes | 14 (94) by 45.8, yes |
| H20 Confessional | c1d46ec | 40, 560 | 23 (1150) by 14.6, NO | 719 (2668) by 27.1, yes | 167 (453) by 42.1, yes | 0 (0) by 0, not in the picture (by hand) | 459 (1763) by 16.6, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H21 Cloakroom rail | b094f0d | 120 | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2711) by 30.5, yes | 16 (98) by 40.3, yes |
| H22 Office locker | c1d46ec | 600 | 457 (1062) by 31.7, yes | 610 (2234) by 31.5, yes | 254 (427) by 50.7, yes | 0 (50) by 0, NO | 473 (837) by 36.3, yes | 2 (37) by 13.7, NO |
| H23 Middle stall | c1d46ec | 40, 640 | 24 (1054) by 18.2, yes | 137 (679) by 53.2, yes | 158 (481) by 37.1, yes | 0 (0) by 0, not in the picture (by hand) | 288 (1559) by 26.1, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |

Of 138 cells: 138 taken, 0 not taken. Of the 138 taken: 112 made out, 19 in the picture and under the line, 7 not in the picture.

| | 3 m | 6 m |
| --- | --- | --- |
| Statue made out | 19 of 23 in the picture | 8 of 19 in the picture |
| Lamplighter made out | 23 of 23 in the picture | 23 of 23 in the picture |
| Listener made out | 22 of 23 in the picture | 17 of 20 in the picture |

In the picture and under the line:

- H1 Crate with a loose side, Statue at 6 m, at (10.9, 7.1): 4 squares count, of 12; squares that differ at all: 206
- H2 Under the delivery van, Statue at 3 m, at (6.8, 4.95), by hand: 6 squares count, of 12; by 13.3, of 16; squares that differ at all: 18
- H2 Under the delivery van, Listener at 3 m, at (6.8, 4.95), by hand: by 15.6, of 16; squares that differ at all: 207
- H2 Under the delivery van, Statue at 6 m, at (9.8, 4.95), by hand: 2 squares count, of 12; by 13.2, of 16; squares that differ at all: 6
- H3 Wardrobe, Statue at 3 m, at (15, 5.67), -40 degrees off, by hand: 0 squares count, of 12; by 0, of 16; squares that differ at all: 671
- H4 Among the sheeted figures, Statue at 6 m, at (27.36, 7.41), 10 degrees off: 4 squares count, of 12; squares that differ at all: 225
- H5 Spray booth, Statue at 6 m, at (31.3, 2.9): 7 squares count, of 12; squares that differ at all: 200
- H6 Staff locker, Statue at 6 m, at (49.2, 6.55): 6 squares count, of 12; squares that differ at all: 219
- H13 Sheeted scaffold, Statue at 6 m, at (6.66, 34.56), 5 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 1
- H13 Sheeted scaffold, Listener at 6 m, at (6.66, 34.56), 5 degrees off: 5 squares count, of 12; squares that differ at all: 22
- H14 The crate the bronze came in, Statue at 6 m, at (17.24, 33.09), 10 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 69
- H16 Inside the wolf diorama, Listener at 6 m, at (39.67, 19.9), -25 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 12
- H17 Upright sarcophagus, Statue at 3 m, at (48.73, 27), 40 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 1318
- H18 Gilded shrine in the tomb, Statue at 6 m, at (55.06, 22.44), 25 degrees off: 7 squares count, of 12; squares that differ at all: 249
- H19 Curtained drawings alcove, Statue at 6 m, at (47.6, 33.3): 7 squares count, of 12; squares that differ at all: 197
- H20 Confessional, Statue at 3 m, at (56.6, 30.7), 30 degrees off: by 14.6, of 16; squares that differ at all: 1150
- H21 Cloakroom rail, Statue at 6 m, at (27.4, 35.85): 8 squares count, of 12; squares that differ at all: 214
- H22 Office locker, Statue at 6 m, at (17.34, 34.9), -40 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 50
- H22 Office locker, Listener at 6 m, at (17.34, 34.9), -40 degrees off: 2 squares count, of 12; by 13.7, of 16; squares that differ at all: 37

Not in the picture:

- H3 Wardrobe, Statue at 6 m, at (18.8, 7.6), by hand
- H3 Wardrobe, Listener at 6 m, at (18.8, 7.6), by hand
- H16 Inside the wolf diorama, Statue at 6 m, at (39.67, 19.9), -25 degrees off
- H20 Confessional, Statue at 6 m, at (53.2, 32.2), by hand
- H20 Confessional, Listener at 6 m, at (53.2, 32.2), by hand
- H23 Middle stall, Statue at 6 m, at (36.5, 33.1), by hand
- H23 Middle stall, Listener at 6 m, at (36.5, 33.1), by hand

## Quest setting

| spot | made on | held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | c1d46ec | 40 | 31 (873) by 36.7, yes | 816 (2005) by 34.3, yes | 213 (411) by 29.4, yes | 5 (220) by 19.9, NO | 1446 (2810) by 34, yes | 33 (97) by 30.6, yes |
| H2 Under the delivery van | c1d46ec | 40 | 6 (38) by 16, NO (by hand) | 11433 (15911) by 27.2, yes (by hand) | 142 (210) by 17, yes (by hand) | 2 (6) by 15.9, NO (by hand) | 567 (3406) by 28, yes (by hand) | 41 (77) by 18.1, yes (by hand) |
| H3 Wardrobe | c1d46ec | 40 | 0 (1167) by 0, NO (by hand) | 1457 (3705) by 25.5, yes (by hand) | 329 (620) by 32, yes (by hand) | 0 (0) by 0, not in the picture (by hand) | 336 (1951) by 20.4, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H4 Among the sheeted figures | c1d46ec | 80 | 15 (436) by 26, yes | 263 (846) by 27.7, yes | 234 (392) by 30, yes | 5 (262) by 22.8, NO | 1203 (2847) by 30.3, yes | 25 (94) by 29.4, yes |
| H5 Spray booth | c1d46ec | 120 | 163 (1025) by 24.4, yes | 595 (1946) by 25.1, yes | 148 (380) by 29.9, yes | 7 (221) by 26.4, NO | 1306 (3065) by 28.5, yes | 40 (94) by 26, yes |
| H6 Staff locker | c1d46ec | 160 | 120 (971) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1034 (2208) by 37.3, yes | 23 (96) by 28.7, yes |
| H7 Gap between the boilers | c1d46ec | 200 | 47 (914) by 19.8, yes | 545 (1932) by 26.3, yes | 178 (388) by 30.9, yes | 18 (242) by 17.3, yes | 1006 (1467) by 32.9, yes | 17 (79) by 34.6, yes |
| H8 Cleaner's cupboard | c1d46ec | 240 | 184 (903) by 62.3, yes | 749 (1824) by 52.9, yes | 211 (408) by 35.9, yes | 100 (225) by 63.2, yes | 1791 (3074) by 31.7, yes | 35 (98) by 31.7, yes |
| H9 Trolley under a dust sheet | c1d46ec | 280 | 23 (841) by 16.1, yes | 5475 (12221) by 34.5, yes | 211 (424) by 24.5, yes | 30 (176) by 22.5, yes | 1908 (5511) by 33.5, yes | 30 (91) by 24.9, yes |
| H10 Riser cupboard | c1d46ec | 320 | 148 (780) by 61.9, yes | 503 (1312) by 36, yes | 189 (413) by 31.6, yes | 96 (224) by 58.6, yes | 1547 (3431) by 38.5, yes | 34 (96) by 27.6, yes |
| H11 Sentry box | c1d46ec | 360 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |
| H12 Campaign tent | c1d46ec | 120 | 164 (960) by 20.8, yes | 218 (976) by 34.1, yes | 84 (351) by 42.4, yes | 23 (177) by 20.7, yes | 1558 (3554) by 25.2, yes | 25 (85) by 35.4, yes |
| H13 Sheeted scaffold | c1d46ec | 400 | 33 (214) by 28.6, yes | 1681 (2909) by 34.5, yes | 44 (95) by 31.1, yes | 0 (4) by 0, NO | 125 (226) by 44, yes | 5 (24) by 20.3, NO |
| H14 The crate the bronze came in | c1d46ec | 160 | 30 (298) by 23.2, yes | 90 (454) by 50.4, yes | 70 (179) by 37.5, yes | 0 (94) by 0, NO | 210 (587) by 37.7, yes | 24 (102) by 35, yes |
| H15 Hollow tree trunk | b094f0d | 40 | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| H16 Inside the wolf diorama | b094f0d | 40, 80 | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| H17 Upright sarcophagus | c1d46ec | 40, 520 | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (639) by 31.3, yes | 57 (314) by 21.7, yes (by hand) | 1224 (2346) by 33.3, yes (by hand) | 29 (89) by 27.8, yes (by hand) |
| H18 Gilded shrine in the tomb | c1d46ec | 200 | 263 (1042) by 20.9, yes | 1033 (2927) by 24.2, yes | 232 (412) by 34.6, yes | 8 (285) by 26, NO | 1047 (2546) by 31.4, yes | 85 (134) by 24, yes |
| H19 Curtained drawings alcove | c1d46ec | 40 | 25 (859) by 28, yes | 250 (1092) by 36.8, yes | 186 (429) by 35.4, yes | 8 (221) by 24.6, NO | 1570 (3072) by 36, yes | 26 (97) by 32.6, yes |
| H20 Confessional | c1d46ec | 40, 560 | 36 (1344) by 16.8, yes | 853 (2871) by 26.9, yes | 192 (505) by 45.1, yes | 0 (0) by 0, not in the picture (by hand) | 659 (2316) by 18, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H21 Cloakroom rail | b094f0d | 120 | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2946) by 31.9, yes | 19 (99) by 38.4, yes |
| H22 Office locker | c1d46ec | 600 | 482 (1052) by 33.7, yes | 814 (2443) by 29.8, yes | 278 (414) by 51.3, yes | 9 (55) by 12.8, NO | 491 (862) by 43.6, yes | 2 (47) by 17.7, NO |
| H23 Middle stall | c1d46ec | 40, 640 | 32 (1173) by 20.5, yes | 158 (683) by 47.8, yes | 182 (487) by 39.5, yes | 0 (0) by 0, not in the picture (by hand) | 331 (2291) by 25.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |

Of 138 cells: 138 taken, 0 not taken. Of the 138 taken: 114 made out, 17 in the picture and under the line, 7 not in the picture.

| | 3 m | 6 m |
| --- | --- | --- |
| Statue made out | 20 of 23 in the picture | 8 of 19 in the picture |
| Lamplighter made out | 23 of 23 in the picture | 23 of 23 in the picture |
| Listener made out | 23 of 23 in the picture | 17 of 20 in the picture |

In the picture and under the line:

- H1 Crate with a loose side, Statue at 6 m, at (10.9, 7.1): 5 squares count, of 12; squares that differ at all: 220
- H2 Under the delivery van, Statue at 3 m, at (6.8, 4.95), by hand: 6 squares count, of 12; squares that differ at all: 38
- H2 Under the delivery van, Statue at 6 m, at (9.8, 4.95), by hand: 2 squares count, of 12; by 15.9, of 16; squares that differ at all: 6
- H3 Wardrobe, Statue at 3 m, at (15, 5.67), -40 degrees off, by hand: 0 squares count, of 12; by 0, of 16; squares that differ at all: 1167
- H4 Among the sheeted figures, Statue at 6 m, at (27.36, 7.41), 10 degrees off: 5 squares count, of 12; squares that differ at all: 262
- H5 Spray booth, Statue at 6 m, at (31.3, 2.9): 7 squares count, of 12; squares that differ at all: 221
- H6 Staff locker, Statue at 6 m, at (49.2, 6.55): 6 squares count, of 12; squares that differ at all: 228
- H13 Sheeted scaffold, Statue at 6 m, at (6.66, 34.56), 5 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 4
- H13 Sheeted scaffold, Listener at 6 m, at (6.66, 34.56), 5 degrees off: 5 squares count, of 12; squares that differ at all: 24
- H14 The crate the bronze came in, Statue at 6 m, at (17.24, 33.09), 10 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 94
- H16 Inside the wolf diorama, Listener at 6 m, at (39.67, 19.9), -25 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 13
- H17 Upright sarcophagus, Statue at 3 m, at (48.73, 27), 40 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 1812
- H18 Gilded shrine in the tomb, Statue at 6 m, at (55.06, 22.44), 25 degrees off: 8 squares count, of 12; squares that differ at all: 285
- H19 Curtained drawings alcove, Statue at 6 m, at (47.6, 33.3): 8 squares count, of 12; squares that differ at all: 221
- H21 Cloakroom rail, Statue at 6 m, at (27.4, 35.85): 9 squares count, of 12; squares that differ at all: 232
- H22 Office locker, Statue at 6 m, at (17.34, 34.9), -40 degrees off: 9 squares count, of 12; by 12.8, of 16; squares that differ at all: 55
- H22 Office locker, Listener at 6 m, at (17.34, 34.9), -40 degrees off: 2 squares count, of 12; squares that differ at all: 47

Not in the picture:

- H3 Wardrobe, Statue at 6 m, at (18.8, 7.6), by hand
- H3 Wardrobe, Listener at 6 m, at (18.8, 7.6), by hand
- H16 Inside the wolf diorama, Statue at 6 m, at (39.67, 19.9), -25 degrees off
- H20 Confessional, Statue at 6 m, at (53.2, 32.2), by hand
- H20 Confessional, Listener at 6 m, at (53.2, 32.2), by hand
- H23 Middle stall, Statue at 6 m, at (36.5, 33.1), by hand
- H23 Middle stall, Listener at 6 m, at (36.5, 33.1), by hand

## Where the two settings give a different answer

- H2 Under the delivery van, Listener at 3 m: desktop 133 (207) by 15.6, NO; Quest setting 142 (210) by 17, yes
- H20 Confessional, Statue at 3 m: desktop 23 (1150) by 14.6, NO; Quest setting 36 (1344) by 16.8, yes

## Places given by hand

- H2 Under the delivery van, the 3 m cells: (6.8, 4.95), 3 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: the tool's own place is off the view through the slot; this is the hand-play checker's place, 3 m east. The tool's own place: (6.26, 6.67), 35 degrees off.
- H2 Under the delivery van, the 6 m cells: (9.8, 4.95), 6 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: the tool's own place is off the view through the slot; this is the hand-play checker's place, 6 m east. The tool's own place: (9.6, 6.5), 15 degrees off.
- H3 Wardrobe, the 3 m cells: (15, 5.67), 3 m from the spot, -40 degrees off the view's middle; free floor: yes. Why: a sheeted figure stands 1.6 to 2.9 m straight ahead of the wardrobe; this is the one free place 3 m off with a clear line by the rules' sight (data/sight.u8), 40 degrees off the view's middle. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view.
- H3 Wardrobe, the 6 m cells: (18.8, 7.6), 6.1 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: no free place 6 m off has a clear line by the rules' sight; this place is straight ahead, 6.1 m off, behind two sheeted figures. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view.
- H16 Inside the wolf diorama, the 3 m cells: (37.84, 16.9), 3 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: no free place 3 m off has a clear line from the way in: the view is through the diorama's front; this place is straight ahead along the view. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view.
- H17 Upright sarcophagus, the 6 m cells: (44.75, 23.66), 6 m from the spot, -20 degrees off the view's middle; free floor: yes. Why: the tool asks a clear line over free floor from the way in and finds none; this is the nearest place to the view's middle with a clear line by the rules' sight, 20 degrees off. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view.
- H20 Confessional, the 6 m cells: (53.2, 32.2), 6 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: no free place 6 m off has a clear line by the rules' sight: something 0.2 m thick stands between; this place is straight ahead. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view.
- H23 Middle stall, the 6 m cells: (36.5, 33.1), 6 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: 6 m straight ahead is beyond the stall's wall, in the Lobby; taken to show that nothing of it is in the picture. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view.

## H15, H16 and H21 before and after rooms-b-25

Before: the whole runs on c1d46ec; for H16 at 3 m, where the whole run found no place, the place of the after row by hand, on b094f0d with the four files of the Great Hall as they are in c1d46ec (data/rooms/hall.json, public/rooms/hall.glb, hall_air.exr, hall_light.exr). After: on b094f0d.

The night was not held at the same step before and after, but for H16 at 3 m (step 40 both times): the whole runs came to H15, H16 and H21 at steps 440, 480 and 240, the runs after at 40, 80 and 120. What moves with the instant (the Lamplighter's flame, the Listener's body) differs for that alone; the Statue's cells and the room do not.

| spot, setting | | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H15 Hollow tree trunk, desktop | before | 30 (858) by 42.2, yes | 179 (2077) by 33.5, yes | 143 (401) by 35.2, yes | 16 (204) by 35.2, yes | 1510 (3641) by 28.4, yes | 26 (81) by 39.1, yes |
| | after | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| H15 Hollow tree trunk, quest | before | 31 (899) by 45.9, yes | 469 (2344) by 21.6, yes | 172 (414) by 34.2, yes | 18 (221) by 35.9, yes | 1685 (4332) by 29.4, yes | 30 (86) by 38.3, yes |
| | after | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| H16 Inside the wolf diorama, desktop | before | 502 (937) by 19.1, yes (by hand) | 226 (1155) by 34.5, yes (by hand) | 131 (412) by 34.8, yes (by hand) | 0 (0) by 0, not in the picture | 476 (1283) by 23.7, yes | 0 (11) by 0, NO |
| | after | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| H16 Inside the wolf diorama, quest | before | 420 (939) by 17.2, yes (by hand) | 260 (1154) by 32.5, yes (by hand) | 172 (417) by 32.2, yes (by hand) | 0 (0) by 0, not in the picture | 532 (1502) by 25.7, yes | 0 (11) by 0, NO |
| | after | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| H21 Cloakroom rail, desktop | before | 24 (742) by 24.3, yes | 192 (881) by 37, yes | 140 (390) by 40.6, yes | 8 (215) by 22.3, NO | 1124 (2600) by 31.7, yes | 16 (89) by 41.2, yes |
| | after | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2711) by 30.5, yes | 16 (98) by 40.3, yes |
| H21 Cloakroom rail, quest | before | 27 (865) by 25, yes | 233 (877) by 33.6, yes | 213 (412) by 33.6, yes | 9 (232) by 23.8, NO | 1240 (2883) by 33.2, yes | 18 (90) by 40.9, yes |
| | after | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2946) by 31.9, yes | 19 (99) by 38.4, yes |
