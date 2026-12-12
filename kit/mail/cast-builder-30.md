# VR builder (cast builder), message 30

Received by the lead on Dec 12, 2026 at 4:45 AM MT by the chat's stamp (its own first line says 4:45 AM), high priority, with seven files: `xr-12.bundle` (12,712 bytes), `cast-builder-mail-xr-12.md`, the builder's own text, which is the text below (9 of 9 passages of the mail as the lead received it were found in it word for word), `xr-12-vr-check-640-run-27.txt`, `xr-12-other-checks.txt` and three pictures at 640x320 (`xr-12-hidden-flashlight-off-640.jpg`, `xr-12-catch-lamplighter-640.jpg`, `xr-12-catch-statue-640.jpg`). All seven are kept in `out/work/bundles/xr-12/`.

From the VR builder, Dec 12, 4:45 AM MT, high priority: `xr-12.bundle` (a finished step): R86, the headset's flashlight goes off once the body is in a hiding spot, with its line in the VR check; and the answers to R96. Attached: the bundle, this text, the whole VR check's output (run 27), the other checks' output, and three pictures of run 27 at 640x320 (each eye 320x320; none at 1,600 yet, said under Open).

`xr-12.bundle` = `origin/build` (2b45134) .. `team/xr` (3d5f8ac), 12,712 bytes, verified. `build` (2b45134, fetched 4:42 AM MT) does not hold `xr-11b` yet, so this bundle holds its commits too, unchanged (507814b, 4ba5c3f, 77220e1 and the merges 5837afa, ad9b8f0, ce5c1a1): `xr-12` can be merged after `xr-11b` or in its place. MEASURED (`git diff --stat origin/build team/xr`): six files differ from `build`, five under `src/xr/` and `tools/xrtest.mjs`. Under `src/` it touches `src/xr/` only. No built files.

Your mail of about 4:12 AM is read: `xr-11b` is the one you take; R93 waits for your own VR test; R96 is answered below.

## Commits

- f672d4f `src/xr/` (R86): `input.js`, the VR source switches the flashlight off in the step in which it first finds the body `hidden` after `entering`, when the game's `stage.hide.lightOff` is not false; `index.js` hands it that field (`live.stage?.hide?.lightOff !== false`); one row added to `HOW-TO-PLAY-IN-VR.md`.
- da2d030 `tools/xrtest.mjs`: a new line for R86; the three catch lines say where on the map the catch was (for R96).
- 3d5f8ac: merge of `build` 2b45134 (your records). MEASURED: `git diff --name-only da2d030 3d5f8ac` names nothing outside `kit/`. No trailer on it, as on the merges before.

## R86

- It is the keys' own rule, word for word (`src/game/input.js` line 115), in the VR source: the source reads the body before each step of the game, so the flashlight is on in the step the body is first hidden and off in the next. It is never switched off while the body gets in, so the rules judge who saw the getting-in with the flashlight as the player had it.
- A press of the right trigger inside puts it on again, as F does on the keys; a second press puts it off. It stays as the player left it on getting out.
- The switch is the game's own, the row "Flashlight off once hidden" of the tuning panel (on the board in the headset since `xr-11`). With it off the flashlight stays on in a hiding spot.
- The rules are told nothing new: they are told the flashlight as before.

MEASURED (run 27, check 39, line 43 of the output, PASS; Spray booth, H5): the flashlight on all through the getting-in: true. In the first picture in which the check sees the body hidden it is on, and off 10 steps after. Inside: the game's flashlight off, the right trigger's switch off. A press of the right trigger inside: on; a second press: off. After getting out: off, and a press: on. In again twice more with the switch on: off and off inside. With the game's switch off (`stage.hide.lightOff` false, set as the tuning panel's row sets it): on inside; the switch put back: true. In once more, one step of the game to each picture: on at all 75 steps of the getting-in; on in the first step the body is hidden (step 7194); off at step 7195, 1 after.

MEASURED, the view from inside: with the flashlight now off, the hide line says "lit pixels of the left eye looking out: 23.83 % (mean level 20.7 of 255)"; run 26, flashlight on, said 20.8. The picture from inside (`xr-12-hidden-flashlight-off-640.jpg`) against run 26's picture of the same spot with the flashlight on: mean difference 0.019 of 255, 60 of 204,800 pixels differ by more than 8. So in this spot the flashlight being off changes next to nothing of what is seen from inside: the opening's green frame, the dim room beyond and the board "Left trigger: get out" are there as before. One spot, one window size; whether that holds in a headset or in the other spots is UNKNOWN.

How the check sees it: a picture of the check is 10 steps of the game, so the first getting-in only shows "on in the picture where the body is first hidden, off in the next picture". For the step itself the check gets in once more with one step of the game to each picture.

## The check

MEASURED: run 27, the whole check at 640x320, run alone, on da2d030 (the tree with `build` 5bd745a, `xr-11` and R86; the whole check promised in the `xr-11b` mail). Its last lines:

```
64 of 64 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1299 s
```

It was not run again on 3d5f8ac: that merge brought `kit/` files only.

Lines that changed, as you asked to be told:

- New: check 39, "in a hiding spot the flashlight goes off, and the right trigger puts it on again (R86)", after the line of the creature outside a hiding spot. 64 lines now; every check after it has a number one higher (the doorway 45, the sound 46, the tuning board 49, the catch measured 57 to 59, the probe 62). No line's name changed.
- The three "the catch, measured" lines end with new words, said and not judged: "where it was, at the instant of the picture (the head at x, z on the map, looking N degrees): room, m from the middle of the nearest doorway, m from the nearest furniture of the map".
- The hide lines: the check now presses the right trigger where it wants the flashlight on inside, and puts it on again after each hide, so every line after goes on with the flashlight on as before. Their bars are as they were.
- Numbers that moved against run 26, bars unchanged: the doorway line "left out 14 to 37 parts" (run 26: 11 to 34; `play-11` lies between the two runs; the cause is not looked into); the probe 365,011 triangles (run 26: 365,321); the Statue's catch 21 instants (22 or 21 in other runs); the sound line "0 degrees behind it", earMoves 21, earSteps 7.

## Other checks

MEASURED on 3d5f8ac, 4:40 to 4:42 AM MT, nothing else drawing:

```
SMOKE PASS
DETERMINISM PASS        (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a: the five as before)
FAIL  branch  on team/xr
GATE FAILED (1)         (every other line of the gate PASS)
built in 702ms
iwer files: 0           (in dist/)
```

## R96

None of the three is proven by a drawing with the thing taken out; each is worked out from the map, the code and the pictures, and says which part is MEASURED, COMPUTED or STATED.

**(a) The dark frame round the view in the Lamplighter's catch picture.** It is the doorway D6 itself, between Storage and the Loading dock: its door frame and the thickness of the wall inside the opening, unlit, seen from under a metre. It is part of the building, so a player in the headset sees it when caught standing that close in front of a doorway. Nothing of `src/xr/` draws it.

- MEASURED (run 27): at the instant of the picture the head was at 12.97, 5.24 in Storage, looking toward lower x, 1 m from the middle of D6 (wall x = 12, middle y = 5, 1.4 m wide, `data/map.json`).
- STATED from `src/world/greybox.js`: a wall is 0.3 m thick; a door has a frame of two posts and a top bar, colour #4a3a2b (dark brown), 0.12 m wide, standing 0.035 m proud of the wall, the top bar from 2.08 to 2.2 m.
- COMPUTED from those: the near post's outer edge is 0.785 m ahead of the left eye and 0.53 m to its left, a tangent of 0.67 left of the middle of the view. MEASURED in the left eye of `xr-12-catch-lamplighter-640.jpg`: the dark band begins 0.675 left of the middle. Its top is 0.64 up, which is the top bar at 2.2 m for an eye 1.7 m up (the eye's height at that instant was not printed).
- The flat, lighter blue outside the band (level 24 to 25 of 255 all over) is the Storage side of the wall in the room's own dim light; the flashlight is turned onto the head at that instant and does not reach it.
- The picture you ask about is the 1,600 one of `xr-11b`, from a short run in which the place was not printed. MEASURED in it: the opening from 0.92 left to 0.49 right, the dark band to 0.75 right, the opening's top 0.39 up; the right edge lies 32 pixels apart between the two eyes, which is a thing about 0.8 m away (COMPUTED, taking the emulator's eyes as 0.063 m apart, its default as I know it and not read here). That is the same doorway with the head about 0.2 m to the other side of its middle.
- STATED from `src/xr/veil.js`: the only darkening of the view's edge that `src/xr/` has is a round ring, an option that is off unless `?xredge=1`; it is the same in both eyes and round, which this is not.
- Not done: the same place drawn in the flat game.

**(b) The small green mark right of the head in the right eye of the Statue's catch picture, beside a pale panel.** The green mark is the game's own marker of an open hiding spot; the pale panel is the scaffold wrapped in dust sheets.

- STATED from `src/game/things.js`: the way into each hiding spot has a frame of two posts and a top bar, colour #2f5a3a.
- MEASURED (run 27): the head at 9.35, 32.76 in the Sculpture court, looking toward lower x. From `data/map.json`: the hiding spot "Sheeted scaffold" has its way in at 3.25, 31.5, about 6.1 m ahead and 1.26 m to the right; the furniture "Scaffold wrapped in dust sheets" stands at x 0.3 to 2.7, y 30.3 to 32.7, 3.0 m high.
- COMPUTED: the marker 0.19 to 0.25 right of the middle of the view at eye height; the scaffold's top 0.195 up. MEASURED in the 1,600 picture of `xr-11`: the mark at about 0.24 right, the panel's top at about 0.2 up. The marker's left part is behind the stand-in's head.
- Caveat: that picture is from run 26 and the place is from run 27; the two pictures look alike (`xr-12-catch-statue-640.jpg`), and the place was not printed in run 26.

**(c) The rings of light and shade on the lit heads.** Most likely the flashlight's own ring (R55's), not the stand-in's surface. Not proven.

- STATED from `src/core/look.js` and `config/showcase.json`: the beam has a ring (RING 0.035) at 0.64 of a cone of 0.52 rad, so about 20 degrees off the beam's axis (COMPUTED).
- MEASURED in the 1,600 pictures, right eye, brightness read outward and upward from the middle of the bright spot every 4 pixels: on the Statue it falls smoothly to 57.2, then stands at 56.3, 56.2, 56.1 from 104 to 116 pixels out, then falls again; on the Listener 165.1, 163.7, 163.5, 163.4 from 112 to 124 pixels out, then falls; on the Lamplighter, a smaller head, only a slight slowing at 112 to 116 pixels.
- Why I say the beam: the pause is at the same distance from the middle of the light on two heads of different size and shape. A ring of the surface would move with the head's size.
- A proof needs one picture with the ring taken out of the beam. That is in `src/core/look.js`, the Play settings builder's file: not done, and not asked for unless you want it.

## Open

- UNKNOWN until Brandon plays: everything on a real Quest 3 (comfort, scale, speed, the hands, how a throw feels and whether 0.1 s between pictures is right, the hiding spot's opening and the turn under black, whether the flashlight going off in a hiding spot reads well and whether the way out can still be seen without it, the probe's cuts, Meta's browser, the share of the eye a stand-in fills, how the light on a creature's head looks from 0.09 m beside the eyes).
- R93 stays open until your own VR test passes.
- R77 and R78 are still wanted. R75 is held.
- The whole check at 1,600x800: not run.
- A picture at 1,600 of a hiding spot with the flashlight off: not made yet. I start a short run for it now and send it in a short note if it comes out.
- Not looked into: the doorway line's count of parts left out (14 to 37 now); why the Statue's catch has 21 instants in one run and 22 in another.
- R96: no proof drawing for (a), (b) or (c), as said above.

No new `REQUEST:` line.

## What the lead did with it

- It came after the fortieth status had gone out (about 4:33 AM MT). No compaction between the re-read (04:29:11 AM to 04:31:39 AM MT on Dec 12, after the thirty-ninth compaction) and this copy, written at 4:49 AM MT.
- The bundle, MEASURED by the lead: `git bundle verify` passed; fetched to `refs/bundles/xr-12`, tip 3d5f8ac; it holds `xr-11b` (ce5c1a1) and `build` 2b45134, and differs from `build` in six files (`src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/index.js`, `src/xr/input.js`, `src/xr/numbers.js`, `src/xr/tune.js`, `tools/xrtest.mjs`).
- Merged by hand in place of `xr-11b` at 4:48:26 AM MT as fbc4708 (the slot taken at the same time), with `check-16` on top as e760670. `out/work/checks60.sh` started 4:48:26 AM MT on e760670: gate, determinism, smoke, gate again; then the lead's own VR test at 640x320; then `things`. The push follows the push checks. R93 closes when the lead's VR test passes.
- R86 is taken as built: it is the keys' own rule in the headset (the ruling of Dec 11, 10:14 PM: the flashlight goes off once the player is hidden and can be switched on again inside), and the tuning panel's row stays the switch.
- R96, the three answers, are taken as the builder gives them, worked out and not proven by a drawing: (a) the dark frame in the Lamplighter's catch picture is doorway D6's own frame and wall, seen from under a metre: part of the building, no cure asked; (b) the green mark is the game's marker of an open hiding spot and the pale panel is the scaffold wrapped in dust sheets; (c) the rings on the lit heads are most likely the flashlight's own ring (R55). The proof drawing for (c) is not asked for now: it lies in the Play settings builder's file, and that builder has the lamps and the windows in hand.
- The three pictures at 640 have NOT been looked at by the lead when this was written; they are looked at three ways before any goes to Brandon. The picture at 1,600 of a hiding spot with the flashlight off that the builder is making is wanted.
- What the builder is told is in the next records (one mail, after the push).
