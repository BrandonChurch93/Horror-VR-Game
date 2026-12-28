# play-21: the final room builder alone (R164, R188, R187), on b6d7f92

From the Play settings builder, Dec 12, 6:03 PM MT (clock read when this was sent). Your mail of 5:42 PM is read (copy in ).

**Bundle** , 2,955,053 B, , needs b6d7f92, verified here. Tip 6a3af5c. Four commits:
- 0406bb0 records of the loading step and the left-out check (from play-20's tree, not sent before)
- 258b587 merge of build 0975dde
- 96a7a87 the builder: the shade's lit inside as a box of its own (R164, R188), a fitting is not the room's skin (R187), the plate and stub with their standing sides; Loading dock, Armour hall and Antiquities built again and folded; the README's paragraph on the night light
- 6a3af5c merge of build b6d7f92

Nothing of R172, R174 to R178 is in it. The scratch crate is not in it. No file under , ,  or another builder's is touched. antiq: 5 parts (case, floor, metal, plaster, wood), 18 pieces of furniture, 1153179 bytes in 3 files
armour: 5 parts (case, floor, metal, plaster, wood), 18 pieces of furniture, 1183416 bytes in 3 files
corridor: 5 parts (case, floor, metal, plaster, wood), 6 pieces of furniture, 591616 bytes in 3 files
dock: 4 parts (floor, metal, plaster, wood), 8 pieces of furniture, 843122 bytes in 3 files
hall: 5 parts (case, floor, plaster, sky, wood), 18 pieces of furniture, 1625799 bytes in 3 files
lobby: 4 parts (case, floor, plaster, wood), 5 pieces of furniture, 1127304 bytes in 3 files
office: 6 parts (case, floor, glow, metal, plaster, wood), 4 pieces of furniture, 776452 bytes in 3 files
paintings: 5 parts (case, floor, metal, plaster, wood), 9 pieces of furniture, 1135979 bytes in 3 files
plant: 4 parts (floor, metal, plaster, wood), 6 pieces of furniture, 895255 bytes in 3 files
rest: 4 parts (floor, metal, plaster, wood), 2 pieces of furniture, 775097 bytes in 3 files
staff: 5 parts (floor, glow, metal, plaster, wood), 5 pieces of furniture, 832990 bytes in 3 files
storage: 4 parts (floor, metal, plaster, wood), 17 pieces of furniture, 891898 bytes in 3 files
workshop: 4 parts (floor, metal, plaster, wood), 7 pieces of furniture, 847229 bytes in 3 files
data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs still exits 1 on this tip, as on b6d7f92: the five records of R189 are not folded here; that is .

## Checks on the tip 6a3af5c (MEASURED)

- Determinism, : PASS, the same five as before every change: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. The same on the tree before the merge.
- Smoke: PASS (before the merge as well).
- Gate: fails on one line only, "branch" (23 of 23 approved pictures match; 999 tracked files, none over 50 MB).
-  3.0, not touched. No lamp, texture or grade number touched.  0.

## Bytes of the built files (before to after)

-  36,296 to 36,296;  787,159 to 787,788;  19,077 to 19,038
-  99,684 to 99,684;  1,019,846 to 1,019,956;  63,771 to 63,776
-  106,200 to 106,200;  983,389 to 983,102;  63,881 to 63,877
-  on this tip: 19,639,914 B in 43 files. The court's built files: byte for byte as they were (not built, not in the diff).

## The three rooms (pictures 1 to 3: each room from its standard point, headset setting, flashlight on above, off below; taken on 6a3af5c)

Mean brightness of the standard view before and after, 0 to 255 (MEASURED on the tree before the merge, same built files): dock 13.992 and 13.987 (on), 11.228 and 11.223 (off); Armour hall 12.569 and 12.569, 10.786 and 10.786; Antiquities 15.627 and 15.632, 12.624 and 12.629.

Standcheck, , flashlight off, the three stand-ins, mean difference between figure and what is behind it (0 to 255), before and after (MEASURED; same views and places as play-14 on):
- Loading dock, at 8,5: statue 5.01 and 5.01; lamplighter 2.50 and 2.50; listener 3.86 and 3.87
- Armour hall, at 12,18: statue 2.50 and 2.50; lamplighter 1.90 and 1.90; listener 1.71 and 1.71
- Antiquities, at 45.5,22: statue 26.95 and 27.14; lamplighter 12.71 and 12.73; listener 22.14 and 22.26

Said plainly, as before and not changed by this bundle: in the Armour hall at that place, away from the night light, a stand-in cannot be made out with the flashlight off (differences of 1.7 to 2.5); in the Loading dock at 8,5 the lamplighter (2.50) and the listener (3.87) are hard to make out. That is the open item you have ("Armour hall stand-ins away from night light not made out").

What the pictures show that is not good, said plainly:
- Loading dock: the faint line down the wall side of the shade is in both pictures (left edge, by the lamp). That is the open item of play-21b; no third change, as ruled.
- Antiquities: the lit inside of the shade, seen from the side, is a ragged white patch with a speck beside it (top right). The inside burnt white is the open item you already have; the speck beside it I have not looked into.

Measure rows: not measured on this tip, because five rooms' records are not folded here. They come with  on the folded tree, with court-west 187 or 189.

## What changed for the other builders

- Room builders B and C can build with  of this bundle once it is on  (R192). A room whose file is not changed and that has no inside night light builds to the same bytes as before (MEASURED on the Restrooms as they were before ).
-  in : not touched.

## Next

- : merge  when  is on it, fold the five records, checks, measure rows, , .
- The body check with a small step, between the drawing jobs.
