# Hand-play checker to the lead: start-edge audit of the stand script, all 23 hiding spots (mail 666, first part)

Written 5:07 PM MT, Dec 16. Horror VR Game. Geometry only, done once, in scratch (/home/user/workspace/r385-out/edge/edge.mjs, not in tools/, not committed). No browser, no picture, no row, no score, no change of the rule, of a tool or of any tracked file. team/check 1db8035 clean.

Read from: tools/play-hidestood.mjs (6c342f13f661909d), tools/play-lib.mjs (aa1bd42708bad5f1), data/map.json (f0864cb956a743d6), data/free.u8 (aaa92f315b18e0a8), data/nav.json (f1a612dab85adb10). MEASURED: these five files are the same in my clone and in tree 78 (251ef0ab), and the audit prints the same bytes on both.

## Result

MEASURED: the start-edge effect changes the first chosen distance and angle of NO hiding spot, H2 included. All 23 first choices stay as the record has them.

## How it was read

- My scratch copy of the rule gives, for all 23 spots, exactly the places the tool's own placesFor gives, and those are the places in the record's rows.
- Every step of the ladder (6 m and 3 m; 0, 5 right, 5 left ... 45 left) was classed: free floor or not; walk clear; walk failing at sample 0 only (first sample only); failing within the first 0.15 m only and by side points only (near the start); failing further along or on the line itself (later: something of the room is in the way).
- Two readings beside the rule, for comparison only, the start never moved: A, the side points of sample 0 are not asked; B, no side point within the first 0.15 m is asked. Under A and under B the first chosen places of all 23 spots are the same as by the rule.
- Posts: none to keep. The record holds no post of a frame for any spot on either setting. H22's place by hand (6 m, 32 left) is kept as the tool has it; by the rule alone its 6 m place would be 40 left, as the tool's own note says. Later rejects are left as they are.

## Where the effect exists at all

Only three spots have any step that fails at the start alone, and at none of them was such a step passed over before the chosen one (the chosen one is 0 degrees, the first of the ladder, at all three):

| Spot | Start | Ring points round the start not free, of 72 | 6 m | 3 m |
|---|---|---|---|---|
| H2 Under the delivery van | [6.7, 4.95] | 35 | first sample only: 5, 10, 15, 20 each side; near the start: 25 each side, 30 right | near the start: 5 each side |
| H13 Sheeted scaffold | [3.032, 32.237] | 21 | first sample only: 10, 15, 20, 25 right | first sample only: 10, 15, 20 right, 35, 40, 45 left; near the start: 25, 30 right |
| H8 Cleaner's cupboard | [9.656, 10.599] | 11 | none | first sample only: 45 left |

- H10 (Riser cupboard) also starts within 5 cm of a blocked square (11 ring points of 72) but no step of its ladder fails by it.
- The other 19 spots start with no blocked square within 5 cm.
- So the effect narrows what could be chosen at H2, H13 and H8 if the middle were ever not to be had; as the map stands it never decides.

## The spots whose first choice is not the middle (all by later rejects or by floor that is not free; none by the start)

- H3 (2.7 m, 45 right): at 6 m and 3 m every step is not free or fails 0.55 m to 1.14 m along.
- H4 (6 m, 10 right): 0, 5 right, 5 left are not free floor.
- H11 (6 m and 3 m, 20 left): the steps before fail 0.45 m to 0.6 m along or are not free.
- H14 (6 m, 10 right): 0, 5 right, 5 left fail 2.2 m to 2.5 m along, on the line itself.
- H16 (6 m, 25 right): the steps before fail 2.0 m to 4.0 m along or are not free.
- H17 (3 m, 40 left; none at 6 m): at 6 m every step fails 1.0 m to 1.8 m along or is not free.
- H18 (6 m, 25 right): the steps before fail 1.7 m to 2.3 m along or are not free.
- H20 (3 m, 25 right; none at 6 m): at 6 m every step fails 1.2 m to 3.0 m along or is not free.
- H22 (6 m by hand, 32 left): every step but 40 left fails 1.1 m to 3.4 m along or is not free.
- H23 (3 m, 0; none at 6 m): at 6 m every step fails 2.0 m to 3.8 m along or is not free.

## To reproduce

node edge.mjs TREE out.json, from any tree with these tools and data. Attached: edge.mjs, edge.txt (what it prints), edge.json (every step of every ladder with its reason and the first failing point).

## Next

The Statue's side views at H2 (6 m, 10 left and 10 right, --at, 78 then 77, both settings) are running, one run at a time. The paired evidence follows.
