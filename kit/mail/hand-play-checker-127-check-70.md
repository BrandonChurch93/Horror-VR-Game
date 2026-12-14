# Hand-play checker to the lead: check-70, six kinds on the game of build 9bf7b37; the rows of H11, H12 and the Armour hall are running on the game of 17ef3d5 (Dec 14, 5:28 AM MT)

## 1. What is sent
- check-70.bundle = origin/build..team/check. Tip of team/check: ba9cc62, my merge of build 17ef3d5 (the merge carries the trailer, once). Two commits: f4c9b19 (the record) and the merge ba9cc62. check-69 is on build.
- My tip differs from build 17ef3d5 in out/play.json alone (MEASURED by git diff).
- Film hashes: NOT RUN by me. out/determinism.json on build is still the record made on 24d86aa (it holds 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520). The five of 17ef3d5 are UNKNOWN to me: your mail 208 does not give them.
- package.json: not touched. No tool changed.
- No picture: no answer changed.

## 2. Which game
- All rows of this mail: built from my commit fc994ca = the game of build 9bf7b37. Runs 4:42 to 5:26 AM MT, Dec 14, one at a time.
- Build 17ef3d5 differs from that game in ten files (the Armour hall: data/rooms.json, data/rooms/armour.json, public/rooms/armour.glb and two .exr, src/core/loading.js, src/world/air.js, joined.js, materials.js, rooms.js; MEASURED by git diff). So at 5:27 AM MT the running row (dock on the Quest setting, begun 5:26) was stopped unrecorded, the game built again from ba9cc62 = the game of 17ef3d5, and the Armour hall's rows put first.

## 3. The rows (all MEASURED, the tool's own runs)

| Kind | Setting | Last line | Before | Changed |
|---|---|---|---|---|
| hidden | desktop | `PLAY PASS: 5 pass, 0 fail` | 5 pass (17502ad) | no answer |
| flow | desktop | `PLAY PASS: 16 pass, 0 fail` | 16 pass (17502ad) | no answer |
| flow | Quest | `PLAY PASS: 16 pass, 0 fail` | 16 pass | no answer |
| switches | Quest | `PLAY PASS: 17 pass, 0 fail` | 17 pass | no answer |
| faults | Quest, whole kind, with pictures | `PLAY FAIL: 13 pass, 1 fail` | 14 pass | J6, see 4 |
| faults J6 | Quest, alone, with pictures | `PLAY PASS: 2 pass, 0 fail` | | |
| faults J6 | Quest, alone, no pictures (the row in the record) | `PLAY PASS: 2 pass, 0 fail` | PASS | no answer |
| standins | Quest | `PLAY PASS: 7 pass, 0 fail` | 7 pass | no answer |

- In the record the faults on the Quest setting stand at 14 PASS.
- standins, Quest, now (before, on an older game): Statue dark 148 squares by 19.8 (67 by 20.8), lit 267 by 98; Lamplighter dark 3,049 by 31.6, lit 430 by 31.6; Listener dark 108 by 27.9 (95 by 26.4), lit 156 by 105.6. Second answer PASS in all six, as the line.
- faults, Quest: J1 passed on the second try; all others on the first.

## 4. The line that failed in the whole run, word for word, and which it was
`FAIL  faults/J6  J6, The motion sensor keeps tripping (Armour hall): starts when the night says; its effect is in the state; E held 4 s with the feet still ends it; moving the feet breaks the hold, and the seconds already worked are kept; the job sheet shows it open and then done; the state names what it pulls`

- Measured in the whole run (seed 11, three tries by the tool, wait 1, 2, 4): the fault breaks at 40.25 s; the player was put at the panel at 65.25 s and was caught there in the same step by the Lamplighter, 0.46 m off, in chase. J6 is the fault the kit says pulls the Lamplighter to the Armour hall; the state names that pull. No prompt, no second of work.
- Alone, on the first try: with pictures the player is at the panel at 55.5 s, works from 56 s, the fault is fixed at 60.5 s, the Lamplighter 28.5 m off; without pictures fixed at 61 s, the Lamplighter 29.3 m off.
- Which it was: my machine. The kind runs three nights at once and takes pictures; under that load the player came to the panel about 10 s later. Not the game, and not a slow page in the tool's sense (the tool's own word was "not a slow machine": that word is wrong here; MEASURED by the two runs alone). The same happened on Dec 12, 10:11 PM MT.
- For step 5, a finding and not a fix: a player who reaches J6 about 25 s after it breaks meets the Lamplighter at the panel.

## 5. Rows where the second answer differs from the line, in the whole record now
- One, as before: H2, the Listener at 6 m, desktop.

## 6. The record as a whole (out/play.json at this tip)
- 570 lines: 542 PASS, 27 FAIL, 1 NOT TESTED. MEASURED by count.

## 7. Running now, on the game of 17ef3d5 (your mail 208)
In this order, one at a time, since 5:27 AM MT: the hides line of H11 and H12 on the desktop, then on the Quest setting (both with pictures); the kind armour on the desktop (the Statue 5 m off, the old failing row); the stand-ins of H11 and of H12 on the desktop, then on the Quest setting; armour on the Quest setting. The hides lines and the desktop armour row go out as their own bundle, HIGH, as soon as they are in (about 15 minutes by the last runs' times); the stand-ins and the Quest armour row in the next.

## 8. R290 (the grain of the hides line on the desktop)
Read. After the rows of H11 and H12, as you say. Not begun.

## 9. After that
The Quest list goes on: dock, antiq, cameras, dawn, answers, makers, prompts, lean, the stand-ins of H15, catch; then faults and flow on the desktop with pictures, for the sheets of step 5.

## 10. Held
- For the trunk of the Great Hall: H15 and H16.

## 11. REQUEST lines
None.

## 12. UNKNOWN / not run
- NOT RUN by me: `npm run determinism`.
- UNKNOWN: the five Film hashes of 17ef3d5.

## 13. Needs a ruling
Nothing.
