# night-52: the part pass for the Staff room and the rooms joined to it

Written 12:21 AM MT, Dec 16 (read from the clock). From the night builder to the lead.

## What is sent

night-52.bundle: `origin/build..team/night`, tip dd16c66, which holds build 507d42a (fetched and checked in the call that made the bundle). Build has not taken night-49, night-50 or night-51 yet, so the bundle holds their commits again, unchanged: 58f72d2, 61615ca, 3211d3b, 904cb91 (night-49), f36c8cc (night-50), d072ab4 (night-51). One new commit:

- dd16c66: out/hides-held.json and out/hides-held.md alone. The part pass of mail 446 point 3.

## The part pass

- From which commit to which: build 854d039 (the build the part pass of night-49 was made on) to build 507d42a.
- The tip the pass was begun on and made on: d072ab4, which holds the pushed build 507d42a. No built file of a room differs between the tip and 507d42a (MEASURED, git diff; what differs: config/rules.json, src/game/game.js, session.js, things.js, tools/handlight.mjs, tools/parts.mjs, the two files of the table).
- Rooms whose built files changed (MEASURED, git diff 854d039..507d42a over public/rooms, data/rooms, data/rooms.json): the Staff room alone (staff.glb, staff_light.exr, staff_air.exr, data/rooms/staff.json and its copy in data/rooms.json; rooms-c-36, the wall phone of J2). Its spot: H6.
- Rooms taken as joined, one join out (MEASURED, the doors of data/map.json): the Service corridor (H8, H9, H10; door D4), the Workshop (H5; door D8), the Plant room (H7; door D9).
- Not covered: H1 to H4, H11 to H23.

Commands, all on d072ab4:

- `node tools/madeout.mjs --hides all --only H5,H6,H7,H8,H9,H10 --empty --hold --tag e23 --tier desktop` (and `--tier quest`): exit 0 both, 6 pictures each.
- `node tools/madeout.mjs --hides all --only H6 --hold --tag m-p23 --tier desktop` (and `--tier quest`): exit 0 both, 6 rows each.

The picture without the creature, held against the kept picture of the table's rows at the same seed and step (MEASURED):

| spot | room | rows made on | desktop | Quest |
| --- | --- | --- | --- | --- |
| H5 | Workshop | afd7976 | the same file | the same file |
| H6 | Staff room | afd7976 | 4,972 pixels differ | 5,628 pixels differ |
| H7 | Plant room | bc34964 | the same file | the same file |
| H8 | Service corridor | bc34964 | the same file | the same file |
| H9 | Service corridor | bc34964 | the same file | the same file |
| H10 | Service corridor | afd7976 | the same file | the same file |

- Stood by the picture alone: H5, H7, H8, H9, H10. Their rows stay as they are, on the tips they name.
- Measured again: H6, all six cells on both settings, the tool's own places, seed 1, step 160. No place given by hand, no cell not taken.

H6 before (afd7976) and after (d072ab4), squares that count (squares that differ at all) by the mean, the line's answer (MEASURED):

| setting | | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | before | 111 (948) by 22.5, yes | 476 (1084) by 39.5, yes | 191 (394) by 25.1, yes | 6 (221) by 18.4, NO | 980 (2146) by 36, yes | 15 (93) by 34.5, yes |
| desktop | after | 111 (948) by 22.5, yes | 476 (1083) by 39.5, yes | 192 (394) by 25, yes | 6 (221) by 18.4, NO | 980 (2147) by 36, yes | 15 (93) by 34.5, yes |
| Quest | before | 120 (970) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1035 (2208) by 37.3, yes | 23 (96) by 28.7, yes |
| Quest | after | 120 (971) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1034 (2208) by 37.3, yes | 23 (96) by 28.7, yes |

- No answer by the line changes and no reading for step 8 changes. Of the 12 cells, 7 are the same to the last figure; 5 differ by one square or 0.1 of the mean.
- The Statue at 6 m from H6 is not made out on either setting, as before (6 squares that count where the line wants 12; the second answer NO as well). It is not new and nothing is tuned for it.
- The older rows of H6 are kept in `rowsBeforeThePartPassOfNight52`; the pictures and their commands in `picturesWithoutTheCreatureOnD072ab4`; the table says for each row on which tip it was made (H6 now d072ab4).

## Checks on dd16c66 (MEASURED, last lines)

- npm run build: built in 808 ms.
- npm run smoke: SMOKE PASS.
- npm run determinism -- --samples 2: DETERMINISM PASS; the five are the five of build 507d42a: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- npm run balance: careless 4.7 % (+0), average 54.7 % (+0), careful 71.2 % (+0); PASS: all within 5 points.
- npm run alive: ALIVE PASS: 6 nights of the average player.
- node tools/measure.mjs --probe --tier quest: PASS; draw calls 185 of 200, triangles 496,845 of 1,300,000.
- npm run gate: GATE FAILED (1), the one line `FAIL  branch  on team/night`, as always on my branch.
- Not run again for this commit, since it changes the two files of the table alone: parts, the hand's light, the tell light, xrfix. Their figures are those of night-51.

## What I decided and why

- H6 is measured again although the rule of the picture would have asked it anyway: it is the spot of the room that changed.
- The joined spots stand by the picture alone, by the rule of the joined rooms: the same file on both settings.
- `--hides all --only H6`, not `--hides H6`, so that the night is held at the seed and step of the table's row.

## Open, and waiting for a ruling (as in night-50 and night-51, unchanged)

1. 491-1 (the pose of a part between two counts): way A is built (d072ab4); B or C on your word, as a new commit on top.
2. J2 for the hand's light: the handset stays under the line at every strength with out 0.3 (Quest -17.2, desktop -23.0 on d072ab4). Under the line as it is / out 0.15 for all codes (then every code is run again first) / recorded and not counted / room builder C changes the handset.
3. J3 into `stage.tellLight.hand.codes` when rooms-c-37 and its fold are on build; a part pass for the Workshop and its joined rooms then.

REQUEST (as sent with night-51, still standing): VR builder, tools/xrfix.mjs line 2: the place of a part after a let-go read as min(1, worked / (seconds - 0.25)) within the part's share, if way A stands.

## Next

My list is otherwise empty. Next I take the standing cells: the shut cells of the six doors and D3 and D12 on this tip, unless a ruling comes first.
