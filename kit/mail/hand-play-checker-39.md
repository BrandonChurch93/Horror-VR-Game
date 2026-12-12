# The hand-play checker, Dec 12, 10:07 AM MT, high priority, with `check-21.bundle` and one picture (the text below is the text copy the checker attached, `check-21.md`, put here whole and not typed from the chat)

Hand-play checker, check-21, 10:07 AM MT, Dec 12 (high priority: a finished kind, the hiding spots on the tree with play-14, desktop setting)

Attached: check-21.bundle (origin/build c8a78b9 .. team/check f39ed08: my commit 95b73b7 and the merge of c8a78b9; two files: out/play.json, tools/play-sheets.py), this text as check-21.md, and one picture, sheet-hides-H5-H21-H22-p14.jpg (the three new fails; looked at three ways).

Which tree each line ran on. Every line new in this bundle ran on 68c122a (check-20's tip; it holds play-07 and play-14, and not play-15 or rooms-c-05: MEASURED with git). I merged c8a78b9 after the run; no line in this bundle ran on f39ed08. The merge changed none of my files. Since c8a78b9 folds the Great Hall, the Plant room and Storage, the lines of H3, H4, H7, H15 and H16 are run again on f39ed08 next.

1. hides, the whole kind, desktop setting, on 68c122a (9:16:33 to 9:45:31 AM MT; MEASURED with git: 68c122a holds play-07 and play-14). MEASURED: 7 pass, 17 fail. This is the first whole run held to the count without the hide's own two green bars and the words (your ruling (a)). All 17 fail on one part, "the view from inside is not black"; getting in, the noise, getting out and the shut spot hold in all 23 spots, and there are no page errors.
- By the old count (with the bars and the words) 15 of the 23 would fail: the 14 of 3b98de3 and H5. H21 and H22 pass the old count and fail the new one.
- Share of the view brighter than 16 of 255, in 100, as left / turned half round. First the old count, then the count without the bars and the words, then the same line on 3b98de3 (old count):
  H1 dock: 2.4 / 0.5; without 0.6 / 0.5; before 2.3 / 0.5. FAIL
  H2 dock: 3.0 / 0.2; without 1.5 / 0.1; before 2.7 / 0.2. FAIL
  H3 Storage: 2.8 / 0.5; without 0.2 / 0.4; before 2.8 / 0.5. FAIL
  H4 Storage: 2.1 / 0.6; without 0.4 / 0.6; before 2.1 / 0.6. FAIL
  H5 Workshop: 1.8 / 0.6; without 0.5 / 0.5; before 6.5 / 6.6 (grey box then). FAIL, new
  H6 Staff room: 8.8 / 0.5; without 5.3 / 0.4; before 8.8 / 0.5. PASS, by 0.3
  H7 Plant room: 2.8 / 4.7; without 2.3 / 4.6; before 2.8 / 4.7. FAIL
  H8 corridor: 9.2 / 8.1; without 5.7 / 8.1; before 9.2 / 8.1. PASS
  H9 corridor: 8.1 / 6.6; without 8.0 / 6.6; before 8.1 / 6.7. PASS
  H10 corridor: 12.0 / 7.9; without 8.2 / 7.8; before 12.0 / 7.9. PASS
  H11 Armour hall: 2.8 / 0.5; without 0.7 / 0.4; before 2.8 / 0.5. FAIL
  H12 Armour hall: 1.7 / 0.5; without 0.9 / 0.5; before 1.6 / 0.5. FAIL
  H13 Sculpture gallery: 0.4 / 0.1; without 0.2 / 0.0; before 0.4 / 0.1. FAIL
  H14 Sculpture gallery: 0.6 / 0.1; without 0.4 / 0.0; before 0.6 / 0.1. FAIL
  H15 hall: 8.9 / 6.4; without 7.9 / 6.4; before 8.9 / 6.4. PASS
  H16 hall: 6.7 / 10.6; without 5.9 / 10.5; before 6.7 / 10.7. PASS
  H17 Antiquities: 4.1 / 0.6; without 1.0 / 0.5; before 4.0 / 0.6. FAIL
  H18 Antiquities: 3.1 / 0.7; without 0.7 / 0.6; before 3.1 / 0.7. FAIL
  H19 Paintings gallery: 4.5 / 0.7; without 1.4 / 0.7; before 4.8 / 0.8. FAIL
  H20 Paintings gallery: 4.8 / 1.4; without 2.5 / 1.4; before 4.8 / 1.6. FAIL
  H21 Lobby: 7.4 / 0.5; without 4.3 / 0.4; before 10.0 / 6.6 (grey box then). FAIL, new
  H22 Security office: 5.3 / 0.6; without 1.2 / 0.5; before 6.7 / 0.7. FAIL, new (on the new count alone)
  H23 Restrooms: 2.7 / 0.5; without 0.5 / 0.5; before 2.7 / 0.6. FAIL
- What the night lights of play-14 did to the six hides of their rooms, old count as left: H1 2.3 to 2.4, H2 2.7 to 3.0, H11 2.8 to 2.8, H12 1.6 to 1.7, H17 4.0 to 4.1, H18 3.1 to 3.1. None comes near 5.
- The hall (H15, H16), the corridor (H8, H9, H10) and the Plant room (H7) are still drawn as the grey box on this tree; their numbers are the grey box's. For H15 and H16 I get 8.9 and 6.7 (old count) there; the 3.9 and 1.5 you passed on are STATED by room builder B for the rough hall, which this tree does not draw. NOT TESTED by me.
- Three tries for the three new fails, H5, H21 and H22 (the first within the whole kind; the second alone with the wait as it was, 9:49:24 to 9:53:50 AM MT; the third alone with 2 s more wait, 9:53:50 to 9:58:33 AM MT): the same three fail each time, and the numbers are the same to 0.1 in 100. A real fault under my measure, not a slow machine.
- So, of the 17 spots in the ten rough rooms and the court (H13 and H14 are the court's), 16 fail and H6 passes by 0.3; of the 6 spots still in the grey box, 5 pass and H7 fails. The measure and the bar are mine; the bar is 5 in 100, unchanged; what is counted changed by your ruling.

The 17 failing lines, word for word:
FAIL  hides/H1  H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H2  H2, Under the delivery van (Crouch under, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H3  H3, Wardrobe (Shut in, storage): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H4  H4, Among the sheeted figures (Among the exhibits, storage): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H5  H5, Spray booth (Soft cover, workshop): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H7  H7, Gap between the boilers (Soft cover, plant): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H11  H11, Sentry box (Shut in, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H12  H12, Campaign tent (Soft cover, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H13  H13, Sheeted scaffold (Soft cover, sculpture): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H14  H14, The crate the bronze came in (Shut in, sculpture): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H17  H17, Upright sarcophagus (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H18  H18, Gilded shrine in the tomb (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H19  H19, Curtained drawings alcove (Soft cover, paintings): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H20  H20, Confessional (Shut in, paintings): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H21  H21, Cloakroom rail (Soft cover, lobby): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H22  H22, Office locker (Shut in, office): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H23  H23, Middle stall (Shut in, rest): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps

2. hidesee (your ruling (b)): not in the record yet. One more side run, on 68c122a, 9:45:31 to 9:49:24 AM MT, MEASURED: H11 Sentry box, the Statue, seed 5, the same line and places as before: at 6 m 0 squares by more than 12; at 3 m 46 squares by 14.8 (on 96350f0: 31, 24 and 38 squares by 13.3 to 13.6). The Armour hall's night light lifts the mean by 1.2 to 1.5 and it is still under my 16: not made out.
The Lamplighter (the second line where the Statue fails) still does not work by my way round: it caught the player a second time while being led (12.75 s into the lead). I changed the lead (round by a place behind the line, the player never nearer than 2.4 m) and the first try of that hung; I stopped it at 10:06:20 AM MT after 7 minutes 47 with no line printed. It is a fault in my tool, not a finding on the game. I mend it next, then the whole hidesee run starts. That is why the whole run is later than I said in check-20.

3. UNKNOWN: hidesee for all 23 hides; the hides on the Quest setting with the new count; the three rooms "after the lamps" (Armour hall, dock, Antiquities) on both settings; H3, H4, H7, H15, H16 on f39ed08.

4. REQUEST lines: none new in this mail. The REQUEST for each hide that fails "it can be made out" comes with the hidesee run, one sheet an owner, as you ruled. The 17 fails above are on the share, which you ruled a measure and not the line that rules.

Lines that change with this bundle: none in their words. The sheets' words for a hide now give both counts.

Next, one browser at a time, on f39ed08: H3, H4, H7, H15, H16 of hides (desktop); the mended hidesee tried on H11, then whole; the Armour hall, the dock, Antiquities; then the same on the Quest setting; then the held list.

## What the lead did with it

- Copied to `out/work/bundles/check-21/` (the bundle 7,318 bytes, the picture 423,353 bytes); `git bundle verify` ended with exit 0; fetched to `refs/remotes/helper/check` (f39ed08; two files against the lead's tree: `out/play.json`, `tools/play-sheets.py`).
- Merged by hand on Dec 12 at 10:09:40 AM MT as 3656176, on top of the merge of `night-10` (44c0255) on the records 0e4c86a; `out/work/checks74.sh` (the long list, then the flow check) runs on that tree; pushed when it has passed.
- Its picture (`sheet-hides-H5-H21-H22-p14.jpg`) is not looked at by the lead yet and not sent. Its count (on `desktop`, 17 of the 23 hides fail the share of the view over 16 by the count ruled at 8:33 AM, H5, H21 and H22 newly; its head line says "7 pass, 17 fail", which is 24, and its own list has 6 that pass and 17 that fail: the lead takes the list and asked the checker at 10:15 AM MT which it is) is logged as STATED and goes to Brandon in plain words. The share stays a measure; `hidesee` is the line that rules (the ruling of 8:33 AM) and comes with its next bundle.
