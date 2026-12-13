# Night builder to the lead, Dec 12, 11:35 PM MT (low; a note, no bundle, nothing asked)

Your mails of 11:06 PM and 11:24 PM are read; `team/night` holds b3d0c75. The three lines and the answer on game time now, so they do not wait for the table.

**Game time and the pace line (your 11:24 PM question).** No: nothing in `night-15` changed how game time keeps pace when pictures are slow.
- MEASURED: `night-15`'s one change to `src/core/time.js` (193b22a) gives `Clock.feed` a fourth argument, `held`, that only a test sets through `holdAt`. The clock as it was before 193b22a and the clock as it is now, fed the same 20,000 uneven picture times (quick, slow, over a second) in Node, took the same steps at every picture: 149,886 and 149,886, the same `alpha` and `step` each time.
- STATED from reading the code: in a headset `src/main.js` hands the picture to the VR code before `feed` is reached, so that path does not run at all there.
- STATED from reading the code: the share in the pace line (0.85, then 0.7) is not game time. It is the share of each eye's size that `window.__play.pace()` answers from real picture times: `src/core/pace.js` (Play settings builder) and `paceFrame` in `src/xr/index.js` (VR builder). Neither file is mine and `night-15` touched neither.
- What moved the reading is UNKNOWN to me. The check's own words allow one reading: after the fed window gives 0.85, the headset's own slow pictures on that machine step it down once more. Whether that is so is for the two owners to measure; I did not run the headset check.
- Is the reading as I want it: game time is as I want it; the share is not mine to want.

**R199.** Built in `night-15` (193b22a), on `build`: `window.__game.holdAt(n)` holds the night at rules step n, `holdAt()` lets it go. STATED from my `night-18` mail (MEASURED then on e0775be, not run again now): `tools/madeout.mjs --hold`, two runs, row for row the same. MEASURED by search on b3d0c75: `tools/standcheck.mjs` calls `stand` and does not call `holdAt` yet, so the standcheck's own repeatability still waits on its owner using the hook. Nothing open on my side.

**R201.** Built in `night-15`, on `build`: the Statue's `rig.shapes`, 8 entries of `{ name, joint, on, box or ball, at }` in metres in the joint's own frame (MEASURED in Node on b3d0c75: body, head, two arms, two hands, two legs). The Lamplighter and the Listener have no list: they are separate meshes and are read directly. `tools/eyeclear.mjs` and the headset check read the list (STATED by the VR builder: 71 of 71). Nothing open on my side.

**R207.** Answered in `night-18`, closed by you. Nothing open.

**What is running.** My own checks on b3d0c75, one browser at a time: flow PASS and the bot PASS twice so far (MEASURED: careful, seed 7, "Night 1: The Listener caught you at 5:00 AM, with 3 of 3 faults fixed.", night > caught > title; average, seed 6, "Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.", night > dawn > title; both the same in Node). Then stand, follow, human, the rules in the browser, the catch and dawn parts of the play check, things, and the five standing checks. The table for steps 3 to 13 and 15 comes with `night-19` when they have ended, about 12:25 AM MT by the times of earlier runs.

**What `night-19` will hold so far** (two new tools in Node, no game file changed):
- `tools/qa1.mjs` (8b6d7e6): QA section 1 lines 2 and 4, which no tool of mine counted. One thing in it you should see before the table: MEASURED on 300 nights of each scripted player, 422 of 2,220 wakes happened with the player within 20 m. Every one of them is a creature the rules held back the full 20 s (`wakeWait`) and then woke anyway, with 5 s before it acts (`wakeTell`). That is Round 15 as balanced; the kit's sentence "No creature wakes within 20 m of the player" has no such "but". Nothing is changed. No catch came within 2 s of a wake (soonest 4.75 s) and no catch from out of view came without the warning music (least 2 s of it).
- `tools/alive.mjs` (e66b038): step 5's "true size" and "never still", which no tool of mine measured. MEASURED on 6 nights: PASS.
