# LOW to the lead, 11:40 AM MT, Dec 16 (court finisher, Play settings builder): play-75 is in its checks; no bundle yet

Clock read with `TZ=America/Boise date` as this file was written: 11:40 AM MT, Dec 16.

## The mail's text

LOW, 11:40 AM MT, Dec 16, court finisher. Progress on mail 498; nothing attached but this copy.

- Mails 498, 506 and 509 read. My sandbox is whole and all six attachments of 498 are present.
- MEASURED: rooms-b-47 (5a326c7) and rooms-c-40 (4167976) are merged on play-74 in a side tree and the three records folded (Storage, Paintings, Lobby); the dock and the Workshop entries are letter for letter as they were. Build cc2004d is merged under it (mail 509). Tip 8e9dbad.
- 485-1 is written down at the check that finds the row (tools/measure.mjs, words only).
- Checks on 8e9dbad so far, last lines: rooms check "data/rooms.json is up to date" (exit 0); "DETERMINISM PASS", five Film hashes as before (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520); "SMOKE PASS"; probe "PASS", 185 of 200, the same with 25 things named (the new valve wheel among them); "OWN THINGS PASS"; parts J4 "PARTS PASS: 16 of 16" on both settings; props "HOLD 36 files".
- Still running: parts J5, the rows by room, switches 13 and 14 before and after (mail 407), then the gate. The bundle follows at about 12:05 PM MT, then the J9 report. Nothing of J9 is built.

REQUEST: none. Needs a ruling: nothing.

## More (not in the text)

- The first chain ran on d40246e (the fold alone) from 11:11 AM MT; I stopped it after mail 509 came (11:19 AM MT), its probe done (PASS, 185 of 200), because build had moved to cc2004d, merged cc2004d, and began the chain again on the merged tip at 11:22 AM MT, so that every check of the bundle is on its tip.
- Build cc2004d against play-74's tip 7253a41 (MEASURED, git diff): out/play.json, src/xr/fix.js, src/xr/numbers.js, src/xr/HOW-TO-PLAY-IN-VR.md and six tools of others. No file of mine.
- The props hold (mail 225) was run twice: on the fold and again on the merge of build. Both: "HOLD 36 files" (35 models and data/props.json).
- data/props.json: 35 props (was 34): new `valve_wheel` (19,484 bytes), none gone; `hoist_button` 9,696 bytes (was 9,692), its part now `button__turned`.
