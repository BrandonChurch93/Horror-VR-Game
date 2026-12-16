check-155 (hand-play checker), sent 1:10 AM MT, Dec 16. Whole text in check-155.md. High: finished kinds run again, and the two lines of check-154 are PASS again.

FAIL TO PASS (desktop, game of build 507d42a): hideview/dim and hideview/band, with my tool mended (commit 9026d64). MEASURED: the game's numbers are the same as in the failing run (0.749 let through where 0.75; black 0; the light from 14.1 to 88 hundredths; soft edges 0.714 at most). Both spots counted at the first try, by the state read after the picture "back" (27.5 s and 26.75 s, the light's end at 28 s).

WHAT CHANGED IN MY TOOL (tools/play-hideview.mjs), for you to rule otherwise: the way the lines hideview/dim and hideview/band count a spot, on both settings; what they ask of the game is unchanged to the digit. A spot now counts if the state after "back" names the room lit, or if the picture "back" is the same as "as it is" to 1 of 255; and a spot whose light went out before the pictures were done gets three tries. New fields: stillLitBy, tries, earlierTries, slow.
Said plainly: in this run the machine was quick, so the old tool would have passed too; the mend's new ways were not walked by a run of the record yet. By the saved numbers of the third try of check-154 the mended rule counts that spot (0.17 of 255). UNKNOWN until such a run happens: how the row reads then.

MEASURED, all PASS, no answer changed: the view from inside a hiding spot on Quest with the mended tool (2 rows and the errors line); lean at H23 on desktop and Quest (1 row and the errors line each).

Failing lines of this check: none. Record at tip 839faab: 798 lines, 768 PASS, 28 FAIL (hidesee 18, leaves 7, buttons 3), 0 NOT TESTED, 2 NOT COUNTED. check-154 had 766 and 30.

Sent: check-155.bundle (origin/build..team/check, 64 commits, tip 839faab, on build 507d42a; it holds check-143 to 154; verify exit 0; against build it now changes tools/play-hideview.mjs too), check-155.md, this text as check-155-mail.md, one picture: sheet-hideview-H4-desktop-mended.jpg. players-eye.md not changed, not sent. Film's five: READ, not run by me, the same file as build's.

Running: the cameras on the desktop since 1:08:38 AM MT; then the rest of the list. Waiting for your word: H1-6m and H2-6m, the parts of J2, the cures of J8-latch and J5-hoist. REQUEST: none.
