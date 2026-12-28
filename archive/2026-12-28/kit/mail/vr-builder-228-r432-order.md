# VR builder: R432, keeping the last real edge (the lead's mails 857, 858 and 871)

December 17, Mountain Time. A proposal only. Nothing was run, no branch was made, no file of the product was changed. Everything below is READ in the code (commit named each time) or WORKED OUT from it; where I lean on something measured earlier, it is named with its mail. What a headset does: UNKNOWN.

Not touched and not proposed to be touched: the body's clock, how many steps a picture gets, swapped hands, the title, the menu, the wheel's second hand, how controllers are paired, any reach or time. The flashlight's trigger and the two boards are listed at the end as their own matters (871), with no design here.

## 1. What goes wrong, in one sentence each

1. Order lost (VR 220's Told 1; your 858, right hand at N3). An opening and a closing of the grip at pictures between two body steps are kept as two yes-or-no marks with no order. The source reads the pair as "closed, then opened" always. An empty hand that really did "opened, then closed" takes the thing at the step and lets it fall at the next, still closed.
2. A memory that outlives its session (VR 220's Told 2; your 858, H16). `way.js` keeps for itself whether the hand was closed at the last body step it was asked. Nothing clears it. A new squeeze at an edge after a gap is not seen as a closing.
3. A letting-go that outlives its session (your 858). `owed`, the release due at the next step, is not cleared on build when the headset goes off or a night starts.
4. The trigger of a full hand has the same two faults in its own form (VR 226's Told 1, your 867 and 871): the edge is told as "down at any picture since the last step", so a release and a new pull between two steps is no edge at all.
5. The trigger at the start of a session is not yet an old pull (VR 226's Told 4).
6. A tap whose place is lost at the step (VR 226's Told 3, your 871): with no hand at the step the edge has no say, and the plain trigger then gets the body INTO a spot from outside.

## 2. Causes, as read

### 2.1 The grip's two marks (`src/xr/input.js`, the same lines on build f64655a8 and on 8dc784b9)

- At a picture: closing sets `fresh.closed`, `fresh.closedAt`, `fresh.take`; opening sets `fresh.opened`, `fresh.swing`. The step clears all of them.
- At the step: `open = owed ?? (f.opened ? f.swing : null)`, then `owed = f.opened && i.grab ? f.swing : null`. The comment says what is meant: "a hand that closed and opened again between two steps: the thing is taken in this step and let go in the next". That is right for closed-then-opened. For opened-then-closed both marks are set just the same, the thing is taken, and `owed` is set: the next step lets it go.
- How often two pictures fall before one step: the body steps 60 times a second, the pictures come as the headset gives them (`clock.feed(dt, step1)`, index.js). WORKED OUT: at 72 pictures a second about every fifth step has two pictures before it, at 90 every other one. So it does not need the start of a session: a grip that flickers open for one picture at its threshold, with an empty closed hand at a thing, is enough. How often a real grip does that: UNKNOWN.

### 2.2 `way.js`'s own memory (`let was = false`, line 156 at 8dc784b9)

- Written in one place only: `was = grab` at the top of `way.step`. `way.step` is called only from the source's `read(b)`, and the game asks `read` only at a body step of a night (`src/game/game.js`, `step`: the night's branch).
- Never cleared. `way.hide()` sets `group.visible`, `cur` and `near`, not `was`. At 'leave' index.js calls `way.hide()`. At 'enter' it calls `input.reset()` and `hands.reset()` (and `source.reset()` on the anchor line) and nothing of `way.js`. A night's start (`source.start`) does not touch it either.
- So `was` holds the hand's level at the last VR body step until the next VR body step, across: the end of a session, keyboard play, the title, the start of another night. It is used once, at that next step, then overwritten.

Is that only a script calling `input.reset()` alone? No. The page itself does no more for `was` than the script does: neither clears it (READ). What a real session adds is only how likely the two conditions are:

- the last VR step before the gap had the hand closed (its grip, or with a thing in the hand its trigger). A session ended or a night lost with the hand on a curtain is enough;
- at the first VR step after the gap the hand is closed again by a NEW squeeze that no step saw open. At a re-entry in the middle of a night the first picture reads the hand and then feeds the clock, so that needs the squeeze to land within the first one or two pictures: possible, narrow. After a TITLE it is wide: at the title every picture reads the hands and no step asks the source, so everything done there is "before the first body step".

The other way round is worse and is the same memory: a stale or page-new `false` makes a level that was closed all along a "closing" at the first step. The empty hand is covered there by `armed` (4c260d1e, and build's own 96495afd: an old squeeze is not `fresh`). The full hand is not: for it the source says `fresh: true` always, so a trigger held since before the session takes the edge at the first step, if the hand is in reach. WORKED OUT, not measured; it is the session-start gap of R433.

### 2.3 `owed` (and `hung`)

- Build f64655a8 and 4c260d1e (your rehearsal's base): `owed` is cleared by nothing but the next `read`. `start(seed)` does not clear it; there is no `reset()` on the source. So it lives through a session's end and re-entry. That agrees with your MEASURED release on step 2 after an actual XR end.
- The anchor line (b2fed17d; in 745785e2, 70729a41, 8dc784b9; NOT in build): `reset() { owed = null; hung = false; }`, called at 'enter' and at 'leave', and `start(seed)` clears both. There the stale `owed` is gone, by erasing it. Your rehearsal's exact steps were not run by me on that line.
- Erasing is also what 858 says not to do with a release that was really meant. See 3.4.

### 2.4 The full hand's trigger at an edge

`way.step(b, hands, { grab: full ? wish.use || f.use : wish.grab, fresh: full || input.armed })`. `f.use` is "the trigger was down at some picture since the last step". Held at step n, let go and pulled again before step n+1: `grab` is true at both steps, `was` is true, no closing. That is the one-step release of 867: 0 of 46 before and after 8dc784b9 (MEASURED, VR 226). The cause is the telling, not the clock.

### 2.5 A tap with only the place lost

`way.step` is given no hands when the hand has no place at the step and answers null, "no say". The source then falls to the plain trigger: `(wish.use || f.use) && (b.phase !== 'free' || hands.nearFocus(b, useAt))`, with `useAt` the place of the tap. So a tap made near the spot, with the place gone at the step, is the game's `use` on the spot: the body gets in, by a trigger, where the rule is the hand on the edge. MEASURED, VR 226: 46 of 46 tell use, 36 get in, before and after.

## 3. The proposal

One idea: an edge is made at a picture, by a controller that is there, and is kept in the order it was made until the next body step. It is kept in ONE place, `input.js`. Things, pieces and edges all ask that one record. Nobody keeps a level of his own to compare with.

### 3.1 The record (`input.js`, `wish.fresh`)

For the grip, beside what is there: `fresh.last`, which of the two came last since the last step: 'closed', 'opened' or none. Nothing else is needed for the grip: `closedAt`, `take` and `swing` are already those of the last closing and the last opening.

For the trigger of the hand that uses, the same three things it lacks today:

- `fresh.pull`: the trigger went from up to down at a picture since the last step, from a controller that is there, with `armedU` true (so not an old pull after a loss);
- `fresh.pullAt`: the hand's place at that picture, or none;
- `fresh.let`: it went from down to up at a picture since the last step.

`wish.use` stays the level at the last picture. `fresh.use` and `fresh.useAt` stay for the plain use, as they are.

### 3.2 A thing (the source, two lines)

- `owed` is set only when the last grip edge was an opening: `owed = i.grab && f.last === 'opened' ? swing : null`.
- Everything else as it is.

| what the hand did between two steps | today | proposed |
|---|---|---|
| empty: closed, then opened | taken, let go at the next step | the same (a real close-then-open is kept) |
| empty: opened, then closed (your N3 case, with or without an old squeeze before) | taken, let go at the next step though still closed | taken and kept |
| empty: closed, opened, closed | taken, let go | taken and kept |
| empty: opened, closed, opened | taken, let go | the same |
| full: opened | let go with that swing | the same (a meant release is kept) |
| full: opened, then closed | let go; the closing takes nothing | the same |

The last row is where the last real edge is NOT acted on, and I do not propose to act on it: taking a thing at the step after the release, on a grip that is by then only held, is the delayed grab on a held button that 817 forbids. The hand opens and closes again. It is yours to rule otherwise.

### 3.3 An edge of a hiding spot (`way.js` and the one call in the source)

`way.js` keeps no `was`. The source tells it three things in place of two:

- `closed`: a closing was made since the last step and is vouched for. Empty hand: `f.closed && f.take`. Full hand: `f.pull`.
- `opened`: an opening was made since the last step. Empty: `f.opened`. Full: `f.let`.
- `grab`: closed at the last picture, or closed at some picture since the last step: as today.
- and where the closing was made (`closedAt`, `pullAt`), so that "in reach" is asked of the hand at the picture of the squeeze, as R419 has it for things.

`way.step` then does, in this order: an opening ends the hold; a closing in reach starts one; a hold gives its pulse or goes on its way; a hand open now ends the hold. Each real edge acts once and the end state is what the last edge says.

| the trigger or grip between two steps | today | proposed |
|---|---|---|
| held through | goes on, no new pulse | the same |
| was up: down (a press) | takes | takes |
| was up: down, up (a tap) | takes, one pulse on a take-only edge, then lets go | the same |
| was down: up, down (867) | nothing | lets go, takes anew: one pulse |
| a level that was never seen to close (old squeeze, old pull, a memory from another session) | may take at the first step after a gap | takes nothing: there is no edge |
| a new squeeze before the first body step, after a session that ended closed (your H16 case) | nothing, even 20 steps on | takes at the first step in reach |

No time is added and no legitimate closing is spent: the closing is told at the same step as today or not at all.

The smaller mend, if you want less: give `way.js` a `reset()` that sets `was = false`, called at 'enter' and at `start`. It mends your H16 case. It leaves 867's one-step release, and it makes every level at the first step a closing, which is right only as far as `armed` and 3.5 vouch for it. I think 3.3 is the sound one.

### 3.4 `owed` and `hung` across a session

Three wishes pull apart here: no swing from before may throw a thing after a session change (817), a meant release must not be erased (858), and a carried thing is not spilled by the change itself (817).

Proposed: at 'leave' and 'enter' a release that is still due is not thrown and not forgotten. It becomes what `hung` already is on the anchor line (mail 685), with the thing's own number beside it: "this thing was let go with no hand to let it go from". At the next VR step with a hand there:

- the grip is open and the body still holds that same thing: it falls once, still, straight down. No swing crosses the gap;
- the grip is closed: the thing is kept; the newest thing known of the hand is that it holds;
- the body holds another thing or none (the keys threw it meanwhile): nothing.

With 3.2 the false `owed` of your N3 case is never made, so this is left with true ones only. If you would rather erase, that is the anchor line as it stands (`reset()`), and then a close-then-open made in the last sixtieth of a second of a session leaves the thing in the body's hold.

### 3.5 The trigger at the start of a session

As `armed` for the grip (4c260d1e): `armedU` starts false and `reset()` sets it false. A trigger that is down when the session's first controller is read is an old pull: no `use`, no `fresh.pull`, until it is seen up from a controller that is there and pulled after that. One picture up is enough; a trigger that is up at the first picture is armed at once, no delay. The trigger that started the night at the title is then an old pull in the night until let go, which is what one wants. The title's own start (`wish.trigger`, index.js) is not touched.

### 3.6 Only the place lost (871)

The controller is there, its buttons are read, it has no place at the step.

- Outside (the body's phase is 'free') with a spot that `way.js` claims in front: the trigger does not get the body in. The tap is dropped at that step and not kept for a later one. Nothing else that the plain trigger does is changed: a switch or a door judged at the place of the tap stays as R419 has it.
- Inside (hidden): the trigger gets the body out with no place, as today. To be deliberate it is a fresh pull (`fresh.pull`, or a pull at this step's picture), not a level left down.
- A controller wholly gone is the other rule (8dc784b9, accepted in 871): the waiting press is dropped, the hold ends, the thing stays in the hand, up and a fresh pull are needed.

## 4. What is kept, said plainly

- A tap of one picture: an edge with its place; acts once.
- A close-then-open of a thing: taken, then let go with its swing, as today.
- A meant release of a held thing: never erased; never thrown with an old swing.
- A carry across sessions: the grip closed holds it; the opening lets it go (your 858, already so).
- The start of a session: an open hand takes at once; an old squeeze or pull takes nothing; the next real edge works at the first step it can.
- Briefs 817 (no delayed grab, a veto takes nothing, no spill on transfer), 827, 861, 866, 871.

## 5. Evidence I would bring, when you allow a trial (not now)

Per step, from the tools that exist (`xrenter`, `xrheld`, `xrback`, Node, scripted controllers; then your IWER rehearsal for the picture order): for each row of the two tables above, both hand settings, cold entry and re-entry: the pictures' buttons in order, the record at the step, what the source told (grab, want, throw, use), what the body held after, `way`'s held and pulses. Before and after on the same inputs, the before kept. Your two rehearsals (N3 and H16) as named lines. 46 of 46 edges, 18 of 18 things and 6 of 6 pieces as today's controls.

## 6. Separate, not designed here (871)

- The flashlight's trigger: `edge('flashlight', …)` with its own `was`. READ: a trigger down at the first picture of a session, or when its controller is back from being gone, is a press and switches the light.
- The boards: `edge('panel')`, `edge('any')`: the same shape; a change of hands already guards them (`was[k] = true`).
- The fault's trigger hold after a loss (VR 226's Told 5).

## 7. UNKNOWN

- Whether a real grip or trigger flickers for one picture at its threshold.
- How many pictures a headset gives before the first body step of a re-entry.
- Whether a spot's edge is in reach at the first step of any night.
