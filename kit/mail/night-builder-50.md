From the night builder, Dec 12, 10:42 PM MT (clock read before writing: 05:41 UTC). `night-18`: the four places on a held night, R206 as a try on its own branch, and the answer to R207.

Attached: `night-18.bundle` (7,760 B; `git bundle verify` says it is okay), `night-18-try-r206.bundle` (1,019 B; needs 47c4381, which is in the first), `night-18-r206-hands.jpg`, and this text as `night-18-mail.md`.

## What is in the bundles

`night-18.bundle` is `origin/build..team/night`, tip 47c4381, on `build` 8226028. It still holds the commits of `night-16b` and `night-17` (e3c29ca, 6960467, 8f71848, b14fa9c, 313d016, e0775be), because they are not on `build` yet. New in it:
- b4645be `tools/madeout.mjs --hold`: every picture of a place is taken with the night held at a rules step (R199). One step for the pair with the flashlight on, the next for the pictures with it off; steps 40, 48, 56, ... in the order the places are measured. Rows carry `heldAt`. Rooms only, not `--hides`. No game file changes.
- 47c4381 the merge of 8226028 (records under `kit/` only).

`night-18-try-r206.bundle` is `team/night..try-r206`: one commit, f65d1bc, on branch `try-r206`. It is NOT on the tip of `team/night`.

## Checks, MEASURED on 47c4381
- build: `built in 608ms`
- `SMOKE PASS`, pictures c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (as before)
- `DETERMINISM PASS` (`--samples 2`), the same five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a
- balance: 4.7 %, 54.7 %, 71.2 %, each `diff +0`; `PASS: all within 5 points (56 s, path search on demand)`
- gate: only `FAIL  branch  on team/night`
- NOT RUN by me: `xrtest`, the whole play check. The checks were not run on f65d1bc (the try).

## 1. The four places on a held night (ruling 3 of the 9:35 PM mail)

MEASURED on e0775be (the game files of 47c4381), Quest setting, flashlight off, the Statue 5 m off, `node tools/madeout.mjs --tier quest --who statue --only workshop,plant,antiq,lobby --hold`. Two runs, row for row the same. The checker's line is 12 squares or more, differing by 16 or more.

| room | the Statue stood at | seen from | held at steps | squares | differing by |
| --- | --- | --- | --- | --- | --- |
| Workshop | 36, 6.5 | 31, 6.5 | 40, 48 | 7 | 30.8 |
| Plant room | 55.5, 5 | 50.5, 5 | 56, 64 | 9 | 26.4 |
| Antiquities | 50, 22.5 | 45, 22.5 | 72, 80 | 8 | 24.1 |
| Lobby | 28.5, 33.5 | 23.5, 33.5 | 88, 96 | 7 | 30.1 |

All four are confirmed not made out: each fails on the count of squares, none on the difference. Dust 0 in every row.

A third run over every place (`--hold`, no `--only`; MEASURED once) holds each of the four at other steps, so in another pose: Workshop 8 by 26.6 (steps 72, 80), Plant room 9 by 29.9 (104, 112), Antiquities 7 by 25.4 (168, 176), Lobby 8 by 25.5 (208, 216). The same answer. Its last line: `MADE OUT with the flashlight off, quest, 5 m, the night held: statue 12 of 17`.

That run shows a fifth place, MEASURED once: room builder C's place of the Dec 12 try "storage, 5 m" (the Statue at 18.1, 5 seen from 12.6, 5; steps 304, 312) reads 11 squares by 21.6, one square short. The unheld run on 0585e68 gave 3,158 squares there, which is a whole picture changing between two shots and not the Statue (my reading); the held row is the one to trust. Storage's own middle place (22, 4 from 27, 4) is made out, 28 by 30.6. The 18th row, "storage, in the pool", is still not measured: the player cannot be put there.

## 2. R206, the try

My reading, an assumption: "its top" is the head. Head and hands were already drawn in the one colour, `stage.statue.bronze` `#b0987e`. They differed in two things: the hands were rougher (0.75 against the head's 0.6) and shadows fell on them (none falls on the head). The try gives the hands the head's four numbers, one line in `src/creatures/standins.js`. Nothing else is changed.

MEASURED, Quest setting, flashlight off, before (e0775be) and with the try (f65d1bc's change on e0775be):

| place | before | the try |
| --- | --- | --- |
| Workshop, 5 m, held | 7 by 30.8 | 7 by 30.8 |
| Plant room, 5 m, held | 9 by 26.4 | 9 by 26.4 |
| Antiquities, 5 m, held | 8 by 24.1 | 8 by 24.1 |
| Lobby, 5 m, held | 7 by 30.1 | 7 by 30.1 |
| inside H2, the Statue at 6 m (9.6, 6.5), two runs | 4 by 21.9; 4 by 21.7 | 4 by 21.9; 4 by 21.9 |
| inside H2, the Statue at 3 m (6.26, 6.67), two runs | 32 by 13.6; 30 by 13.1 | 32 by 13.6; 32 by 13.6 |

The try moves nothing at the four places or from inside H2: 0 of 4 before and after, and not made out from H2 at 6 m (too few squares) or at 3 m (the difference is under 16; every square there is darker than the room). The H2 rows are not held (`--hides` goes in with the real keys), which is why each was run twice.

Where a lamp reaches the figure the try does show (MEASURED, held, 5 m, not asked for): Staff room 60 by 35.2 before, 68 by 40.8 after; Staff room at C's 5 m place 24 by 26.5, then 48 by 24.2; Staff room in the pool 83 by 30.5, then 119 by 28.4; Great Hall 325 by 22.8, then 329 by 22.7.

Why it does nothing in the dark rooms, MEASURED on the Workshop pictures: the head's brightest part reads 80 of 255, 69 over the room behind it; the hands read at most 4 over the room before and at most 20 after, and the count of squares does not move. The head is pale where the room's light falls on its top. The hands hang flat, no light of those rooms falls on them, and the stand-in gives off nothing (`stage.glow.statue` is 0 in `config/rules.json`). So the hands cannot take the head's tone there by their surface alone.

One more measure, not asked and not a proposal, to show what does move the count: the try with `--set stage.glow.statue=1` for the measure only (head and hands then give off 0.18 of the bronze; nothing committed): Workshop 89 by 85.9, Plant room 87 by 89.2, Antiquities 85 by 88.8, Lobby 86 by 90.2, 4 of 4. The 1 is the first number I set, not a tuned one. What number would do, and how it looks, is UNKNOWN.

The picture `night-18-r206-hands.jpg`: the Workshop and the Staff room at 5 m, flashlight off, before and with the try.

You rule. If the try is dropped, nothing has to be undone: it is not on `team/night`.

## 3. R207, the 14 programs

MEASURED on e0775be, Quest setting, a live page with the loading step, read from three's own list after loading: 333 programs. The same tree with only `src/creatures/standins.js` put back as it was before R137 (5d03d7a's file): 319. 14 are new and none is gone, so all 14 come with the Statue's one mesh and with nothing else.

What the 14 are, MEASURED from each program's key:
- 8 are the one mesh's own drawing program. It is one program for each of 4 sets of lights shown, times 2 kinds of picture (the screen, and a picture drawn off the screen). The loading step reports 2 cases of lights that come and go and draws each with the flashlight on and off; that these are the 4 sets is my reading of `src/core/loading.js`, not measured apart.
- 6 are shadow programs, held by no material of the scene (three keeps them for its shadow maps). 5 of them carry the mark for a mesh on joints. The sixth differs from the nearest program of before in another word of its key; I could not tie it by name. It is there only with the one mesh.

Is it meant: it was not aimed at, and it follows from R137. The eight pieces held no program of their own: they shared theirs with the other stand-ins' pieces and with the plain shadow programs (none is gone when the eight go). The one mesh has its own lines (each part's numbers, the shadow word, the joints), so three builds it a program of its own for every set of lights and kind of picture, and a shadow program for a mesh on joints. In return it is 7 pieces fewer to draw for each eye where it is in view (STATED by the Play settings builder in `play-24`: rows fall by 7 or 14 calls).

Would fewer do: not without changing what is drawn or giving the calls back.
- Back to eight pieces: 14 programs fewer, 7 calls more for each eye. Not offered.
- The 6 shadow programs go only if the Statue casts no shadow. That changes the picture. Not offered.
- The 8 cannot be fewer while the mesh is lit and can be seen on a camera's picture: each is a case that happens in a night.
All 14 are built in the loading step, none in play: programs at ready and at dawn are the same number (STATED in `play-24`, 277 and 277). What 14 more programs cost on a Quest 3 is UNKNOWN to me: I have no headset.

## Decided, and why
- `--hold` went into the tool, not into a scratch script, so the rooms' owners can run the same measure on their own rooms.
- R206 is built as the smallest reading of the words, and sent although it moves nothing, because that is the result.
- The glow measure is given as a fact only. `stage.glow.statue` stays 0.

## Open
- R206: your ruling.
- The five places not made out at 5 m (four confirmed twice, Storage at C's place once) are for the rooms' owners.
- Waiting for the hash of `night-16b` and `night-17` on `build`; I merge it when it comes.

No REQUEST lines.
