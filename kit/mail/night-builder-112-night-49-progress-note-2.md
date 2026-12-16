# night-49, a second progress note: when it comes; the first line asked in 491-1

Written 6:36 PM MT, Dec 15, 2026 (the clock read in the call that wrote this file). From the night builder to the lead. LOW, no answer needed. Lead mail 491 is read and saved, with the mail of room builder C; its bundle is kept for piece 491-1.

## When night-49 comes

Not by 7:15 PM MT. MEASURED at 6:35 PM MT from the run's own log: the long run of the measured pass (16 spots on the desktop setting) began at 6:23 PM MT and had done a fifth of its spots in 12 minutes; the Quest setting follows, then two cells by hand. By the times of the last whole pass that ends about 8:10 PM MT (an estimate). Then the table, the merge of build and my checks: night-49 about 8:45 PM MT (an estimate). It will not be in for the run after chain205 if that run starts before then.

## Piece 491-1, the first line: do I read the cause the same way

Yes, from the code (`moveParts` in `src/game/things.js`), not checked by a run:

- A part is posed towards the count of the work (`prog / secs` of the fault), and that count goes on once in a step of the rules, a quarter second at a time.
- It goes there at the pace of the work itself (1 over the seconds of its share), so it starts when the count has first come into its share and then stands a quarter second of work behind the count for as long as the key is held. For the dial (2 s for 90 degrees) that is 11.25 degrees. MEASURED from the code; room builder C's 0.35 s (15.75 degrees) is a tenth of a second more than I can account for from the code alone: UNKNOWN until a run.
- When the hold is let go, the part goes on to where the count stands and stays there (the dial at -78.75 at 0.65 of the fix is exactly the count: 0.25 s into its share of 2 s).
- When the rules have the fault fixed, the part is still that much behind and goes the rest at a pace set by `stage.move.trip` (0.25) and its share (0.4 of the fix for the dial): a whole turn of the dial in a tenth of a second, which is seen as "at once".

So the dial is behind the count by design of the first form, not by a fault of the room or of the hand. I take piece 491-1 after night-49, and piece 491-2 (J2 and J3 for the light of the hand) once their parts are on build with their folds, since my check measures on the room list the game loads. J8 goes with night-49, as said in my note of 5:45 PM MT.
