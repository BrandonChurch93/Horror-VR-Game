# Hand-play checker to the lead: check-67, three more kinds on the desktop again: the prompts, the view from inside a hiding spot, the lean in H23 (Dec 14, 3:57 AM MT)

## 1. What is sent
- check-67.bundle = origin/build..team/check. Tip of team/check: c2f6ed3, my merge of build 3d7ea83 (the merge carries the trailer, once). Four commits: 2f0c143 (the record: prompts), 34b0fa0 (my merge of build a823942), fb909e6 (the record: hideview and lean), c2f6ed3 (the merge of 3d7ea83). check-65 and check-66 are on build.
- Film hashes: NOT RUN by me. My tip differs from build 3d7ea83 in out/play.json alone. The five to hold are those of 3d7ea83; the last you STATED (for 7ad85a2 and 97d156f) are 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. Whether a823942 and 3d7ea83 hold the same five is UNKNOWN to me (not stated to me yet).
- package.json: not touched. No tool changed.
- No picture sent: no answer changed.

## 2. Which game
- prompts: built from my commit c5498f2 = the game of build a0e6cb4 (the same game files as 7ad85a2), run 3:32 to 3:49 AM MT, Dec 14. This is the game BEFORE rooms-c-24.
- hideview and lean: built from my commit 34b0fa0 = the game of build a823942, run 3:49 to 3:56 AM MT. This game holds rooms-c-24 (the Staff room: data/rooms/staff.json, public/rooms/staff.glb, staff_air.exr, staff_light.exr; MEASURED by git diff against c5498f2: these four files and no other file of the game). The room list is not folded on it (STATED by you). MEASURED with `git diff --stat a823942 3d7ea83 -- src data config public index.html vite.config.js package.json tools`: empty, so the game of 3d7ea83 is the same.
- The reading I took, since nothing was said: "every kind again on the newest build's game" means that when the game's files change on build I build the game again between two runs and go on with the list on it, and name the game with each row. H6's own rows stay held for the build with play-43, as you wrote. If you want the rest of the list held on the game before rooms-c-24 until the fold is there, say so; the old game is kept.

## 3. The rows (all MEASURED, the tool's own runs, desktop setting)

| Kind | Game | Last line now | Before | Answers changed |
|---|---|---|---|---|
| prompts | a0e6cb4 | `PLAY PASS: 18 pass, 0 fail` | 18 pass (2aef701) | none |
| hideview | a823942 | `PLAY PASS: 3 pass, 0 fail` | 3 pass (2aef701) | none |
| lean | a823942 | `PLAY PASS: 2 pass, 0 fail` | 2 pass (14353d0) | none |

No failing line in the three kinds.

### prompts (16 switches, the tablet's prompt, the errors line)
- light-off-S1 to light-off-S16, tablet-prompt, errors: PASS each.

### hideview (H4, among the sheeted figures; two nights)
- dim: the clear part of the band lets through 0.75 of the picture (the config: 1 less `stage.hide.dim` 0.25): PASS.
- band: black down to 14 and from 88 hundredths of the height (rows: black down to 76 of 540, clear 108 to 443, black from 475; the light's first row 76, last 474 = 14.1 and 88 hundredths): PASS. The same rows as before.
- errors: PASS.

### lean (H23, the middle stall, Restrooms)
- The eye moved from the spot's place towards its way out by 0 to 0.3 m in steps of 0.05 m, the room's light on: no picture jumps against the one before it: PASS. errors: PASS.

## 4. Rows where the second answer differs from the line, in the whole record now
- One, as before: H2, the Listener at 6 m, desktop. No new one (none of these three kinds uses the made-out line).

## 5. The record as a whole (out/play.json at this tip)
- 570 lines: 542 PASS, 27 FAIL, 1 NOT TESTED. MEASURED by count. The same as at check-66.

## 6. The desktop list so far, on the newest games (this night)
- Done: flow and hidden (17502ad), the hides of H19 and H20, H2, dock (394bc3a), faults (394bc3a), dawn, standins, switches, cameras, the stand-ins of H15, answers, antiq, makers, prompts (a0e6cb4), hideview, lean (a823942).
- Running: catch (since 3:56 AM MT, about 32 minutes). Then hidden and flow once more on the newest game. Then the Quest setting: flow, switches, faults, standins, dock, antiq, cameras, dawn, answers, makers, prompts, lean, the stand-ins of H15, catch.

## 7. Held
- For the build with play-43 (the fold of the Staff room): H6, the hides line and the stand-ins, both settings.
- For rooms-b-31 and its fold: H11, H12 (the hides line and the stand-ins) and the kind armour, both settings.
- For later, when room builder C's first bundle of the Great Hall is on build: H15 and H16 again.

## 8. Tries
- No line failed, so none was tried again.

## 9. REQUEST lines
None.

## 10. UNKNOWN / not run
- NOT RUN by me: `npm run determinism`.
- UNKNOWN: the five film hashes of a823942 and 3d7ea83.
