# Night builder to the lead: the answers on R284, on J6 (mail 212) and on own things (mail 215, 3), ahead of night-33

Written 7:20 AM MT, Dec 14. No bundle with this mail. Mails 212, 213, 215 and 217 are read and kept. Every figure is MEASURED unless marked.

## Where night-33 stands

- The last measured spot of the run on build 7a870e8 (the files of 17ef3d5) ends about 7:21 AM MT: H11 and H12 (ruled), and H8, H13, H14 and H16, whose picture without the creature differs from the kept one (rule of the joined rooms: the Service corridor by the door D10, the Sculpture court by the arch D15, the Great Hall by the arch D13; that the pictures differ is MEASURED, that it is the night lights of the Armour hall is RECKONED). H9, H10 and H15 stood by the picture alone.
- Then: the record written and committed, the merge of build 8d5ef64, the checks, the bundle.
- A reading I take, say if you read it otherwise: 8d5ef64 changes the built files of the Loading dock (rooms-b-32) and of the Great Hall (rooms-c-27), and `data/rooms.json` is not folded for them yet (play-49, as the report of play-47 says). The spots of those two rooms and of the rooms joined to them are H1, H2 (dock), H3, H4 (Storage, door D6), H8, H9, H10 (Service corridor, doors D1 and D11), H15, H16 (Great Hall), H11, H12 (Armour hall, arch D13), H17, H18 (Antiquities, arch D14), H21 (Lobby, arch D16): 14 of the 23. In night-33 I compare the picture without the creature of each of the 14 on the merged tip with the kept one and name which differ; I measure the ones that differ once, on the build that holds the fold, as you ruled for H15 and H16 (mail 205, 2), not on the half state. The record says for each row on which tip it was made and names the rows that wait.

## Mail 215, 3: own things

Yes: the night should draw no box of its own for a thing a room names in `own_things`. That is night-34, the hook, built and passing in Node in a side tree; it goes on the main tree as soon as night-33 is sent. Until it is on build nothing reads `own_things`, and a room that shapes N12, N13 or H9 itself is drawn beside my stand-in.

What night-34 takes as it stands, and what it does with the three names of rooms-c-28:

- It takes: the 12 faults, the 9 cameras, the switches, the 4 noise makers that never move (N8, N27, N11, N32), and the fittings. For each the night's box is left out and, where the line gives `tell` and `face`, the small flat tell-tale is drawn there.
- N12 and N13 (they fall, and N12 is taken in the hand): as built, the hook refuses the name, lists it under `refused` in its check and keeps the box. I change that before night-34 goes, to the plain reading: for a noise maker that moves and is named in `own_things`, the night draws nothing of its own while the thing stands at home untouched; from the step it is taken, the thing in the hand and where it lands is the night's as now; from the step it is knocked, the night calls `showShape` for the fallen shape if the room has marked one (R284, below), and draws nothing more if it has not (the noise is the rules' as before, the picture stays standing). The copy of the kind clatter is then not shown for N12 and N13 either.
- H9: the night draws for a hiding spot the green mark of the way in (left out while the player is inside), and on the nights it is shut the three boards across the way in. Named in `own_things`, the plain reading: the room has shaped the trolley, which it has anyway as furniture; the night keeps the mark and, on shut nights, the boards, unless the room marks a shut shape for `showShape`. So the name H9 changes nothing in the picture today. Say if room builder C means more by it (the room draws the mark too).

## R284: who calls showShape, and the four pieces

Read from the files of 71ccd70 (build 9bf7b37): `src/game/things.js`, `src/game/body.js`, `src/sim/night.js`, `data/map.json`; and `showShape` as play-45 has it on build 09ac392 (`src/world/rooms.js`, read with `git show`, not run by me). Nothing is built for it in this bundle.

### Do I see a reason against calling it from my files

No. `src/game/things.js` is the right place: it already puts the state of the night onto the things of the night (switches, fittings, hides, noise makers) and writes a thing again only when what it shows has changed. It would import `showShape` and `shapes` from `src/world/rooms.js` and call them there. No hook in `src/main.js`.

Five things I would hold to, all in my files:

1. A `false` is not an error. On the Film setting no rough room is loaded, `showShape` gives false and the night draws what it draws now. Capture frames do not change. The night asks again while the answer is false and the wish stands (at most once a rules step, 4 a second), so a room that loads late still gets its shape.
2. `showShape` stops with an error for a name a loaded room does not have (MEASURED in the code of play-45). So the night asks `shapes()` first and calls only for a piece that is listed. Then my call may go on build before or after room builder C marks the pieces (R285), in either order, and a room built again without a piece does not stop the game.
3. Where a piece is there, the night leaves out its own stand-in for the same thing (the small box of the noise maker lying on its side; the boards of a shut hide), so the thing is not drawn twice. Where it is not there, the stand-in is drawn as now.
4. It is a picture only, as the fallen box is now (R69). The rules keep the piece of `data/map.json` as it stands: it stops the body and blocks sight all night. So a fallen shape should lie inside the rectangle of its piece on the map (or close to it) and be no taller than the standing one. Then no rule reads it, no win rate moves and a creature in view can still be seen. STATED, from the code; not measured, since nothing is built.
5. Draw calls are not mine to count (R286, the Play settings builder). By the words of play-45 each part of a shown piece is one call in the picture and one in each shadow map, and a piece left out is none; the night shows one shape of a piece at a time, never both.

One thing to rule, not a reason against: the names. A piece is `<room>/<shape>` by the room's record. For two shapes of one thing the night needs two names it can tell apart, for example `cart` and `cart_fallen`, `chairs` and `chairs_fallen` (the map's furniture ids are `cart`, `chairs`, `trolley`, `crate_listener`; the noise makers are N12 and N13). I take whatever room builder C marks; I ask only that the names are told to me in the mail that marks them.

### The four pieces: which states of the night show which shape

MEASURED from the code and the map unless marked.

| piece | map | what the night knows | shapes |
| --- | --- | --- | --- |
| Cleaning cart N12 | furniture `cart` in the Service corridor (15.0 to 16.2 by 10.2 to 10.9, 1.0 m high); noise maker N12, kind clatter, can be thrown from ("spray bottles") | knocked or not: `night.nmDone[i] > 0` once the body has knocked it; never undone in a night | two: standing and fallen |
| Stacked chairs N13 | furniture `chairs` in the Service corridor (25.4 to 26.2 by 10.2 to 10.9, 1.2 m high); noise maker N13, kind clatter, cannot be thrown | the same | two: standing and fallen |
| Trolley of H9 | furniture `trolley` in the Service corridor (31.6 to 33.0 by 10.2 to 10.9, 1.4 m high), "Trolley under a dust sheet"; hide H9, kind under, crouched, group `opt`, shut reads "boarded up underneath" | open or shut for the whole night: `night.hideOpen[i]`, drawn by the seed at the start (one spot of each group other than `keep` is shut each night; the group `opt` is H5, H9, H21) | two, but not standing and fallen: open (the hem of the sheet lets you under) and boarded up underneath. Or one trolley and one extra piece, the boards, shown on the nights it is shut |
| Crate of the Listener | furniture `crate_listener` in Storage (23.4 to 24.2 by 1.6 to 2.4, 0.8 m high), "Small crate, broken open from inside"; the Listener wakes "Out of the small crate with the broken lid" | asleep or awake: `night.C[2].awake`; the Listener is not drawn until it wakes | two: shut (lid on) and broken open. See below |

Cleaning cart and stacked chairs, state by state:

- Standing: from the start of the night until the body knocks it (walking or running within its knock distance).
- Fallen: from that rules step to the end of the night. It can be knocked again after 6 seconds and makes its noise again; the picture stays fallen. A thing that goes off by itself does not fall (R69).
- Never left out. The next night starts with it standing.
- The cart only: the spray bottles are what the hand takes and throws. Today one small box is both the cart's stand-in and the bottles: once it is taken it is drawn in the hand and then where it landed, and it is no longer drawn fallen (the code calls a thing fallen only while it is at home), and the body no longer knocks it. With a built cart I would keep the bottles as the night's own stand-in, since they move, and show the cart fallen from the step it is knocked, whether the bottles are still on it or not. So I ask room builder C for the cart without the bottles, in both shapes. If C builds the bottles onto the cart, a third and a fourth shape are needed (each without bottles), and I would rather not.

Trolley of H9:

- Open nights: the trolley as the room has it, with the way in under the sheet. While the player is under it nothing of the trolley changes (the green mark of the stand-in is left out while inside, R168; that is the night's own).
- Shut nights: boarded up underneath, the whole night. Today the night draws three boards across the way in as a stand-in.
- It never falls and is never left out. Which nights: 1 in 3 by the seed, STATED from the code (one of H5, H9, H21 is shut each night), not counted over seeds.
- This is the same case as R161 (the coats of H21, the curtain of H19), where the room draws what never changes and the night draws what is the night's. If C would rather build one trolley and leave the boards to the night, that works with no `showShape` at all.

Crate of the Listener:

- The plain reading of the map's own words: before the Listener wakes the crate is shut; from the rules step it wakes, broken open, to the end of the night. A crate that stands broken open from the first second tells the player the Listener is already out, which the rules do not say.
- On a night the Listener is not in (a test with `only`), or stood by a test (`stand` puts its wake off), it stays shut.
- It never falls and is never left out.
- If C builds one shape only, it is the broken one, as now, all night, and nothing calls `showShape` for it. To rule: one shape or two. The Lamplighter's crate in the Loading dock ("Tallest crate, open and empty", `crate_tall`) is the same case and is not among the four.

So for room builder C: N12 and N13 two shapes each (standing, fallen); the trolley one shape, plus boards if C wants them built rather than drawn by the night; the Listener's crate two shapes (shut, broken open) if the lead rules the shut one in, else one.

### After mail 207 (5:05 AM MT), ruling 4

Ruling 4 gives the noise makers one shape a kind, drawn as copies in the place of my mesh. For N12 and N13 the two rulings meet, and I read them so, until told otherwise:

- The cart and the chairs of room builder C are the furniture of the map (`cart`, `chairs`): the piece the body walks round. They are what falls by `showShape`.
- The copy of the kind clatter is the small thing that stands on the piece (today my box on top of it, at the height of the furniture). For N12 it is the spray bottles, which the hand takes. For N13 nothing can be taken.
- When the piece is shown fallen it is lower than 1.0 m or 1.2 m, and a copy left at that height would hang in the air. So where the room has the fallen shape, the night lays the copy on the floor at the foot of the piece (N12, if the bottles are still there) and leaves the copy of N13 out (the chairs themselves are the noise maker).
- If room builder C builds one shape only (standing), nothing falls but my copy on top, as now, and no `showShape` is called for it.

To rule, if you read it otherwise: whether N12 and N13 get the fallen shape from room builder C at all in the rough pass, or only the copy.

## The lead's question of mail 212: J6 and the Lamplighter (all MEASURED in Node, no browser; the rules of 69cef4b, which are those of Round 15)

Two scratch scripts, attached, not in the bundle: `j6.mjs` replays the nights of `npm run balance` (seeds 0 to 1499, the three scripted players; it gives the balance's own win rates, 4.7, 54.7 and 71.2, so the nights are the same) and reads each fault's row out of them; `walk.mjs` puts a plain walker into the same rules through the step of a real player (he stands at the start desk until the first fault breaks; where that is J6 he walks the shortest way to the panel at the rules' walking speed, 2 m a second, stops and holds the fix; he does not look, hide or turn back).

Short answer: yes. On foot from the start desk the fix is done 18 s after the break (27.9 m of walking is 14 s, the hold 4 s). The Lamplighter, where it is awake at the break, is 23.5 to 40 m of walking from the panel (median 29.3 m) and walks 1.4 m a second. What the checker met is the player who comes 25 s after the break.

The row of the balance that answers it: seed 11, the same night as the checker's (J6 breaks at 40.25 s; the Lamplighter woke at 30 s and is 30.9 m of walking from the panel at the break).

| seed 11 | what happens |
| --- | --- |
| average player (balance) | work begins at 55 s, fixed at 58.75 s; the Lamplighter 15.1 m off at its nearest |
| careful player (balance) | out of a hiding spot, work begins at 56 s, fixed at 59.75 s; the Lamplighter 13.8 m off at its nearest |
| careless player (balance) | caught by the Lamplighter at 63.5 s, 8.7 m of walking from the panel, while getting into a hiding spot; no second of work done |
| plain walker, flashlight off or on | at the panel at 54.25 s, fixed at 58.25 s; the Lamplighter 16.4 m off at its nearest |
| plain walker who waits 20 s first | caught by the Lamplighter at 70.5 s, 7.1 m from the panel |
| put at the panel 25 s after the break (the checker's case), in the rules alone | fixed at 69.25 s; the Lamplighter 8.9 m off at its nearest with the flashlight off, 3.9 m with it on |

The last line is not the checker's catch: in the rules alone the same put passes by 3.9 m. What differs in the game (the real body, where the flashlight points) is UNKNOWN to me; not run in the game.

The plain walker over 1,500 seeds: J6 is the first fault in 166 nights; the Lamplighter is awake at the break in 52 of them (in the other 114 it wakes later and cannot be there).

| the walker, in the 52 nights with the Lamplighter awake | fixed | caught by the Lamplighter |
| --- | --- | --- |
| walks at once, flashlight off | 52 | 0 |
| walks at once, flashlight on | 49 | 3 (all within 5 m of the panel) |
| runs at once | 52 | 0 |
| waits 5 s, walks | 52 | 0 |
| waits 10 s, walks | 47 | 5 |
| waits 15 s, walks | 44 | 8 |
| waits 20 s, walks | 37 | 15 |
| sneaks at once (1 m a second) | 45 | 7 |
| put at the panel 25 s after the break, flashlight off | 48 | 4 |
| put at the panel 25 s after the break, flashlight on | 36 | 16 |

Where the player stays at the desk, the Lamplighter is in the Armour hall 10.5 s after the break at the earliest (median 25.5 s) and within 5 m of walking of the panel 23.25 s after it at the earliest (median 151.75 s; in 49 of the 52 nights it comes that near at all). So the finding of check-70 stands as the checker put it: who reaches the panel about 25 s after the break can meet the Lamplighter there (16 of 52 with the flashlight on); who walks at once is done before it.

Not asked, reported as it is: the same plain walker is caught by the Statue in 19 of the 166 nights (he does not look at it).

J6 in the balance's own nights (the fault can be the first, second or third of a night):

| player | nights with J6 | fixed | caught while it was open (Statue, Lamplighter, Listener) | dawn, not fixed | Lamplighter's catches within 5 m of the panel |
| --- | --- | --- | --- | --- | --- |
| careless | 314 | 219 (69.7 %) | 92 (17, 19, 56) | 3 | 0 |
| average | 506 | 447 (88.3 %) | 46 (12, 8, 26) | 13 | 0 (nearest 6.4 m) |
| careful | 564 | 506 (89.7 %) | 46 (6, 12, 28) | 12 | 0 (nearest 9.8 m) |

Beside the other eleven faults, the share fixed: average player 79.6 % (J10) to 95.3 % (J3), J6 at 88.3 % is the eighth of twelve; careful player 85.6 % (J11) to 98.8 % (J1), J6 at 89.7 % is the tenth of twelve. The Lamplighter's catches while a fault is open, average player: J6 8 of 506, J5 10 of 276, J1 7 of 258, J11 11 of 347. The whole table of the twelve is in `j6-1500.log`, attached.

Does the kit's line hold there ("Every night's three faults can be reached and fixed, with an open hiding spot on the way"):

- reached: yes; 27.9 m of walking from the start desk, and the rule of the 25 m walk puts J6 at 27.9, 29.7 and 40.6 m (the medians of the careless, the average and the careful player) from where the player is when it breaks.
- fixed: yes by the figures above; J6 is not the fault the players fix least.
- an open hiding spot on the way: yes. H11 (sentry box) and H12 (campaign tent) are one pair: one of the two is open every night, both in the Armour hall, 8.7 m and 12.8 m of walking from the panel. From the start desk, going by H12 adds 5.2 m to the way, by H11 15 m. H13 or H14 of the Sculpture court (a pair too) lie on the way: H14 adds 0.7 m, H13 8 m.

Nothing is tuned and nothing is asked: the rules are those of Round 15. If a line of the checker's tool is to hold on a slow machine, the plain cure is in the tool (walk at once, or run the row alone), not in the rules.
