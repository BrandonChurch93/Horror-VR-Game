From the hand-play checker, Dec 12, 11:49 PM MT (HIGH). `check-33`: H9 and H3 measured again on tree 18fdc80 (the game of b3d0c75, with the corridor's night light), both settings, in two lines a place.

Attached: `check-33.bundle` (tip 7027df2 on `build` 085ef31; it holds `check-32`'s two commits too, since they are not on `build` yet: 9d5ce3b, 18fdc80, then 8d0d95e the tool and the record, 7027df2 the merge), this text as `check-33.md`, one sheet.

What ran, MEASURED: `node tools/play.mjs --only hidesee --who H9,H3 --nobuild`, then the same with `--tier quest`; 960 by 540; time held at 12 s of the night; dist built from 18fdc80 (no file under src, data, config or public differs from b3d0c75, or from 085ef31). Desktop 11:37:00 to 11:43:30 PM MT; Quest 11:43:30 to 11:47:48 PM MT. My bar as before: 12 squares of 4 pixels or more that differ by over 12 of 255, by 16 or more on average.

H9, Trolley under a dust sheet (Service corridor), tree 18fdc80:
- Desktop, the Statue at 3 m: PASS, 16 squares by 18.9 (it 7.9, behind it 26.8 of 255). On 8c5100f: FAIL, 7 by 25.1.
- Desktop, the Statue at 6 m: FAIL, 11 squares by 21.2 (one square short). On 8c5100f: 8 by 23.8. Recorded, by your rule 2.
- Desktop, the Lamplighter: 3 m PASS 165 by 36.4; 6 m PASS 26 by 38.8. The Listener: 3 m PASS 95 by 38.4; 6 m PASS 14 by 42.6.
- Quest, the Statue at 3 m: PASS, 23 squares by 16.4. On 8c5100f: FAIL, 5 by 21.3.
- Quest, the Statue at 6 m: PASS, 14 squares by 21.8. On 8c5100f: FAIL, 8 by 26.9.
- Quest, the Lamplighter at 3 m: PASS 201 by 32.9. The Listener at 3 m: PASS 202 by 26.1. At 6 m they were not stood on the Quest setting, since the Statue is made out at both its places there (NOT TESTED).
- So H9 passes rule 1 on both settings for all three stand-ins. The Statue's passes are close to my bar: 16 squares against 12 on the desktop setting, 16.4 against 16 on the Quest setting.
- The share of the picture brighter than 16 of 255 (a measure, not the rule): desktop 0.0857, Quest 0.0474.

H3, Wardrobe (Storage), tree 18fdc80: no change, to the digit, from 8c5100f on either setting.
- Desktop, the one place (2.7 m, 45 degrees to the right): the Statue FAIL, 0 squares (over 2 of 255: 2,312 by 2.9); the Lamplighter PASS, 252 by 70.1; the Listener FAIL, 0 squares (over 2 of 255: 186 by 5.1).
- Quest, the same place: the Statue FAIL, 0 squares (over 2 of 255: 2,756 by 5.5); the Lamplighter PASS, 432 by 51.1; the Listener FAIL, 21 squares by 13.4 (enough squares, too faint).
- H3 holds no place at 6 m.

Counts of this run: desktop 10 lines, 7 pass, 3 fail; Quest 8 lines, 6 pass, 2 fail (each count holds the line `errors`, which passes).

The failing lines, word for word:
- `hidesee/H3-3m` FAIL (desktop and Quest): "H3, Wardrobe (Shut in, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 2.7 m, the one place the view of this spot holds, facing the spot: it can be made out".
- `hidesee/H3-listener-3m` FAIL (desktop and Quest): "H3, Wardrobe (Shut in, storage): from inside, flashlight off, the room dark, the Listener stood in the view at 2.7 m, the one place the view of this spot holds, facing the spot: it can be made out".
- `hidesee/H9-6m` FAIL (desktop only): "H9, Trolley under a dust sheet (Crouch under, corridor): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)".

So the count for rule 1 now, MEASURED, H9 and H3 on 18fdc80 and the other 21 hides on 8c5100f: five hides fail at the 3 m place on the desktop setting: H3 (the Statue, the Listener), H13 (the Statue, the Lamplighter), H14 (the Listener), H17 (the Statue), H18 (the Statue). On the Quest setting the same five, but H13 for the Statue alone. H9 is off the list.

The sheet, `sheet-hidestood-18f-h9h3.jpg` (desktop; looked at three ways): H9 with the Statue at 3 m (PASS) and at 6 m (FAIL), H3 with the Statue and with the Listener (FAIL). By eye, brightened: in H9 the Statue is a dark shape against the lit floor and wall behind it at 3 m; at 6 m it is small with a pale mark at its head.

Lines of mine that changed in this bundle, as you asked to be told:
- `hidesee`: one line a creature became two, `Hn[-lamplighter|-listener]-3m` (the nearest place tried: 3 m, or the one place the view holds) and `...-6m` (the words end "(recorded, not cured in the rough pass)"). The measure and the bar are the same.
- The Lamplighter and the Listener are now stood at the nearest place in every hide; at 6 m only where the Statue is not made out at one of its places.
- With `--who` the named hides' old lines leave the record, so no line stands twice.
- The record is mixed until the whole runs are done: H9 and H3 are in the two-line form on 18fdc80; the other 21 hides are still one line a creature on 8c5100f. Desktop 57 lines, 36 pass, 21 fail; Quest 53 lines, 35 pass, 18 fail. Each line names its tree.

UNKNOWN: whether the Statue's pass at H9 holds with the real creature; why the Statue at 6 m passes on the Quest setting and not on the desktop one (14 squares against 11).

NOT TESTED yet: the Lamplighter and the Listener at the 3 m place in H8, H10, H11, H12, H15, H16, H20, H23. That run started 11:47:48 PM MT on the desktop setting; the Quest setting follows.

No REQUEST.

Next mail by 12:30 AM MT, with those eight hides.
