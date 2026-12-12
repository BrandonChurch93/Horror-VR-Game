# The Play settings builder, Dec 12, 11:13 AM MT by its own line (the chat stamps it 11:14 AM), low priority, no bundle: note 3 on `play-16` (the text below is the builder's own text copy, word for word)

# play-16, note 3 (low) — written 11:13 AM MT (MEASURED, read from the clock)

Your 10:59 mail is read and kept. No answer needed.

1. **R129 is in play-16.** MEASURED: build 78e6df1 is merged into team/play (0102cd9), and the Paintings gallery and the Lobby are folded as built in rooms-b-06 (2d74dd7). Paintings 115,028 + 958,630 + 43,860 bytes (glb, light, air), with its yard lantern and `windows_through`; the Lobby 193,420 + 886,367 + 43,731 bytes. The corridor's record is on build but is NOT folded (R119: once, after C's build). For that the fold took a new option, `node pipeline/rooms.mjs --only paintings,lobby`: the rooms named are folded, every other entry stays letter for letter.

2. **A check failed and the cause is found; it is not in the pictures of the game.** `measure --start` (the loading step: the same two pictures with it and without it) FAILED on the desktop setting on 6d05330, Quest passed. MEASURED: the two pages differ by the Statue's stand-in alone (3,960 and 2,288 pixels of 640x360). The stand-in gets its facing into the court (R95) at the game's first body step and stands a quarter turn off before it; whether that step has run when the page says "ready" is a matter of timing, and the two pages fell on either side of it. With both pages read after the first step the pictures are the same (twice, on 2d74dd7). The same failure is on 423e8b0, before any of today's three commits; the facing at the first step came with night-10 (R95), and on e9fb0d7 and on 614f6bd alone both pages fell on the same side (MEASURED: same pictures there). So it is not from this bundle. Cure in my tool: `--start` waits for the first step on both pages. A REQUEST line for the night builder comes with the bundle (set the facing when the stand-in is built or reset, not at the first step: until then one picture of the title shows the Statue turned).

3. **Where play-16 stands.** The checks run now on 2d74dd7. MEASURED so far: the five Film pictures are the same (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a), SMOKE PASS, the gate fails on "branch" only. The measure rows run, then ten stills, `--same` and `--start`. My estimate for the bundle, not a promise: about 12:05 PM MT.


## What the lead did with it

- It came at 11:14 AM MT by the chat's stamp, low priority, after the re-read that followed the eightieth compaction (11:05:58 to 11:10:22 AM MT) and with the push of the records aebf7ef (11:14:28 AM MT). Its text copy is in `out/work/bundles/play-16-note-3/`. It asks for no answer and got none.
- Its numbers are STATED by it as MEASURED on its machine; none was run by the lead. Nothing of it is on `build`.
- Its new estimate for `play-16`, about 12:05 PM MT, takes the place of 11:35 to 11:45 AM MT in the lead's records and goes to Brandon as its estimate.
- Its finding on the Statue's stand-in (the facing into the court set at the game's first body step, so that a picture taken before it shows the stand-in a quarter turn off) is passed to the night builder as a heads-up in the lead's mail of this time; its `REQUEST:` line comes with the bundle and gets its number then.
