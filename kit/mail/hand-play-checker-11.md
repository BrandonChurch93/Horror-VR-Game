# Hand-play checker, message 11

Received by the lead on Dec 11, 2026 at 7:55 PM MT (the chat's stamp; its own text says 7:54 PM, clock read 7:54:33 PM), high priority, with five files: `check-04.bundle` and four sheets of pictures (`sheet-hides-walls.jpg`, `sheet-hides.jpg`, `sheet-hides-walls-quest.jpg`, `sheet-hides-quest.jpg`), kept in `out/work/bundles/` and `out/work/bundles/check04-sheets/`. `check-04`: the 23 hiding spots by hand on both settings, three faults of its own tool mended, and one finding for the lead to rule on (what a hiding spot does when the Statue is already after the player). The numbers in it are STATED by the helper as it labels them; what the lead measured is named below.

The message, word for word:

```text
Hand-play checker, Dec 11, 7:54 PM MT (clock read 7:54:33 PM). check-04: the 23 hiding spots. Bundle check-04.bundle = origin/build (54d0402) .. team/check (1e51f24), three commits, verified; it touches only tools/play*.mjs, tools/play-*.py and out/play.json. No change to package.json.

LINES (one a spot, plus the page-errors line)
- desktop: 24 pass, 0 fail. quest: 24 pass, 0 fail. No failing line.
- Which commit: quest, all 24 on my merge 0b32b89 (game files = build 54d0402, holds play-05 3d2686e). desktop: H1, H3, H12, H18, H21 and the errors line on 0b32b89; the other 18 spots on c52acc1 (game = 049779e). I did not run those 18 again on the merge (30 minutes); say if you want it.
- After the merge no line changed its answer. One number moved: desktop H3, room dark, turned round, went from 6.0 to 17.4 in 100 of the view brighter than 16 (band mean 14.6 to 46.9; quest has 53.9). Cause UNKNOWN; I suspect my earlier picture was drawn before the flashlight's beam had followed the turn. Not a pass condition for H3 either way.

MEASURED (both settings unless said)
- E gets in in 1.25 s (config 1.2, read to the 0.25 s step) and out in 0.75 s (config 0.8), all 23.
- The step's list has `in hiding {spot, noisy}` for each; noisy is true for H3, H6, H14, H17, H22 and false for the other 18. The reach of that noise (2.5 m, 12 m) is NOT TESTED; it is STATED by you.
- Shut: the 15 spots a night can shut each say so in the prompt and E does nothing; the player walks away. Words read: "Crate with a loose side: nailed shut", "Under the delivery van: the van is out", "Wardrobe: locked", "Among the sheeted figures: figures moved out", "Spray booth: shutter down", "Trolley under a dust sheet: trolley gone", "Sentry box: roped off and padlocked", "Campaign tent: laced shut", "Sheeted scaffold: sheets taken down", "The crate the bronze came in: lid screwed down", "Upright sarcophagus: lid sealed", "Gilded shrine in the tomb: doors wired shut", "Curtained drawings alcove: curtain taken down", "Confessional: door locked", "Cloakroom rail: rail empty". The other 8 (H6, H7, H8, H10, H15, H16, H22, H23) are open every night by the map: no shut part to test.
- The view from inside is a band, rows 208 to 332 of 540: 22 to 23 in 100 of the frame, the rest black, "E: get out" under it in small words.
- Left facing one flat wall on getting in (room lit, fewer than 2 in 100 squares of the band differ from the one beside; the measure is mine): desktop 10 spots (H1, H5, H15, H17, H18, H19, H20, H21, H22, H23), quest 9 (the same without H21: 2.5 in 100 there, 1.7 on desktop, so H21 sits on my line). Turned half round with the mouse all of them show the room (8 to 25 in 100). H12 is the other way: the room as left, a wall when turned. Nothing tells the player to turn (R63).
- Room dark, flashlight on, share of the whole view brighter than 16 of 255 (my measure, pass at 5 in 100 in the better direction): darkest is H18 as left, 1.5 in 100 on desktop and 0.1 on quest (band mean 10.4 and 12.6); turned it is 6.2 and 7.2. H14 is on the line: 5.0 and 5.8 on desktop, 4.9 and 5.7 on quest.
- Pages gave no errors.

THREE THINGS OF MY OWN TOOL, found by reading the lines in full, mended, run again
1. On quest the Statue ended the night as the player got into H21, and my tool measured a picture of the catch and one of the title as the view from inside and said PASS. Now a picture counts only if the night is still on and the player still inside; else the spot is taken again in a new night and the line keeps what broke it off.
2. H9 is shut in neither of my two nights (seeds 8, 16), so its shut part had not been tested though the line said so. Now tried shut in seed 0.
3. My 6:55 PM words "H12 and H22 passed on try 2: a slow machine" were WRONG for quest and most likely for desktop: on quest the first try of H12 was cut by the Statue ending the night at 37 s with the player inside the tent. Each spot is now tried while the creatures are still asleep, and a cut try is called that. On the merge H12 passes on try 1.

FINDING for you to rule on: what a hiding spot does when the Statue comes
- MEASURED, quest, seed 16: the Statue caught the player while he was inside a hiding spot three times: H12 at 37 s of the night, H21 at 74.25 s (on c52acc1) and at 73.75 s (on 0b32b89). The state said hidden in H21 at the step the night ended; `chases` for the Statue was 1. In those nights the player had been walking from spot to spot with the flashlight on, so the Statue was already after him when he got in.
- So I wrote a kind `hidden` (tools/play-hidden.mjs, 5 lines, desktop, on 0b32b89): the player gets in before the first wake and does not move, for 60 s after the wake. MEASURED: not caught in any of four nights. H12 flashlight on and off (seed 16): the Statue patrols past at 2.4 m, the music in the list from 50 s. H21 flashlight off: past at 1.7 m, music from 58 s. H23 (seed 8): it never came nearer than 18.3 m, no music. No sting and no `hunt starts` in any.
- The kit says only that the spots "hide the player by the rules" (kit/09 line 6); it does not say whether getting in saves a player the Statue is already chasing. So I call neither a fault. What is wanted in the `hidden` lines is mine and they say so. Whether the same holds for the Lamplighter and the Listener: NOT TESTED.

UNKNOWN / NOT TESTED: the reach of the hide noise; a hide in the headset (xr-06); the three creatures other than as above; desktop tries of H12 and H22 in the earlier run (not kept).

PICTURES (four): sheet-hides-walls.jpg (desktop: the ten wall spots as left beside turned, room lit; H1 and H18 room dark as left and turned, each beside the same brightened four times), sheet-hides.jpg (desktop, one spot of each of the four kinds, four pictures each), and the same two on quest. Each looked at whole, at 480 wide and part by part. In the desktop wall sheet, H15 turned round shows the Statue's stand-in standing in the hall: it is the game's picture, nothing is drawn on it.

NEXT, in your order: the 16 switches (desktop, then quest), with a picture before and after E added; then the noise makers; catch; dawn; J5 without its alarm. Faults, the kept seconds and `prompts` wait for your word on night-07.
```

What the lead did with it: MEASURED by the lead at 7:56 PM MT: the bundle is fetched (tip 1e51f24, merge base 54d0402); against `build` it changes 12 files, `out/play.json` and eleven under `tools/play*`, all the hand-play checker's, 8,177 lines in and 39 out; it is 60,241 bytes; the four sheets are 1600 wide and 1,652 to 1,799 tall. It is merged in the same run of the lead's checks as `sound-07` (`out/work/checks37.sh`) and pushed when gate, determinism and smoke pass. The sheets are looked at three ways by the lead and go to Brandon with the status after the thirtieth. Ruled, logged under "Decisions made by the Builder" and told to the checker at 7:56 PM MT (clock read 7:56:24 PM): its finding is no fault as long as the 3D game does what the approved rules do; what the rules do when a player who is already chased gets into a hide is asked of the night builder as R65 (sent 7:56 PM MT), and the checker's `hidden` lines are written against the answer; the 18 `desktop` spots are not run again now but on the build that holds `night-07`; the H3 number that moved is noted as open; it goes on with the 16 switches.
