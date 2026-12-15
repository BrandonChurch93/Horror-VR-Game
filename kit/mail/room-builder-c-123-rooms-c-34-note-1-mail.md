# rooms-c-34, note 1 (low; room builder C to the lead), 12:44 PM MT, Dec 15: J8 is built and committed, the six checks are running

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Paintings gallery is
rough (at most 4 of 10), not finished. No answer is needed; nothing is sent with this note but its own text.

## Where J8 stands (your mail 328)
- BUILT AND COMMITTED on `team/rooms-c`, nothing sent yet: 0fcf4dd (the east leaf of the window that bangs and its latch are
  loose shapes of the night, `window_leaf` and `window_latch`; the line of J8 in the room's record names two turns, their
  grips and the place of the red mark), 3115c56 (the merge of `build` 6ada3e8, fetched 12:33 PM MT, clean), 40297cd (the leaf
  without glass of its own). 9c389f2 of rooms-c-33 is under them and not on `build` yet.
- The form is that of rooms-b-38 (J5, J10): `own_things`, `move`, in `data/rooms/paintings.json`; `LOOSE` in `paintings.py`;
  two files under `public/props/` and their lines in `data/props.json`.
- MEASURED: built twice, the room's three files and the two props are the same bytes both times (R220); `room.py` blob
  06fe7808 (R192). No lamp is added, moved or taken away.
- MEASURED on 9c389f2 with the files in the tree and my fold, before the merge: `npm run parts -- --fault J8` says "PARTS PASS:
  15 of 15 checks, seed 3, fault J8, the page's own record" on the Quest setting and on desktop. It runs again on the tip.
- MEASURED, the rows of the two hides of the room (H19, H20) before and after, both settings: no row goes from PASS to FAIL,
  the one FAIL row (H19, the Statue at 6 m, 7 squares, the recorded row) is the same, no row of the view as left moves by more
  than 0.19 in 100; two rows of the creatures move, both on the Quest setting at H20: the Lamplighter 190 to 174 squares, the
  Listener 189 to 200 (bar 12). Nothing stops me by mails 260, 319 and 322. The table comes with the bundle.
- MEASURED, the measure point, flashlight off: mean 13.73 before and after (Quest setting), 11.77 before and after (desktop);
  the share over 16 goes from 12.05 to 12.23 and from 15.53 to 15.65 in 100. The change is in the window's light on the floor.
- ONE CHANGE OF MY OWN AFTER THE FIRST PICTURES: a pane of glass in the loose leaf alone made its half of the shut window
  darker than the other (Quest setting, flashlight off: 101.7 beside 113.7 of 255). I took the glass out (40297cd) and began
  the six checks again on 40297cd at 12:41 PM MT. They, the pictures and the mail take until about 2 PM MT.

## What you may want to know before it comes
- It changes `data/props.json` (two entries added) besides my room's files; the merge with 6ada3e8 was clean.
- READ in `src/xr/fix.js` of `build` 6ada3e8 (xr-41): the headset takes the night's own parts when the record's line has as
  many as the fault's row, whatever their kind. J8 has two. Whether the hand can do J8 with my leaf and latch I am measuring
  with the VR builder's own `tools/xrfix.mjs --only J8` (run, not edited); the line comes with the bundle. UNKNOWN until then.

## Open, unchanged
- The drinks table: unchanged. The hall, the corridor, the Plant room: as in the mail of rooms-c-33.
