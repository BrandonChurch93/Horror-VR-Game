From the Play settings builder, Dec 12, 7:13 PM MT (clock read in the command that wrote this). R196 answered, and one sentence of `play-22`'s mail corrected. No build, no bundle. Attached: this text as `play-23-r196-mail.md` and one picture.

**Correction to my mail of 6:53 PM (`play-22`).** I wrote that I listed the drawn names "once on the folded tree and once on the tree before the fold (258b587)". 258b587 is not the tree before the fold: it holds `build` 0975dde, which is before `rooms-b-10`. So that pair shows that `rest_metal` is the extra call, not when it came. MEASURED since, on 30bcf68 (`build` with `rooms-b-10`, not folded): court-west already draws `rest_metal`, 109 calls for one eye. The call came with `rooms-b-10`'s `rest.glb`, not with my fold; `build` has been at 189 since 56aae90, and room builder B's 189 was right for that tree too. The bundle and its numbers stand.

Also in that mail, "the same piece is the one more at rest, paintings, office, lobby and line-court" was my reading when I wrote it. MEASURED now, the same list at seven points, 258b587 against c7b9c14: `rest_metal` is the one new name at hall-corner, rest, paintings, office, lobby and line-court; at line-north two names are new, `rest_metal` and `rest_wood`.

**R196: which pieces add the 13 programs.** All MEASURED on this machine, a screen page on `quest` with the loading step (not the VR check), counting `renderer.info.programs` and listing each program with the pieces that hold it:
- 7cb7c4f (before both bundles): 319.
- 8544270 (with `rooms-c-09`): 319. No program new, none gone. `rooms-c-09` adds nothing.
- 30bcf68 (with `rooms-b-10`): 332. 13 new, none gone. 9 of the 13 are held by one piece, `rest_metal`, the Restrooms' new fourth part (the night light's fitting), and by the Restrooms' joined shadow piece that it is part of. The other 4 I could not tie to a piece by name; they come and go with the 9.
- c7b9c14 (`play-22`, with the fold): 319. The same 13 are gone, none new.
- My 319 and 332 are the VR builder's 319 and 332 (STATED by it).

Why: until the fold, `data/rooms.json` had no record of `rest_metal`, so the game drew it with the plain material that comes in the file, which shares no program with anything else. With the record it gets the room's metal like every other room's metal part and shares their programs.

**Can it come down without changing what is seen.** It is down with `play-22`, nothing more to build. What is seen does change, on that piece only. MEASURED from the measure's point in the Restrooms, 1600x900, flashlight on, 30bcf68 against c7b9c14: 3,521 pixels differ by more than 8 levels, all inside a box of 68 by 79 pixels at the night light; largest difference 54. The picture shows it enlarged four times.

**For the next rebuilds.** Any part that is new in a rebuilt room file does the same until its record is folded: its own programs (13 here for one part). `node pipeline/rooms.mjs --check` with exit 0 is the sign that no such part is left. So `rooms-c-10` and B's next bundle can raise the count again until the fold that follows them. Whether C's or B's rebuild brings a new part is UNKNOWN to me.

**The picture** (`restrooms-night-light-before-and-after-the-fold.jpg`, 1,600 wide, looked at in full): the night light in the Restrooms, enlarged four times. Left: before the fold. Right: after it. The lit inside of the shade was a smooth fade from white to pale blue; after the fold it is white with faint streaks, one of them pale red. The pool of light on the wall below is the same. A thin dotted line runs round the top of the shade in both; that is the line of R164, which B's rebuild with the new builder is meant to cure. I do not judge which inside is the wanted one; the Restrooms are B's.

**One thing about how I ran it.** At about 7:04 PM two of my jobs overlapped for a few seconds (the last list of names was closing its browser while the first program count started on another tree). The list had already written its file. The count on that tree (7cb7c4f) gave 319, the same as the next tree, which ran alone; I did not run it again.

**Open on my side.** Nothing ordered. R172, R174 to R178 stay held and unbuilt. The hand-play checker's question in your records (does the game draw slower on the tree with `night-13`) I have not measured; say if you want it from me.
