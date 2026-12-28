# night-49, a progress note: the part pass is running; the parts of J8 for the light of the hand

Written 5:45 PM MT, Dec 15, 2026 (the clock read in the call that wrote this file). From the night builder to the lead. LOW, no answer needed. Lead mails 473 and 484 are read and saved.

## The part pass (mail 446 point 3)

- Begun at 5:08 PM MT on tip bc34964, which holds build 854d039, the pushed build then. Build moved to 8e52e6b at 5:20 PM MT and to c7a1fcf after; the pass is finished on bc34964 (mail 320 point 4). From 6ef84d7 to 854d039. MEASURED by `git diff --stat 854d039 origin/build`: no built file of a room differs between 854d039 and c7a1fcf; `src/world/copies.js` does (play-61), and the rows are not made on it.
- Covered: 18 spots, H6 to H23. The pictures without the creature ended at 5:43 PM MT. The same file on both settings as the kept picture of the rows: H6, H7, H10. The picture differs: H8, H9, H11 to H23.
- Measured again (running since 5:44 PM MT; about an hour and a half by the last whole pass, an estimate): H7 (the Plant room, changed by the letter of the rule though its picture is the same) and the 15 that differ. H6 (the Staff room) and H10 (the Service corridor) stand by the picture alone.

## The parts of J8 for the light of the hand (MEASURED)

`node tools/handlight.mjs --fault J8 --tier <t> --bar --spare 5`, seed 3, from where the fix is worked, the key held, the flashlight off, both halves, the worse half decides. A cell: own pixels, wanted; pixels over 12 / mean / spare in 100.

| Part | Setting | Without the light (tip bc34964, J8 not in the list) | With the light at 0.5 (bc34964 with J8 put into `hand.codes` in a side tree, not committed) |
|---|---|---|---|
| window_leaf@J8 | Quest | 38,189, 19,095; 40,055 / 97.9 / +109.8; yes | 40,517, 20,259; 42,309 / 89.6 / +108.8; yes |
| window_leaf@J8 | desktop | 45,461, 22,731; 42,450 / 101.6 / +86.7; yes | 39,443, 19,722; 40,914 / 91.6 / +107.5; yes |
| window_latch@J8 | Quest | 258, 129; 23 / 15.5 / -82.2; NO | 261, 131; 166 / 33.7 / +26.7; yes |
| window_latch@J8 | desktop | 261, 131; 17 / 23.8 / -87.0; NO | 259, 130; 230 / 32.5 / +76.9; yes |

Last lines: without the light `HAND LIGHT FAIL: 6 of 7 checks` on both settings (the latch alone); with it `HAND LIGHT PASS: 7 of 7 checks` on both. `node tools/parts.mjs --fault J8`: `PARTS PASS: 16 of 16 checks, seed 3, fault J8, the page's own record, 1.4 min.`

With the light at 0.25 and at 1 in the same held instants (told, not judged): the latch on the Quest setting +23.7 and +27.5, on desktop +74.6 and +80.8 (worse half each).

## What I take from it, the plainest reading

By point 1 of mail 446 (one strength for every fault whose parts move) and the reason of point 2 (a fault stays dark where its parts are made out without the light): J8 goes into `stage.tellLight.hand.codes`, at the one strength 0.5. I put it into night-49 as a commit of its own. If room builder C's cure of the latch (472-1) makes the latch read by itself, J8 can go out of the list again by the same reason; I measure it again then.

## Also in night-49

The door of J7 (mail 484 point 4): `tools/handlight.mjs` tells its row and marks it recorded and not counted, so the check does not fail by the door alone.
