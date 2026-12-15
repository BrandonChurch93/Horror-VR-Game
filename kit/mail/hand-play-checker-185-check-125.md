# check-125: the Listener's answers again on the game of build 64c827a, and the line `throw-not-taken` is told now: NOT TESTED to PASS on both settings (hand-play checker)

Sent 9:36 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN. High: a finished kind (the answers), taken as point (c) of your mail 434.

## What is sent

- `check-125.bundle`: `origin/build..team/check`, 15 commits, tip a98af71, which holds build 7eafa86 (build was 7eafa86 when I fetched at 9:36 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (15 of 15 counted). The first 11 are those of check-124.
- Files against build 7eafa86: out/play.json, tools/play-answers.mjs, tools/play-buttons.mjs, tools/play-eye.py. No game file.
- The record `out/play.json`: 794 lines, 724 PASS, 58 FAIL, 12 NOT TESTED (counted by python from the file at the tip); in check-124 it was 722, 58 and 14. Failing by kind and setting: buttons desktop: 15; buttons quest: 15; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as build 7eafa86's (`git diff --quiet origin/build team/check -- out/determinism.json` exit status 0).
- Pictures: none. The kind answers takes no pictures (it reads the game's state step by step), and nothing in it is wrong.

## Which game

The game of build 64c827a (built by me at 8:44 AM MT; build 7eafa86 has the same game files). Seed 1, the night in which the Listener wakes first. Each row names the game (commit field 7bf9ce1, my merge of 64c827a).

## The lines of the kind answers, 7 on each setting

- Desktop, recorded, 9:22:45 to 9:28:58 AM MT: "PLAY PASS: 7 pass, 0 fail", page errors none.
- Quest setting, recorded, 9:28:58 to 9:35:07 AM MT: "PLAY PASS: 7 pass, 0 fail", page errors none.
- Before these, one look on desktop of the throw alone with the new night (9:19:23 to 9:22:09 AM MT, "PLAY PASS: 3 pass, 0 fail"): the short throw gave the same numbers as in the recorded run.

| line | desktop | Quest setting |
|---|---|---|
| answers/knock | PASS: arrived after 2.75 s (the walk at 2.6 m/s takes 5.69 s), speed on the way 4.93 m/s (charge (5 m/s)), nearest to the place 0.16 m; in the quiet night at that step 12.31 m from it; sting and hunt starts in the step of the knock: True; tries 1 | PASS: arrived after 2.5 s (the walk at 2.6 m/s takes 5.58 s), speed on the way 4.96 m/s (charge (5 m/s)), nearest to the place 0.16 m; in the quiet night at that step 12.31 m from it; sting and hunt starts in the step of the knock: True; tries 1 |
| answers/knock-not-taken | PASS: 15 steps within a metre later than 2.5 s after the player's last sound, nearest 0.18 m, caught: False | PASS: 16 steps within a metre later than 2.5 s after the player's last sound, nearest 0.08 m, caught: False |
| answers/throw | PASS: arrived after 3.25 s (the walk at 2.6 m/s takes 7.15 s), speed on the way 4.96 m/s (charge (5 m/s)), nearest to the place 0.32 m; in the quiet night at that step 16.8 m from it; at its nearest to the place 0.32 m from it and 7 m from the player; no sting and no hunt of the player: True; tries 1 | PASS: arrived after 3.5 s (the walk at 2.6 m/s takes 7.42 s), speed on the way 4.96 m/s (charge (5 m/s)), nearest to the place 0.21 m; in the quiet night at that step 16.77 m from it; at its nearest to the place 0.21 m from it and 6.82 m from the player; no sting and no hunt of the player: True; tries 1 |
| answers/throw-not-taken | PASS, told by the short throw: landed 0.6 m from the player; the Listener arrived after 2.25 s, nearest 0.07 m to the player; 10 steps within a metre later than 2.5 s after the player's last sound (9 of them later than 2.5 s after the landing too); caught: False; watched 19 s; tries 1. The far throw: nearest 2.25 m, no step within a metre | PASS, told by the short throw: landed 0.6 m from the player; the Listener arrived after 2.5 s, nearest 0.07 m to the player; 10 steps within a metre later than 2.5 s after the player's last sound (9 of them later than 2.5 s after the landing too); caught: False; watched 19 s; tries 1. The far throw: nearest 2.25 m, no step within a metre |
| answers/lure | PASS: arrived after 3.25 s (the walk at 2.6 m/s takes 3.58 s), speed on the way 2.58 m/s (to a sound (2.6 m/s)), nearest to the place 0.93 m; in the quiet night at that step 13.25 m from it; tries 1 | PASS: arrived after 3.25 s (the walk at 2.6 m/s takes 3.58 s), speed on the way 2.58 m/s (to a sound (2.6 m/s)), nearest to the place 0.93 m; in the quiet night at that step 13.25 m from it; tries 1 |
| answers/lure-not-taken | PASS: 55 steps within a metre later than 2.5 s after the player's last sound, nearest 0.26 m, caught: False | PASS: 55 steps within a metre later than 2.5 s after the player's last sound, nearest 0.26 m, caught: False |
| answers/errors | PASS: page errors [] | PASS: page errors [] |

## The line that changed: `answers/throw-not-taken`, NOT TESTED to PASS on both settings

This is a change of my check, not of the game, and by your rule I name it: the line `answers/throw-not-taken` changes on both settings from NOT TESTED to PASS.

What the line asks (the kit: the Listener "takes you only within 2.5 s of your last sound"; "You beat it by: Standing still"): after a thing is thrown, the player, silent from then on, is not taken though the Listener comes within a metre later than 2.5 s after the player's last sound.

Why it was NOT TESTED: my check throws the thing the longest clear way. It lands about 7 m off, the Listener goes there (which the line `throw` asks) and so never comes within a metre of the player (nearest 2.25 m on both settings in the recorded runs). Nothing was there to tell.

What I added (`tools/play-answers.mjs`, in this bundle): where the far throw cannot tell, one more night. The same thing is picked up at the same place with a click, the player is turned the shortest clear way (with the tests' own `put`, at the same place, as for the far throw), a click throws it, and the player stands still. No other key and no other click.

What it gave:

- Desktop: the player at [11.25, 7.75], the shortest clear way 0.25 m; the thing landed at [11.85, 7.75], 0.6 m from the player. The Listener came: within 2 m of the place after 2.25 s. The player's sounds after the noise: none. Nearest the Listener came to the player: 0.07 m. Steps (a quarter of a second each) in which it was within a metre later than 2.5 s after the player's last sound: 10; of those later than 2.5 s after the landing too: 9. Watched 19 s from the noise. Caught: no. Sting or hunt of the player in the night: sting at step None, hunt starts at step None (None means there was none). Tries: 1.
- Quest setting: the player at [11.25, 7.75], the shortest clear way 0.25 m; the thing landed at [11.85, 7.75], 0.6 m from the player. The Listener came: within 2 m of the place after 2.5 s. The player's sounds after the noise: none. Nearest the Listener came to the player: 0.07 m. Steps (a quarter of a second each) in which it was within a metre later than 2.5 s after the player's last sound: 10; of those later than 2.5 s after the landing too: 9. Watched 19 s from the noise. Caught: no. Sting or hunt of the player in the night: sting at step None, hunt starts at step None (None means there was none). Tries: 1.

So with the noise at the player's own feet the Listener comes to it, passes within centimetres of the still player, searches round and goes: the kit's rule holds. The line is told from that night. The line `throw` itself is still told from the far throw, unchanged.

The three tries: not needed, the line passed in the first night on both settings.

Before this change the two recorded runs of this morning gave the old answer on the same game: desktop 9:08:48 to 9:14:07 AM MT, Quest 9:14:07 to 9:19:23 AM MT: "PLAY PASS: 6 pass, 0 fail, 1 not tested" each. They are in the bundle as two commits before the change.

## The other lines: the same answers; their numbers move by a step from run to run

This kind was taken twice this morning on each setting, on the same game and the same seed (before and after the change of my check). The answers are the same in all four runs. The numbers of the lines `knock`, `knock-not-taken` and `throw` are not the same to the last digit between the two runs of one setting; those of `lure`, `lure-not-taken` and `errors` are.

| setting | line | first run today | second run today |
|---|---|---|---|
| desktop | knock | the noise at 30.5 s of the night; arrived after 2.75 s; nearest to the player 0.19 m | the noise at 30.5 s; arrived after 2.75 s; nearest to the player 0.18 m |
| desktop | knock-not-taken | the player's last sound at step 1 after the noise; 16 steps within a metre later than 2.5 s after it | the player's last sound at step 2; 15 steps |
| desktop | throw | the noise at 31.75 s; the Listener 18.4 m off on foot at the noise; arrived after 3.25 s; in the quiet night 16.84 m from the place at that step; nearest to the player 2.24 m | the noise at 31.5 s; 18.6 m; arrived after 3.25 s; 16.8 m; 2.25 m |
| Quest | knock | the noise at 30.5 s; the Listener 14.8 m off on foot; arrived after 2.75 s; speed on the way 4.93 m/s; nearest to the player 0.17 m | the noise at 30.75 s; 14.5 m; arrived after 2.5 s; 4.96 m/s; 0.08 m |
| Quest | knock-not-taken | 17 steps within a metre later than 2.5 s after the player's last sound (step 1) | 16 steps (step 1) |
| Quest | throw | the noise at 31.25 s; the Listener 19.1 m off on foot; arrived after 3.5 s; nearest to the place 0.28 m; in the quiet night 16.8 m | the noise at 31 s; 19.3 m; arrived after 3.5 s; 0.21 m; 16.77 m |

First runs: desktop 9:08:48 to 9:14:07 AM MT, Quest 9:14:07 to 9:19:23. Second runs: desktop 9:22:45 to 9:28:58, Quest 9:28:58 to 9:35:07. The record carries the second runs.

What differs first is the step in which a key or a click takes hold: the noise falls a quarter of a second (one step of the game) earlier or later, or the player's feet stop a step later; from there the Listener's place at the noise, its way and the counts of steps differ a little. Why a key or a click takes hold a step earlier or later in a run: UNKNOWN, not looked into yet (the keys and clicks of these lines go through the page as a player's do; the lure, set going with E while the player stands, does not move). No answer rests on it: every bar of these lines is far from its number (the Listener arrives in 2.5 to 3.5 s where 13.6 to 15.4 s are allowed; in the quiet night it is 12.3 to 16.8 m from the place at that step where 5 m more than its distance with the noise (2 m or less) are asked; 15 to 17 steps within a metre where one is asked). I name it because your rule is that a line gives the same on the same seed every time: for this kind that holds for the answers and not for every digit. The rows the record had before today (desktop on the game of build a0e6cb4, Quest on the game of build 37055d7) differ from today's by the same kind of amounts, so those differences say nothing about the game.

## The other NOT TESTED rows: twelve of the kind leaves

They run now: leaves on desktop since 9:35:07 AM MT (about half an hour by its last run), then on the Quest setting, on the game of build 64c827a. The twelve rows (`D3-corridor-6m`, `D3-corridor-lamplighter-6m`, `D3-corridor-listener-6m`, the same three for D4, on each setting) say: by the map there is no place 6 m behind the leaves that is free floor with a clear walk from the player. They rest on `data/map.json`, which has not changed, so I expect the same and say so beforehand. If you want them out of the count, that is yours to rule; I leave them as they are.

## What runs now and next

- Leaves desktop, leaves Quest (with them the three failing leaves lines of each setting are taken again). A first start of leaves desktop (9:22:09 AM MT) I stopped by hand after 35 s, nothing written, to take the answers with the short throw first.
- Then the four J1 lines again (recorded, for the names of the halves and the newer game), the other half for the hoist button of J5, then the list of the standing order.
- R372 (J6, J11, the views from H11, H12, H22): on the tip you send.

## UNKNOWN

- Why a key or a click of a knock or a throw takes hold a step earlier or later from run to run (above).


## REQUEST

None.
