# VR builder · R434 (mail 882): the prompt outside a hiding spot · PROPOSAL ONLY

Written 12:48 PM MT, Thursday 17 December 2026. For the lead. No code, no branch, no game run, no browser. Nothing is changed.

Labels: MEASURED = read off a record or a picture here. READ = read in the code. WORKED OUT = arithmetic on READ and MEASURED numbers. STATED = said by someone else. UNKNOWN = not known.

## In short

1. The fault is real and its cause is plain (READ): outside a hiding spot the prompt's board is put down level in front of the head and is never looked at again for the head's pitch. Look up and it slides out of the bottom of both eyes.
2. `promptIn()` already tells it. Its formula, worked by hand for the lead's pose, puts the bottom of the board at 1.041 of the picture's height in both eyes, and row 2 of the words across the last row. That agrees with the lead's picture 567 to about 2 pixels of 640.
3. Proposed: put the board down turned to the head's pitch, so that it lies in the view as it does at level, and put it down again when `promptIn()`'s own reading says it is no longer whole and low in both eyes. It still stays where it is in the world between puts. No head lock, no change to the headset camera, no new number.
4. Three things need the lead's ruling before any scope (at the end).

## What happens now (READ, `src/xr/words.js`, `src/xr/numbers.js`, `src/xr/index.js`)

- The board is 0.9 m wide and 0.225 m high. `put()` lays it 1.2 m in front of the head by the head's turn only, its middle 0.38 m under the eyes (never under 0.3 m above the floor), upright, facing the turn.
- It then stays in the world. `keep()` puts it down again only when the head has turned more than 35 degrees from it or gone more than 0.4 m. The head's pitch is not looked at anywhere.
- The words are drawn over everything (no depth test, draw order 1000), with no backing, centred on the board. A prompt of size 0.28 is 72 of the drawing's 256 rows; a line that is too long wraps to a second row; a "said" line (0.24) may stand above it. With a said line and a wrapped prompt together the type is made smaller to fit (48, 56, 56 rows).
- Inside a hiding spot another path (`putInSpot`) lays the prompt on the dark shell under the opening. This proposal does not touch it.
- `promptIn()` (for the check only) gives, for each eye and from that eye's own lens, where the board's four corners fall in the picture, and `whole`: all four in front and inside.
- These files are the same on `team/xr` 84fafb30, `origin/build` 697bf144, 3dc76879 and 2ddb2f6b (MEASURED, `git diff` empty). The lead's db24cf9b is not in my repository; I take it to be the same in these files (not checked).
- The emulator (iwer 2.9.2) gives both eyes one and the same lens: 90 degrees high, as wide as half the canvas is to its height (90 degrees at 1280 by 640), the eyes 63 mm apart (READ in `node_modules/iwer/lib`). A real headset's lens is another, and not the same to the nose as to the ear: UNKNOWN here.

## `promptIn()` against the eye edges

How this was done. No game was run. `promptIn()`'s own formula was applied in Node, with three's matrices, to the board as `put()` lays it and to the rows of words as `draw()` lays them, for the emulator's lens. Script and output are attached (`promptmath.mjs`, `promptmath.txt`; scratch, not committed). All numbers in this part are WORKED OUT unless marked. "down" is the share of the picture's height from the top (over 1 is under the bottom edge); "across" from the left.

### The lead's pose, against the lead's picture

Pitch 0.4341079648782744 rad up (24.87 degrees), 0.009256983165049647 rad from the board's turn, eye 1.62 m, the board put down level.

| | left eye | right eye |
|---|---|---|
| board, as `promptIn()` would tell it | across 0.255..0.766, down 0.882..1.041, not whole | across 0.219..0.730, down 0.882..1.041, not whole |
| row 1 of two, worked out (a row 70 % of the board wide) | across 0.342..0.679, rows 579.2..606.7 of 640 | across 0.308..0.645, rows 579.2..606.7 |
| row 1, MEASURED on picture 567 (bright pixels) | across 0.345..0.677, rows 581..601 | across 0.311..0.642, rows 581..601 |
| row 2 of two, worked out | from row 618.9, would end at 648.3 (its middle) to 649.0 (its ends): about 70 % of its height in the picture | the same |
| row 2, MEASURED on picture 567 | from row 621 to the last row, 639; 26 bright pixels in the last row | from row 621 to 639; 33 in the last row |

Picture 567 holds the two eye views at their own size (its rows 84 to 723), so its pixels can be counted. The measured ink lies inside the worked-out box of each row, and the ends agree within 0.003 of the picture (2 pixels of 640). My count in the last row (26 and 33) is by my own threshold on a JPEG; the lead's 49 to 52 is by the lead's. Both say the same thing: the words cross the last row. One pose and one picture only.

At this pose a prompt of one row would still be whole (down 0.935..0.981). The fault shows with two rows, as in J8, and with a said line.

### Looking up, level and down; one and two lines

The board put down level, no turn. Pitch in degrees.

| | board | one row | said + one row | two rows | said + two rows |
|---|---|---|---|---|---|
| level: down | 0.611..0.705 whole | 0.645..0.672 | 0.631..0.686 | 0.626..0.691 | 0.622..0.695 |
| looking up: first touched by the bottom edge at | 22.69 | 26.07 | 24.60 | 24.13 | 23.71 |
| looking up: all of the words gone at | | 28.79 | 30.33 | 30.83 | 31.29 |
| looking down: the words lie across the middle of the picture from..to | | −16.14..−18.88 | | −14.10..−20.82 | −13.64..−21.24 |
| looking down: the words reach the top edge at | | −61.19 | | −59.15 | −58.69 |

So, on the emulator's lens: every prompt is cut from about 24 to 26 degrees up and gone by 31. Looking down, the words pass across the middle of the view, over whatever is looked at, between about 14 and 21 degrees; that is so today and nobody has reported it.

### A turn

The board stays until the turn is past 35 degrees. At level:

| | first eye | both eyes |
|---|---|---|
| the board's end leaves the side edge at | 23.45 | 25.44 |
| a row as wide as a row can be (88 % of the board) | 25.73 | 27.75 |
| a row 70 % wide (J8's first row) | 29.27 | 31.33 |
| a row 50 % wide | 33.34 | 35.43 (never, the board is put again at 35) |
| a row 30 % wide | 37.53 (never, the board is put again at 35) | 39.64 (never) |

So a wide row is cut at the side for the last 6 to 9 degrees before the board is put down again. With the head 15 degrees up the widest row is cut from 20.85 degrees of turn; 20 degrees up, from 18.74. After 0.4 m of walk straight at the board (the most before it is put again) the lowest of two rows is cut from 15.24 degrees up.

### What `promptIn()` tells, and what it does not

- It reads the board, not the words. The words lie inside the board, so it says "not whole" a little early (1.0 to 3.4 degrees of pitch before the words are touched) and never says "whole" while words are cut. For the check that is the safe side.
- It reads each eye by that eye's own lens, so it holds for any lens the session gives.
- It knows the picture's edge, not what the lens of a real headset hides near that edge: UNKNOWN.
- It does not say whether the words cover what is looked at. The middle of the picture is not in it.
- It was not run for this note. Its formula was; the agreement above is with one picture.

## The proposal

Only the path outside a hiding spot (`put` and `keep` for the prompt's board). Two changes and one guard.

1. **Where it is put.** As now, but turned as one piece about the head by the head's pitch at that moment. At level this is exactly today's place. At any other pitch the board lies in both eyes exactly as it does at level today (down 0.611..0.705, across 0.326..0.701 and 0.299..0.674): what is right at level is right everywhere. The head's pitch is already in the body's state (`body.state.head.pitch`, READ); `index.js` hands the boards the head's place and turn each frame and would hand over the pitch too. Nothing new is read from the headset.
2. **When it is put down again.** As now (35 degrees of turn, 0.4 m of walk), and also when, in either eye, the board is not whole or not wholly in the lower half of the picture. The first is `promptIn()`'s own `whole`; the second keeps the prompt "low in the view", which is what the numbers file says it is for. Both are read from each eye's own lens. No new number.
3. **The guard.** It is put down again only if that would cure it. So a head held where no place cures it (tilted far to one side: from 30.87 degrees on the emulator's lens) makes no flicker.

Between puts the board does not move: it never rides on the head. The headset's camera is not touched.

What that gives (WORKED OUT, emulator's lens, from a level put):

| the head | the board is put down again at |
|---|---|
| up to the lead's 24.87 and held there | 22.69; then down 0.632..0.728, whole in both eyes |
| up to 24.87 and back to level | 22.69 and 10.06; at level it then lies down 0.522..0.609, just under the middle |
| up to 70 | 22.72, 45.43, 68.15 |
| a turn at level | 23.45 (today 35) |
| down to −30 and back (if looking down is in scope) | −12.63, −25.26, −2.57 |
| down to −60 (if looking down is in scope) | −12.63, −25.26, −37.89, −50.52 |

At the rule's edge looking up the lowest row of two is at 0.975 of the picture and of three at 0.982: 16 and 11.5 pixels of 640 from the last row. That is the whole margin unless a number is added for it (question 3).

Where the board then stands, eye 1.62 m: put at 24.87 up its middle is 1.78 m up and 1.25 m out; at 45, 2.20 m up; at 70, 2.62 m up and 0.77 m out; at −30, 0.69 m up and 0.85 m out; at −60, 0.39 m up and 0.27 m out. It is always 1.26 m from the eyes, as at level.

## What is kept

- **Readable type**: sizes, wrapping and the drawing are not touched. The board faces the head at each put, so the words are not seen more aslant than today.
- **The timer**: the seconds are part of the night's own words. The board redraws when they change and is not put down again for that (READ, `frame()`: a put is asked for only when a prompt appears where there was none).
- **The target**: at a put the words lie 14 to 21 degrees under the line of sight, as at level. The lower-half rule is what stops them hanging over the target after the head comes back down.
- **Threats**: the words stay low. Nothing new is drawn.
- **Inside a hiding spot**: not touched. On leaving, the board is put down in front again, as now.
- **Controls**: no input is read or changed. Keyboard and mouse are not concerned (the boards are drawn only in a headset).
- **Comfort**: no head lock. The board jumps at a put, as it does today at 35 degrees of turn; it will jump more often (see costs).
- **Determinism**: the boards are not drawn in capture mode. To be shown again by smoke and determinism when built.

## R426 is another matter

R426 is about WHAT is shown WHEN: while the tablet is up no blocked-hide warning on either surface in either eye, one when it is lowered if still due. Night owns that gating; my part is the later strict test of what is visible. R434 is about WHERE one board lies against the edges of the eye, with nothing covering it. A cure for one does not cure the other, and neither needs the other's code. They meet in one place only: a prompt put down under a lowered line of sight would land near a tablet held low. That is a reason to leave looking down out of the first scope (question 1).

## Costs and what is not known

1. The board jumps more often: at about 23 degrees of looking up and of turning instead of only at 35 of turning. A snap turn of 30 degrees then moves it at every snap (today at every second one). How that feels: UNKNOWN.
2. After looking up and back the board rests higher than usual, just under the middle (down 0.522..0.609), until the next put.
3. The margin at the bottom edge is small (11 to 16 pixels of 640 on the emulator). What a real lens hides near its edge: UNKNOWN.
4. All thresholds here are for the emulator's lens. On a real headset they will differ; the rule itself reads the real lens, so it should hold, but that is not measured.
5. The words still pass over the hand and whatever else lies low in the view, as today.
6. The title and ending board and the long board use the same `put()` and have the same weakness further up (WORKED OUT by hand, not in the script: the title's bottom edge is 0.5 m under the eyes at 2.0 m, 14 degrees under level, so it meets the emulator's bottom edge at about 31 degrees up). Not asked, not proposed.

## Other ways looked at

| way | why not |
|---|---|
| a number of degrees of pitch, like the 35 of turn | simple, but blind to the lens: right on the emulator, UNKNOWN on a headset; and it needs a new number |
| lift the board or make it smaller | lifts the words toward the target, or makes the type and the seconds harder to read |
| let the board follow the head | a head lock; ruled out |
| put the words on the hand or the tablet | changes controls and runs into R426 |
| leave it, and word the prompt in one row | the night's words; and one row is still cut from 26 degrees up |

## The check, when scoped

One new tool of mine, `tools/xrprompt.mjs`, in the emulator, as a lane job (expected about 5 minutes; not timed yet). Nothing else is run.

- Poses: the lead's J8 pose as given in 882; level; up 15, 25, 45, 70; down 15, 30, 60; a smooth turn and snap turns both ways; a walk of 0.4 m; J7 as the control that must stay clean.
- Prompts: one row, two rows (J8), and a said line with each if the night gives one there.
- For every pose and each eye, two readings that do not lean on each other: `promptIn()` for the board and (added, for the check only) for the box of the words; and the picture itself, by the lead's own count of bright pixels in the last row and the first and last columns, and the box of the words' pixels against the worked-out box.
- Lines: before, the fault is found at the lead's pose in both eyes (the line must fail on today's build); after, no bright pixel at an edge at any pose; the board whole and low in both eyes at every picture; the board's place in the world unchanged between puts; the middle of the picture and the latch's own point free of words; type sizes as before; the seconds whole in the picture; inside a hiding spot the board's place the same before and after; the number of puts in each run told as a number.
- Then smoke and determinism with the five pictures, as for every bundle.

Files it would touch, all mine: `src/xr/words.js`, `src/xr/index.js`, the new tool; `src/xr/numbers.js` only if question 3 adds a number. Built bytes: not measured, no build was made.

## For the lead to rule

1. **Looking down.** (a) Leave it as today: the pitch used at a put is never below level, and the guard keeps the board still. Smallest change, cures what 882 measured. Or (b) the same rule both ways: the words never lie across the middle, at the price of a jump every 12.6 degrees down and a board near the hands and the tablet. I would take (a) first and hold (b) until R426 is settled.
2. **The side edges in a turn.** In (the board is put again at about 23 degrees) or out (the turn stays at 35 and a wide row stays cut for its last 6 to 9 degrees)? I would take them in: it is the same rule and the same reading.
3. **A margin.** None (the board's own edge is the margin), or one new number, a share of the picture kept free at each edge? Its right size cannot be found without a headset.

## What waits on whom

- The lead: these three rulings, and a scope if this is to be built. No code until then.
- Me: next the test of 887 (C5 on 2ddb2f6b, test only).
- Brandon: a headset, for the lens, the margin and how the jumps feel.
