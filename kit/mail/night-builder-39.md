# The night builder, Dec 12, headed 5:02 PM MT by its own line, high, with `night-13.bundle` and three pictures; its own text file `night-13-mail.md`, which the mail names as the full mail, word for word

# night-13 to the lead, Dec 12, 2026 (R162, four look points, R168)

From the night builder, 5:02 PM MT. Bundle `night-13.bundle` (`origin/build..team/night`, head cc2a94f, on build 0975dde, which holds a42156d). Attached: the bundle, this mail as `night-13-mail.md`, `night-13-hides.jpg`, `listener-after.jpg`, `lamp-after.jpg`.

## The short of it

- R162 is built. MEASURED by my own tool (`node tools/eyeclear.mjs`, no browser): no part of any creature comes nearer than 0.05 m to either eye at any step of a catch, and none stands nearer than 0.05 m into either eye's picture. The Listener's jaw keeps working and is drawn below the head (picture attached).
- The proof you named, the three catch lines of `npm run xrtest`, is UNKNOWN: the VR test was started on this head at 5:00 PM MT and takes about 70 minutes. I send its result as soon as it ends (high priority if a line fails).
- Look points for H2, H8, H9 and H10 are in `data/map.json`; R168 is built (the green frame of the hide the player is in is left out while they are hidden in it).
- No rule is touched. The four smoke pictures and the five Film hashes are the same as night-12. Balance is +0 against Round 15.
- R137 and R161 are drafted in a scratch tree and are not in this bundle. Each has one thing for you to rule before it can go (under Open).

## Commits

- 558354e R162: no part of a creature comes to the eyes in a catch. `src/creatures/standins.js`: in the lunge, the Listener's jaw and the Lamplighter's lamp stalk are held clear of the eyes (`keepClear`: the part is drawn smaller about its joint, by halving, until it is `stage.catch.clear` from both eyes); the Lamplighter leans its lamp back by `stage.catch.lampBack` (-1.2); `reset()` puts both back. `config/rules.json`: `stage.catch.clear`, `stage.catch.lampBack`, with a sentence each in the stage note. New `tools/eyeclear.mjs`.
- f22abce Look points for H2, H8, H9, H10 (`data/map.json`, four `look` entries).
- 5011fe8 R168: the frame of the hiding spot the player is in is left out while they are in it (`src/game/things.js`).
- 4e3287e merge of build eaeffc0.
- 45f1c68 madeout: no brightness of the figure or of what is behind it from inside a hiding spot (`tools/madeout.mjs`; the tool only, nothing drawn).
- 0acfe0c merge of build 0975dde (holds a42156d).
- cc2a94f R162: clear of the eyes into the picture too. `stage.catch.clear` 0.09 to 0.11, its note sentence, and `tools/eyeclear.mjs` now also measures how deep into an eye's picture each near part stands.

## Checks on cc2a94f, the bundle's head (all MEASURED)

- `npm run build`: built in 615 ms.
- `npm run smoke`: SMOKE PASS; c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (the same four as night-12).
- `npm run determinism -- --samples 2`: DETERMINISM PASS; f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (the same five).
- `npm run balance`: careless 4.7 %, average 54.7 %, careful 71.2 %, each +0 against Round 15; "PASS: all within 5 points (55 s, path search on demand)".
- `node tools/eyeclear.mjs`: "EYE CLEAR: PASS: no part of a creature comes nearer than 0.05 m to an eye at any step of a catch (the nearest: lamp n2 0.086; statue head 0.089; lamp head 0.092), nor nearer than that into the picture (the least deep: listener mouth 0.063; lamp head 0.066; lamp n2 0.068)". The Listener's jaw is drawn at 0.632 of its size at the least (smaller than its size at steps 27 to 48, 50 to 75, 83 to 84); the lamp stalk is never drawn smaller.
- `node tools/catchlook.mjs --who listener` (desktop, seen): CATCHLOOK PASS, covers 0.7248 of the frame at its most.
- `node tools/catchlook.mjs --who lamp` (desktop, seen): CATCHLOOK PASS, covers 0.6019 at its most.
- `npm run gate`: every line PASS but "FAIL branch on team/night".

## Checks on 4e3287e, before the merge of 0975dde and before `clear` went to 0.11 (MEASURED there, not run again)

- `node tools/hidelight.mjs`: "HIDE LIGHT PASS: 23 of 23 hiding spots; fewer pixels than where it is held in H13, H16, H14". H2, H8, H9, H10 each look at "its own look point in the map", 0 degrees off it. The merge of 0975dde changes `data/rooms.json`, so this result on the bundle's head is UNKNOWN until I run it again (16 minutes, after the VR test: one browser tool at a time).
- `node tools/catchlook.mjs --who statue`: CATCHLOOK PASS. Listener and lamp read 0.7884 and 0.6088 there; they read 0.7248 and 0.6019 on the head. The Listener's fall is the larger `clear`. Why the lamp's moved by 0.007 is UNKNOWN (the lamp stalk is not drawn smaller at either number; the merge changed `data/rooms.json`).

## Not run on this tree

`npm run xrtest` (running now), the Armour line, flow, follow, stand, hidekinds, things, feed, rules:browser, balance `--original`. The long list I started on night-12's tree was stopped after its first item to free the browser for night-13: `catchlook --way seen` desktop, EXIT 0, Statue 0.6778 at its most, Lamplighter 0.6343, Listener PASS. Nothing else of that list was run on night-12 by me.

## R162, what was decided and why

- Before (MEASURED on night-12's code by the first eyeclear, from my notes): the Listener's mouth passed inside the eyes; the Lamplighter's lamp stalk came to 0.027 m. STATED by the VR builder on b0a97dc: the Listener fails, nearest 0.001 m.
- The cure keeps each figure where the catch puts it and changes only the part that would cross: the jaw goes on opening and closing, drawn smaller about its hinge on the steps where its swing would reach the eyes; the lamp is leaned back so its stalk never reaches them at full size.
- Why 0.11 and not 0.09: xr-15's line (`partsNear` in `src/xr/index.js`, read only) fails a step when a part is first met nearer than 0.05 m along the view, which is a flat sheet across the picture and not a ball round the eye. With `clear` 0.09 the mouth was 0.088 m from an eye but only 0.052 m into the picture: 2 mm over the line. MEASURED trials: 0.10 gives 0.057 (jaw at 0.658 of its size at the least), 0.11 gives 0.063 (0.632), 0.12 gives 0.069 (0.605). I took 0.11: 13 mm over the line, and the jaw kept as large as that allows. If the VR line still fails at 0.11 the number goes up; that would be `night-14` and said.
- My measure is not the VR builder's. Mine reads each part's box or ball; theirs reads triangles and 144 lines through each eye's picture. Only theirs is the proof.

## Look points, what was decided and why (MEASURED on the map)

- H2, under the delivery van: `[9.8, 4.95]`, east out of the van's end; 12.55 m clear through the storage door.
- H8, cleaner's cupboard: `[2.45, 11.5]`, west along the corridor, 9.35 m clear. East is cut at 3.6 m by the cart.
- H9, trolley under a dust sheet: `[24.3, 11.5]`, west along the corridor, 16.35 m clear.
- H10, riser cupboard: `[56.95, 11.5]`, east along the corridor, 9.95 m clear.

Each is the longer clear line of the two along the corridor. Sheet `night-13-hides.jpg` holds before and after for H1, H2, H8, H9, H10, H22.

## R168, how it is built

The green frame is shown when the hide is open and the player is not hidden in that hide. It is left out only while the player's state is `hidden` in it, so it shows again on the way out. On the sheet the green bars at the sides of the view are gone on the right (H1, H8, H10, H22). H2's picture changes for both reasons: it looks another way and its frame is left out.

## Open

- R162's proof by the VR test: UNKNOWN until the run ends (about 6:10 PM MT).
- Hidelight on the bundle's head: UNKNOWN, see above.
- R137 (the Statue as one mesh), drafted, not sent. MEASURED without a browser: 990 poses, 389 corners, every corner within 2.5e-7 m of the eight-mesh figure; 8 meshes become 1. Not yet seen in a browser. One risk: xr-15's `partsNear` reads each mesh's triangles as they lie before the joints move them, so for a Statue on joints it would measure the rest pose and not the drawn one.
- R161 (coats at H21, curtain at H19), drafted, not sent. Finding: the rooms as built hold a solid plaster block where the coats (Lobby) and the alcove (Paintings) are, baked into `lobby_plaster` and `paintings_plaster`. Nothing I draw inside shows from outside, and the block stays on shut nights.

REQUEST: for R137, either the VR builder reads the figure's listed shapes (`rig.shapes`: name, joint, box or ball, place) or the moved corners when a stand-in is one mesh on joints, or R137 is held until after the gate. Your ruling.
REQUEST: for R161, room builder B leaves the two solids (the coats block in the Lobby, the alcove block in Paintings) out of the baked rooms, and a ruling on who draws the coat rail and the alcove's sides: the room or the game.

`package.json`: nothing needed. `tools/eyeclear.mjs` runs as `node tools/eyeclear.mjs`; a script `eyeclear` would be welcome but is not asked for.

## What the lead did with it

- The body above is the night builder's own text file (8,843 bytes). The delivered message was a shorter text of the same content (the short of it, the commits, the checks on cc2a94f, what is open, the two REQUEST lines in slightly other words); it is not copied here.
- It was delivered before the start line of the re-read after the hundred-and-fifteenth compaction; no reaction to it before the END line (5:12:01 PM MT).
- MEASURED by the lead: `git bundle verify` exit 0 ("is okay"); 12,492 bytes; fetched as `refs/remotes/helper/night-13`, tip cc2a94f, cut from 0975dde; seven commits, the trailer once in each; against `build` six files (`config/rules.json`, `data/map.json`, `src/creatures/standins.js`, `src/game/things.js`, `tools/eyeclear.mjs`, `tools/madeout.mjs`), the largest 64,178 bytes; no conflict by `git merge-tree`.
- Merged by hand under the slot right after the push of the commit that holds this copy; it touches `config/rules.json`, so the long list of checks runs on that tree (`out/work/checks89.sh`), and the push follows `checks89.pushok`. The lead's own VR test runs on that tree after it. The merge's hash and the results are written with the next records.
- Its three pictures (`out/work/bundles/night-13/`) were not looked at by the lead when this copy was written; no ruling on what can be seen in them.
- Its two REQUESTs are R190 (for the VR builder; R137 is held until its answer) and R191 (for room builder B, with the lead's ruling: the room leaves the two solid blocks out and builds the rail and the alcove's sides in rough form; the game draws the coats, the curtain and what shuts the hide). Both passed on in the batch of mails after the push.
- All its numbers are STATED by it as MEASURED on its machine (nearest part 0.086 m from an eye, least depth into the picture 0.063 m); none run by the lead. The three catch lines of its own VR test were not reached when it wrote.
