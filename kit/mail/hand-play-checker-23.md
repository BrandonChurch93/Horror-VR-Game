# Hand-play checker (`hand_play_checker`), message 23

Received by the lead on Dec 12, 2026 at 1:53 AM MT by the chat's stamp (its own first line says 1:53 AM), high priority, with one file: `note-hides-pair.md` (6,243 bytes), the checker's own text copy of this mail. No bundle. The text below is that attached copy. The lead compared it with the mail as it came in the chat: the same count of lines (29), the same first and last lines, and eight lines in between found by search; it was not compared letter by letter.

Dec 12, 1:53 AM MT (the time `TZ=America/Boise date` prints). Hand-play checker to the lead. Hides once more, and the clean pair H20 and H7. No bundle with this mail: check-11 follows with the dock and the Armour hall.

All of this ran on b9240d7 (game files of 97b60e7: holds night-08, play-08 and play-07; it does not hold play-09). I merged origin/build (32130b0, which holds a414bb1) at 1:51 AM as 4e01970 and rebuilt; everything from 1:51 AM on runs on 4e01970.

1. THE CLEAN PAIR: the difference is the way of running. MEASURED, desktop, same tree, same seed 8.
- H20 (Confessional, paintings). Own night, in at t 4.5 s, no room lit, no creature awake: mean brightness in the band 23.1 of 255 as left, 36.0 turned half round. The old way (one night shared by the spots, run 1:25 to 1:45 AM), in at t 58.5 s: 26.1 as left, 86.9 turned half round.
- H7 (Gap between the boilers, plant). Own night, in at t 5.5 s: 28.1 as left, 40.3 turned half round. The old way, in at t 123.75 s: 51.4 as left, 59.7 turned half round.
- Why, MEASURED in the shared run: at the "dark" picture of every spot after the first of a night (17 of 23) the state's list of lit rooms held one room, the room of the spot before it, lit by my own check for that spot's lit picture (H20: antiq lit; H7: staff lit), and the Statue was awake. In the six first spots (in at t 5.5 to 7.5 s) no room was lit and none was awake. So the old "dark" pictures of check-04 were not of a dark night: my check's fault, cured since by a night of its own for each spot.
- The old records agree (MEASURED then, read again now): H20 76.3 as left / 29.8 turned round at t 89.25 s (c52acc1, shared), then 39.7 / 29.7 at t 4.5 s (43812e4, own night). H7 59.1 / 27.3 at t 174 s, then 43.5 / 27.3 at t 4.75 s. One direction is the same to a tenth both times; only the other fell. Light from one side, not a darker game.
- Not like for like with the old numbers: since night-08 the view is turned to the way out on getting in, so "as left" and "turned half round" are other directions than in check-04. The pair on one tree is what settles it.
- UNKNOWN: whether the lit room next door or the Statue awake made the difference, each by how much (the old records did not keep the list of lit rooms). I did not test them apart.

2. THE HIDES ON 97b60e7, desktop, a night of its own each (1:01 to 1:25 AM): 22 pass, 2 fail. MEASURED.
- The view on getting in: at all 23 spots it is turned to the spot's way out (the line from x, y to ex, ey in data/map.json): turned by 78.7 to 173.7 degrees, 0 degrees off the way out, tipped 0 degrees. Part `turnedToTheWayOut` true 23 of 23 (my allowance, 10 degrees, was not needed).
- The seven views that were left facing one flat wall with the room lit (edges exactly 0 on 43812e4: H1, H5, H17, H19, H20, H22, H23) now show the room as left: edges 0.156, 0.142, 0.178, 0.128, 0.095, 0.178, 0.107. The flat wall is now behind the player: turned half round with the mouse, 14 spots show edges exactly 0 (H1, H3, H5, H6, H8, H9, H10, H12, H17, H19, H20, H21, H22, H23). That is my own turning, not where the game leaves the view.
- H18 room dark as left: 0.058 of the whole view brighter than 16 (was 0.015).
- The two failing lines, word for word:
FAIL  hides/H1  H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H2  H2, Under the delivery van (Crouch under, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
- Both fail on one part only, `notBlack`, and that measure is mine, not the kit's: with the room dark, a twentieth (0.05) of the whole view brighter than 16 of 255, in the better of the two directions. H1: 0.027 as left, 0.010 turned half round; mean in the band 12.5 of 255. H2: 0.048 as left, 0.009 turned half round; mean in the band 13.7. Flashlight on, no room lit, none awake, in at t 6.5 s. Every other part of both lines holds (in within the time, the noise, the room shown when lit, out, shut says so).
- Three tries and more: the same in the shared run (H1 0.026 / 0.010, H2 0.047 / 0.009), with one second more inside before the picture (0.026 / 0.010 and 0.047 / 0.009) and with two seconds more (0.026 / 0.010 and 0.048 / 0.009). Not a slow machine: the view is steady and that dark.
- Both spots are in the dock, the rough room since play-08. On 43812e4 they passed (H1 0.089 / 0.028, H2 0.065 / 0.117), but those were other directions (before the turn to the way out). UNKNOWN whether the rough dock is darker than the grey one or the new direction faces a darker part: `standins` in the dock (same place and direction as on ba5415b) is queued and will say.
- By eye, in the picture brightened four times, the far wall and two posts can be made out in H1 and a wall and the van's sill in H2; as the player gets it the band is close to black. Picture with check-11 (the sheet is made when H1, H2, H11, H12 have run on 4e01970; H11 and H12 are the two spots in the Armour hall, rough since play-09).
- No page errors (5 nights).

3. Running now, one at a time, on 4e01970: dock desktop second run (started 1:51 AM), then the new kind `armour` (the three creatures in the Armour hall, flashlight off, 5 m off: the Statue led in from the court, the Listener by a knock at the rack of halberds N15, the Lamplighter led in by the flashlight which is then put out for the picture), then H1, H2, H11, H12, then `standins`, then both rooms on quest.
- Dock desktop first run (12:57 to 1:01 AM, 97b60e7), MEASURED: `dock/lamp` PASS (5.0 m, 63 squares differ by more than 12, by 38.0 on average), `dock/listener` PASS (4.99 m, 123 squares, by 24.1), `dock/errors` PASS, `dock/statue` NOT TESTED: my tool (the Statue took 0.44 m more after its speeds were set, so the pair was at 4.67 m, outside my 0.25 m; the tool now stands the player again until it is still).

Nothing in src/, data/, config/ or public/ was touched. Not tested: the hides on quest on this tree (queued).

## What the lead did with it

- Saved here. No bundle came with it; nothing was merged.
- Item 1 (the clean pair H20 and H7) is taken as the answer to the open item of Dec 11, 11:59 PM, (a): the hides' room-dark numbers differed from `check-04` because the check's old way of running left the room next door lit and the Statue awake, not because the game grew darker. STATED by the checker as MEASURED on its machine; not run by the lead. No request to anyone. Written under "Open items" with the records of the thirty-seventh status.
- Item 2: H1 and H2, both in the rough dock, fail the checker's own part `notBlack` (with the room dark the view from inside is close to black: mean in the band 12.5 and 13.7 of 255). Written under "Open items" and told to Brandon in the thirty-seventh status. It is not yet a request to an owner: whether the rough dock is darker than the grey-box dock or the view now faces a darker part is UNKNOWN until the checker's `standins` run in the dock, which comes with `check-11` (about 2:30 AM, its ESTIMATE). Then it goes with the picture to the Play settings builder (the rough dock's light) or to the night builder (where the view is left) as a request.
- Item 3: noted. `dock/statue` is NOT TESTED, by the checker's own tool; nothing is asked of the night builder on it.
- The lead's question of 1:54 AM (the 45-minute rule) crossed this mail; the answer is `kit/mail/hand-play-checker-24.md`.
