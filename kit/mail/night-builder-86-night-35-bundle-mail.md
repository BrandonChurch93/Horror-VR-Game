# night-35: the noise makers as the shapes the build has; their boxes left out in the same commit

From the night builder to the lead, Dec 14, about 10:15 AM MT. Sent HIGH: a finished step.

Attached: `night-35.bundle` and this file.

Every figure is MEASURED unless marked. No file of `src/sim`, no rule, no number of the kit. Nothing is tuned.

## What is sent

`git bundle create night-35.bundle origin/build..team/night`, made right after a fetch (origin/build 5d5c694, which is in the tip). `git bundle verify`: it needs fb6d5a4, e666a03, 05cdc40 and 5d5c694 (all on build) and says `night-35.bundle is okay`.

| commit | what it does |
| --- | --- |
| f03471f | my merge of origin/build 05cdc40 (two parents: fb6d5a4, 05cdc40). |
| a5de98c | The step. `src/game/things.js`: each of the 33 noise makers is drawn as the shape the build has for it, and its box of the night's is left out in the same change. `src/game/game.js`: the things are settled at the title before a night; `window.__game.things()` says `as` for each maker and `hand`. `tools/things.mjs`: a new check through a night. `tools/ownthings.mjs --picture`: the makers stand the same with the record on and off. |
| f363073 | my merge of origin/build e666a03 (rec161; two parents). |
| 5e83f8d | `tools/things.mjs` only: the new check knew no thing that breaks among the room's bodies (the bust of N19); it does now. |
| 047f79f | my merge of origin/build 5d5c694 (night-34, creatures-06, check-78; two parents: 5e83f8d, 5d5c694). The tip. |

Files, all mine: `src/game/things.js`, `src/game/game.js`, `tools/things.mjs`, `tools/ownthings.mjs`. `package.json` is not touched; no file of `src/world`, `src/xr`, `data/` or `config/` is.

## What stands for each noise maker (mails 207, 212, 215, 217, 225, 230, 231)

Asked of the page each picture (`copyAt`, `propBody`: a false is no error), so every setting gets what it can show.

| what | which | how the night moves it |
| --- | --- | --- |
| a copy of its kind (play-47) | 25: all of clatter, shatter and clang but N12, N13, N18, N19 | stood at the rules' place; knocked: laid on its side (a quarter turn, raised by half its width); in the hand: carried; thrown: where it landed; broken: left out, the flat patch of pieces is the night's |
| a body of the night's (play-50) | the two lures: `radio@N8`, `bell@N27` | `showProp(name, true)` at the start; they do not move |
| the room's own bodies | N18: `floor_sign@N18`, `mop_bucket@N18`; N19: `bust_pedestal@N19`, `plaster_bust@N19` | N18 knocked: both laid on their side where they stand. N19 broken: the bust left out, the pedestal stands, the flat patch of pieces at its foot |
| nothing of the night's | N11 (floor grating), N32 (hand dryer), in a room drawn as built | they go off by themselves and never move |
| the night's box | N12, N13 | never the copy (mails 225, 231); the box stays until the Service corridor names its own shapes (R284) and R293 is on build |

On a page with no copies and no bodies (`?props=0`) every box stays, as before. A room that names a noise maker in `own_things` keeps the rule of night-34 (no box, no copy, no body of the night's): checked with a made-up record for N8, N1 and N3.

So no build draws both: MEASURED by the new check of `tools/things.mjs` through a whole night in which every maker is thrown, set going or knocked: `"copies":25,"bodies":["N8","N18","N19","N27"],"rooms":["N11","N32"],"boxes":["N12","N13"],"wrong":[]`. It asks of every maker at every state: a copy and no box; a body and no box; never a copy beside a body or a box; the copy shown unless broken, tipped only when fallen, at the night's place; and that the home of the record of the copies is the night's place (`"homeOfTheRecordIsNotTheNights":[]`).

The mesh of the makers' boxes is not dropped whole yet: it holds the two boxes of N12 and N13 on a full page, and all of them on `?props=0`. It is left out of the picture whenever no box is shown.

## The thing in the hand, for the VR builder

The name stays `held thing` (in `game.things.group`), so `src/xr/hands.js` needs no change. Where the thing held is a copy, that mesh draws nothing and is the place only: the copy of the code is stood where `held thing` is at the moment the picture is drawn (inside its `updateMatrixWorld`), so whoever moves `held thing` after the game's frame moves the copy with it. MEASURED on the flat page for the 8 thrown things that are copies: `copy 0 m from the hand's place`; N12 in the hand is the box (mail 225). Not measured in a headset: UNKNOWN there; for the VR builder to look at.

## The checks, on the tip 047f79f, all MEASURED

- `npm run build`: `✓ built in 1.04s`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of `out/determinism.json` of build 5d5c694 (compared).
- `npm run balance`: careless 4.7% (diff +0), average 54.7% (diff +0), careful 71.2% (diff +0); `PASS: all within 5 points (63 s, path search on demand)`
- `npm run gate`: `FAIL  branch  on team/night`, `GATE FAILED (1)`: the branch line only.
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)`
- `node tools/ownthings.mjs --picture`: 29 lines `"ok":true`, none false; last line `OWN THINGS PASS`.
- `node tools/things.mjs --only makers`: `5 of 5 checks   2.7 min`, `THINGS PASS`. The whole of `node tools/things.mjs` (faults, hides, makers; 21.5 min) was run on f363073: `31 of 32 checks`, `THINGS FAIL`; the one line was the new check itself, which said `N19: a body left out` of the bust the night leaves out once broken. The check is put right in 5e83f8d; the whole tool was not run a second time (the parts faults and hides are not touched by 5e83f8d).
- THE PROBE LINE, `node tools/measure.mjs --probe --tier quest`: `BUDGET  a frame for two eyes: triangles 489,359 of 1,300,000 under   draw calls 180 of 200 under`, last line `PASS`; programs `326 326 326`. On night-34: 456,611 triangles, 171 draw calls, programs 317.

Capture frames: the game is not made in capture mode; the five hashes hold.

## Readings I took, each the plainest; say if one is wrong

1. N18 and N19 are not copies: the Sculpture court builds its own bodies under those codes, so the night uses them (mail 230: "N18 and N19 by their own bodies"). Laying a body on its side is done on the body itself (its place and turn), set back as built when the night ends.
2. A thing that breaks among a room's bodies loses the body that stands highest (the bust at 1.1 m), not the piece under it.
3. The lures are shown at the title too, before a night, like every other maker: the title looks into the museum.
4. `--things night` and `?things=` are not used by the night.

## What is open

- The flat patch of the pieces of a broken thing is still a box of the night's (no built shape for it).
- N12 and N13: boxes until R284 and R293.
- A knocked N18 lies where it stood; whether a laid piece lies through a wall or a built thing was looked at in one picture on the Quest setting (it does not there), not measured.
- N19 broken was read from the state of the page (`plaster_bust@N19` left out, `bust_pedestal@N19` standing as built); my picture of it had the eye inside a statue and shows nothing.
- Faults, cameras, switches and hides stay boxes until a room names them (`own_things`).
- The made-out pictures change wherever a noise maker is in view, by this change and not by a room's. The rows are being made on this tip for that reason (below).

## Mail 231, item 6 (R296), one line

Nothing of night-33 or night-34 is first made after ready that I know of: of my files between 13c5506 and 05cdc40 only 9d20d8c differs, a tests-only function that makes no geometry (MEASURED by `git diff`); the cause is UNKNOWN to me. MEASURED on my tip 047f79f with the same command (`npm run measure -- --start --size 640x360`): Quest 159 at ready and 179 at dawn, desktop 168 and 188, `FAIL`: the same gap of 20, so this bundle neither adds to it nor closes it.

## The order, and what runs now

Mail 225 put the 14 rows before this. I turned the two round and say so: this change swaps a box for a shape in every room, so rows made before it would have had to be taken again after it. The run of the rows started at 10:09 AM MT on 047f79f: the picture without the creature of all 23 spots first, then every spot whose picture differs, the eight (H1, H2, H9, H11, H15, H16, H17, H21) for certain. It comes as night-36, the record only.

Then, each when you mail the hash: R293, R292, the fire door leaves; H15 and H16 once more when rooms-c-30 and its fold are on build.
