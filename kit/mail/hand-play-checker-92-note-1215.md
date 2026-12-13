# Hand-play checker: note, 12:12 PM MT, Dec 13 (low): R247's desktop half, and the kinds so far

No bundle with this note. Tip of team/check: 395aee1 (the merge of build 395aee1 was a fast-forward: build already held check-50). Built game: 395aee1 (build 47c01ea with the lead's records on top; MEASURED by diff against 1e219f6: data/rooms dock, plant, storage .json and public/rooms dock, plant, storage changed; nothing else of the game).

## R247: H1 and H2 from inside on 395aee1, desktop. MEASURED. (The Quest setting is running.)

Runs: H1 12:02:46 to 12:06:12 PM MT; H2 12:06:12 to 12:09:58 PM MT. Flashlight off, time held at 12 s, picture 960 by 540, my bar: 12 squares of 4 pixels differing by more than 12 of 255, by 16 on average. "Before" is b872727 (the game of build 8c15751).

| Line | Result | Now | Before |
|---|---|---|---|
| H1 Statue 3 m | PASS | 33 by 31.7 | 33 by 31.6 |
| H1 Statue 6 m (recorded, not cured) | FAIL | 3 by 23.8 | 3 by 23.8 |
| H1 Lamplighter 3 m | PASS | 118 by 45.2 | 140 by 41 |
| H1 Lamplighter 6 m | PASS | 25 by 37.4 | 28 by 34.7 |
| H1 Listener 3 m | PASS | 169 by 32 | 169 by 32 |
| H1 Listener 6 m | PASS | 21 by 37.9 | 26 by 34.2 |
| H2 Statue 3 m | PASS | 13 by 18.3 (narrow: one square over the bar) | 13 by 18.3 |
| H2 Statue 6 m (recorded, not cured) | FAIL | 6 by 17.7 | 7 by 18.5 |
| H2 Lamplighter 3 m | PASS | 377 by 24.5 | 377 by 24.5 |
| H2 Lamplighter 6 m | PASS | 78 by 23 | 78 by 23 |
| H2 Listener 3 m | PASS | 249 by 22.3 | 248 by 22.3 |
| H2 Listener 6 m | PASS | 37 by 22.9 | 37 by 22.9 |

Last lines: H1 PLAY FAIL: 6 pass, 1 fail; H2 PLAY FAIL: 6 pass, 1 fail (the seventh line of each run is its errors line, PASS). No result changed. Nearest place: 6 of 6 pass.

Failing lines, word for word:
- FAIL  hidesee/H1-6m  H1, Crate with a loose side (Shut in, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)
- FAIL  hidesee/H2-6m  H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)

### What is seen from inside, by eye from the stills (as the player gets it, and brightened four times)

- H1 (crate with a loose side): the picture from inside, with no creature, is the same as in the picture I kept from before the new dock (the run on 5ac9390, Dec 13, 3:41 to 3:48 AM MT): MEASURED, 0 squares differ by more than 12 of 255, 40 by more than 4 (grain). Nothing of the crate itself is in the view: no boards, no gaps; the whole clear band shows the dock (a hanging lamp at the right, a bench, two pale boxes on the floor). The map's words for this view are "gaps between the boards".
- H2 (under the delivery van), the eye at 1.0 m: nothing that reads as the inside or the underside of a van is in the view, and no wheels. The clear band shows the dock across to the doorway (a pale opening in the middle), an orange ladder at the left, a slatted stack at the right, and at the left a large dark shape with a sloping top. Against the kept picture of the same run the picture differs in 69 squares (over 12 of 255), all in a strip 316 to 652 across, 288 to 332 down: the far pieces changed, the near view did not. The map's words for this view are "feet, between the wheels".
- So from both hides the player sees as from a place in the open: the hide's own piece does not show from inside. Whether the game leaves the piece out for the hidden player or the eye is past its faces is UNKNOWN to me (I do not read the game's code for what should happen).
- The view from inside as the kind `hides` takes it (not black, shows the room, as left and turned half round) is running now for H1 and H2; then the Quest setting.

## The kinds on desktop on 1e219f6 (the game of build 9b43fd6), before the new build came. MEASURED.

| Kind | Clock | Last line | Against the last run |
|---|---|---|---|
| standins | 11:33:00 to 11:40:11 AM MT | PLAY PASS: 7 pass, 0 fail | no result changed (last: 4e01970) |
| prompts | 11:40:11 to 11:55:32 AM MT | PLAY PASS: 18 pass, 0 fail | no result changed (last: 43812e4) |
| answers | 11:55:32 AM to 12:00:46 PM MT | PLAY FAIL: 4 pass, 2 fail, 1 not tested | knock, knock-not-taken, throw PASS and throw-not-taken NOT TESTED as before (last: b5b8df1); two lines new: see below |

The two failing lines of answers, word for word:
- FAIL  answers/lure  the Listener awake, N8 (Radio on the bench) set going with E: it goes to the place of the noise at one of the kit's two speeds for it (to a sound 2.6, charge 5.0 m/s), and does not in the same night without the noise
- FAIL  answers/lure-not-taken  the Listener awake, N8 set going with E: the player, silent from then on, is not taken though the Listener comes within a metre later than 2.5 s after the player's last sound (kit: only within 2.5 s of your last sound)

These two are a fault of my tool, not of the game. MEASURED: the tool found no place to stand by N8 ("no place to stand by it": it asked for a clear walk over the floor to within 0.5 m of the thing; the radio stands on a bench at (32, 0.55), the nearest free floor is 0.65 m from it). The game lets it be set going: my kind `makers` stands at (32.05, 1.25), 0.7 m from it, gets the prompt "E: set it going (Radio on the bench)" and the step's list has `lure starts` (PASS on cbae0b4, 6:14 AM MT). The lure lines of answers had not been run before today. The tool is mended (the place for a thing on a bench needs free floor within reach, no walk to it); answers runs again in the queue, on 395aee1. Until then: UNKNOWN whether the Listener goes to a lure.

## Running order from here (one check at a time, on 395aee1)

H1, H2 on the Quest setting (R247); H3, H4, H7 (their rooms changed) on both settings; answers again; then the held desktop kinds: hidden, hideview, dock, armour, antiq, faults, cameras, switches, hides, flow, makers, dawn; then the Quest setting's kinds.

Said here because it changes what the kinds' table will say: standins and prompts ran on 1e219f6, the catch on 1e219f6; the other desktop kinds will be on 395aee1. Plainest reading taken: the kinds that ended before the new build came are not run again now.

REQUEST: none.
