# R405 B on clean build: the handoff in the headset's hands, before and after

VR builder, for the lead's mail 830 (Dec 17). Written 7:50 AM MT.
Labels: MEASURED (the emulated Meta Quest 3, iwer 2.9.2, the built game), READ, WORKED OUT, STATED, UNKNOWN.

## The short of it

No conflict and no material failure. With the same XR and the same tool on both:

- **Base, build ac43bfc2:** let go exactly at the handoff with no work on the second part, the second part then moves
  by itself: J3's dial 7.1053 degrees, J7's key 8.1818, J8's latch 13.6364. These are Night's three numbers to the last
  place. Kept as the baseline.
- **B, 2a7f302e:** the second part stays exactly where it stood when the fault broke, in every picture read.
- **Both, either hand:** the hand then takes the second part where the night has it (0 mm apart) and the fault is fixed
  in exactly the seconds the rules still wanted.

## What was run

| | |
|---|---|
| Base | origin/build ac43bfc2727841fb4ae84d0de4a0d69542e8fb21, built script 1,345,460 B |
| B | 2a7f302e356cb5a90ca65a22dbb3ea56f1ed407a (Night's bundle, verified, fetched to a helper ref; never on team/xr), built script 1,345,737 B |
| XR | the build's own `src/xr/` on both: `git diff ac43bfc2 2a7f302e -- src/xr` is empty (MEASURED in the job). No XR gameplay file touched |
| Tool | a new small one of mine, `tools/xrturn.mjs` (attached, 23,022 B, SHA-256 090b08f1…40f0). The same file on both. In no branch yet |
| Faults | J3, J7, J8: the room's own two parts each |
| Hands | each run twice: the left controller fixes; the right controller fixes (`?xrlight=left`) |
| Night | seed 1, every fault told to break in the first seconds, no creature awake (as `xrfix` does) |
| Pictures | 3 body steps a picture for the four whole runs; J7 once more on each at 1 step a picture |
| Where | worktree wt11, detached checkouts, one lane job at a time: n13 (387 s), n14 (1,797 s). wt11 is back on wip/xr-64-closed-return, clean |

Why a new tool: READ in `tools/xrfix.mjs`, its line 2 lets go at three quarters of the first part, or half a second
into J3's dial. It never lets go exactly at the handoff, so it cannot show this.

What the tool does, per fault: the emulated hand works the first part until the rules have counted exactly the end of its
share, lets go in the next picture, and nothing is done for 2 seconds. The night's parts are read after every picture
(`window.__game.things().grips`). Then the hand takes the second part and works it to the end.

The bar of the line "the second part has not moved" is the plain one: it stands where it stood when the fault broke
(within 0.000001 of its unit). It is the same on both. It was not set to fit either build.

## Lines

| Run | Lines | Seconds |
|---|---|---|
| Base, left hand fixes | 12 of 15, FAIL | 350 |
| Base, right hand fixes | 12 of 15, FAIL | 348 |
| B, left hand fixes | 15 of 15, PASS | 352 |
| B, right hand fixes | 15 of 15, PASS | 354 |
| Base, J7 at 1 step, left | 4 of 5, FAIL | 384 |
| B, J7 at 1 step, left | 5 of 5, PASS | 388 |

The three lines that fail on the base are the same line for each fault: "the second part has not moved before any work
of its own". The other four lines of each fault pass on both. No error on the page in any run.

## The handoff, zero work on the second part (MEASURED; both hands gave the same)

Counted work at the picture of the count, when the hand let go, and 2 s later: 3 / 3 / 3 s (J3), 1.5 / 1.5 / 1.5 s (J7),
2 / 2 / 2 s (J8), on both builds. Pictures in those 2 s in which the hand's doing counted: 0. Pictures in which the second
part was held, from the first touch on: 0.

| Fault | Second part | Stood at | Base, 2 s after let-go | B, 2 s after let-go | Worked out: before R405 / R405 |
|---|---|---|---|---|---|
| J3 | climate_dial | -90 degrees | -82.8947 (7.1053 on, 7.89 % of its way) | -90 | 7.89 % / 0 % |
| J7 | case_key | 0 degrees | 8.1818 (9.09 %) | 0 | 9.09 % / 0 % |
| J8 | window_latch | -75 degrees | -61.3636 (13.6364 on, 18.18 %) | -75 | 18.18 % / 0 % |

The first part, as a share of its way: at the picture of the count / one picture later, the hand open / 2 s later.

| Fault | First part | Base | B |
|---|---|---|---|
| J3 | climate_reset (goes back by itself) | 96.49 / 98.25 / 0 % | 91.67 / 93.33 / 0 % |
| J7 | case_door | 90.91 / 94.55 / 100 % | 83.33 / 86.67 / 100 % |
| J8 | window_leaf | 95.45 / 98.18 / 100 % | 87.5 / 90 / 100 % |

The hand's place for the second part against the night's, 2 s after let-go: 0 mm, every run.

## J7 at one body step a picture: what moves after the hand has let go

| Pictures after let-go | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Base, door % | 92.1 | 93.3 | 94.5 | 95.8 | 97 | 98.2 | 99.4 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 |
| Base, key degrees | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.55 | 1.64 | 2.73 | 3.82 | 4.91 | 6 | 7.09 | 8.18 | 8.18 |
| B, door % | 84.4 | 85.6 | 86.7 | 87.8 | 88.9 | 90 | 91.1 | 92.2 | 93.3 | 94.4 | 95.6 | 96.7 | 97.8 | 98.9 | 100 | 100 |
| B, key degrees | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

So on the base the key turns by itself for 8 pictures with no hand on it. On B only the door finishes the quarter second
that was counted last, and the key waits.

## Then complete (MEASURED; both hands gave the same)

| Fault | Second part taken at (base / B) | Fixed after (base / B) | Rules still wanted | Ends at | Went back | Most in one picture of 3 steps (base / B) |
|---|---|---|---|---|---|---|
| J3 | -82.8947 / -90 | 2 s / 2 s | 2 s | 0 degrees, 100 % | never | 2.632 % / 2.857 % |
| J7 | 8.1818 / 0 | 1.5 s / 1.5 s | 1.5 s | 90 degrees, 100 % | never | 3.636 % / 4 % |
| J8 | -61.3636 / -75 | 1 s / 1 s | 1 s | 0 degrees, 100 % | never | 5.455 % / 6.667 % |

- B's pace is exactly an even pace over the part's own way (2.857, 4 and 6.667 % worked out). The base's is exactly an
  even pace over the stretched fix (2.632, 3.636, 5.455 %).
- On both, the second part first moved 2 pictures after the touch (12 at one step a picture), with the rules at the next
  quarter second. That wait is the same before and after.
- A second after the fix the first part stood at 100 % (J3's reset at 0: it goes back by itself).

## Every picture against every picture

| Compared | J3 | J7 | J8 |
|---|---|---|---|
| Base: left hand against right | 157 same, 0 differ | 118 same, 0 differ | 118 same, 0 differ |
| B: left hand against right | 157 same, 0 differ | 118 same, 0 differ | 118 same, 0 differ |
| Left hand: base against B | 25 same, 132 differ | 26 same, 92 differ | 26 same, 92 differ |
| Right hand: base against B | 25 same, 132 differ | 26 same, 92 differ | 26 same, 92 differ |

The hand makes no difference at all. The build makes the whole difference; the most a part differs is 7.1053, 8.1818
and 13.6364 degrees.

## Three things to know, none a failure

1. **The second part is quicker on B.** MEASURED from the pace above: J8's latch goes 100 degrees a second on B (82 on
   the base), J7's key 72 (65), J3's dial 51 (47). The emulated wrist kept up and the fix took the rules' own seconds.
   Whether a real wrist finds 75 degrees in three quarters of a second easy is UNKNOWN until a headset.
2. **Let go exactly at the handoff, the first part travels further by itself on B.** WORKED OUT from the measured
   shares and the record's grips: J7's door handle 8.4 cm after the hand opened (4.6 cm on the base), J8's leaf pull
   8.1 cm (2.9 cm). It is the last counted quarter second drawn out, as Night's comment says. Not judged.
3. **`xrfix` line 2 will fail on B until its own sum follows R405.** WORKED OUT, not run. Its worked-out pose still uses
   the stretched fix. Where it lets go: J7's door at 1 s, 72.73 % by the tool against 66.67 % on B; J8's leaf at 1 s,
   54.55 against 50 %; J3's dial at 3.5 s, -59.2105 against -64.2857 degrees. That is my open item from mail 579. It is
   a change to the tool's arithmetic only (`tools/xrfix.mjs`, mine): the old sum on a build before R405, the new on one
   after, both written in the line. I have not made it: mails 534 to 564 say not to weaken xrfix, so it waits for the
   lead's word.

## J9

Not checked. READ: `data/rooms.json` on ac43bfc2 has no line of parts for J9. The only tree here that has one is Play's
fixture (helper/j9-fixture 3bc46082, "NOT for merge or as ancestry"), and it does not hold R405: no ref here holds both.
Nothing was added to B.

## Not run, on purpose

No broad suite: no xrtest, no whole xrfix, no xrhands. No retry of the unsampled return. No trigger-start rerun. No
smoke or determinism, because nothing of mine changed and no bundle is sent. No fix done in one go without letting go
(xrfix line 1) on B. No real earned-work reader: that waits for R417.

## What I do not know

- How the handoff looks and feels in a real headset. UNKNOWN until Brandon plays on the Quest 3.
- Other seeds and other head heights: one night, seed 1, head at 1.7 m.

## Files

- `xrturn.mjs`: the tool.
- `xrturn-compare-r405-b.txt`: every number above, from the six reports.
- `xrturn-lines-r405-b.txt`: the lines of every run as the lane wrote them.
- The six reports, each a losslessly compressed .gz (checked: unpacked, the SHA-256 is the original's):

| Original | Length | SHA-256 of the original |
|---|---|---|
| xrturn-b-2a7f302e-J7-per1.json | 84460 B | f3995b6251e6f95ed2aa28e950a315ef2e79382309e7e5b70f10c3adb0f942ab |
| xrturn-b-2a7f302e-left.json | 100623 B | 5a897a55d41cb81d04b58949c77b594bb662c9d5c3319c2d382bdc29d1010965 |
| xrturn-b-2a7f302e-right.json | 100608 B | 67455eb18f0b67dfecd7d7e0c922818086a7d14e8abefcd45eb71894d95d26b6 |
| xrturn-base-ac43bfc2-J7-per1.json | 92392 B | ee161d553372061d2a7c8fea35777a0673bd3ed926b2ef72d8f38782bf570c07 |
| xrturn-base-ac43bfc2-left.json | 110620 B | cf780eb839198e2019afaaa7118579b07be55790877acece71ffe7a654b4b926 |
| xrturn-base-ac43bfc2-right.json | 110637 B | 5b5ff64d85aa89d2438a839d4fe6e1c256b40f75072ff1ebf085aec09c0cfa9c |

The uncompressed reports are kept in `out/work/mail830/reports/`.
