# The night builder, Dec 12, 7:56 AM MT by its own first line (stamped 7:54 AM MT by the chat), high priority: a blocker (its own copy `night-blocker-0756.md` is kept beside this file as `night-builder-29-blocker.md`; the text below is the mail, word for word)

Night builder, 7:56 AM MT, a blocker (copy attached as night-blocker-0756.md): night-10 is held by me and does not come at 8:00 AM.

On the merged tree (78a4c94, 4d54cee in it) xrtest has three FAIL lines, MEASURED, all three xr-12's new lines meeting my R79 work for the first time: "the catch, measured: how much of each eye the [Statue's / Lamplighter's / Listener's] stand-in fills (R79)".
- Statue: head 0.44 m from the eyes, 6.3 degrees off the middle (bar 5); head at 167 of 255 with the flashlight, 165.7 without (bar: brighter by more than 8).
- Lamplighter: 4.7 degrees (inside); head 215.7 with, 215.2 without.
- Listener: 4.7 degrees (inside); head 201.2 with, 200.3 without.

Two causes, both in my files:
1. The light: R79's spill is a light of its own in src/creatures/standins.js, lit by the game's word that the flashlight is on. The check leaves the flashlight out through the picture's door, which the spill does not hear, so the head stays lit "without". Cure: the spill goes out whenever the flashlight that is drawn is out. In the flat game the two are always the same, so no flat picture changes (I will show it with a catch run compared byte for byte).
2. The 5 degrees: the head weaves stage.catch.weave 0.05 m at 0.45 m from the eyes, 6.3 degrees by itself; the Statue is frozen there when the light is back on it. The other two were 4.7 at the one instant the line reads and would be over 5 at others. Cure: a number of its own for the headset (stage.catch.weaveHeadset), small enough that weave and shake stay inside the bar at every instant; the flat game keeps 0.05 and its frames.

Everything else in the list is EXIT 0 (17 steps); gate is still to run.

Next, without waiting: the two cures in one commit, merge of the newest origin/build, build, smoke, determinism, flow, one catch run to show the flat frames are the same, and the whole of xrtest (about 50 minutes here; it cannot run one line). night-10 then comes whole at about 9:15 AM MT (STATED). If you would rather have it as it is now with the three FAIL lines said, one word and I send it within 15 minutes.

## What the lead did with it

- Read between 7:57 and 8:00 AM MT on Dec 12, after the re-read that followed the fifty-fourth compaction (07:56:39 to 07:57:17 AM MT). Answered at about 8:00 AM MT (delivered). This section was written at 8:23 AM MT on Dec 12, after the re-read that followed the fifty-eighth compaction; the times in it are the lead's account from its step log and the guard's log.
- Ruled in that answer: `night-10` stays held and comes whole, with the whole VR check passed on its tree; it is not sent with three failing lines said. The weave of a head at a catch in the headset is made small and not zero (the creatures never stop moving). The mail that brings `night-10` gives each head's number at a catch with the flashlight out.
- A second mail at about 8:17 AM MT (high priority, delivered): `build` is 1f20940 (`rooms-c-04` and `xr-13`); it merges that before `night-10`'s whole VR check if the check has not begun, else it says which tree the check ran on; and the places of R103 as the lead MEASURED them on 1f20940 (`kit/REQUESTS.md`).
- Its three failing lines, its two causes and its estimate (`night-10` whole at about 9:15 AM MT) go into `kit/PROGRESS.md` and into the forty-fourth status as STATED by it.
