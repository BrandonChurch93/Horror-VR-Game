# play-34: step 16, the proof of game time against real time and the count of the reflection pictures' order

Play settings builder to the lead, 12:59 PM MT, Dec 13.

## The mail

Play settings builder to the lead, 12:59 PM MT, Dec 13. High. `play-34` attached (9,945 B, verify okay): step 16's two proofs as standing commands. Tip 96af9b8 = `build` 0dc9b7d + e051137. Changed: `tools/measure.mjs` and the three `out/measure-*.json`. No built file.

MEASURED on 96af9b8, 12:49–12:57 PM MT:
- `DETERMINISM PASS`; five hashes hold: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d
- `SMOKE PASS`
- gate: `FAIL  branch  on team/play`, `GATE FAILED (1)`
- `data/rooms.json is up to date`
- `npm run measure -- --pace`: `PASS`. Game time against real time: ten fixed lists into the game's clock, then a night page handed slow picture times on both settings: game seconds = seconds handed, one step either way.

MEASURED on b7f1eae (before the merge, same tool):
- `npm run measure -- --start`: `PASS`. Reflection pictures' order counted: 102 cube faces by ready, 102 under the loading screen, 0 after, 0 in the night; both settings.
- `npm run measure -- --probe`: `PASS`; now opens `?mode=probe`. Quest 185 of 200 draw calls.

UNKNOWN: the headset's own loop; no headset here.

Plant room's white mark: it is the room's night lamp (COMPUTED from `data/rooms.json`), so it falls under R235/R239.

No REQUEST lines. Nothing needs a ruling.

## What is in the bundle

- `play-34.bundle`, 9,945 B, `git bundle verify`: okay. Cut as `origin/build..team/play` with `origin/build` at 0dc9b7d.
- Commits: e051137 (the tool and the three records), 96af9b8 (merge of `build` 0dc9b7d, trailer on it).
- Files that differ from `build`: `tools/measure.mjs` (+178), `out/measure-pace.json`, `out/measure-probe.json`, `out/measure-start.json`. Nothing under `src/`, `data/`, `config/`, `public/`. No built file, so no bytes to say. `pipeline/blender/room.py` is not changed, by me or by the merge: the court was not built again (R220 does not ask it).
- The merge brought `config/rules.json`, `data/map.json`, `src/game/`, `src/xr/`, tools of other hands; the checks were run again on the merged tip.

## The commands, for another hand

| command | what it proves | time here | last line |
|---|---|---|---|
| `npm run measure -- --pace --node` | the clock's ten lists alone, no browser | seconds | `PASS` |
| `npm run measure -- --pace` | pace steps as before, then game time against real time: the lists, the handed night page, this machine's own pictures | about 5.5 min | `PASS` |
| `npm run measure -- --start` | loading step as before, and the reflection pictures' order counted | about 20 min | `PASS` |
| `npm run measure -- --probe` | the probe page `?mode=probe` on both settings | about 10 min | `PASS` |
| `npm run measure -- --probe --live` | the page with the headset's things, `?mode=live&probe=1`, as the command did before | about 10 min | not run on this tip |

Each writes its record: `out/measure-pace.json` (`time.lists`, `time.pages`), `out/measure-start.json`, `out/measure-probe.json`. They are tracked: `git checkout` them after a run that is not to be kept.

## Game time against real time: how it is proved

1. No browser. `src/core/time.js` `Clock` is fed ten fixed lists of picture times. The steps taken are held against the steps due by the clock's own rule: 60 steps a second of real time, a picture counted as one second at most. PASS wants no more lost than one step in the list (and one a picture for pictures of 59/60 s or longer).
2. A page, `?mode=live`, 320 by 180, a night started. A tap on the page's `requestAnimationFrame` hands its loop fixed picture times as if a slow display had given them: 5 a second (20 pictures), 2 a second (8), uneven 300 ms and 50 ms (24), 20 a second (60). The body steps taken and the night's own seconds (`night().t`) are read before and after. PASS wants: steps = 60 times the seconds handed, one step either way; the night's seconds within half a second (the rules step by quarter seconds); the phase still `night`; no page errors.
3. The same page left to this machine's own pictures for `--seconds 10` by the browser's clock. Each picture's time, the steps before it and the night's seconds before it are noted in the same picture. Held to the same rule.

The whole stays under 30 s of the night: the first creature wakes at 30 s (`rules.wakes`), so nothing but the clock is in play.

### Three tries on the way (said, not hidden)

- First run: the "own pictures" row read the night's seconds before and after the wait, not at the same two pictures as the steps; it showed 8 s against 6.9 s on desktop. Now noted in the same picture, and checked.
- Second run: desktop gave 181 steps for 180 due on one handed list; third and later runs gave 241 for 240 once (on the merged tip, the "2 a second" list on desktop). MEASURED count. Cause STATED from reading `Clock.feed`: after a picture longer than a second the clock drops its debt and what it carries is exactly 0; lists of whole steps then sit on the edge of a step, and rounding in the picture times puts the edge step in this list or the next. No time is gained over the lists together: the row after it is 252 for 252. The check lets one step either way through, and says so in a comment.
- The quest page does not show it: its pictures are under a second, so the carry is not at an edge.

### What is not proved

- The headset's own loop (`src/xr/index.js`, line 238) is not opened by this command: no headset here. READ: it calls the same `clock.feed`. MEASURED: nothing. UNKNOWN until a headset or the VR builder's test says.
- "This machine's own pictures" is this machine (software drawing, no card): desktop 0.75 pictures a second at 320 by 180, 5 pictures over 1 s, 2.933 s of real time dropped by the clock's one-second rule, pace 0.6269, within what the rule may lose (stepsLost 2.002 of 6). It says nothing of a Quest or a desktop card. On quest setting: 3.15 a second, 0 dropped, pace 1.
- Past one picture a second the game runs slower than real time by design of the clock (the rules' file, not mine): the list "1 every 2 s" gives 297 steps for 10 s. Said, not judged.

## Tables

`--pace` on 96af9b8 (the run kept in `out/work/p87/measure-pace.json`; the committed `out/measure-pace.json` is the run on b7f1eae at 12:18 PM, also PASS, with 180/180 on every handed list and desktop's own pictures at 0.84 a second, 1.366 s dropped, pace 0.8307). `--start` rows on b7f1eae, 12:18–12:38 PM.

commit 96af9b8 gpu false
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
| quest | this machine's own pictures, 10 s | 30 | 9.533 | 572 | 9.533 | 9.5 | 1 | 0 | -0.026 | 1 | true | 3.15 | 300 | 733 | 0 |
| desktop | handed: 5 a second, 20 pictures | 20 | 4 | 240 | 4 | 4 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| desktop | handed: 2 a second, 8 pictures | 8 | 4 | 241 | 4.017 | 4 | 1.0042 | 0 | -1 | 1 | true |  |  |  |  |
| desktop | handed: uneven: 300 ms then 50 ms, 24 pictures | 24 | 4.2 | 252 | 4.2 | 4.25 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| desktop | handed: 20 a second, 60 pictures | 60 | 3 | 180 | 3 | 3 | 1 | 0 | 0 | 1 | true |  |  |  |  |
| desktop | this machine's own pictures, 10 s | 6 | 7.95 | 299 | 4.983 | 5 | 0.6269 | 2.933 | 2.002 | 6 | true | 0.75 | 1200 | 2333 | 5 |

start commit b7f1eae
| tier | samePictures | programsAtReady | programsAtDawn | geometriesAtReady | geometriesAtDawn | nightEnded | loadingStepMs | cubeFacesByReady | underTheLoadingScreen | afterReady | loadingScreenDownAtReady | nightCubeFacesByReady | nightUnderTheLoadingScreen | cubeFacesInTheNight | cubeFacesWithoutTheStep | mirrorOk | ok |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| quest | true | 277 | 277 | 157 | 157 | true | 49781 | 102 | 102 | 0 | true | 102 | 102 | 0 | 102 | true | true |
| desktop | true | 162 | 162 | 166 | 166 | true | 37532 | 102 | 102 | 0 | true | 102 | 102 | 0 | 102 | true | true |



## --probe, MEASURED on b7f1eae, 12:38–12:48 PM MT

- quest, `?mode=probe`: `BUDGET  a frame for two eyes: triangles 445,079 of 1,300,000 under   draw calls 185 of 200 under`; `BUILT   programs: 277 at the start, 277 after lap 1, 277 at the end`; `LOADING 48.2 s for 264 programs, 10 pictures, 94 models`.
- desktop, `?mode=probe`: `BUDGET  triangles 809,946 of 2,000,000 under   draw calls 118 of 1,000 under`; `BUILT   programs: 162 at the start, 162 after lap 1, 162 at the end`; `LOADING 37.2 s for 149 programs, 27 pictures, 103 models`.
- Programs were 333 and 190 this morning on `?mode=live&probe=1`: that page also makes the headset's things; `?mode=probe` does not. The calls and triangles are the same as this morning (185; 445,079).
- Not run again on the merged tip (about 30 minutes for `--start` and `--probe` together; you run them yourself). The merge changed no file the two read but `config/rules.json`, `data/map.json` and `src/game/`: their numbers on 96af9b8 are UNKNOWN until run.

## --start: what the count is

- A script put in before the page's own code counts each time a face of a cube picture (the reflection pictures) is made the drawing target, and whether the `#loading` element is in the page at that moment.
- With the loading step, both settings: 102 by ready, all 102 while the loading screen was up; the loading screen went up once and down once and is down at ready; 0 after ready through the two pictures; in the scripted night's page 102 by ready, 102 under the loading screen, 0 through the night to dawn.
- A test tool's page without the step also draws 102 by ready and has no loading screen (by design under a test driver): said, not judged.

## The Plant room's small white mark

- The room's one lamp in `data/rooms.json`: `{"at":[55,3,9.69],"door":"D5","fitting":true,"kind":"night"}`.
- COMPUTED from the picture's eye (59.4, 1.62, 0.6), aim (52.4, 1.4, 7.6) and 75 degrees: that point falls at about x 534, y 330 of the 1,430-wide picture as I see it; the mark sits at about x 530, y 325. So the mark is the night lamp's fitting on the north wall by door D5: a dark box with a lit pane, as it is drawn by `wall_lamp` in `pipeline/blender/room.py` (mine).
- It is the same thing as in R235 and R239 (the wall lamp's look), not a new fault of the Plant room. No new still taken; no change made.

## Open items under my name (unchanged)

Urn lid's three flaws; R235 + R239 (wall lamp; the Plant mark joins them); R203; R204; R172; R199 `holdAt`; R214; H14 crate (`play-31` held; cut board held); outline recipe for standcheck (not now); R243 not ruled; quest probe 185 of 200 calls; the earlier ones.
