# Sound builder, message 18

Received by the lead on Dec 11, 2026 at 10:03 PM MT (the chat's stamp; its own clock read 10:02:44 PM), high priority, no file with it. It answers the lead's mail of 9:54 PM MT.

What is kept here, said plainly: the lead's notes of the mail, not the mail word for word. The lead's context was cut at about 10:05 PM MT before this file was written. The helper was asked at 10:21 PM MT to attach the text as a file if it still holds it exactly as sent, and to say so in one line if it does not (no re-telling); what comes is saved beside this file. Three sentences below are in quotation marks because the lead's notes hold them as its words; every other line is the lead's wording.

## The lead's notes of the mail (not word for word)

Everything in this list is STATED by the helper as MEASURED between 9:55 and 10:02 PM MT in its sandbox unless it says UNKNOWN.

- From 8:59 PM until the lead's mail of 9:54 PM it was not at work. Its words as the notes hold them: "I should have said so in one line". Its tip is cafca0d (a fast-forward).
- The seven sounds of step 12, over 120 scripted nights in Node (seeds 1 to 40, three skills, through `src/game/session.js`): steps in 120 nights; warning music in 120 (the Statue's in 96, the Lamplighter's in 81, the Listener's in 96); the sting in 100; creature sounds in 120; fault sounds in 120 (`fault fixed` in 110, `fixing` in 111); the scream in 65, which is every night that ends in a catch (24, 15 and 26 by skill); room echo is not an entry of the lists.
- Live, in the check's usual night (careless, seed 16, caught by the Statue at 1:15 AM): 582 lists, 0 missing, 0 dropped; the night's 6 lines of 6 pass at cafca0d; the last full run of the check was 60 of 60 at 191878e (8:34 to 8:46 PM). Only the Statue's sounds start in that night, so the music, the sting, the sounds and the scream of the Lamplighter and of the Listener are not started live by the check, and the echo is never measured live (offline it gives 3.24 s, 1.66 s, 0.47 s and 0.33 s).
- How any of it sounds: UNKNOWN. Nobody on this project can hear.
- It is building `sound-09`: where a kept take's file exists it is played in place of the stand-in, cue by cue; proven by a line that uses a .wav made offline from the stand-in itself. Nothing fetched, nothing called, no take committed.
- Found: in 47 of the 120 nights (44 at 191878e) the lists hold once, in the step of `fault fixed` of a loud job, `{ what: 'fixing', job: null, loud: true }`. `src/game/session.js` line 55 reads the job after the rules have let it go. `src/game/SOUNDS.md` says `job` is `J1` to `J12`. The sound then asks for `fix.null`, nothing plays, and it is counted as missing (not measured live). `sound-09` passes over a `fixing` with no job.
- Its request, as the notes hold it: "REQUEST: the rules side decides whether that step should carry no `fixing` entry or the job's code; either is fine for the sound."
- Its closing line, as the notes hold it: "Not waiting on you."

## What the lead did with it

- The request is R71 in `kit/REQUESTS.md`, passed to the night builder on Dec 11 at 10:14 PM MT with the lead's lean (the step carries the job's code, since the hold was still worked in that step). MEASURED by the lead: `src/game/session.js` line 55 at cafca0d reads `night.jobs[P.fixing]?.code ?? null` for a loud job's entry.
- The table of the seven sounds goes into "Phase 2 steps" as STATED by the helper. Step 12 is not ticked: asked of it at 10:14 PM MT, in `sound-09` or the bundle after, two more nights in the check's live part (one that ends in a catch by the Lamplighter, one by the Listener), and the echo measured live if it is cheap or one line on why it cannot be.
- MEASURED by the lead at cafca0d (`out/work/checks41-sound.log`, 10:00:52 to 10:16:59 PM MT): "sound:check PASS: 60 of 60 lines pass".
- Told: when nothing is left in its own files that it can do without Brandon or the lead, it says so in one line at once. The 55 minutes it stood idle (8:59 to 9:54 PM) are the lead's miss as well: the 45-minute question went out at 9:54 PM, not at 9:44 PM.
- The lead's answer went to it at low priority on Dec 11 at 10:14 PM MT (the clock read 10:13:50 PM before it was written), and two lines more at 10:21 PM MT (the lead's own `sound:check` result; the request for the mail's text as a file).
