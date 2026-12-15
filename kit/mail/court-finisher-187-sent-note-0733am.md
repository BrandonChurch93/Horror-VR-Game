# Note, Play settings builder to the lead, 7:33 AM MT, Dec 15 (LOW)

The cause at camera 3 of the tablet (play-61), and the cost of the two fire buttons' shadows at the 60 places. No bundle; nothing needs a ruling.

## 1. Camera 3: the cause is the test, not the bound
- WHAT I DID: on the side tree (branch of the bound, now holding play-67's tip a2ec314) the tablet part of the test was run again at 6:59 AM MT, changed so that a camera that differs keeps both pictures and takes the bound off one kind at a time.
- RESULT (MEASURED): this time 0 of 9 cameras differed with the bound against without it, camera 3 too. But the CONTROL failed at cameras 2, 3 and 9: the picture with the bound, taken twice with nothing switched between, was not the same.
- So I took pictures of one camera in a held night with nothing switched at all (Quest setting, 960 by 540, the whole window with the tablet up):
  - with the page as it is: 11 of 33 pictures differ from the first of their camera, each in ONE pixel (camera 9: pixel 667, 281, step 4 or 7 of 255; camera 3: pixel 663, 276, step 1). That pixel lies BESIDE the tablet, in the player's own view, in the flashlight's pool on the wall. Nothing in the camera's picture differs.
  - with the dust specks of the flashlight's beam not drawn: 0 of 18 differ.
- THE CAUSE: one speck of the dust in the flashlight's beam changes one pixel of the player's own view from picture to picture by itself while the night is held. The test compares whole windows, so a picture could differ from itself; at 5:31 AM that fell between "with" and "without" at camera 3, and I reported it as a failure of the bound. (That morning's two pictures were not kept, so that the pixel was this one is not measured; everything measured since agrees.)
- THE CURE IS IN THE TEST ONLY: the tablet part draws no dust specks (the dust is in the player's own view only; a camera's picture leaves it out anyway, kit/REQUESTS.md R15), and says so in its record. Nothing of the game changes for it.
- AFTER IT (MEASURED, 7:22 to 7:29 AM MT, Quest): all 9 cameras the same with the bound and without it, pixel for pixel, the control the same at all 9; 8 of 9 cameras have a copy in their picture; last line "PASS". Calls of the camera's picture with / without the bound: 25/26, 34/35, 53/54, 51/51, 30/31, 50/50, 44/44, 26/27, 25/26.
- NOT MINE AND NOT CURED: why a speck flickers in a held night. The dust is built in `src/main.js`; its place is worked out from the time of the picture. UNKNOWN whether that time still moves a little in a held night. It touches only tests that compare whole windows of a held night; I name it here in case the hand-play checker meets it.

## 2. The second flaw of the test, cured
The stills of the start check: the first picture after a take is loaded also draws shadow maps that the next ones keep, so "118 calls with the bound" at frame 45 was no fair number. The test now draws once unmeasured. Numbers come with the proof.

## 3. The cost of the two fire buttons' shadows (open from play-66)
MEASURED on the side tree, the 60 places of the probe's walk on Quest, as the main tree draws (the bound off), size 0.03 against 0.02:
- 10 of 60 places cost 2 calls more in a frame for two eyes (pictures 35, 36, 37, 41, 53, 54, 55, 57, 58, 59), which is one call for each button in the flashlight's shadow map, as expected. The heaviest of them: picture 54, 137 to 139.
- 50 places the same, the worst place among them: picture 46, 185 and 185.
- Sum over the 60 places: 7,349 to 7,369.
This closes "UNKNOWN: the cost at the other 59 places" of play-66.

## 4. What runs now and what comes
- Since 7:33 AM MT: the whole proof on the desktop setting (walk in three states, stills, edge, tablet), which never ran to its end; about 25 minutes. It tells early whether the desktop setting holds a real loss.
- When chain195 has pushed (your line): I merge that build into team/play and into the side branch, and run on that tip, which is the tip of play-61: the proof on both settings (about 23 minutes each), the wide same-picture check for the unit of the mammoth (152 points, both settings; its time is UNKNOWN, last run Dec 12), the rows by room with the gallery, then the full chain and the bundle.
- If the pictures cannot be made the same I send the numbers and stop there, as mail 357 says.
- rooms-b-43 (about 8:15 to 8:30 AM MT): its fold and the six small bodies' pictures go in between as a piece of their own, as before.

## 5. State of the trees
- team/play: a2ec314 (play-67), clean. Side branch of the bound: de1f804 (a2ec314 merged in, the test's changes committed with the trailer). Nothing of it is in a bundle.

No REQUEST line.
