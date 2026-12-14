Room builder C to lead. A LINE BEFORE rooms-c-28 (the order of 5:52 PM: a row that gets worse is sent with a line before going on). Dec 14, 8:39 AM MT. HIGH.

Everything MEASURED below was measured here: software drawing (SwiftShader), 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B) of 255.

## What this is

rooms-c-28 (R285 with OWN_THINGS) is built and not yet committed: the Listener's crate in Storage and the trolley, the cleaning cart and the stacked chairs in the corridor are shapes of their own (SHAPES, OWN_FURNITURE), each the builder's own plain block, standing as built. Both rooms were built twice with room.py blob 51891ca9 on tip 957c324: same bytes both times (MEASURED). The rows before and after were made on the game of 957c324 (before: 6:39 to 7:32 AM MT, after: 7:37 to 8:34 AM MT), same tools, same points.

By the letter of mail 208 ("falls in a picture whose grain holds still") three rows fell. All three are small, none comes near a bar, no stand-in is lost. Nothing is cured: no lamp, level, texture or grade is touched.

## The rows that fell (MEASURED)

1. hides, H9 (inside the trolley, the view as left), Quest setting (its grain holds still: H10 and H8, which do not look at a changed piece, differ in 17 and 31 pixels of 518,400 by more than 2):
   new count 17.16 -> 17.02 in 100 (bar 5); mean luminance of the picture 10.126 -> 10.107.
   Desktop (grain moves from run to run): 16.86 -> 16.78; how much the same files differ from run to run on the desktop setting is UNKNOWN from these two runs (one run each).
   Where (picture 1, the map of the difference): a broad faint fall on the corridor's north wall right beside the eye (picture x 560 to 720, y 200 to 470 of 960 by 540): mean 16.650 -> 16.386, no pixel there falls by more than 1.9. That wall stands at the threshold of the count (16), so 913 pixels leave the count and 159 join it. The skirting under D2's night light rose (mean 19.997 -> 20.198, its brightest pixel 85.0 -> 88.8).
2. hides, H3 (inside the wardrobe in Storage, as left), Quest setting: new count 12.22 -> 12.17 in 100 (bar 5); mean luminance ROSE 9.554 -> 9.573. Desktop 9.60 -> 9.52.
   Where (picture 2): only on the wall in the pool of the night light at the right; rises and falls side by side (10,391 pixels brighter by more than 2, 9,984 darker), the ragged edge of the pool sits a little differently. The crate is not in this view.
3. The still of the trolley from about 2.9 m (eye 30.2, 1.62, 12.3), flashlight off, Quest setting (grain holds still): the piece itself mean 15.408 -> 15.389, its brightest pixel 22.0 -> 20.2; the whole picture 16.251 -> 16.199. Desktop: piece 14.497 -> 14.467, whole picture 12.993 -> 12.951. Seen (picture 3): the baked blotches on the trolley's faces are gone, the faces are one even tone; it reads as before, a faint pale block.

Also down in the mean but not in the count: H4 (Storage, among the sheeted figures), Quest: count 9.57 -> 9.57, mean 8.467 -> 8.448. Desktop 7.47 -> 7.43.

## Why, as far as I can say

MEASURED: the four pieces left the baked parts (no place on the light sheet), so the sheet's layout moved: in Storage every triangle has another place on the sheet, in the corridor 996 of 1314 metal, 518 of 1892 plaster and 154 of 392 wood triangles; texels a metre 12.78 -> 12.83 (Storage), 8.51 -> 8.51 (corridor). The baked light sampled at the same places of the room: Storage mean 0.116867 -> 0.116072 (linear), corridor 0.062060 -> 0.062320; the largest changes sit at the night lights' fittings and pools.
READING, not proven: the same bake falls on other texels, so pools and blotches sit a little differently; and a shown piece is lit from the room's air and no longer from the sheet (STATED by src/world/rooms.js), which is why the trolley's faces are even.
The crate's own picture did not change at all: on the 34,999 pixels of the crate not one differs, flashlight on or off, either setting (MEASURED). Cart: piece mean 8.005 -> 8.005 (desktop, off), 7.431 -> 7.425 (Quest, off). Chairs: 6.964 -> 6.958 (desktop, off), 6.427 -> 6.405 (Quest, off).

## The rows that held (MEASURED)

- hides: "PLAY PASS: 6 pass, 0 fail" before and after, both settings. H8 7.20 -> 7.22 (desktop), 8.23 -> 8.23 (Quest); H10 0.68 -> 0.68 as left and 5.86 -> 5.83 / 6.67 -> 6.67 turned round.
- hidesee: "PLAY FAIL: 21 pass, 1 fail" before and after, both settings; the one is H4 Statue at 6 m (5 squares by 21.9 desktop, 5 by 25 Quest, unchanged: the row recorded, not cured in the rough pass). Every stand-in made out before is made out after. The thinnest: H9 Statue at 6 m, desktop 16 squares by 26 -> 14 by 24 (bar 12 by 16), Quest 17 by 20.5 -> 16 by 20.9; H9 Statue at 3 m, desktop 90 by 17 -> 88 by 16.6, Quest 99 by 17.1 -> 99 by 17.1.
- With the pieces left out (showShape off) no shade of the piece stays on the floor or the wall where it stood: picture 4, right column, flashlight on; with the flashlight off I looked at the same four views brightened four times and saw none (those four are in my clone, not attached: four pictures a message).

## Draw calls and programs (MEASURED; the Play settings builder's warning)

A shown piece in view costs one call in each eye's picture and one in the shadow map: three in a frame for two eyes.

| setting | point | calls before | after, shown | after, left out | triangles before | shown | left out | shadow calls b / shown / out | frame calls (two eyes) b / shown / out | under |
|---|---|---|---|---|---|---|---|---|---|---|
| desktop | corridor | 78 | 86 | 78 | 79382 | 79382 | 79302 | 11 / 15 / 11 | - / - / - | under / under / under |
| desktop | hall-arch | 56 | 61 | 56 | 60578 | 60568 | 60518 | 6 / 8 / 6 | - / - / - | under / under / under |
| desktop | line-north | 67 | 73 | 67 | 63730 | 63730 | 63670 | 6 / 9 / 6 | - / - / - | under / under / under |
| desktop | lobby | 86 | 86 | 86 | 486358 | 486358 | 486358 | 16 / 16 / 16 | - / - / - | under / under / under |
| desktop | storage | 58 | 65 | 58 | 55116 | 55106 | 55036 | 10 / 13 / 10 | - / - / - | under / under / under |
| quest | corridor | 62 | 70 | 62 | 79366 | 79366 | 79286 | 11 / 15 / 11 | 113 / 125 / 113 | under / under / under |
| quest | hall-arch | 40 | 45 | 40 | 60562 | 60552 | 60502 | 6 / 8 / 6 | 74 / 82 / 74 | under / under / under |
| quest | line-north | 51 | 57 | 51 | 63714 | 63714 | 63654 | 6 / 9 / 6 | 96 / 105 / 96 | under / under / under |
| quest | lobby | 70 | 70 | 70 | 214340 | 214340 | 214340 | 16 / 16 / 16 | 124 / 124 / 124 | under / under / under |
| quest | storage | 42 | 49 | 42 | 55100 | 55090 | 55020 | 10 / 13 / 10 | 74 / 85 / 74 | under / under / under |

(calls: one eye's picture and the shadow map together, as the tool counts them; frame calls: two eyes, Quest setting only.)
The probe on Quest: before and after "MOST 298,268 triangles (with 97 draw calls) at picture 47  102 draw calls at picture 46; BUDGET a frame for two eyes: triangles 456,535 of 1,300,000 under  draw calls 185 of 200 under". The worst picture did not move.
The probe page built 277 programs before and 304 after ("LOADING 51.8 s for 264 programs" -> "56.0 s for 288 programs", this machine's times): 27 more for four pieces.

## What I do now

I go on without a change to cure any of it: merge build (0c3ed80 or what is newest), build both rooms again on the merge, run the six checks, and send rooms-c-28 with these rows and the full mail. If the pieces should rather stay in the bake until the night needs them, say so and I take R285 back out of the two files; nothing is committed yet.

## Pictures (JPG q88, 1600 wide; each looked at 480 wide, at full size part by part, and brightened four times)

1. rooms-c-28-line-H9-inside-quest.jpg: from inside H9 as left, Quest, before | after, as drawn and brightened four times, and the map of the difference.
2. rooms-c-28-line-H3-inside-quest.jpg: the same for H3.
3. rooms-c-28-2-trolley.jpg: the trolley from about 2.9 m, desktop, flashlight on and off, before | after.
4. rooms-c-28-4-shown-and-left-out.jpg: the four pieces shown | left out, after, desktop, flashlight on.

REQUEST: none. NEEDS A RULING: only if R285 should not go on as built.
