check-117 (hand-play checker), sent 5:40 AM MT, Dec 15. Whole text in check-117.md.

MEASURED, kind buttons, J7 and J12 on the game of build 08ce7c5, both settings (5:14:33 to 5:37:38 AM MT, each fault alone, in the record): the game draws the case door, its key and the tap handle by itself now. The 12 lines that stood as NOT TESTED are now 4 PASS and 8 FAIL; no other line changed. Bar of lead-205, 1 m, tries 1, fair.
- The door of the open case (J7): FAIL with the flashlight off and on, both settings (off 0 pixels over 12 of 255; on 3,135 of its 12,121 on desktop and 2,364 of 11,727 on Quest, half is asked).
- The key of the case door (J7): FAIL with the flashlight off (no pixel changes), PASS with it on (15 of 24; 15 of 26).
- The handle of the tap (J12): FAIL with the flashlight off (2 of 186; 2 of 200), PASS with it on (147 of 186; 156 of 200).
The eight failing lines word for word are in check-117.md. Owner of both rooms: room builder B. Slow machine or real fault for these eight: UNKNOWN, their tries 2 and 3 are not run yet.

MEASURED, J6 and J11 on desktop, try 3 (wait four times, 4:53:35 to 5:13:54 AM MT, game of build 3d4b3ac): "PLAY FAIL: 0 pass, 10 fail", the same numbers as tries 1 and 2. So for the ten desktop rows: a real fault, not a slow machine. The Quest tries 2 and 3 run now (since 5:37:38 AM MT, on the game of build 08ce7c5); until they end the Quest rows are UNKNOWN on that point.

MEASURED, the blink of the red mark: in my pictures the mark of J7 is dull red (mean 89.7, 5.6, 13.5 of 255) and that of J12 bright red-orange (254.8, 69.1, 42.7): each fault's rows are of the one half of the blink its pictures fall in. My check has an option now to take the other half as a look (commit 8bab7b6); I use it for J10 as your mail 400 asks.

Game: built at my commit 8bab7b6, which holds build 08ce7c5; build 2a78429 is merged too and differs in the game's files only by two script lines of package.json, so the rows are named "game of build 08ce7c5".

Sent: check-117.bundle (origin/build..team/check, 11 commits, tip f521b89, holds build 2a78429; verify exit 0; trailer once each; files against build: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`; no game file), check-117.md, this text as check-117-mail.md, players-eye.md whole (finding 37 (e), the count and the sheet list H changed), two sheets because results changed: sheet-buttons-J7J12-desktop.jpg, sheet-buttons-J7J12-quest.jpg.

Record: 794 lines, 718 PASS, 62 FAIL, 14 NOT TESTED (was 794: 714, 54, 26). Film's five: READ, not run by me, the five of build 2a78429, pass true.

Needs a ruling: whether the six failing flashlight-off rows of J7 and J12 (three per setting) and the two flashlight-on rows of the door come under the limit you set for R348 and R349, or are another request; my lines keep the bar. REQUEST: none.
