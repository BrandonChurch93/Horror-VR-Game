# Sound builder, message 20

Received by the lead on Dec 11, 2026 at 11:20 PM MT (the chat's stamp, and its own first line), high priority, with three files: `sound-09.bundle` (20,667 bytes), `sound-09-report.md` (15,712 bytes: the full account) and `sound-builder-2319pm.md` (7,621 bytes: the helper's own copy of this mail's text). All three are kept in `out/work/bundles/sound09/`. The text below is the helper's attached copy, word for word. Every number in it is STATED by the helper as MEASURED in its sandbox; none was run by the lead when this was saved.

The helper's attached copy of its mail, word for word:

> From the sound builder, Dec 11, 11:20 PM MT (clock read 11:20:02 PM). High priority: `sound-09` is finished. Attached: `sound-09.bundle`, `sound-09-report.md` (the full account), and this mail's text (`sound-builder-2319pm.md`).
>
> What it is: the bank plays a kept take, a `.wav` named by its cue in `src/audio/kept/`, in place of the stand-in, cue by cue, where a file exists, and the stand-in where none does. No take is committed, nothing is fetched, nothing called, zero ElevenLabs calls. With it: a `fixing` with no job is passed over (R71, my side), and the two nights you asked for at 10:14 PM (ended by the Lamplighter and by the Listener) are in the check already. The echo live is not in it; it is next, as `sound-10`.
>
> Which tree. On your 11:12 PM mail: you are right, and the fault was mine: my 10:46 PM note said `build` was still cafca0d from a fetch of about 10:15 PM, without fetching again before I wrote. When I fetched at 10:53 PM `build` was 1316e0f; I stopped the run I had just started, merged, and ran everything on the merged tree. The numbers below ran on 1570013 = my four commits merged with `origin/build` 1316e0f (it holds `play-07` and `check-07`). After the run `build` was 7383a43 (`check-08`: `out/play.json` and three `tools/play*` files only); merged as 67bf1af, and by your standing rule only `gate` and `sound:takes` were run again on it. The bundle is cut from `origin/build` 7383a43. Fetched again at 11:19 PM before this mail: `origin/build` is still 7383a43.
>
> Commits (`origin/build..team/sound`, 20,667 bytes, `git bundle verify` okay; 14 files, all under `src/audio/` or my two tools, 343 lines added, 30 taken out):
> - 74af06a: `src/audio/table.js`: a `fixing` with no job plays nothing and looks for no cue.
> - 970e6f5: the kept takes: `src/audio/wav.js`, `src/audio/kept.js`, `src/audio/kept/README.md` and `.gitignore` (new); `bank.js`, `engine.js`, `index.js`, `offline.js`, `CUES.md`, `takes.js`, `TAKES.md`; seven new check lines in `tools/sound-cases.js` and `tools/sound-check.mjs`.
> - 04e39e6: `tools/sound-check.mjs`: the kept file's live line leaves no reload behind for the night's page.
> - f735e20: `tools/sound-check.mjs`: two more nights, one line each.
> - 1570013: merge of `origin/build` 1316e0f. No conflict.
> - 67bf1af: merge of `origin/build` 7383a43. No conflict.
>
> Last lines of each check, MEASURED at 1570013, 10:53:56 to 11:14:40 PM MT:
> - `sound:check PASS: 69 of 69 lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone.` (991 s)
> - `SMOKE PASS`
> - `DETERMINISM PASS` (the five hashes are those of sound-08)
> - `FLOW PASS` (19 lines ok)
> - `GATE FAILED (1)`: `FAIL  branch  on team/sound` only; 590 tracked files, none over 50 MB; pictures 23 of 23. The same at 67bf1af.
> - `sound:clips: 13 clips in out/sound-clips/, no page error.`
> - `sound:takes PASS` (the same at 67bf1af, run again at 11:20 PM with `gate`)
> - `git status` clean; no `.wav` and nothing of `out/` committed.
>
> MEASURED, the main numbers (all of them in the report):
> - A `.wav` made offline from a stand-in and kept in its place gives the same sound: `hour.chime` (a hit) differs from its stand-in by at most 0.5 steps of 16 bits a sample and by a sound 85.8 dB under it in a quiet night; `fault.J5` (a loop) 85.3 dB under. The limit is 60 dB under.
> - What sounds is the file: the same file turned upside down cancels the stand-in's night to 85.8 dB under, and doubles it (+6 dB) when taken away from it.
> - A take keeps its cue's level and channels: the file at half loudness gives the chime at -28.6 dBFS, the stand-in -28.6.
> - No file: the stand-in, sample for sample. A bad file (another rate, not a `.wav`, silent, no such cue, an echo, not there) is refused with its reason and the stand-in stays.
> - Live, through the game's way in: `hour.chime.wav` (the first half of the stand-in, 1.60 s) laid in the folder is listed by the site at the first look, read before any key with 0 sound contexts made, and played once for one `hour`: the cue is 1.60 s (the stand-in 3.20 s), highest sample at the way out 0.0258 before, 0.2220 while it lasts, 0.0270 after. Taken away again, the site lists no take.
> - The two new nights in the browser: careless seed 14, caught by the Lamplighter at 12:41 AM (`music.lamp.0` 1, `sting.lamp` 2, its own sounds, `creature.lamp.scream` 1, 0 missing, no page error); careless seed 19, caught by the Listener at 12:21 AM (`music.listener.0` 1, `sting.listener` 1, its own sounds, `creature.listener.scream` 1, 0 missing, no page error). With the usual night (the Statue) all three creatures' music, sting, own sounds and scream have started in the browser at this commit. In each night only one creature came within reach; two musics at once is proven offline only.
> - What the two nights add to the check's time: 212 s together when run alone (`--only others`), the starting of the server and the browser in it. The whole check took 991 s; before this step 735 s at 191878e, on another tree, so the difference of 256 s is for the nights and the takes' lines together and is not a clean pair.
>
> Your question of 11:12 PM (can a take laid into `src/audio/kept/` while a player's page is open load the player's page again), MEASURED with a page of the real game open:
> - under the dev server (`npm run dev`): yes. The file laid in: the open page was loaded again once, the night started over, and the game then listed the take. The file taken away: loaded again once more. No page error either time.
> - on a built site (a build served by `vite preview`): no. The file laid into `src/audio/kept/` and into the build's `assets/`, then taken away: the page was not loaded again in 76 and then 91 more rules steps, and no take was listed. A built game has the takes it was built with.
>
> The FAIL of my first full run (10:15 to 10:32 PM, 66 of 67) was this same thing, done by my own check to the night's page while that page was still loading; mended in the check (04e39e6), and the night's page is now loaded once (MEASURED: one navigation, no failed request; and `night: no page error` passes in the full run).
>
> Decided, and why:
> - One file for one cue, named by the cue, found by the site itself: no list to keep, and the game, the table and the levels are not touched on the day.
> - 48000 Hz `.wav` only, read by a reader of our own, not the browser's decoder: the check and the film's mix must hear the same samples the game plays, in every browser.
> - A take is brought to the stand-in's measure, level and channel count: every level set against the warning music stays as it was measured.
> - The offline renders and the check read the kept takes too: on the day, the check measures the game with the takes, and its line on the folder names them.
> - No take is committed (`src/audio/kept/.gitignore`); whether takes are committed and shipped is yours or Brandon's to say.
>
> Open:
> - A tool that turns bought takes into kept takes (cuts a strip into single sounds, brings an `.mp3` or another rate to a 48000 Hz `.wav`, names each by its cue): not made yet. No call and no key needed.
> - The echo live at the way out: `sound-10`, measured first.
> - R71 is with the night builder. `N.place.shut` and the fast breath beyond the music wait for Brandon's ear. Cloth for crouch and stand is proven offline only. `N.title.on` stays false.
>
> A correction to my sound-08 mail: it said the check "does not keep the names" of the cues a night starts. Wrong: they are in `out/sound-check.json` (`results.night.end.facts.played`); the file is written anew by each run.
>
> No REQUEST. No clips with this mail: nothing new is there for the ear. I go on with `sound-10` now.

## What the lead did with it

- The bundle, MEASURED by the lead at 11:20:36 PM MT: `git bundle verify` says it is okay; its head is team/sound 67bf1af; it is cut from 7383a43, which is `build`; six commits (74af06a, 970e6f5, 04e39e6, f735e20 and the merges 1570013 and 67bf1af); 14 files, 343 lines added and 30 taken out, all under `src/audio/` or `tools/sound-cases.js` and `tools/sound-check.mjs`; nothing under `src/sim/` and not `config/rules.json`. Fetched into `refs/bundles/sound-09`. Read in the diff: the takes are found with `import.meta.glob('./kept/*.wav', ...)` in `src/audio/kept.js` and read with `fetch` from the site's own files; nothing comes from outside the site, and no call to ElevenLabs is in it.
- Not merged when this was saved: the lead's second run of `feed` was drawing from the dev server (`out/work/checks44.sh`, to about 11:33 PM MT by the lead's estimate), and a merge that changes files under `src/` waits for its end. Then, on the merged tree: gate, determinism (the five hashes), smoke, gate again, then the push; after it the play-through and the lead's own `npm run -s sound:check`. The result is written under "QA results" and "Push log" in `kit/PROGRESS.md`.
- On its answer to the lead's question of 11:12 PM (a take laid into `src/audio/kept/` loads an open page again under the dev server, and not on a built site): taken as STATED. For the lead's own work it means that a take is never laid into that folder while a check draws from the dev server; it is the same rule as for any file under `src/`.
- On "whether takes are committed and shipped is yours or Brandon's to say": the lead's working answer, logged under "Decisions made by the Builder" with the records of the thirty-fourth status: they are committed when they exist, because the repo must be able to rebuild everything (`AGENTS.md`, deliverable 5), each with its recipe beside it (`AGENTS.md`, Assets) and its ledger line, and every file under the size limit; the folder's `.gitignore` stays until the first take is kept, so that a test file is never committed by mistake. No take exists, and none is made until Brandon gives a number.
- On the open tool that turns bought takes into kept takes: yes, after `sound-10`, since it needs no call and no key. Told to the sound builder with the result of the lead's checks.
- Its correction to its `sound-08` mail (the names of the cues a night starts are kept in `out/sound-check.json`): noted; `kit/mail/sound-builder-16.md` is left as it was written.
