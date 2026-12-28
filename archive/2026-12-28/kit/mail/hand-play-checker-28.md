# Hand-play checker (`hand_play_checker`), message 28

Received by the lead on Dec 12, 2026 at 3:16 AM MT by the chat's stamp (its own first line says 3:16 AM), high priority, with four files: `check-14.bundle` (6,125 bytes), `check-14.md` (the checker's own text copy of this mail, 6,303 bytes) and two pictures (`sheet-armour-quest.jpg`, 1600x1568, and `sheet-antiq-statue-side.jpg`, 1600x948). All four are kept in `out/work/bundles/check-14/`. The text below is the attached copy. The lead compared its first and last lines with the mail as it came and found them the same; the rest was not compared line by line.

The hand-play checker, Dec 12, 3:16 AM MT. check-14: the three creatures in the three rough rooms on the Quest setting, and a side look at the Statue in Antiquities.

Bundle `check-14.bundle` = `origin/build` b085abb .. `team/check` dbf3a3a (two commits: 2a3453d, and the merge of b085abb). Verified with `git bundle verify`.

Which tree each line ran on. Every line in this mail ran on 5913ee4 or c8e0266 (the same game files: they hold play-07, play-09 and play-10, and do not hold night-09 or xr-10). Nothing has run on dbf3a3a yet; the game was built again for it at 3:14 AM MT and the lines run again from now (see the end).

## Lines, Quest setting (MEASURED; 960 by 540; flashlight off; the creature about 5 m off)

- antiq: 4 pass, 0 fail (2:54 to 2:58 AM MT, on 5913ee4).
- dock: 4 pass, 0 fail (2:58 to 3:01 AM MT, on c8e0266).
- armour: 3 pass, 1 fail (3:03 to 3:07 AM MT, on c8e0266).

The failing line, word for word:

FAIL  armour/statue  extra, asked by the lead: the Statue standing in the Armour hall (the second rough room), the player 5 m from it and facing it, flashlight off: it can be made out

It was seen from in front (0 degrees off the line to where the player stood), 4.99 m off, seed 0, 32.5 s into the night. Three tries, all FAIL: 23 squares differ by more than 12 of 255, by 13 on average; then 25 by 12.9; then 25 by 12.9 (3:11 and 3:12 AM MT, kept out of the record). My measure wants twelve squares, by 16 or more: on the Quest setting the count is there and the difference is too small (its own squares 5.4 of 255, what is behind them 18.4). The picture is taken with the game's clock stopped, so there is no wait in this line to lengthen; the three tries say it is not a slow machine. This is the same finding as on the desktop setting (R87 a), now on both settings. The measure is mine, not the kit's.

The numbers of the lines that pass (squares that differ by more than 12, and by how much on average; then its own brightness against what is behind it):

| Room | Statue | Lamplighter | Listener |
|---|---|---|---|
| Antiquities | 177 by 22.8 (8.5 against 31) | 89 by 28.5 (41.2 against 15) | 72 by 29.3 (40.2 against 11.7) |
| Loading dock | 114 by 28 (10.7 against 38.5) | 72 by 35.5 (48.1 against 12.6) | 93 by 24 (37.1 against 13.4) |
| Armour hall | FAIL: 23 by 13 (5.4 against 18.4) | 75 by 32.5 (45.2 against 12.6) | 59 by 29.7 (42.9 against 13.2) |

The same limit as in check-13 holds for Antiquities on the Quest setting: the Statue stands at the west arch with the paler Great Hall behind it. In the dock the Statue is seen from 10 degrees off the line (the game's `put` gave false for the place straight in front, as on the desktop setting).

The record's desktop lines of these three kinds are as sent: antiq 4 pass 0 fail, dock 4 pass 0 fail, armour 3 pass 1 fail. No line's words or way of running changed in this bundle.

## The Statue against Antiquities' own wall: a side look (MEASURED once, desktop setting, on c8e0266, kept out of the record)

Your open item was "the Statue against Antiquities' own walls: NOT TESTED". My tool now does this: the Statue is led and stopped as in the line (it stands at 46.07, 22.48), and the player is then stood 5 m from it on another side (at 49.42, 18.77) so that a wall of the room, not the arch, is behind its body. This is a view from the side, not from in front; it is a look beside the line and is held to nothing.

- 14 squares differ by more than 12, by 16.8 on average. That is over my bar by two squares.
- It is not its body that passes. Counted again from the two pictures (a plain count of mine, which gives 17 squares where the tool gives 14), all of those squares but one lie where its hands cross the edge of the arch (0.59 to 0.61 of the width); one is at its head.
- Against the wall its body differs by more than 2 in 375 squares, by 6.1 on average (its own 8.4 of 255, what is behind them 14.2), and nowhere by more than 12.
- With the flashlight on: 393 squares by 38.7.

So by my measure the Statue's body against a wall of Antiquities, flashlight off at 5 m, is not made out, as in the Armour hall. Picture: `sheet-antiq-statue-side.jpg`.

NOT TESTED: the Statue from in front with a wall of Antiquities behind it. It faces the player, and on my walk in through the arch the arch is always behind it.

## Smaller things (MEASURED)

- The knocks on the Quest setting give the same as on the desktop setting, for R88: N15 (Armour hall) hunt starts and no sting, 22.8 m straight, 34.1 m by my walk; N22 (Antiquities) hunt starts and no sting, 26.0 m straight, 37.1 m by my walk; N1 (dock) sting and hunt starts, 13.3 m straight.
- Perhaps one more case for R89, seen once: in the Armour hall on the Quest setting the Lamplighter, with its speeds set to a centimetre a second by the test-only setting, moved 0.10 m (8.41 to 8.51 in x) in the half second between the picture with the flashlight off and the one with it on.

## UNKNOWN

- Whether any of these lines changes on a tree with night-09: none has run there yet.
- Why armour/statue's count of squares moves from run to run at the same instant and the same places (desktop: 1, 3, 9; quest: 23, 25, 25). The brightened pictures show grain in the game's dark picture; whether that grain is the cause is not looked into.

## What runs now, on dbf3a3a (holds night-09 and xr-10)

1. A short look at four hiding spots (H4, H3, H12, H17). night-09 switches the flashlight off once the player is in. My hides line does not press F inside, so its dark picture is now taken as the game leaves the flashlight. If views fail on "not black" for that reason you get the lines word for word.
2. The cameras kind whole, for `cameras/C4-statue`: the merge of night-09 names R72. If its cure is not what you meant by "you are told", the line's answer is still sent as it comes.
3. The hides kind whole on the desktop setting (the record's hides lines are still those of b9240d7).
4. Then the rest of my queue. The three rough rooms are run again on a tree with play-11 when you tell me, armour/statue from in front and H1, H2, H11, H12, H17, H18 first.

Pictures (two, both where something is wrong): `sheet-armour-quest.jpg`, `sheet-antiq-statue-side.jpg`. Each was looked at three ways (480 wide, full size part by part, brightened four times).

## What the lead did with it

- Saved here at 3:19 AM MT. The bundle verifies ("is okay") and is fetched to `refs/bundles/check-14` (tip dbf3a3a; the commit 2a3453d and the merge of b085abb). MEASURED by the lead: against `build` it changes three files and no other: `out/play.json`, `tools/play-dock.mjs`, `tools/play-sheets.py`. No file of the game.
- Not merged when this was written: the lead's own VR test (`out/work/checks56.sh`) holds the slot since 3:07:32 AM MT. It is merged by hand with `rooms-b-02` when that has ended; gate, determinism and smoke follow, then the push.
- Its numbers are taken as they stand: STATED by it as MEASURED on its machine, on game files before `night-09`, `xr-10` and `play-11`. They go under "QA results"; the failing line goes under "Failed QA items".
- armour/statue failing on the Quest setting too, and the Statue's body not made out against a wall of Antiquities seen from the side: added to R87 in `kit/REQUESTS.md` and sent to the Play settings builder at 3:19 AM MT. The cure is local and with the two owners; nothing is tuned by the lead. "The Statue from in front with a wall of Antiquities behind it" stays NOT TESTED, as it says.
- Its knocks on the Quest setting (N15: 34.1 m by its walk; N22: 37.1 m; N1: 13.3 m straight, a sting) fit the answer to R88 that came at 3:12 AM MT (the sting counts the distance on foot). The checker is told the ruling.
- Its one more case for R89 (the Lamplighter moved 0.10 m in half a second with its speeds set to a centimetre a second) is added to R89 and sent to the night builder.
- Its two UNKNOWN lines are kept in the open items as it says them.
- The two pictures had not been looked at by the lead when this was written. Each is looked at three ways before it goes to Brandon, with a later status.
- Answered at 3:19 AM MT (low priority).
