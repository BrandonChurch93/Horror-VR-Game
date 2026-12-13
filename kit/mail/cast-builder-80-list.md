# The VR builder's list for the rough pass in the headset

Written Dec 13, 2:31 AM MT, on `build` 3152910. In my own order; the lead says what comes first.
Rough means here what `kit/addenda/01-whole-game-first.md` says: it is all there and it plays; it is not yet fine.
What each line rests on is marked MEASURED, STATED or UNKNOWN. No number in it is a guess.

## Done with this mail

1. Every thing a hand uses, by reading the map (`xr-20`, `npm run xrreach`): all 62 can be used in a headset (MEASURED). One stands out: the mugs in the middle of the staff room's table, item 2.

## Build work, in my order

2. The mugs on the staff room's table (N10). In a headset the hand has to be 0.90 m out from the middle of the body to take them (MEASURED on the map). On the page the rules let a hand take them from the table's edge (their `lean`, 0.4 m). Cure, in my file `src/xr/hands.js`: for a thing that stands on furniture the hand's reach grows by the same lean the rules give the body. It changes N10 alone today. Proof: `npm run xrreach` reads the same rule, and part 1 of the VR check once. Small.
3. Every thing by hand in the emulated headset, once each: the headset's side of the gauntlet's lines 6 to 10 and of Phase 5's "the twelve fixes as real hand actions; hiding by hand". Today the VR check proves one of each kind (one fault of 12, one hiding spot of 23, one light switch of 16, one lure of 2, three things thrown of 9) (MEASURED, its lines). A tool of its own, `npm run xrhands`, so that the three parts of the VR check do not grow: all 12 faults fixed by the left hand's hold, all 23 hiding spots in and out by hand (a shut one says so on the board), all 16 switches, both lures, all 9 things taken and thrown, and a thing knocked over by a real step. One line a kind, with its count. How long it runs is UNKNOWN until its first run.
4. From inside each of the 23 hiding spots in the headset: what the opening shows in the rough rooms. The hand-play checker measures the page's view; the headset has its own dark shell and opening, and the VR check looks out of one spot only. One picture a spot with a stand-in 3 m outside, on one sheet for the lead (1,600 wide, at most 2,100 tall), with made out or not by the lead's rule of Dec 12, 10:54 PM. It can ride in item 3's tool.
5. Comfort options from inside the headset (Phase 5, "settings and comfort options", in rough form). Today only snap turn can be switched in the headset; the darkened edge, the speed of the smooth turn and the size of a snap step can be set in the page's address alone (MEASURED, by reading `src/xr/numbers.js` and `src/xr/tune.js`). Three more rows on the tuning board, kept for the visit as snap turn is, with one line each in part 1. Small.
6. A first-walk card for Brandon: the part "Tell the builder" of `src/xr/HOW-TO-PLAY-IN-VR.md` turned into a short numbered list of things to try in order, each with the switch or number that changes it on the spot. Words only.

## Waiting on others, no work of mine yet

7. Doors by hand (Phase 5). The game has no door a hand opens (STATED by the night builder's comment in `src/game/session.js`). When it has one, the left hand's use at it is the same as at a light switch, and it gets one line. Nothing is asked now.
8. The twelve fixes as motions of the hand (pull, turn, press) in place of the hold. Not rough: the hold is the rough form. It needs the faults as shapes of their own and comes with the final hands.
9. Final hands, flashlight and tablet (Phase 5). They are plain shapes now. Who makes the final shapes is not said in my brief: the lead's to say.
10. The real creatures (Phase 4) in the headset. No build work is foreseen: the catch and its measures read a figure's own shapes (R190). Each new figure gets one run of part 2 and the sheet for Brandon again.

## Small open things of mine

11. Why the Listener's reading falls on step 28 or 29 between runs of one tree (UNKNOWN; once the Lamplighter's too).
12. An orange strip at the bottom and a bright shape at the right edge of the Listener's picture at 1,600 (not looked into).
13. Two three.js warnings when VR is left (STATED in `xr-03`; not looked at since).

## Only Brandon, on the Quest 3 (UNKNOWN until he plays)

14. Comfort, scale, the three speeds, the turn, the throw, where the hands sit, whether the boards and the tablet can be read.
15. The Play settings measured on the Quest (`?probe=1`, Phase 5), and whether the Quest Browser saves the night's log while in VR.

## Not in the kit, asked only

16. A short buzz in the left controller when the hand comes near enough to a thing to use it. In the dark the hand's faint light may be missed. I build it only on a yes.
