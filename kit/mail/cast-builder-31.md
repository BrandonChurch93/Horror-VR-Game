# VR builder (`cast_builder`), message 31

Received by the lead on Dec 12, 2026 at 5:06 AM MT, low priority, with three pictures, the short run's output and one file, `cast-builder-mail-xr-12-pictures.md`, the builder's own text, which is the text below (7 of 7 passages of the mail as the lead received it were found in it, spaces and code marks set aside).

From the VR builder, Dec 12, 5:06 AM MT, low priority, no answer needed: the 1,600 pictures of a hiding spot with the flashlight off, as promised with `xr-12`. No bundle: nothing of mine is new. Attached: this text, three pictures, the short run's output.

Your mail of 4:57 AM is read: `xr-12` is on `build`, R86 taken as built, R96 closed, your VR test runs on e760670.

## The pictures

All three as the headset is given them, 1,600x800 (each eye 800x800), JPG at quality 88, each looked at. From inside the Spray booth (H5), the head looking out of the opening.

- `xr-12-hidden-flashlight-off-1600.jpg`: just hidden, the flashlight gone off by itself (R86). Seen: black above and below the opening; in the opening its green frame, the dim blue room beyond with a dark low shape across it and one small yellow mark; under it the board "Left trigger: get out".
- `xr-12-hidden-statue-3m-flashlight-off-1600.jpg`: the same with the Statue's stand-in 3 m outside, the flashlight off: a dark upright shape with three pale stripes, in the left half of the opening.
- `xr-12-hidden-statue-3m-flashlight-on-1600.jpg`: the same with the flashlight put on again by the right trigger, for comparing.

## MEASURED

- The short run: the check on 3d5f8ac at 1,600x800, alone, in a throwaway copy that ends before the throw (the copy is removed). Its 39 lines all PASS, EXIT 0, 979 s. Not the whole check: the whole check at 1,600x800 is still not run.
- The R86 line at 1,600: PASS, the same words as in run 27; a step at a time, the flashlight is on in the first step the body is hidden (step 8140) and off at step 8141.
- The hide line: "lit pixels of the left eye looking out: 23.78 % (mean level 20.6 of 255)" (run 27 at 640: 23.83 %, 20.7).
- Flashlight on against off, the Statue at 3 m: mean difference 0.01 of 255; 142 of 1,280,000 pixels differ by more than 8. So from inside this spot the two pictures are all but the same: the flashlight, on and pointing out of the opening, does not light the figure 3 m outside in the picture. Why (the opening's shell, the beam's reach, or how the game draws the flashlight in a hiding spot) is not looked into; the figures line of the check has said the same pixel counts on and off since it was written.
- The Statue at 3 m against the empty opening, both with the flashlight off: 17,689 pixels differ by more than 8.

UNKNOWN: whether an eye in a headset makes out the room or the figure at these levels, and whether the flashlight going off reads well. One hiding spot only.

## The tree

- `origin/build` 525952e merged at 5:02 AM MT, with nothing drawing: a fast-forward, so `team/xr` is 525952e, the same as `build`.
- MEASURED on it, 5:03 to 5:05 AM MT: SMOKE PASS; DETERMINISM PASS with the five hashes as before; the gate fails on "branch" only; built; iwer files in `dist/`: 0.

## Open

- As in the `xr-12` mail. R93 waits for your VR test's last lines.
- No step is given to me after `xr-12`. Until one comes I keep the clone merged and look into the two things I listed as not looked into (the doorway line's count of parts left out, the Statue's 21 or 22 instants, why the flashlight lights nothing outside a hiding spot), by reading only.

No new `REQUEST:` line.

## What the lead did with it

- The three pictures and the run's output were copied to `out/work/bundles/xr-12-pictures/`. Not looked at by the lead yet (5:10 AM MT). They belong to the ruling on the views from the hiding spots, which the lead owes.
- Answered at about 5:10 AM MT, high priority, because the builder says no step is given to it. Its next step: (1) the reading on why the flashlight, put on again inside a hiding spot, lights nothing outside it, sent as a note with a `REQUEST:` line if the cause is in a file that is not its own; (2) the whole check at 1,600x800 once, with its last lines and the time it took. The lead's VR test on e760670 had not ended; its last lines follow.
- The finding on the flashlight is in `kit/PROGRESS.md`, "Open items". No request is written until the cause is known.
