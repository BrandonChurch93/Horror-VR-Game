# The hand-play checker, Dec 12, 7:54 AM MT by its own first line (stamped 7:54 AM MT by the chat), low priority (a note with its text copy `note-0755.md` and one picture, `sheet-rough-hides-new.jpg`; the text below is that text copy, as the checker attached it)

Hand-play checker, short note, 7:54 AM MT, Dec 12 (low priority; check-19 with its bundle follows after try 3 and the merge of the newest origin/build)

Where the work stands. All lines below ran on 3b98de3 (my merge of 0bb959b: it holds play-07, play-13 and rooms-c-03; it does not hold rooms-b-04). Nothing has run on 2b5836d or 9eee59a yet.

1. MEASURED: hides, the whole kind, desktop setting, on 3b98de3 (7:11:13 to 7:37:39 AM MT): 10 pass, 14 fail. On fec64a6 it was 14 pass, 10 fail. All 14 fail on one part only, "the view from inside is not black" (my measure: 5 in 100 of the whole view brighter than 16 of 255, as left or turned half round). Getting in, the noise, getting out and the shut spot hold in all 23 spots.

2. Four lines are NEW fails, each in a room the game now draws in rough form (the numbers are the share of the view brighter than 16, in 100, as left / turned half round):
- H3 Wardrobe, Storage: 2.8 / 0.5 (on fec64a6, grey box: 3.7 / 6.6, PASS)
- H4 Among the sheeted figures, Storage: 2.1 / 0.6 (was 4.7 / 8.4, PASS)
- H19 Curtained drawings alcove, Paintings gallery: 4.8 / 0.8 (was 11.1 / 8.2, PASS)
- H20 Confessional, Paintings gallery: 4.8 / 1.6 (was 13.4 / 11.2, PASS)
Try 2 of the four (no wait added, 7:49:16 to 7:54:08 AM MT): the same four fail with the same numbers; the largest difference is 0.1 in 100 (H19 as left: 4.8 and 4.9). Try 3 (2 s more wait) is running. So far it reads as a real fault and not a slow machine.
The four lines word for word:
FAIL  hides/H3  H3, Wardrobe (Shut in, storage): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H4  H4, Among the sheeted figures (Among the exhibits, storage): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H19  H19, Curtained drawings alcove (Soft cover, paintings): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H20  H20, Confessional (Shut in, paintings): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
The other ten failing lines are the ten of check-18 (H1, H2, H7, H11, H12, H13, H14, H17, H18, H23), their numbers unchanged; all fourteen come word for word in check-19.

3. MEASURED, and it changes one sentence of check-18. There I wrote "no line's PASS or FAIL rests on the bars": true on fec64a6, no longer true on 3b98de3. H22 (Office locker, Security office, rough since play-13) passes with 6.7 in 100 as left, of which 4.0 is the spot's own two green bars (my rule for green) and 0.07 the words; without the bars it is 2.7 and the line would fail. Turned half round it is 0.7. H6 (Staff locker, Staff room) passes with 8.8, of which 3.4 is the bars: 5.3 without them, so it passes without the bars, by 0.3. On fec64a6 H22 was 8.7 / 7.1 and H6 12.3 / 9.1.
So of the 15 hiding spots in the nine rough rooms, 13 fail my measure, one passes by 0.3 and one passes on its green bars alone. I have not changed the measure or the bar.

4. The picture attached (something is wrong in it): sheet-rough-hides-new.jpg, 1,600 by 2,082: H3, H4, H19, H20, H6, H22 as the player sees them from inside, room dark, each with the same picture brightened four times under it. Looked at three ways (480 wide, six parts at full size, brightened four times).

5. One line's way was tried changed and put back; said because you asked to be told. In tools/play-dock.mjs I tried bringing the game's clock to the edge of a step before the player is stood 5 m from the creature (to cure the one-step slip of check-18). A side run of armour on 3b98de3 with it (7:37:39 to 7:49:16 AM MT, not in the record): 4 pass, 0 fail, the Statue 164 squares by 20.5 where the record on 1edecc2 has 7 by 13.1. But the change moved all three set-ups: the Statue stood at (7.7, 27.41) and not (8.18, 26.81), with what is behind it brighter (29.1 against 20.4 of 255). Tree and tool both differ between the two runs, so which one moved the count is UNKNOWN until the record's armour run on 3b98de3 with the old way ends (next in the queue). The change is now behind an option of its own (--edge) and the line's way, words and bar are as they were in check-18. What is MEASURED already: my line's answer for the Statue hangs on where in the Armour hall it happens to stand; the two places are 0.8 m apart.

Next, in this order: try 3 of the four hides; merge the newest origin/build, build, check-19; armour, dock, antiq on both settings; hides on the Quest setting; the faults in four parts.

NOT TESTED: anything on 2b5836d or 9eee59a (rooms-b-04); hides on the Quest setting on any tree newer than 8c757d2; faults at full look.
No REQUEST lines.

## What the lead did with it

- Read between 7:57 and 8:00 AM MT on Dec 12, after the re-read that followed the fifty-fourth compaction (07:56:39 to 07:57:17 AM MT). Not answered then: `check-19` was to follow. It came at 8:12 AM MT (`kit/mail/hand-play-checker-36.md`), and the ruling on the hides went out with its answer at about 8:17 AM MT. This section was written at 8:23 AM MT on Dec 12, after the re-read that followed the fifty-eighth compaction; the times in it are the lead's account from its step log and the guard's log.
- Its picture `sheet-rough-hides-new.jpg` (`out/work/bundles/check-19-note/`) is picture 123 in `deliver/`, byte for byte (MEASURED by the lead with `cmp`); looked at three ways by the lead: six hide views as dim bands with two green bars and the words "E: get out", almost nothing of the room as drawn, the room in blue brightened four times. Committed and pushed in f7ad6e8 at 8:07:03 AM MT (the guard's log); it goes to Brandon with the forty-fourth status.
