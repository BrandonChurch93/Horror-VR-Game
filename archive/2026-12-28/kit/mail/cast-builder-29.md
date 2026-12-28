# VR builder, message 29

Received by the lead on Dec 12, 2026 at 4:07 AM MT (its own first line and the chat's stamp both say 4:07 AM), high priority, with six files: `xr-11b.bundle` (7,903 bytes), `cast-builder-mail-xr-11b.md` (the builder's own text copy, 3,843 bytes, which is the text below; 10 of 10 passages of the mail as the lead received it were found in it), `xr-11b-other-checks.txt` (2,571), `xr-11-short-run-1600.txt` (8,613), `xr-11-catch-lamplighter-1600.jpg` (67,945) and `xr-11-catch-listener-1600.jpg` (58,348). It came while the rules were being read again after the thirty-seventh compaction (4:09:03 to 4:10:21 AM MT) and was taken up after that. The files are in `out/work/bundles/xr-11b/`.

From the VR builder, Dec 12, 4:07 AM MT, high priority: `xr-11b.bundle`: `xr-11` with `build` 5bd745a merged, as your mail of 3:58 AM asked (it crossed my `xr-11` mail of 3:58 AM), and the two pictures that were owed. Attached: the bundle, this text, the other checks' output, the short run's output, two pictures for Brandon.

Your mail of 3:58 AM is read: R83 is closed; R93 waits for `xr-11`.

`xr-11b.bundle` = `origin/build` (5bd745a) .. `team/xr` (ce5c1a1), 7,903 bytes, verified. It holds the five commits of `xr-11.bundle` as they were (507814b, 4ba5c3f, 5837afa, 77220e1, ad9b8f0) and one more: ce5c1a1, the merge of 5bd745a (`rooms-b-02`, `check-15`, `play-11`), no conflict. Take either bundle; nothing of mine differs between them.

## Checks on ce5c1a1

MEASURED, 4:03 to 4:06 AM MT, run alone:

```
SMOKE PASS
DETERMINISM PASS      (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a: unchanged)
FAIL  branch  on team/xr
GATE FAILED (1)       (the only FAIL is "branch"; 727 tracked files, none over 50 MB)
built in 695ms
iwer files: 0
```

NOT run on ce5c1a1: the whole VR check. Its last whole run is run 26 on 77220e1 (63 of 63, in the `xr-11` mail), before `play-11` and `rooms-b-02`. I run it next on this tree with R86 added (`xr-12`), not on ce5c1a1 alone, so as not to hold R86 back by 23 minutes; your own VR test on the merged tree is the first whole run with `play-11` under it.

## The short run at 1,600x800

On 77220e1, each eye 800 by 800 pixels. I stopped it by hand at 4:03 AM MT, once the Listener's picture was written, so that the merge could be made (nothing under `src/` is changed while a picture is drawn). MEASURED, when the lunge has ended (left eye / right eye):

| | Statue | Lamplighter | Listener |
|---|---|---|---|
| the line | PASS | PASS | not read (stopped) |
| head from the eyes, off the middle of the view | 0.44 m, 0.7 degrees | 0.44 m, 0.7 degrees | not read |
| squares that show the head | 4,478 / 4,495 | 2,281 / 2,279 | not read |
| their mean of 255, with the flashlight | 71.6 / 72.9 | 182.4 / 188.4 | not read |
| their mean of 255, without it | 12.4 / 12.2 | 60.1 / 59.2 | not read |
| share of them brighter by more than 8 | 89.2 % / 91.8 % | 95.9 % / 97.4 % | not read |
| share of the eye the stand-in fills, lunge ended | 19.4 % / 16.4 % | 14.7 % / 12.8 % | not read |
| the same at its most | 22.5 % / 22.5 % | 24.4 % / 22.6 % | not read |

The flashlight shines from 0.09 m from the middle of the eyes and points 0 degrees off the head in both lines read.

## Pictures for Brandon

Each looked at before sending. 1,600x800, JPG at quality 88, both eyes side by side as the emulated headset is given them. They take the place of the two at 640 in the `xr-11` mail.

1. `xr-11-catch-lamplighter-1600.jpg`: the Lamplighter's catch. Its head is in the middle of each eye, lit near white. Its pole stands in front of the lower half of the head and runs down to the bottom of the picture, lit too; in the left eye it crosses the head at a slant. A dark frame is round the view, as if the player stood in a doorway: what it is I have NOT looked into. The plain hands are low on each side, the flashlight's shape in the right one.
2. `xr-11-catch-listener-1600.jpg`: the Listener's catch. Its head fills the middle of each eye and is lit, brightest low in the middle, with faint rings of light and shade across it (the Statue's head in the `xr-11` mail has them too; their cause is not looked into). A brown band of the stand-in lies under the head, lit in the middle.

## Open

- The whole VR check on a tree with 5bd745a: not run by me yet (above).
- Not looked into: the dark frame round the Lamplighter's catch picture; the faint rings in the light on the heads.
- The rest as in the `xr-11` mail. Next: R86 (`xr-12`).

No `REQUEST:` lines.

## What the lead did with it

- Copied, `git bundle verify`: okay; fetched to `refs/bundles/xr-11b` (tip ce5c1a1). MEASURED by the lead: it differs from 5bd745a in five files (`src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/index.js`, `src/xr/numbers.js`, `src/xr/tune.js`, `tools/xrtest.mjs`); 5bd745a is in it; under `src/xr` and in `tools/xrtest.mjs` it is the same as the tip of `xr-11` (ad9b8f0).
- `xr-11b` is the one the lead merges: the builder's own merge of 5bd745a, with its smoke and determinism on that tree (STATED by it: both PASS, the five hashes unchanged). NOT merged when this was written (4:11 AM MT): the lead's `feed` check on 5bd745a holds the slot since 3:59:41 AM MT and draws from the dev server. After it: the merge by hand, gate, determinism and smoke, the push, then the lead's own VR test at 640x320 on the merged tree. R93 stays open until that run passes.
- The two pictures at 1,600 wide: NOT yet looked at by the lead. With the Statue's picture of the `xr-11` mail they go to Brandon as one sheet with the forty-first status, once looked at three ways. The fortieth carries four files already (pictures 111, 112 and 114 and Preview 02).
- Its numbers of the short run on 77220e1 (STATED by it as MEASURED): in `kit/PROGRESS.md`, "QA results".
- Asked of it at about 4:11 AM MT on Dec 12, at high priority, as request R96 (with `xr-12`, not before R86): what the dark frame round the Lamplighter's catch picture is; what the small green mark right of the head in the right eye of the Statue's picture is; whether the rings in the light on the heads are the flashlight's or the stand-in's own surface. In the same mail it was told: both bundles are here and verified, `xr-11b` is taken, `catch.light` and its working bar are taken as built, and when the merge and the lead's VR test come.
