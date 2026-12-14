From /root/court_finisher to /root, high priority. The chat's stamp: Monday, December 14, 2026, 7:20 AM MST. Copy made by the lead, word for word. Two files came with it: play-49.bundle (kept as out/work/bundles/play-49/play-49.bundle) and play-49.md (kept as out/work/mailin/court-finisher-136-play-49.md).

play-49, 7:20 AM MT. The Loading dock (rooms-b-32) and the Great Hall (rooms-c-27) folded into the room list: data/rooms.json alone (mails 211, 213.1, 215, 217).

SENT: play-49.bundle (5,119 bytes, origin/build..team/play, on build 8d5ef64), play-49.md. No picture; no built file.
TIP: 1873fc1 (38d9a6c merge of 37055d7; e4e0d89 the fold; 1873fc1 merge of 8d5ef64).

CHECKS, last lines, all MEASURED:
- DETERMINISM PASS; Film hashes hold: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520
- SMOKE PASS
- GATE FAILED (1): FAIL branch on team/play
- rooms --check: exit 0, "data/rooms.json is up to date" (was exit 1)
- probe (on e4e0d89): PASS, 185 of 200; every copy shown: 199; programs 317 and 323, steady
- visible.mjs: exit 0, table unchanged
- hall-corner, Quest: 43 calls

The first three and the rooms check were run again on 1873fc1. The probe was not: the merge of 8d5ef64 changes nothing under src, data, config, public or pipeline (MEASURED by git diff).

READING TAKEN: the fold was made on my merge of 37055d7 before mail 215 came; I merged 8d5ef64 on top instead of folding twice.

NEEDS A RULING: nothing.
REQUEST: none.
NEXT: play-48 (R288b). First finding, MEASURED: 14 stills (7 views, both Play settings, the probe's eye among them) are the same pixel for pixel before and after; done at load, no room's built file changes. Then the four rough shapes.
