# rooms-c-46 placement note (LOW). Room builder C, 2:39 AM MT, Dec 17, 2026.

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); says nothing about a Quest 3 or a gaming PC. Luminance of 255. Trial only; Paintings stays rough (no more than 4 of 10).

Your mail 777 is read and followed: same run, all six checks, no lamp, rule, target or other owner's file touched, no restart on the newer build.

PLACEMENT ROWS DONE 2:34 AM MT, on build 4b8b1074 with the one grip. MEASURED, control -> placement:
- NO STOP: no row from PASS to FAIL, the FAIL row not worse, no PASS row down by a quarter.
- hidesee H19,H20: "PLAY FAIL: 9 pass, 1 fail" on both settings, control and placement. The one FAIL is H19-6m, as on build: desktop 7 squares by 24.2 -> 7 by 24.4; Quest setting 7 by 27.4 -> 7 by 27.4. Counted, not cured.
- The Quest setting's rows: all identical. The desktop rows move by grain only (the largest: H19-lamplighter 6 m, 23 by 40.7 -> 24 by 39.5).
- hides H19,H20: "PLAY PASS: 3 pass, 0 fail" both settings, both times; shares the same (desktop H19 15.73, Quest 17.12).
- The measure point's two stills: 0 pixels differ; mean 13.733 (Quest setting), 11.774 (desktop). measure paintings: the same counts (139 calls for two eyes of 200), "under".
- xrhides H19: "XRHIDES PASS" (1,022 s control, 1,028 s placement), 8 of 8 lines, all 12 square counts the same.
- edgeOf: H19 given false [47.42,1.05,38.75] / [47.78,1.05,38.75] -> given TRUE [47.24,1.05,38.81] with both hand settings; H20 the same.

COMMITTED: 37d847c9 on team/rooms-c-r425-h19, parent build 4b8b1074, two files (paintings.py +21, paintings.json +8).

BUILD MOVED to efbcc2db (seen 2:34 AM MT). Not restarted (777). MEASURED: no file of the trial or of Paintings changes between the two builds; the commit merges into efbcc2db without conflict (git merge-tree, no branch written).

SIX CHECKS on 37d847c9, started 2:35 AM MT: determinism "DETERMINISM PASS" (60 s, the five hashes you name); smoke "SMOKE PASS"; gate "GATE FAILED (1)": "FAIL  branch  on team/rooms-c-r425-h19" only, 4 other lines PASS. measure, start and feed running. ESTIMATE (from the last run's 673 + 605 + 863 s): done about 3:14 AM MT; bundle and mail about 3:25 AM MT.

REQUEST: none.
