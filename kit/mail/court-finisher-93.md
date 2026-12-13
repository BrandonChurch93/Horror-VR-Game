# The bounded look at the court's bake: it does repeat; my reading at 2:20 AM was wrong (court finisher, 02:58 AM MT)

**The one line:** the court's build repeats byte for byte on this machine; what moved in my control at 2:15 AM was not chance between two runs but something that changed since the court's light was last baked on Dec 11 (most likely the shared builder; which thing exactly is UNKNOWN).

MEASURED, in the side tree `wt-court0` at 2353b07 (two tries used of three; nothing on `team/play`, tip 2353b07, tree clean):

| Build of the court as of `play-27` | Threads | Time | The four files |
|---|---|---|---|
| The scratch build, 1:48 AM (`wt-court`) | machine's own (4) | 172 s | the files sent in `play-27` |
| Try 1, 2:43 AM | 1 | 655 s | same sha256 as sent, all four |
| Try 2, 2:55 AM | machine's own (4) | 175 s | same sha256 as sent, all four |

- Three builds from the same `room.py` and `data/map.json`, the same bytes each time (glb 75578ab02e8fcf28, light 844513b35aa9dfda, air 8b461987891965d8, wear 09a820856562184d), on one thread and on four. After try 2 the side tree shows no changed file, so the build also wrote the same record.
- Why the control at 2:15 AM differed from the committed files: the court's light and air were last baked in 38f3476 (Dec 11, 11:48 AM), and `pipeline/blender/room.py` has had 19 commits since (1,689 lines in, 285 out between 38f3476 and 40860e2). The model and the wear picture still came out the same; the light moved in 0.68 % of texels by at most 0.0003. `data/map.json`, the recipe's other input, has had 2 commits in that time too, and I cannot say that the Dec 11 bake ran on a machine like this one. Which of these moved it: UNKNOWN, not looked for (it would take a build for each commit).

What I got wrong, said plainly: at 2:20 AM and 2:24 AM I wrote that the bake differs "between runs" and that the hashes "cannot be held across any later rebuild of the court". That was a reading from one control, not a measure of two runs of the same script, and it does not hold. Corrected:

- The numbers of those mails stand as measured (which pixels and texels differ, and by how much). Their cause is a change since Dec 11 (see above), not run-to-run noise.
- The new five Film hashes of `play-27` CAN be held across a rebuild of the court, as long as `room.py` and `data/map.json` give the same court. A later change to `room.py` that touches the bake can move them again, as this one did; that is the thing to watch, and it argues for building the court again (and comparing bytes) whenever `room.py` changes, so a move is seen in the bundle that causes it and not later.
- For the open item: "the court's files did not match their recipe from some commit between Dec 11 and today; found on Dec 13; cured by `play-27`, whose files do match". Whether the rough rooms' committed files still match today's `room.py` is UNKNOWN (not built again; their builders hold them).

One thing more is now MEASURED and no longer only read: the scratch build ran with H13's look point in `data/map.json` and tries 1 and 2 without it, and the bytes are the same, so the built files do not depend on the look point.

Try 3 is not used. Side trees `wt-court` and `wt-court0` are kept until `play-27` is on `build`.
