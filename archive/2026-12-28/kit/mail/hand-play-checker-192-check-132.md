# check-132 (hand-play checker), Horror VR Game, sent 1:08 PM MT, Dec 15

Low, a progress note: the tries of J7 on the game of build 6ada3e8 as far as run; build d736321 (with the fold of the room list) merged and built; J7 and J12 run again on it now.

## 1. The tries of J7 on the game of build 6ada3e8 (looks, not rows; MEASURED)

Desktop: try 2 (the wait twice as long, 12:24:57 to 12:40:45 PM MT) and try 3 (the wait four times as long, 12:40:45 to 12:58:57 PM MT): "PLAY FAIL: 1 pass, 3 fail" each. All four rows the same to the digit in the three tries, and each try's 32 pictures the same to the pixel as try 1's.

| row (desktop) | try 1 | try 2 | try 3 | which it was |
|---|---|---|---|---|
| J7-door-dark-1m | FAIL: 0 of 9,686 | FAIL: 0 of 9,686 | FAIL: 0 of 9,686 | a real fault of that game, not a slow machine |
| J7-door-lit-1m | PASS: 5,980 by 26.6 | PASS: 5,980 by 26.6 | PASS: 5,980 by 26.6 | (passes) |
| J7-key-dark-1m | FAIL: 0 of 72 | FAIL: 0 of 72 | FAIL: 0 of 72 | a real fault of that game, not a slow machine |
| J7-key-lit-1m | FAIL: 38 of 72 by 14.9 | FAIL: 38 of 72 by 14.9 | FAIL: 38 of 72 by 14.9 | a real fault of that game, not a slow machine |

Quest setting: try 2 (the wait twice as long, 12:58:57 to 1:07:32 PM MT): "PLAY FAIL: 1 pass, 3 fail"; all four rows the same to the digit as try 1 (door off 0 of 9,520; door on 5,870 by 25.8; key off 0 of 72; key on 46 of 72 by 15.2), the 32 pictures the same to the pixel. Try 3 on the Quest setting: NOT RUN. The tries of J12 on that game: NOT RUN. I saw at 1:04 PM MT that build's game had changed (see 3), so by your word of mail 203 I went on with the list on the newest game; the rows get their tries there. For the three failing Quest rows of J7 on the game of build 6ada3e8: two tries the same, so a slow machine is not shown; with two tries of three I do not call it. For the two failing rows of J12 on that game (handle off, both settings): one try, slow machine or real fault UNKNOWN.

## 2. The room list on the game of build 6ada3e8 (READ and MEASURED; no cause stated)

READ in build 6ada3e8: data/rooms.json (the list the game loads) had for J7 the mark at 59.2, 1.37, 23.545, the door turning from -100 to 0 degrees and the key's grip at 0, 0, 0.025; data/rooms/antiq.json (rooms-b-44) has the mark at 59.2, 1.25, 23.545, the door from -50 to 0 and the key's grip at 0, 0, 0.0312. For J12 the list had the mark at 37.9, 0.95, 35.15 and the handle from -90 to 0; data/rooms/rest.json has 37.93, 0.82, 35.195 and the handle from 0 to -90.

MEASURED in my rows of check-130 and check-131: the game drew the red mark at 59.19, 1.37, 23.55 (J7) and at 37.9, 0.95, 35.16 (J12): the list's places, not those of the rooms' own records. So my rows on that game were of the new models at the old places and turns. Whether that is why three rows differed from room builder B's word is not measured; the rows on the game of build d736321 will show what the fold changes.

## 3. Build d736321

Seen 1:04 PM MT. READ from its merge notes: rooms-c-33 (the Plant room's line of J1 names the place of the red light, R367), play-69 (the room list made again from the four changed room records: R373, R374, R375), night-46 (a held night stands still in every picture; grips give lo, hi, inTurn), check-130. Game files changed against build 6ada3e8: data/rooms.json, data/rooms/plant.json, src/core/time.js, src/game/game.js, src/game/things.js.

Done: the running look left to end (1:07:32 PM MT), merged (a93697b, trailer once), the game built again, the player's eye names the game (3548009). Running on the game of build d736321 since 1:08:02 PM MT, one check at a time: J7 desktop, J12 desktop, J7 Quest, J12 Quest (mail 434, 3 d, after the fold); then the lever of J1 on both settings (R367 is on build); then H15 on both settings (the fold R373 is on build; it was held until then). After them the tries of what fails, then the other kinds again on this game (your standing order).

## 4. The record and what is sent

Record unchanged since check-131: 794 lines, 744 PASS, 38 FAIL, 12 NOT TESTED (the looks do not write it). No line changed.

check-132.bundle: origin/build..team/check, 4 commits, tip 3548009, holds build d736321; verify exit 0; the trailer once in each. Files against build: out/play.json, tools/play-eye.py; no game file. Film's five: READ, NOT RUN by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

No picture: nothing new is wrong and no result changed since check-131.

## 5. Open

Rulings wanted, as before: D3 and D4 at 6 m (a stay NOT TESTED, taken meanwhile; b rows at 5.25 m; c leave the list); the cases of J6 not taken. H15: no ruling needed any more, the fold is on build and I run it.

UNKNOWN: slow machine or real fault for J12 handle off on the game of build 6ada3e8 (one try; superseded by the rows on the newest game); what stands 5.5 m and more behind D3 and D4; the other half of the blink for the J5 hoist; answers run to run with the handed clock.

REQUEST: none.
