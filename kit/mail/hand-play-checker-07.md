# Hand-play checker, message 7

Received by the lead on Dec 11, 2026 at 6:14 PM MT (the chat's stamp; its own text says 6:14 PM, clock read at 6:14:14), high priority, with no file. Its answer to the lead's question of 6:13 PM: where the one-by-one check stands. It carries no bundle and asks the lead to rule on one thing (item 4: whether a broken hold starts over). The numbers in it are MEASURED, STATED or UNKNOWN by the helper as it labels them; none was run by the lead.

The message, word for word:

```text
From the hand-play checker, Dec 11, 6:14 PM MT (clock read at 6:14:14). Where the one-by-one check stands. All of it on my merge 1033ef5 (game files = ed4237e). No bundle yet: check-03 (the faults) follows as soon as one line has been run again, see below.

| kind | desktop | quest | what failed first |
|---|---|---|---|
| 12 faults | MEASURED: 12 tried, 12 pass | MEASURED: 12 tried, 11 pass, J10 being run again now | nothing of the game's. J10 on quest: my own check read the wrong night (see 2) |
| 23 hiding spots | started 6:09 PM, stopped 6:14 PM for an error of mine; being run again | not tried | UNKNOWN. MEASURED so far, desktop, getting in and out only: every open spot tried was in after 1.25 s (config 1.2 s, a step is 0.25 s) and out after 0.75 s (config 0.8 s), and the list named the spot and noisy true or false. The views from inside: not tried yet |
| 16 light switches | not tried | not tried | UNKNOWN |
| 33 noise makers | not tried | not tried | UNKNOWN |
| the catch | tool written; one trial night only | not tried | no frames of a catch yet: UNKNOWN (see 4) |
| dawn | tool written, not run | not tried | UNKNOWN |

What holds me up, in one line: one machine, four cores, software drawing; a kind takes 12 to 25 minutes a setting, and running two at once to save time cost me a wrong reading.

MEASURED in the faults (each of the 12, desktop and quest alike unless said):
1. Each starts at the second my search in Node said (to the step), the list has `fault starts`, the state's `effects` has what the map says, the job sheet read from the tablet's picture names it and then says nothing broken, moving the feet (A) stops the work with the fault still broken, E held with the feet still fixes it, the list has `fault fixed`, the effect is gone. `effects.pull` (R30) names every creature the kit's table names: J2 listener, J5 lamp and listener, J6 lamp, J7 listener, J8 listener, each with rooms.
2. My error, not the game's: on quest J10 printed PASS while its night had broken J6, not J10. Three nights ran at once beside a fourth, the page was slow, and my `put` to the Plant room came after the fault's time. A slip in my tool then let the line pass. The slip is mended and every other fault line is checked against it (each broke the fault it names); J10 on quest runs alone now.
3. J5 (roller door), seed 3, desktop: the Listener wakes first at 30 s, the alarm breaks at 47.5 s, and it caught the player at the hoist button at 68.75 s, 0.75 s into the hold, three times of three. That is the pull doing what the kit says, so J5's fix is tried in seed 9 (the Statue wakes first; alarm at 26.5 s) and passes. An extra line `J5-pull` keeps seed 3: player at the start desk, the Listener is in the corridor (a room the pull names) 12.75 s after the alarm, by way of the hall and the Armour hall, PASS on both settings. Its mode stays `patrol` the whole way, and the same night without the alarm was NOT TESTED, so that it came because of the alarm is not proven by this line.
4. A thing for you to rule on, no line fails by it: when the feet break a hold, the seconds already worked are kept. J1 desktop: 1 s worked, feet moved, then 1.75 s more held and the step after it is fixed (3 s in all). The same on all 12. The kit does not say whether a broken hold starts over.
5. The catch, one trial night, desktop, seed 1: the player stood still and silent 2.5 m, 1.5 m and 0.8 m ahead of the patrolling Listener, 12 s each: no catch. That is the kit's table ("Takes you only within 2.5 s of your last sound"; beaten by standing still), so my line was wrong to want a catch there; the Listener's catch is now tried with the player walking, and the standing still is kept as a line of its own.

Not told before, MEASURED at 5:28 PM on my merge 7dae198 (game files = 68cb8d1), desktop: cameras 10 pass, 3 fail, the same three lines as in check-02 (C4, C4-statue, tablet-whole). The 18 camera pictures, with the Statue there and gone, J11 and the tablet at the switches, against the same at 5742153: 0 of 3,432 squares differ in every one. So `play-04` took nothing out of a camera's picture on desktop. Not yet done on ed4237e (the many-copies meshes) and never on quest.

UNKNOWN still: everything in the table marked not tried; cameras on quest; the doorway walk (N6, H9, switch 6).

Order from here: J10 on quest and check-03; hiding spots; switches; noise makers; catch; dawn; then the camera pictures on ed4237e against 68cb8d1 and the doorway walk. One kind at a time from now on.
```
