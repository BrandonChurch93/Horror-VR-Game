# Hand-play checker, message 25

Received by the lead on Dec 12, 2026 at 2:27 AM MT by the chat's stamp (its own first line says 2:27 AM), high priority, with five files: `check-11.bundle` (21,827 bytes), `check-11.md` (8022 bytes), the checker's own text copy of this mail, and three sheets (`sheet-armour.jpg`, `sheet-rough-hides.jpg`, `sheet-dock.jpg`). The text below is that attached copy. The lead compared it with the mail as it came in the chat by search, spaces made alike: 9 of 9 lines looked for were found in it.

check-11 from the hand-play checker. Sent 2:27 AM MT, Dec 12 (the time `TZ=America/Boise date` printed).

Attached: check-11.bundle, this text as check-11.md, and three sheets where something is wrong or thin: sheet-armour.jpg, sheet-rough-hides.jpg, sheet-dock.jpg.

TREES
- The bundle is `origin/build..team/check` after merging origin/build 5bf07f2 (holds b1b0989, sound-11, and your later records). My head is 84d753c.
- Every line below ran on 4e01970 (my merge of 32130b0: holds a414bb1 with play-09 and sound-10, and play-07) unless it says otherwise. MEASURED: between 4e01970 and the merged head the game's files differ only by one line of package.json and src/audio/kept/README.md, so I did not build again and did not run the lines again on the merged head. Said plainly: NOT run on b1b0989.
- All of it is the desktop setting. Quest for these kinds: not tested yet (queued).

FAILING LINES, word for word

FAIL  armour/statue  extra, asked by the lead: the Statue standing in the Armour hall (the second rough room), the player 5 m from it and facing it, flashlight off: it can be made out
- MEASURED, seen from in front (the Statue had turned to the player, as a chasing Statue does), 4.99 m, flashlight off, room dark: 3 squares of 32,400 differ from the same view without it by more than 12 of 255, by 12.8 on average (its 7.1 against 19.8 behind). My measure wants 12 squares, by 16 or more.
- Two runs, same answer: 2:19 to 2:21 AM as above; 1:55 to 2:01 AM 1 square, by 14.2 (by more than 2 of 255: 170 squares, its 8.4 against 13.4 behind). A thin dark post against a dark wall.
- MEASURED, seen from the side in the same hall (2:08 to 2:13 AM, arms showing): 20 squares, by 17.4 (its 11.2 against 23.5). That passes my measure, barely. Flashlight on, same place: 400 squares, by 35.
- The measure is mine. Not a slow machine: the picture is taken with the clock held. Said plainly: the record (out/play.json) in this bundle still holds the side view of 2:08 AM as armour/statue PASS; the front view is in a side file. The record line from in front is the next run and comes with check-12.
- Owner: the Play settings builder (play-09, the hall made rough) and whoever owns the Statue's look. Tie to R79's working bar if you see fit.

FAIL  hides/H12  H12, Campaign tent (Soft cover, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
- Only the part "not black" fails (my measure: 5 in 100 of the whole view brighter than 16 of 255, room dark, the better of two directions). MEASURED 2:13 to 2:17 AM, a night of its own: 3.2 in 100 as the game leaves the view, 2.2 in 100 turned half round; band mean 12.5 and 10.2 of 255.
- NEW on this tree. On 97b60e7 (before play-09), same seed, same way: 6.9 and 8.0 in 100, band 17.3 and 16.9: PASS. So the Armour hall made rough is darker from inside a hiding spot.
- One try so far on this tree; the two longer waits are not run yet. I will say which it was.
- H11, Sentry box (armour): still PASS but thinner: 5.7 and 2.7 in 100 (band 16.0), was 11.2 and 8.9 (band 21.9 and 19.0).

FAIL  hides/H1  H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H2  H2, Under the delivery van (Crouch under, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
- Same as sent at 1:53 AM, measured again on 4e01970: H1 2.6 and 1.0 in 100 (band 12.5); H2 4.7 and 0.9 in 100 (band 13.7). Three tries each on 97b60e7 with 1 s and 2 s more wait gave the same numbers: a real fault by my measure, not a slow machine.

COUNTS
- hides, desktop, the whole kind (in the record, ran on b9240d7, game files 97b60e7, no play-09): 22 pass, 2 fail (H1, H2). On 4e01970 only H1, H2, H11, H12 were run again (a side file, not the record): 1 pass, 3 fail. The whole kind on 4e01970: not run yet.
- dock, desktop (record, 2:04 to 2:08 AM): 4 pass, 0 fail.
  - statue PASS 5.0 m, seen from the side: 191 squares, by 21.3 (its 8.9 against 30.2). Flashlight on 452, by 39.6.
  - lamp PASS 5.0 m: 63, by 38.7 (51.3 against 12.6). On 233, by 45.6.
  - listener PASS 5.0 m: 82, by 22.6 (35.7 against 13.1). On 176, by 47.4.
  - errors PASS.
  - The Statue from in front in the dock: NOT TESTED (2:17 to 2:19 AM). My tool did not get the player stood at 5 m; the pair it took was at 3.82 m (152 squares, by 22.7), which is not the line. My tool's fault, not the game's.
- armour, desktop (new kind, `tools/play-armour.mjs`): by the record 4 pass, 0 fail (2:08 to 2:13 AM, the Statue from the side). With the Statue from in front, which is how the line stands now: 3 pass, 1 fail (statue, above).
  - lamp PASS 5.0 m: 59, by 37.4 (50.8 against 13.5). On 256, by 68.7 at 4.9 m.
  - listener PASS 5.0 m: 47, by 30.6 (43.6 against 13.1). On 219, by 48.
  - errors PASS.
- These are the game's own moving creatures led into the room (Statue by sight from the court, Lamplighter by the flashlight, Listener by a knock), flashlight put out for the picture. They are not the Play settings builder's still figures.

FINDING 1, a knock with no sting (your ruling of 9:54 PM makes it a FAIL; it is not yet a line of `answers`)
- MEASURED: knock at N15, Rack of halberds, at t 30.75 s; player at 10.97, 24.3; Listener in Storage at 22.94, 4.89. The step's list has "hunt starts" for the Listener and NO `sting`.
- 22.8 m in a straight line, 33.1 m by a walk (my own walk on the walking grid). kit/02-SUBJECT.md line 68: "A sting plays when a hunt starts within 30 m."; config `sting` 30.
- For contrast, MEASURED: knock at N1 in the dock, 13.4 m in a straight line: sting and "hunt starts" both in the step of the knock.
- UNKNOWN: which distance the kit means. If straight, this is a fault of the game; if walked, it is right and the kit's words want one more word. Owner: the night builder; the kit's words are yours.

FINDING 2, the Statue's place moves when it should stand
- MEASURED under test-only settings (`statue.chase` and `statue.patrol` set to 0.01): each time the player was put and two steps of the rules passed, the Statue's place changed by 0.58 to 0.62 m in the dock (between 6.25, 7.61 and 6.85, 7.55); 1.23 m then 0.18 m in the Armour hall.
- UNKNOWN whether it shows in play. Owner: the night builder.

MY LINES THAT CHANGED
- dock/statue, armour/statue: the player is now stood by `put` with the clock held (no step of the rules between), the player's live place read from the page, and the Statue is looked at from in front. Runs before 2:04 AM gave NOT TESTED by faults of my tool (three of them, cured one by one).
- hides: a new option `--wait N` for the three tries.
- catch: the tool now hands the game its clock. NOT run yet; its numbers may move once and I will say so.
- sheets: `--from=file`, and a new sheet `rough`.

NOT TESTED
- Quest for dock, armour, hides on this tree. The three stand-ins kind on this tree (its run started at 2:21 AM and is not ended). The whole hides kind on 4e01970. H12's second and third try. The catch tool's new clock. Anything on b1b0989.

PICTURES (looked at three ways each: 480 wide, part by part, brightened four times)
- sheet-armour.jpg: the three in the Armour hall, with the failed front view of the Statue from the 1:55 AM run.
- sheet-rough-hides.jpg: H1, H2, H11, H12 from inside, dark, brightened, and lit.
- sheet-dock.jpg: the three in the dock (side view of the Statue).
- Nobody here can watch video: all of this is single pictures and pairs of pictures.

NEXT, one check at a time: the three stand-ins, dock and armour on quest, the catch clock pair, H12's tries, then the rest of the queue as sent before.

## What the lead did with it

- Saved here at 2:31 AM MT. The bundle and the three sheets are in `out/work/bundles/check-11/`. `git bundle verify`: "is okay". Fetched to `refs/bundles/check-11` (tip 84d753c, cut from 5bf07f2; eight files: `out/play.json`, `tools/play.mjs`, `tools/play-armour.mjs`, `tools/play-catch.mjs`, `tools/play-dock.mjs`, `tools/play-hides.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`).
- Not merged when this was written: the lead's slot was held by the push checks of `rooms-b-01`, `play-10` and `xr-09` (`out/work/checks53.sh`). It is merged with `night-09` after them; the merge, the checks and the push are in `kit/PROGRESS.md`.
- The three sheets had not been looked at by the lead when this was written. They are looked at three ways before they go to Brandon, the Armour hall sheet first, with the status after the thirty-eighth.
- Its failing lines are taken as they stand (STATED by it as MEASURED on its machine, on `desktop`) and are written under "QA results" and "Open items". Requests written from them and passed on: R87 (the Statue from in front in the rough Armour hall, and the view from inside H12, H1 and H2: to the Play settings builder, and to the night builder for the stand-in's own surface), R88 (which distance the sting means: to the night builder; the lead rules when it knows which one the rules use) and R89 (the Statue's place moves when it should stand: to the night builder).
- Brandon is told in the thirty-eighth status in one plain line: by the checker's measure the Statue's stand-in, seen from in front at 5 m in the rough Armour hall with the flashlight off, cannot be made out, which is against his rule that a creature in view can always be seen.
