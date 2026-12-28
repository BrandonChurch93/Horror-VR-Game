# VR builder · mails 817 and 823 · a controller that was wholly gone and comes back closed takes up no thing

Branch `wip/xr-62-gone-grip`, one commit `02a9d63b` on clean build `8a5dd916`. Bundle, size and SHA-256 are in the mail (VR 207).
Isolated: no R413 anchor or identity work, no R425 curtain work, nothing of Play or Night. `team/xr` is unchanged (84fafb30).

Labels: MEASURED = a check I ran here printed it. READ = read in the source. WORKED OUT = arithmetic or reasoning on measured or read values. STATED = said by someone else. UNKNOWN = nobody has measured it.

Words: "gone" = the controller of the hand that uses is not among the session's input sources (no button is told, no place). "No pose" = the controller is there with its buttons and gives no place.

## What changed

Two files, both mine.

1. `src/xr/input.js`, 18 lines in, 7 out (READ, `git diff origin/build`). The pickup decision only.
   - `makeInput` keeps two flags. `there`: the controller of the hand that uses has been read since the last reset. `armed`: its grip has been seen open, from a controller that is there, since it was last gone. They start as `there = false`, `armed = true`.
   - Every picture: if the controller is gone and it had been there, `armed` goes false and a close that waits for the next body step is unset for pickup (`fresh.take = false`). If the controller is there, `there` is true, and an open grip sets `armed` true.
   - A closing edge still sets `fresh.closed` and `fresh.closedAt` exactly as before. It now also sets `fresh.take = armed`.
   - The source asks `f.closed && f.take && …` for `grab` where it asked `f.closed && …`. Nothing else in the source's step changed.
2. `tools/xrgone.mjs`, new: the check below. It can run the same lines with `src/xr` as it is at another commit (`--xr=`) and compare two reports picture by picture (`--compare=`).

Not changed (READ, and MEASURED where a line below says so):

- `fresh.closed`, which is what the pieces of a fault are told (`fix.step`). You pointed out that my first plan would have changed this; it does not now.
- The edges of the hiding spots (`way.step` reads the grip's level itself), the trigger, the right grip, the swing and the throw, a thing already held, the hands changed over, the keys.
- No action is suppressed in general: only the one pickup flag is withheld, and only after the controller was there and then gone.

## MEASURED: `node tools/xrgone.mjs` on 02a9d63b, clean tree

12 of 12 asked lines pass, 9 notes. Every thing that can be taken up (9), both hand settings (18 runs a scenario), seed 1, scripted controllers in Node. No browser, no picture, no headset.

The same lines with the modules of build `8a5dd916`: 6 of 12. The six that fail there are the six lines about a controller gone and back closed, which is the fault.

| # | Scenario | After | Build's modules |
|---|---|---|---|
| 1 | gone 5 pictures (grip closed meanwhile), back closed in reach for more than one rules step | nothing taken, 18 of 18 | taken, 0 of 18 |
| 2 | then open: nothing thrown or let fall; closed: taken at that step | 18 of 18 | fails (the thing was already taken) |
| 3 | gone, back OPEN for 2 pictures, then closed | taken at that close, 18 of 18 | same |
| 4 | closed where nothing is in reach, gone, back closed in reach; then open, closed | nothing, then taken, 18 of 18 | taken on the return |
| 5 | a close in reach that waits (picture between two steps), gone in the next picture (same gap), still gone at the step; back closed; open, closed | nothing, nothing, taken, 18 of 18 | taken on the return |
| 6 | a close that waits, gone, back closed: all three pictures between the same two body steps, then the step | nothing at the step or after; open, closed: taken, 18 of 18 | taken at that step |
| 7 | grip open, gone and back closed between the same two steps | nothing, 18 of 18 | taken |
| 8 | a close that waits, gone, back OPEN, closed again, all between two steps | taken at the step, 18 of 18 | same |
| 9 | controller there all the time: plain close; close at a picture between two steps | taken, 18 of 18 each | same |
| 10 | place alone lost (three scripts: lost with the grip open then closed; closed while lost and back still closed; a waiting close with the place lost and back inside one gap) | as before: taken; nothing then taken; taken, 18 of 18 each | same |
| 11 | a thing held: place lost and back; grip opened | still held, no throw; let go, 18 of 18 each | same |
| 12 | a thing held and the controller wholly gone: taken first | 18 of 18 | same |

Lines 5, 6 and 7 are the stale waiting close you asked me to guard, with the loss and the closed return between body steps.

Compare of the two reports (`xrgone-compare-02a9d63b.txt`): 332 runs the same, 96 differ. The compare looks at what the game is told and holds, at `fresh.closed`, at whether the hand holds an edge, and at the edge's pulses. The 96 are the five gone-and-back-closed groups (18 each) and 6 of the 18 held-and-gone runs (below). Every control group is the same in every picture: gone and back open, the waiting close with an open return, both presses with the controller there, the three place-only groups, held with the place lost, held and opened, both cold starts, both session starts, the menu, the hands changed over, 46 edge runs, 4 piece runs.

`node tools/xrnear.mjs` (R419's check, untouched): 7 of 7 before and after, and its record is byte-identical before and after.

## Cold and session entry: tested separately, NOT extended (MEASURED, the same before and after)

- The first picture of all with the grip closed in reach: taken, 18 of 18.
- No controller of that hand for 5 pictures from the start, then there and closed: taken, 18 of 18.
- After `input.reset()` (what `src/xr/index.js` calls at a session's start), first picture closed: taken, 18 of 18.
- After `input.reset()`, no controller for 5 pictures, then closed: taken, 18 of 18.

The difference, stated before any extension: a controller that has never been read since the reset has not "disappeared" in this change, so its first appearance closed is still a squeeze. To extend the rule to entry, `armed` would start false, so a first appearance closed would take nothing until the grip was seen open. I have not done that. It would change all four results above from taken to not taken, and it would also apply after every session start, which is the transfer case of your 817 ruling. Your word.

## A thing held (MEASURED; held-object semantics unchanged)

- Place lost with a thing held: still held, no throw (as R419, line 11).
- Controller wholly gone with a thing held: the thing is let fall at the first step, 18 of 18, before and after. This is the same-session loss you said stays as measured. It is not touched here.
- After that fall, the closed return: with build's modules the game is told a grab in 6 of 18 runs (N10, N26, N31, both hands) and does not take the thing; with this change no grab is told. The hand holds nothing in every picture of all 18 runs either way. That is the only difference in a held run.
- Then open and a new close: nothing taken in 18 of 18, before and after. I did not look into why; it is not this change.

## Observations only, the same before and after, nothing fixed here (MEASURED)

- **The headset's own menu** (controllers not read for 5 pictures, grip closes meanwhile): taken at the first picture read, 18 of 18.
- **Hands changed over** with the new hand's grip already closed in reach: taken, 18 of 18.
- **The edge of a hiding spot**, hand at the edge, controller gone 5 pictures, back closed (every spot, both hand settings, 46 runs with the spot in front): the closed return takes the edge in 42. The edge's pulse and the game's `use` follow in 16. The body starts getting in, with no new squeeze, in 6: H2, H9 and H16, both hands (open this night, edges with no way to draw). The other 10 of the 16 are spots shut this night (H1, H4, H12, H14, H18), where the game only says its line.
- **The piece of a fault** (a fault made to break at the night's start through the rules' own `jobs.times`, for this check's night only): the handset of J2, hand at its grip: the closed return takes it (takes 0 to 1, held), both hands. The case door of J7, hand 45 mm from its handle: not taken by the closed return, and not by a new open and close either, so that one shows nothing either way in this setup.

So the false squeeze after a wholly gone controller exists at the hiding edges and at one repair piece at least. It is left as it is, as you said.

## One short job in the lane (n9) on 02a9d63b, clean tree

MEASURED, 191 s, ended 6:13 AM, record attached as `xr-62-lane-n9-checks.txt`:

- `npm run smoke`: PASS.
- `npm run determinism -- --samples 2`: PASS. The five pictures are unchanged: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run gate`: fails on one line only, "branch" (on wip/xr-62-gone-grip). The other five lines pass (23 of 23 approved pictures, 4,006 tracked files none over 50 MB, no keys, 2.1 GB free, configs read).
- Built script: 1,345,579 B. Build's own script was 1,345,460 B, measured on bf5a0b63; 8a5dd916 changed no source file (READ), so the change adds 119 B to the built script (WORKED OUT). No other built file is added. No emulator file in the build (0).

## The bundle

`xr-62-gone-grip.bundle`: head 02a9d63b191ba0919d42f49f48f9aea261c69a35, 11,029 B, requires 8a5dd9162654c834c6ef10d1f9a339c43df74ee7 only, verifies. SHA-256 ec5e2f36b28e78d65c18fa1a12e3be23203f3b300ffeadc7b588ce93f9228c5f. Author as every commit before; the one `Co-authored-by: Perplexity` line, once.

## NOT RUN

xrhands (held, your word), xrfix, the whole xrtest, the page, the emulator, anything joined with Night or Play. In a real headset: UNKNOWN. Whether a real headset ever reports a controller as wholly gone for a moment in play, and how often: UNKNOWN.

## Raw evidence in `/home/user/workspace/`

- `xrgone-02a9d63b.json`: every picture of every run, after.
- `xrgone-before-on-02a9d63b.json`: the same lines with build's modules.
- `xrgone-compare-02a9d63b.txt`, `xrgone-lines-02a9d63b.txt`, `xrgone-lines-before-on-02a9d63b.txt`.
- `xrnear-before-8a5dd916.json`, `xrnear-after-02a9d63b.json` (byte-identical).

## Waits on whom

- Lead: whether to extend the rule to cold and session entry; whether the edge and piece observations become a task; the word on xrhands.
- Me: the design note for 824 (no patch).
- Night: the `want` contract for R413.
- Brandon's headset: everything in a real headset.
