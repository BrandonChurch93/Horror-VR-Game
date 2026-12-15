# check-122: the fire panel (J10) on the tip of chain195, each row in both halves of the blink: four PASS on each setting (hand-play checker)

Sent 8:17 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN. High: a finished piece you asked for (your mails 423 and 428, point 3 a).

## What is sent

- `check-122.bundle`: `origin/build..team/check`, 13 commits, tip 309df9d, which holds build 9ff6a4b (build was 9ff6a4b when I fetched at 8:16:51 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (counted with grep in each of the 13 commits: 1 each). The first eight are those of check-121.
- Files against build 9ff6a4b: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`, `tools/play.mjs`. No game file.
- The record `out/play.json`: 794 lines, 722 PASS, 58 FAIL, 14 NOT TESTED (counted by python from the file at the tip): the same counts as in check-120 and check-121. Failing by kind and setting: buttons desktop: 15; buttons quest: 15; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3. The lines that changed against check-121 are the eight of J10 (four on each setting): their answer is the same (PASS), they are now of the game of build 27ce6f6 and carry both halves. No other line changed (compared line by line with my copy of the record as it was at check-121: 8 lines differ, these). The failing lines word for word are in check-120.md and stand as there.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as build 9ff6a4b's (`git diff --quiet origin/build team/check -- out/determinism.json` exit status 0).
- Pictures, two: `sheet-buttons-J10-desktop.jpg` (1,600 by 2,076) and `sheet-buttons-J10-quest.jpg` (1,600 by 2,052), each looked at three ways (480 wide, full size part by part, brightened four times). They are sent because one thing in them is still wrong (the stand with the flashlight on in the dim half, your open item for the quality rounds).
- `players-eye.md`, the whole text again: finding 37 (f) and the head changed (below).

## Which game, which tip

- The game is that of build 27ce6f6 (chain195: rooms-c-31, night-44, play-66, play-67), which I merged and built at 7:57 AM MT, before your line was here; your mail 428 names the same tip. Each of the eight rows names it (their commit field is my merge 3159230).
- Build went on to 9ff6a4b while the runs went (rec185). Of the game's files it changes one line of `package.json` (the script `telllight`); `src`, `data`, `config`, `public` and `index.html` are the same (`git diff --quiet` exit status 0). I did not build again for it.
- These rows are AFTER play-66. The built game holds it: the page's code has `noShadowUnder` 0.02 where the one before had 0.03 (read from the two built files).

## The eight rows: 1 m in front of each button, flashlight off and on, each in both halves, both settings

Bar (your mail 205, unchanged): half of the part's own pixels over 12 of 255, and 16 in the mean, against the same picture without the part; from 1 m; the setting named in each row; the flashlight off or on as the row says. By your ruling 423 a row is PASS only when the part is made out in the dim half and in the bright half; the row is the worse half. Every row answers for the part as the game draws it by itself while its fault is on (`drawn by the game true` in each line the run printed).

- Desktop, recorded, 7:57:38 to 8:08:35 AM MT: "PLAY PASS: 4 pass, 0 fail", errors none.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J10-silence-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 70 by 21.5: made out; beside the dot 48 of 56 by 21.8: made out; in colour 72 by 82.3; the mark's red 102.2 | 64 of 72 by 81.7: made out; beside the dot 48 of 56 by 91.7: made out; in colour 64 by 188; the mark's red 252.5 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 136 by 21.7: made out; beside the dot 105 of 120 by 21.9: made out; in colour 139 by 86; the mark's red 103.1 | 122 of 141 by 85.6: made out; beside the dot 106 of 125 by 90.7: made out; in colour 122 by 195.9; the mark's red 253.4 | in both halves |
| buttons/J10-silence-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 54 of 70 by 25.6: made out; beside the dot 44 of 56 by 27.8: made out; in colour 72 by 42.1; the mark's red 124.7 | 64 of 72 by 36.3: made out; beside the dot 48 of 56 by 40.1: made out; in colour 64 by 130.9; the mark's red 251 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 14 of 136 by 17.9: NOT made out; beside the dot 12 of 120 by 17.9: NOT made out; in colour 136 by 60.5; the mark's red 115.8 | 122 of 141 by 59.4: made out; beside the dot 106 of 125 by 62.3: made out; in colour 122 by 161.8; the mark's red 242.9 | in the bright half only |
| buttons/J10-reset-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 70 by 21.6: made out; beside the dot 48 of 56 by 21.9: made out; in colour 72 by 82.6; the mark's red 102.3 | 64 of 72 by 81.8: made out; beside the dot 48 of 56 by 91.8: made out; in colour 64 by 189; the mark's red 252.4 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 136 by 21.8: made out; beside the dot 105 of 120 by 22: made out; in colour 138 by 86.7; the mark's red 102.9 | 121 of 140 by 86.5: made out; beside the dot 105 of 124 by 91.8: made out; in colour 121 by 198.8; the mark's red 253.7 | in both halves |
| buttons/J10-reset-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 51 of 70 by 24.9: made out; beside the dot 44 of 56 by 26.3: made out; in colour 72 by 41.5; the mark's red 119.6 | 64 of 72 by 37.3: made out; beside the dot 48 of 56 by 41.1: made out; in colour 64 by 132.4; the mark's red 247.3 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 19 of 136 by 17.4: NOT made out; beside the dot 17 of 120 by 17.3: NOT made out; in colour 137 by 60; the mark's red 109.7 | 121 of 140 by 59.5: made out; beside the dot 105 of 124 by 62.4: made out; in colour 121 by 163.4; the mark's red 249.9 | in the bright half only |

- Quest setting, recorded, 8:08:35 to 8:15:31 AM MT: "PLAY PASS: 4 pass, 0 fail", errors none.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J10-silence-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 64 by 22.6: made out; beside the dot 48 of 52 by 23: made out; in colour 72 by 87.8; the mark's red 107.1 | 72 of 72 by 84.2: made out; beside the dot 56 of 56 by 91.9: made out; in colour 72 by 206.5; the mark's red 242.8 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 137 by 22.8: made out; beside the dot 105 of 121 by 22.9: made out; in colour 139 by 91.4; the mark's red 108.8 | 139 of 139 by 87.7: made out; beside the dot 123 of 123 by 91.7: made out; in colour 139 by 215.1; the mark's red 244 | in both halves |
| buttons/J10-silence-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 56 of 64 by 27.4: made out; beside the dot 44 of 52 by 30.4: made out; in colour 72 by 46.8; the mark's red 127.3 | 72 of 72 by 40.6: made out; beside the dot 56 of 56 by 43.9: made out; in colour 72 by 144.6; the mark's red 247.4 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 11 of 137 by 20.6: NOT made out; beside the dot 7 of 121 by 23.5: NOT made out; in colour 139 by 63.7; the mark's red 118.5 | 139 of 139 by 62.8: made out; beside the dot 123 of 123 by 65: made out; in colour 139 by 178.1; the mark's red 251.3 | in the bright half only |
| buttons/J10-reset-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 64 by 22.6: made out; beside the dot 48 of 52 by 23: made out; in colour 72 by 87.8; the mark's red 107.2 | 72 of 72 by 84.2: made out; beside the dot 56 of 56 by 91.9: made out; in colour 72 by 206.5; the mark's red 243 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 136 by 22.8: made out; beside the dot 105 of 120 by 23: made out; in colour 138 by 91.9; the mark's red 108.9 | 138 of 138 by 88.2: made out; beside the dot 122 of 122 by 92.2: made out; in colour 138 by 216.2; the mark's red 243.6 | in both halves |
| buttons/J10-reset-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 56 of 64 by 26: made out; beside the dot 44 of 52 by 28.9: made out; in colour 72 by 46.2; the mark's red 122.3 | 72 of 72 by 41.7: made out; beside the dot 56 of 56 by 45: made out; in colour 72 by 146.4; the mark's red 250 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 24 of 136 by 16.9: NOT made out; beside the dot 20 of 120 by 17.1: NOT made out; in colour 138 by 63.8; the mark's red 114 | 138 of 138 by 62.4: made out; beside the dot 122 of 122 by 64.6: made out; in colour 138 by 178.2; the mark's red 246.5 | in the bright half only |

"In colour N by M" is the second number of your ruling 2 (N pixels of the picture differ in red, green or blue by more than 12 of 255, by M in the mean of the greatest); it does not count. "Beside the dot" is the second count of your mail 420 (the part's own pixels not under the game's aiming dot); it changes no answer.

So: at 1 m each of the two buttons is made out with the flashlight off and with it on, in both halves of the blink, on both settings. All eight rows are of the dim half, the worse one. No row of the Lobby's two buttons fails (you say these rows decide your ruling 2 of mail 427 to room builder B).

## What play-66 changed in my pictures

Nothing that counts. Every number of the eight rows and of the stand, in both halves, is the same to the last figure as in my test on the game of build a2d4bb0 (check-121; before play-66), on both settings. Quest: 32 of 32 pictures are the same bytes as there. Desktop: 31 of 32 are the same bytes. The one that differs (from the stand, flashlight on, the eyes on 'silence', the dim half, the picture with the part) differs in one pixel, x 473 y 275 of 960 by 540, by 1 of 255 in green (117, 18, 24 now; 117, 19, 24 before): a red pixel of the mark, the next one to the left of the button 'silence'. Whether that is the button's shadow or a dust speck: UNKNOWN.

What I did not take: a view from the side. My rows look straight at each button from 1 m and from the fault's own stand; the shadow you describe (your picture 398, the flashlight from the side) is not in those views. NOT TESTED by me.

## The view from the fault's own stand (0.78 m), a look beside the rows, not a row (your ruling 3)

- Flashlight off: the two buttons made out in both halves on both settings.
- Flashlight on: made out in the bright half only, on both settings. In the dim half: desktop 14 of 136 pixels (silence) and 19 of 136 (reset); Quest 11 of 137 (silence) and 24 of 136 (reset). The same as before play-66. It stays your open item for the quality rounds; it is the one thing wrong in the two sheets (third row of each, third picture, and the last two pictures).

## The player's eye

Finding 37 (f) is written anew for this game and for your rulings (both halves count; colour does not; the stand is a look and an open item). The head's count line now reads the time of this count. Nothing else changed. The whole text is attached as `players-eye.md` for you to replace `kit/reviews/players-eye.md`.

## Answers to your mail 428

- 3 a: this mail. 3 b (the lever of J1, flashlight off and on, both halves, both settings): running. Desktop since 8:15:31 AM MT, recorded, then the Quest setting; they come as check-123, high, as soon as both are through.
- 4, R372 of room builder B (J6 and J11 again with my own run on both settings, and the views from inside H11, H12 and H22, when rooms-b-43 and the fold R371 are on build): taken. I will not answer the rows of J6 and J11 for good before the fold is on build. If rooms-b-43 comes on build without the fold, say whether you want a look in between; I take none unless you ask.
- 5, the dust speck: perhaps met once: the one pixel above (one of 64 pictures against the game before play-66, by 1 of 255, in the flashlight's light, beside the button). Between two runs on the same game I did not meet it today: the first rounds of my two tests of check-121 were the same bytes as the recorded runs in 16 of 16 pictures each. The pair of check-120 that differed (reset from the stand, flashlight off, at most 19 of 255 over the whole picture) is another thing: the flashlight was off. Its cause is UNKNOWN still.
- Your way to read check-121's reading (the second half for every row of the kind buttons) stays: noted.

## What runs now and next

- Running since 8:15:31 AM MT on the game of build 27ce6f6: the rows of the lever of J1 on desktop (recorded, flashlight off and on, both halves), then the same on the Quest setting. They come as check-123.
- After J1: the tries 3 of J7 and J12 in the new form (third try and both halves at once) on the newest game, Quest tries 2 and 3, the other half for the hoist button of J5; then the list of the standing order (every kind again on the newest game), desktop first.

## UNKNOWN

- Whether the one pixel that differs after play-66 is the button's shadow or a dust speck.
- What the rows of J1 give with the red light of night-44: not through yet.
- The other half for the hoist button of J5: not measured yet.

## REQUEST

None.
