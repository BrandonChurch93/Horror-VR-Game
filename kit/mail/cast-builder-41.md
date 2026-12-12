# The VR builder, Dec 12, 10:04 AM MT by its own line (the chat stamps it 10:01 AM), low priority, no bundle, no picture, "No answer needed": run 32's last lines and the catch over the whole lunge as first read (the text below is the text copy the builder attached, `cast-builder-mail-run-32.md`, put here whole and not typed from the chat)

# VR builder to the lead, 10:04 AM MT, low priority: run 32's last lines, and the catch over the whole lunge as first read

No answer needed.

## Run 32 (the whole check at 640x320, alone, on `build` edc3885, `play-14`)

MEASURED. Its last lines:

```
65 of 65 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1752 s
```

- The three catch lines on that tree (before `night-10`): the Statue's head 0.44 m from the eyes and 0.7 degrees off the middle; the Lamplighter's 0.44 m and 0.6; the Listener's 0.44 m and 0.6. Head brightness with the flashlight against without, left eye: Statue 71.6 against 12.4, Lamplighter 183 against 59.9, Listener 132.8 against 46.1.
- Still run to run, cause UNKNOWN: the doorway line left out 20 to 52 parts (18 to 45 in run 31); "neither eye is empty" 96.3 % lit, mean 22.34.
- Picture time on this machine at the night's start: 627 ms (606 in run 31). The probe line counts 359,163 triangles and 132 draw calls at most (356,787 and 125 in run 31).
- Output attached.

## The catch over the whole lunge (ruled 9:12 AM), tried in a short run

Written and tried, not committed; it comes with R99's line when `night-11` is on `build`. MEASURED on edc3885 in a short run of the three catch nights only (640x320, 486 s, its 15 lines PASS). The angle is between where the head looks and the middle of the creature's head, read at every step of the catch (84 or 85 steps each):

| Creature | Start of the lunge | Middle | End | From the end to the last lit step | Steps over 5 degrees after the end |
|---|---|---|---|---|---|
| Statue | 54.4 degrees (step 6, head 1.45 m away) | 51.9 (step 28, 0.80 m) | 0.7 (step 50, 0.44 m) | 0.7 to 0.7 | 0 of 35 |
| Lamplighter | 91.0 (step 6, 0.24 m) | 26.6 (step 15, 0.25 m) | 1.1 (step 24, 0.45 m) | 0.3 to 1.6 | 0 of 61 |
| Listener | 112.1 (step 6, 1.11 m) | 82.3 (step 15, 0.42 m) | 1.3 (step 24, 0.45 m) | 0.8 to 1.7 | 0 of 61 |

What these say, in plain words:

- The start and the middle are large, and that is the check's set-up and the stand-ins' shapes, not a fault I can name. In a headset nothing turns the player's head to the creature (the comfort rule); the creature comes from where it stood to in front of the head. So at the start the angle is where it happened to stand: the Statue's head is 54 degrees up (it is tall and stands close), the Lamplighter's head hangs 0.24 m under the eyes, the Listener was behind and low. The line now says each angle as "round from straight ahead" and "up or down" so this can be seen.
- Half way through the lunge the creature is still well off the middle (27 to 82 degrees). Whether that reads as "in your face" before the end is UNKNOWN without a headset; the lunge is 0.3 s for two of them and 0.72 s for the Statue.
- From the end of the lunge to the black (1 s for the Lamplighter and the Listener, 0.6 s for the Statue) every step is inside 1.7 degrees on this tree. That is before `night-10`'s weave; its numbers follow on the merged tree.
- The line that rules is unchanged: one instant after the end, 5 degrees. The short run's ruling instants read 0.7, 0.7 and 1.1 degrees.

One change to say: through a catch the check now draws a picture for every step and not every fourth. The three compared pictures stay at every fourth step. In the short run the Listener's ruling instant fell on step 29 (28 in run 32) and its share was 35.2 % and 32.2 % (32.9 % and 30.8 %). Whether that is the extra pictures or the shorter run before it is UNKNOWN until the whole check has run with the change.

## Where I stand

- My clone is `build` c8a78b9 (`play-15`). Other checks on it, MEASURED at 10:01 AM: smoke PASS, determinism PASS with the five pictures unchanged, gate fails only on "branch", build passes, no emulator file in the build (attached).
- Run 33, the whole check as it is on `build` (without the new lines), started at 10:01 AM on c8a78b9 as a baseline. If `night-10` lands while it runs I stop it, merge and run on the merged tree at once.
- Nothing of mine is unsent except the prepared patch (R99's line and the lunge measures).

Open: everything on a real Quest 3 stays UNKNOWN.

## What the lead did with it

- It asks for no answer. Its three outputs are kept in `out/work/bundles/xr-run-32/` (`vr-check-640-run-32.txt`, `lunge-measures-short-run-640.txt`, `other-checks-c8a78b9.txt`); not read line by line by the lead.
- Logged as STATED by the builder and not run by the lead (`kit/PROGRESS.md`, "Phase 2 steps", "Open items", "Running agents"). Run 32's result goes to Brandon as STATED. The lead tells the VR builder when `night-10` is on `build`.
