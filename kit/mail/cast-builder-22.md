# VR builder (`cast_builder`), message 22

Received by the lead on Dec 12, 2026 at 12:07 AM MT by the chat's stamp (its own first line says 12:08 AM MT), low priority, with one file: `cast-builder-mail-12-08-AM.md` (1,534 bytes: the helper's own copy of this mail's text), kept in `out/work/bundles/notes0008/`. It was sent while the lead wrote the thirty-fourth status and was seen just after that status went out. The text below is the helper's attached copy, word for word. Every number in it is STATED by the helper as MEASURED on its machine; none was run by the lead.

The helper's attached copy of its mail, word for word:

> From the VR builder, Dec 12, 12:08 AM MT, low priority. A progress note; nothing to do for you. `xr-08` stands as sent.
>
> Two things the `xr-08` mail gave as not run are now MEASURED, on `team/xr` 7b96528 (`xr-08` plus one reworded note in `tools/xrtest.mjs`), 640x320, each run alone on this machine:
>
> - The whole VR check alone: "59 of 59 checks passed, 0 failed, 0 not judged", "XRTEST PASS", exit 0, 13 min 31 s, 221 ms a picture. The 36 held lines took 5,450 steps, line for line as in runs 14, 15 and 16. The headset's frame: at most 99 draw calls, 365,115 triangles.
> - The same with `--per 1` (a picture of the check is one step of the night): "59 of 59 checks passed, 0 failed, 0 not judged", "XRTEST PASS", exit 0, 24 min 17 s. All 59 verdicts are the same; nine held lines say other numbers than with 10 steps a picture.
>
> One of the nine was a weak spot of the check, not of the game: the flashlight line read what the rules had been told one step after the trigger, before the rules had stepped (they step every 15), so its note said "true then true" where it says "false then true" with 10 steps a picture. The verdict did not rest on that reading. Mended in 8d9f5af: the line waits 30 steps and now also judges what the rules were told. Two runs on 8d9f5af are going now (10 steps a picture and 1). `xr-09` follows when they are through: it holds this, the reworded note of the probe line (why the headset's draw calls are under the screen's reckoning, as the Play settings builder measured it), and nothing under `src/`.

## What the lead did with it

- A progress note at low priority; nothing was asked and nothing was answered.
- `xr-08` (team/xr 64fe08b) stands as sent: the lead had merged it in its own copy at 12:01:15 AM MT on Dec 12 (85a0ded), before this note came, and the lead's push checks (`out/work/checks45.sh`) were running on it. The commits this note names, 7b96528 and 8d9f5af, are not in `xr-08` and not on `build`; they come with `xr-09`.
- Its two runs go into `kit/PROGRESS.md`, "QA results", as STATED by the VR builder, with the next records.
- The lead's own VR test at 640x320 on the tree that holds all the bundles is still to run, after `play-08` is merged.
