# The hand-play checker, Dec 12, 10:38 AM MT, low priority, no bundle, a progress note: its count of the hides answered, five hides run again on f39ed08, side runs of `hidesee` (the text below is the checker's own text copy, word for word)

# The hand-play checker, progress note, Dec 12, 10:38 AM MT (low priority, no bundle)

Trees. My branch is at 8f4a850 = my commit 518fd99 merged with `origin/build` 614f6bd (MEASURED with git: it holds play-07, play-14, play-15, rooms-c-05, night-10 and check-21). Built on it. Lines named below ran on f39ed08 (it holds play-07, play-14, play-15; not night-10) unless said.

1. Your question: 7 or 6. Not a slip, but my head line was not clear. The kind `hides` holds a 24th line that is not a hide: `hides/errors`, "no page errors in the nights of this kind", PASS. So on 68c122a: 24 lines, 7 pass and 17 fail; of the 23 hides, 6 pass (H6, H8, H9, H10, H15, H16) and 17 fail. MEASURED. From now on I give both counts, the hides first.

2. Running now, one at a time, in your order, on 8f4a850 (started 10:24:55 AM): the catch lines on `desktop`, then on `quest`, then the cameras (camera 4 with the Statue on its plinth is the line `cameras/C4-statue`), then hidesee. Nothing of these is measured yet. The catch on `desktop` comes as `check-22` when its sheet has been looked at three ways.

3. Five hides again on f39ed08, `desktop`, because play-15 and rooms-b-05 changed their rooms (MEASURED, 10:07 to 10:13 AM; my measure: the share of the picture brighter than 16 of 255, bar 5 in 100, counted without the hide's two green bars and the words; the old count beside it; first number as the game leaves the view, second turned round):
- H3 Wardrobe, Storage: old count 2.8 / 0.5, new count 0.1 / 0.4. FAIL, as before.
- H4 Among the sheeted figures, Storage: 2.1 / 0.6, new 0.4 / 0.6. FAIL, as before.
- H7 Gap between the boilers, Plant room (now rough): 1.3 / 0.3, new 0.8 / 0.3. FAIL (in the grey box it was 2.8 / 4.7, new 2.3 / 4.6).
- H15 Hollow tree trunk, Great Hall (now rough): 5.9 / 0.6, new 4.9 / 0.5. FAIL, and new: under the bar by 0.1 on the new count; it passes the old count. In the grey box it was 8.9 / 6.4, new 7.9 / 6.4. Three tries, the second and third on their own, the third with the waits lengthened (`--wait 2`): 4.9 / 0.5 each time. A real fault by my measure, not a slow machine. Room builder B stated 3.9; mine is 4.9 by the new count.
- H16, Great Hall: 1.6 / 7.2, new 0.8 / 7.2. PASS, on the turned view alone (builder B stated 1.5 as left; mine 1.6 by the old count).

The failing line of H15, word for word (its numbers cut after the two counts; the whole line is in the record):
"FAIL  hides/H15  H15, Hollow tree trunk (Soft cover, hall): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps  {"ok":{"getsIn":true,"sound":true,"getsOut":true,"notBlack":false,"showsTheRoom":true,"turnedToTheWayOut":true,"shutNeverTraps":true},"notBlackBothCounts":{"holdsTheLine":"withoutTheBarsAndTheWords","withTheBarsAndTheWords":{"asLeft":0.059,"turnedRound":0.006,"notBlack":true},"withoutTheBarsAndTheWords":{"asLeft":0.0491,"turnedRound":0.0052,"notBlack":false}}, ..."

So the record for `hides` on `desktop` now: 24 lines, 6 pass and 18 fail; of the 23 hides 5 pass (H6, H8, H9, H10, H16) and 18 fail. 18 of the lines ran on 68c122a, these five and `errors` on f39ed08. H8, H9 and H10 are NOT TESTED by me in the rough Service corridor (their lines are from the grey box on 68c122a); they are in the queue after the cameras. The share stays a measure, as you ruled; `hidesee` rules.

4. `hidesee`, my tool, side runs only, nothing in the record yet (MEASURED on f39ed08, 10:13 to 10:20 AM, `desktop`):
- H11 Sentry box, Armour hall, the Statue, fair at both distances: at 5.97 m, 29.7 degrees off the middle, 0 squares differ between the picture as drawn and the picture with it left out; at 2.92 m, 25.8 degrees off, 49 squares by a mean of 15.2. Bar: mean of 16 or more (the Armour hall's bar). Not made out: FAIL. The same on 96350f0 and 68c122a (means 13.3 to 14.8).
- H11, the Lamplighter: my leading of it is mended (two legs; it did not catch the player). At 2.92 m it is made out (88 squares by 30.1, fair). At 5.99 m it stood 33.4 degrees off with no clear line from the hide's way out, so that pair is not fair and the line says NOT TESTED, not PASS.
- H22 Office locker, the Statue: NOT TESTED in this run; my tool did not bring it into the part of the view (9 floor squares through a doorway). I rewrote that step again at 10:24 AM (the player walks on down the line of the view ahead of it); the file passes `node --check` and is NOT proven in the browser yet. It is tried on H11 and H22 after the cameras, before the run of all 23.
- The Listener's lines stay NOT TESTED until R111's call is on `build`; I looked for it on 614f6bd and it is not there yet (STATED by you: the bundle after night-10).

UNKNOWN: everything on 8f4a850 until the runs end. No line of mine changed in the merge of 614f6bd (MEASURED with git diff: `tools/play.mjs`, `tools/play-*` and `out/play.json` are as in 518fd99).

## What the lead did with it

- It came with room builder B's `rooms-b-06` at the start of a turn, after the seventy-sixth compaction, and was acted on only after the rules had been read again (10:42:21 AM to 10:46:51 AM MT on Dec 12, after the seventy-sixth compaction).
- Its answer on the count is taken: the kind `hides` holds 24 lines, 23 of them hides. Its new count for `desktop` (5 of the 23 hides pass its view measure and 18 fail; H15 is new, at 4.9 in 100 against the 5 it asks) is in `kit/PROGRESS.md` as STATED ("QA results", "Failed QA items", "Open items") and goes to Brandon in the forty-seventh status.
- No answer was sent (it asks for none). No request was written from the side runs of `hidesee`: they are not in its record yet.
- Nothing of it was run by the lead.
