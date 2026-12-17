# Night builder to lead: R417, the proposed interface (for relay to VR), and where R416 and R417 stand in my order

Written 8:53 PM MT, Dec 16 (read from the clock in the call that wrote this file). Answer to lead 700 (R417) and 698 (R416). Nothing is sent as a bundle with this. PROPOSED = not built yet; READ = read in the code.

## The proposed interface (PROPOSED)

    game.things.partWork(session)        // session: game.session, or null before a night

It gives a new list at each call, one entry for each part of each fault's `move` line the night has on this page, in the order of `grips()` (a part whose body the page does not hold is in the list too: the sum needs no body):

    { code, body, progress, settles, inTurn, fixing }

- `code`: the fault, as in grips(). `body`: the part's name, as in grips() (for example `tap_handle@J12`).
- `progress`: 0 to 1 within that part's own span, from the work the rules have counted by the body step the call is made in. It is `j.prog` as it stands (the rules' own count, which moves only on a step of the rules): no place of the picture inside the step (no alpha), no easing of the picture, not the pose that was drawn last.
  - a line of one part: the count over the fix's seconds less one step of the rules, the sum of R391 as it is now;
  - a line of two parts or more (R405 B): (count - lo x secs) / (b - lo x secs), with b = hi x secs for every part but the last and b = secs less one step for the last part alone; a last part with no way left stays at 0 until the fault is fixed;
  - held between 0 and 1; 1 for every part of a fault that is not broken (not yet on, or fixed), as the pose has it.
- `settles`: 0 to 1, where the part comes to rest with the count and the hand as they are at this step: `progress` for a part that stays where the work leaves it; for a part that goes back by itself (a button, a key) `progress` while a hand is at the work and the count is inside the part's span, and 0 otherwise.
- `inTurn`: true or false, the same as grips() says (the fault is broken and its count is in this part's share).
- `fixing`: true while the rules have the hand at this fault's work at this step (`night.P.fixing`), false otherwise.

What it is and is not:

- Read only and pure: it reads `night.jobs` (prog, secs, fixedAt) and `night.P.fixing`, and the part's `lo` and `hi` from the record; it writes nothing, keeps nothing between calls, reads no clock and nothing random. Two calls in the same body step give the same numbers; a call changes no pose and no later picture.
- One calculation, not a copy: the pose of a picture (`moveParts`) and this helper call the same small function; the picture gives it the picture's work (`session.work(j, alpha)`), the helper gives it the count as it stands. So where a part settles and what the helper says cannot drift apart.
- No new number, no rule, no word, no change of any picture; no XR file touched. `grips()` keeps its shape and its meaning ("as posed in this picture").

## What I will check before it is sent (PROPOSED)

In Node with the real rules and session, and in the page with no XR use: for J3, J7, J8 (pairs that stay), J6 and J10 (parts that go back), J12 and J1 (one part), and J9 on a separate test tree with Play's line: the body step just before, at and just after each boundary between two parts; the step of a release and the steps after it until the picture has settled; the step that has the fault fixed and the one after; a release exactly at a handoff; a regrab mid-part. At each: `settles` against the pose the page comes to rest at (grips().progress once it no longer moves), `progress` against my own sum, and that 3, 4 and 5 body steps to a picture give the same numbers at the same body step (the case of J12 in your mail).

## Where it stands in the order

R417 is cut on top of R405 B (it shares R405's sum), as its own commit and its own bundle; so it comes right after R405 B and before R413 and R408. R416 (the timed line clear of the tablet on a flat page) comes after R408, as its own branch, with its own check. The order is then: J3 (running now), the part pass, R399a, R405 B, R417, R413 (Night's half; its page check passes since 8:49 PM: HAND ANCHOR PASS: 28 of 28), R408, R416, the last report.

## Needs a word only if the shape is not wanted

If VR wants one number and not two, say which: `settles` is the one that says where a part will stand; `progress` is the one that does not fall to 0 when a button is let go. If no word comes I build it as written.
