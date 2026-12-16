check-175 (hand-play checker), sent 12:18 PM MT, Dec 16. Whole detail in check-175.md. High: a changed bundle: the desktop half of the focused set of your mails 501 and 507, and the slow-case exercise. Horror VR Game.

1. Slow-case exercise for the mend of check-155 (MEASURED, desktop, game of build 507d42a, three looks not in the record, 11:11 to 11:24 AM MT; sheet attached):
- The state read late (28 s after "back", light already out): both spots still counted by the picture, "back" equal to "as it is" to 0.2 and 0.26 of 255, clear rows 116.1 and 87.5; dim PASS, band PASS. The lit, inside state taken from the picture is valid.
- The light out before "back" (H4): "back" dark (10.8 where 116.1), differs by 133.2; not counted in three tries; dim FAIL, band FAIL. Real darkness stays a failure.
- The light out before every picture (H4 alone): two equal dark pictures, the state says light out: not counted; dim NOT TESTED, band NOT TESTED. Never a pass.
- Not exercised on Quest: UNVERIFIED there.

2. Focused set, desktop setting, game of build cc2004d (build's tip ce7438b has the same game files):
- H1 (hidesee): 4 PASS, errors line PASS. H1-6m went FAIL to PASS: 68 squares by 35.2, strongest twelve 70.9 (before, build 88e4839: 3 by 23.2, 11.8), same place. Sheet attached. H1-3m 240 by 27.3 (before 145 by 20.4).
- A line change to tell: H1-lamplighter-6m and H1-listener-6m left the record. The tool asks the stand-ins at 6 m only where the Statue fails there (your ruling of Dec 12). Both were PASS on build 88e4839 (25 by 37.1; 15 by 37.5); not measured on this game.
- H2 (hidesee): 5 PASS, 1 FAIL, errors line PASS. H2-6m still FAIL: 4 squares by 19, strongest twelve 10.8 (before 4 by 19.1, 10.9). Old FAIL, same numbers, no tries.
- J2 handset (buttons, new rows): 2 FAIL. Flashlight off: 0 of 571 own pixels over 12 of 255 (it 8.1, behind it 10.7); dim half 0 of 566. Flashlight on: 169 of 571 by 41.5 where 286 are wanted; dim half 168 of 566 by 42. From the fault's stand (0.6 m): 23 of 1290 off and on, NOT made out. Sheet attached.
- J3 reset and dial (buttons, new rows): 2 PASS, 2 FAIL. Flashlight off: reset 0 of 103, dial 0 of 148 (dim half 0 of 104, 0 of 146): FAIL. Flashlight on: reset 97 of 103 by 44, dial 115 of 148 by 40.6: PASS. From the stand (0.75 m): off 0 of 299 and 0 of 478; on 250 of 299 by 24.8 and 331 of 478 by 21.9, made out. Sheet attached.

Failing lines word for word:
- "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)"
- "J2, Staff room, desktop setting: the fault on (The phone keeps ringing), flashlight off, the room as the night leaves it, the player 1 m in front of the handset of the phone, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- "J2, Staff room, desktop setting: the fault on (The phone keeps ringing), flashlight on, the room as the night leaves it, the player 1 m in front of the handset of the phone, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- "J3, Workshop, desktop setting: the fault on (The climate alarm goes off), flashlight off, the room as the night leaves it, the player 1 m in front of the reset of the control box, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- "J3, Workshop, desktop setting: the fault on (The climate alarm goes off), flashlight off, the room as the night leaves it, the player 1 m in front of the dial of the control box, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"

Needs your eye:
- The handset's own box lies 0.25 m behind its place's origin and 0.1 m higher (MEASURED, data/props.json). My rows stand 1 m in front of the origin and look at it, as for every part; so the eyes were 1.33 m from the handset and aimed under it, and the flashlight's pool covered only its lower part. I kept the rule for the record's rows and added a look beside it, --aim box (never a line of the record), which is queued. The flashlight-off row does not hang on the aim. If you want the rows of this part to go by its box, say so.
- Tries 2 and 3 of the four new failing rows are running; slow machine or real fault is NOT YET SAID.
- One run thrown away: the first go of J3 stood still (no picture 16 minutes after its start, load 0.00, the game's page gone); ended by me at 12:02:06 PM, run again. Cause UNKNOWN.

Counts. Tied to the game of build 507d42a, unchanged: 798 lines, 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED. The record at tip ad3e72c: 802 lines, 769 PASS, 31 FAIL (hidesee 17, leaves 7, buttons 7), 0 NOT TESTED, 2 NOT COUNTED: 17 lines of the game of build cc2004d (desktop H1, H2, J2, J3 and hidesee's errors line), 12 of build 5d5c694 (Quest H1, H2, not yet run; H1-6m and H2-6m stay FAIL there), 773 of build 507d42a.

Tool lines changed: play-hideview.mjs (--slow, insideAt, clearRowsMean, inside asked at "back"); play.mjs (--slow and --aim refused without --to); play-buttons.mjs (three parts, default list with J2 and J3, look --aim box); play-eye.py (the map of builds). The bars are unchanged.

Sent: check-175.bundle (origin/build..team/check, 10 commits, tip ad3e72c, on build ce7438b; verify exit 0; trailer once in each; trial merge clean), check-175.md, this text as check-175-mail.md, 4 pictures: sheet-hideview-slow-H4-desktop-507d42a.jpg, sheet-two-H1-6m-desktop-cc2004d.jpg, sheet-buttons-J2-desktop-cc2004d.jpg, sheet-buttons-J3-desktop-cc2004d.jpg. No sheet of H2-6m (old FAIL, same numbers; four pictures at most). Film's five: READ, the same file as build's; not run by me.

UNKNOWN: the tries' verdicts; the handset with the eyes on it; what stopped J3's first go; all of Quest and D3 on this game (not yet run); the mend of check-155 on Quest's slow case.

Running, one at a time: tries of J2, the look of J2, tries of J3, D3 on the desktop, then H1, H2, J2, J3, D3 on Quest. check-176 when that is done; then I stop and wait for the next fold. Your mail 526 is read and noted for then. REQUEST: none.
