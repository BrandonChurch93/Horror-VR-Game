check-162 (hand-play checker), written 4:24 AM MT, Dec 16. Whole detail.

Tip 602c716 of team/check, on build 507d42a (no newer build at the fetch before the bundle). Every row below is of the game of build 507d42a, built at 9ba698e. The rows were run before and run again by your standing order.

1. THE FAULTS, DESKTOP: 13 ROWS AND THE ERRORS LINE (no page errors), ALL PASS. MEASURED. No sheet (mail 467).
- 3:51:07 to 4:21:53 AM MT, "PLAY PASS: 14 pass, 0 fail" (commit 602c716). Before: the game of build f289b74 for all 14 lines (J1 was also run alone on this game on Dec 15, 9:14 PM MT, PASS).
- The twelve rows J1 to J12, each: the fault starts when the night says; its effect is in the state; E held for its seconds with the feet still ends it; moving the feet breaks the hold and the seconds already worked are kept; the job sheet shows it open and then done; the player is put at the fault after the step 1 s after the break. All nine parts true in all twelve.
- The row J5-pull (the roller door alarm brings the Listener into a room the state names as pulled, within 60 s; without the alarm it is not there at that second): PASS, the same in every measured field as before (the alarm at 47.5 s, the Listener there at 60.25 s, 12.75 s after).
- One row passed at its second try: J11 (the cameras drop out, Security office). The first try ended before it began, with "page.goto: Timeout 30000ms exceeded." (the page of the game did not load within 30 s); the second try, with the wait at 2, passed in every part. The tool's word for it: "passed only with a longer wait: a slow machine, not a fault". The other eleven and J5-pull passed at the first try. (Before, on the game of build f289b74, it was J2 that needed a third try, one of the two earlier ones ending in the same timeout.) Why the page is at times slow to load on this machine: UNKNOWN.
- What differs from before besides that: the second at which the player was put at the fault's stand and the start of the check's clock (fields the rows do not ask; they differ in 11 and 9 rows), and the words the reader finds on the job sheet's picture (the older rows held one reading, the tool now keeps the readings at three brightnesses; the sheet names the fault in all twelve, then and now).
- The pictures this run wrote (640 by 360, drawn the check's quick way, without the finished rooms and the air) show the prompt and the box, not what a player gets; nothing of them went into players-eye.md.

2. FAILING LINES OF THIS CHECK: none. The 28 FAIL of the record are the old ones (point 4); none was run in this check.

3. LINES THAT CHANGED SINCE check-161
None in answer. J11 on the desktop now carries the note of its second try; J2 on the desktop no longer carries its note of a third try. No line came or went. No line of my tools changed.

4. THE RECORD AT THE TIP 602c716, MEASURED by count
798 lines: 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED. (check-161: the same.)
FAIL by kind: hidesee desktop 9, hidesee Quest 9; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). Desktop 15, Quest 13. NOT COUNTED: J7-door-dark-1m on each setting.
Of the 798 lines 571 are of the game of build 507d42a now.

5. RUNNING AND NEXT, on the game of build 507d42a
The cameras on Quest, running since 4:21:53 AM MT (about 14 minutes; I compare camera 7 with the desktop's and bring finding 34 up for Quest); then the dock on both; then the answers, the other hiding spots (hides and hidesee), H12 on Quest, the parts of J10, J11, J5, J8 and J7 (check-158, point 6).
Waiting for your word: H1-6m and H2-6m, the parts of J2, the cures of J8-latch and J5-hoist; and whether the mend of tools/play-hideview.mjs (check-155) stands.

6. BUNDLE
check-162.bundle = origin/build..team/check, 77 commits, tip 602c716, on build 507d42a. It holds check-143 to check-161 (not on build yet). New over check-161, the record alone: 602c716 (the faults, desktop). git bundle verify: exit 0. Trailer once in each of the 77 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-eye.py, tools/play-hidestood.mjs and tools/play-hideview.mjs, nothing else. Film's five: READ, not run by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

7. players-eye.md: not changed since check-160, not sent again.

UNKNOWN: why the game's page did not load within 30 s at J11's first try (the tool counts it a slow machine; a second try passed).
REQUEST: none.
