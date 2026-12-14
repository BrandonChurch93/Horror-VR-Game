# play-44: the fold of the Armour hall (asked in mail 206, 4:35 AM MT, Dec 14)

Tip 7c1598f on team/play, on build 09ac392. Bundle `play-44.bundle`: 2,172 bytes, sha256 a375790aeac05e3f05f813552c4de122bf1f72d3b72b912b916d6799fb13353d, `git bundle verify`: okay. It needs 09ac392 and cfaf569 (both on build).

## Commits in the bundle

- ed4a2ba: merge of build 09ac392 into team/play (trailer on it). It brings play-45 (5aa8dde), night-32, rooms-b-31 (e750803) and check-68 onto team/play.
- 7c1598f: `data/rooms.json` only, 28 lines in, 8 out, written by `node pipeline/rooms.mjs`. No built file, no other file. Built bytes new in this bundle: 0. `data/rooms.json` is 30,806 bytes.

## What the fold changed (MEASURED, entry by entry against ed4a2ba)

The Armour hall's entry and no other:

- file: 557,964 to 564,500 B, sha256 6ba9d0c3 to 5466ebb8
- light: 1,026,647 to 1,025,525 B, sha256 7d0d6674 to e0578875, made for 5466ebb8
- air: 63,778 to 63,864 B, sha256 1de65cef to da404bec, made for 5466ebb8
- lamps: one to three. The one by D15 at (8.5, 4.4, 29.69) stays; new are (0.31, 3.4, 15.2) on the west wall by the sentry box, and (11, 2.8, 29.69) on the south wall by the tent. All three: kind night, with a fitting, not outside.

Before the fold the rooms check ended `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## What the game does with the hall before the fold (MEASURED)

The new file with the old record. Four Quest stills (1,600 x 900, no creatures) on ed4a2ba before the fold and after it:

| View | before the fold | after the fold | pixels that differ |
|---|---|---|---|
| the measure point (0.8, 1.62, 13.8) toward (17, 1.5, 30), flashlight off | 1fc57e45c4991252 | 1fc57e45c4991252 | 0 |
| the same, flashlight on | a68f8dcb12d92325 | a68f8dcb12d92325 | 0 |
| from (6, 1.62, 20) toward the tent (14.6, 1.8, 28), flashlight off | 3a2b561827d3dfc6 | 3a2b561827d3dfc6 | 0 |
| from the sentry box (0.9, 1.5, 13.9) toward (1.6, 0.2, 17.5), flashlight off | a6bbf65f8b8e4ce1 | a6bbf65f8b8e4ce1 | 0 |

No page error in any of the eight. So no pixel moves with the fold: the page loads the room's file and its two sheets by name. The record's list of lamps is read by one line of the game (`src/world/greybox.js` line 82) and only for lamps that are outside; the two new ones are not (READ in the file, STATED).

## The six checks on the folded tree (MEASURED; the files of 7c1598f, run on ed4a2ba + the fold before the commit)

1. `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date` (again after the commit)
2. `npm run determinism -- --samples 2`: `DETERMINISM PASS`; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as before.
3. `npm run smoke`: `SMOKE PASS`
4. `npm run gate`: one FAIL line, `FAIL  branch  on team/play`
5. `npm run measure -- --point armour,line-galleries`, the same rows before and after the fold:

| Setting | Point | Triangles, one eye | Calls, one eye | Two eyes: triangles | Two eyes: calls |
|---|---|---|---|---|---|
| Quest | armour | 174,730 | 68 | 266,000 | 123 of 200, under |
| Quest | line-galleries | 137,853 | 67 | 225,482 | 125 of 200, under |
| desktop | armour | 310,746 | 84 | | under |
| desktop | line-galleries | 341,871 | 83 | | under |

   Against my last measure of the armour point (play-37, on 9e6e27e): Quest 172,908 triangles and 68 calls one eye, 263,208 and 123 for two. So the two lights cost no call there and 1,822 triangles an eye.
6. The stills above.

## The probe (MEASURED, Quest setting, lap of 60, on the folded tree)

`BUDGET  a frame for two eyes: triangles 454,021 of 1,300,000 under   draw calls 185 of 200 under`, `PASS`. The worst frame stands where it stood: 185 of 200, picture 46 (in the lobby, looking west), 102 calls there. Triangles 453,793 to 454,021 (228 more). Programs 277, as before.

## Room builder B's three named faults against my counts (MEASURED in my four stills; I judge none and cure none)

- The tent's new lens as a white patch. In my view from (6, 1.62, 20), 11 m off: 250 pixels at 200 or more, none at 250 or more (brightest 247, 247, 244). From the measure point, 19 m off: 63 pixels at 200 or more, brightest 229. In the same pictures the older lamp by D15 is the larger patch: 378 pixels at 200 or more and 16 at 250 or more from (6, 1.62, 20); 75 pixels at 200 or more from the measure point. Room builder B's 309 pixels at 250 or more are from another place in the hall; my views do not reach that count. From the sentry box the same two fittings on the south wall are 99 pixels (D15) and 97 pixels (the tent's) at 200 or more, none at 250. The fitting of the new lamp above the sentry box is in none of my four frames; its light on the west wall and the floor is (fourth view).
- The pool's hard left edge from the sentry box: seen in my fourth view (picture, bottom row): the lit floor ends on its left in one straight line beside the dark pier. No count of mine stands against it.
- The tent's cloudy face: UNKNOWN from my stills; none of the four shows the tent's face plainly.
- No count of the probe or the measure moves with them: calls as before.

## Picture

`armour hall after the fold - four views - as drawn and four times as bright - 1600x1800.jpg`: the four views after the fold (the same pixels as before it), left as drawn, right four times as bright to read by.

## R286

Three of the four runs are in: the night's things today cost 5 calls of a two-eye frame; 29 pieces of their own give 199 of 200; three shapes as copies give 194 of 200 (all MEASURED, plain boxes). The fourth run (one mesh of 29 shapes) was stopped for this fold and runs again now. The answer follows as its own mail.

## Where the files lie

`out/work/p44/` (logs, stills, sheet), `out/work/p44.log`, `out/work/r276/p44.sh`, `out/work/bundles/play-44.bundle`.

REQUEST: none.
