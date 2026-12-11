# How to play Horror VR Game in VR

For the Meta Quest 3 with its two Touch controllers. Written by the VR builder on Dec 11, 2026.

Nobody on the build has worn a headset for this. The game was driven through an emulated Quest 3 (`npm run xrtest`), which proves that the path works. Whether it is comfortable, whether the rooms feel the right size and whether the speeds feel right is UNKNOWN until you play. Every number can be changed in one table: `src/xr/numbers.js`.

## Open the game on the headset

1. Put the headset on and open the Meta Quest Browser.
2. Go to the game's address. (There is no public address yet: it needs your yes. Until then, see "From your own PC" below.)
3. The title screen shows on the flat browser window. Press the button **Enter VR** at the bottom right of the page.
4. The first time, the browser asks whether the page may use VR. Say yes.
5. You stand in the museum. The title is on a board in front of you. Pull either trigger to start the night.

To leave: press the Meta button on the right controller and leave the page, or take the headset off and press **Leave VR** on the page. The flat game goes on from where you stood.

### From your own PC (not tried on a real headset: STATED, from how the Quest Browser works)

A headset only allows VR on a page that is either on `https` or on `localhost`. The simplest way without a public address:

1. On the PC, in the project folder: `npm run dev`. The game is at `http://localhost:5173`.
2. Connect the Quest 3 to the PC with a USB cable, with developer mode on, and run `adb reverse tcp:5173 tcp:5173`.
3. In the Quest Browser open `http://localhost:5173`.

## The controls

| What | How |
|---|---|
| Walk | Left stick. Forward is the way you are looking. |
| Sneak | Tilt the left stick a little. |
| Run | Click the left stick while moving. You run until you let the stick go. |
| Turn | Right stick, left and right. Smooth by default. |
| Crouch | Click the right stick (click again to stand), or really crouch. |
| Flashlight on and off | Right trigger. The light is in your right hand and shines where the hand points. |
| Use: a light switch, a hiding spot | Face it, reach to it with the left hand and pull the left trigger. |
| Get out of a hiding spot | Left trigger. |
| Fix a fault | Face it, reach to it with the left hand and hold the left trigger until the count is done. |
| Pick up a thing to throw | Reach to it with the left hand and hold the left grip (the side button). It stays in the hand while the grip is held. |
| Throw | Look where it should go and let the grip go. It flies the way you look, not the way the hand swings (the swing is not used yet). |
| Tablet up and down | X on the left controller. The tablet stands over your left hand and faces you. Held up in front of you, as you would hold a phone, it is in your hand. With the hand down at your side or behind you it is still drawn where you can see the whole of it, at the edge of your view on the hand's side. |
| Next camera on the tablet | Y on the left controller, while the tablet is up. |
| Start the night | Either trigger, at the title. |
| Tuning panel up and away | Hold A and B on the right controller together for about half a second. |

The words on the boards are the flat page's own for now, so they still name keys. Where a board says **E**, it is the left trigger. Where it says **Click**, it is the left grip (to pick up) or letting the grip go (to throw). "Click to start the night" is either trigger.

## The tuning panel

Hold A and B together and the tuning panel comes up on a board in front of you. It is the flat page's own panel, with the same rows and the same numbers: a change made in the headset is a change in the game, and it is written in the night's log like any other.

| What | How |
|---|---|
| To the row above or below | Left stick up or down. Hold it to go on. |
| A number down or up | Left stick left or right. Hold it to go on. |
| Press a row that is a button (Easy, Balanced, Hard, the first-night switch, the save) | Left trigger. |
| Away with it | Hold A and B together again. |

While the panel is up the left hand is the panel's: you do not walk, and the left trigger uses nothing in the museum. You can still turn, and the night goes on around you, so bring it up somewhere safe. "Save this night's log" asks the browser to download a file; whether the Quest Browser does that while you are in VR is UNKNOWN until it is tried.

There is no teleport. You move with the left stick and with your own steps: a real step in your room moves you in the museum as well, and never through a wall.

## What you will see

- Your height is your own: 1 metre in your room is 1 metre in the museum.
- The title, the prompts and the line on how the night ended are on a board that stands in front of you. It does not ride on your head; if you turn away from it, it is put down in front of you again.
- If you lean your head through a wall, the picture goes black until you step back. Nothing pushes you.
- Getting into and out of a hiding spot, the start of a night, 6 AM at the front doors and the way back to the title are cuts: the picture goes black for a moment and comes up in the new place. Nothing glides you there.
- In a hiding spot you see through a slit.
- When a creature catches you, it is put on your head, so it fills your view wherever you look.
- If you take the headset off in the middle of a night, the night waits and the sound rests. Put it back on and it goes on. (STATED from how a headset behaves; in the stand-in headset it is checked.) With the Meta menu up over the game, the night goes on.

## Options for one visit

Add these to the end of the address:

| Add | What it does |
|---|---|
| `?xrturn=snap` | The right stick turns in steps of 30 degrees instead of smoothly. |
| `?xrsnap=45` | The size of one step, in degrees. |
| `?xrturnspeed=120` | Smooth turning speed, in degrees a second (it is 90). |
| `?xredge=1` | Darkens the edge of the view while a stick moves you. Off unless you ask for it. |

With more than one, join them with `&`: `?xrturn=snap&xrsnap=45`.

## Tell the builder

After the first try, these are the things nobody could measure without a headset: does turning or walking make you feel ill; do doors, cases and creatures look the right size; are the three speeds right; is the flashlight where your hand is; can you read the boards; can you read the whole tablet, and both lines under its picture, with your hand held up where it is easy to hold.
