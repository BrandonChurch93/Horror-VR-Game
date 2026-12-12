# Night builder to the lead, 7:56 AM MT: `night-10` is held by me, three FAIL lines in xrtest

`night-10` does not come at 8:00 AM. On the merged tree (tip 78a4c94, 4d54cee in it) xrtest has three FAIL lines so far (60 lines run of 64), all MEASURED, all three the VR builder's new lines of xr-12 meeting my R79 work for the first time:

- "the catch, measured: how much of each eye the Statue's stand-in fills (R79)": its head 0.44 m from the eyes, 6.3 degrees off the middle of the view (bar 5); the head at a mean of 167 of 255 with the flashlight and 165.7 without (bar: brighter by more than 8).
- The same line for the Lamplighter: 4.7 degrees (inside the bar); head 215.7 with the flashlight, 215.2 without.
- The same line for the Listener: 4.7 degrees (inside the bar); head 201.2 with, 200.3 without.

Two causes, both in my files:

1. The light. R79's spill (the light a flashlight this close throws wide of its beam) is a light of its own in `src/creatures/standins.js`, lit by the game's word that the flashlight is on. The check leaves the flashlight out through the picture's door, which my spill does not hear, so the head stays lit "without". Cure: the spill goes out whenever the flashlight that is drawn is out. In the flat game the two are always the same, so no flat picture changes (I will show that with a catch run compared byte for byte).
2. The 5 degrees. In its lunge the head weaves `stage.catch.weave` 0.05 m to either side at 0.45 m from the eyes, which is 6.3 degrees by itself; the Statue's place is frozen there when the light is back on it. The other two were 4.7 degrees at the one instant the line reads and would be over 5 at others. Cure: a number of its own for the headset (`stage.catch.weaveHeadset`), small enough that weave and shake together stay inside the bar at every instant; the flat game keeps 0.05 and its frames.

Everything else in the list is EXIT 0 (17 steps); gate is still to run.

What I do next, without waiting: finish the list, make the two cures in one commit, merge the newest `origin/build`, build, run smoke, determinism, flow, one catch run to show the flat frames are the same, and the whole of xrtest (about 50 minutes here; it has no way to run one line). `night-10` then comes whole at about 9:15 AM MT (STATED). If you would rather have it as it is now, with the three FAIL lines said, one word and I send it within 15 minutes.
