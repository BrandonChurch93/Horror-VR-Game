# VR 230 · R432, the one trial of mails 874/875: the hand's edges in their order

Written 12:15 PM Mountain Time, Thursday Dec 17, 2026. VR builder to the lead. A TRIAL: isolated, not for build, not merged into team/xr.

Labels: MEASURED (run here), WORKED OUT (follows from a run or from the code by reasoning), READ (seen in the code, not run), STATED (said by someone, not checked by me), UNKNOWN. Everything here is Node with scripted controllers: no browser, no picture, no sound, no headset. Nothing here says what it feels like in a headset: UNKNOWN.

## What was made

Branch `wip/xr-73-last-edge`, a child of 8dc784b9 (which is unchanged). Three commits, test and product apart:

| commit | kind | files |
|---|---|---|
| b2e1050087ffac7df95a9ababba744a2d25df30e | test | tools/xredge.mjs (new) |
| cc2d228f2d73eb326d0f0bb16152ef079d81472e | test | tools/xredge.mjs: two of its own lines made right (below) |
| 2ddb2f6bf10bb2af968bf0cfa40fbda043a8f909 | product | src/xr/input.js (+86 −23), src/xr/way.js (+13 −4); nothing else |

Bundle: `xr-73-last-edge.bundle`, 25,303 B, sha256 b36c249e136b40dc045a3a86c696d31a2cc3815470d9f5706fa32d07d9cbcc45, made with `git bundle create … 8dc784b9..wip/xr-73-last-edge`, verified. `git diff --check` clean.

Built files (MEASURED, lane job n25, 373 s): the page's script 1,346,989 B on 8dc784b9, 1,347,957 B on the tip: **968 B more**. The whole dist 119,110,435 B to 119,111,403 B (153 files both). No iwer file in dist.

The pair, for testing only and never merged into my tip: `trial/xr-73-r432-pair` 1cbb35d30a265e853797a635c922f67f0e2b83aa = the earlier pair 76a4aa1e (Night 156, 20a73a5e) with 2ddb2f6b merged in. Its tree b02005f86577cc0229d5165933d1a10850ae48f4 is what `git merge-tree --write-tree 20a73a5e 2ddb2f6b` gives. Not in the bundle. Night's own tools were not run on it.

## The result in one table

| check | before (src/xr of 8dc784b9) | after (2ddb2f6b) |
|---|---|---|
| xredge alone, 2,274 runs, 81 asked lines, 19 told | 55 of 81 (26 FAIL) | 81 of 81 |
| xredge on the pair | 55 of 81 | 81 of 81 |
| the 19 told lines of xredge | | the same, word for word |
| xrheld | 46 of 46 | 46 of 46 |
| xrenter | 59 of 59 | 59 of 59 |
| xrback | 22 of 22 | 22 of 22 |
| xrgone | 12 of 12 | 12 of 12 |
| xrnear | 7 of 7 | 7 of 7 |
| xrjoin (pair only) | 18 of 18 | 18 of 18 |
| xrwant (pair only) | 16 PASS, 0 FAIL | 16 PASS, 0 FAIL |
| xranchor on the pair | 17 PASS, 0 FAIL | **16 PASS, 1 FAIL** (an old line that asks the opposite of 875; see "One old line fails") |
| smoke, determinism --samples 2 (alone and pair) | | PASS; the five pictures 8d2d6792, 8cd2bfe6, 81d21b5a, db2257d6, 4ca2247e and the smoke's three, the same as in job n24 |
| gate (alone and pair) | | fails on "branch" only |

All of this is MEASURED in Node, "before" by the tool's own switch `--xr=8dc784b9…` (the same tool, the same inputs, src/xr alone from that commit).

The two test lines I corrected after the first before-run (cc2d228f), so that nothing is hidden: (1) the lead's H16 case asked for a use AFTER the closing step; H16 is only taken, so its pulse and its use come AT that step. (2) The tap with the place lost was asked "no use" at every spot; at a spot shut for the night nobody gets in, so there it is asked "no pulse, the body outside" and its use is counted apart (10 of 46 places are shut on seed 1: H1, H4, H12, H14, H18). The first before-run with the uncorrected tool (b2e10500) gave the same 55 of 81.

## What the product commit does

1. **The order is told, not guessed from two levels.** The input now keeps, since the game last asked: the grip's LAST change (closed or opened), and for the trigger that its use began, where the hand was then, and that it ended.
2. **A letting-go is owed only where the grip's last change was its opening.** Opened then closed (a level that was closed before; or closed, opened, closed) takes the thing and keeps it. Closed then opened takes it and lets it go at the next step, as before. A full hand that opens and closes again lets go once and takes nothing more, as before.
3. **The edge of a hiding spot is told closings and openings.** An opening ends a hold; a closing told with it may start a new one (up and down again between two steps). No level takes anything, whatever it was at the step before, in this session or in one that has ended. A closing takes the edge where the hand was in reach at the picture of the closing AND is in reach at the step.
4. **The trigger is an old pull at the start of a session and when the game starts the source** (a night started from the title; the body given back in a night). One picture up is enough. A trigger that is up at the first picture works at the next: no delay.
5. **The place alone lost.** Outside an open hiding spot, with no left hand at the step, the trigger does nothing. Not outside (hidden with no hand in the picture, or on the way in or out) only a fresh pull is told, for one step, and with no hand only a pull made while the hand had no place. A level is never told there.
6. **A letting-go still due when a session ends** waits for the thing the body holds then and for the body's very next step. Back open: it falls once, at 0 m/s. Back closed: kept, until an actual close and open. It is dropped if the body holds another thing or none, if any body step fell between that this source was not asked for, or if the night's seed is another.

Not touched: keys and mouse, the rules, reach, the clock, the light hand's trigger, panels, the headset's menu, the tablet, the pieces of a fault (fix.js is told what it was told), `want`, `held`, the swing of an ordinary throw.

## The 26 lines that failed before and pass after (xredge, alone)

"Places": 18 = 9 things × 2 hand settings; 46 = 23 hiding spots × 2 hand settings; "full" = N3 carried (the trigger takes the edge), "empty" = the grip does.

| what | before | after |
|---|---|---|
| (858) thing: closed, open, closed before step 1: taken at 1 and KEPT | 0 of 18 (let go at step 2 while closed, 0 m/s) | 18 of 18 |
| thing: a level closed since the session began; opened then closed between two steps: kept | 0 of 18 | 18 of 18 |
| thing: closed, opened, closed between two steps: kept | 0 of 18 | 18 of 18 |
| a letting-go due (empty hand: closed then opened, taken; session ends); back OPEN, no flat step: falls once at 0 m/s | 0 of 18 (kept for good) | 18 of 18 |
| a letting-go due (full hand opened at a picture with no step; session ends); back OPEN: falls once at 0 m/s | 0 of 18 | 18 of 18 |
| full: (867) came down, up at the picture of the step, pressed anew | 0 of 46 | 46 of 46 |
| full: came down; up and down again between two steps | 0 of 46 | 46 of 46 |
| empty: the same | 0 of 46 | 46 of 46 |
| full: one press held: use begins no more than once | 40 of 46 (twice at H2, H9, H16: the level told again while entering) | 46 of 46 |
| full: down, up, down between two steps, then held: the same | 40 of 46 | 46 of 46 |
| full and empty: pressed 60 cm above at a picture with no step, at the grip by the step: nothing | 0 of 46 each (the edge was held) | 46 of 46 each |
| full and empty: outside, a tap between two steps, no place at the step: the body stays outside | 10 of 46 each (36 on the way in) | 46 of 46 each |
| full: a session starts with the trigger down at the grip: nothing | 0 of 46 | 46 of 46 |
| full: then one picture up and pressed anew: a plain press | 30 of 46 | 46 of 46 |
| full and empty: (858, H16's shape) session ends closed in the air, next starts open at the grip, closes before its first step: taken at that step | 0 of 46 each | 46 of 46 each |
| full and empty: in the spot, trigger held out of reach, then the place lost still down: still hidden; let go, pulled anew with no place: out | 0 of 36 each (got out at the loss) | 36 of 36 each |
| the shut spot, full: a session starts with the key down: no use | 0 of 2 | 2 of 2 |
| (858, the lead's place) H16, seed 8, body [41.2, 14], ended closed at step 22, back open at the grip, closed before 23 | 0 of 2: no pulse by step 47 | 2 of 2: held at 23, one pulse, on its way in |
| a switch, a lure: the title's trigger still down in the night | 0 of 2 each (use at the night's step 2) | 2 of 2 each |
| a switch, a lure: a session starts with the trigger down | 0 of 2 each | 2 of 2 each |

The lead's H16 result of 858 ("no pulse even by 43") is so reproduced in Node before, and gone after. That is Node; the compiled pair under the emulator is yours to measure.

## Kept (controls and lines that passed before and pass after)

30 CONTROL lines and 25 other asked lines. Among them: an ordinary take, carry and letting-go; closed then opened between two steps (taken, let go at the next, with its swing where the hand moved); a full hand held 30 steps; the controller wholly gone 5 steps and back closed (817); the headset's menu; a carry across a session with 5 flat steps between; a thing taken with the keys and a session starting with the grip OPEN (kept until an actual close and open); a tap of one whole picture; a press that waits; a press held: one pulse; a hold that the controller's loss for one picture between two steps never ended (827, the empty hand: 46 of 46); in the spot with no place: a fresh pull and a tap get out; a switch's and a lure's tap, also with the place lost at the step (judged where the tap was made: not taken away); a session starting with the trigger up: a pull at the next picture works.

A due letting-go, the cases that must NOT fall (all pass before and after; before nothing ever fell): back closed; the keys threw it and took the same thing anew; a new night in which the keys take the same thing; the keys threw it and took another.

## Told, not asked (the same before and after)

- **A due letting-go does not live through flat steps.** With 5 steps of the flat game between and nothing pressed, the hand back open: nothing falls, 18 of 18 (owed and waiting alike); the thing is kept until an actual close and open. This is my conservative limit, see below.
- A tap of the empty hand's grip between two steps at an edge does nothing (0 of 46); a tap of one whole picture pulses at the 16 places where the edge is only taken. A full hand's tap of either kind pulses at those 16. Not changed.
- (871) Full hand, the controller wholly gone for one picture between two steps, back with the trigger down: the hold has ended (46 of 46). Not changed.
- The shut spot: a tap with the place lost still tells its use (the game says its own line; the body stays outside). Left narrow on purpose; one line to change if you want it silent.
- **The headset's menu:** a trigger pulled while the menu is up and still down when it is gone begins one use at a switch and at a lure (2 of 2 each). Not this trial's (menu and panels are apart, 871). It is an action from a held trigger at a return, so I name it.

## One old line fails on the pair

xranchor, written for mail 685: "the headset goes off and on with a letting-go owed: no throw from before, in the 12 pictures after". Before: 0 throws. After: 1 throw in each of its 4 runs, buzz 0. In that run no body step falls between the two sessions and the hand comes back open, so this is exactly the motionless drop that 875 allows (WORKED OUT from the code: such a drop is always told with speed 0; in xredge the same shape is MEASURED at 0 m/s, 18 of 18). The old line's own note said "a ruling of the lead's if it is to fall". I did not change the line. If the trial is taken, that line must say "falls once, still"; if you want no drop at all, the rule is one line to remove.

## Limits and choices to rule on

1. **Flat steps cancel a due letting-go.** src/xr cannot see what the keys do with the body. The body's state has no count of takings, so "the same carry" cannot be told from "thrown and taken up anew" by the thing's number alone. I therefore keep the due letting-go only where the body's step count is exactly the one this source expected (no step by anyone else). STATED, not measured: how many flat steps really fall between a session's end and the next one's start in the page; if the flat game runs on meanwhile, the drop will in practice not happen and the thing is kept (the safe side of 817). If you want it to live through flat steps: REQUEST: (Night) the body's state tells a count that goes up at every taking of a thing and is never reset inside a night. Only if wanted; nothing waits on it.
2. **Reach at both places.** A closing now takes the edge only if the hand had its place and was in reach at the picture of the closing, and is in reach at the step. Before, the step alone counted. So a closing made at a picture where the hand had no place takes nothing, even if the place is back by the step. That follows "no delayed action for an old or out-of-reach press"; it is stricter than before.
3. **A session that starts with no end before it** (READ in src/xr/index.js, not run): the input is reset before the source there, so a full hand's opening that waited for its step is forgotten and the thing is kept. The other shape (taken and owed) is remembered.
4. **A pull at the step right after a pulse step** tells use at two steps running; the body's own press needs a step without use between (src/game/body.js), so that second tap is not a press. It was so before.
5. **Callers that tell way.step the level alone** (tools/lib/cover-cue-check.mjs, way-cue-check.mjs: not mine) are answered by the old lines, kept for them. READ: the same statements as before on that path. Not run: both tools refuse a branch where input.js differs.
6. Not asked here: the right hand's grip (the wheel), the pieces of a fault beyond the existing controls (xrback, xrenter: unchanged results), a title-held GRIP at a thing (a level closed since the session began takes nothing: asked), the tuning panel, the settings board.
7. "The keys threw it and took the same thing anew": the scripted keys managed the second taking in 8 of 18 places; the line is asked there and holds trivially in the other 10.

## Files

- `xr-73-last-edge.bundle` (above).
- `vr230/xredge-before2.json.gz` 470,530 B; the JSON inside 21,752,042 B, sha256 06b07db3e37d2aebd713c850812215f1b92a2d7e73dede6bcbe7ee51c0251f21.
- `vr230/xredge-after.json.gz` 468,704 B; the JSON inside 21,917,047 B, sha256 aa94e4121b37f08a66023d6cb70dd266e7e1103854599811cc3b434b97919aeb.
- Kept here uncompressed (833): both, and the first before-run xredge-before.json 21,750,462 B sha256 214cd703f782a1ce60eb4758498b11d9de94c4cef05b82d89c06a2d595a617d1, under out/work/wt10/out/work/.
- To repeat: `node tools/xredge.mjs --name=<tag>` on the tip (10 s); before: add `--xr=8dc784b911608fa1158e536a39be9a376a500ad0`.

## Every line of xredge, before and after

| # | kind | before | after | count before | count after | line |
|---|---|---|---|---|---|---|
| 1 | NOTE | told | told | 9 of 9 | 9 of 9 | the things judged |
| 2 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL a thing: closed at a whole picture: taken; closed 20 steps: kept; opened: let go once |
| 3 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL a thing: closed then opened between two steps: taken at the step, let go at the next, once |
| 4 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL a thing: the same with the hand moving: it leaves with the swing (faster than 0.1 m/s) |
| 5 | ASKED | FAIL | PASS | 0 of 18 | 18 of 18 | (858) a thing: the session's first pictures closed, open, closed, all before its first body step: taken at step 1, KEPT for 20 steps closed; opened: let go once |
| 6 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | (858) a thing: the same, and the session ends and another starts between steps 1 and 2 (no flat step), closed all the while: kept; opened: let go once |
| 7 | ASKED | FAIL | PASS | 0 of 18 | 18 of 18 | a thing: a level closed since the session began takes nothing; opened then closed between two steps: taken and KEPT |
| 8 | ASKED | FAIL | PASS | 0 of 18 | 18 of 18 | a thing: closed, opened, closed between two steps: taken and KEPT |
| 9 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL a thing: opened, closed, opened between two steps: taken, let go at the next step, once |
| 10 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL the hand full: held closed 30 steps: kept |
| 11 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the hand full: opened then closed again between two steps: let go ONCE at that step; nothing taken by that closing or by the level held 20 steps after |
| 12 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the hand full: opened, closed, opened between two steps: let go once, nothing taken |
| 13 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL (817) the hand full: the controller wholly gone 5 steps, back closed: kept; opened: let go once |
| 14 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL the hand full: the headset's menu up (the night holds), back closed: kept; opened: let go once |
| 15 | CONTROL | PASS | PASS | 18 of 18 | 18 of 18 | CONTROL (817) a carry across a session (5 flat steps between), the grip closed: kept; opened: let go once |
| 16 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | (817) a thing taken up with the keys; a session starts with the grip OPEN: kept 20 steps; closed: kept; opened: let go once |
| 17 | ASKED | FAIL | PASS | 0 of 18 | 18 of 18 | a letting-go still due (empty hand, closed then opened between two steps, taken; the session ends before the next step); a session starts, no flat step between, the hand OPEN: that thing falls once, at 0 m/s |
| 18 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the same (owed), the hand back CLOSED: kept; opened: let go once |
| 19 | NOTE | told | told |  |  | (told, not asked) the same (owed), 5 steps of the flat game between with nothing pressed, the hand back open |
| 20 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the same (owed), the keys threw it and took the SAME thing up anew between; the hand back open: nothing falls, it is kept (asked where the keys did take it anew) |
| 21 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the same (owed), a NEW NIGHT between in which the keys take the same thing up; the hand back open: nothing falls (asked where the keys did take it) |
| 22 | ASKED | FAIL | PASS | 0 of 18 | 18 of 18 | a letting-go still due (full hand, opened at a picture with no step; the session ends before that step); a session starts, no flat step between, the hand OPEN: that thing falls once, at 0 m/s |
| 23 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the same (waits), the hand back CLOSED: kept; opened: let go once |
| 24 | NOTE | told | told |  |  | (told, not asked) the same (waits), 5 steps of the flat game between with nothing pressed, the hand back open |
| 25 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the same (waits), the keys threw it and took the SAME thing up anew between; the hand back open: nothing falls, it is kept (asked where the keys did take it anew) |
| 26 | ASKED | PASS | PASS | 18 of 18 | 18 of 18 | the same (waits), a NEW NIGHT between in which the keys take the same thing up; the hand back open: nothing falls (asked where the keys did take it) |
| 27 | ASKED | PASS | PASS | 2 of 2 | 2 of 2 | a letting-go still due; the keys threw that thing and took ANOTHER; the hand back open: nothing falls |
| 28 | NOTE | told | told |  |  | the spots judged |
| 29 | CONTROL | PASS | PASS |  |  | CONTROL every run at a spot begins as meant: the thing taken by an ordinary close and carried (the hand full), or nothing in the hand |
| 30 | NOTE | told | told |  |  | the hand full: what a plain press of the trigger at the grip and the stroke after it does (counted over the places) |
| 31 | CONTROL | PASS | PASS | 46 of 46 | 46 of 46 | the hand full (its trigger): CONTROL a press at a picture between two steps, still down at the step: what a plain press does |
| 32 | CONTROL | PASS | PASS | 46 of 46 | 46 of 46 | the hand full (its trigger): CONTROL pressed 60 cm above the grip and brought to it: nothing (it came closed; an out-of-reach press does nothing later) |
| 33 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand full (its trigger): (867) came to the grip down (nothing); down at a picture with no step, UP at the picture of the step; pressed anew at the next step: what a plain press does |
| 34 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand full (its trigger): came to the grip down (nothing); UP and DOWN again between two steps (down at both steps): taken anew: what a plain press does |
| 35 | NOTE | told | told |  |  | the hand full: (told) a tap between two steps (down with no step, up at the step) at the grip |
| 36 | NOTE | told | told |  |  | the hand full: (told) a tap of one whole picture at the grip |
| 37 | ASKED | FAIL | PASS | 40 of 46 | 46 of 46 | the hand full (its trigger): one press held at the grip for more than two rules steps, the hand not moved: no more than one pulse, and use begins no more than once |
| 38 | ASKED | FAIL | PASS | 40 of 46 | 46 of 46 | the hand full (its trigger): down, up, down between two steps, then held: no more than one pulse, and use begins no more than once |
| 39 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand full (its trigger): pressed 60 cm above the grip at a picture with no step, the hand at the grip and still down at the picture of the step, then held: no edge, no use, no pulse (a press out of reach does nothing later) |
| 40 | NOTE | told | told |  |  | the hand full: (told; 871) pressed at the grip, the controller wholly gone for ONE picture between two steps, back with the trigger still down, then the stroke |
| 41 | ASKED | FAIL | PASS | 10 of 46 | 46 of 46 | the hand full (its trigger): OUTSIDE, the place alone lost: a tap of the trigger between two steps, no place at the step or after, then the place back: no use told, no pulse, the body outside (at a spot shut for the night, which nobody gets into: no pulse, the body outside; its use is left as it was) |
| 42 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand full (its trigger): OUTSIDE, the place alone lost: a trigger press that waits, no place at the step, held for more than one rules step, the place back still down, let go: no use told, no pulse, the body outside |
| 43 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand full: then pressed anew with the place: what a plain press does |
| 44 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand full (its trigger): a session starts with the trigger already down at the grip, for more than one rules step; up for one picture: no use told, no edge, no pulse, the body outside |
| 45 | ASKED | FAIL | PASS | 30 of 46 | 46 of 46 | the hand full: then, after that one picture up, pressed anew: what a plain press does |
| 46 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand full (its trigger): a session starts with the TRIGGER down and no place told, for more than one rules step; up for one picture: no use told, the body outside |
| 47 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand full: then pressed anew with the place: what a plain press does |
| 48 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand full (its trigger): (858, H16's shape) a session ends with the trigger down in the air; the next starts up at the grip, down before its first step: the edge is taken at that step, and the stroke does what a plain press does |
| 49 | NOTE | told | told |  |  | the hand full: IN THE SPOT (got in by the trigger at the edge, waited until hidden, the hand at the grip inside) |
| 50 | CONTROL | PASS | PASS | 36 of 36 | 36 of 36 | the hand full (its trigger): CONTROL in the spot: the trigger at the grip inside and the stroke: out |
| 51 | CONTROL | PASS | PASS | 36 of 36 | 36 of 36 | the hand full (its trigger): CONTROL in the spot, no place told: the trigger pulled anew: out |
| 52 | CONTROL | PASS | PASS | 36 of 36 | 36 of 36 | the hand full (its trigger): CONTROL in the spot, no place told: a tap of the trigger between two steps: out |
| 53 | ASKED | FAIL | PASS | 0 of 36 | 36 of 36 | the hand full (its trigger): in the spot: the trigger held 60 cm above the grip inside (nothing), then the place lost with it still down for more than one rules step: still hidden; let go and pulled anew, no place: out |
| 54 | NOTE | told | told |  |  | the hand empty: what a plain press of the grip at the grip and the stroke after it does (counted over the places) |
| 55 | CONTROL | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): CONTROL a press at a picture between two steps, still down at the step: what a plain press does |
| 56 | CONTROL | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): CONTROL pressed 60 cm above the grip and brought to it: nothing (it came closed; an out-of-reach press does nothing later) |
| 57 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): (867) came to the grip down (nothing); down at a picture with no step, UP at the picture of the step; pressed anew at the next step: what a plain press does |
| 58 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand empty (its grip): came to the grip down (nothing); UP and DOWN again between two steps (down at both steps): taken anew: what a plain press does |
| 59 | NOTE | told | told |  |  | the hand empty: (told) a tap between two steps (down with no step, up at the step) at the grip |
| 60 | NOTE | told | told |  |  | the hand empty: (told) a tap of one whole picture at the grip |
| 61 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): one press held at the grip for more than two rules steps, the hand not moved: no more than one pulse, and use begins no more than once |
| 62 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): down, up, down between two steps, then held: no more than one pulse, and use begins no more than once |
| 63 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand empty (its grip): pressed 60 cm above the grip at a picture with no step, the hand at the grip and still down at the picture of the step, then held: no edge, no use, no pulse (a press out of reach does nothing later) |
| 64 | CONTROL | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): CONTROL (827) a hold that was never ended: pressed at the grip, the controller wholly gone for ONE picture between two steps, back still closed at the step, then the stroke: what a plain press does (one use, one pulse, the same phase; not judged: at which picture) |
| 65 | ASKED | FAIL | PASS | 10 of 46 | 46 of 46 | the hand empty (its grip): OUTSIDE, the place alone lost: a tap of the trigger between two steps, no place at the step or after, then the place back: no use told, no pulse, the body outside (at a spot shut for the night, which nobody gets into: no pulse, the body outside; its use is left as it was) |
| 66 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): OUTSIDE, the place alone lost: a trigger press that waits, no place at the step, held for more than one rules step, the place back still down, let go: no use told, no pulse, the body outside |
| 67 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty: then pressed anew with the place: what a plain press does |
| 68 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): a session starts with the grip already down at the grip, for more than one rules step; up for one picture: no use told, no edge, no pulse, the body outside |
| 69 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty: then, after that one picture up, pressed anew: what a plain press does |
| 70 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty (its grip): a session starts with the TRIGGER down and no place told, for more than one rules step; up for one picture: no use told, the body outside |
| 71 | ASKED | PASS | PASS | 46 of 46 | 46 of 46 | the hand empty: then pressed anew with the place: what a plain press does |
| 72 | ASKED | FAIL | PASS | 0 of 46 | 46 of 46 | the hand empty (its grip): (858, H16's shape) a session ends with the grip down in the air; the next starts up at the grip, down before its first step: the edge is taken at that step, and the stroke does what a plain press does |
| 73 | NOTE | told | told |  |  | the hand empty: IN THE SPOT (got in by the grip at the edge, waited until hidden, the hand at the grip inside) |
| 74 | CONTROL | PASS | PASS | 36 of 36 | 36 of 36 | the hand empty (its grip): CONTROL in the spot: the grip at the grip inside and the stroke: out |
| 75 | CONTROL | PASS | PASS | 36 of 36 | 36 of 36 | the hand empty (its grip): CONTROL in the spot, no place told: the trigger pulled anew: out |
| 76 | CONTROL | PASS | PASS | 36 of 36 | 36 of 36 | the hand empty (its grip): CONTROL in the spot, no place told: a tap of the trigger between two steps: out |
| 77 | ASKED | FAIL | PASS | 0 of 36 | 36 of 36 | the hand empty (its grip): in the spot: the trigger held 60 cm above the grip inside (nothing), then the place lost with it still down for more than one rules step: still hidden; let go and pulled anew, no place: out |
| 78 | NOTE | told | told |  |  | a spot shut for the night |
| 79 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL the shut spot, the hand full: a plain press at its grip, held: one pulse, one use, the game says its own line, the body outside |
| 80 | ASKED | FAIL | PASS | 0 of 2 | 2 of 2 | the shut spot, the hand full: a session starts with the key down at the grip: no use told, no pulse |
| 81 | NOTE | told | told |  |  | the shut spot, the hand full: (told) a tap of the trigger between two steps, the place lost at the step |
| 82 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL the shut spot, the hand empty: a plain press at its grip, held: one pulse, one use, the game says its own line, the body outside |
| 83 | ASKED | PASS | PASS | 2 of 2 | 2 of 2 | the shut spot, the hand empty: a session starts with the key down at the grip: no use told, no pulse |
| 84 | NOTE | told | told |  |  | the shut spot, the hand empty: (told) a tap of the trigger between two steps, the place lost at the step |
| 85 | ASKED | FAIL | PASS | 0 of 2 | 2 of 2 | (858, the lead's place) H16, seed 8, the body at [41.2, 14], the hand empty: the session ends at body step 22 with the grip closed in the air; the next starts open at the grip, closes before step 23, is in reach at 23: the edge is held at 23, one pulse and the body on its way in by step 43 |
| 86 | NOTE | told | told |  |  | a switch and a lure (the plain trigger, no hiding spot in front) |
| 87 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a switch: a tap of the trigger of one whole picture: one use, at its step |
| 88 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a switch: a tap between two steps: one use, at the step |
| 89 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a switch: a tap between two steps, the place alone lost at the step: one use, at the step (judged where the tap was made: it is not taken away) |
| 90 | ASKED | FAIL | PASS | 0 of 2 | 2 of 2 | a switch: the trigger pulled at the title (the night's start) and still down through the night's first steps: no use; up for one picture; pulled anew: one use |
| 91 | ASKED | FAIL | PASS | 0 of 2 | 2 of 2 | a switch: a session starts with the trigger down, for more than one rules step: no use; up for one picture; pulled anew: one use |
| 92 | NOTE | told | told |  |  | (told, not asked: the headset's own menu is not this trial's) a switch: the trigger pulled while the menu is up and still down when it is gone |
| 93 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a switch: a session starts with the trigger up; pulled at the very next picture: one use, no delay |
| 94 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a lure: a tap of the trigger of one whole picture: one use, at its step |
| 95 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a lure: a tap between two steps: one use, at the step |
| 96 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a lure: a tap between two steps, the place alone lost at the step: one use, at the step (judged where the tap was made: it is not taken away) |
| 97 | ASKED | FAIL | PASS | 0 of 2 | 2 of 2 | a lure: the trigger pulled at the title (the night's start) and still down through the night's first steps: no use; up for one picture; pulled anew: one use |
| 98 | ASKED | FAIL | PASS | 0 of 2 | 2 of 2 | a lure: a session starts with the trigger down, for more than one rules step: no use; up for one picture; pulled anew: one use |
| 99 | NOTE | told | told |  |  | (told, not asked: the headset's own menu is not this trial's) a lure: the trigger pulled while the menu is up and still down when it is gone |
| 100 | CONTROL | PASS | PASS | 2 of 2 | 2 of 2 | CONTROL a lure: a session starts with the trigger up; pulled at the very next picture: one use, no delay |
