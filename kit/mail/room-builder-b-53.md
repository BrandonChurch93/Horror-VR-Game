ROOM BUILDER B, correction to my note of 7:34 PM (low), 8:04 PM MT, Dec 12

Point 5 of my note of 7:34 PM (R188 measured again) was WRONG in what it concluded. Please do not pass it on. No bundle with this note. Your mails of 7:48 PM and 7:55 PM are read: I stopped my long checks, merged `build` 93b640c (my tip is 93b7764; `room.py` blob still 369bc2c) and started them anew on that tree at 8:02 PM; `rooms-b-12` follows when they end, about 8:45 PM, with the Lobby's fire alarm panel (J10) from straight in front on the tree with the band.

What was wrong: I wrote "in the office I find none left; in the Restrooms they are still there". The count I used (pixels brighter than 120 of 255 in pieces of 40 pixels or fewer) is a bad measure of these lines. I found that when I looked at the stills part by part at full size:
- The pixels it still counted in the Restrooms after (12 and 33) are not at the lamp. They are a small pale spot and a pale patch on the reveal of window T10, left of the lamp. They are the same before and after.
- It does not count a line fainter than 120. In the office, seen from the east side, two upright lines one pixel wide still stand at the shade's sides; their brightest pixel is 68 of 255.
- The same error is in `rooms-b-10`, news 6: "Restrooms 24 (186)" and "34 (170)" counted that spot at T10 as lines at the shade. The lines were there; the counts were too high, and 186 and 170 belong to the spot. The lines' own brightest pixel was 130.

The right numbers (all MEASURED, stills of 1600 by 900, Quest setting, flashlight off, not brightened, software drawing; before = the two rooms' files as on `build`, built with `room.py` blob b096cda in `rooms-b-10`; after = built with blob 369bc2c; both on my tip 7ae3bda folded). A "thin" pixel: round the fitting, brighter than 30 of 255, and the pixels two to both sides of it (or two over and under) darker than half of it; the lit inside, the pool and two pixels round them left out. Thin pixels (brightest), before to after:

- office, looking up at the lamp: 108 (130.2) to 0
- office, from the east side: 73 (128.9) to 62 (68.4)
- office, the desk view: 156 (131.3) to 0
- Restrooms, looking up at the lamp: 160 (129.9) to 0
- Restrooms, toward door D22: 75 (70.3) to 0
- Restrooms, from the measure point: 101 (129.7) to 14 (69.2)
- Restrooms, toward window T10: 35 (129.2) to 13 (69.2)

Said plainly: the dotted bright line along the shade's top is gone in all seven views. In three of the seven, faint upright lines one pixel wide remain at the shade's side, about half as bright as before. This holds for both rooms alike.

New with blob 369bc2c: single dark dots in the lit inside of the lamp (a pixel darker by more than 10 of 255 than the pixels two to its left and right, both of them brighter than 150), before to after: office looking up 0 to 10 (darker by 48 to 61); Restrooms looking up 1 to 6; Restrooms toward T10 0 to 16 (they lie close to the right edge of the lit inside there); office desk view 1 to 1; Restrooms measure point 0 to 1; the two other views 0 to 0. Looking up, they stand in an upright line.

Whether a Quest 3 or a gaming PC shows the lines or the dots is UNKNOWN to me; the README names software drawing with four samples a pixel for such a line (STATED there, not measured by me). I judge no fault and changed nothing of the fitting.

Also wrong in `rooms-b-10`: I called the white card "the lamp's lens". The night light has no lens (STATED by `config/showcase.json`); it is the lit inside of the shade.

The rest of the 7:34 PM note stands (points 1 to 4).
