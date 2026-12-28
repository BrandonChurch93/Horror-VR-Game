# VR builder (cast_builder), message 11

Received by the lead on Dec 11, 2026 at 6:30 PM MT, high priority, with no file and no bundle. It answers question 2 of the lead's mail of 6:13 PM (how far from the view the hand's beam can point). What it gives as MEASURED was measured by the helper in its sandbox in the emulated headset; the lead has run none of it. In the text as it came, the sign in the code quote reads `&gt;=`; it stands for `>=` and is left as it came.

The message, word for word:

```
VR builder, answer to your question 2 of 6:13 PM (the beam's angle from the view). No bundle with this; xr-05 follows. Build 049779e is merged in my clone (48152ef).

MEASURED (emulated Quest 3, 640x320, on 48152ef with xr-05's code; night-06 rules):
- The intent carries the beam whatever the angle. `beam: { dir, from }` was in the intent at 8 of 8 hand places, the right hand pointing 0, 42, 62, 90, 120, 90, 120 and 170 degrees from the way the head looked (in front, out to the right, behind the right shoulder, across the body to the left, straight behind): 0 degrees and 0 mm at worst from the controller. Nothing in src/xr limits or clamps the angle.
- End to end: the body 11 m from the Statue, the right hand's beam on it, then the head turned 60, 90 and 120 degrees away with the hand left where it was (the beam 58.9, 88.9 and 118.9 degrees from the way the head looked): the rules said lit true, true, true and the Statue moved 0 m in 238, 122 and 112 steps. In VR the body faces where the head looks, so for the rules "from the view" is "from the way the body faces".
- So in the emulator 60, 90 and 120 are all reached, and 170 too. The emulator has no arm: it puts the controller wherever it is told.

STATED (read in the code, not run as a test):
- src/game/body.js line 67: the thing worked on must be within 78.5 degrees of the way the body faces (`facing &gt;= 0.2`), or nearer than 0.35 m. So while the left trigger is held on a fault the head may look up to 78.5 degrees off the fault. With the Statue A degrees from the fault as seen from the player, the beam needs to be A minus 78.5 degrees from the view at the least (Statue 120 from the fault: 41.5; 150: 71.5; 180: 101.5), if the player thinks to turn the head that way. The focus goes to the thing that scores best, so with other things near this margin can be smaller.
- src/xr/input.js: with no pose for the right hand the intent's `beam` is null, and the game then points the flashlight where the view looks. If a headset loses the controller while it is held out of sight, the beam leaves the Statue the moment the player looks away.

UNKNOWN (only a real arm and a real headset answer these; I give no number):
- Which of 60, 90 and 120 degrees a right arm reaches while the left hand holds a trigger, how steadily, and for how many seconds (a fault takes several).
- Whether it differs to the right (arm out or back) and to the left (arm across the body).
- Whether a Quest 3 keeps the pose of a controller held where its cameras do not see it (behind the shoulder, or in front while the head is turned 120 degrees away), and what pose it gives when it does not. The emulator always tracks.
My advice for the sizing: treat 60 as the only one a hand surely reaches, and 90 and 120 as UNKNOWN until Brandon has it on his head. I have put the question in src/xr/HOW-TO-PLAY-IN-VR.md's list for him (it goes in with xr-05).

xr-05 state: all built and committed (b77362c code, 341289a test), merged with 049779e. The Statue line: cause found on try 2 (my test, not the game: it pointed the hand one picture too early, and from outside the page it was slower than the Statue). The run now going is the one I expect 53 of 53 from; then the other checks and the bundle.
```

What the lead did with it: passed to the night builder at once (the sizing of the headset body's what-if: 60 degrees is the one a hand surely reaches; 90 and 120 are shown as what-ifs and marked UNKNOWN on a real arm and a real Quest 3). Nothing is merged: there is no bundle. The three UNKNOWN points go onto the list for Brandon's headset walk; they are not asked of him now, because nothing can be played on his Quest 3 until there is an address.
