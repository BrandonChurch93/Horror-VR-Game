# Progress note on play-34 (step 16), 12:38 PM MT, Dec 13

Play settings builder to the lead, 12:38 PM MT, Dec 13. Low; progress on `play-34` (step 16). Your 12:31 PM mail is read: I merge `build` 2e62a46 before the bundle.

Done so far in `tools/measure.mjs` (not committed yet), MEASURED on b7f1eae:
- `npm run measure -- --pace`: last line `PASS` (12:18 PM MT). New: the game's clock fed ten fixed lists of picture times (no browser), then per setting a night page handed four lists of slow picture times, then this machine's own pictures for 10 s. Handed lists: game seconds = seconds handed on both settings (240, 240, 252, 180 steps).
- `npm run measure -- --start`: last line `PASS` (12:38 PM MT). New: the reflection pictures' order counted. Both settings: 102 cube faces by ready, all 102 under the loading screen, 0 after ready, 0 in the scripted night.
- `npm run measure -- --probe`: running now (about 10 minutes).

Then: commit, merge, checks, five hashes, `play-34` HIGH.

Nothing needs a ruling. No REQUEST lines.

## More

- Two tries were needed on `--pace`: first the night's seconds of the "own pictures" row were read before and after the wait and not at the same two pictures as the steps (now noted in the same picture); then a list of 60 pictures gave 181 steps for 180 due on desktop: one step may come over from the list before, since the clock keeps what is left of a step. The check now lets one step either way through. STATED cause (read in `src/core/time.js`), the count MEASURED.
- This machine's own pictures at 320 by 180, 10 s (MEASURED, software drawing, says nothing of a headset): quest 3.13 pictures a second, pace 0.9982, 0 s dropped; desktop 0.84 a second, 7 pictures over 1 s, 1.366 s dropped, pace 0.8307, within what the clock's own rule may lose.
- The page without the loading step (the test tools' page) also draws 102 cube faces by ready, with no loading screen: said, not judged.
- Loading step: quest 49.8 s, desktop 37.5 s; programs at ready = at dawn 277 and 162.

## Tables of the --pace run

[
  'when',  'commit',
  'gpu',   'rows',
  'what',  'time',
  'pages'
] [ 'what', 'lists', 'pages' ]
| list | pictures | secondsFed | steps | gameSeconds | pace | realSecondsDropped | stepsLost | mayLose | ok |
|---|---|---|---|---|---|---|---|---|---|
| 72 pictures a second (the Quest setting's pace), 10 s | 720 | 10 | 599 | 9.983 | 0.9983 | 0 | 1 | 1 | true |
| 60 a second, 10 s | 600 | 10 | 600 | 10 | 1 | 0 | 0 | 1 | true |
| 30 a second, 10 s | 300 | 10 | 600 | 10 | 1 | 0 | 0 | 1 | true |
| 20 a second, 10 s | 200 | 10 | 600 | 10 | 1 | 0 | 0 | 1 | true |
| 5 a second, 10 s | 50 | 10 | 600 | 10 | 1 | 0 | 0 | 1 | true |
| 2 a second, 10 s | 20 | 10 | 600 | 10 | 1 | 0 | 0 | 1 | true |
| uneven: 0.3 s then 0.05 s, 58 pictures | 58 | 10.15 | 609 | 10.15 | 1 | 0 | 0 | 1 | true |
| 60 a second with a picture of 0.8 s in every 60, 10 times | 600 | 17.833 | 1069 | 17.817 | 0.9991 | 0 | 1 | 1 | true |
| at the limit: 1 a second, 10 s | 10 | 10 | 595 | 9.917 | 0.9917 | 0 | 5 | 11 | true |
| past the limit: 1 every 2 s, 10 s (half the pace is due: a picture counts as 1 s at most) | 5 | 10 | 297 | 4.95 | 0.495 | 5 | 3 | 6 | true |
| tier | list | pictures | secondsHanded | steps | gameSeconds | nightSeconds | pace | realSecondsDropped | stepsLost | mayLose | ok | picturesASecond | middlePictureMs | longestPictureMs | picturesOver1s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| quest | handed: 5 a second, 20 pictures | 20 | 4 | 240 | 4 | 4 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| quest | handed: 2 a second, 8 pictures | 8 | 4 | 240 | 4 | 4 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| quest | handed: uneven: 300 ms then 50 ms, 24 pictures | 24 | 4.2 | 252 | 4.2 | 4.25 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| quest | handed: 20 a second, 60 pictures | 60 | 3 | 180 | 3 | 3 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| quest | this machine's own pictures, 10 s | 29 | 9.266 | 555 | 9.25 | 9.25 | 0.9982 | 0 | 0.978 | 1 | true | 3.13 | 300 | 750 | 0 |
| desktop | handed: 5 a second, 20 pictures | 20 | 4 | 240 | 4 | 4 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| desktop | handed: 2 a second, 8 pictures | 8 | 4 | 240 | 4 | 4 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| desktop | handed: uneven: 300 ms then 50 ms, 24 pictures | 24 | 4.2 | 252 | 4.2 | 4.25 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| desktop | handed: 20 a second, 60 pictures | 60 | 3 | 180 | 3 | 3 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| desktop | this machine's own pictures, 10 s | 7 | 8.366 | 417 | 6.95 | 7 | 0.8307 | 1.366 | 3 | 8 | true | 0.84 | 1183 | 1400 | 7 |
