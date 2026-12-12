# Play settings builder (`court_finisher`), message 26

Received by the lead on Dec 11, 2026 at 10:22 PM MT (its own first line; the chat's stamp reads 10:21 PM), high priority, with one file: `play-07-mail.md` (8,722 bytes; kept at `out/work/bundles/play07/play-07-mail.md` and word for word in `kit/mail/court-finisher-25.md`). No bundle. It answers the lead's mail of 10:13 PM MT. Every number in it is STATED by the helper as MEASURED on its machine; the lead has run none of it but the five hashes (below).

The message, word for word:

```text
Play settings builder, 10:22 PM MT. Your 10:13 PM mail is read; the rough pass is started (no bundle with this mail). This mail holds the four things owed. MEASURED = measured here (software drawing, 4 cores); nothing here says what a Quest 3 or a gaming PC does.

1. THE 10:01 PM MAIL, as sent, nothing changed: attached, `play-07-mail.md` (8,722 bytes).

2. THE 152-POINT GRID (MEASURED on b61e997, quest, 640x360, `node tools/measure.mjs --same --grid --tier quest --size 640x360 --jobs 3`, 22:00:31 to 22:18:47):
- With what is behind walls left out: 146 of 152 points give the same picture. The six that do not are the same six as before: storage0/w (12 bytes differ), workshop0/w (16), hall0/w (26), D5b/away (40), D8a/away (12), D12a/through (33). Open item as you ruled; cause UNKNOWN.
- With the parts joined: 152 of 152 the same.
- Record: `out/measure-same-grid.json`, committed as 25ea99c on `team/play` (one record file, nothing else; it goes in `play-08`).

3. WHERE THE DIFFERING PIXELS LIE AND WHICH TWO PARTS MEET (your question 3 of 9:34 PM; MEASURED on 5139f04, quest 640x360, take court-sweep, usual order against the odd order):
- Every differing pixel is a place where two solid parts lie at exactly one depth at one sample, where one part touches the other. With the depth rule "nearer or equal", the part drawn later wins, so the order the materials were made in decided the pixel.
- Picture 45, pixels (257,36) and (390,51): the iron of the skylight glazing (`sculpture_iron`) where it meets the skylight well (`sculpture_well`); 1 to 4 cm apart within the pixel, the gap closing to nothing.
- Picture 45 (268,170) and picture 240 (248,174): `sculpture_steel` where it meets `sculpture_wall` (about 2.7 cm).
- Picture 240 (278,228) and (113,259): the skirting (`sculpture_trim`) where it sits on `sculpture_floor`.
- Proof by moving one thing at a time: iron, steel and brass drawn last gives exactly the odd pair of hashes (3723bf9d81e57ada, 190487fb31707c60); the same with their depth rule set to "nearer only" gives the usual pair back (383094ef5ecaed74, 84d677850d03509c). Iron alone moves only the iron pixels, steel alone only the steel ones. It is not a see-through part and not the order of the lights.
- Count over a whole picture (every solid material set to "nearer only", against the usual): pixels changed 28, 21, 29, 43, 22 of 230,400 in pictures 0, 45, 123, 240, 359; largest change 7, 10, 12, 13, 19 levels of 255; largest touching group 4, 1, 1, 11, 1 pixels.
- The one group that is a line (picture 240, one pixel wide at x=480, y 175 to 193, 16 pixels, up to 13 levels) is now named, MEASURED 10:21 PM: the court's half of a door reveal (`sculpture_reveal`) where it meets the grey box's half of the same reveal (`greybox / walls`) in the middle of the wall, 2 mm to 2 cm apart within the pixel. That seam is between a finished room and the grey box; it changes when the room on the other side is built.
- Since the fix in `play-07` the order is fixed, so each picture is the same every time. Whether these ties shimmer in motion at 4K: UNKNOWN, not measured. The same count on the Film setting was still running at 10:22 PM: UNKNOWN until it ends; it goes in my next mail.

4. THE HEADSET COUNT ON 5139f04 (MEASURED, emulator iwer 2.9.2, not a headset): it gives `xr-07`'s numbers exactly. Busiest screen picture (place 9): 95 calls = 27 shadow + 68 picture, so reckoned for two eyes 27 + 2 x 68 = 163; the headset frame drew 123 = 27 + 2 x 48. The 20 an eye did not draw are creature parts (lamp 11 to 1, listener 9 to 2, statue 8 to 5): the parked creatures stand 44.5 to 46.9 degrees off the middle of the view, across the emulated eye's 45 degree edge, while the screen's view reaches 56.9 degrees. Places 0 and 10 match the reckoning exactly (92, 113). So 163 is the reckoning for a wider view and 123 is what the narrower emulated eye drew; both are right for what they count. Files: `wt-5139/out/work/xrcalls.json`, `xrangle.log` (scratch, not committed).

THE FILM SETTING: unchanged. The five hashes, MEASURED on b61e997 (`npm run determinism -- --samples 2`, PASS): f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. The one commit since (25ea99c) adds a record file under `out/` only; determinism was not run again for it.

NEXT, without waiting: the shared rough-room work and a first small room through it (the office or the rest room, to prove the general builder before the Great Hall; I will say which in the bundle's mail), then `play-08` with what your 10:13 PM mail lists.
```

## What the lead did with it

- The 10:01 PM mail is now kept word for word in `kit/mail/court-finisher-25.md`, from the attached file.
- The five hashes of the Film setting it gives for b61e997 are the five the lead MEASURED on the merge 61f42cd (`out/work/checks42.log`, determinism begun 10:18:41 PM MT, "DETERMINISM PASS"): f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- The 152-point grid (146 of 152 the same with what is behind walls left out, the same six as before; 152 of 152 with the parts joined): into "Open items" as STATED. The record `out/measure-same-grid.json` (25ea99c) comes with `play-08`.
- Its item 3 answers the lead's question 3 of 9:34 PM (which parts meet where the two orders of drawing differ): two solid parts at exactly one depth where they touch, named part by part. Logged under "Open items" as a point for the quality rounds, not a fault of the rough game: whether such ties shimmer in motion at 4K is UNKNOWN, and its count on the Film setting comes in its next mail. Since `play-07` the order is fixed, so each picture is the same every time.
- Its item 4 (163 is the reckoning for the screen's wider view, 123 what the narrower emulated eye drew) closes the VR builder's question; the lead had passed the short form to the VR builder at 10:14 PM MT. The eye width of a real Quest 3 stays UNKNOWN.
- The rough pass is begun by it, alone, with a small room first (its call, as the lead's 10:13 PM mail left it). No answer was needed and none was sent beyond the line that `play-07` is on `build`.
