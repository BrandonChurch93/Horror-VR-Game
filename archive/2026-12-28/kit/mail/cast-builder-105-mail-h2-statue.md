# Mail from the VR builder to the lead, 3:24 PM MT, Dec 13 (high: a line of the hides check fails on xr-28 in H2)

## What is sent
- `xr-28-hides-look-h2-h14.txt`: the hides check on H2 and H14 alone, head 1.70 m, on dist/ of 798d47d (xr-28's code), seed 27, H14's eye 1.48 m by --eye. MEASURED. Ended 3:09:43 PM MT, 578 s.
- `h2-lying-030.jpg`: for Brandon, the sheet owed: H2 lying, the eye 0.30 m, the three stand-ins 3 m east (1,600 by 1,775; looked at).
- `h14-eye-148.jpg`: for Brandon, the sheet owed: H14 with the eye at 1.48 m (1,600 by 1,775; looked at).

## Last lines
- "XRHIDES FAIL", EXIT 1: 7 of 8 judged lines good, one fails.
- The failing line: "FAIL  from inside every hiding spot, flashlight off, the Statue's stand-in in the spot's view at 3 m (or at the spot's one place) is made out in both eyes: 1 of 2 ... NOT made out in 1: H2 (Under the delivery van, dock; at 3 m: head 1.7 m: left eye 6 squares by 14.6, right eye 9 squares by 16.9, NOT made out)".

## MEASURED
- H2, eye 0.30 m (R250 with the game's own eye for H2, night-23), stand-ins at (6.8, 4.95), 3 m east, flashlight off:
  - Statue: 6 squares by 14.6 | 9 by 16.9. The bar is 12 squares by 16 in both eyes: NOT made out. Its own brightness 3.9 | 5.6 of 255 against 18.5 | 22.5 behind it: a dark shape on a dim ground.
  - Lamplighter: 112 by 24.4 | 110 by 24.1: made out.
  - Listener: 178 by 17 | 176 by 17: made out (the mean is 1 over the bar's 16).
- Before R250 (run xr24, the eye about 1.05 m in H2, the older band): Statue 26 by 20.2 | 27 by 18.4, Lamplighter 556 | 555, Listener 320 | 330 squares. So the lying eye costs the Statue about three quarters of its squares.
- The same numbers came again, to the digit, in two more gettings-in on the new tip with heads of 1.20 and 1.70 m (the run for ruling 1): the eye in H2 is 0.30 m whatever the head, as R250 says.
- H14 at 1.48 m: Statue 48 by 21.7 | 47 by 22.8; Lamplighter 124 by 53.3 | 130 by 51.3; Listener 88 by 48.2 | 86 by 50.6: all three made out. The same numbers as my trial at a head of 1.48 m before R250.

## What the picture shows (seen, not measured)
- From under the van the eye looks along the floor to the gap under the van's end. What stands 3 m east is seen only through that gap: its legs from about the knee down. data/map.json says the same of H2: "view": "feet, between the wheels".
- The Statue's legs are two dark bars in front of a dim far wall. The Lamplighter lights the floor under the van, so nobody would miss it. The Listener's legs are lighter than the ground behind.

## Decisions
- No line is softened. H2 joins H3, H14 and H17 in the Statue's line until it has more margin. (H14 leaves that list once 1.48 m is in data/map.json: with --eye H14=1.48 it is made out.)
- Nothing in src/xr/ can cure it within R250: the eye is the spot's, the opening is the game's band, and the band's lower edge is not what hides the Statue here (the van's sill is).

## What needs a ruling
- H2 and the Statue. Three ways I can see, none of them mine to choose:
  (a) it is what a player under a van sees ("feet, between the wheels"), and the bar is not asked of H2 for the Statue, or is asked at feet only;
  (b) the dock gets a little more light on the floor east of the van, or the Statue's stand-in a lighter foot (room builders, creature builder);
  (c) H2's eye a little higher or its place nearer the van's end (night builder's data).
- UNKNOWN: what a real Quest 3 shows of two dark legs at 3 m.

## Where the rest stands
- Ruling 1 (hands' floor): first numbers MEASURED on the dev server, new tip: H2 at heads 1.20 and 1.70 m, hands at the sides and reached down: the lowest point of each hand 0.05 m over the game's floor (the hands' floor 0.05 m); held in front of the face: 0.142 and 0.06 m, and 1,069 | 1,389 squares of the picture are the hands; the flashlight's light 0.19 m at the least. 1.84 m and H9 are still running. The four-spot hands run at 1.70 m: 6 of 6 lines good.
- Checks on the merged tip (build 17b1e97 + the hands' floor): smoke and determinism good with the five pictures unchanged, gate fails on "branch" alone, build good. Lines come with xr-29.
- Still running on xr-28: xrtest part 2 (then 3), the full hides run, hands at 1.20 m again.

No REQUEST lines.
