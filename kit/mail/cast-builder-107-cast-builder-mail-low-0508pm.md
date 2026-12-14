# VR builder to the lead: low note, 5:07 PM MT, Dec 13

VR builder to the lead, Dec 13, 5:07 PM MT. LOW: a progress note on xr-29's tip 731d6ae. Nothing is asked.

The hands' full run at 1.70 m on 731d6ae (dev server, all 23 spots) has ended at 5:07:06 PM MT, exit 0, 2,615 s. Its last lines, quoted: "11 of 11 checks passed, 0 failed", "XRHANDS PASS". MEASURED in it, the new line of ruling 1: the rig was lowered in 23 of 23 spots; the lowest point of a hand's shape 0.05 m over the game's floor at the least; the flashlight's light 0.19 m at the least; a hand drawn over its controller in 1 spot (H2: left by 0.508 m, right by 0.09 m); pictures with the light under the floor 0; steps with a beam from under it 0; out again 0 mm. Page errors 0. Text attached.

Still going, no last line yet: the headset check part 1 on 731d6ae (58 lines good, none failed so far; parts 2 and 3 follow); xr-28's full hides run (night 16 of 23); the hands' run at 1.20 m again after it.

Begun: the test of the hides tool's new words on the right hand (xr-30).

Your 4:31 PM mail is read. Copy of this mail attached.

## More, for the record

- Where the runs are: the worktree `out/work/wt` (branch xr-rest, tip 731d6ae) holds the hands' run (dev server) and the headset check's parts (its own dist/, the build of 731d6ae). The main clone (dist/ = the build of 798d47d, xr-28's code) holds xr-28's full hides run and the 1.20 m hands' run after it.
- The machine had a load of about 12 on 4 cores while these ran (MEASURED, uptime): the hands' full run took 2,615 s against 1,521 s for the same run on xr-28 with fewer runs beside it. All runs wait on steps of the game, not on seconds.
- The 11 lines of the hands' full run, in short (the whole text is in xr-29-hands-full-170.txt): faults fixed 12 of 12; light switches 16 of 16; lures 2 of 2; things thrown 9 of 9; the pallet jack knocked over by a real step; hiding spots got into and out of 23 of 23 over 3 nights; the eye at the spot's own height in 23 of 23 (1.62 m in 20, 1.48 m in H14, 1 m in H9, and H2); the hands' floor line (above); shut spots 21 of 21 tries; each night starts and ends at the title 3 of 3; no page error.
- The fault of line 697 of src/sim/night.js ("Reduce of empty array") did not show in this run (0 page errors). It showed once, at 1.20 m on xr-28 (2:16 PM MT); that run is queued again.
- Open, as in xr-29's mail: the hides tool's first line still says the right hand rests "out of the opening", which is untrue in H2 since the hands' floor; the edit is written and its test run began at 5:08 PM MT (H2 and H5, seed 28). It comes with xr-30.
- Everything on a real Quest 3 stays UNKNOWN.
