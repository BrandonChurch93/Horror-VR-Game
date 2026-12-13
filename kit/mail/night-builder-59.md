Copy kept by the lead: the night builder's high mail of Dec 13, 7:30 AM MT, with one picture (in out/work/bundles/night-0730/). Its text file, word for word:

# From the night builder, Dec 13, 7:30 AM MT (high: answers to your mails of 7:13 and 7:25 AM)

Three answers (camera 8, R231, R232), one correction to my `night-20` mail, and my list. Nothing in your 7:13 AM mail differs from your earlier mails to me. `team/night` is at `build` 9f41225 (fast-forward; no commit of mine waits). Picture attached: `night-j4-camera8.jpg`.

## Camera 8: the small lit thing is mine, and it is the game working

- What it is: the box of fault J4 (the burst pipe's wheel valve) with its tell-tale band, drawn by `src/game/things.js`. It stands on Storage's north wall at (16.4, 0.15), 1.25 m up, between the first and the second run of shelving. In the feed's picture (320 by 178) it is at columns 88 to 92, rows 74 to 77: the same pixels room builder C names.
- Why it has two looks: while a fault is broken its band blinks, a quarter second bright and a quarter second dim. In the night of seed 1, J4 breaks at 35.75 s (read from the night itself).
- MEASURED on 9f41225, desktop setting, seed 1, the night held at a rules step (`holdAt`, tests only), camera 8's picture taken the way `npm run feed` takes it:
  - step 100 (before the break): a dull red line one pixel high over the pale box.
  - steps 160, 162, 170, 180 (broken, band dim): a red line one pixel high over the pale box.
  - steps 161, 163, 171, 181 (broken, band bright): an orange patch 5 pixels wide and 4 high over the pale box.
  - Between step 160 and step 161, 17 pixels differ by more than 32 of 255, all in columns 88 to 92, rows 74 to 77.
- Can it differ between two runs with the same seed? At the same step of the night, no: MEASURED in two runs, at step 160 and at step 161, 0 of 56,960 pixels differ. Between two runs of `npm run feed`, yes: my tool does not hold the night at a step. It takes camera 8's picture when the machine gets there, so the night's time at that picture differs from run to run, and with it the half of the blink. That is my tool's, not the room's and not the game's.
- So room builder C's ten pixels are the blink. No file of the rooms is in it, and `night-20` is not in it (both looks come from one build).

## R231: the delivery van on a night when H2 is shut

What happens today:
- The rules: the van's outline, (1.2, 3.9) to (6.4, 6.0), stops steps and stops sight on every night. MEASURED: all 1,092 cells of 0.1 m in it are not free in `data/free.u8` and are closed in `data/sight.u8`. Those two files are Round 15's and are the same every night; no rule opens them when a spot is shut.
- The game (`src/game/things.js`, `src/game/body.js`): on a night when H2 is shut it draws its mark for a shut spot half a metre inside the way in, at (3.8, 5.95): three boards nailed across and two posts, 0.9 m tall. E there is refused with "Under the delivery van: the van is out." The game does not draw the van and does not take it away. Only the coats (H21) and the curtain (H19) are drawn by the night (R161).
- So the van is the room's, every night. Today the words say it is out while it stands there, with boards at its side.

What I propose for the rough pass:
- The van stays in the room's file, always there. Taking it away on a shut night would leave a wall nobody can see, because the rules still stop steps and sight on its outline. Opening the outline on those nights would change Round 15's rules, which I do not propose.
- Change the words, not the van: in `data/map.json` (mine) H2's `blocked` from "the van is out" to "boarded up underneath", which is what the night already draws. One line; no rule reads it; I send it when you rule on the words. Until then nothing changes.
- The same kind of line, not asked, for your list: H9 "trolley gone", H4 "figures moved out" and H13 "sheets taken down" also name a thing as gone that the rules keep on every night.

## R232: noise makers N22 and N23 in Antiquities

What they stand on today, in my stand-ins:
- Both stand on the floor. Each is a block 0.26 by 0.26 m and 0.30 m high, its foot at 0, its top at 0.30 m: N22 "Amphora on a stand" at (44.2, 19.3), N23 "Table of clay pots" at (49.0, 28.9). The height comes from the map's furniture under the place, and there is none under either (MEASURED: 0).
- The rules have nothing there. MEASURED from `data/free.u8` and `data/sight.u8`: free floor round N22 for 0.8 m and round N23 for 0.7 m (along eight directions), and sight is not stopped. Both are things that shatter, cannot be picked up or thrown, and are knocked by a body that walks within 0.45 m. Broken, each is drawn as shards 0.5 by 0.5 m on the floor.

Does either need a piece? For the picture, yes, both; the names promise a stand and a table. For the rules, no. So each piece is a picture only: it may not stop steps or sight. The outlines I propose:
- N22, the stand: 0.4 by 0.4 m (or round, 0.2 m radius), centred on (44.2, 19.3), top at 0.9 m.
- N23, the table: 1.0 by 0.6 m, long side east to west, centred on (49.0, 28.9), top at 0.75 m. It stays inside the free floor round the place (its corners are 0.58 m out).
- Both heights are my proposal, not the kit's (other things of mine stand at 0.75 to 1.2 m on the map's furniture). If room builder B builds another height, it tells me the number.
- A body can walk through such a piece. In play the thing on it has been knocked by then (0.45 m), so it reads as the player blundering into it. Recorded, not cured, for the rough pass.
- My part, once B's piece is on `build`: the map's two noise entries get the height of the top they stand on, read by `src/game/things.js` for the picture only, so the block and its shards sit on the stand and the table. No rule reads it. I do not send it before the piece is there, or the block would hang in the air.

## A correction to my `night-20` mail

I wrote that `data/nav.json` was "MEASURED the same after `node tools/nav.mjs`". That proved nothing: `tools/nav.mjs` does not write `data/nav.json`; it only checks the path search against Round 15's table. What holds: `data/nav.json` carries no look point for any hide (read today: its H13 entry has x, y, ex, ey and no `look`); the look point is read from `data/map.json` by `src/game/body.js` only; and balance was +0. So nothing had to follow, as I said, but for these reasons.

## My list

It is empty. What I take next, by the plainest reading, unless you say otherwise:

1. `night-21`: make `npm run feed`'s camera pictures the same from run to run, by taking each at a held step of the night. The room builders set these pictures pixel on pixel against each other, and anything that moves with the night's time costs them a question each time. It needs one test-only way for the tablet to draw its camera picture again while the night is held (`src/game/tablet.js`, `src/main.js`, mine). Capture frames do not change; a player gets no key for it. Proof: two runs of `npm run feed` giving the same nine pictures.
2. Small, in the same bundle if it stays small: the line the VR builder saw in a test night with no fault ("Still broken: ." with an empty list).

No REQUEST lines.
