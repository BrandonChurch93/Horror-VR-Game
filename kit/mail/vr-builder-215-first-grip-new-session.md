# A grip already closed, the hand empty, at the start of a new session

VR builder, for the lead's mail 831 (Dec 17). Design only: no code, no branch, no run, no picture.
Labels: READ (in the code, with the revision), MEASURED (by a scripted check, named), WORKED OUT (from what was read), STATED (somebody's word), UNKNOWN.

## The case, and only this case

A player enters the headset (the first time on the page, or again after leaving it) with the grip of the hand that uses
already squeezed, and that hand carries nothing. At the first picture the game reads, the grip is closed. Nobody squeezed
anything in this session: the squeeze is older than the session. It must not take anything up.

## What happens today

READ, `src/xr/input.js` on be5bfd53 (the same lines on 02a9d63b):

- Entering a session calls `input.reset()` (`src/xr/index.js`, `session.on('enter')`). It sets `armed = true, there = false`
  and clears `wish.grab`.
- The first picture then sees `grab && !wish.grab`: a closing edge. `fresh.closed` is set and `fresh.take = armed`, so true.
- So the old squeeze counts as a new one, for all three things a grip can take: a thing in reach (`fresh.take`), the edge
  of a hiding spot (`fresh: full || input.armed`) and a piece of a fault (`closed: f.closed && f.take`).
- The comment says so on purpose: "a controller not yet seen at all, the start of a session, has not gone: as it was".
  That was the scope the lead set for 02a9d63b (mail 823: "test cold/session entry separately and state any difference
  before extending to it").

MEASURED, notes of `tools/xrgone.mjs` on be5bfd53 (Node, scripted, both hand settings; notes, not lines):

| Case | Result |
|---|---|
| Cold, the first picture of all, closed, a thing in reach | taken in 18 of 18 |
| Cold, no controller for 5 pictures, then there closed | taken in 18 of 18 |
| Session start (`input.reset`), first picture closed | taken in 18 of 18 |
| Session start, no controller for 5 pictures, then closed | taken in 18 of 18 |
| Edge of a hiding spot, session start, no controller for 5 pictures, then closed | taken in 46 of 46 |
| Edge, cold, the very first picture of all, closed | taken in 0 of 46 (why none at that one picture: not looked into) |

NOT MEASURED: a piece of a fault at session start. WORKED OUT from the lines above: it is told the closing edge, so a hand
that is within reach of a handle would hold it.

When can a session start in the middle of a night? READ, `src/xr/index.js`: a headset taken off is "hidden" and its own
menu is "visible-blurred"; both hold the night inside the same session. A NEW session comes when the player leaves VR
and enters again; the flat game goes on meanwhile from where the body stands. So the body can stand next to a thing, an
edge or a fault at the first picture. How often a real player does that with the grip squeezed: UNKNOWN.

## The design

One rule, said in the words 02a9d63b already uses: **a grip takes nothing until it has been seen open in this session.**

In code it is the start value of one flag: `reset()` (and the first declaration) would set `armed = false`, not `true`.
The line that reads the controller already does the rest and stays as it is:
`if (!L) {…} else { there = true; if (!grab) armed = true; }`.

WORKED OUT from that line, with be5bfd53's wiring in place:

| At the first picture read | What follows |
|---|---|
| Grip open (the usual case) | armed at that same picture; the first squeeze takes, with no delay at all |
| Grip closed, hand empty | not armed: no thing, no edge, no piece. One picture with the grip open arms it; the next squeeze takes |
| No controller yet, then it appears closed | the same: not armed until seen open |
| No controller yet, then it appears open | armed when it appears |

It needs be5bfd53. On 02a9d63b alone the same one value would stop the pickup only; the edge and the piece are told
`armed` only since be5bfd53.

Cold entry and a later entry go through the same `reset()`. This design treats them alike. If the lead wants them apart,
the game would have to count its sessions: a second piece of state, not proposed.

## What stays distinct, and is not touched

| Matter | Today | In this design |
|---|---|---|
| A thing really in the hand across a change of session (817: "never spill or throw a held object … preserve possession") | The game's body holds it; no flag of the grip is asked | Unchanged. `armed` is asked only where an empty hand would take. A full hand takes an edge with its trigger, as before (`full ||`) |
| 817's release rule ("require deliberate close then open for release if the new grip starts open") | READ: a let-go needs an opening edge, which needs the grip seen closed first | Unchanged. A grip that starts closed round the thing lets it go when it opens, as a hand does |
| The headset's own menu, and back (same session) | READ: pictures are not read meanwhile (`input.away()`), `reset()` is not called. MEASURED note: a grip closed meanwhile took the edge in 46 of 46 | Not touched. It is no new session. It stays the separate open observation of mail 833 |
| Hands changed over on the settings board | READ: some buttons are marked as already down at that picture; the grip is not among them. The lead's 835: a swap to an already closed pad is held | Not touched. Separate open observation |
| A controller wholly gone and back closed, inside a session | 02a9d63b (pickup), be5bfd53 (edge, piece) | Unchanged: the same flag, the same rule |
| The right grip on the wheel (J4's other hand) | Its own closing edge, `closedR` | Not touched. Separate open observation |
| Keyboard and mouse | Not in `src/xr/` | Untouched |
| The trigger | Its own path | Untouched. No trigger-start change |

One thing to check at build time, not now: `way.js` keeps its own memory of the grip's last level across a session
(`was`; READ: `hide()` does not clear it). With the new start value it no longer matters for the first picture, but the
check should prove that, not assume it.

## The cost if no open sample is seen

- A player who keeps the grip squeezed from before the entry takes nothing with that hand until the grip reads open
  once. One picture is enough. Nothing is queued and nothing is taken late: the old squeeze is simply never used.
- At which level of squeeze the browser calls the grip "pressed" or "open" on a Quest 3: UNKNOWN (the game reads the
  browser's own yes or no). A player who relaxes only a little may not read as open. No number is proposed.
- A grip that can never read open (a stuck or broken sensor): that hand takes nothing in the whole session. WORKED OUT:
  today such a grip takes exactly once, by the accident this note is about, and can then never let go or take again. So
  the design removes one accidental take and costs that player nothing that worked.
- The player is not told why nothing happened. That is the same silence be5bfd53 already has after a lost controller.

## How a player gets unstuck

1. Open the hand and squeeze again. That is the whole of it for a working controller.
2. If the grip never reads open: change the hands over on the settings board, play on keyboard and mouse, or leave VR.
   (What the change-over does to a closed grip is the separate open observation above; this note does not settle it.)
3. A cue is possible but not proposed now. The words would be the night's table (`src/game/input.js`, WORDS.headset),
   not mine, so it would be a REQUEST. I would wait for a headset: whether anybody ever meets this silently is UNKNOWN.

## How to test it without the title

Nothing here needs the page, the title or a trigger start.

1. **Node, scripted, as `xrgone` and `xrback` already do.** They drive `src/xr/input.js` and the source with made-up
   controllers and a body that already stands in the night. A session start is one call, `input.reset()`, with the body
   left where it is. The six notes in the table above become lines with a bar: taken in 0 of 18, 0 of 46.
2. **The before control.** The same file against be5bfd53's modules must show 18 of 18 and 46 of 46, so the lines are
   proven able to fail. Kept uncompressed, as mail 833 asks.
3. **Controls that must not change**, both hand settings each:
   - grip open at the first picture, then closed: taken at that squeeze, the same picture count as before;
   - grip closed, one open picture, closed again: taken;
   - a thing in the hand across `reset()`: still held, not thrown, not dropped; opening lets it go;
   - a full hand's trigger at an edge: the edge taken;
   - menu up and back, hands changed over: the same counts as today, recorded as observations;
   - all of `xrgone` (12 of 12) and `xrback` (22 of 22) besides the session notes, and `xrnear` byte-identical.
4. **New groups:** an edge of each kind of spot (H2, H9, H16, H19, H21) and a piece (J2, J4's left hand, J7) at session
   start, closed. Before: expected taken (to be measured, not assumed). After: none.
5. With the bundle: smoke, determinism with the five pictures, gate ("branch" only). No xrhands, xrfix or xrtest unless
   the lead says.

Not proposed: an end-to-end run that ends the emulated session in the middle of a night and enters again. It would also
avoid the title (the night goes on flat), but whether the emulator's session end leaves the check's hold in place is
UNKNOWN and would cost a trial.

## What I do not know

- How it feels: whether a real player ever notices one ignored squeeze. UNKNOWN until Brandon plays on the Quest 3.
- The browser's level for "pressed" on the grip. UNKNOWN.
- A piece of a fault at session start today: WORKED OUT, not measured.

## Size

One start value and its comment in `src/xr/input.js`, new lines in `tools/xrgone.mjs` and `tools/xrback.mjs`. A child of
be5bfd53. Built bytes: not measured, so not said.
