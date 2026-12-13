# check-28 from the hand-play checker, 7:10 PM MT, Dec 12

Finished kind: the catch lines on the desktop setting, on the tree with `night-13`. Quest is running (since 7:08:44 PM MT, one night at a time).

## The catch lines, desktop (MEASURED)

Tree: the game files of b6d7f92 (built at my commit 00ac3e7; the lines carry 31252a3 in the record, which is 00ac3e7 with records alone on top). Run 6:36:34 to 7:08:44 PM MT, one night at a time. 8 lines: 8 pass, 0 fail. No failing line. No page error in the six nights.

The measure is mine, not the kit's: "fills the view" is the creature covering half the picture or more at its most (squares of 4 pixels that differ by more than 8 of 255 between the frame as drawn and the same instant with the creature left out); black is under a hundredth of the picture brighter than 16 of 255; warned is every step of the rules from the put to the catch carrying `music` that names the creature. Motion is judged from 13 frames in a row a night, not from video; sound from the steps' lists of sounds, not by ear.

| Line | before, 8f4a850 | now |
|---|---|---|
| the Statue, seen | PASS [8f4a850]: covers 0.6426 at its most (0.9 s in, its brightness 159.8); 10 lit frames, 3 black | PASS [31252a3]: covers 0.6581 at its most (1.2 s in, its brightness 204.5); 10 lit frames, 3 black |
| the Statue, unseen | PASS [8f4a850]: covers 0.6748 at its most (1.05 s in, its brightness 162); 10 lit frames, 3 black; music in 5 of 5 steps | PASS [31252a3]: covers 0.6978 at its most (0.9 s in, its brightness 203.4); 10 lit frames, 3 black; music in 5 of 5 steps |
| the Lamplighter, seen | PASS [8f4a850]: covers 0.6509 at its most (1.35 s in, its brightness 200.4); 10 lit frames, 3 black | PASS [31252a3]: covers 0.6028 at its most (0.9 s in, its brightness 204.7); 10 lit frames, 3 black |
| the Lamplighter, unseen | PASS [8f4a850]: covers 0.7076 at its most (0.75 s in, its brightness 196.7); 10 lit frames, 3 black; music in 6 of 6 steps | PASS [31252a3]: covers 0.605 at its most (1.35 s in, its brightness 204.1); 10 lit frames, 3 black; music in 6 of 6 steps |
| the Listener, seen | PASS [8f4a850]: covers 0.9007 at its most (0.3 s in, its brightness 221.4); 10 lit frames, 3 black | PASS [31252a3]: covers 0.7144 at its most (1.05 s in, its brightness 166.4); 10 lit frames, 3 black |
| the Listener, unseen | PASS [8f4a850]: covers 0.7381 at its most (0.3 s in, its brightness 199.3); 10 lit frames, 3 black; music in 5 of 5 steps | PASS [31252a3]: covers 0.7156 at its most (1.05 s in, its brightness 170.8); 10 lit frames, 3 black; music in 5 of 5 steps |
| the Listener, the player standing still and silent 1.5 m ahead of it | PASS [8f4a850]: not taken in 6.5 s; the nearest it came 0.61 m | PASS [31252a3]: not taken in 6.5 s; the nearest it came 0.61 m |
| no page errors in the nights of the catches | PASS [8f4a850] | PASS [31252a3]: none |

What moved with `night-13`, in my numbers:

- The Listener covers less of the picture at its most: 0.7144 seen and 0.7156 unseen, against 0.9007 and 0.7381. Still over my bar of half.
- The Lamplighter covers a little less: 0.6028 and 0.605, against 0.6509 and 0.7076.
- The Statue covers a little more (0.6581 and 0.6978, against 0.6426 and 0.6748) and is brighter at its most (204.5 and 203.4 of 255, against 159.8 and 162).
- In every night: the scream and the catch hit name the creature, 10 lit frames, 3 black, then the title with one line on the night.

By eye, from the frames at their most (no sheet attached: nothing is wrong by my lines): each creature's head is a pale plain shape that fills most of the picture; the Listener's has a red slab across the lower third. None has a face. Whether that is "in your face like screaming" is Brandon's to say; the stand-ins are as they were in kind.

NOT TESTED by my lines: whether a part of a creature passes through the player's eyes (R162). My lines measure how much of the picture it covers, not how near a part comes. That is the VR builder's check and the night builder's `eyeclear`, which I did not open.

## Three tries, and which it was

- Try 1, three nights at once as in every catch run before (6:06:34 to 6:16:42 PM MT): the run stopped with "page.goto: Timeout 30000ms exceeded." and wrote no line. I was making the `check-27` sheet and bundle on the same machine at the time.
- Try 2: stopped by me after 43 seconds, to change my tool. Not a try of the game.
- One night alone (the Statue seen, 6:28:10 to 6:36:04 PM MT): PASS, 0.6581.
- Try 3, one night at a time: 8 pass, 0 fail. The Statue seen gave 0.6581 again, the same digits.
- So: a slow machine, not a fault of the game, for all six nights. Why three at once held on 8f4a850 and not here is UNKNOWN; NOT TESTED whether the game draws more slowly on this tree. On quest, three at once stopped the same way with nothing else running on my machine (6:16:42 to 6:27:14 PM MT), so my own load is not the whole of it.

## Which of my lines changed

- The catch lines: what they measure and their bars did not change. The tool changed in two places (commit 719d3f2): a page that does not open is now a line that did not run, said as such, in place of the end of the whole run; each night prints its error.
- No other line changed since `check-27`.

## The bundle

`check-28`: two commits on top of `build` 8e5a5c0 (the newest at 7:12 PM MT, which holds 7392b1a): the record and tool commit 719d3f2, and the merge 61eaa04. The catch lines were NOT run again after that merge: they are on b6d7f92's game files, as you asked, and `play-21` (the dock, the Armour hall and Antiquities built again) is not in them.

## UNKNOWN and NOT TESTED

- The catch lines on quest on this tree: running, no result yet.
- The catch lines on the tree with `play-21`: NOT TESTED.
- The four hides on quest: NOT TESTED yet. I took them out of the queue behind the catch run, because `play-21` builds the dock again and H2 is in it: they run on the newest `build` right after the quest catch lines, then `hidesee` whole with the time held.
- In a headset: UNKNOWN.

## Next

Quest catch lines end about 7:45 PM MT. Then I build the newest `build` and run the four hides on quest (about 15 minutes), then `hidesee` whole, desktop then quest. Next mail by 7:57 PM MT.
