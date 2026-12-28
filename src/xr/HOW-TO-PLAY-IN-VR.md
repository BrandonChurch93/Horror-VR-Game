# How to play Horror VR Game in VR

For the Meta Quest 3 with its two Touch controllers. Written by the VR builder on Dec 11, 2026; the way in for the public playtest added on Dec 21, 2026.

Nobody on the build has worn a headset for this. The game was driven through an emulated Quest 3 (`npm run xrtest`), which proves that the path works. Whether it is comfortable, whether the rooms feel the right size and whether the speeds feel right is UNKNOWN until you play. Every number can be changed in one table: `src/xr/numbers.js`.

For the very first try there is a card: fifteen things to try in order, each with its question and what to change on the spot. It is `src/xr/FIRST-WALK-IN-VR.md`.

## Open the game on the headset

This is a playtest of the game alone, on the Quest. Use the playtest link you were given; no address is written here. Without a link, see "From your own PC" below.

1. Put the headset on and open the Meta Quest Browser.
2. Open the link there as a tab of its own. If the link reaches you inside another page or app (an embedded preview), do not play in the preview: open the link in the Quest Browser itself. VR may not start from inside a preview. (STATED, from how browsers work: not tried.)
3. On the title screen, choose **Enter VR**, not **Play on desktop**. If you only see desktop play, open the game in its own Quest Browser tab and check VR permissions.
4. Allow the browser to use VR. If the request fails or you cancel it, the night has not started. You can choose **Enter VR** again.
5. You stand in the museum. Wait for the board in front of you: the title is on it, and its line now reads "Pull a trigger to start the night". Then pull either trigger.

What to know on this first walk:

- Watch for the Statue's cracked bronze face, the Lamplighter's glowing lure and the Listener's wide ears. Each moves and catches you differently. The [chase guide](../../README.md#survive-a-chase) explains how to escape. After a catch, read the tip, release the trigger and pull it again to start another night.
- Raise the tablet with X (A with the flashlight on the left). The amber arrow follows your view, not the camera you selected. Turn until it points up. Follow it around exhibits to the next doorway, then to the named control. Lower the tablet to work or hide. Check again after a detour.
- Your gloves load after the page finds the headset. Plain block hands stand in while the gloves load or if they fail to load.
- Nothing is measured on a real headset. The game was only driven through an emulated Quest 3. Comfort, sizes, speeds and reach are UNKNOWN until you play; "Tell the builder" at the end lists what to look for.
- Settings. On the test page, reloading or closing the tab loses your settings. The Settings board says so there: "Settings reset when you reload or close this tab." (READ in the test page's own script and the board's: not tried on a headset.) The normal build can keep them for your next visit if the browser allows; there the board says which it is: "Kept in this browser for the next visit." or "Not saved: this browser refused. The rows marked * hold for this visit only."

To leave: press the Meta button on the right controller and leave the page, or take the headset off and press **Leave VR** on the page. The flat game goes on from where you stood.

### From your own PC (not tried on a real headset: STATED, from how the Quest Browser works)

A headset only allows VR on a page that is either on `https` or on `localhost`. The simplest way without the public link:

1. On the PC, in the project folder: `npm run dev`. The game is at `http://localhost:5173`.
2. Connect the Quest 3 to the PC with a USB cable, with developer mode on, and run `adb reverse tcp:5173 tcp:5173`.
3. In the Quest Browser open `http://localhost:5173`.

## The controls

| What | How |
|---|---|
| Walk | Left stick. Forward is the way you are looking; pull it back to walk backward, push it to a side to step sideways. Walking any way does not turn the view. |
| Sneak | Tilt the left stick a little. |
| Run | Click the left stick while moving. You run until you let the stick go. |
| Look round while you run | The left stick follows your head: with it held forward you run wherever you look. To keep running straight, tilt the left stick right as you look left, and left as you look right. If you turn all the way round, pull it straight back. Keep the stick tilted as you turn. If you let it return to the middle, click it again to run. |
| Turn | Right stick, left and right. Smooth by default. To turn in steps of 30 degrees instead, switch on the row "Snap turn" of the tuning panel (below); the speed of the smooth turn and the size of a step are rows there as well. |
| Crouch | Click the right stick (click again to stand), or really crouch. |
| Flashlight on and off | Right trigger. The light is in your right hand and shines where the hand points. The Statue is held by the light of your hand: point the hand at it and it stands still, point the hand away and it comes, wherever you look. |
| Use: a light switch, a lure (the bell on the ticket desk, the radio on the bench) | Face it, reach to it with the left hand and pull the left trigger. |
| Get into a hiding spot | Face it and go up to it. A pale edge is drawn on it, about half a metre in from where you stand: a narrow door on a locker, a wardrobe or a cupboard, a hanging cloth on a curtain or a drape, a plain bar on a thing you get under or in among. Put the left hand on the edge and close the left grip (the side button). A door: pull the hand about 20 cm back toward you. A cloth: draw the hand about 20 cm to the side. A bar: closing the grip on it is all. The picture goes black for a moment and you are inside. The trigger does not get you in. Where a room's record says where the hand takes hold (nine spots of six rooms, from Dec 15, once the records are folded), the pale edge stands at that place and not at the half metre. |
| Get out of a hiding spot | The edge is in front of you inside, a little under your eyes. Left grip on it, then push the door about 15 cm away from you, or draw the cloth aside, or just close the grip on a bar. Your head need not come down under a low thing: the hand does it and the game brings the view. |
| A hiding spot, with a thing in the left hand | The grip is holding the thing. Take the edge with the left trigger instead, and move the hand the same way. |
| Flashlight in a hiding spot | It goes off by itself once you are in. The right trigger puts it on again; it stays as you leave it when you get out. To keep it on, switch off the row "Flashlight off once hidden" of the tuning panel. |
| Fix a fault | Face the control, lower the tablet and use the hand opposite your flashlight. If you’re carrying something in that hand, drop it first. Press buttons with your index finger; use the side grip on handles and dials. Watch the seconds left and wait for green. Pulling a trigger does not repair a fault. |
| Fix the breaker in the Plant room (J1), by hand | The room's own big lever stands out from the panel, hanging down while the fault is broken (since Dec 15 the hand takes the room's lever; the plain red one of the rough pass is drawn only where a page holds no such lever). There is no panel to open first and no button to press: the board says "Lift the lever with your left hand (3.0 s)", or "Lift the lever with your right hand (3.0 s)" with the flashlight in the left hand, and the seconds in it count down as you lift. Face it, put the left hand on its handle, low down at about 1 m over the floor, close the left grip and lift. The lever comes up under your hand as the game counts the fault's 3 seconds, 55 cm in all; keep the hand on it and going up. Open the grip, drop the hand under the handle or take it away and the count stops; the lever stays where you left it and you take it up again from there. The trigger does nothing at this fault. A hand that carries a thing cannot take the lever: throw or drop the thing first. |
| Press a button: Loading dock hoist (J5), Lobby fire panel (J10), Security recorder (J11) or Armour hall keypad (J6) | Place the tip of your free index finger on the button with the amber ring and hold it there. Moving away pauses the countdown without losing time already earned. In the Lobby hold Silence and then Reset for 2.5 seconds each. In the Armour hall, find the KEYPAD sign and hold **1, 5, 9, Enter** for one second each. Lift between keys. The strip above your hand shows the next key in amber and finished keys in green. No trigger or grip is needed. |
| Turn off the tap in the Restrooms (J12) | Look for running water under the TAP sign. Click the right stick to crouch if the handle is too low. Grip the striped lever and turn your wrist a quarter turn clockwise as you look down. The repair takes two seconds. At HOLD, keep your grip closed until the sign changes to green OFF and the stream stops. If you let go early, grip the lever again and finish the turn. |
| Reset the climate alarm in the Workshop (J3) | Follow the amber CLIMATE sign. Press Reset on the left with your free index finger for three seconds. If you lift your finger, the meter keeps your progress. When Reset turns green, grip the dial on the right and turn your wrist a quarter turn counterclockwise over two seconds. Wait for RESTORED before leaving. |
| Shut the wheel valve in Storage (J4), by hand, with one hand | A wheel stands in front of the fault's box: the room's own valve wheel where the page has it, else a plain one, 32 cm across. Face it, put the left hand on its rim, anywhere round, and close the left grip. Go round with the clock, a third of a turn, as the game counts the fault's 6 seconds. One hand is enough. The flashlight's hand is free: point the light where you like, and switch it on and off, while the other hand turns. The hand has to go round: one that holds still is left behind and the count stops, and letting go and taking the rim again does not help. If the grip opens or the hand leaves the rim the count stops and the wheel stays where it is; take the rim again, further back if you like, and go on. The other hand may hold the rim too (the side button of its controller): it is never needed and does nothing. With the flashlight in the left hand, the right hand turns the wheel. |
| Answer the phone in the Staff room (J2), by hand | The wall phone is the room's own. Face it, put the left hand on its handset and close the left grip, then lift the handset up and out, away from the wall, the way it tips off its base (about 21 cm). It comes with the hand as fast as the game counts the fault's 4 seconds and no faster: a hand that goes ahead may wait at the end, a hand that stops is left behind and the count stops. Open the grip, or take the hand more than 20 cm off that way (to the ear, say), and the handset goes back on its base by itself; the seconds already counted are kept. Take it again on its base and lift to where it was. On a page without the room's phone a plain handset hangs on the fault's box instead: face it, put the left hand on it and close the left grip: the handset is in your hand and goes where the hand goes. Bring it to your ear in the fault's first second, hold it at your ear for the next two, and hang it up again in the last: carry it back to its hook. The game counts only while the hand does what the count is at. Open the grip and the handset is back on its hook at once; the seconds already counted are kept. |
| Shut the open case in Antiquities (J7), by hand | The case door and its key are the room's own (since Dec 15; the plain pane of the rough pass is drawn only where a page holds none). The door stands open into the room. Put the left hand on the handle at its free edge, close the left grip and go with the door as it swings shut: the game counts the first half of the fault's 3 seconds while the hand stays with the handle, about half a metre of way round the hinge (the door as the room has built it since rooms-b-44; before that it was a metre). Then let go, take the key in the case's front, close the grip and turn the wrist a quarter of a turn, against the clock as you look at it, for the second half. Once the door's half is counted the board says "Turn the key until the light is green", with the seconds left as before. Go by the fault's light, not by the key: it blinks red while work is left and is green when the fault is fixed, and the key can stand at its full quarter of a turn a moment before that. If the light is still red, close the grip on the key, with the hand that does not hold the flashlight, and turn the wrist further: closing the grip again without turning does not finish it. Open the grip or take the hand away and the count stops; the door and the key stay where they are. How far the door stands open and where the key is are read from the room's own record each time. Whether the door swinging past your body is in your way, and whether the wrist turns the key easily, are UNKNOWN until it is played in a headset. |
| Shut the banging window in Paintings (J8), by hand | The window's leaf and its latch are the room's own (since Dec 15; the plain rail of the rough pass is drawn only where a page holds none). The left-hand leaf stands open into the room. Its pull is a short upright bar on the leaf's free edge, at 1.70 m. Reach up, close the left grip on the pull and swing the leaf shut, about 64 cm of way, as the game counts the first 2 seconds. Then let go and take the small knob of the latch just over it, at 1.89 m, on the edge of the other leaf: close the grip and turn the wrist down, a fifth of a turn, until the latch lies level, in the last second. Open the grip or take the hand away and the count stops; the leaf and the latch stay where they are. Whether the latch can be reached seated is UNKNOWN. |
| Pull the plug of the announcement in the Sculpture court (J9), by hand | A plain small door stands in front of the amp cupboard, with a bar for a handle on its right. Face it, close the left grip on the bar and pull the door open toward you, a quarter of a turn, in the fault's first second. Behind it is a plug: let go of the door, take the plug, close the grip and pull it straight out, 12 cm, in the second. Open the grip or take the hand away and the count stops; the door and the plug stay where they are. |
| Pick up a thing to throw | Reach to it with the left hand and hold the left grip (the side button). It hangs from the hand while the grip is held. The mugs in the middle of the staff room's table are taken from the table's edge: reach over the table toward them. |
| Throw | Swing the left hand and let the grip go in the swing. The thing flies the way the hand was moving and as fast as it moved, up to 14 metres a second (the rules' number). A hand that is at rest when it opens lets the thing fall. So does a picture that comes more than a tenth of a second late: the headset then knows where the hand is, not how fast it moves. |
| Put a thing down | Hold the hand still and let the grip go. It falls where the hand is, and it makes its noise where it lands. |
| Tablet up and down | X on the left controller. The tablet stands over your left hand and faces you. Held up in front of you, as you would hold a phone, it is in your hand. With the hand down at your side or behind you it is still drawn where you can see the whole of it, at the edge of your view on the hand's side. |
| Next camera on the tablet | Y on the left controller, while the tablet is up. |
| Start the night | Either trigger, at the title. |
| Tuning panel up and away | Hold A and B on the right controller together for about half a second. |
| Settings up and away | Y on the left controller, at the title. See "Your settings" below. |

In quiet cover, an alarm briefly names the fault and room alongside the instruction for getting out. Use X to check the tablet, or A if your flashlight is on the left. Lower it before moving. The [default night](../../README.md#the-default-night) shows one way to follow these alarms from the Security office to dawn.

Your hands are drawn as a pair of worn cotton gloves, and in the right hand is a flashlight with its lens at a right angle to its grip. Until the gloves' files have come, and if they do not come, plain shapes stand in for them: a palm, four fingers, a thumb and a stub of wrist. The first finger closes as you pull the trigger and the other three as you pull the grip. The left controller gives one short buzz when the left hand is near enough to something to take it or use it, so that you know it without looking at the hand; the plain stand-in also lights a little then, a glove does not. Whether the hands sit where your own hands are is UNKNOWN until you look.

## Your settings

At the title, press Y on the left controller and a board called Settings comes up in front of you. It is the place for what you set for yourself. The normal build can keep it in this browser for your next visit, if the browser allows. On the test page it is lost when you reload or close the tab, and the board says so: "Settings reset when you reload or close this tab." Nothing on it changes a rule of the night, and there is no teleport on it or anywhere else.

| Row | What it does |
|---|---|
| "The right stick turns the view" | "smoothly" or "in steps". |
| "One step of the turn, degrees" | The size of one step: 30 at first, from 15 to 90 in steps of 15. |
| "Smooth turn, degrees a second" | How fast the smooth turn is with the stick fully over: 90 at first, from 30 to 180 in steps of 15. |
| "Darkened edge while a stick moves the view" | "off" at first. On, the edge of the view goes dark while a stick walks or turns you. |
| "Buzz in the hand when it reaches a thing" | "on" at first. |
| "The flashlight is in" | "the right hand" at first, or "the left hand". The other hand then uses, takes, throws, fixes and carries the tablet. With the flashlight in the left hand the two controllers change places for all of that: the left trigger is the flashlight, the right trigger uses, the right grip takes and throws, A is the tablet and B the next camera, X and Y held together bring the tuning panel, and B at the title brings this board. The sticks stay as they are: the left one walks, the right one turns. The hands are drawn the other way round, and the words on the boards name the hands as they then are. Everything in "The controls" above is written for the flashlight in the right hand. |
| "You play" | "standing" at first: your eyes are at your own height. "seated": sit as you will play and set the row; the view goes black for a moment and comes up with your eyes at the height of a standing guard (1.62 m), and stays that much higher. The board says under its rows how high your head was and by how much the view is raised. If it is wrong (you moved in your seat, or the headset was in your hand), set the row to "standing" and to "seated" again. A click of the right stick still crouches. |
| "Done" | Puts the board away. |

| What | How |
|---|---|
| To the row above or below | Left stick up or down. Hold it to go on. |
| The row's other value; a number down or up | Left stick left or right. Either trigger changes a row of two values as well. |
| Away with it | Y again (B with the flashlight in the left hand), or a trigger on "Done". A trigger pulled while the board is up starts no night. |

Whether the height of "seated" feels right, and whether a left-handed player finds everything where he wants it, is UNKNOWN: nobody on the build has a headset. A browser that keeps nothing (private browsing) forgets the settings when the page is closed, and so does the test page in any browser.

## The tuning panel

Hold A and B together and the tuning panel comes up on a board in front of you. It is the flat page's own panel, with the same rows and the same numbers: a change made in the headset is a change in the game, and it is written in the night's log like any other.

Five rows are the headset's own and are not on the flat page. They stand under the game's switches:

| Row | What it does |
|---|---|
| "Snap turn (the right stick turns in steps of 30 degrees)" | A switch. On, the right stick turns you one step at each push; let the stick come back to the middle before the next step. Off, the turn is smooth again. |
| "Snap step, degrees" | The size of one step: 30, and from 15 to 90 in steps of 15. |
| "Smooth turn, degrees a second" | How fast the smooth turn is with the stick fully over: 90, and from 30 to 180 in steps of 15. |
| "Darkened edge while a stick moves the view" | A switch. On, the edge of the view goes dark while a stick walks or turns you, and clears when you stop; the middle stays clear. Some people feel less ill with it. |
| "Buzz in the left hand when it reaches a thing" | A switch, on at the start. The left controller gives one short buzz when your left hand comes near enough to something to take it or use it, and none while the hand stays there. Off, it never buzzes; the hand still lights. |

They are the same five numbers as the first five rows of "Your settings", and a change made here is kept in the same way: by the normal build if the browser allows, and on the test page only until you reload or close the tab. A browser that has kept nothing starts with smooth turn at 90 degrees a second, steps of 30 degrees, no darkened edge and the buzz on. They are not rules of the game, so they are not written in the night's log. Which values are comfortable is UNKNOWN until you try them.

| What | How |
|---|---|
| To the row above or below | Left stick up or down. Hold it to go on. |
| A number down or up | Left stick left or right. Hold it to go on. |
| Press a row that is a button (Easy, Balanced, Hard, a switch such as the first night or "Snap turn", the save) | Left trigger. |
| Away with it | Hold A and B together again. |

While the panel is up the left hand is the panel's: you do not walk, and the left trigger uses nothing in the museum. You can still turn, and the night goes on around you, so bring it up somewhere safe. "Save this night's log" asks the browser to download a file; whether the Quest Browser does that while you are in VR is UNKNOWN until it is tried.

There is no teleport. You move with the left stick and with your own steps: a real step in your room moves you in the museum as well, and never through a wall.

## What you will see

- Your height is your own: 1 metre in your room is 1 metre in the museum.
- The title, the prompts and the line on how the night ended are on a board that stands in front of you. It does not ride on your head; if you turn away from it, it is put down in front of you again.
- If you lean your head through a wall, the picture goes black until you step back. Nothing pushes you.
- Getting into and out of a hiding spot, the start of a night, 6 AM at the front doors and the way back to the title are cuts: the picture goes black for a moment and comes up in the new place. Nothing glides you there.
- In a hiding spot it is dark all round you, with one opening in front of your eyes. It shows as much as the flat page shows from a hiding spot: up and down the game's own band (about 25 degrees up and 26 down), so a creature that is low is seen as well as one that is tall, and to each side as far as the page shows in a view 16 wide by 9 high (about 54 degrees). For most spots it is on the side you came in by. Where the map names a place to look at from inside a spot, the opening is toward that place instead; the way out is where it was. You are turned to face the opening as you get in, while the picture is black (to get in without being turned, switch off the row "Turn to the way out on hiding" of the tuning panel, which is the same switch as on the flat page, or add `?xrhideturn=0` to the page's address; nothing turns you back when you get out). The opening stays where it is: turn your head or lean a little to look across the room through it; turned away from it you see black. The prompt ("Left trigger: get out") is not in the opening, so it never lies in front of a creature: it lies flat on the dark wall just under the opening (about 31 to 38 degrees under the level of your eyes, half a metre away), and if you turn to another wall of the dark it lies on that wall, low in the view. Whether it reads well there is not known yet.
- In a hiding spot your eyes are at the spot's own height and not at yours: the height the game gives that spot, the same as on the flat page. It is 1.62 m over the floor in a spot you stand in and 1.0 m in one you crouch in, unless the map gives the spot a height of its own (lower still where you lie, as under the delivery van). So a tall player, a short one and a seated one see the same through the opening, and what the game has measured to be seen from a spot is what you see. It is done while the picture is black on the way in: the floor you stand on is raised or lowered once, by the spot's eye height less the height of your head at that moment; while the picture is black on the way out it is put back, and you are at your own height again. Nothing is moved while you can see. Inside, your head moves your eyes as it always does, one to one: lean 10 cm and you see from 10 cm further. If you rise or sink from the height you had when the black lifted, the picture darkens: from 20 cm on, black by 35 cm, and sooner where the floor or what is over you is nearer than that. Go back to where you were and it clears. The right stick's crouch does nothing inside a spot. One case to know: the height is taken at the last moment of the black, as you are then. If you duck as you get in and straighten up afterwards, your eyes rise above the spot's height by as much as you ducked, and the picture darkens; get out and get in again as you mean to stay. Your hands are raised or lowered with you, so in a spot they are where they are beside your own body. One thing more where the spot has lowered you: if you stand while the game has you lying or crouching, your hands at your sides would be under the game's floor. There a hand rests on the floor instead: it, the flashlight in it, the flashlight's light and the tablet are drawn no lower than about 5 cm over the floor, straight above where your hand is, and follow your hand again as soon as you lift it higher than that. Outside a hiding spot nothing of this is done. To keep your own eye height inside spots, add `?xrhideeye=0` to the page's address: a standing spot then shows what a player of your height sees, and a low spot lowers you by the difference between the game's standing and crouching eye. Whether the change of height under the black is felt at all in a headset is not known yet.
- When a creature catches you, it is put on your head, so it fills your view wherever you look. For as long as it lunges your light is turned onto its head, whatever your right hand does.
- If you take the headset off in the middle of a night, the night waits and the sound rests. Put it back on and it goes on. The same holds while the Meta menu is up over the game: your hands are the menu's then, so the night waits until you close it. (STATED from how a headset behaves; in the stand-in headset both are checked.)

## Options for one visit

Add these to the end of the address:

| Add | What it does |
|---|---|
| `?xrturn=snap` | The right stick turns in steps of 30 degrees instead of smoothly, from the start of the visit. In the headset the row "Snap turn" of the tuning panel does the same and can be switched back. |
| `?xrsnap=45` | The size of one step, in degrees. In the headset: the row "Snap step, degrees". |
| `?xrturnspeed=120` | Smooth turning speed, in degrees a second (it is 90). In the headset: the row "Smooth turn, degrees a second". |
| `?xredge=1` | Darkens the edge of the view while a stick moves you. Off unless you ask for it. In the headset: the row "Darkened edge while a stick moves the view". |
| `?xrbuzz=0` | The left controller does not buzz when the left hand comes within reach of a thing. In the headset: the row "Buzz in the left hand when it reaches a thing". |
| `?xrlight=left` | The flashlight is in the left hand for this visit, whatever "Your settings" has kept (`?xrlight=right`: in the right). |
| `?xrseat=seated` | You play seated for this visit, whatever is kept (`?xrseat=standing`: standing). |
| `?xrway=0` | Hiding as it was before the edges: left trigger with the hand at a hiding spot gets you in, left trigger gets you out. No edge is drawn. |
| `?xrhideturn=0` | You are not turned to the opening when you get into a hiding spot, whatever the tuning panel's row "Turn to the way out on hiding" says. |
| `?xrhideeye=0` | Your eyes are not brought to the hiding spot's own height when you get in: you look out from your own height in a standing spot, and from the game's crouch lower in a low one. |
| `?probe=1` | Not the game: the measuring page. On the screen it walks a fixed walk through the museum and shows its result in words. Press Enter VR on that page and a board tells you what will happen; pull a trigger to start. Your view is then stood at 9 places of that walk, one after the other, twice round: about 3 seconds at each, about 50 seconds in all if the headset draws 72 pictures a second. The picture goes black for a moment each time the place changes. Nothing glides: while you can see, only your own head moves the view. Keep your head still. If you let the page finish its own walk on the screen before Enter VR, the two places it found heaviest to draw are among the nine. The result is on a board at the end and on the page when the headset is off. How a change of place every few seconds feels is UNKNOWN (nobody on the build has a headset): take the headset off if it makes you feel ill. |

With more than one, join them with `&`: `?xrturn=snap&xrsnap=45`.

## Tell the builder

After the first try, these are the things nobody could measure without a headset: does turning or walking make you feel ill; do doors, cases and creatures look the right size; are the three speeds right; is the flashlight where your hand is; do the drawn hands sit where your own are, and do they point the way yours do; does a thing you throw go where you meant, and as far; can you read the boards; can you read the whole tablet, and both lines under its picture, with your hand held up where it is easy to hold.

One more, for the Statue: stand so that it is behind you or to your side, look at something else, and hold the flashlight on it with your right hand while your left hand holds its trigger. How far round can your arm keep the light on it (to the side, behind your shoulder, across your body), and for how many seconds? And does the light stay where you point it when your hand is out of the headset's sight? The check has only an emulated hand, which reaches any angle.
