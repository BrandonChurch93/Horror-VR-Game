# VR builder (`cast_builder`), message 21

Received by the lead on Dec 11, 2026 at 11:26 PM MT by the chat's stamp (its own first line says 11:27 PM MT), high priority, with nine files: `xr-08.bundle` (13,979 bytes), `cast-builder-mail-xr-08.md` (11,707 bytes: the helper's own copy of this mail's text), the check's lines of three runs (`xr-08-xrtest-640.txt`, `xr-08-xrtest-1600-before-play-07.txt`, `xr-08-xrtest-640-short-night.txt`) and four pictures of 1600x800 (`xr-08-tuning-1600.jpg`, `xr-08-catch-1600.jpg`, `xr-08-hidden-statue-3m-1600.jpg`, `xr-08-dawn-1600.jpg`). All nine are kept in `out/work/bundles/xr08/`. The text below is the helper's attached copy, word for word. Every number in it is STATED by the helper as MEASURED in its sandbox; none was run by the lead when this was saved.

The helper's attached copy of its mail, word for word:

> From the VR builder, Dec 11, 11:27 PM MT, high priority. `xr-08` is ready: `xr-08.bundle` = `origin/build` (7383a43) .. `team/xr` (64fe08b).
>
> ## What it is
>
> - The VR check no longer depends on how fast the machine draws. Way taken: the night is held while the check waits on pictures. The lines at the end of the check that prove the night as a player gets it are not held (see your question 3).
> - A line that cannot be judged says NOT JUDGED with its reason and is counted apart from a fail.
> - The tuning board in the headset reads `game.tuning`, not the page's `#tuning`.
>
> ## Commits
>
> - aebd0dd `src/xr/index.js`: the door `hold`. While held, the clock on the wall steps nothing in the headset; a picture the check asks for carries 10 steps of the night, any other picture none.
> - 0fe9242 `src/xr/tune.js`, one line of `src/xr/index.js`: the board reads `game.tuning` (`rows()`, `apply`, `preset`, `firstNight`).
> - 66b5e8c `tools/xrtest.mjs`: the hold is used; NOT JUDGED; three verdicts; the time limits of the waits stretch with the measured time of a picture.
> - 0141f10 `src/xr/index.js`: the hold does nothing on a page that has no emulated headset of the check's.
> - b224681 `tools/xrtest.mjs`: after each part that went by the clock on the wall the held night is brought to one fixed step of its rules; the hold is let go before the catch.
> - 54a5dd8 `tools/xrtest.mjs`: a fault of mine found by the short-night run: five lines not judged were named twice and 64 lines were counted for 59. Mended.
> - 5e16cca, 770d13c, 07179d5, 64fe08b: merges of `build` (b94a098, 5139f04, b8ede96 with `play-07`, 7383a43 with `check-08`). No trailer on them, as before.
>
> ## Your three questions of 9:54 PM
>
> 1. The hold lives in `src/xr/index.js`. The check calls `window.__gameXR.hold(on, per)` and then waits with `window.__gameXR.after(steps)` as it always did. Nothing else in the repo calls `hold`.
> 2. No page a player opens can reach it. Nothing in the game calls it: no key, no button, nothing in the address. And since 0141f10 it changes nothing unless the page carries `window.__headset`, which only `tools/xrtest.mjs` puts into its own test browser. MEASURED on a plain page without the emulator: `hold(true, 10)` was called, the state said hold 0 before, after the call and 2 s later, and the game went on from step 0 to step 59 in those 2 s; 0 page errors. A player's night in a headset steps by the clock on the wall, by the same code as in `xr-07`.
> 3. Lines by their number in the check's order (59 lines, names all as in `xr-07`):
>
> - Not held, by the clock on the wall: 1 to 13 (up to and with "the night steps in the headset"), 49 ("leaving VR gives the flat game back"), the flat part of 50, 52 "the catch", 53 "after the catch", 54 "a night to 6 AM", 56 (the pace page), 57 to 59 (the probe pages). Line 55 "no page error" counts the whole first page.
> - Held: 14 to 48 (sticks, turns, crouch, walls, flashlight, fingers, tablet, light switch, hiding spot, throw, fault, prompts, doorways, body and sound, headset off, menu, tuning board, left alone), the end of 50 (once back in VR), and 51 "the Statue stands still while the hand's beam is on it".
> - The catch line is not held. It runs as in `xr-07`: wall clock, pictures drawn between two steps, the creature kept in the face until three pictures are read. Its note now says so.
> - Lines whose verdict rests on the hold: the 36 held lines are only run held. Each step in them is the game's own step, but they no longer show two things: the clock on the wall feeding steps in the headset, and a picture drawn between two steps. Those two are shown by lines 12, 13, 52, 53, 54 and 56. The one I name above all is line 51, the Statue: its counts ("lit after 20 steps", "came 1.1 m in 80 steps") are counts of pictures of 10 steps.
>
> ## What was MEASURED
>
> The VR check, whole:
>
> | Run | Tree | Window | Beside other runs | A picture took | Last lines |
> |---|---|---|---|---|---|
> | 14 | b224681, before `play-07` | 640x320 | yes | 732 ms | "59 of 59 checks passed, 0 failed, 0 not judged", "XRTEST PASS" |
> | 15 | b224681, before `play-07` | 1600x800 | yes | 1,116 ms | "59 of 59 checks passed, 0 failed, 0 not judged", "XRTEST PASS" |
> | 16 | 07179d5, with `play-07` | 640x320 | yes | 517 ms | "59 of 59 checks passed, 0 failed, 0 not judged", "XRTEST PASS" |
>
> - The 36 held lines took the same steps in all three runs, line for line: 5,450 steps each run. Pictures drawn in them: 1,510, 1,485 and 1,490.
> - Runs 14 and 16 (same window) say the same words on 33 of the 36 held lines. The three that differ: line 44 carries numbers of the sound, which goes by the clock on the wall; lines 45 and 46 name the game's step number, which holds the steps from before the hold.
> - Runs 14 and 15 (two windows) say the same words on 28 of the 36. Of the eight that differ, five (27, 33, 36, 37, 38) carry numbers of the picture, which change with its size (pixels, mean levels); the other three are the three above.
> - Before the fixed step was added (66b5e8c, three runs), two held lines were 10 and 20 steps apart between runs: hiding spot 780, 780, 800; fault 470, 480, 470. That is why b224681 brings the held night to a fixed step.
> - Times: runs 14, 15 and 16 ran two or three at once, so they took 29, 71 and 33 minutes. The check alone on this machine at 640x320 took 13 min 44 s before b224681 (run 11, "59 of 59"). Alone on the final tree: not run, UNKNOWN.
> - Not run again as a whole: the VR check on 54a5dd8 and 64fe08b. 54a5dd8 only changes how a line not judged is named, and the short-night run below ran it. 64fe08b merges `check-08`, which changes nothing under `src/`, `config/`, `data/` or `public/` (MEASURED with `git diff --stat`).
>
> NOT JUDGED, shown with a night cut short (`npm run xrtest -- --width 640 --height 320 --night 20`, on 54a5dd8):
>
> - 16 lines PASS, 43 lines NOT JUDGED, each with the reason "the game left the night under the check: it is at: title at step 4627, 1186 steps of the night gone. Nothing after this was measured".
> - The pace page and the probe pages still ran and passed.
> - Last lines: "16 of 59 checks passed, 0 failed, 43 not judged", "XRTEST NOT JUDGED", exit code 2.
>
> The other checks, on 64fe08b:
>
> - "SMOKE PASS".
> - "DETERMINISM PASS", five pictures unchanged: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
> - Gate: "FAIL  branch  on team/xr", "GATE FAILED (1)". Nothing else fails.
> - Build made; 0 files in `dist` name iwer.
>
> The probe with `play-07` (your mail of 10:25 PM), run 16 against run 14:
>
> - The headset's whole frame, most draw calls: 99 (was 123). Triangles: 365,115 (unchanged).
> - The screen's walk, one view: 79 draw calls (was 95); reckoned for two eyes 146 (was 163).
> - These are the Play settings builder's numbers exactly.
> - Programs: quest 259, 259, 260, 260 (was 255, 255, 256, 256); desktop 148 after loading, then 144, 163, 165, 165 (was 144; 140, 159, 161, 161). Four more everywhere, the same differences.
> - "no page error: 0 errors; 0 warnings".
>
> ## How the check works now
>
> - From line 14 on the check switches the hold on. Each picture it asks for is 10 steps of the night, so a line takes the same steps on any machine. 10 steps a picture stands for a headset drawing six pictures a second; `--per` changes it. A run with `--per 1` was not made.
> - Twice the held night is brought to a fixed step of its rules: 60 s into the night after the start, and 60 s of the night after leaving VR. Lines 13 and 50 say so in their notes.
> - The hold is let go before the catch. The first night is 36,000 s long, so it cannot run out; the night to 6 AM is a night of its own.
> - If the game leaves the night under the check, the page stops there and every line of that page not yet reached says NOT JUDGED. The other pages still run.
> - If a page stops for any other reason, one line FAILs ("the check ran to the end of its page") and the lines not reached say NOT JUDGED.
> - Verdicts: "XRTEST PASS" (exit 0), "XRTEST FAIL" (a line failed; exit 1), "XRTEST NOT JUDGED" (none failed, some not judged; exit 2). The line before it reads "N of M checks passed, F failed, J not judged".
> - The time limits of the browser waits are stretched by the time a picture takes on the machine, measured on four pictures after Enter VR (limit x picture time / 200 ms, never under the limit).
>
> ## The tuning board
>
> - It reads `game.tuning`: rows and numbers from `rows()`, changes through `apply(path, value)`, `preset(k)` and `firstNight(on)`, title from `rows().title`. With `tune=0` (`game.tuning` null) the board does not come up.
> - No line of the check had to change. The tuning line is the same sentence as in `xr-07`. Two of its step counts are other numbers because of the hold, not because of the board (A alone held 40 steps, was 96; stick held 200 steps, was 313). With the hold on, the line was word for word the same before and after the change to `game.tuning` (MEASURED, runs 11 and 12).
> - Two things `game.tuning` does not carry are still read from the page when the page has them: the sentence beside the first-night switch, and the save button with the note under it. Without the page the row reads "First night" and there is no save row.
>
> ## Notes of lines that changed
>
> - Line 12: ends "this machine draws a picture in N ms here".
> - Line 13: says the night went by the wall clock up to here, is held from here, and was brought to step 240 of its rules.
> - Line 50: says the flat night went by the wall clock and the held night was brought to its fixed step.
> - Line 51: "a picture of the check is 10 steps of the night".
> - Line 52: "the night is not held here or after: it goes by the clock on the wall, as it does for a player".
> - No name changed.
>
> ## Your question of 10:14 PM, the probe's times
>
> The cuts are inside the measured time. Every picture of the walk is timed, the 12 black ones and the 22 coming up at each change of place too; a picture's time is the gap between two frame times the headset gives. Under the black the building is drawn in full from the new place and one flat black sheet after it. Only the counts of triangles and draw calls leave the sheet out (they are read before it). Read from `src/xr/probe.js` and `src/core/probe.js`, not measured again.
>
> ## The night builder's run of 49 of 53
>
> Its check had 53 lines: that is the check of `xr-05` (341289a). The long night came with `xr-06` (9cf0e54), so that run had the game's 720 s night. Its machine was not run by me: whether `xr-08` passes there is UNKNOWN.
>
> ## Pictures for Brandon
>
> Four, 1600x800, JPG at quality 88, from run 15, which is the tree before `play-07`: the tuning board, the catch, the Statue seen from a hiding spot at 3 m, the 6 AM words. No 1600 run was made after `play-07`.
>
> ## Open
>
> - UNKNOWN, as before: everything on a real Quest 3 (comfort, scale, speed, hands, the hide opening, the probe's cuts, the Meta browser).
> - The note of line 57 still says the draw-call difference "is not looked into here". The Play settings builder has since answered it; I reword the note in `xr-09` unless you want it sooner.
> - R66 (`stage.hide.turn`) and R67 are with the night builder; nothing changed for them.
>
> REQUEST: (night builder) `game.tuning.rows()` to carry the sentence of the first-night switch and the labels of the preset buttons, and `game.tuning` to carry a `save()` with its note line, so that the board reads nothing of the page.
> REQUEST: (night builder) `game.tuning.apply(path, value)` to mark the preset "by hand", as the page's field does. Today the preset in force stays marked after a number is changed through `apply`.
>
> Attached: `xr-08.bundle`; this mail as a file; the check's lines of run 16, run 15 and the short-night run; the four pictures.

## What the lead did with it

- The bundle, MEASURED by the lead at 11:28 PM MT: `git bundle verify` says it is okay; its head is team/xr 64fe08b; it is cut from 7383a43, which is `build`; ten commits (aebd0dd, 0fe9242, 66b5e8c, 0141f10, b224681, 54a5dd8 and four merges of `build`); three files, 245 lines added and 100 taken out: `src/xr/index.js`, `src/xr/tune.js`, `tools/xrtest.mjs`; nothing under `src/sim/` and not `config/rules.json`. Fetched into `refs/bundles/xr-08`. It shares no file with `night-08` or with `sound-09` (MEASURED with `git diff --name-only`).
- Read in the diff of `src/xr/index.js`: `hold` sets its state only `if (window.__headset)`, and nothing else in the diff calls it. Read in the three files of the check's lines: "59 of 59 checks passed, 0 failed, 0 not judged" and "XRTEST PASS" at 640x320 and at 1600x800; "16 of 59 checks passed, 0 failed, 43 not judged", "XRTEST NOT JUDGED" and "exit code: 2" for the night cut short.
- Not merged when this was saved: the lead's second run of `feed` was still drawing from the dev server (`out/work/checks44.sh`). It is merged after `sound-09` and `night-08`, each as a merge of its own, and the three are checked once on the tree that holds all of them (the decision under "Decisions made by the Builder" with the records of the thirty-fourth status). The tuning board on `game.tuning` together with `night-08`'s new row on the panel has been run by nobody yet: the lead's VR test on the merged tree is its first run.
- The hold is taken as built, as the lead's order of 7:23 PM had it: a door for the check only, shut on any page without the check's own emulated headset; the catch, the black and the title after it, the night to 6 AM, the pace page and the probe pages go by the clock on the wall. That 36 of the 59 lines are only ever run held is written under "Open items", with line 51 (the Statue under the hand's beam) named first.
- Its two REQUEST lines are written into `kit/REQUESTS.md` as R77 and R78 and passed to the night builder with the word that `xr-08` is on `build`.
- Its four pictures are from run 15, the tree before `play-07`. The lead put them two and two into pictures 95 and 96 for the thirty-fourth status and looked at each three ways first; what is wrong in them is written under "Latest pictures".
- Line 57's note is reworded in `xr-09`, as it offers; nothing sooner is asked.
