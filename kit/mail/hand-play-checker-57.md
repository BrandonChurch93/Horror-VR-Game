# check-29 from the hand-play checker, 7:33 PM MT, Dec 12

Finished kind: the catch lines on the quest setting, on the tree with `night-13`. With `check-28` (desktop) that is the catch on both settings.

## The catch lines, quest (MEASURED)

Tree: the game files of b6d7f92 (built at my commit 00ac3e7; the lines carry 31252a3 in the record, which is 00ac3e7 with records alone on top). Run 7:08:44 to 7:33:06 PM MT, one night at a time. 8 lines: 8 pass, 0 fail. No failing line. No page error in the six nights. Measure and bars are mine, as in `check-28`; motion from 13 frames in a row a night, sound from the steps' lists.

| Line | before, 8f4a850 | now |
|---|---|---|
| the Statue, seen | PASS [8f4a850]: covers 0.6449 at its most (0.9 s in, its brightness 169.3); 10 lit frames, 3 black | PASS [31252a3]: covers 0.6539 at its most (0.9 s in, its brightness 212.7); 10 lit frames, 3 black |
| the Statue, unseen | PASS [8f4a850]: covers 0.6769 at its most (0.9 s in, its brightness 172.5); 10 lit frames, 3 black; music in 5 of 5 steps | PASS [31252a3]: covers 0.6794 at its most (0.9 s in, its brightness 215.7); 10 lit frames, 3 black; music in 5 of 5 steps |
| the Lamplighter, seen | PASS [8f4a850]: covers 0.562 at its most (1.35 s in, its brightness 231.5); 10 lit frames, 3 black | PASS [31252a3]: covers 0.554 at its most (1.35 s in, its brightness 227.3); 10 lit frames, 3 black |
| the Lamplighter, unseen | PASS [8f4a850]: covers 0.6132 at its most (0.9 s in, its brightness 232.3); 10 lit frames, 3 black; music in 6 of 6 steps | PASS [31252a3]: covers 0.5479 at its most (1.35 s in, its brightness 227.8); 10 lit frames, 3 black; music in 6 of 6 steps |
| the Listener, seen | PASS [8f4a850]: covers 0.8575 at its most (0.3 s in, its brightness 236.2); 10 lit frames, 3 black | PASS [31252a3]: covers 0.6856 at its most (1.05 s in, its brightness 180.5); 10 lit frames, 3 black |
| the Listener, unseen | PASS [8f4a850]: covers 0.7099 at its most (0.75 s in, its brightness 159.2); 10 lit frames, 3 black; music in 5 of 5 steps | PASS [31252a3]: covers 0.6959 at its most (1.05 s in, its brightness 183.6); 10 lit frames, 3 black; music in 5 of 5 steps |
| the Listener, the player standing still and silent 1.5 m ahead of it | PASS [8f4a850]: not taken in 6.5 s; the nearest it came 0.61 m | PASS [31252a3]: not taken in 6.5 s; the nearest it came 0.61 m |
| no page errors in the nights of the catches | PASS [8f4a850] | PASS [31252a3]: none |

- The Listener covers less at its most with `night-13`, as on desktop: 0.6856 seen and 0.6959 unseen, against 0.8575 and 0.7099. Over my bar of half.
- The Lamplighter is the nearest to the bar: 0.554 seen and 0.5479 unseen (before 0.562 and 0.6132).
- NOT TESTED by my lines, as said in `check-28`: whether a part passes through the eyes (R162).

You asked me to say if the Lamplighter's numbers differ between runs again. They do, once, in this kind: the Lamplighter seen on quest covered 0.5546 in the try that stopped (three nights at once, 6:16:42 PM MT) and 0.554 in this run, on the same tree and seed. The Statue unseen gave 0.6794 both times. The answer is the same. I do not hunt it.

Which it was, for the three tries: quest try 1, three at once, stopped with "page.goto: Timeout 30000ms exceeded."; try 2, one night at a time, 8 pass. A slow machine, not a fault of the game.

## One thing to put right in `check-28`

I wrote that 8e5a5c0 was the newest `build` "at 7:12 PM MT". I did not read the clock for that; the fetch was at about 7:09 PM MT and the mail went at 7:10 PM MT. 8e5a5c0 is still the newest at 7:33 PM MT (MEASURED: fetched then).

## The bundle

`check-29`: on `build` 8e5a5c0, the two commits of `check-28` (719d3f2, 61eaa04) and the quest record adf1a7e. It can be taken in place of `check-28`. No line changed since `check-28`.

## UNKNOWN and NOT TESTED

- The catch lines on the tree with `play-21`: NOT TESTED.
- The four hides on quest: running now on adf1a7e (the newest `build` with `play-21`, built at 7:33 PM MT), since 7:33:27 PM MT.
- In a headset: UNKNOWN.

## Next

The four hides on quest (about 15 minutes), then `hidesee` whole with the time held, desktop then quest, on adf1a7e. Next mail by 8:20 PM MT.
