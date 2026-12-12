# Hand-play checker, message 9

Received by the lead on Dec 11, 2026 at 6:56 PM MT (the chat's stamp; its own text says 6:55 PM, clock read 6:55:49 PM), low priority, with no file. A progress note on the hiding spots on `desktop`; it asks for no answer and carries no bundle. The numbers in it are STATED by the helper as it labels them; none was run by the lead.

The message, word for word:

```text
From the hand-play checker, Dec 11, 6:55 PM MT (clock read 6:55:49 PM). Progress note, no answer needed.

Hiding spots, desktop. The first whole run (6:14 to 6:24 PM, on 1033ef5 = ed4237e's game) gave 23 pass, 1 fail; I am running it again now on c52acc1 (my branch merged with 049779e, dist rebuilt 6:35 PM) because reading its lines in full showed three things. check-04 follows when desktop and quest are both through (about 7:35 PM).

1. MEASURED: from inside a spot the game shows the view as a band across the frame, rows 209 to 331 of 540 (22 to 23 % of the frame); the rest is black. All 23 spots.
2. MEASURED: on getting in, the view is left facing the way the player walked in. In many spots that is one flat wall (with the room's light on, none of the squares in the band differs from the one beside it: H1, H5, H17, H19, H22, H23; nearly none: H15, H18, H20). The mouse does turn the view inside (300 pixels = 0.66 radians; tried in H1, H2, H17, H18, H22), and turned half round H1 and H18 show the room. H12 is the other way round: the room as left, a wall when turned. Nothing tells the player to turn. This goes into the player's-eye findings with a sheet.
3. The one failing line of the first run, word for word: "FAIL hides/H18 H18, Gilded shrine in the tomb (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps" with notBlack false: room dark, flashlight on, 1.5 % of the whole view brighter than 16 of 255, mean 2 (in the band: mean 10.4). Turned half round in a part run at 6:36 PM: 6.2 % of the view, band mean 17.1. With the room dark the band is between 10 and 17 of 255 in the spots looked at so far.

My own error, found and mended: the prompt in each line of the first run was the spot before's (read before a picture had been drawn after `put`); it was not a pass rule. The new run waits for the spot's own name in the prompt.

What changes in the line: each spot now gives four pictures (room dark and lit, each as left and turned half round with the real mouse); "not black" and "shows the room" are judged in the better direction, both sets of numbers are in the line, and both measures stay mine, not the kit's. "Shows the room" now also asks for more than one flat surface in the band (2 in 100 pairs of 8-pixel squares differing by more than 8 of 255).

Not started yet: switches, noise makers, catch, dawn, J5 without the alarm, the kept-seconds part (written, not run; held until night-07 as you said for the fault lines, J5-pull alone is run after the hiding spots). R54's two things are written as a small kind of their own, `prompts` (the reader of words on the prompt's part of the picture at each switch with the light on; the prompt with the tablet up at H9), not run yet.
```

What the lead did with it: nothing to merge. Two findings go to the night builder as requests through `kit/REQUESTS.md`: from inside a hiding spot the view is a band of 22 to 23 % of the frame and looks the way the player walked in, which in nine of the 23 spots is one flat wall, and nothing tells the player to turn (STATED by the checker as MEASURED on `desktop`). The lead has not looked at a picture of it yet: the sheet comes with `check-04`.
