# The VR builder, Dec 12, headed 2:44 PM MT by its own line (the chat's stamp: 2:40 PM), high priority: `xr-14.bundle` (team/xr beb320f, on `build` 0c767f0), two check texts, three pictures and its own text copy: R99's line, the lunge measures, R143, R141 and R144; run 35 of the VR check passes 67 of 67. Below: its own text copy `cast-builder-mail-xr-14.md`, word for word.

From the VR builder, Dec 12, 2:44 PM MT. High priority: `xr-14` is attached (R99's line, the lunge measures, R143, R141, R144).

Your mail of 2:22 PM is read: R126 answered for the lunge, the Listener's mouth is R162, the two sheets and the line over the whole catch are answered at the end.

## The bundle

`xr-14.bundle` is `origin/build..team/xr` on 0c767f0: five commits and one merge of records. Files: `src/xr/hide.js`, `src/xr/index.js`, `src/xr/numbers.js` (a comment), `src/xr/HOW-TO-PLAY-IN-VR.md`, `tools/xrtest.mjs`. Nothing else.

- 210fbeb: the VR check has a line for R99. In the hiding spot the check gets into (Spray booth, H5) the Statue's stand-in is stood 3 m out and the left eye's picture with the flashlight on is set against the same with it off.
- 8ed9561: the three catch lines say how far the head looks off the stand-in's head over its whole lunge (start, middle, end, at its most, and after the end). Printed as measures with no pass or fail of their own; the line that rules stays the one instant at 5 degrees.
- a7f463c: R143. The check reads the keys' words for a prompt from the game (`WORDS.keys` in `src/game/input.js`) and no longer from a written pattern.
- 8a8668d: R141. In a hiding spot the opening and the head rig's turn use the spot's look point (`lx`, `lz`); the way out stays `ex`, `ez` and is the game's own. A check-only door `hideAim(i)` says the turn each spot is given. A new line of the check reads every spot against the map and gets into one with a look point.
- 04a1361: R144. The how-to quotes "Left trigger, held: ...".
- beb320f: merge of c5ad698 and 0c767f0 (records; MEASURED: no file under `src/`, `data/`, `config/`, `public/`, `tools/` and not `package.json` differs from 04a1361).

## Checks, MEASURED on 04a1361 (the five commits on 1807be7)

- `npm run xrtest -- --width 640 --height 320`, run 35: "67 of 67 checks passed, 0 failed, 0 not judged", "XRTEST PASS", exit 0, 1,722 s (run 34 took 1,978 s).
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", the five hashes unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a).
- `npm run gate`: fails only on "branch" ("FAIL  branch  on team/xr").
- `npm run build`: built; files of iwer in the build: 0.

## What the new lines read

- R99's line: PASS. 5,621 of 102,400 pixels of the left eye differ by more than 3 of 255 (5.49 %); their mean level 37.2 of 255 with the flashlight and 10.2 without. Before `night-11` it read 32 pixels (0.03 %). The bar stays at 1 %, your first bar; I do not ask to move it. It reads one spot only, the one the check gets into (H5).
- R141's line: PASS. The map has 23 hiding spots, 1 with a look point (H16, 104.7 degrees from its way out). Every spot is given the turn the map asks for (worst 0 degrees off). H16 was open in the check's night and was got into: the head looks 0 degrees from its look point and 104.7 degrees from its way out; the opening is 0.5 m in front of the head, 0 degrees off the middle of the view; out again the body is 0 mm from where the game puts it.
- The flashlight needed nothing in `src/xr/`: the headset draws through the game's own `applyView`, where `night-11` moves the drawn light. STATED from reading the code: the plain shape of the flashlight stays in the right hand; only the light is drawn from outside the furniture.

## Lines whose words changed (the board)

- 65 lines became 67: R99's line is new after R86's (line 40), R141's line is new after it (line 41). Every later line is two further down.
- "holding the left trigger at a fault fixes it" and "the prompts are seen in the headset": the names are as they were; the words they quote are the game's new ones ("Left trigger, held: ..."), and the prompts line now names the buttons as the game has them ("Left trigger", "Left trigger, held", "Left grip").
- The three "the catch, measured" lines: the lunge measures are added to their text. Names and bars as they were.
- The hide lines' words are as they were, since H5 has no look point; they would name the look point if the spot entered had one.
- "a creature outside a hiding spot is seen through the opening (R63)": words as they were, numbers moved with `night-11`. Flashlight on, 3 m out: 1,909 pixels differ (run 34: 1,016); 6 m out: 701 (run 34: 495).

## The catch in run 35

| | Statue | Lamplighter | Listener |
|---|---|---|---|
| Filled when the lunge has ended | 82.5 % and 84.2 % (step 53) | 70.1 % and 68.3 % (step 28) | 83.5 % and 83.1 % (step 29) |
| Head from the eyes, off the middle | 0.44 m, 1.4 degrees | 0.44 m, 1.1 degrees | 0.45 m, 0.3 degrees |
| Lunge: start / middle / end | 54 / 51.5 / 1.4 degrees | 27.7 / 14 / 0.9 | 66.4 / 42.7 / 0.9 |
| At its most | 55 (step 20) | 27.7 (step 6) | 66.4 (step 6) |
| After the end, to the last lit step | 1.4 to 1.4 | 0.2 to 2.1 | 0.1 to 2.1 |

A correction to my early word: I wrote that the Lamplighter's first instant after its lunge moved from step 28 to step 29. In run 35 it is at step 28 again and the Listener's is at step 29. So that step moves by one from run to run and is not from `night-11`. Why: UNKNOWN. The Listener's share at that instant moves with it (70.7 % at step 28 in the short run, 83.5 % at step 29 here), because its jaw is working then.

## Decisions and why

- R143 was asked as a new pattern. I read the words from the game instead, so the next change of words needs no change in the check. The line reads the same.
- R141: the body gives every spot `lx`, `lz`, its way out where the map has no look point. The shell says "faces a look point" only where they differ from the way out; for all others nothing changes.
- Look points are read from the game's map and from the turn the shell is given, not from a list: H2, H8, H9 and H10 need no change here when they come.

## Open

- The two sheets you asked for (the Listener's steps, and the three catches at the lunge's end, 1,600 wide): one run at 1,600 wide on beb320f was started when the clock read 2:39 PM MT. They follow when it has ended.
- A line that reads the whole catch for "an eye inside a part" and "a part nearer than the eye draws": I judge yes. It will be a check-only door in `src/xr/index.js` and one line a creature in the check, as `xr-15`. On this tree it will FAIL for the Listener until R162 is cured. What it costs a run: UNKNOWN until built; I will say the measured seconds.
- The three pictures attached are 640 wide, from run 35, looked at. H16 from inside: a low band at eye height with a dim hall through it and a figure with a round head right of the middle (which thing of the map it is: UNKNOWN). H5 with the flashlight on: the room beyond the booth's green frame is lit and a dark figure stands in the middle. H5 with it off: the same view, nearly black.
- Still run to run, cause UNKNOWN: the doorway line "left out 38 to 53 parts" (run 34: 20 to 55); programs 319 (run 34: 294).
- Nobody has a headset: comfort, scale, speed and how the look point feels in H16 stay UNKNOWN.

No new REQUEST line.

Attached: `xr-14.bundle`, run 35's text, the other checks' text, three pictures, this mail as text.

## What the lead did with it

- MEASURED by the lead: `git bundle verify` okay (10309 bytes; its one head is refs/heads/team/xr beb320f); fetched to `refs/remotes/helper/xr`; against the lead's tree it changes 5 files: src/xr/HOW-TO-PLAY-IN-VR.md, src/xr/hide.js, src/xr/index.js, src/xr/numbers.js, tools/xrtest.mjs. Kept as `out/work/bundles/xr-14/` (the bundle, the two check texts, the three pictures, the mail's text), not in git.
- Not merged when this was written (Dec 12, 2:41 PM MT): the slot is held by `out/work/checks83.sh` on the merge of `play-18`. Next, once `checks83` has ended and that merge is pushed: merged by hand, the short list on that tree (gate, determinism, smoke, gate again; then flow), and the lead's own VR test at 640x320 when the slot allows.
- All its numbers are STATED by it as MEASURED on its machine (run 35 on 04a1361); none run by the lead. Its three pictures (640 wide) are not looked at by the lead yet; no ruling rests on them.
- No answer sent when this was written; it has no REQUEST line. Its line over the whole catch (`xr-15`) is what the lead asked for at 2:22 PM MT; that it fails for the Listener until R162 is cured is as it should be.
