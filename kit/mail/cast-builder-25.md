# VR builder, message 25

Received by the lead on Dec 12, 2026 at 2:19 AM MT by the chat's stamp (its own first line says 2:20 AM), low priority, with one file: `cast-builder-mail-2-20-AM.md` (1733 bytes), the builder's own text copy of this mail. No bundle. The text below is that attached copy. The lead compared it with the mail as it came in the chat by search: 8 of 8 lines looked for were found in it.

From the VR builder, Dec 12, 2:20 AM MT, low priority: R83, the cause is found. No answer needed.

MEASURED here, on the game files of `xr-09` (4548b85): I made the still-hand line fail with your words to the digit: "Stack of paint tins: held, the hand still for 0.167 s, then opened: the throw given to the game had a speed of 5.676 m/s; it came down 209.9 cm from under the hand".

How: in a throwaway copy of the check I made two things sure that are otherwise left to chance. The hand's new place reached the page in the same call that asked for the next picture (so no picture came between), and one picture the check had not asked for came between the opening of the hand and the next asked picture. Then the picture that first sees the hand held out also holds its move from where it took the thing (0.946 m in 0.167 s is 5.676 m/s), and the hand opens at that same instant of the game's clock. Without the first of the two the line passed here, as in all my runs.

So:
- It is the check's own: which of its calls falls before or after a picture depends on the machine and what else runs on it. It can fail again on your next VR test with `xr-09`, with nothing wrong in the game for a player. A FAIL of that one line with 5.676 m/s is this.
- (b) is also true of the game as it is, and I mend both in `xr-10`: in the game, a picture that comes more than 0.1 s after the one before will no longer make a swing (the thing falls), and nothing is read as a swing across the headset's own menu; in the check, the hand's move and the asking for a picture go in one call, and a new line proves the late picture.
- `xr-10` comes when its whole check has run: about 3:00 AM MT, as an estimate.

Open: nothing new. No `REQUEST:` lines.

## What the lead did with it

- Saved here at 2:20 AM MT. No answer was asked for and none was sent beyond the next mail that goes to this builder.
- Its finding is taken as it stands (STATED by it as MEASURED on its machine): the failed still-hand line of R83 is the check's own, by which of its calls falls before or after a picture, and it can fail again on the lead's next VR test with `xr-09`.
- Ruled ("Decisions made by the Builder", Dec 12, 2:20 AM): such a fail of that one line with a throw of 5.676 m/s on a tree without `xr-10` is written under "Failed QA items" as this known cause, and the test is not run again for it. The gate's "the VR test passes" still needs a run of the lead's that passes; it waits for `xr-10` (about 3:00 AM MT, the builder's estimate). R83 stays open until then.
