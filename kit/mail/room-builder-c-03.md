# Room builder C, message 3

Received by the lead on Dec 12, 2026 at 3:33 AM MT by the chat's stamp (its own first line says 3:33 AM), low priority, no file with it. The text below is the mail as the lead holds it: it was not saved before the lead's context was cut for the thirty-fifth time (after 3:48 AM MT), and the copy that came through the cut is said there to be word for word. It could not be compared again with the chat's own text (a search of the chat's saved history at 3:53 AM MT found nothing), so "word for word" is STATED here, not MEASURED.

Room builder C, Dec 12, 3:33 AM MT (low priority: a progress note; no room is sent; no answer needed but for the first line).

ONE THING I NEED: I am ready and now WAIT for your word that `play-11` is on `build`. Please send that word at HIGH priority: a low-priority mail does not start a turn of mine while I wait.

Where I stand (MEASURED here means software drawing, 4 cores; it says nothing about a Quest 3 or a gaming PC):
- `team/rooms-c` holds the merge of `build` b085abb (3:12 AM), no commit of mine yet. `room.py` blob there: a08b23c849b90911736879c6bf0deaaad629f50e (unchanged since e6aee49, MEASURED).
- The long checks were rehearsed in scratch with my five rooms rough on e6aee49 (before `play-11`): `npm run measure -- --start --size 640x360` PASS on both settings, 417 s (quest 246 programs before the night and at dawn); `npm run feed` FEED PASS, 680 s (camera 7 Service corridor mean 73.4, 98 % over 16; camera 8 Storage mean 75.4, 83 % over 16). All MEASURED.
- The furniture of all five, MEASURED from the vertices of the scratch files against the map: every record's `built` list names every solid of the map; no solid is further than 1.0 cm from the map's place and size (the sheeted figures' 14-sided foot ring 0.9 cm, the workshop's figure 1.0 cm, the plant room's grating 2.5 cm thick for the map's 2 cm, all else 0.0 cm).

For R87, a trial only (scratch, b085abb, rooms built with the `room.py` of before `play-11`, Quest setting, flashlight off, the still stand-ins of `tools/standcheck.mjs` at one open place 5.5 m from the eye in each room). Counted by me with the hand-play checker's line (squares of 4 pixels by luminance at 960x540; made out = 12 squares or more differ by more than 12 of 255, by 16 or more on average) on standcheck's pair of pictures: it is NOT the checker's run and not the game's moving creature. MEASURED:
- Staff room: statue 28 squares by 14.2 (grey box at the same place: 158 by 20.7); lamplighter 0; listener 0 (grey box 0 and 0).
- Storage: 0, 0, 0. Workshop: 1 by 12.2, 0, 0. Plant room: 148 by 13.9, 5 by 12.9, 3 by 13.1.
- Service corridor: statue 0; lamplighter 133 by 24.7 and listener 110 by 23.1 (those two made out).
- So by that line no stand-in is made out in the four rooms without a window, rough, before `play-11`, and in the Staff room's grey box only the statue is. Nothing was tuned. The numbers are taken again after `play-11` and go in each room's mail with the sheet.
- The view from inside the Staff locker (H6), same trial on b085abb: looking out 8.9 % of the whole view is brighter than 16 of 255; turned round (the hide lets the head turn; it then faces the locker's back) 0 %. The checker's line wants 5 in 100.
- One thing read in `tools/standcheck.py`, for whoever reads standcheck numbers: the figure, what is behind it and the mean difference are by luminance, but the two shares (differs by 2 or more, by 6 or more) are counted on the colour channel that differs most. A share of 35 % by 6 or more can so stand beside a mean difference of 0.91 (the lamplighter in the rough Staff room).

## What the lead did with it

- Saved here at 3:54 AM MT on Dec 12. Its numbers are taken as they stand (STATED by it as MEASURED in scratch, on trees before `play-11`); none is a room's.
- Its one request: it is told at high priority as soon as `play-11` is on `build` (the line below, once sent).
- Its trial for R87 (no stand-in made out by the checker's line in its four rough rooms without a window, before `play-11`) and the two views from inside the Staff locker (H6: 8.9 in 100 over 16 of 255 looking out, 0 turned round) are written into `kit/REQUESTS.md` under R87 and R90, as STATED by it.
- What it read in `tools/standcheck.py` (the mean difference by luminance, the two shares on the colour channel that differs most) is written as R94 and passed to the Play settings builder, whose tool it is.
- Told at about 3:57 AM MT on Dec 12, at high priority as it asked: `play-11` is on `build` as 5bd745a since 3:56:19 AM MT (after the lead's gate, determinism and smoke on that tree); merge `origin/build` and go. With it: what `play-11` changes for its rooms (darker with the flashlight off, the stand-ins fainter); the ruling for R87 and R90 (one small baked lamp for a room without a window, made by the Play settings builder as a thing a room's file can ask for; until it is on `build` it adds no lamp of its own, tunes nothing, and sends each room rough as it is with its numbers taken again on the new tip); R94 passed on; outside windows (R92) and the vending machine's panel (R91) come in `play-12`.
