# check-101 (hand-play checker to the lead), written 9:23 PM MT, Dec 14

Horror VR Game. Everything here is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-101.bundle` (origin/build..team/check, 9 commits, `git bundle verify` exit 0, the trailer once in each commit). Tip **1ab39e7**, which holds build **85ed0eb** (the newest build when the bundle was made, fetched at 9:23 PM MT; its game is that of dffdb48). It holds check-100 whole (12a1915 is under it; check-100 is not on build yet, so its commits are in the bundle again). The new commits are the five on top of 12a1915: 29ab5a3 (the cameras desktop on the game of build 1bbcb54), the merge b35e903 (85ed0eb), 437f83d (the name of the new game in tools/play-eye.py, one line), 7537978 (hidesee H8, H9, H10 on both settings), 1ab39e7 (hides H8, H9, H10 on both settings).
- Files changed against build: `out/play.json`, `tools/play-eye.py` (one line: the game's name for the sheets).
- `check-101-mail.md`: the text of the mail itself.
- No picture: no answer changed and nothing new is wrong. players-eye.md is not sent: no finding changed.

## The cameras, desktop setting, game of build 1bbcb54

8:39:25 to 8:55:56 PM MT. Last line: `PLAY PASS: 13 pass, 0 fail`

No answer changed. This run was left to finish on the game of build 1bbcb54 when build moved at 8:48:58 PM MT. What moved in the numbers (mean brightness of 255; before is the game of build 5722dee):

- C5, Antiquities: the picture with the room dark 43.9 (was 47.4); with the room lit 131.6 (was 132.1). That is the night light of Antiquities moved (rooms-b-37).
- C7, Service corridor: with the room lit 48.9 (was 145.4). That is the corridor's lamps at 9 (night-39), as on Quest in check-97; the dark picture 63.5 (was 62.6).
- The other seven cameras: within 0.4 of what they were. The share of the picture brighter than 16 is over 0.87 in every one of the nine.

## Build dffdb48 (chain179): built again, and the first rows on it

- 8:48:58 PM MT I saw build dffdb48 with game files changed (night-40 and xr-36: nine files under src/game/, src/capture/ and src/xr/). Nothing was started after the cameras.
- 8:56 PM MT: merged build 85ed0eb (b35e903) and built. The queue started again at 8:56:45 PM MT. Every row below ran on this game; I name it dffdb48, the chain's tip that holds the change.
- The reading I took of the order: the rows that night-40 touches first (R293, the cart and the chairs of the Service corridor: the corridor's three hiding spots H8, H9, H10 and the noise makers; R301: the prompts), then the cameras on Quest, the whole leaves on both settings (the corridor is on one side of every door), then the list as it stood; the cameras on desktop come round at its end.

No answer changed in any of these:

| Run | Time, PM MT | Last line | Numbers now (before) |
|---|---|---|---|
| hidesee H8 desktop | 8:56:45 to 8:59:34 | `PLAY PASS: 5 pass, 0 fail` | H8-3m 270 by 47.5; H8-6m 99 by 64; Lamplighter 99 by 50.3; Listener 164 by 34.9: each the same as on dab7e99. |
| hidesee H9 desktop | 8:59:34 to 9:02:49 | `PLAY PASS: 5 pass, 0 fail` | H9-3m 90 by 17.1 (90 by 16.9): one over the mean of 16 still; H9-6m 15 by 23.4 (the same); Lamplighter 120 by 43.7 (119 by 43.8); Listener 84 by 42 (the same). |
| hidesee H10 desktop | 9:02:49 to 9:05:38 | `PLAY PASS: 5 pass, 0 fail` | H10-3m 146 by 66.1 (145 by 66.3); H10-6m 96 by 61.9 (95 by 62.3); Lamplighter 132 by 44.8; Listener 165 by 35.4 (the same). |
| hidesee H8 Quest | 9:05:38 to 9:07:58 | `PLAY PASS: 5 pass, 0 fail` | H8-3m 285 by 46.3; H8-6m 101 by 63.1; Lamplighter 93 by 49.8; Listener 171 by 36.8: each the same as on 32afd8d. |
| hidesee H9 Quest | 9:07:58 to 9:10:47 | `PLAY PASS: 5 pass, 0 fail` | H9-3m 99 by 17.1 (98 by 16.9); H9-6m 16 by 20.9 (the same); Lamplighter 133 by 39.8 (132 by 39.8); Listener 100 by 38.9 (the same). |
| hidesee H10 Quest | 9:10:47 to 9:12:46 | `PLAY PASS: 5 pass, 0 fail` | H10-3m 145 by 62.8 (150 by 61.5); H10-6m 95 by 59.3 (94 by 59.7); Lamplighter 191 by 33; Listener 222 by 31.9 (the same). Before: game of build 32afd8d. |
| hides H8, H9, H10 desktop | 9:12:46 to 9:18:06 | `PLAY PASS: 4 pass, 0 fail` | Share over 16 of 255 with the grain averaged away, as left / turned round, in 100: H8 7.1 / 0.38 (the same as on da924fe); H9 16.37 / 0.05 (16.42 / 0.05); **H10 0.77 / 5.15 (the same as on da924fe)**. |
| hides H8, H9, H10 Quest | 9:18:06 to 9:22:43 | `PLAY PASS: 4 pass, 0 fail` | H8 7.97 / 0.4 (was 8.23 / 0.41 on 32afd8d); H9 16.65 / 0.05 (17.16 / 0.05); **H10 0.77 / 5.59 (was 0.68 / 6.67 on 32afd8d)**. |

In the hidesee rows the second answer is the same as the line in every row.

## H10, your open item (mail 296, point 4)

- Desktop: H10's better direction is 5.15 in 100 on the game of build dffdb48, the same number as on da924fe. It passes by 0.15; it is not within 0.1 of the bar, so by your grain ruling it is not ON THE BAR.
- Quest, new: H10's better direction is 5.59 in 100 (was 6.67 on the game of build 32afd8d). It passes by 0.59. So the Quest setting lost about one in 100 as the desktop did (5.84 to 5.15), between the games of builds 32afd8d and dffdb48.
- What took it away: UNKNOWN still. These runs do not show it: night-40 (the cart and the chairs) changed nothing in H10's desktop number, so the loss came earlier, between 32afd8d and da924fe. I have no run of H10's hides row on a game between those two.

## The record

`out/play.json`: **746 lines: 692 PASS, 40 FAIL, 14 NOT TESTED** (counted by a script; the same as in check-100). No line changed its answer; no line is new or gone.

Rows on which game: dffdb48: hidesee and hides H8, H9, H10 on both settings. 1bbcb54: the cameras desktop; hidesee and hides H7, H17, H18 on both settings; the leaves of D5 and D12 on both settings. 3eb2020: the leaves of the other six doors on both settings, the cameras Quest, hidesee H15 and H16 Quest. da924fe: the other hides on desktop, hidesee H21 to H23 desktop. ccd12a1: hidesee H15, H16, H19, H20 desktop. f289b74: the faults desktop. dab7e99: the dock on both settings. Everything else is older. (A run of a part of the hides writes hides/errors of its setting again with its own game: it says dffdb48 now on both settings.)

## The film's five

NOT RUN by me. READ from `out/determinism.json` at this tip: pass true, commit 05cdc40, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold.

## Open

- REQUEST: none.
- Nothing needs a ruling.
- The J1 lever row: not run; it waits for your hash (mail 305).

## The list from here, one check at a time

Running since 9:22:43 PM MT on the game of build dffdb48: the noise makers on desktop, then on Quest (the cart and the chairs of R293); the prompts on both settings (R301); the cameras on Quest; the whole leaves on both settings; J1 on desktop; the switches on both settings; the faults at full look; stand-ins, dawn, answers, catch, flow, the faults on Quest, armour, antiq, hidden, hideview, lean; the cameras on desktop; then step 5.
