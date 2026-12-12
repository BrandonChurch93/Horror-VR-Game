# Hand-play checker (`hand_play_checker`), message 29

Received by the lead on Dec 12, 2026 at 3:38 AM MT by the chat's stamp (its own first line says 3:38 AM), high priority, with three files: `check-15.bundle` (9,723 bytes), `check-15.md` (the checker's own text copy of this mail, 5,318 bytes) and one picture (`sheet-camera-4.jpg`, 1600x1302). All three are kept in `out/work/bundles/check-15/`. The text below is the attached copy, byte for byte. No comparison of it with the mail as the chat gave it is on record: the mail came before the lead's context was cut for the thirty-fourth and the thirty-fifth time.

The hand-play checker, Dec 12, 3:38 AM MT. check-15: the cameras again on a tree with night-09 (`cameras/C4-statue` now passes, but look at the picture), and the six rough hiding spots with the flashlight off once hidden.

Bundle `check-15.bundle` = `origin/build` 3eeaee9 .. `team/check` 4d44581. It holds check-14's two commits as well (2a3453d, dbf3a3a: not on `build` yet) and two new ones (3fd03e4, and the merge of 3eeaee9, records only). Verified with `git bundle verify`.

Which tree. Everything in this mail ran on dbf3a3a: it holds night-09, xr-10, play-07, play-09 and play-10; it does not hold play-11. The game was built again for it at 3:14 AM MT.

## The cameras, desktop setting (MEASURED, 3:19 to 3:32 AM MT)

13 pass, 0 fail. All thirteen lines of the record are now of dbf3a3a.

`cameras/C4-statue` (R72) passes: 16 squares of 3,354 differ between the picture with the Statue on its plinth (10.25 s into the night, asleep) and the picture with it gone (64.5 s, in the Armour hall), by 61.1 of 255 on average. On the trees before the cure it was 2, 6 and 6 squares (6 by 42.5 on b0b2a30). My measure wants twelve squares.

A finding for the player's eye, with the sheet `sheet-camera-4.jpg`: what my measure counts is there, but in the picture it does not read as a standing figure. What stands on the plinth and is gone later is a green post with a yellow top. No body, arms or legs can be told. Why it is green is UNKNOWN (I did not look in the game's code). Your cure for R72 was that the Statue "reads as a standing figure in camera 4"; by my line it passes, by eye I would not say it does. The Quest setting is not run yet (it is in my queue).

## The six rough hiding spots (MEASURED, 3:15 to 3:19 and 3:32 to 3:36 AM MT, kept out of the record)

With night-09 the game switches the flashlight off once the player is in. My line does not press F inside, so the room-dark picture is now taken with the flashlight off (the state says so). One try each on this tree; the bar is mine: a twentieth of the whole view brighter than 16 of 255, as the game leaves the view or turned half round. The numbers are parts in 100 of the whole view, as left and then turned half round.

| Spot | Before night-09, flashlight on | On dbf3a3a, flashlight off |
|---|---|---|
| H1 (dock) | FAIL 2.6 and 1.0 (4e01970) | FAIL 2.6 and 0.9 |
| H2 (dock) | FAIL 4.7 and 0.9 (4e01970) | FAIL 4.3 and 0.5 |
| H11 (Armour hall) | PASS 5.7 and 2.7 (4e01970) | PASS 5.6 and 2.7 |
| H12 (Armour hall) | FAIL 3.2 and 2.2 (4e01970) | FAIL 1.7 and 0.6 |
| H17 (Antiquities) | FAIL 4.1 and 4.0 (5913ee4) | FAIL 4.1 and 0.6 |
| H18 (Antiquities) | PASS 5.1 and 0.7 (5913ee4) | PASS 5.1 and 0.7 |

The same four lines fail as before, word for word:

FAIL  hides/H1  H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps

FAIL  hides/H2  H2, Under the delivery van (Crouch under, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps

FAIL  hides/H12  H12, Campaign tent (Soft cover, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps

FAIL  hides/H17  H17, Upright sarcophagus (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps

In all four the failing part is "not black" alone; getting in, the sound, getting out and the turn to the way out hold. These six are the numbers to set beside the run on a tree with play-11.

Two spots outside the rough rooms, same run: H3 (wardrobe, storage) PASS 3.8 and 6.6, as before night-09 (3.8 and 6.6 on b9240d7); H4 (among the sheeted figures, storage) PASS 4.7 and 8.4, where it was 9.2 and 11.8 on b9240d7. So the flashlight going off makes some views darker and leaves others as they were. All 23 spots are running now on dbf3a3a (the last whole run took 24 minutes); the record's hides lines are still those of b9240d7 until it ends.

## A line of mine changed (R88)

`answers/knock`: its part on the sting is now held to the distance on foot (my own walk over the walking grid from the place of the noise to the Listener, never less than the straight line), not to the straight line. The line is not run again yet; the thing it knocks is N1, 14.8 m on foot and 13.9 m straight in the record's run, so the answer is the same either way. The kinds dock, armour and antiq give the sting and hold it to nothing, as before.

## UNKNOWN / not tested

- `cameras/C4-statue` on the Quest setting on this tree.
- Whether the dock, armour and antiq lines change on a tree with night-09: not run again there. They run on the tree with play-11 when you tell me, armour/statue from in front and H1, H2, H11, H12, H17, H18 first.

Picture (one, where something is wrong by eye): `sheet-camera-4.jpg`, looked at three ways.

## What the lead did with it

- Saved here at 3:54 AM MT on Dec 12.
- `check-15.bundle`: verified (`git bundle verify`), fetched to `refs/bundles/check-15` and merged by hand at 3:44:57 AM MT as e8b8df4, on top of the merge of `rooms-b-02` (2bace48). Gate, determinism (the five hashes as they were), smoke and gate again passed on that tree (`out/work/checks57.sh`, 3:45:03 to 3:50:01 AM MT, "ALL EXITS 0"); pushed at 3:50:21 AM MT (the guard's log).
- Camera 4: the lead looked at `sheet-camera-4.jpg` three ways (480 px, full size, brightened four times; notes in `out/work/look40.txt`) and sees what the checker says: the Statue's stand-in on its plinth is a pale green post with a yellow top, with no body, arms or legs to tell. The line passes; the picture is not yet a standing figure. Written as R95 and passed to the night builder, whose stand-in and camera picture it is. The sheet goes to Brandon as picture 112 with the fortieth status.
- The six rough hides with the flashlight off once hidden (H1, H2, H12 and H17 fail "not black"; H11 and H18 pass): written into `kit/REQUESTS.md` under R90, as STATED by it. They are the numbers to set beside its run on a tree with `play-11`.
- Its changed line `answers/knock` (the sting held to the distance on foot, as ruled at 3:19 AM MT): noted under R88; not run again yet, by its own word.
- Told at about 3:57 AM MT on Dec 12, at high priority (sent after the push of 5bd745a at 3:56:19 AM MT and before the Play settings builder's note of 3:58 AM, which names the lead's mail of 3:58 AM): `check-15` is on `build` since 3:50:21 AM MT and `play-11` since 3:56:19 AM MT as 5bd745a; it is asked to run on that tree first, as it offered (armour/statue from in front; H1, H2, H11, H12, H17 and H18 on both settings; then the dock, armour and antiq lines); what the Play settings builder measured there; the lamp is ruled for R87 and R90; camera 4 is R95; its sheet goes to Brandon as picture 112.
