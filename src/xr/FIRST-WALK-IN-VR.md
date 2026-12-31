# Horror VR Game · First night on Quest 3

Open the private playtest in Quest Browser. If you see **Open game in new tab**, choose it and switch to that tab. Choose **Enter VR**, allow VR, then release both triggers. Pull either trigger when the start message turns green. You clock in at midnight in Security.

Playing without sound? To start muted, open **Sound & mouse** in the tab that offers **Enter VR** and set Loudness to 0. Already playing? Pause and tap the lower button on your tablet hand until the board says “Muted”. The amber warnings still work.

## Keep the sticks in the same hands

Tilt the left stick a little to sneak, all the way to walk or click it while moving to run. Let it spring back to stop running. The right stick turns. Click it to crouch or stand.

| Action | Light in right hand (default) | Light in left hand |
|---|---|---|
| Settings at the VR title | Y | B |
| Flashlight | Right trigger | Left trigger |
| Use a switch or lure | Left trigger | Right trigger |
| Pull, slide, turn or grab | Left grip | Right grip |
| Open or put away tablet / next camera | X / Y | A / B |
| Pause or resume / change turn mode while paused | A / B | X / Y |
| Quieter / louder while paused | X / Y | A / B |
| Retry this night at the report | X | A |

Keep your tablet hand low and close to see over the screen. Lift it or reach forward to read. The glow can give you away even inside a hiding place. Lowering your hand leaves the screen lit. Press the same button again to close it.

## Survive until 6 AM

1. Check the tablet for the first alarm. Follow the amber arrow, not the camera view. Close the tablet and follow the turns on foot. At the climate panel, hold Reset with your free index finger. When Reset turns green, lift your finger, grip the dial with that hand and turn it counterclockwise until the panel says RESTORED.
2. At “The Listener is near” (“Listener: stop” on the tablet), centre the stick. If you see “Hold still”, wait for the directions to return. Looking at a nearby hunter clears the words, not the danger. If the Listener hears you, follow the escape prompt instead. Hold the flashlight on the Statue to stop it. For the Lamplighter, switch off the light and put the tablet away, even in cover.
3. At **HIDE**, grip the striped bar. Pull a door, slide a curtain along its arrow or squeeze a bare bar. Release inside and watch the opening. “Stay hidden” appears by the exit or, if you open the tablet, in place of the repair arrow. Check the room when the warning clears. Grip the inside bar again to leave.
4. Fix all three faults and stay alive until 6 AM. You don't have to reach the front doors. After a catch, retry with the button in the table or pull a trigger for a different night.

[Setup and all twelve repairs](HOW-TO-PLAY-IN-VR.md) · [One route to dawn (spoilers)](../../README.md#the-default-night)

MEASURED: the default night reached dawn in scripted Quest 3 emulation. UNKNOWN: physical headset comfort and performance. If you feel unwell, stop and take off the headset.

<details>
<summary>Optional comfort and tracking checks</summary>

You can play without opening the tuning panel. The checks here use the default right-hand light. Swap the hand controls as shown above if you change the flashlight hand.

The board here means the tuning panel, not pause. Hold both buttons on the flashlight hand together (A and B on the right, X and Y on the left) for about half a second. The left stick selects and adjusts rows. The trigger opposite the flashlight presses a switch. Hold the pair again to close. The night keeps running with this panel open.

**The table** means `src/xr/numbers.js`: one table of every number the headset adds. A number there is changed by the builder, not in the headset; say what felt wrong and by how much.

| | Try this | The question | If not, change it on the spot | If that is not enough, tell the builder |
|---|---|---|---|---|
| 1 | Stand still at the title and look round with your head only. Look down at the floor. | Is the floor where your own floor is? Do the room and the doors look the right size? | Nothing to switch: your height is the headset's own measure of you. | How far off the floor is, and whether things look too big or too small. |
| 2 | Release both triggers. When the board says “Pull a trigger to start the night” in green, pull either one. Push the right stick left and right. | Was it clear when to start? Does turning feel comfortable? Is it too slow or too fast? | Tap A to pause, B to switch from smooth to snap turning, then A to resume (X, Y, X with the light on the left). Centre the stick between turns. Set the speed or step size in Settings at the title. | Which mode you kept and the speed or step size shown next to Right stick. |
| 3 | Tilt the left stick a little (sneak), fully (walk), then click it while moving (run). | Does walking make you feel ill? Are the three speeds right for the rooms? | The board: "Darkened edge while a stick moves the view" (headset's own; it starts off). The speeds are the game's rows "Sneak", "Walk" and "Run" under "Your speeds (m/s)": they are the game's rules, so the change is written in the night's log. | Whether the darkened edge helped, and whether its clear middle is too small or too large (the table: `edge.open`). |
| 4 | Stay clear of real walls and furniture. Use the stick to approach a museum case. If you have room, lean slightly and return upright. | Does the view darken near the virtual surface and return as you draw back? | Nothing to switch. | How close you were when it darkened (`dark.wallFrom`, `dark.wallTo`). |
| 5 | Hold both hands up and point the flashlight. Pull the right trigger. | Do the gloves and the beam line up with your hands? | Nothing to switch. | Which way they are off (up, forward, turned), and by about how much. |
| 6 | Reach toward a light switch with your free hand. Pull its trigger. | Is the reach natural? Did you feel a short buzz? | In Settings, choose whether the controller buzzes when it reaches something. | Whether you had to stretch, and whether the buzz was too weak or too strong. |
| 7 | Pick up a mug or a bottle: left hand near it, hold the left grip. Swing and let go to throw. Then put one down with a still hand. | Does it leave the hand as you meant, and go about as far as you meant? | Nothing to switch. | Too weak or too strong (the table: `swing.gain`); or it fell when you meant to throw (`swing.over`, `swing.late`). |
| 8 | Press X for the tablet. Rest your hand close to your body, then raise it like a phone. Press Y to switch from the Lobby to the Great Hall. X puts the tablet away. With the flashlight on the left use A, B, A instead. | Can you see over the screen at rest? Can you read the time, repair count and nine numbers when you lift it? Does CAM change while YOU stays in your room? | Nothing to switch. | Which words are hard to read, and if the tablet is too near or off the hand (the table: `tablet`). |
| 9 | Read the prompts as they come (“Left trigger: room light on” at a switch, “Right trigger: beam off” when the room lights hold the Statue), and the title when a night ends. | Can you tell which trigger controls each light without moving your head to read the words? Do they get in the way of the room? | Nothing to switch. | Which board, and whether too small, too low or too near (the table: `words.prompt`, `words.screen`). |
| 10 | Face a green HIDE sign. Red CLOSED signs mark blocked spots. Use the hand opposite your flashlight. Grip the striped bar. Pull a door 20 cm toward you, slide a cloth 20 cm along the arrow or just squeeze a bare bar. If you squeezed early, release and squeeze again on the bar. Let go inside. Look out and lean a little. To leave, grip the bar under the opening. Push a door 15 cm away, slide a cloth 15 cm in the direction shown, or squeeze the bar. If carrying something, use that hand’s trigger instead of its grip. | Can you see the bar and a creature outside as you read the instruction? With the flashlight in your right hand, look for “Left grip: push to get out” on a door or “Left grip: slide left to get out” on a curtain. Are the fade, change in eye height and turn toward the opening comfortable? Can you see the floor a few steps away? | The board: "Turn to the way out on hiding" and "Flashlight off once hidden". | Which spot, whether you sat or stood, and whether the view or text was too high, low, narrow or close. If you lean, note when the picture darkens. The table: `hide` and `words.inSpot`. |
| 11 | Bring the board up (A and B held) and change one number. | Can you read every row? Is it at a good distance? | Nothing to switch. | Too small or too near (the table: `tune`). |
| 12 | With the Statue awake: stand so that it is behind you or at your side, look at something else, and hold the flashlight on it with your right hand. | How far round can your arm keep the light on it, and for how many seconds? Does the light stay where you point when the hand is out of the headset's sight? | Nothing to switch. | The angles that work and the ones that do not. The check has only an emulated hand, which reaches any angle. |
| 13 | If you get caught, read the report before retrying. | Could you see the creature? Was the lunge too close or too sudden? | Nothing to switch. | Which hunter, where it happened and whether you were in cover. |
| 14 | On the board, press "Save this night's log". | Does the Quest Browser save the file while you are in VR? | Nothing to switch. | Yes or no. If no: the same button is on the flat page's panel, after you leave VR. |
| 15 | Take the headset off for ten seconds in the middle of a night and put it back on. | Did the night wait and the sound rest, and both go on? | Nothing to switch. | What happened instead. |

The separate [measuring walk](HOW-TO-PLAY-IN-VR.md#options-for-one-visit) is for checking headset performance, not playing the night.

</details>
