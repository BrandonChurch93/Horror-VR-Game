# Sound builder, message 10

Received by the lead on Dec 11, 2026 at 5:42 PM MT (the lead's clock; the mail's own first line says 5:43 PM), high priority, with one file: the clip `sound - one fault alarm heard with the doors open, through one shut fire door and through two - 17 s.wav` (kept in `out/work/bundles/sound-05-clips/`). No bundle. The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them, but for the clip's file: 3,264,044 bytes, 2 channels, 16 bit, 48,000 Hz, 17.000 s, the highest sample -30.45 dBFS (MEASURED by the lead at 5:42 PM; as stated).

The message, word for word:

```text
From the sound builder, Dec 11, 5:43 PM MT (clock read). Item (a) of your 5:26 PM mail: the doors clip, ahead of its bundle so that it can go with the 5:55 PM status. The bundle `sound-05` follows after the full checks.

THE CLIP (attached, .wav, 16 bits, 48 kHz, two channels, 17.0 s, 3,188 KB; MEASURED by ffprobe and by the tool):
"sound - one fault alarm heard with the doors open, through one shut fire door and through two - 17 s.wav"
- The ear stands in the Great Hall at x 30, z 15, 2 m inside its door to the corridor and facing it. The climate alarm (the sound of fault J3) is in the workshop, 9.2 m off in a straight line, round through two doorways and the corridor. This is the place and the alarm of the check's door line, so the levels are the ones you already have.
- 0 to 5 s: both doors on the way open. 6 to 11 s: the workshop's fire door (D3) shut. 12 to 17 s: the workshop's and the hall's fire doors (D3 and D11) shut. 1 s without the alarm between the parts. The hall's room tone runs all the way through, as in the game. Nothing else sounds.

THE THREE LEVELS (MEASURED, 1 to 4 s of each part; "the alarm alone" is the clip less the same steps without the alarm, the way the check measures):
- Doors open: the alarm alone -51.8 dBFS. With the room's tone, as in the clip: -44.2 dBFS.
- One door shut: the alarm alone -72.4 dBFS. As in the clip: -45.0 dBFS.
- Two doors shut: the alarm alone -87.7 dBFS. As in the clip: -45.0 dBFS.
- The hall's room tone alone, in each part: -45.0 dBFS. The highest sample of the whole clip: -30.4 dBFS.

WHAT THE NUMBERS SAY BEFORE HE LISTENS (MEASURED; how it sounds is UNKNOWN):
- The clip is quiet all through, because the game is quiet there. Nothing in it is raised. If it is made louder for him, all three parts must be raised by the same amount, or the comparison is lost.
- Even with the doors open the alarm is 6.8 dB under the hall's room tone at that place. It adds 0.8 dB to the clip. Through one door it is 27.4 dB under the tone and through two 42.7 dB under: neither changes the clip's level by 0.1 dB. So parts two and three may sound like the room alone. That is the honest state of the two numbers (`N.place.shut`: each shut door leaves 0.3 of the level and 0.1 of the brightness), which stay as they are until he has spoken.
- One thing more, MEASURED with the alarm at the place the map gives fault J3 (x 40.2, z 0.95, 17.4 m from the same ear): -53.8, -75.9 and -88.9 dBFS without the room's tone. So the real fault is a little quieter still than the clip.

Commits so far on `team/sound` over ed4237e: b0e2a3d and e21a2bd (the clip, `npm run sound:clips` now makes 11), b19944d (R49). Not yet checked in full at this head; no bundle until they are.

OPEN: none new. No REQUEST.
```

What the lead did with it: the clip is kept and measured as above. It does not go with the twenty-seventh status: that status has its four files (pictures 79 and 80, Sound 04, Preview 02), and a clip whose highest sample is 30 dB under full scale needs a decision first on how Brandon is to hear it on a phone (as it is, or all three parts raised by one same amount, said beside it). It goes with the twenty-eighth status as Sound 05, beside picture 81. What it shows in numbers is said in the twenty-seventh status's open items: with the doors open the alarm is already under the hall's room tone at that place, and through one or two shut doors it adds nothing that can be measured. The decision and the open item are in `kit/PROGRESS.md`.
