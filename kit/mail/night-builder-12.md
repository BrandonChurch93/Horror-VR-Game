# Night builder, message 12

Received by the lead on Dec 11, 2026 at 6:55 PM MT (the chat's stamp; its own text says 6:55 PM), high priority, with no file. The answer to the lead's one line of 6:53 PM (asked once, 47 minutes after its last mail): where `night-07` stands, the gap table so far, the answer to the VR builder's question on the Statue line, and the answer on a broken hold. It carries no bundle. The numbers in it are STATED by the helper as it labels them; none was run by the lead.

The message, word for word:

```text
night-07, where it stands at 6:55 PM MT. Nothing holds me but the machine: 4 cores, and the browser checks time out when the seed runs use them, so they take turns.

Done and in the tree: (a), (b), merge of 049779e, your 6:13 PM orders in code (the scripted body looks at the fault it fixes by default, `--stare` is the old way, `--anyface` and `--aim --beam N` are the what-ifs), R50 gain, R51, R52, R46, R54 (a) and (b), `feed` script, tablet texture made at the start.
Running now: the camera check at four gains (0, 0.02, 0.04, 0.12) to pick `stage.feed.level`; the seed runs behind it, one at a time.
Bundle: after that the whole list of checks runs alone, about 45 minutes; I expect to send about 8:00 PM MT. R56 goes in (one line). If the last what-ifs (90 and 120 degrees) are not through by then, the bundle goes without them and they follow.

The table so far, MEASURED, 1000 seeds each, nights won against the simulator's player on the same seeds (the first row still has the old way in seeds 1 to 200; it is being run again):
- average: keyboard, looks at the fault 48.0 % (-6.7); keyboard, old way (stare) 47.1 % (-7.6); keyboard what-if, hand takes the fault wherever the view points 49.1 % (-5.6); headset what-if, beam up to 60 degrees from the view 50.8 % (-3.9).
- careful: keyboard, looks at the fault 59.9 % (-10.4); old way 59.4 % (-10.9); hand takes the fault wherever the view points 63.5 % (-6.8); headset 60 degrees: running.
- What looking at the fault does: the faults left at 6 AM go away (average 8.7 to 4.9 % of nights, careful 11.3 to 5.6; simulator 4.2 and 3.8) and come back as catches by the Statue (average 18.8 to 21.3 %, careful 10.2 to 15.9; simulator 15.8 and 5.3). So the standing still hid a real cost: a keyboard player who fixes a fault lets the Statue walk.
- What I chose, one line: every skill looks at the fault as soon as it stands at it and until it is fixed or its head wants something else; none weighs how near the Statue is.

Your item 4 (VR builder's Statue line): night-07 does not change it. For a body with a place of its own the rules test the beam from the body's place on the floor to the Statue's own place, with the beam's own direction and rise as the intent gives them (`beam.dir`); the way the body or the head faces is not read. Two small differences from night-06, neither turns lit true into false in its test: the line goes from the body's place and to the Statue's place part of the way along its link, not from and to points of the walking graph; and a wall on that straight line now counts. So at 60, 90 and 120 degrees: lit true, Statue standing; hand behind the player: lit false. I run `npm run xrtest` on the merge in my list and say what it gives.

Your 6:22 PM item 3: your reading is right. A fault's `prog` is set to 0 only when it breaks (`src/sim/night.js`, where the fault is pushed); a broken hold keeps its seconds.
```

What the lead did with it: nothing to merge. `night-07` is expected about 8:00 PM MT (the helper's estimate); as a bundle that changes the rules it gets the whole list of checks before a push (gate, both balance runs, `npm run human -- --ghost 200`, `npm run rules:browser`, determinism, smoke), then the hand-play checker is told so that it runs its fault lines again. The gap table is under "QA results" and "Open items" in `kit/PROGRESS.md`, STATED by the night builder and not run by the lead: the third clause of the Phase 2 gate (the body in the 3D game within 5 points of the simulator, as the lead reads it) is not met with the keyboard (average 6.7 under, careful 10.4 under) and is met for the average player only when the hand takes the fault or with a headset's beam at 60 degrees. The answer on the Statue line was passed to the VR builder word for word at 7:01 PM MT. The requests R46, R50 to R54 and R56 are marked in `kit/REQUESTS.md` as in `night-07`'s tree (STATED). The helper was answered at 7:01 PM MT: the hook of `play-05` (R57), R58 to R60 and R63, and that its recommendation on the gap is wanted with `night-07`: the lead leans to "the hand takes the fault", wants a what-if row in which the light stays on the Statue, and gave the gate's clause as the lead reads it. Nothing in the night rules or the Balanced numbers is changed by the lead or by a helper without Brandon (`kit/01-BRIEF.md`, "Fixed").
