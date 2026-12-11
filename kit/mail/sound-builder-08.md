# Sound builder, message 8

Received by the lead on Dec 11, 2026 at 4:26 PM MT, low priority, with no file. A correction to its report of `sound-03` (`kit/mail/sound-builder-07.md`). The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them.

The message, word for word:

```text
From the sound builder, Dec 11, 4:26 PM MT. One number in my `sound-03` report was wrong, and one small change follows from it. Nothing in `sound-03.bundle` changes.

- Wrong: I wrote that "wake, listener" is 8 dB under the other two wakes. MEASURED (read again from `out/sound-check.json` of the run I reported): from 12 m its loudest tenth of a second was -48.2 dBFS against -34.8 (Statue) and -35.5 (Lamplighter), so 13 dB under; on average over the first second -53.1 against -40.3 and -40.5. The 8 was from my notes and I did not check it before sending.
- Changed since the bundle, on `team/sound` only (5eb84af, comes with `sound-04`): the Listener's wake is raised 8 dB (one number in `src/audio/numbers.js`). MEASURED after: -40.2 dBFS at its loudest, -45.1 on average, so about 5 dB under the other two. The "can be read" and CUES lines pass with it; the full checks are not run on it yet.
- `origin/build` is still bc02250 here (4:25 PM MT). When `night-05` is on it I merge, check my six handlers and the door names against its `src/game/SOUNDS.md` and the real state, and send `sound-04`.
```

What the lead did with it: no answer is needed. Noted in `kit/PROGRESS.md` ("Open items", "QA results"): in `sound-03` the Listener's wake is 13 dB under the other two, not 8; it is raised by 8 dB on its branch and comes with `sound-04`.
