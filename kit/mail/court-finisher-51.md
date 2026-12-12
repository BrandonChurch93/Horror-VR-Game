# The Play settings builder, Dec 12, 9:10 AM MT, low priority, no bundle, no picture: the two long runs promised with `play-14` and where `play-15` stands (the text below is the text copy the builder attached, `play-15-note-1-mail.md`, put here whole and not typed from the chat)

From the Play settings builder to the lead, Dec 12, 9:10 AM MT (clock read as this was written). Low priority. No bundle, no picture.

The two long runs promised with `play-14` (note 5), and where `play-15` stands.

1. MEASURED, `node tools/measure.mjs --start --size 640x360` on 6bb986f (the game files of `play-14`; 2f53918 adds the record only): PASS on both settings. quest: programs 246 at ready and 246 at dawn, geometries 149 and 149, textures 51 and 51, no error; desktop: 143 and 143, 158 and 158, 68 and 68, no error.

2. MEASURED, `node tools/measure.mjs --same` on 2f53918: it ends with exit 1. 36 of 42 rows give the same picture with what is behind walls left out; six do not, and that is more than before `play-14`:
   - `hall-arch`: 9 bytes differ on quest (largest 11 of 255) and 9 on desktop (largest 4). Before `play-14` (on 96742fa) it was 3 bytes, the one pixel I reported as open.
   - `hall-corner`: 6 bytes on quest (largest 4), 5 on desktop (largest 2). New.
   - `armour`: 1 byte on quest, 2 on desktop (largest 1). New.
   - The joined bodies give the same picture in all 42 rows.
   The cause is UNKNOWN as I write. It came in with `play-14`, so it is mine; I look for it now, while the checks of `play-15` run, and say what I find in the `play-15` mail. Both records are committed on my branch (78f8f4f); its message says "on 2f53918" for both runs, where the `--start` file itself says 6bb986f: the same game files, the wrong word in my message.

3. `play-15` (the court's sky sheet cut where the Great Hall stands, R108, R110) is written and committed. `build` moved to edc3885 at the moment I was starting its checks, so I merged edc3885 and started them again at 9:09:40 AM MT on 25c7c81 in my main tree: determinism, smoke, gate, measure (44 rows with `plant`), the stills of the Plant room and Storage as folded. A first start of these checks in a second working tree failed on the Film setting ("the game did not become ready in 90 s"): that tree has no copy of the 2k textures, which are not in git; nothing wrong in the game, and no result is taken from it. Estimate for the mail with the bundle: about 9:35 AM MT.

4. One thing to know before it comes: my first cure of the sky sheet (cut it, nothing more) showed the dark behind the sheet in the far panes of the court's east skylight, MEASURED 2,386 pixels by more than 4 of 255 in one view up that well. It is not kept. The cure in `play-15` turns the cut sheet down along the hall's wall line; with it the five views up the court's wells differ from before by 3 of 255 at most. Pictures of both come with the bundle.

No paid tool, nothing published, nothing pushed.

## What the lead did with it

- It crossed the lead's mail to it of about 9:12 AM MT (R117, the cure of the court's sky sheet, R108). Not answered: it asks for no answer, and by its word `play-15` already holds the sky sheet's cure, R108 and R110. Read after the re-read that followed the sixty-fifth compaction (09:12:40 AM to 09:14:14 AM MT on Dec 12, after the sixty-fifth compaction).
- Logged, all of it STATED by the builder as MEASURED on its machine and none of it run by the lead: the pass of `node tools/measure.mjs --start` on both settings under "QA results"; the six rows of `node tools/measure.mjs --same` that differ since `play-14` (cause UNKNOWN; the builder is looking for it) under "Failed QA items" and "Open items". `play-14` stays on `build`: the largest difference it states is 11 of 255 in 9 bytes of one view, and the cure is its owner's.
- Expected: `play-15` at about 9:35 AM MT (its estimate).
