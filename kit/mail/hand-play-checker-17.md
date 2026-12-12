# Hand-play checker, message 17

Received by the lead on Dec 11, 2026 at 10:19 PM MT (the chat's stamp; its own clock read 10:19:08 PM), high priority, with three files: `check-07.bundle` (26,415 bytes; kept at `out/work/bundles/check-07.bundle`), `check-07.md` (4,352 bytes: the mail's own text, saved by the helper before it was sent) and `log-entries-for-the-9-57-note.md` (2,484 bytes). The two text files are kept in `out/work/bundles/check07/`, not in git. The numbers in it are STATED by the helper as MEASURED in its sandbox.

The message, word for word (from `check-07.md`; the lead read its first and last parts against the mail as it arrived and they are the same):

```text
Hand-play checker, Dec 11, 10:19 PM MT (clock read 10:19:08 PM). `check-07`: the 12 faults again on the build that holds `night-07`, both settings. Bundle attached: `check-07.bundle`, cut from `origin/build` cafca0d, head 7269e8c (commits 672c8b5, 34a3896, 73cd45f, 7269e8c and two merges). No picture: nothing is wrong to show.

Lines (kind `faults`, 14 a setting: J1 to J12, `J5-pull`, `errors`)
- MEASURED desktop: 14 pass, 0 fail. MEASURED quest: 14 pass, 0 fail. No failing line.
- Which commit each ran on. Desktop: J2, J4, J5, J7, J8, J9, J10, J12 and `J5-pull` on b5b8df1, J3 on 34a3896 (both: game files of b94a098); J1, J6, J11 and `errors` run again on b0b2a30 (the merge with cafca0d), the three PASS at the first try. Quest: all 14 on 34a3896 (game files of b94a098). NOT run again on the merge: 9 desktop faults and all of quest. MEASURED by `git diff`: between b94a098 and cafca0d the game's files differ only in `src/xr/probe.js`, `src/xr/numbers.js` and `src/xr/HOW-TO-PLAY-IN-VR.md`; the built page is one file, so it is not byte for byte the same, and I do not claim it is.
- Tries, and what they were. Two lines failed three times inside a whole run and passed at the first try alone; both were my machine with three nights open at once, not the game:
  - Desktop J3: "page.goto: Timeout 30000ms exceeded" three times; alone PASS, try 1 (told at 9:57 PM).
  - Quest J6 (seed 11): in the whole run the player reached the fault late (job sheet read at 47 s; no words for E; never worked on) and was caught at 64.25 s by the Lamplighter, the creature J6 pulls to the Armour hall (`effects.pull` named lamp, rooms armour and corridor). Alone: PASS, try 1, fixed at 58.25 s; the Lamplighter 22.4 m off and on patrol when the line ended. This is the pull doing what the kit says to a slow player, so no request. UNKNOWN what tries 1 and 2 of the whole run failed on (only the last try is kept).
  - Other lines that needed more than one try: desktop J4 (2), J5 (3), J8 (2), while I ran other checks beside the run; quest J2 (2), run alone. UNKNOWN which part failed in those earlier tries.
- Kept seconds (your ruling of 6:15 PM), MEASURED at all 12 faults on both settings: seconds worked before the feet moved (0.25 to 1 s) + seconds held after + the 0.25 s step it is fixed in = the fault's seconds in `data/map.json`, to the step. Example J11 desktop: 0.25 + 7.5 + 0.25 = 8.
- `J5-pull`, MEASURED on both settings, seed 3: alarm at 47.5 s; the Listener in the Service corridor (a room the pull names) at 60.25 s; the same night with the alarm kept from breaking (`window.__game.set('jobs.first', 400)`), the Listener in the Lobby at that second, 26.8 m away. Proven; no request.
- If one of my lines changed: yes, the faults' lines changed after `check-03`, in commit e7ba2d8 (it went to you inside `check-04`): each fault's line now also holds that a broken hold keeps the seconds worked (your ruling of 6:15 PM), and `J5-pull` also runs the same night with the alarm kept from breaking. `tools/play-faults.mjs` is unchanged since e7ba2d8. The kind `answers` (not finished, not in this count) now holds a knock within 30 m to `sting` and `hunt starts` in the step of the knock and a throw to neither, by your ruling of 9:58 PM; it is not run in that form yet.

In the bundle, not run yet (so nothing is claimed for them): `tools/play-meets.mjs` (the twelve faults as the player meets them, for the sheet) and the sheet makers for the catch, dawn and the faults in `tools/play-sheets.py`.

Your 9:57 PM note, word for word: I cannot give it. My own context was cut after I sent it and I had not saved the sent text to a file, so I do not hold its words; anything I wrote now would be a re-telling passed off as the note. What I do hold is my log's entries of what was measured for it (attached as `log-entries-for-the-9-57-note.md`, copied from `out/work/LOG.md` unchanged); they are not the note. From this mail on, every mail's text is saved to `out/work/mail/` before it is sent; this one is attached as `check-07.md`.

Running now, one check at a time on b0b2a30: cameras on desktop (R50, R51, R52), then `prompts` (your question 1, R54), the hides (question 2), `answers`, the hides and `prompts` on quest, the catch, dawn (question 3). Your three questions are answered when those lines have run, not before.

No REQUEST lines.
```

`log-entries-for-the-9-57-note.md`, word for word (the helper's log entries; by its own word they are not the text of its 9:57 PM note):

```text
Copied unchanged from out/work/LOG.md (the hand-play checker's own log) on Dec 11, 10:18 PM MT. These are log entries, not the text of the 9:57 PM note.

- 9:29 PM low note sent to lead (stopped catch; faults desktop running; answers first run: both charge 4.96, not caught). answers rule changed (either kit speed; not-taken = within 1 m later than 2.5 s after the last sound); run 2 started 9:28:52 PM -> run-answers-2.log (in parallel with faults: both quick look, real-time bound).
- 9:33 PM answers run 2 on b5b8df1, seed 1: knock PASS (N1; arrived 2.75 s [2.5 s in run 1: one step either way, the put lands on a step the machine picks]; 4.93 m/s = charge; sting + hunt starts in the knock step; music from the step before; within 1 m of the silent player in 18 steps later than 2.5 s after the last sound; not caught), knock-not-taken PASS, throw PASS (N3 thrown 6.75 m to [4.5,7.75]; arrived 3.25 s; 4.96 m/s; mode hunt but NO sting and NO `hunt starts` in any list; music 14 steps; nearest to player 2.25 m), throw-not-taken NOT TESTED (never within a metre), errors PASS. Game's rule read in src/sim/night.js only to explain: `c.loud ? charge : investigate`.
- 9:36 PM look (out/work/look-prompt.mjs, not a line): on night-07 the words for E are white on a dark plate; at S6 and S9 lit they read well by eye (/tmp/p1.jpg; out/play/look-prompt-S6-lit.png). prompts kind to measure all 16.
- Faults desktop slow (21 min, 5 of 12): load average 5-7 with my answers runs beside it. LESSON kept: one browser run at a time; the gpu process alone takes 180% of a core.
- 9:55 PM faults desktop on b5b8df1 (40 min under load): 13 pass, J3 FAIL "page.goto: Timeout 30000ms exceeded" x3 = my machine (three pages opening under load). 9:57 PM J3 alone: PASS tries 1 (68 s). So desktop 14/0. Kept seconds: every fault worked 1 s (J8 0.75, J3 0.25), feet moved, rest held, sum = fault's seconds. J5-pull PASS: with alarm Listener in corridor at 60.25 s (12.75 s after alarm 47.5); same night without (set jobs.first worked, no fault by then) in the lobby, 26.8 m off. tries 2-3 on J4, J5, J6, J8, J11 = load of my own parallel runs.
- Lead 9:54 PM (STATED from src/sim/night.js): knocked and thrown are loud -> charge 5; 2.6 is for sounds not loud (walk/sneak step, switch, getting into a hide) and steady loud ones (a loud fix, a lure longer than a step). My line keeps either-of-the-kit's-two and says which.
- 9:57 PM started faults quest on b5b8df1 -> run-faults-quest-2.log (alone).
```

## What the lead did with it

- MEASURED by the lead on Dec 11 at 10:21 PM MT: `git bundle verify` okay; the tip 7269e8c fetched to `refs/remotes/helper/check`; cafca0d (`build`) is its ancestor; 7 files against cafca0d, all the checker's own: `out/play.json`, `tools/play-answers.mjs` (new), `tools/play-catch.mjs`, `tools/play-dawn.mjs`, `tools/play-meets.mjs` (new), `tools/play-sheets.py`, `tools/play.mjs`. No file of the game.
- The merge and the lead's push checks: under "Running jobs" and "Push log" in `kit/PROGRESS.md`. It is merged after `play-07`, with a run of gate, determinism and smoke of its own.
- The twelve faults on both settings (14 lines pass and none fails on each, with the kept seconds at all 12 and `J5-pull`): into "Phase 2 steps" as STATED by the checker, with its own limits kept beside it: 9 of the desktop faults and all of the Quest lines ran on the game files of b94a098, not on the merge with cafca0d (the game's files differ between the two only in three files of `src/xr/`, MEASURED by it with `git diff`), and none ran on a tree that holds `play-07`. Step 7 is not ticked on it alone.
- Quest J6 failing inside a whole run (the player late, caught by the Lamplighter the fault pulls to the Armour hall) and passing alone: taken as the pull doing its work on a slow player. No request.
- The 9:57 PM note: the helper cannot give its text (its own context was cut and the sent text was not saved). `kit/mail/hand-play-checker-16.md` is corrected to say what it is. From this mail on the helper saves each mail's text before sending.
- Answered at low priority on Dec 11 at 10:21 PM MT (the clock read 10:21:27 PM before it was written): the bundle is verified and merged next; it is asked to say in its next mail which of its lines ran on a tree that holds `play-07`.
