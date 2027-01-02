# Horror VR Game

A night-guard horror game for the web, and the showcase film made from it. You are locked in an old museum from midnight to six. Three things wake during the night. Fix what breaks, hide, watch the cameras, and live until dawn.

The `build` branch is playable with a keyboard and mouse. It also has a WebXR mode with stick movement, not teleporting. All three creatures have animated models and distinct catches. The art and sound are still in progress. The showcase film will be recorded from the game itself.

## Start a night on your computer

In a fresh checkout of `build`, use Node.js 20.19 or newer in the 20.x line, or 22.12 and above. From the game folder:

```sh
npm ci
npm run dev
```

Open the local address Vite prints in a WebGL 2 browser. Choose **Play on desktop**. You begin at the Security office. Fix all three faults and survive until 6 AM. You can be anywhere in the museum when the clock strikes six. The chain falls and the doors open onto the park if you made it. An unfinished job leaves the doors chained.

On Intel HD/UHD and recognized software graphics the game starts with the lighter graphics, preparing just the office before clock-in. Your controls stay the same. To choose the full desktop effects instead, add `?tier=desktop` to the local address.

| Action | Controls |
| --- | --- |
| Move and look | W A S D and mouse. If the page cannot hold the pointer, drag with the left button. |
| Run or sneak | Hold Shift to run or Z to sneak. C toggles crouching. |
| Check the museum | Tab opens or closes the tablet. Keys 1–9 switch cameras. F switches the flashlight. |
| Use or hide | Press E at a prompt. Press it again to leave a hiding spot. |
| Repair a fault | Stop at the prompt and hold E. You can look around while you work. |
| Distract a creature | Click to pick up an object, then click to throw it. |
| Pause, adjust sound or check the controls | Press P or Escape. Choose Quieter or Louder for each step. Press P or choose Resume shift to return. |

Switching away from the game or losing mouse capture [pauses the shift](FLOWS.md#pause-on-desktop). The view freezes behind the menu, even if you’re watching a camera or looking out of a hiding place. The hunters, clock, repair timer and sound stop. The menu names the room you're in. If a hunter warning is on screen or on the tablet, you'll see it instead of the repair instructions. You can open Controls without restarting.

When you return, press movement keys again to move. To finish a repair, stand still at the panel, release E and hold it again. Keep the tab open: reloading starts over.

## Check the cameras

Missed the opening hint? Look just right of the Sculpture court door. The [wall panel](FLOWS.md#find-the-tablet-after-the-hint-fades) shows the tablet button for your controls. When an alarm sounds, its bottom strip turns amber. A bent arrow means turn around. On the default night, the Lobby door is behind you, not through the court.

Turn right from the starting view to face the desk under the Lobby window. It shows the time, the oldest open alarm and how many repairs you’ve finished. Check the small plates on either side of the chair for the tablet button and camera status. You can read the desk without opening the tablet. Walk around the chair or sneak past it. Clipping it at a walk or run makes a noise the Listener can hear.

Open the tablet in the Security office before the first alarm. The CAM row names the room on screen and shows the time. The YOU row gives your location and the number of repairs done. Try Camera 2: watch the aisles on either side of the mammoth. CAM changes from Lobby to Great Hall, but YOU stays in Security. You can keep moving. Looking at a feed never moves the guard or pauses the night.

On desktop, press **Tab** to open or put away the tablet and **1–9** to pick a feed. In VR, press X for the tablet and Y for the next feed. With the flashlight in your left hand, use A and B instead.

On desktop, [the tablet moves out of your way during a chase](FLOWS.md#see-past-the-tablet-in-a-chase). Look left for the feed, or below the aiming dot in a narrow window. You can still switch cameras. The larger view returns in hiding or when the pursuit ends. That doesn't mean you're safe: the Lamplighter can still see the glow.

In VR, keep your tablet hand low and close to see the path ahead. Lift it or reach forward to read. **Lowering your hand leaves the screen lit.** Press X to close it, or A with the flashlight in your left hand.

Between alarms, the line about screen glow is a reminder, not a sighting. The Lamplighter can spot the glow [even in hiding](FLOWS.md#hide-in-the-loose-crate). Changing cameras won't help.

An amber warning replaces YOU when you hear a hunter nearby. It follows the sounds around the guard, not the creature on camera. If it names two controls, switch off the flashlight first, then close the tablet. A Statue charge can cut through the Listener's music. If the hunters give conflicting cues, the tablet won't guess. Getting your room name back doesn't mean you're safe.

When an alarm sounds, look for the amber sign over the next doorway. The tablet lists faults in the order they sounded. Turn until the arrow points up, then follow it around exhibits and through doorways. In the last room it names the control to look for by the red light. Directions stay available when the cameras go dark.

If an alarm rings while you're looking at a locker or a switch, you can still use it. [Step away from the prompt](FLOWS.md#catch-an-alarm-after-a-hand-prompt) to see the missed alarm and the next turn. If you see both **New** and **Route**, New names the latest problem. Follow Route to the first unfinished repair.

The arrow doesn't know where the creatures are. If haze or a server outage takes out the cameras, the blank picture becomes a large compass. It names the next door or control and tells you which part of the repair is left. Close the tablet to work.

Directions return when you close the tablet, enter another room or leave cover. As you make progress, the full alarm gives way to just the next turn. Stop at the striped trolley to hide or at the paint tins to take them. The controls still work as you pass. In quiet cover, read the alarm and your first turn beside the exit control. Leave the tablet down unless you want to check the cameras or the full route. Once the alarms are clear, the arrow only appears for an escape or a [hiding place you asked for](#find-cover).

For Quest 3, follow the [headset setup](src/xr/HOW-TO-PLAY-IN-VR.md) and [first walk](src/xr/FIRST-WALK-IN-VR.md). If the preview shows **Open game in new tab**, choose it and switch to that tab. Choose **Enter VR** before starting the night. Canceling the VR request leaves you at the title. Try again there.

During a shift, use the two buttons on the flashlight controller to [pause in VR](FLOWS.md#pause-in-vr) and change how the right stick turns you. With the light on the right, tap **A** to pause, **B** to switch between smooth and snap turns, then **A** to resume. With the light on the left, use **X**, **Y**, **X**. Tap one at a time.

To [adjust volume](FLOWS.md#adjust-volume-without-leaving-the-night), pause and use the hand opposite the flashlight. Tap **X** for quieter or **Y** for louder (A or B with the flashlight on the left). Each tap changes one step. At zero the board says “Muted”. Resume to hear the new level. Those buttons now work the tablet and cameras again.

If you [pause during a warning](FLOWS.md#pause-during-a-warning), read the gold line for your next move. At the Great Hall arch, for example, the Listener may send you running left onto the red carpet. Your repair count stays visible. If you leave VR, the browser shows both sets of controls when they differ.

Once the warning clears, pause again to check the alarm and the time left on the repair. If you're [hiding](FLOWS.md#watch-the-clock-from-cover), the action shows how to get out when you're ready. On foot it gives the next turn. At the panel it tells you which hand to use and what to do next. A time in parentheses is for that step alone. For example, if Reset has 1.5 seconds left and the total is 3.5 seconds, the last 2 seconds are for the dial. At the keypad, resume on the button named on the board.

The **Right stick** line shows the current turn mode and speed or step size. The hunt stops while you read or change it. Centre both sticks before moving or turning. Take a fresh grip to continue a turn or lift. Walking and running always use the left stick.

If VR ends mid-shift, [the night pauses](FLOWS.md#resume-an-interrupted-shift). Keep that tab open. The pause screen gives separate VR and desktop instructions for the same repair. Choose **Resume VR** to use the hand action or **Continue on desktop** to use E. Canceling a VR request keeps the night on hold. Closing or reloading the tab loses it.

Let go of both triggers. When the board says “Pull a trigger to start the night” in green, pull either one. If you pulled too early, follow the amber release instruction first. The build has been tested in emulation. Comfort and performance on a real headset are still unknown.

## Fix an alarm

Follow the amber mark on the control. On desktop, stop and hold E for the whole repair. In VR, use the hand opposite your flashlight: press buttons with your index finger and squeeze the side grip on anything that moves. Each instruction counts down just that action. Let go before taking the next part. If you have to run, the meter keeps the time you've earned.

- For haze, find CLIMATE in the Workshop. Hold Reset until the dial lights up, then turn the dial counterclockwise. For a server outage, find RECORDER in Security. Hold Restart until the light goes green.
- For the fire alarm, hold Silence on the left before Reset on the right. For the roller door, use the lower button under HOIST.
- In Antiquities, swing the glass door shut. When the alarm changes to “Turn the case key”, let go of the door, grip the key and turn it counterclockwise. If you were chased away after closing the door, go straight to the key. On desktop, keep holding E through both steps.
- For the window or PA, move the pane or hatch first. Release it and follow the amber mark to the latch or plug.

Had to [hide after pressing Reset](FLOWS.md#return-to-the-workshop-after-a-second-alarm)? Go straight to the dial when you get back. You don't need to press the button again. On desktop, stand still at the panel and hold E to finish. When the light turns green, look for the next room and the first turn.

See [the twelve repairs](src/xr/HOW-TO-PLAY-IN-VR.md#the-controls) for each gesture. A night picks three. Green means that job is done, not that the room is safe.

## Survive a chase

What protects you from one creature can give you away to another. The night report gives a tip for the creature that caught you.

The warning music has [visual cues that work with the sound off](FLOWS.md#play-with-the-sound-off). When you see “The Listener is near” or “Listener: stop” on the tablet, release the stick or movement keys. If the Listener passes behind you [at the Workshop bench](FLOWS.md#from-the-hollow-tree-to-reset), “Danger · Hold still” means keep waiting. Turning to face a nearby hunter clears the words so you can see it. A blank view isn't an all-clear. Watch for the next turn to return.

“Opens loudly” beside a hiding prompt means the Listener can hear you get in, even if you sneaked up. If you have time, let it pass or look for another green HIDE sign. A door without the warning is quieter, not silent.

In cover, “Danger · Stay hidden” means a hunter is near. If you’ve started pushing a door or sliding a curtain in VR, release the indicated grip or trigger before the bar turns green to stay inside. Watch through the opening. Raising the tablet replaces the repair arrow with the warning. You can still read alarms and change cameras, but the Lamplighter can see the glow.

“Spotted” means a hunter has found your hiding place. Try to get out now. In VR, follow the grip instruction beside the opening. On desktop, press E, even with the tablet up. Switching off the light won't make the hunter forget. If you see “Spotted” with “Getting out”, the hunter still knows where you are. Start moving as soon as you're clear.

If the Lamplighter finds you, you can start your sprint during the push out. Tilt the left stick, click it once and keep it tilted through the turn. On desktop, hold Shift as you move. Run around a corner to break sight. The tablet keeps the repair list but drops the arrow during the escape. When the Lamplighter’s music fades, follow the repair signs again. It may still be searching.

Turning on the room lights buys you time against the Statue, but it also draws the Lamplighter. It can spot you from across the lit room even with the flashlight off and the tablet closed. Pick your exit before you hit the switch. If “The Lamplighter found you” replaces the repair confirmation, start running. Get around a corner before you hide.

One escape from the PA cupboard is to run past the bench, through Security and across the Lobby to the Restrooms. Keep the lights off. If you're watching the Lamplighter as you back across the Lobby, “Restrooms behind you” means keep backing up. Inside, look for the middle stall. The direction changes as you turn your head. When the grip prompt appears, pull the door toward you.

At “Listener! Left past the arch”, click the tilted left stick once or hold Shift on desktop. As soon as you sprint, follow the turn through the arch and left onto the red carpet. Look for **Red curtains** on the sign and tablet. Close the tablet before taking the grip.

If the tablet says “Listener: center stick” instead, let the left stick spring back to centre, then tilt it halfway back. Just easing up won't cancel a sprint. On desktop, release Shift and hold Z + S when prompted. Sneak away from your last footstep.

For an early distraction, turn left as you leave Security. Look for the [brass-handled coin tray](FLOWS.md#throw-the-lobby-coin-tray) on the donation stand. In VR, squeeze the handle with your free grip, swing and let go. On desktop, click to take the tray, aim and click again to throw. Throw away from the arch to the Great Hall. Wait for the Listener to follow the clatter, then sneak past. You can pick the tray up again.

In the Service corridor, sneak up to the green cleaning cart. Walking into it tips it over. To [draw the Listener away from the cupboard](FLOWS.md#use-the-cleaning-cart), grip the handle between the spray bottles, swing toward the east end of the corridor and let go. On desktop, click to pick up, aim and click again. Move quietly the other way. At the cleaner’s cupboard, pull the front handle to hide, check both directions through the slats and push the inside bar to leave. Press E on desktop to get in or out.

Farther east, give the strapped chairs room. If they crash and the Listener gives chase, [run for the striped trolley](FLOWS.md#escape-past-the-stacked-chairs) near the Workshop. Sneak the last few steps. Look for HIDE, not CLOSED. In VR, squeeze the low handle once. Let go at green and watch the corridor under the hem. Squeeze the inside rail to leave. On desktop, hold Z to sneak and press E to get in or out.

On a breaker night, [enter the Plant room](FLOWS.md#cross-the-plant-room) and look left for a striped circle on the floor. Take the clear aisle to the right, or sneak across the grate at half stick tilt (Z on desktop). Walking over it can bring the Listener straight to you. After the breaker turns green, look for HIDE between the two boilers. Grip the handle and slide the hoses aside. Release the grip and watch the aisle. Slide the inside handle to leave. On desktop, press E to get in or out.

In the Staff room, sneak past the pulled-out chair or it will crash to the floor. To distract the Listener, throw the stack of mugs away from the lockers. After you [silence the wall phone](FLOWS.md#escape-from-the-staff-phone), turn around and follow the aisle past the kitchenette. Pull the handle of the double locker marked HIDE, watch the patrol through the vents and push the inside grip to leave. On desktop, press E to get in or out.

In Storage, sneak past the tea chest and leaning frames at half stick tilt or hold Z. A crash can bring the Listener. If you hear pursuit at the valve, leave the tablet closed. For the [wardrobe](FLOWS.md#escape-from-the-storage-valve), run left past the shelves, then left down the outer aisle. Look right for HIDE. Reach for the brass handle until it turns amber. Squeeze and pull 20 cm, following the blue bands. Release at green. Watch the aisle through the grille and wait for the Listener to pass before pushing the inside bar away 15 cm. On desktop, press E to get in or out.

If the wardrobe is locked, turn right from the valve instead. Sneak along the wall to the far end of the racks. Look for HIDE above the [striped sheets](FLOWS.md#hide-among-the-sheeted-figures). Slide the centre grip sideways until it turns green. Let go and watch the aisle through the folds. Slide the inside grip to leave. E works both ways on desktop.

In the [Loading dock](FLOWS.md#throw-the-bottle-crate-and-hide-under-the-van), sneak past the yellow pallet jack and red oil drum. Both clang if you bump them at speed. “Take bottles” is optional. Grip the yellow handle, swing and release to draw the Listener toward the crash. On desktop, click to pick up, aim and click to throw. If the van says HIDE, sprint to the green arrows between the wheels. Squeeze the low bar once to hide. Let go at green and look right to watch the lane. Stay still until the search ends. Squeeze the inside bar to leave, or use E on desktop. If the van is boarded, follow “Loose crate” past the jack to the hiding place by Storage.

If the van is boarded up, head for the [loose crate](FLOWS.md#hide-in-the-loose-crate) beside the Storage door. Look for HIDE above the gap in the boards. Pull the centre handle toward you until it turns green. Let go and watch the lane through the gap. Keep the tablet closed and the flashlight off until the Lamplighter passes. Push the inside grip away to get out. On desktop, use E both ways.

In Antiquities, sneak past the two-handled vase and the table of pots at half stick tilt or hold Z. After you [lock the glass case](FLOWS.md#escape-from-the-antiquities-case), keep the beam on the Statue and back away. Break its line of sight before you hide. If you see HIDE above the painted gold face, pull the handle below its chin. If the lid is sealed, find the [gilded shrine](FLOWS.md#hide-in-the-gilded-shrine) in the tomb. Pull between the two jackals and look right to watch the side entrance. In either spot, let go at green. To leave, grip the inside bar and push. On desktop, press E to get in or out.

In Paintings, sneak past the easel, the red ropes and the drinks table at half stick tilt or hold Z. To [draw the Listener away](FLOWS.md#throw-the-glasses-and-hide-in-the-confessional), take the brass tray by its handle. Swing and release down the aisle. On desktop, click to take it, aim and click again. The glasses break where they land, so don’t drop them at your feet.

After you [latch the banging window](FLOWS.md#escape-from-the-gallery-window), look for the green direction to cover. For the curtain, turn right and sneak between the wall and the bench. Look left for the burgundy cloth and slide the grip along the arrow. For the [confessional](FLOWS.md#throw-the-glasses-and-hide-in-the-confessional), turn your back to the window and follow the wall on your right to the oak doors. If you see a padlock, head for the curtained alcove instead.

In VR, reach for the brass pull until the ends turn amber. Squeeze and pull 20 cm toward you. Blue bands show how far you’ve pulled. Let go at green and watch through the lattice. Green means the doors opened, not that you escaped. To leave, grip the inside bar and push it 15 cm away. On desktop, press E to get in or out of either hiding place.

In the Workshop, the red tool trolley on your left tips over if you walk into it. To [draw the Listener away from the climate panel](FLOWS.md#distract-the-listener-in-the-workshop), take the pair of paint tins on the right instead. Grip the wooden handle, turn back toward the open doors and throw into the Service corridor. On desktop, click to pick up, aim and click again. Sneak away from the landing.

On the way to the Restrooms, look for [GUIDES beside the cloakroom](FLOWS.md#pass-the-lobby-guide-rack). The open map sticks out into the aisle. Give it room or sneak past at half stick tilt (Z on desktop). Clip it at a walk or sprint and the whole rack goes over. If the Listener is nearby, move away quietly before it reaches the noise.

If you see HIDE above [three hanging coats](FLOWS.md#hide-in-the-lobby-coats), grip the handle and slide it right. Let go at green. Watch for the Listener between the sleeves. When it moves on, slide the inside handle toward your free hand. On desktop, press E to get in or out. If the rail is empty, head back to the middle locker in Security.

In the [Restrooms](FLOWS.md#cross-the-restrooms-quietly), keep to the middle of the doorway. The brass fan on the floor to your left is a pedal. Step on it at a walk and the bin goes over. Stop at the last tap, before the green hand dryer on the far wall. The dryer can give you away more than once. Sneak past either at half stick tilt or hold Z.

If it hears you at the arch from the Lobby to the Great Hall, [run for the red curtains](FLOWS.md#escape-down-the-carpet) if the way in is open. Click the tilted left stick once or hold Shift. Turn left just inside the arch. The compass points to the gold-edged red carpet, then the red curtains, instead of the repair. Run past the light switch and the drinks trolley. The carpet muffles your boots, not breaking glass. Stop at HIDE on the hollow tree and close the tablet. Grip the striped bar and slide it toward your free hand in VR, or press E on desktop. Wait for the search to pass, then slide again or press E to leave. Sneak back toward the Service corridor.

Keep to the right of the brass trolley to slip past the bottles. To draw the Listener away instead, throw the carrier off the carpet toward the mammoth. In VR, reach for the handle with your free hand, squeeze the grip, swing and let go. On desktop, click to take the bottles, aim, then click again to throw. Stay still until you hear the crash and see the Listener turn. If you start running too soon it can follow your footsteps instead.

| Creature | What to try |
| --- | --- |
| Statue · cracked bronze face and black eye sockets | Aim at its chest and back away. During a charge, “Beam holds the Statue” confirms a stop. A switch can freeze it in the room you light. |
| Lamplighter · glowing lure over its jaws | Switch off the flashlight and close the tablet. It tracks light. |
| Listener · low to the ground, with large ears | Throw a loose object away from your escape route, then sneak. It follows noise. |

### Find cover

Look for **HIDE** between two pairs of green arrows. A red **CLOSED** sign with crosses means you can't get in on this shift. In Storage the boards across the sheeted figures say **NO HIDING** instead. You can still go through the doorway. You can read the signs with the flashlight off.

If a spot is closed, face it to learn where else you can hide. Try the blocked handle (E on desktop), then step back. When no repair needs attention, a short **Cover** message gives you the turn to the open spot. The bare coat rail and missing curtain have no handle: use your free trigger instead. Watch for the green sign at the other end.

Check a camera on the way. The arrow follows your turn, not the camera's view. If you pause while the direction is visible, the pause screen repeats it. An alarm or hunter warning takes priority.

After a repair, a short message can point to open cover in the same room if no other alarm needs attention. Check the cameras right away and the turn will be there when you close the tablet, even if you've turned around. It stays up longer if you keep getting closer, even at a sneak. It points to a hiding place, not a safe path past the hunters.

On desktop, face the entrance and press E at the prompt. In VR, use the ribbed handle, not the sign. Pull a door toward you or slide a cloth in the direction of its arrow. At the [delivery van](FLOWS.md#throw-the-bottle-crate-and-hide-under-the-van) or [striped trolley](FLOWS.md#escape-past-the-stacked-chairs), look down and squeeze the low bar once. No pull needed.

Let go at green. The grip stays green while “Getting in” is visible, even as your fingers open. You don't need to squeeze again. Green confirms the move, not that you escaped the hunter. To leave, take the inside handle and push the door away, slide the cloth or squeeze the bar.

“Danger · Stay hidden” replaces the exit instruction while a hunter is nearby. Watch the gap. After the last repair you can still read the clock without raising the tablet. If the warning clears, the usual controls return. If it changes to “Spotted · Get out”, leave right away.

You can still risk leaving during the warning. If you start a push or slide, the bar shows how far you have to go. Let go before green to stay inside. Under the van or striped trolley, one squeeze commits you to leaving. On desktop, one press of E does the same in any hiding place. “Getting out” confirms the move, not that the way is clear.

At the [wolf exhibit](FLOWS.md#hide-in-the-wolf-diorama), turn right around the glass and look for the brass paw. Amber ends mean you can reach the handle. Blue bands mean you're holding it. Pull toward you until the handle turns green. The number shows how far you still have to pull.

You can [check the shift from cover](FLOWS.md#watch-the-clock-from-cover) without lighting the tablet. “No active alarms” means you can wait for the next one. If two alarms overlap, the newest appears briefly, then the oldest unfinished repair stays in view. When it’s quiet, look beside the exit for your first turn. “Behind you: Workshop” means turn around once you’re out. You still choose when to leave.

After all three repairs, look for the time and “Survive until 6 AM”. You can win without leaving. The clock stays beside “Stay hidden” while a hunter is near. If you see “Spotted” instead, get out. Watch the opening before stepping out: a warning fading doesn't mean the way is clear.

### Retry or change nights

After a catch or at dawn, read the report. In VR, wait for the choice you want to turn green. If it asks you to release a button, let go and press it again. Each choice works independently. You can stay in the headset for both.

| Choice | VR | Desktop |
|---|---|---|
| Retry night | X (A with the flashlight on the left) | **Retry night** or R |
| New night | Either trigger | **New night**, Enter or Space |

After a catch, the room beside the time is where the hunter caught you. It can be far from the alarm or the place where the chase started. Check the next line for the hunter and your repair count, then use the tip to try a different escape.

If you survive, the 6 AM report shows how many repairs you finished, how often the hunters chased you and how many times you hid. A chase counts as a close call if the hunter got within four metres along its path. “1 chase · 1 close call” means the same hunter nearly caught you, not that you were chased twice. Hiding counts when you get inside, not when you take the grip.

If the Statue caught you in the open, the report tells you whether the flashlight was off or the beam failed to hold it. You start each retry with the flashlight on. Keep the beam on its chest and back away with S or the left stick. In play, F or the trigger on your flashlight hand switches it on and off.

If it saw you getting in, turn a corner before you hide next time. If it found you while searching, get farther away or try a locker. You can't freeze it from inside a hiding place.

“It saw you leave cover” means you stepped out under a “Stay hidden” warning and the Statue saw you as you emerged. On retry, wait for the warning to clear and check the opening before you push out. If all three repairs are done, you can stay inside until dawn. If the warning changes to “Spotted”, get out now.

After a Listener catch, the report names the last sound it heard you make, not necessarily the one that started the chase. If it heard you walking or running, release Shift and hold Z + S to sneak back, or center the left stick and tilt it halfway back. If it could hear you even while sneaking, stand still and let it pass. Your thrown distractions don't count as footsteps.

If the Lamplighter saw you getting in, turn a corner before you hide. If it found you inside, the report tells you which light gave you away. Switching off the beam or closing the tablet won't make it forget your hiding spot.

If you get out but it catches you in the same chase, the report still says what gave you away in cover. If the room lights exposed you across the room in a new chase, it remembers that even after the lights go out. They hold the Statue, not the Lamplighter. Run around a corner before you hide.

Otherwise the report shows which of your lights were on at contact, not necessarily what drew the Lamplighter over. “In play” names the controls for your next attempt: right trigger and X, left trigger and A, or F and Tab. On the report itself, use the choices in the table.

If the doors stay chained at 6 AM, the report pairs each missed repair with its room. Look for the same names on the tablet and follow the amber signs when each alarm sounds. Completed repairs don't appear in that list. A catch on a shorter attempt won't reveal later alarms.

Check the first line when you return to Security at midnight. **Retry night** shows “Night 1 (retry) · Security office” if you just played Night 1. **New night** shows “Night 2 · Security office” instead.

On a retry, the same hiding places are available, and alarms you reached ring again in the same rooms at the same times. You start with no repairs done. Patrols react to what you do this time.

## The default night

<details>
<summary>Show one route through the three repairs (spoilers)</summary>

Start on a fresh page with no seed override (1912). Choose **Enter VR**, leave the flashlight in your right hand and pull either trigger at the green start prompt. The times are examples, not deadlines. Steps 1–3 follow the [spray booth route](FLOWS.md#play-the-default-night). Steps 4–5 use the times from a second run that went via the [red curtains](FLOWS.md#escape-down-the-carpet) and reached the same sentry box. Patrols react to your movements. To try this night again, press X at the report instead of pulling a trigger.

1. **12:25 AM · Climate alarm.** Open the tablet in Security. The picture gives way to a compass in the haze. Close it with X and turn around for the Lobby. On this run, walking on after the warning meant a Listener catch at 12:36. On the retry, the guard let the stick return to centre at the warning, watched the Listener pass and waited until the Great Hall direction came back. Go through the Great Hall and Service corridor. In the Workshop, bear right around the bench to the amber CLIMATE sign. Press Reset with your left index finger for three seconds. Grip the lit dial and turn a quarter turn counterclockwise over two seconds. The panel turned green at 12:58.
2. **1:05 AM · Spray booth.** After checking Cameras 2 and 3, close the tablet with X. Facing the panel, turn left. Follow the green directions at half stick tilt around the bench to the hanging strips. Grip the bar with your left hand and slide it left. Let go at green and watch the aisle through the gap.
3. **2:19 AM · Motion sensor.** Check the tablet from the booth. Close it, grip the inside bar and slide left again. Bear left into Storage. Pass to the right of the first rack. At the amber SERVICE arrow, follow the painted stripe left between the shelves, then right along the back wall. Turn left through the Service doors and bear right for Armour hall. Follow the amber KEYPAD sign. The two rows of lights above the keys match the pad. Use the amber ring to find **1, 5, 9, Enter** in order. Press the metal keys with your free index finger, one second each. When the ring fills and the panel reads HOLDING, your press counts. Lift when the number turns green. On desktop, hold E through the whole sequence. At RESET OK, turn right. Follow the green SENTRY BOX arrow sideways to clear the armour. Sprint on “Straight up the aisle”. At “Walk forward, then left”, centre the stick to stop sprinting. Walk past the last suit and cross on “Step left”. Walk up to the brass bar under HIDE and [pull it toward you](FLOWS.md#find-cover-on-the-run). The guard was inside by 2:40.
4. **4:22 AM · Tap in Restrooms.** Leave the tablet down in the sentry box. Look for “Left: Great Hall” beside the exit grip and watch the slit for a gap. If you check the cameras with X, close the tablet to see the turn again. In this run the guard waited another 40 seconds of play and pushed out at 4:43 on the museum clock. [Turn left for the Great Hall](FLOWS.md#from-the-sentry-box-to-dawn), bear right at the mammoth and follow “Ahead: Restrooms” past the closed coat rail. Slow down at the sink. Click the right stick to crouch. Turn on the flashlight, grip the handle and turn your wrist a quarter turn clockwise. Keep holding until the water stops and the sign turns green.
5. **4:55 AM · Get out of sight.** Let go of the tap and switch off the flashlight. Stay crouched. Follow the turn under “Middle stall” until you see “Straight ahead”. Walk toward the stall under HIDE. When the pull prompt appears, grip the brass bar and pull it toward you about 20 cm. Release at green and keep the tablet dark. The guard was inside at 4:59. Watch the gap and check the clock below it, even during “Stay hidden”. Stay alive until 6 AM. You don't have to reach the front doors yourself.

You don't have to wait those 40 seconds. On an [immediate exit](FLOWS.md#from-the-sentry-box-to-dawn), the Listener can hear you again after the carpet chase. If the turn changes to “Center stick. Half tilt back”, release the stick completely, then pull halfway back. Sneak away from your last loud step. Stop at “Hold still” and wait for the next turn.

If the Statue charges, aim at its chest. Pull the flashlight trigger (F on desktop) if the beam is off. Look for “Beam holds the Statue” in green on the tablet. In VR the flashlight controller can pulse once when you stop it. Keep aiming as you move.

Use a wall switch in the Statue’s room. In the Great Hall, look by the Lobby arch. In the Lobby, look for **Switch by Security** on the tablet. Follow the arrow around the round seat with the left stick or WASD. “Step right” means move sideways, not turn away. If the urn blocks the beam, “Statue: aim again” replaces the green line. Clear the urn and aim at the figure again. You don't need to toggle the flashlight.

On desktop, the tablet moves left during a Statue chase, or down in a narrow window. Keep the mouse aimed at the Statue and back up until you see “E: Light the Lobby”. Press E without turning around. You can leave the tablet up or close it with Tab. This reach behind you only works during a Statue chase, within arm’s reach of the dark Lobby’s switch.

In VR, close the tablet at “Face switch”. Keep aiming the flashlight at the Statue as you turn to the green plate. Pull the free trigger at “room light on”, then draw your glove back. The compass goes back to the tap when the Lobby lights come on. If the power is out or the switch needs time to reset, rely on the beam.

Wait for “Lights hold it” beside the turn or “Room lights hold it” on the tablet. Use the flashlight trigger (F on desktop) for “beam off”. The other trigger (E) turns the room lights off and can set the Statue moving again. “Check the Statue” means you’ve lost sight of it, not that the lights went out. Pass wide and keep moving. The Lamplighter can put the lights out. Slow down at the Restrooms, shut off the tap and hide in the middle stall.

Still in Armour hall when the Listener hears you? If the warning says [“Sneak to the sentry box”](FLOWS.md#escape-the-listener-in-armour-hall), pull it open again and wait inside until the warning clears. Watch the aisle when you step out. If the Statue is already in Armour hall, use the switch on this side of the Great Hall doorway. Once the lights hold it, leave the tablet closed and sneak through the Great Hall before running across the Lobby.

On desktop, the same controls light up. Stand still and hold E for each repair instead of moving a virtual hand. Use E to enter and leave cover, Tab for the tablet and F for the flashlight.

</details>

## Try the same first alarm twice

Open the local site at `/?mode=live&tier=quest&seed=666`. This selects the lighter graphics on a normal browser; it does not put you into VR. Stay in the office and watch the tablet until the burst pipe appears in Storage. Close it, head through the Lobby and turn north into the Great Hall.

Try two routes. At the report, choose **Retry night** to keep the same first alarm.

- Sneak toward the Service corridor and into Storage. Follow the left arrow on the crates, then turn into the aisle under the amber **Valve** sign. Stand still and hold E at the leaking pipe. You can look back while holding E. Even sneaking makes noise in the water.
- Run for the red curtains on the hollow tree in the Great Hall and press E as soon as the hiding prompt appears. Wait for the search to pass, then press E again to get out. The flashlight switches off when you hide; press F outside if you want it back. The pipe still needs fixing.

In VR, reach for the rim with the hand opposite the flashlight. Squeeze the side grip and move your hand clockwise around the wheel, about a third of a turn. Hold until the light turns green and the spray stops. If you let go, grip the rim again and finish the turn. The Listener can hear the repair.

### Try the hollow tree with controllers

Use the same address and choose **Enter VR** at the title. Start with either trigger. The left stick moves you; click it while moving to sprint, and let it return to centre to stop running. Turn with the right stick. These sticks stay the same when you swap the flashlight hand.

1. Press X to check the tablet (A if the flashlight is in your left hand). Close it with the same button. Walk through the Lobby into the Great Hall. When the Listener closes in, back away, run around the pier and face the red curtains on the hollow tree.
2. Look down at the cloth. With the flashlight in your right hand, reach across to the upright bar on the **right** of the cloth with your empty **left** hand. Squeeze the side grip there and slide the bar **20 cm left**. With your right hand free, start on the left and slide right. Squeezing alone won't hide you.
3. Let go when the bar turns green. Wait for the search to pass. Find the new bar just below eye level, squeeze again and slide **15 cm** toward that hand's side. Keeping the original grip squeezed won't get you out. The pipe is still broken.

Other hiding places use the **side grip** too. Pull a door toward you to enter and push it away to leave. Slide a cloth across its opening. For a bare bar, a fresh squeeze is enough. If you’re carrying an object, use that hand’s trigger on the edge instead of the grip. The movement stays the same.

## One full night with controllers

<details>
<summary>Show the route from midnight to 6 AM (spoilers)</summary>

Start at `/?mode=live&tier=quest&seed=19&xrlight=right` and choose **Enter VR** before pulling a trigger. Press X at the report for another attempt. This is a different night from the pipe alarm. The Armour hall alarm flashes, and catches include flickering light.

Use the tablet clock as a guide, not a guarantee. The times come from [one night played with simulated controllers](FLOWS.md#survive-a-full-night-in-vr), not a person wearing a headset. Leave the flashlight in your right hand. Tap X to open or close the tablet and Y to advance a camera. Close it before reaching for a handle. Full left-stick tilt walks, half tilt sneaks. Click the left stick while moving to sprint and centre it to stop sprinting. Turn with the right stick.

1. **Midnight · Sculpture court.** Run west from the Security office into the court. Stop just short of the mop bucket near the wet-floor sign. The Workshop alarm comes in at 12:15. Around 1:04, knock the bucket and run straight for the sheeted scaffold on the west side. Don't turn back to watch the Listener. Grip the edge with your left hand and slide it 20 cm left.
2. **1:06 · Watch through the tear.** Let go of the grip and watch the Listener search outside the scaffold. It can double back. Wait for “Warning faded · Bear left: Armour hall” around 1:16. At 1:18, squeeze the brass grip below the tear and slide it 15 cm left. Switch the flashlight back on with the right trigger at 1:19. Walk east, then north into Armour hall. Slow to half tilt at the mounted knight.
3. **1:31–1:39 · Stop at the cleaning cart.** Turn right into the Service corridor. When “Stop. Let it pass.” replaces the Workshop direction, let the left stick spring back to centre, even if you’re already sneaking. Keep still by the green cart on your left. The words disappear as the Listener comes down the stripe. Watch it turn away. When “Ahead: Workshop” returns, ease back to half tilt.
4. **1:50 · Workshop.** Turn left through the Workshop doors and go around the bench to the climate panel. At 1:58, press Reset with your left index finger for three seconds, until the instruction changes. Grip the dial and turn your wrist a quarter turn counterclockwise over two seconds. Look for the green light at 2:01.
5. **By 2:14 · Trolley.** The spray booth is shut. Wait for the warning to fade, then sneak around the table. Step right to line up with the Service door. Follow the green TROLLEY 09 arrow: go through the door, then turn right at the floor stripe. Click the right stick to crouch beside the striped sheet. Look down and squeeze the bar with your left grip. The flashlight goes out in cover. Leave it off for the rest of this route.
6. **2:33 · Leave for the Armour hall.** The motion sensor alert at 2:22 is not an all-clear. Lower the tablet and watch for “Danger · Stay hidden” as the Listener comes back. Wait until the warning clears and “Ahead: Armour hall” returns. Around 2:33, squeeze the bar again, stand and walk west to the Armour hall. Follow the brass stripe toward the mounted knight. Step right to the gap and wait in the dark for the Lamplighter to pass. Around 2:47, sprint straight past the cannon, then turn right along the stripe to the keypad. Press **1, 5, 9, Enter** in order with your index finger. Hold each for one second and lift between keys.
7. **2:53 to 2:57 · Sentry box.** Put the tablet away and turn right from the keys. Follow the first green arrow sideways, without turning. At “Straight up the aisle”, sprint along the brass stripe. Slow at “Walk forward, then left”. The far arrow points to the box. Wait for “Step left” before crossing to the door. Pull the brass bar toward you about 20 cm. Aim to be inside by 2:57. When the cameras go dark at 4:26, stay put. Leaving too early put the Statue in the guard’s path.
8. **4:49 · Return to the Security office.** Grip the inside handle and push it away about 15 cm. Sprint past the cannon, south into the Sculpture court and east into the office. At the end of the desk, press Restart on the recorder with your index finger. Hold for eight seconds, until the light turns green. Check Cameras 4 and 5, then close the tablet.
9. **5:03 · Last hiding place.** Back away from the recorder. Sneak west past the desk and turn south to the middle locker. Bring the open glove to the edge, squeeze and pull about 20 cm toward you. If you missed the handle, release and squeeze again on the edge. Wait inside for the chain to drop from the front doors at six.

For a different ending, repeat the night but stay by the recorder after the last repair. The Statue caught the guard there at 5:39, with all three repairs finished.

</details>

## Rebuild the balance test

The browser does not need the distance table. To run the separate rules simulation, regenerate that local file first:

```sh
npm run nav -- --rebuild
npm run balance
```

See [current progress](kit/PROGRESS.md), [build order](kit/08-BUILD-ORDER.md) and [Brandon’s decisions](AGENTS.md). The [earlier build plan](archive/2026-12-28/MASTER-BUILD-PLAN.md) and [replay notes](archive/2026-12-28/FLOWS.md) are historical.
