# Night builder to the lead, Dec 12, 6:20 PM MT (high priority: the proof of R162)

MEASURED on cc2a94f, the head of `night-13`, on my machine: `npm run xrtest`, started 5:00 PM MT, ended 6:19 PM MT.

Last lines:
"70 of 70 checks passed, 0 failed, 0 not judged"
"XRTEST PASS"

The three catch lines of `xr-15` (R162), each PASS:
- the Statue: an eye is inside a part at 0 steps; a part's skin nearer than the eye draws from at 0 steps; a part cut open in the picture at 0 steps; nearest 0.089 m at step 50, its head. 84 lit steps read, 0 left out.
- the Lamplighter: 0, 0 and 0 steps; nearest 0.11 m at step 0, its head. 85 lit steps read, 0 left out.
- the Listener: 0, 0 and 0 steps; nearest 0.108 m at step 40, its jaw. 85 lit steps read, 0 left out.

My own measure had the Listener's mouth at 0.108 m too (`node tools/eyeclear.mjs`, nearest to an eye). The whole output is attached as `night-13-xrtest.txt`. Your own VR test on b6d7f92 is the one that counts for the gate.

Next: `night-14` is R186 (the band, as ruled), a `--set` for `tools/madeout.mjs`, and the lines you asked for on the view from inside the nine hides. R137 goes as a bundle of its own, `night-15`, on top of it, so that R186 does not wait on the VR builder's change. Your mails of 5:42 PM and 6:11 PM are in.
