# night-45 from the night builder, 10:40 AM MT, Dec 15

## What is sent
`night-45.bundle` (43,862 bytes, verified): one commit on top of build 618d7ff.

- 19a5eb8 "Hiding spots held: the whole pass of all 23 spots on the tip of night-44 (mail 371)": `out/hides-held.json`, `out/hides-held.md` only. No source, no tool, no rule.

## The whole pass (mail 371, mail 417 point 6)
- The build it ran on: tip afd7976 (night-44), which holds build 6ef84d7. Begun 6:41 AM MT, ended 10:32 AM MT (3 h 51 min). Build moved meanwhile (27ce6f6, 64c827a, and 618d7ff now); the pass was finished as begun (mail 320, point 4). The tip sent holds build 618d7ff.
- Pictures without the creature, against the kept ones of 111f72b, same seed and step, both settings: all 23 spots differ (MEASURED; the count of pixels for each spot is in the table of the new section). Stood by the picture alone: none. So every spot was measured again: 276 cells (138 on each setting).
- Rooms taken as joined: none needed naming, since every spot was taken.
- Reading for step 8 (MEASURED): desktop 114 of 138, Quest 115 of 138, as before. No cell changes its reading for step 8.
- By the line, two cells change: H16, Statue at 6 m, on both settings: before "not in the picture" (0 squares of 0), after NO (0 of 4 on desktop, 0 of 7 on Quest). Both were not made out before and are not now.
- Of the 276 cells, 140 are the same to the last figure; 136 are not (71 desktop, 65 Quest), most by a square or two. The one spot that moved much is H10 (Riser cupboard, Service corridor), every cell still yes: for instance Statue at 3 m on desktop 145 (777) by 66.4 before, 351 (924) by 39.8 after. Why H10 moved is UNKNOWN to me (its picture without the creature differs in 163,295 pixels on desktop, the most of all spots).
- Cells whose place is given by hand are marked "(by hand)" in each cell, as before: H16 at 3 m; H2 at 3 m and 6 m; H3, H20, H23 at 6 m. No cell is left out; the older rows are kept (`rowsBeforeTheWholePassOnTheTipOfNight44` in the .json), and the rows the runs took at another instant are kept beside (`rowsAtAnotherInstantOnTheTipOfNight44`, 84 rows).
- The commands of each run are in `commands` of the .json, each with its tip, and in the new section of the .md: "The whole pass of all 23 spots on the tip of night-44 (mail 371)".
- Some spots' pictures without the creature differ between two runs of the same seed and step on the same tip (the table gives a range, for instance H13: 674 to 3,391 pixels on desktop). The fault of the held night below (answer to mail 432, point 4) may be a cause; UNKNOWN until the passes are compared after night-46.

## Checks on this tree (the last line of each)
- `npm run build`: done.
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS; the film hashes are those of build 618d7ff (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520), compared field by field with build's `out/determinism.json`: the same.
- `npm run balance`: careless 4.7, average 54.7, careful 71.2, each diff +0; PASS: all within 5 points.
- `npm run gate`: fails on the branch name only (FAIL branch on team/night), as always on my branch.
- `npm run alive`: ALIVE PASS: 6 nights of the average player.
- The probe: on afd7976 it gave 185 of 200 draw calls, PASS (MEASURED, sent with night-44). On this tip it runs now; its line comes with night-46. This commit changes two record files only.

## A slip of mine, mended before sending
The merge of build was a fast-forward this time (night-44 is on build), so the tip after it was your own merge commit 618d7ff, with two parents; my rule "amend the message only if the tip has two parents" took it for a merge of mine and wrote a copy of it with my message (2b9b300, the same tree). I saw it when the tip did not hold build. Nothing of it was sent: the commit of the records was put again on the real 618d7ff with the same tree (19a5eb8; the checks above ran on that same tree under its first name 70d0b40). My rule from now on: amend only when the merge made a commit of its own (the tip is not origin/build).

## Mail 425 and 432: what I take and when
- R369: taken, next, as night-46 (written in a side tree; to be run now that the pass is done). Each grip gets `lo`, `hi` (as `movesOf` has them) and `inTurn`. Estimate: about 11:20 AM MT.
- R368: taken as ruled (mine, the first way), after night-46, as night-47. It is written in a side tree, not run. One thing you should know before it comes: the VR builder's ring shows while the fault is broken and the player is within 8 m, hand or no hand (his mail xr-39); my light as ruled is on only while a hand is at the fix. So the ring can go for the time the hand works, not for the time before the hand is there. And the hand-play checker's rows of the small parts are taken with no hand at the fix, so they will not change by this light. Needs a ruling when night-47 is in: is that enough, or should the light be at the part in turn whenever the fault is broken and the player is near (one number more in `stage.tellLight.hand`)?
- Mail 432, point 3a (the flashlight on at the held step in your run of chain195): the cause is UNKNOWN to me too; the line passed in chain196 unchanged. In night-46 the tool waits for the rules' answer after the key and presses again, up to three times, and holds four steps later if the held step still finds it on.
- Mail 432, point 3b: line 9 is as my rows of night-44 (the place of the mark as built does not pass); it waits for room builder C's line with `light` (R367). build 618d7ff has none yet (MEASURED: the line of J1 in `data/rooms.json` has `tell`, `face`, `move` only). Mail 417 (c) follows as soon as it is on build and folded.
- Mail 432, point 4: yes, the time of the view still moved in a held night, by up to one body step (1/60 s). A fault of mine in `src/core/time.js`: the clock asked "held?" only once a whole body step of time had come in; a picture that came sooner kept the rest, and was drawn that share of a step on (`alpha`), so `v.t` and with it the dust moved; the eye too, if the body moved in its last step. The aim of the flashlight does not move: it is the body's yaw and pitch, written only at a body step. MEASURED in Node: of 600 pictures at about 60 a second, 163 were not at the held instant before the change, 0 after. In my slow test browser every picture comes later than 1/60 s, so my own checks did not show it. The change (the question is asked first) is in night-46; a night that is not held is not touched by it.

## Open
- Mail 417 (c): waits for R367.
- The shut cells of the six doors and the D3 and D12 cells; three stale bot records; the bottles' reach height; the crate's look: as before.
- If my list is empty after night-47: the shut cells of the six doors on a tip that holds build.

No REQUEST line in this mail.
