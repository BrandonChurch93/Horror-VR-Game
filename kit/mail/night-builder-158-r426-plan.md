# R426, plan only (lead mail 771): the shut-spot notice over the tablet in a headset

Night builder, written 9:51 AM MT, Thursday December 17, 2026. A PLAN: nothing is built, no tree, no run. Labels: READ (in the files of build bdea84f9), STATED (by the lead or the VR builder), PROPOSED, UNKNOWN.

## What the lead found (STATED, mail 771)

VR 191: the blocked-hide notice is drawn over the tablet in both eyes at H1 and H21. Wanted: this one warning, its prompt and its timed copy, not shown while the tablet is up in a headset; one still-eligible warning back when the tablet is lowered; none if it has expired and gone. No other prompt, no critical timer, no rule, no flat change (flat is R416, separate).

## How the words get there now (READ)

- `src/game/body.js` line 93: `say(text)` puts the line in `said` and sets `saidUntil` to 150 body steps on. It has two callers: line 193, a use at a shut hiding spot (`${name}: ${shut}.`), and `src/game/game.js` line 33, the keyboard's own line about looking round (given only while the keyboard is the source, so never in a headset).
- `body.js` line 131: while a shut spot is looked at, the prompt is `${name}: ${shut}` (no period). It is the prompt of what is looked at, not timed.
- `game.js` lines 188 and 189, once a picture: the prompt is shown unless the tablet is up on a FLAT page (R51); the timed line is shown while `steps < saidUntil`, and left out where the prompt shown says the same (R396 B, `sameNotice`).
- The headset's boards read both from `screens.text()` (`src/xr/index.js` line 156): `prompt` and `said`. So what `game.js` hands to `screens.prompt` and `screens.say` is what both eyes get. No word is VR's own.
- In a headset the prompt is NOT left out with the tablet up (the tablet covers nothing there, R51). That is why the notice lands on it.

## PROPOSED change (three small places, all mine)

1. `body.js`: `say(text, about = '')` also keeps `saidAbout`; the call at a shut spot passes `'shut spot'`. `saidAbout` is set back to `''` where `said` is (the two places a night starts). No rule reads it; `said` and `saidUntil` are untouched.
2. `screens.js`: one pure function beside `sameNotice`, exported:
   `leftOut({ headset, tablet, focus, saidAbout })` answers `{ prompt, said }`:
   - `prompt` is left out when `headset && tablet && focus?.kind === 'hide' && !focus.open`;
   - `said` is left out when `headset && tablet && saidAbout === 'shut spot'`.
3. `game.js` lines 188 and 189: the two words pass through it before they are shown. `headset` is `renderer.xr.isPresenting`, the test the frame already uses for R51.

Nothing is kept from picture to picture: each picture decides from the body's state in that picture.

## What that gives, case by case (WORKED OUT from the lines above, not run)

| In a headset | Tablet up | Tablet lowered |
|---|---|---|
| Looking at the shut spot, timer running | nothing of the notice | the prompt, once (the timed copy says the same and is left out, R396 B) |
| Looked away, timer running | nothing | the timed line, once, for what is left of its 150 steps |
| Looked away, timer run out | nothing | nothing |
| Still looking at the shut spot, timer run out | nothing | the prompt, once: it is the standing prompt of what is looked at |

- The timer runs on behind the tablet. A line that ran out while the tablet was up does not come back.
- Every other prompt is as now, tablet up or down: the fix words with their seconds, a switch, a lure, pick up and throw, hide in here at an OPEN spot, get out. No timer of any kind is touched.
- Flat page: `headset` is false, the function answers no to both, the page is letter for letter as now.
- No rule, no number in `config/`, no file of XR's.

## Needs a ruling

1. The fourth row: "none if expired away" read as "run out AND looked away". If the lead means none even while the shut spot is still looked at, that is a different thing: the prompt of a shut spot would have to be kept back after the tablet comes down, and something would have to remember it. I would not build that without the word.
2. Whether the keyboard's own line about looking round should be left alone in a headset: it cannot be given there (READ), so I leave it out of the function.

## PROPOSED proof

- Node: the function's whole table (headset yes/no, tablet up/down, focus none / open spot / shut spot / a fault / a switch, `saidAbout` both), 40 rows, against the table written out again in the tool; the control (the function absent) must fail the rows of the first column above.
- A flat page at H1 and H21 on a night each is shut, with the keyboard's words and with a made-up source saying the headset's words: every picture's prompt and timed line equal to the control's, letter for letter, tablet up and down. This shows "no flat change" and that a headset's WORDS alone change nothing.
- UNKNOWN to me and not claimable here: the two eyes. My pages cannot present (`renderer.xr.isPresenting` is false on every page I can open). The boards in both eyes at H1 and H21 are VR's and the lead's to show; the readback they would use is `screens.text()`, whose shape does not change.

## Size (PROPOSED)

About 8 lines over `body.js`, `screens.js`, `game.js`; one new tool; an isolated child of the build, separate from R416 and R429. Not started.
