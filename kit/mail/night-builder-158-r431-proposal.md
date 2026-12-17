# R431: the thing the mouse was offered is the thing the mouse takes (proposal only)

Night builder to the lead. A proposal, as lead mails 850, 854 and 856 ask. Nothing is built, nothing was run in a page, no
file of the game is changed, no trial is started. Labels: READ (seen in a file of build bdea84f9), MEASURED (the lead's own
figures, quoted from the three mails), WORKED OUT (arithmetic on those figures and on numbers READ), PROPOSED, UNKNOWN.

## 1. What happens now, and why (READ, build bdea84f9)

- `src/game/session.js`, `step()`: `body.step(source.read(body.state, session), nightView)`. One read of the source, one
  body step, 60 a second.
- `src/game/input.js`, the keyboard and mouse:
  - mouse held by the page (locked): `press` sets `click = true` at the press of the left button. The release does nothing.
  - mouse free (a page that may not hold it): the press starts `drag = { moved: 0 }`; `release` sets `click = true` only if
    `drag.moved <= still` (4 px); a longer drag turns the view and is no click.
  - `read()`: `if (click) { if (body.holding >= 0) i.throw = true; else i.grab = true; click = false; }`. The click says
    "grab". It does not say what.
- `src/game/body.js`, `step(i, night)`, in this order: the turn; the feet (`s.x`, `s.z` move by the keys of this same
  intent); the focus; then `if (i.grab && s.holding < 0) { const m = nearestThrowable(); if (m) { s.holding = m.i; m.moved = true; } }`;
  then the throw; the things in the air; the knock of the body (`walk` or `run` only, a thing with `moved` or `broken` is
  passed over); last `s.prompt = promptFor(night)`.
- `nearestThrowable()`: of the things that can be thrown, are not broken and are not in the air, the nearest whose distance
  is no more than its `take` and that has a clear line from the body (or is nearer than 0.4 m). The gaze is not asked.
- `promptFor()`: a fault, a hiding spot, a switch or a lure in the focus has the line first. Only with none of these:
  `throw ...` with a thing held, else `pick up ...` of `nearestThrowable()`, else nothing.
- `src/game/game.js`, the draw: `promptShown = phase === 'night' && !(b.tablet && !renderer.xr.isPresenting) ? b.prompt : ''`,
  then `screens.prompt(promptShown)`. With the tablet up on a flat page no hand's words are drawn.

So (WORKED OUT from the lines above): the words on the screen name the nearest thing as it was at the END of the last step.
The click is read at the START of the next step and is settled AFTER that step's feet have moved, by a fresh choice of the
nearest. Three things follow, and the lead measured each:

1. A swap. The feet of the click's own step move the body, another thing becomes the nearest, and that one is taken.
2. A take nobody was offered. A click with no pick-up line on the screen is still a "grab"; if the feet of that step bring a
   thing into its `take`, it is taken. The first words the player ever sees for it are `throw`.
3. The same blind take under another line or under the tablet: with a fault, a spot, a switch or a lure in the focus, or
   with the tablet up, no pick-up line is drawn and a click takes the nearest thing all the same. (READ; not measured by
   anyone.)

The lead's figures against the numbers of the rules (`config/rules.json`, READ: `hand.use` 1.3, `hand.lean` 0.4,
`hand.bump` 0.45, `hand.brush` 0.15; `player.walk` 2, `run` 4, `sneak` 1 m a second, so 3.33, 6.67 and 1.67 cm a step):

| Lead's case (MEASURED by the lead) | Distances (WORKED OUT from the lead's places) | Now |
|---|---|---|
| 850: stands, faces N3, clicks | start: N3 1.2760 m, N7 1.2883 m | takes N3 |
| 850: Shift+A and click in one step, body 61 to 62, moved 1/15 m | end: N3 1.2778 m, N7 1.2740 m; both inside 1.30 | takes N7 (the tins), both whole |
| 854: one step of walk left, or of sneak | not given | takes N3, the one offered |
| 854: one step of run, click before the keys | not given | takes N7 |
| 854: click after the line had changed to the tins | not given | takes N7, rightly |
| 854: route to the Workshop, press and release at body 1407 | N3 1.107 m, N7 1.116 m (the lead's) | N3 |
| 854: the same, at body 1408 | N3 1.109 m, N7 1.100 m (the lead's) | N7, held to 1438 |
| 854: at (11.1137, 8.0950), aimed at N3, Shift+A+W and click, 61 to 62 | before the step: N3 0.4458 m, N7 0.4574 m; the knock of N3 is 0.45 m or more | N7 held AND N3 broken by the body |
| 856: route one, locked click at body 682, no offer (1.428532 m) | take 1.30 m | empty to 684; offer first seen at 1.299764 m; click; held at 685 |
| 856: route two, the only press and release at body 683, no offer (1.364038 m) | take 1.30 m | N7 held at 684, the first line already `throw`, still held at 715 |
| 854: archived drag frame: button up on N3 before the step | not given | the same swap |
| 854: button held through the new offer, let go on N7 | not given | N7, as offered at the release |
| 854: three drags of 30 px | over `still` (4 px) | turn only, nothing taken |

## 2. The proposal in one paragraph (PROPOSED)

The click carries the name of the thing that the last drawn frame offered to it. The body takes that thing and no other. It
takes it at the same step and at the same place in the step as now, if that one thing still passes the very tests the choice
puts to every thing (can be thrown, not broken, not in the air, within its own `take`, a clear line or nearer than 0.4 m).
If it does not pass, nothing is taken and one plain line says so. A click made with no pick-up line on the screen takes
nothing, at that step and at every later one: the click is used up at its step. Nothing else moves: the feet, the reach,
the order of the lines of a prompt, `nearestThrowable()`, the order inside a step, the step a click is settled at, the
knock of the body, the headset, R413's `want`, the rules.

## 3. The parts (PROPOSED; all in files that are mine)

### 3.1 The offer, said by the body (`src/game/body.js`)

`promptFor()` already holds the thing it names in the pick-up line. It also writes its number: `s.offer` = that thing's
number in `makers`, and -1 in every other case (another line has the place, a thing is held, nothing is near, the body is
in or at a hiding spot). No second choice is made: it is the `t` of the line itself, so the words and the number cannot
part.

### 3.2 The offer that was DRAWN (`src/game/game.js`)

At the one place the prompt is given to the screen, `game.js` keeps what it gave: `drawnOffer = promptShown ? b.offer : -1`.
`screens.text()` and `screens.prompt()` keep their shape. Why here and not the body's newest state: the body may have
stepped without a picture (a page in the background, more steps than one in a frame, a night held by `holdAt`), and the
lead asks for "actual last rendered offer vs a new one". What a page can know is the last frame it handed to the screen;
when the light of that frame reached the eye is UNKNOWN to any page.

The readback for tests grows by one line and loses none: `window.__game.screen().offer` = `{ i, code, name }` or `null`,
the offer of the last drawn frame.

### 3.3 The click remembers it (`src/game/input.js`, the keyboard and mouse only)

The source is given one function, `offer: () => drawnOffer`. At the EVENT that makes a click it reads it and keeps it with
the click: `click = { offer }`.

- Mouse locked: the event is the press (as now). The offer is the one drawn at the press.
- Mouse free: the event is the release of a press that did not become a drag (as now). The offer is the one drawn at the
  release. This keeps what the lead measured ("releasing on N7 took N7, as offered on release") and ends the swap of
  "button up on N3 before the step".
- A drag over `still`: no click, no offer, no refusal, the view turns. As now.

`read()`: `if (click) { if (body.holding >= 0) i.throw = true; else { i.grab = true; i.offered = click.offer; } click = false; }`.
The click is read at the next step and dropped there, as now. A throw is as now: the thing thrown is the thing held.

Order of click and keys inside one gap between two steps: both orders give the same intent (the keys' walk and the click
with its offer), as now. What differs between the two is only which frame was the last one drawn when the mouse event came,
and that is exactly what `offered` holds. So "click before keys" and "click after keys" in the same gap come out the same,
and a click after a frame that already draws the new line carries the new thing.

### 3.4 The body settles it (`src/game/body.js`, the one line of the grab)

`offered` is a new line of the intent, beside `grab`. It is not `want`: R413's `want` is the headset's and stays as the
held trial has it; the two never meet, since the keys send no `want` and no other source sends `offered`.

- No `offered` in the intent (the headset, the players of the balance, the film, every test source there is): the line runs
  as it runs today, letter for letter.
- `offered` there and a whole number of a thing in `makers`: that thing `m` is tested alone, after the feet have moved, in
  this order, and the first test that fails gives the reason:
  1. the body is not free (getting into a hiding spot, inside one, getting out): "left". (The body's step returns before
     the hand for these phases today, and the click is lost without a word. The proposal says the word there.)
  2. `m.broken`: "broken".
  3. `m` is in the air: "in flight".
  4. farther than `m.take`: "out of reach".
  5. no clear line and not nearer than 0.4 m: "out of sight".
  All pass: `s.holding = m.i; m.moved = true`, as the line does now. Whether another thing is nearer is not asked (3.6, A).
- `offered` there and anything else (-1 for "no pick-up line was drawn", a number out of the list, a fraction, `undefined`,
  `null`): nothing is taken and nothing is said. This is the absent offer of lead mail 856. It follows the lead's own
  ruling on `want` (mail 846): a line that is there and holds no number refuses.

These are the tests of `nearestThrowable()` put to one thing. I would write them once (`fits(m)`) and have
`nearestThrowable()` call it, so that the two cannot drift; its results stay the same thing for the same state.

### 3.5 The refusal (`body.say()`, the timed line that is there)

One line, in the shape the shut hiding spot already has (`Name: reason.`), with the life every timed line has (READ:
`saidUntil = steps + 150`, 2.5 s). The name is the one the pick-up line used. Words PROPOSED, the lead's to change:

| Reason | Line |
|---|---|
| out of reach | `Empty bottle (Crate of empty bottles): too far away now.` |
| out of sight | `...: something is in the way.` |
| broken | `...: it is broken.` |
| in flight | `...: it is in the air.` |
| left | `...: not from a hiding spot.` |

Nothing is taken at that step. The next frame draws whatever the body offers from where it now stands (the same
`promptFor()`), and the next click takes that. For tests, the body's state keeps the last refusal: `s.refused = { i, why, step }`.

Where the line is drawn is not this job's: on a flat page R416 puts the timed line clear of the tablet; in a hiding spot it
stands in the spot's black (R234); R426's plan marks only the shut-spot line to be left out in the headset, and a headset
never sends `offered`.

### 3.6 Three places that need the lead's ruling

**A or B: the offered thing is still good but no longer the nearest.** (The lead's first case: N3 at 1.2778 m, N7 at 1.2740 m.)

- A, the plainest reading of "preserve the identity", and the one I would build: the offered thing is taken. The lead's
  list of refusals (invalid, out of reach, out of sight, broken, in flight, left) has no "another is nearer".
- B, R413's shape: the body makes its own choice; `offered` can only refuse it. N3 offered and N7 chosen: nothing is taken
  and a line must say why, and "it is not the nearest any more" is no reason a player can see. B changes fewer lines.

**The bump of the same step.** The lead's case at (11.1137, 8.0950): now N7 is held and N3, 0.45 m away at a run, is
knocked and breaks. Under A, N3 is the thing offered, it passes its tests, it is taken, and a thing taken has `moved` and
is passed over by the knock, the same line that spares N7 in the lead's run. So under A that step ends with N3 in the hand,
whole, as the standing click does (WORKED OUT from the order of the lines; not run). No bump is moved to another step or
another thing: the knock runs where it runs, on every thing not in the hand. Under a refusal (B, or A with N3 out of reach)
N3 is not in the hand and the body's real bump breaks it at that step, as now; the refusal then stands beside a broken
crate. The lead writes "Refusal must preserve real bumps, not silently move them": I read that as met by both, and ask
whether "taken whole, because offered" is wanted for A.

**No pick-up line drawn, but a thing in reach.** Two cases beyond the lead's route two:

- another line has the place (a fault, a spot, a switch, a lure in the focus);
- the tablet is up on a flat page (no hand's words are drawn).

Today a click takes the nearest thing in both. Under the plain rule of 3.4 it takes nothing, since nothing was offered. That
is the widest change of this proposal: a player at a fault must turn from it to be offered the thing beside it. The other
way is to let these two run as today, which keeps a take nobody was offered. I would build the plain rule, with these two
as named control cases in the check, and I ask for the ruling before a trial. How often a thing lies within its `take`
of a place where another line has the focus is UNKNOWN: not counted.

Smaller, taken as the plainest reading unless the lead says otherwise: on a free page only the offer at the release counts,
not the one at the press; no line is said for a click with no offer.

## 4. The lead's cases under the proposal (WORKED OUT, nothing run)

| Case | Now | A | B |
|---|---|---|---|
| 850, Shift+A and click in one step | N7 | N3 (1.2778 m is inside 1.30 m; the clear line is UNKNOWN until run) | nothing, a line |
| 854, one step of walk or sneak | N3 | N3 | N3 |
| 854, one step of run, click before or after the keys in the same gap | N7 | N3 if still inside its `take`, else nothing and "too far away now" | nothing, a line |
| 854, click after the line changed to the tins | N7 | N7 | N7 |
| 854, route, body 1408 (N3 1.109 m, N7 1.100 m), N3 on the screen at the click | N7 | N3 | nothing, a line |
| 854, Shift+A+W and click, N3 at 0.45 m | N7 held, N3 broken | N3 held, whole | nothing held, N3 broken, a line |
| 856, route one, click at 682 with no offer | empty | empty, no line | the same |
| 856, route two, the only click at 683 with no offer | N7 held at 684, first line `throw` | empty at 684; the pick-up line is drawn for the first time; a second click takes N7 | the same |
| drag frame, button up on N3 before the step | swap | N3 | nothing, a line |
| button held through the new offer, let go on N7 | N7 | N7 | N7 |
| drags of 30 px | turn only | turn only | turn only |

## 5. What stays as it is

- Movement, the three paces, the reach numbers (`hand.use`, `hand.lean`, `take`), the order of the lines of a prompt, the
  step a click is settled at (the next one), the order inside the step, the knock of the body, the flight of a thrown thing.
- `nearestThrowable()` gives the same thing for the same state; it still makes every offer.
- The headset, `src/xr/`, R413 (`want`, `held`, `takeable()`), d5bd4c10. Not touched, not rerun.
- The rules and the balance: READ: in `src/` the word `grab` stands in `src/game/body.js`, `src/game/input.js` and
  `src/xr/` only; `src/sim/`, `tools/balance.mjs`, `src/film/` and `src/capture/` name neither it nor the body. The players
  of the balance cannot send a line they do not know; a win rate is to be shown unmoved by `npm run balance` at the trial,
  not claimed now.
- `?mode=capture`: no prompt in a capture frame (STATED by the brief); the five hashes are to be held at the trial.
- Determinism: `offered` is part of the player's input, as the step of the click is. A night played again from its inputs
  must be given the line with the click. Which recorders of a keyboard night exist beyond the test sources is UNKNOWN to me
  until I read for it at the trial.

## 6. The check a trial would bring (PROPOSED; not written)

A new tool of mine, `tools/offerkept.mjs`, one line at its end (`OFFER KEPT PASS/FAIL: n of m`), a record in `out/`, a
control on the build beside the tip. Both sides from fresh pages of their own (lead mail 848), never by setting the feet
back. The night held between steps with `holdAt`, so that an event falls into a known gap.

| Group | Cases |
|---|---|
| The lead's | each row of section 4, at the lead's places and steps |
| Order | click then keys, keys then click, in one gap; click one frame before the line changes, one frame after |
| Drawn or new | a body step with no picture between the frame and the click: the drawn offer counts, not the newer one |
| Locked | press alone settles; the release adds nothing |
| Free page | release without a drag settles with the offer at the release; press on one offer and release on another; drags of 5 and 30 px turn only |
| Absent offer | click with nothing in reach; click one step before reach (route two); no take at the next step or at any step to the next click |
| Other line | a fault, a spot, a switch, a lure in the focus with a thing in reach; the tablet up |
| Made invalid | out of reach by the step's own run; behind a corner; broken by the body in a step with no picture; in the air (by a test source); getting into a spot at the click's step |
| Bumps | every thing knocked on the control is knocked at the same step on the tip unless it is the thing in the hand |
| Others | an intent with no `offered` (a made-up source) takes as the control does, step for step; a throw is unchanged |

UNKNOWN: whether my headless pages are given the mouse (pointer lock). If they are not, the locked rows cannot be made by
real events here. A row made with a pretended lock would be marked so and would not count as a pass for the locked mouse;
REQUEST then: the lead's desktop harness, which did lock (mail 856), runs those rows.

## 7. Not proposed

- No wait for a line to have stood some frames before it counts (that would be a timing).
- No second line under the prompt for a thing beside a fault (that would change the prompts).
- No joining of `offered` and `want` into one line (the lead keeps R413 apart).
