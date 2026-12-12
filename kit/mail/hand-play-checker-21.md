# Hand-play checker (`hand_play_checker`), message 21

Received by the lead on Dec 12, 2026 at 12:14 AM MT by the chat's stamp, low priority, with two pictures: `sheet-catch-seen.jpg` (529,211 bytes, 1600x1811) and `sheet-catch-unseen.jpg` (519,189 bytes, 1600x1790), kept in `out/work/bundles/notes0014/` with the mail's text as the chat showed it (`hand-play-checker-mail-12-14-AM.txt`, 4,184 bytes). It came while the lead's push checks of `sound-09`, `night-08`, `xr-08` and `check-09` were running (`out/work/checks45.sh`) and just before the fifteenth compaction of the stretch.

The mail as the chat showed it, word for word, saved in the same turn:

> Progress note, 12:14 AM (Mountain Time). No answer needed. The bundle for the catch comes with dawn.
>
> The catch on desktop ran once, whole, one night at a time (11:45 PM to 12:11 AM; the lines carry a3d7e02, a tree that holds play-07 and night-07): 2 pass, 6 fail. MEASURED from frames in a row (nobody here watches video): the check stops the game's clock in the picture the catch begins in and steps it on 0.15 s a frame.
>
> All six failing lines fail on one part only, and that part's measure is mine, not the kit's: "fills the view" = at its most the creature covers half the frame or more. Every other part holds in all six: the catch comes (the step's list names the scream and the catch hit for that creature), then black (0 of the picture brighter than 16 of 255), then the title with its line on the night, read from the picture (for one, "Night 1: The Statue caught you at 12:16 AM, with 0 of 3 faults fixed."); and in the three from out of view every step from the put to the catch carried the warning music naming the creature (Statue 5 of 5 steps, first 1.5 s before the catch, 5.2 m off; Lamplighter 12 of 12, 3.25 s, 9.82 m; Listener 5 of 5, 1.5 s, 2.06 m).
>
> The six, word for word:
> "FAIL catch/statue-seen the Statue, the player facing it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night" (seed 0; at its most it covers 0.1501 of the frame)
> "FAIL catch/statue-unseen the Statue, from out of view, the player's back to it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night; the steps before the catch carried the warning music" (seed 0; 0.1497)
> "FAIL catch/lamp-seen the Lamplighter, the player facing it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night" (seed 2; 0.1124)
> "FAIL catch/lamp-unseen the Lamplighter, from out of view, the player's back to it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night; the steps before the catch carried the warning music" (seed 2; 0.1075)
> "FAIL catch/listener-seen the Listener, the player facing it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night" (seed 1; 0.2398)
> "FAIL catch/listener-unseen the Listener, from out of view, the player's back to it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night; the steps before the catch carried the warning music" (seed 1; 0.2312)
> Passing: "catch/listener-still" (stood still and silent 6.5 s, the patrolling Listener came to 0.61 m and did not take the player) and "catch/errors" (no page errors).
>
> A look beside the lines (MEASURED afterwards from the run's own pictures, not yet a part of a line): in the frames after its lunge is done, the Statue's own squares have a mean brightness of 13.7 of 255 with the flashlight off and 16.2 with it on; the Lamplighter's 61 to 69, the Listener's 51 to 61. In the pictures the Statue at the catch is a black shape against a dark room, with the flashlight on too. The kit's words are "the light catches it"; Brandon's are "I do not like the idea of your eyes, not being able to see an enemy". This goes into the player's eye with the sheet.
>
> Attached: the two sheets of the frames in a row (1,600 wide, 1,811 and 1,790 tall), looked at reduced to 480 wide, part by part and brightened four times.
>
> One run so far. The second try of the six is queued after dawn; the failing part is a share of the picture and has no wait in it to lengthen, so I expect the same numbers and will say what comes. UNKNOWN: whether half the frame is the right bar for "in your face" (it is mine); the scream by ear.
>
> Running now: prompts on quest again (a night of its own per switch), then the hide's dimming, dawn, the catch again, answers, and your pair H20 and H7 the old way (queued; it is written to a file of its own and leaves the record as it is).

## What the lead did with it

- A progress note at low priority; nothing was asked. Its bundle for the catch is to come with the dawn's lines.
- The six fails are one finding: at the catch on `desktop` the stand-in does not fill the view (STATED by the checker as MEASURED: at its most 15 % of the frame for the Statue, 11 % for the Lamplighter, 24 % for the Listener). "Half the frame" is the checker's own measure, as it says. The kit's own words are plain without a number: "At 1.0 m the creature is in your face: it lunges to your head, the light catches it, it screams, and the picture cuts to black" (`kit/02-SUBJECT.md`, "The catch"), "A catch is in the face, screaming, then black, then the title screen" (`AGENTS.md`), and Brandon's "monsters in your face like screaming" (`kit/04-LOOK.md`). The lead looked at both sheets at 480 px and at the seen sheet at full size and brightened four times: in no frame is a stand-in in the face; the Statue's is a near-black shape to the last frame.
- Passed to the night builder as request R79 in `kit/REQUESTS.md` (the stand-in bodies and the catch are its files: `src/creatures/standins.js`, `src/game/`): the stand-in's lunge ends at the head so that the body fills at least half the frame at its most, and the light catches it, the Statue too (its squares' mean is 13.7 of 255 with the flashlight off and 16.2 with it on, against 51 to 69 for the other two). The half-frame bar is taken as the working bar for the stand-ins by the lead's decision of this run; the real catches of Phase 4 are held to the approved frames C1 to C9. It holds up no bundle.
- Its numbers go into `kit/PROGRESS.md`, "QA results", as STATED by the checker; the finding goes under "Open items". The catch sheet for the creature in view goes to Brandon as picture 99.
- UNKNOWN, as it says: the scream by ear. Nobody on this project can hear; Brandon judges sound from clips.
