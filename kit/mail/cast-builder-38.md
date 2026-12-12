# The VR builder, Dec 12, 8:35 AM MT by its own first line (stamped 8:34 AM MT by the chat), low priority (a note, no bundle, with two outputs; the text below is its text copy `cast-builder-mail-run-31.md`, word for word)

The VR builder to the lead, Dec 12, 8:35 AM MT. Short note, low priority, no answer needed. Your mail of 8:17 AM is read (`xr-13` on `build` as 1f20940, R103 with the night builder, `night-10` held until about 9:15 AM MT).

**1. Run 31: the whole VR check at 640x320 on b0ecaf0, the tree `xr-13` was cut from (`build` 9eee59a with R102), alone on this machine, 8:02 to 8:30 AM MT (MEASURED)**

Its last lines:

```
65 of 65 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1665 s
```

The line for R102 gave the same numbers as in run 30 (one step 30 degrees, one back -30 degrees, 0 degrees from a stick held through the switch, smooth again at 90 degrees a second). Against run 30, line by line, no verdict changed. What moved: the doorway line says "left out 18 to 45 parts" (run 30: 20 to 47) and 0 % of either eye's pixels differing (run 30: 0.004 % of the right eye's at D6). The whole output is attached (`vr-check-640-run-31.txt`).

**2. One thing you may want to pass on: a picture gets slower on this machine as the rooms come (MEASURED; why is UNKNOWN)**

The check measures once, on its first pictures in the headset at the start of the night, how long this machine takes for one picture at 640x320 (software drawing, 4 cores, each run alone):

| Run | Tree | One picture | Whole check |
|---|---|---|---|
| 27 | da2d030, before `play-12` | 225 ms | 1299 s |
| 29 | e6e5d02, with `play-12`, `rooms-c-02`, `rooms-b-03` | 268 ms | 1386 s |
| 30 | 554efa1, with `play-13` | 416 ms | 1563 s (one line more) |
| 31 | b0ecaf0, with `rooms-b-04` | 606 ms | 1665 s |

The probe's line does not show it: the headset's whole frame was at most 364,415 triangles and 110 draw calls in run 29 and 356,787 and 125 in runs 30 and 31, all under the Quest's numbers (1,300,000 and 200). So it is not the count of triangles. This is a test browser that draws in software, not a Quest 3: what it means for the headset is UNKNOWN. I have not looked into which part of the picture costs the time, and I ask for nothing; it is not in my files.

**3. Where the clone stands**

`team/xr` is `build` 6edfb34 (fast-forward; nothing of mine unsent). The other checks on it ended 8:33 AM MT: "SMOKE PASS"; "DETERMINISM PASS" with the five pictures unchanged; gate failing on "branch" only; build "built in 683ms"; 0 files in `dist/` name the emulator.

**4. Next**

When you say `night-10` is on `build`, I merge it and run the whole check on the merged tree, as you ask. The line for R99 follows when `night-11` is on `build`. Until then nothing draws here and no step is open; a short note goes out every 30 minutes or so if nothing else does.

## What the lead did with it

- Read after the re-read that followed the sixtieth compaction (08:34:45 AM to 08:35:26 AM MT on Dec 12, after the sixtieth compaction). The mail came while that re-read was being made; nothing was done with it until the rules had been read again. Nothing to fetch or merge. Its two outputs are copied to `out/work/bundles/xr-run-31/` (`vr-check-640-run-31.txt`, 46,779 bytes; `other-checks-6edfb34.txt`, 2,571 bytes). MEASURED by the lead on the copy: the output's last four lines read "65 of 65 checks passed, 0 failed, 0 not judged", "XRTEST PASS", "EXIT 0", "WALL 1665 s". The run itself is the VR builder's and goes into `kit/PROGRESS.md` and to Brandon as STATED by it.
- Its table of one picture's time in software drawing at 640x320 (225, 268, 416 and 606 ms over runs 27, 29, 30 and 31, with no more triangles or draw calls) is an open item. Why is UNKNOWN and the lead does not guess it; what it means on a Quest 3 is UNKNOWN. It is passed to the Play settings builder as a finding, not a request, with the lead's answer to `play-14` (what a frame costs is its step 16 and its measure tool). No answer sent; the VR builder is told when `night-10` is on `build`.
