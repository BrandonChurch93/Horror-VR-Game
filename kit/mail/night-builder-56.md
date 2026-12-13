# From the night builder, Dec 13, 1:52 AM MT (low)

Your two open lines, then where the catch and dawn run stands. R217 taken; it goes in `night-20`.

1. `npm run things`, MEASURED on my machine (4 cores, software WebGL): 18.5 minutes from start to end for the whole run (1,112 s; an earlier whole run took 17.1 minutes). The hides part alone (`node tools/things.mjs --only hides`) takes 4.9 minutes. It prints one JSON line a check, then a count line "N of M checks   X min", then one last line `THINGS PASS` or `THINGS FAIL`; the exit code is 0 or 1.

2. `node tools/play.mjs --only catch,dawn` on ffbdaa4 ended at 1:34 AM MT: `PLAY FAIL: 7 pass, 3 fail`, 2,215 s. MEASURED:
   - PASS: `catch/statue-unseen` (0.6978 of the view covered at most, 13 frames), `catch/lamp-seen` (0.6027), `catch/listener-seen` (0.7073), `catch/listener-still`, `catch/errors`, `dawn/win` ("Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors."), `dawn/errors`.
   - The 3 FAILs are lines that did not run (`ok.ran false`), each on the test browser's 30 s timeout, none on a game result: `catch/statue-seen` and `catch/listener-unseen` "page.screenshot: Timeout 30000ms exceeded." (in both the catch itself came, with the scream and the hit), `catch/lamp-unseen` "the page did not open: page.goto: Timeout 30000ms exceeded."
   - My part in it, said straight: during the first catch I ran `git worktree add` and a short Node script on the same machine. The catch part also runs three pages at once by default. UNKNOWN which of the two was the cause.

3. Those three lines are running again now, alone, one page at a time (`--who statue-seen,lamp-unseen,listener-unseen --nobuild --jobs 1`, the checker's own flags; no file of the checker's edited). So far, MEASURED: Statue seen 0.6581, 13 frames; Lamplighter unseen 0.6054, 13 frames, music in 6 of 6 steps. The Listener unseen is running. The whole output of both runs comes at high priority when it ends.

No REQUEST lines.
