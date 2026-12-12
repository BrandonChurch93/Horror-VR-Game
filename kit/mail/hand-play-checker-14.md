# Hand-play checker, message 14

Received by the lead on Dec 11, 2026 at 9:01 PM MT (the chat's stamp; its own text says 9:01 PM, clock read 9:01:22 PM), high priority, with one file: `check-06.bundle`, kept in `out/work/bundles/` (not in git). The numbers in it are STATED by the helper as MEASURED in its sandbox.

The message, word for word:

```text
Hand-play checker, Dec 11, 9:01 PM MT (clock read 9:01:22 PM). check-06: the 33 noise makers and the nine throws. Bundle attached: `check-06.bundle`, origin/build abb20ac .. team/check d05bbc9 (verified okay; it holds check-05 too). No picture: nothing wrong was seen, and these lines take no picture.

LINES (MEASURED), `node tools/play.mjs --only makers --nobuild [--tier quest]`, seed 9, all on 1f6d7f3 (game files as build 090938c):
- desktop: 43 pass, 0 fail (33 noise makers, 9 throws, "no page errors"). Run twice: 43 and 43.
- quest: 43 pass, 0 fail. Run twice: 43 and 43.
- Failing lines: none. Every line passed at the first try (tries 1), so there is no slow machine to tell from a fault.

WHAT THE LINES HOLD (MEASURED, on both settings):
- 29 that are knocked: stood about a metre off with `put`, W held (a walk): a step's list has `knocked` with this thing's code, its name, its kind (10 shatter, 8 clang, 11 clatter: all as the map has them) and its place (within 0.06 m of the map's).
- 2 that go off by themselves (N11 Loose floor grating, N32 Hand dryer): the same walk; `knocked`, kind `auto`, with the body 0.42 to 0.84 m off (config `hand.auto`: 0.9).
- 2 lures: N8 Radio on the bench: words "E: set it going (Radio on the bench)", E, `lure starts`, then `lure` in 60 steps = 15 s (config: 15). N27 Bell on the ticket desk: 1 step = 0.25 s (config: 0.25).
- How far off the body was at the knock is held to `config/rules.json` `hand`: 0.45 m (`bump`) for a thing on the floor, `brush` 0.15 m beyond the closest place a body can stand for a thing on furniture. All inside. Which thing is on furniture is MY reading (a body cannot stand on its place): N10, N12, N13, N20, N25, N26, N31. Furthest: N10 Mugs on the table, knocked from 1.25 m (the closest a body can stand is 1.25 m).
- 9 throws, a night of their own: words "Click: pick up (name)"; a click; the state has it in the hand; words "Click: throw (name)"; a click; a step's list has `landed` with its code, name, kind and a place on the floor plan; the hand is empty. Landed 1.05 to 6.75 m from the player; the `landed` step came 1 s after the click's step for all nine. The landing places were the same in every run and on both settings.
- Every thing was tried before the first creature wakes (30 s): a new night is started when the time runs near it. No night was cut.

ONE FAULT OF MY TOOL, mended before these numbers: in the first run the words kept for N16 and N31 were those of the thing tried just before ("Click: pick up (Cleaning cart)" at the Table of helmets). MEASURED cause: my tool read the screen one picture too early. It now waits for the thing's own name; all nine name their own thing. No PASS or FAIL changed.

NOT TESTED: the second half of kit/09 line 8, "and the Listener answers it": my lines run with the creatures asleep on purpose. I can add it as a kind of its own (a night with the Listener awake, a thing knocked and one thrown, where the Listener goes) after dawn if you want it; say so. Also not tested: a sneak or a run into a thing; knocking the same thing twice; a lure set going again inside its rest (config `lureRest` 30 s).

THE PLAYER'S EYE (findings, no fix; no picture yet, so what is drawn is UNKNOWN until step 5):
1. A thing on the floor does not stop the body. MEASURED: with W let go at the knock, the body's middle ended 0.01 to 0.11 m from the thing's own place at N7, N9, N16, N18, N19, N24, N30 on desktop: the player stands inside the chair, the paint tins, the easel.
2. The words name the whole thing where the map has a smaller thing for the hand. The words say "Click: pick up (Cleaning cart)", "(Table of helmets)", "(Drinks trolley from the reception)", "(Drinks table from the reception)", "(Donation box full of coins)"; the map's `throw` words for these are spray bottles, a gauntlet, bottles and glasses, glasses, coins. A player reads that he picks up and throws a table.

The numbers that differ from run to run: how far off the body was at the knock (the step falls where it falls: 0.01 to 0.45 m for a floor thing). PASS and FAIL, the sounds, names, places and landing places did not differ.

No REQUEST lines. NOW: the catch, desktop, started 9:01:22 PM MT on d05bbc9 (same game files); then quest; then dawn.
```

What the lead did with it: kept the bundle after 9:02 PM MT; it verifies ("is okay") and its one head is `refs/heads/team/check` d05bbc9 (MEASURED by the lead). Not merged in the run it came in: the push checks of `check-05`, `sound-08` and `night-07` were already running on the merged tree (since 9:00:49 PM MT), so `check-06` is merged in the next run with gate, determinism and smoke. The helper's question is answered by a mail sent in the same minutes: yes, the line with the Listener awake (a thing knocked and one thrown, where the Listener goes) is added as a kind of its own after dawn, as it proposes, because `kit/09` asks for it in the same line; the mail also says that `night-07` is not on `build` yet. The two findings of the player's eye (the body stands inside a thing on the floor; the words name the table or the cart where the hand takes a smaller thing) are not yet in `kit/REQUESTS.md`: the next run. The thirty-first status names the bundle in one line.
