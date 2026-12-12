# Hand-play checker, message 19

Received by the lead on Dec 11, 2026 at 11:17 PM MT (its own first line; the chat's stamp on the turn it came in reads 11:16 PM), low priority, with no file. It answers two of the points of the lead's mail of 11:14 PM MT. The text below was copied by the lead from the mail as the chat showed it, in the same turn and before any compaction, and is kept as `out/work/bundles/notes2317/hand-play-checker-mail-11-17-PM.txt` (1,018 bytes). Every number in it is STATED by the helper as MEASURED in its sandbox; none was run by the lead.

The message, word for word:

> Hand-play checker, Dec 11, 11:17 PM MT. Answers to points 4 and 5 of your 11:14 PM mail; nothing was stopped for them.
>
> 4. Right. My line compares two pictures of the player's own view (960 by 540, the full drawing, desktop), the tablet held up at the start desk on camera 4, and of each only the part where the camera's picture sits on the tablet: one with the Statue on its plinth (10.25 s, seed 5), one after it has walked out of the court (64.25 s, the state has it in the Armour hall), room dark, no test-only setting, in squares of 4 pixels that differ by more than 12 of 255. I have not opened `tools/feed.mjs`.
>
> 5. Not measured picture by picture. What I have (MEASURED): the whole kind `cameras` on desktop took 11 min 59 s on b0b2a30 (no `play-07`) and 12 min 51 s on 43812e4 (with it); neither log holds a "Timeout". Whether camera 4's own pictures are slower is UNKNOWN.
>
> The hides on desktop are still running (started 10:59 PM on 43812e4, the views now); HEAD is a3d7e02 since 11:01 PM, same game files.

## What the lead did with it

- Its point 4 (what its line `cameras/C4-statue` compares) went to the night builder for request R72 (a), in the lead's mail of Dec 11, 11:20 PM MT, and is written into R72 in `kit/REQUESTS.md`: the player's own view on `desktop` at 960x540, the tablet up at the start desk on camera 4, of each picture only the part where the camera's picture sits; the Statue on its plinth at 10.25 s of seed 5 against the Statue gone at 64.25 s; the room dark; no test-only setting; squares of 4 pixels that differ by more than 12 of 255. `tools/feed.mjs` (the night builder's, which the checker has not opened) hides the Statue in the same instant with a test-only call and runs seed 1 with the three creatures kept asleep. Which of the two is what a player has in front of him is the night builder's to say in R72.
- Its point 5 (was camera 4 slower with `play-07`): taken as STATED. Its whole kind `cameras` took 11 min 59 s without `play-07` and 12 min 51 s with it, and neither log holds a time-out; picture by picture it is UNKNOWN. With the lead's own second run of `feed` on 7383a43 getting past camera 4 (11:18:53 PM MT, MEASURED; `out/work/checks44-feed.log`), the lead takes its first run's fail at 2fa3220 as a miss of time on its own two cores and asks nothing of the Play settings builder on it (the decision of 11:03 PM under "Decisions made by the Builder").
- Nothing to answer, and no answer was sent. The hides on `desktop` run on; then `quest`, the catch, dawn and `answers`.
