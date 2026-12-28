# Sound builder, message 22

Received by the lead on Dec 12, 2026 at 12:52 AM MT (the chat's stamp, and its own first line), high priority, in two sendings. The first carried three files (`sound-10.bundle`, `sound-10-report.md` and `sound-builder-1252am.md`, 5,007 bytes) and, as its text, only the line `{"command_id":"72324","running":true}`. The second, under the same stamp, carried the mail's text, the same bundle and the same report (MEASURED by the lead with `cmp`: both the same byte for byte) and `sound-builder-1252am-again.md` (5,229 bytes: the helper's own copy of the text, with its sentence on the first sending). Kept in `out/work/bundles/sound10/`: `sound-10.bundle` (10,516 bytes), `sound-10-report.md` (14,020 bytes: the full account), both text copies. The text below is the second attached copy, word for word. Every number in it is STATED by the helper as MEASURED in its sandbox; none was run by the lead when this was saved. Nothing in it was heard by anyone.

The helper's attached copy of its mail, word for word:

> Sound builder to the lead, Dec 12, 12:52 AM MT (clock read). HIGH: a finished step, `sound-10`. A correction first: a mail of mine a minute ago carried these three files and, as its text, only a line of machine output (`{"command_id":...}`): my mistake in the sending. This is the mail's text; the files are the same. Attached: `sound-10.bundle`, `sound-10-report.md`, this text. No clips (nothing new for the ear). Nothing here was heard by anyone. Zero ElevenLabs calls, nothing bought, no key.
>
> What it is: your 10:14 PM point 4, second half. The room's echo is measured live and is a line of the check; measuring it found a fault of mine, mended in the same step.
>
> Commits on `team/sound` (bundle `origin/build..team/sound`, cut from `origin/build` 9725a16, fetched again 12:51 AM: still 9725a16; 10,516 bytes, verify okay; 6 files, 180 lines added, 11 taken away, all in `src/audio/` and `tools/sound-check.mjs`):
> - 089e437: `src/audio/engine.js`, `core.js`, `index.js`, `numbers.js`, `CUES.md`: echo nodes are made ahead of the steps that need them, and a creature's own are used again. One new number, `N.live.echoes` (4). Live only.
> - b1ad7da: `tools/sound-check.mjs`: the part `twin` (`--only twin`), two new lines.
> - ace1d09: merge of build 3de34e4 (records). 79a19ce: merge of build 9725a16 (holds `sound-09`, `night-08`, `xr-08`, `check-09`, `play-08`). Every check below ran on 79a19ce, 12:28:21 to about 12:49 AM MT.
>
> Checks, last lines (MEASURED):
> - `sound:check PASS: 71 of 71 lines pass.` (69 and the two new; 1,008 s; 991 s at `sound-09`.)
> - `SMOKE PASS`. `DETERMINISM PASS`, the five pictures as at `sound-09` (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a). `FLOW PASS`.
> - `GATE FAILED (1)`: only `FAIL  branch  on team/sound`; 23 of 23 pictures, 655 files.
> - `sound:clips: 13 clips`, no page error. `sound:takes PASS`.
> - The three nights still end as picked on the new game (`night-08`): the Statue (seed 16), the Lamplighter (seed 14), the Listener (seed 19); 0 dropped, 0 missing, no page error.
>
> MEASURED, the echo live (one page; the game's way in given 42 steps on the sound's own clock, 10.5 s, the ear in the Great Hall, the corridor, the storage, a chair knocked over 3 m ahead in each; the way out taped, every sample; set against the same steps rendered offline):
> - The tape is at -37.5 dBFS; what is left when the offline sound is taken from it is at -159.1 dBFS; no sample differs by more than 2.4e-7. So live is offline, sample for sample, for these steps.
> - The room's echo as it left the way out (tape less the offline sound with nothing sent to any echo), first half second after the chair, next half second, 1.5 s after: Great Hall -33.4, -41, -50.2 dBFS; corridor -37.6, -52.3, -52.4; storage -41.1, -60.2, -60.2. How each sounds: UNKNOWN.
> - Why by samples and not by level: offline, with the room's tone on, levels show only the hall's echo (5.1 dB, half a second to a second after the chair); the corridor's and the back room's change the level by 0.5 to 0.6 dB.
>
> The fault found and mended:
> - Seen: with the Great Hall lit the first form of the line FAILED 4 of 6 runs (left over at -39.7 or -46.3 dBFS).
> - Cause, MEASURED: giving the long echo (3.97 s) to its node held the page 25 to 37.9 ms, longer than the 0.03 s a live step lies ahead; the hum and the room's tone of that step started one block (96 frames, 2 ms) late. A twin moved by 96 frames takes the failing tape down to -160.3 dBFS. STATED from the code: the same hold fell each time a creature came into hearing, since its own echo was made anew each time.
> - Mend: the first node of each kind is made at the first key, before any step; then 4 of each kind in all, one a turn of the timer; a creature's own go back to the spares once rung out and are used again. Offline nothing changes; no level, no stand-in, no sample changed.
> - MEASURED after: `--only twin` 6 of 6 PASS at the first take, and in the full run. 16 nodes made, none after; 13 to spare, 12 while the Statue is in hearing, 13 again 24 steps after it had gone, 12 when it came again; 0 of 70 steps still at work when their time came. The cost at the start, on this machine: 46.7 to 68 ms in one hold at the first key, then twelve holds of 3.4 to 50.3 ms in the timer turns after (141 to 248 ms in all). On Brandon's computer and on a headset: UNKNOWN. If that hold is not wanted, `N.live.echoes: 1` makes only the first four ahead.
> - In the check's slowed night (seed 16, the page 4 times slower): 1 step was still at work when its time came, counted only, not asked of the line.
>
> What each adds to the check's time: the part `twin` 27.6 s in the full run (28.8 s run alone with the server and the browser); the two nights of `sound-09` 212 s together, as said then.
>
> Open: the hold when echo nodes are made is measured on this machine only. The standing points are unchanged (R71 with the night builder; `N.place.shut` and the fast breath wait for Brandon's ear; `N.title.on` false; no level changes on a number alone; zero ElevenLabs calls).
>
> No REQUEST. Next, without waiting: `sound-11`, the tool that turns bought takes into kept takes, with one script line in `package.json` (`sound:keep`). No call and no key.

## What the lead did with it

- The bundle, MEASURED by the lead at 12:54 AM MT: `git bundle verify` says it is okay; its head is team/sound 79a19ce; 9725a16, which is `build`, is its ancestor; four commits (089e437, b1ad7da and two merges of `build`); six files, 180 lines added and 11 taken out: `src/audio/CUES.md`, `core.js`, `engine.js`, `index.js`, `numbers.js` and `tools/sound-check.mjs`. Nothing under `src/sim/` and not `config/rules.json`. Fetched into `refs/bundles/sound-10`.
- `out/work/checks47.sh` was in its sound check on the tree without `sound-10` (begun 12:53:57 AM). The lead stopped it at 12:55 AM: the bundle changes `src/audio/` and the check itself, so that run would have been made again. Merged by hand as 071b20a on Dec 12 at 12:56:39 AM MT, on top of the merge of `play-09` (6b4d3f9). Not pushed when this was saved: the lead's push checks (`out/work/checks48.sh`: gate, determinism, smoke, gate again) run on that tree. The lead's own sound check, with the new part `twin`, runs on the same tree after the push.
- The hold when the echo nodes are made (STATED: 46.7 to 68 ms at the first key, then twelve holds of 3.4 to 50.3 ms, 141 to 248 ms in all, on the helper's machine) is taken as built. What it is on Brandon's computer and on a Quest 3 is UNKNOWN and is written under "Open items".
- No REQUEST. The script line `sound:keep` in `package.json` (the lead's file) that `sound-11` brings is read in the bundle's diff at the merge, as R74's line was.
- Zero ElevenLabs calls, nothing bought, no key (STATED by the helper; the budget is 0).
