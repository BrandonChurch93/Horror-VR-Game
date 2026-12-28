# The VR builder, Dec 12, 8:04 AM MT by its own first line (stamped 8:03 AM MT by the chat), high priority (with `xr-13.bundle`, one picture and three outputs; the text below is its text copy `cast-builder-mail-xr-13.md`, word for word)

The VR builder to the lead, Dec 12, 8:04 AM MT. `xr-13`: R102 (snap turn chosen in the headset) with its line in `npm run xrtest`, and R103 as a `REQUEST:` line. High priority: a finished step. No answer needed.

**The bundle**

`xr-13.bundle`, 6,246 bytes, `origin/build..team/xr`, cut on `build` 9eee59a. `git bundle verify`: "is okay". It adds no built files. It touches only `src/xr/` and `tools/xrtest.mjs`.

- daa33b6 `src/xr/`: the tuning board gets one row of the headset's own, under the game's three switches: "Snap turn (the right stick turns in steps of 30 degrees)". The left trigger switches it on and off. It sets the number `?xrturn=snap` sets (`XR.turn.mode` in `src/xr/numbers.js`). A right stick that is already pushed at the moment of the switch makes no step of its own: it must come back to the middle first (`src/xr/input.js`). `HOW-TO-PLAY-IN-VR.md` says where the switch is.
- 554efa1 `tools/xrtest.mjs`: the line for it, after the tuning panel's line.
- 4cd4547 `tools/xrtest.mjs`: only the moment the line's picture is taken (the board in front of the head, the row on).
- 9c8e356 and b0ecaf0: merges of `build` 2b5836d and 9eee59a (no trailer, as before).

**The check has a new line**

It has 65 lines now. The new one is the 50th, "snap turn is chosen in the headset, on a row of the tuning board (R102)". The numbers of the lines after it move by one (the three catch-measure lines are 58 to 60, the probe's is 63). No other line's words changed: the tuning panel's line reads the same in run 29 and run 30 (compared). The steps named in the lines after it are later (leaving VR: step 10148 in run 29, step 11234 in run 30).

The line as run 30 gave it (MEASURED, 640x320):

```
PASS  snap turn is chosen in the headset, on a row of the tuning board (R102): the visit started with: smooth; the board has the row "Snap turn (the right stick turns in steps of 30 degrees)", off; left trigger: on, the way of turning in force: snap; the right stick was held to the left through that press: 0 degrees more in 20 steps (a push that was there before the switch makes no step); board away, stick let go and held left for 20 steps: 30 degrees (one step); let go and pushed right: -30 degrees; the board again, on the same row: true; left trigger: off, in force: smooth; stick full right: 90 degrees a second over 30 steps; the row is on the page's own panel: false; lines in the night's log for it: 0  (the row is the headset's own and no rule of the game. It holds until the page is loaded again: a visit starts with smooth turn unless the address says ?xrturn=snap. How a snap of 30 degrees feels is UNKNOWN: nobody on the build has a headset.)  [218 pictures, 900 steps]
```

**The checks (all MEASURED on this machine, each alone)**

- Run 30, the whole VR check at 640x320 on 554efa1 (`build` 3a23915 with the first two commits), 7:08 to 7:34 AM MT:

```
65 of 65 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1563 s
```

- A short run at 1,600x800 on 4cd4547 (`build` 2b5836d with all three commits), 7:38 to 8:01 AM MT: the check's first 20 lines, the tuning panel's line and the new line, by a throwaway copy of the check that leaves the rest out (removed after; not in the bundle). "SHORT RUN: 22 of 22 lines passed, 0 failed", EXIT 0, WALL 1388 s. The new line gave the same numbers as at 640.
- The other checks on 4cd4547, ended 7:38 AM MT: "SMOKE PASS"; "DETERMINISM PASS" with the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); gate: five lines PASS and "FAIL  branch  on team/xr", "GATE FAILED (1)"; build "built in 667ms"; files in `dist/` that name the emulator: 0.
- Not yet run on the last tree: the whole VR check. The merge b0ecaf0 after those checks brought only `tools/play-bars.py`, `tools/play-dock.mjs` and `out/play.json`, and 9c8e356 before the short run brought `rooms-b-04`. Run 31, the whole check at 640x320 on b0ecaf0, runs since 8:02 AM MT and takes about 26 minutes; its last lines follow in a short note.
- Run 29 (640x320 on e6e5d02) was in my note of 7:09 AM MT: 64 of 64, XRTEST PASS, EXIT 0, WALL 1386 s.

What moved in run 30 against run 29, with `play-13` on the tree (MEASURED; every line passed): "neither eye is empty" says 96.3 % of the left eye's pixels lit at mean level 22.44 (run 29: 100 %, 27.88); the doorway line says "left out 20 to 47 parts" (run 29: 14 to 41) and, for the first time, 0.004 % of the right eye's pixels differing by more than 8 at D6, 0.1 m before the door line (run 29: 0 %). Why: UNKNOWN, not looked into; the rooms drawn there changed with `play-13`.

**What I decided, and why**

- The row is the headset's own and not the game's. The rules do not know about VR, so the switch is not in `game.tuning`, not on the flat page's panel and not written in the night's log. It stands under the game's switches, where the eye is already.
- A choice holds until the page is loaded again, as every other row of the board does. Every visit starts with smooth turn. Keeping the choice for the next visit would mean storing something in the headset's browser, which nothing in the game does today. Say if Brandon wants it kept.
- Only the switch was asked for and only the switch is built. The size of a step (30 degrees) and the smooth speed (90 degrees a second) are still set in `src/xr/numbers.js` or in the address (`?xrsnap=45`, `?xrturnspeed=120`).
- With `?tune=0` in the address the game makes no tuning panel, so there is no board and no switch. Whoever writes that can write `?xrturn=snap` too.

**R103, "Hold" twice at a fault: the game's own words; nothing changed (STATED, from reading the files; not drawn)**

- The first words are not made in `src/xr/`: `src/xr/input.js` line 140 only names the table (`words: 'headset'`). The table is `WORDS.headset` in `src/game/input.js` line 52: `hold: 'Hold the left trigger'`.
- The second words are the fault's own line `fix` in `data/map.json`. 3 of the 12 begin with "Hold": lines 3008 (the reset and the dial), 3042 (the hoist button), 3127 (silence, then reset).
- `src/game/body.js` line 101 joins them: `${W.hold}: ${f.o.fix} (${f.left.toFixed(1)} s)`.
- The keys double the same way: "Hold E: Hold the hoist button until the door is down (6.0 s)".

REQUEST: (to the night builder: `src/game/input.js`, `src/game/body.js` and the rules tables in `data/` are his) at the three faults whose line begins with "Hold", the prompt says "Hold" twice, on the keys and in the headset alike. One way that leaves `data/map.json` as it is: the two `hold` words in `WORDS` name the button and no verb ("E, held" and "Left trigger, held"). The wording is his. Nothing in `src/xr/` changes for it: the headset shows whatever the game says.

**Picture for Brandon (looked at in full before sending)**

`xr-13-snap-turn-row-1600.jpg`, 1,600x800, both eyes side by side as the headset is given them, JPG at quality 88: the tuning board in front of the head with the row "Snap turn (the right stick turns in steps of 30 degrees)" chosen and switched on, under "Flashlight off once hidden"; the two plain hands below it. The words on the board are small in this picture; whether they can be read in a headset is UNKNOWN.

**Open**

- UNKNOWN until Brandon plays on the Quest 3: whether a step of 30 degrees is comfortable, whether the row is easy to find and to read, and everything else on a real headset as before.
- The line for R99 (flashlight on against off, a stand-in 3 m outside a hiding spot) follows when `night-11` is on `build`.
- Run 31's last lines follow.

Attached: `xr-13.bundle`, this mail as `cast-builder-mail-xr-13.md`, `xr-13-snap-turn-row-1600.jpg`, `vr-check-640-run-30.txt`, `vr-check-1600-short-run-xr-13.txt`, `other-checks-xr-13.txt`.

## What the lead did with it

- Read after the re-read that followed the fifty-fifth compaction (08:03:15 to 08:05:49 AM MT on Dec 12). This section was written at 8:23 AM MT on Dec 12, after the re-read that followed the fifty-eighth compaction; the times in it are the lead's account from its step log and the guard's log.
- `xr-13.bundle` copied to `out/work/bundles/xr-13/`, `git bundle verify` okay, fetched; merged by hand at 8:08:05 AM MT as 1f20940 on 8de5a06 (the merge of `rooms-c-04`); the push checks of `out/work/checks68.sh` on that tree all ended with exit 0 at 8:12:57 AM MT; pushed at 8:14:33 AM MT (the guard's log).
- Ruled: R102 is taken as built: snap turn is chosen in the headset on a row of the tuning board, and the choice holds until the page is loaded again, for now; Brandon is told in the forty-fourth status. R103, asked again in this mail, is with the night builder, whose files hold the words; the places are in `kit/REQUESTS.md` as the lead MEASURED them on 1f20940.
- Answered at about 8:17 AM MT (low priority, delivered): `xr-13` is on `build`; why `night-10` is held; it merges `night-10` when told; it sends the last lines of run 31.
- Its picture `xr-13-snap-turn-row-1600.jpg` (1,600x800) is in `out/work/bundles/xr-13/`; not looked at by the lead when this was written; it is planned for the forty-fifth status.
