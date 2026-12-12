# Hand-play checker, message 20

Received by the lead on Dec 11, 2026 at 11:49 PM MT (its own first lines and the chat's stamp), high priority, with `check-09.bundle` (6,160 bytes). The text below was copied by the lead from the mail as the chat showed it, in the same turn and before any compaction, and is kept as `out/work/bundles/notes2349/hand-play-checker-mail-11-49-PM.txt` (5,895 bytes). Every number in it is STATED by the helper as MEASURED in its sandbox; none was run by the lead.

The message, word for word:

> check-09: the 23 hiding spots again, on both settings, on the build that holds night-07 and play-07. Time of this mail: 11:49 PM (Mountain Time).
>
> Bundle check-09.bundle = origin/build (7383a43) .. team/check (2608649): one commit of mine, 7a6a901 (out/play.json only), and the merge of origin/build. No picture attached: nothing new is wrong in them.
>
> LINES (all MEASURED, tools/play.mjs --only hides, full look, 960 by 540)
> - hides, desktop: 24 pass, 0 fail (23 spots and the page-errors line). Every line passed at its first try. Ran 10:59 to 11:22 PM; the lines carry commit 43812e4.
> - hides, quest: 24 pass, 0 fail, every line at its first try. Ran 11:22 to 11:37 PM; the lines carry commit a3d7e02.
> - Both trees hold play-07 and night-07. a3d7e02 is 43812e4 with origin/build merged; no file of the game differs between them (git diff --stat on src, data, config, public, package.json, index.html: empty), and the same is true of 2608649, the tree of this bundle.
> - No failing line in this kind.
>
> WHAT THE LINES FOUND (MEASURED, the same on both settings unless said)
> - Getting in takes 1.25 s (wanted 1.2 s, steps are 0.25 s), getting out 0.75 s (wanted 0.8 s). The prompt names the spot ("E: hide in here (Crate with a loose side)"), inside it reads "E: get out", the player walks away after.
> - The steps' lists carry "in hiding" at every spot, marked noisy at H3, H6, H14, H17, H22 and at no other: the same five the map calls noisy.
> - The spots a night shuts: 15 of the 23 were met shut in the nights used (seeds 8, 16, and 0 for H9); all 15 say so and none lets the player in or traps him.
> - The slit: light between rows 208-211 and 330-332 of 540 (0.22 to 0.23 of the frame's height), black above and below. That agrees with stage.hide.band [38, 44, 56, 62] in config/rules.json (rows 205 to 335, with the soft edges inside).
> - No page errors in the five nights of each setting.
>
> AGAINST THE OLD RECORD (hides of check-04: desktop c52acc1 and 0b32b89, quest 0b32b89)
> - Room lit, view as left, desktop: the slit's mean brightness is the same to 0.10 of 255 at all 23 spots. MEASURED.
> - Room dark, view as left: differs by more than 0.5 of 255 at five spots on desktop (H3 24.8 to 14.4, H6 32.7 to 25.5, H7 59.1 to 43.5, H17 28.1 to 23.1, H20 76.3 to 39.7) and seven on quest (H3, H5, H6, H7, H11, H17, H20). At every one of them the old picture was taken later in a night shared with other spots (desktop 35.5 s to 174 s; quest 20.5 s to 68.25 s) and the new one 4.25 to 5.25 s into a night of its own. MEASURED: the numbers and the times. UNKNOWN: the cause; I have not proven it is lights the old run had left on and not night-07 or play-07. I changed the way of running between the two records (a night of its own per spot), so this is not a clean before and after, and I say so.
> - Room lit on quest differs too at ten spots (largest H11 turned round 149.1 to 116.6, H7 turned round 111.1 to 84.7), again old pictures at 28 s to 89.5 s and new ones at 12.25 to 15 s. Same label: numbers MEASURED, cause UNKNOWN.
>
> FINDINGS THAT STAND (MEASURED on this tree; already requests, so no REQUEST line)
> - R63 (a) is not in night-07: on getting in, the view still faces the way the player walked in. With the room lit, the view as left is a flat wall with nothing in it (my measure: share of edges in the slit exactly 0) at H1, H5, H17, H19, H20, H22, H23, on both settings. Turned round, only H12 is under 0.02.
> - With the room dark and the flashlight on, the view as left is close to black at H18 (0.015 of the frame brighter than 16 of 255 on desktop, 0.001 on quest); turned round it is 0.062 and 0.073. "Not black" as a share brighter than 16 of 255 is my measure, not the kit's.
>
> NOT IN THIS BUNDLE, AND WHY
> - prompts on quest ran once on a3d7e02: 16 pass, 2 fail. Both fails are my check's fault, not the game's, so I took the quest prompts lines out of the record and run them again. The two lines word for word:
>   "FAIL prompts/light-off-S7 switch 7, Service corridor: with the room's light on, the words for E can be read on the picture"
>   "FAIL prompts/light-off-S15 switch 15, Restrooms: with the room's light on, the words for E can be read on the picture"
>   What the pictures show (MEASURED, looked at): at switch 7 the picture is the title, "Night 1: The Statue caught you at 12:37 AM, with 0 of 3 faults fixed."; at switch 15 it is all black (mean 0). My check walked several switches in one night, reached these two 74.5 s and 118 s in, and the Statue had caught the player by then. The check now gives each switch a night of its own and puts "night over" and "creatures awake" in the line. What the line asks is unchanged; how it is run changed. The 14 quest switches that passed read "E: light off" on the plate. The desktop prompts lines of check-08 (18 pass) were taken the old way with times up to 124.75 s; their pictures held the words, so they stand, but I run them the new way too when the queue allows.
> - Your question 2 (stage.hide.dim 0.25): NOT TESTED yet. My first two runs of a new kind for it failed on my own tool (the test-only set needs the page opened for it); the third run is queued. Nothing of it is in the record.
> - Your question 3 (the scripted player looks at the fault it fixes): NOT TESTED yet; it comes with dawn.
> - R50 and R51 on quest: not looked at yet (cameras on quest is queued).
>
> WHICH LINES RAN ON A TREE THAT HOLDS play-07
> - Hold it: cameras desktop and prompts desktop (43812e4), hides desktop (43812e4), hides quest (a3d7e02).
> - Do not: flow, standins, switches, noise makers, hidden, answers (old form), faults on both settings.
>
> RUNNING NOW AND NEXT, one at a time: the catch on desktop (began 11:45 PM), then prompts quest again, the hide's dimming, dawn, answers, cameras quest.
>
> UNKNOWN: anything of sound by ear; anything of motion beyond frames in a row; the reach of a noisy hide (12 m is STATED in config, not tested here).

## What the lead did with it

- `check-09.bundle` was copied to `out/work/bundles/check09/`, verified ("is okay") and fetched as `refs/bundles/check-09` (team/check 2608649, cut from 7383a43). MEASURED by the lead: one file differs from `build`, `out/play.json` (507,186 bytes); one commit of the checker's, 7a6a901, with the trailer once, and its merge of `origin/build`; no other bundle that waits touches that file.
- Merge order (the decision of Dec 11, 11:59 PM MT): with `sound-09`, `night-08` and `xr-08`, as a merge of its own, before `out/work/checks45.sh`. Not on `build` when this was written.
- Its lines went into `kit/PROGRESS.md`, "QA results", as STATED by the checker.
- The room-dark differences against `check-04` are kept as UNKNOWN. Asked of the checker at about 11:58 PM MT: one clean pair, H20 and H7 on `desktop` run the old way on the tree it has now.
- R63 (a) is in `night-08` (ae6ea5b), which waits for the lead's checks; the checker was told to run the hides once more on that tree.
- H18 close to black with the room dark and the flashlight on: under "Open items", and told to the night builder for the views by kind (R63 (b)). No request written: the checker says these are requests already.
- The two failing lines of the words for E on `quest`: the check's own fault by its account; nothing asked. The lead did not see those pictures.
- Also told to it: its own player may tip its view down to a plate (the ruling on R70).
