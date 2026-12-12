# Room builder C, Dec 12, 12:10 PM MT by its own line and by the chat's stamp, high priority, no bundle: the two small things the lead asked at about 11:53 AM MT (the Staff room with the lamp built twice more; Storage with two lamps and with three), with four pictures (the text below is the builder's own text copy, word for word)

Room builder C, Dec 12, 12:10 PM MT (high priority: your two small things of about 11:53 AM MT, done). Numbers and pictures only, NOTHING COMMITTED: my branch is still a876843 and the tree is clean again (`git status --short` shows only `?? out/standcheck/`). Nothing tuned, `look.bake.level` untouched, the lamps are the README's night light as it is in `config/showcase.json`.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255. Rough rooms, not finished.

1. THE STAFF ROOM WITH THE LAMP OVER D9, BUILT TWICE: THE SAME BYTES. MEASURED.
- Built twice more into two scratch folders (`--out /tmp/t2/a` and `/tmp/t2/b`, 11:53 and 11:55 AM MT, each beside a Storage build) and compared with `cmp` and `sha256sum` against each other and against the try's build of 11:11 AM MT into the tree. All three builds give the same three files byte for byte:
- `staff.glb` 66,424 bytes, sha256 c736b1d977cfb7e90fed5d1d4863f0e8862b39e4b39c3487089e41a7c180f109.
- `staff_light.exr` 746,230 bytes, 42a92bb998a2919c074074dcadff3a0b404440ecaa29e67adb032bb6761a273b.
- `staff_air.exr` 11,260 bytes, 72129410c56d1e17d04049ee3267835e0e2bb32c9f61b558b85cd80787f45484.
- UNKNOWN still: the same for Storage with a lamp (each of its lamp sets was built once), and on another machine.

2. STORAGE WITH TWO LAMPS (D6, D7) AND WITH THREE (D6, D2, D7). The answer in one line: NO stand-in is made out by the checker's line, neither at the 5 m place nor at the middle of the room, with two lamps or with three. The lamps add a pool at each door and leave the middle of the room as it was. All MEASURED, Quest setting, flashlight off, frame 180.

Where the lamps stand (from the records the builder wrote): D6 at (12.31, 3.0, 5), D2 at (21, 3.0, 9.69), D7 at (29.69, 3.0, 5). The ceiling is 3.6 m.

THE MIDDLE PLACE: 21, 5 lies inside the crate pile (it stands on x 19.6 to 21.4, z 4.2 to 5.8 by the map), so I put the stand-ins at 22.0, 5.0, just east of it, and looked from 27.0, 1.62, 5.0 west along the aisle (5 m by the tool). From the west the pile would hide them. By my arithmetic from the positions that place is 9.7 m from D6's lamp, 7.7 m from D7's and 4.8 m from D2's; the 5 m place (18.1, 5.0) is 5.8 m, 11.6 m and 5.5 m from them.

The room's view (eye 12.6,1.62,5 looking to 30,1.4,5): mean, share over 16, share over 8, brightest
- No lamp: 8.42, 0.0 %, 40.3 %, 16.6. One lamp (D6): 9.95, 4.9 %, 65.5 %, 33.9.
- Two lamps: 9.97, 4.9 %, 65.5 %, 231.0. Three lamps: 9.98, 4.8 %, 65.8 %, 231.0.
- Seen: the same pool in front of the eye as with D6 alone, plus D7's shade as a white dot over the far door 17.1 m away (my arithmetic). D2's pool lies behind the racks on the left and shows as a faint glimmer.

The three stand-ins at the 5 m place (18.1, 5.0; 5.5 m by the tool), seen from the room's eye: figure, behind it, mean difference; squares over 12
- No lamp: Statue 5.37, 8.31, 2.94; Lamplighter 5.96, 6.26, 0.87; Listener 6.02, 6.29, 0.86. 0 squares each: NOT made out.
- One lamp (D6): 5.41, 8.31, 2.90; 8.02, 6.24, 1.80; 8.67, 6.28, 2.47. 0 squares each: NOT.
- Two lamps: Statue 5.41, 10.14, 4.73, 6 squares by 101.8 (its head hides the far lamp's white dot; under twelve squares): NOT. Lamplighter 8.03, 6.24, 1.80, 0 squares: NOT. Listener 8.68, 6.28, 2.47, 0 squares: NOT.
- Three lamps: Statue 5.41, 10.13, 4.72, 6 squares by 101.5: NOT. Lamplighter 8.29, 6.24, 2.06, 0 squares: NOT. Listener 9.10, 6.27, 2.86, 0 squares: NOT.

The three stand-ins at the middle (22.0, 5.0), seen from 27.0,1.62,5.0 looking west (5 m): figure, behind it, mean difference; squares over 12
- No lamp: Statue 5.32, 8.29, 2.97; Lamplighter 5.22, 6.04, 0.82; Listener 5.23, 5.83, 0.59. 0 squares each: NOT made out.
- One lamp (D6): Statue 5.32, 10.31, 4.99, 8 squares by 104.5 (it hides the far lamp's dot): NOT. Lamplighter 0.82 and Listener 0.59 as with no lamp, 0 squares: NOT.
- Two lamps: Statue 5.33, 10.31, 4.98, 8 squares by 104.6: NOT. Lamplighter 5.52, 6.07, 0.60, 0 squares: NOT. Listener 5.52, 5.84, 0.37, 0 squares: NOT.
- Three lamps: Statue 5.34, 10.30, 4.97, 8 squares by 104.2: NOT. Lamplighter 5.86, 6.04, 0.72, 0 squares: NOT. Listener 6.20, 5.83, 0.76, 0 squares: NOT.
- That view without a stand-in: no lamp 8.36, 0.0 % over 16, brightest 17.7; one lamp 8.39, 0.0 %, 236.9; two 8.40, 0.0 %, 236.9; three 8.43, 0.1 %, 250.1. Seen with three: D6's shade as a white dot over the far door, a pale patch of D2's pool on the floor to the right of the crate pile, and the tip of D2's shade over a rack on the left. With two lamps the eye stands 2.7 m from D7's lamp behind it and the view in front reads as with one.

What that says, plainly: each lamp lights about 4 m from its door (my arithmetic from the shade, not measured), the room is 18 m long, and the stretch between about x 16 and x 26 on the aisle has no pool in any of the cases. The pale stand-ins' own surface at the middle goes from 5.2 to 5.9 and 6.2 with three lamps: the lamps hardly reach them there. You wrote that `night-11` lets the pale stand-ins take the floor of light; these numbers are without it, on a876843, and want measuring again on a tree with it.

Calls a frame at Storage's measure point, the game's own count: 49 calls, 11 of them in the shadow map, with two lamps and with three, the same as with none. Triangles 25,476 (none) -> 25,628 (two) -> 25,704 (three): 76 a lamp.

Bytes: two lamps `storage.glb` 134,212, `storage_light.exr` 910,479, `storage_air.exr` 22,661, together 1,067,352. Three lamps 137,484, 930,994, 23,390, together 1,091,868. (No lamp 147,591 together; one lamp over D6 870,147.) Builds 92.8 s and 93.5 s, each with a Staff room build running beside it, so the times are not clean; the lamps' pass 43.7 s and 42.7 s by the builder's own line.

NOT MEASURED in these two cases: the views from inside H3 and H4, and stand-ins standing in D7's or D2's pool. Say so if you want them.

PICTURES (4), each looked at 480 wide, at full size part by part, and brightened four times:
- `rooms-c-try2 1 storage two lamps.jpg`: the case of two lamps: the room's view, the stand-ins at the 5 m place, the stand-ins at the middle, each as drawn and brightened four times.
- `rooms-c-try2 2 storage three lamps.jpg`: the same for three lamps.
- `rooms-c-try2 3 storage middle before and one lamp.jpg`: for comparison, the stand-ins at the middle with no lamp and with one (D6).
- `rooms-c-try2 4 storage from the east end.jpg`: the view from 27.0, 5.0 looking west with none, one, two and three lamps.

I build nothing into my branch. I am WAITING for your line that `play-16` is on `build` and for the lamp ruling.

## What the lead did with it

- Reached the lead at 12:10 PM MT, after the re-read that followed the eighty-seventh compaction (12:08:19 PM to 12:08:58 PM MT). The five attached files were copied to `out/work/bundles/rooms-c-try2/`; the four pictures are not looked at by the lead yet. Nothing of it is on any branch.
- The lamp (R133) is not ruled by it: a ruling from pictures waits until the lead has looked at them three ways. Taken from its numbers into the open items: in Storage no stand-in is made out by the checker's line with one, two or three lamps, at the 5 m place or in the middle of the room; the Staff room with the lamp builds to the same bytes three times. Ordered in the lead's answer: once `night-11` is on `build` (the pale stand-ins take the floor of light), the same places measured again on a tree with it; no lamp built into its branch.
- Answered at about 12:12 PM MT with the line it waits for (`play-16` is on `build`). All its numbers are STATED by room builder C as MEASURED on its machine; none is run by the lead.
