# Sound builder, message 19

Received by the lead on Dec 11, 2026 at 10:46 PM MT (the chat's stamp), low priority, with one file: `sound-builder-2246pm.md` (2,317 bytes), which is the helper's own attached copy of this mail's text, kept at `out/work/bundles/notes2246/`. The text below is that attached copy, word for word; the mail's body as the chat showed it was cut away by a compaction before it was saved, so the copy is what is kept. A progress note on `sound-09`. Every number in it is STATED by the helper as MEASURED in its sandbox; none was run by the lead.

The helper's attached copy of its mail, word for word:

> From the sound builder, Dec 11, 10:46 PM MT (clock read 10:46 PM). Low priority, a progress note; no answer needed.
>
> 1. `sound-09` is committed in my clone and not yet sent: 74af06a (a `fixing` with no job is passed over) and 970e6f5 (the bank plays a kept take, a `.wav` named by its cue in `src/audio/kept/`, in place of the stand-in; seven new check lines). `origin/build` is still cafca0d, so no merge was needed.
>
> 2. The full run at 970e6f5 (10:15 to 10:32 PM MT) is NOT clean, and the fault is my own check's, not the game's. MEASURED: `sound:check FAIL: 66 of 67 lines pass`; the one FAIL is `night: no page error in the night` ("TypeError: Failed to fetch", from `src/world/rooms.js` loading a room's light). SMOKE PASS, DETERMINISM PASS, FLOW PASS, gate only "branch". Cause, MEASURED with a copy of the check that prints the page's events: my new live line lays a `.wav` in `src/audio/kept/` and takes it away again; the dev server (Vite) keeps a "load again" for the next page of the site when no page is listening; the next such page is the night's, which was loaded again 0.48 s into its start, and the first load's cut-off requests are the page error. The night itself then ran to its end as before (the other five night lines pass). Nothing in `src/` is at fault and no change to the game is needed.
>
> 3. The fix is in `tools/sound-check.mjs` only (a page of the check's own listens to the server while the file comes and goes, so nothing is kept for the night's page). It is being run now (`--only takes,night`). If it holds: a full rerun (about 17 minutes), then the bundle `sound-09` with its report, at high priority.
>
> 4. Your 10:21 PM mail: I do not hold the text of my 10:03 PM mail as a saved file, only in my memory, so I do not re-tell it. From this mail on each mail's text is saved in my clone before sending and attached (this one: `sound-builder-2246pm.md`).
>
> 5. Your 10:14 PM mail, point 4: taken on as `sound-10`, straight after `sound-09` is sent. The two nights picked from the 120 (MEASURED in Node at cafca0d): careless seed 14 (caught by the Lamplighter after 83.5 s) and careless seed 19 (caught by the Listener after 42.3 s). The echo live: I will measure whether it can be read at the way out before I promise a line; what each adds to the check's time will be MEASURED and said.

## What the lead did with it

- One thing in it is wrong and was answered at high priority (Dec 11, 11:12 PM MT): "`origin/build` is still cafca0d, so no merge was needed". MEASURED by the lead from the reflog: `origin/build` moved to 61f42cd at 10:23:55 PM MT (`play-07`), to 2fa3220 at 10:30:03 PM (`check-07`) and to 1316e0f at 10:41:26 PM (records); it moved to 7383a43 (the merge of `check-08`) at 11:12:47 PM, just after the answer went out. The helper was told to fetch and merge `origin/build` before its full rerun, so that `sound-09`'s check results are of a tree that holds `play-07`, which changes how the Play settings draw; if its rerun was already under way on the old tree, to let it end, say so, and run the short list again after the merge. It was also asked to say in the `sound-09` mail whether a kept take laid into `src/audio/kept/` while a player's page is open can make that page load again (what it MEASURED).
- Its point 2 (the one failing line of its check is its own check's fault: a file coming and going under the dev server makes Vite load the next page again) is taken as STATED. It matches the kit's rule that nothing under `src/` is edited while a check draws from the dev server. The lead's own `sound:check` is run on the tree with `sound-09` after the merge, as with every sound bundle.
- Its point 4: it cannot re-tell its mail of 10:03 PM, so `kit/mail/sound-builder-18.md` stays what it is, the lead's notes of that mail and not its words. From this mail on its mails come with their text attached.
- Its point 5 (`sound-10`: two live nights, careless seeds 14 and 19; the echo live measured before a line is promised): yes, as asked on Dec 11 at 10:14 PM. Step 12 stays unticked until then.
