# Main flows

## Clock in
- Start: open the game in a fresh browser.
- Steps: open Controls, press Escape, open Settings and change mouse speed. Close Settings and choose Play on desktop.
- Expect: the title explains the objective. Only Play starts the shift, in the Security office with the flashlight on.

## Find the tablet after the hint fades
- In the private desktop game, wait for the Tab hint to give way to the mouse instruction. Drag with the left button: the instruction should disappear as you turn and stay gone on retry. A click without a drag still picks up or throws. With mouse capture or in VR, there is no drag instruction.
- Clock in on the default night and leave the sticks alone. After the opening words fade, look just right of the Sculpture court door. With the flashlight on or off, the wall panel should show TABLET and a Tab key on desktop, an X button with the right flashlight or an A button with the left. Press the indicated control to check the Lobby feed. Press it again to lower the tablet.
- Miss the first alarm announcement too. The panel should now point back to the Lobby in amber, not into the court. Raise the tablet: the compass should point behind you and the fault should say Workshop. Turn around to find the amber Lobby sign. The wall panel stays on the wall, never in your view as you turn.
- Try this without dragging at all until you lower the tablet at the alarm. The first turn should change “Behind you: Lobby” to “Ahead: Lobby”, not replace the directions with a mouse instruction.
- Walk past the green switches on the way to the Workshop. On entering the Lobby, Service corridor and Workshop, look for Great Hall, Workshop and Climate panel respectively. Stop by a switch for its trigger or E prompt. Start walking again during the reminder to see the directions return. The switch works even on the move.
- Check a court route and the local recorder fault as well. The arrow should point left into the court or back toward the recorder, not always to the Lobby. No arrow before a fault or after it clears. Retry should restore the quiet panel. Run `node tools/tablet-watch.mjs` for the shared display and switching checks.

## Read the shift desk
- Turn right from the starting view. The clock below the window should show the same minute as the tablet, no alarms and 0/3 fixed. The front left plate names Tab on desktop, X with the right flashlight or A with the left. Nothing on the desk reveals a future alarm.
- Look level, then at the clock and down at the chair. The directions should leave the alarm glass clear and stay in both eyes. Turn away from the desk and check that the ordinary low directions return.
- Walk up to the chair. It should roll aside and swivel, not block the guard or leave a tray behind. Back away and let it settle. Sneaking past it should move it without the clatter. Run `node tools/office-chair.mjs` for the motion check.
- On the default shift, wait for the Workshop alarm. The room and fault should replace NO ALARMS on the desk. Check the tablet, then lower it. HAZE should stay on the desk until the climate repair. On a retry, the desk should read midnight, 0/3 and LIVE, with the chair back at the desk.

## Check the cameras before an alarm
- Start: clock in without changing the night. Stay in Security and raise the tablet with Tab, X in VR, or A if the flashlight is on the left.
- Steps: read the Lobby feed. Select Camera 2 with 2 on desktop, Y in VR or B with the hands swapped. Check 9 and return to 1. Lower the tablet with the same button that raised it.
- Expect: CAM and the single lit number follow the selection. YOU stays in the Security office with 0 of 3 fixed. Camera 2 looks from the Lobby arch across both aisles toward the mammoth and the far door. The clock advances. The control hints use the current hand. No alarm, direction or creature marker gives away what will happen. On a narrow window the first and last keys and the bottom instruction are still in view.
- Run `node tools/tablet-watch.mjs` for the labels and highlighted key, including a camera outage with all three alarms open. Check actual readability in the game.

## Hide in the Security office
- Start: clock in on Night 1. Turn back toward the lockers beside the Sculpture court door. Follow HIDE to the middle one.
- Steps: in VR, take the striped grip, draw the door partway and release. The door should close without pulling the guard inside. Take it again and pull the full distance. On desktop use E to enter and E again to leave.
- Inside: look through the metal vents toward the desk and turn right to watch the Lobby entrance. No black screen mask, sign or hinge should cross the middle of the view. Look down for the exit grip and check the first alarm on the tablet. Lower it, squeeze again and push out. The next direction should point to the Lobby, not back to the locker.
- On a pursuit: the Listener can still hear a late entry. Check the approach through the vents and that a catch opens the door, then retry the same night. The door should be shut, the tablet down and the hands free at midnight.

## Check the first alarm
- Start: a fresh night with seed 666.
- Steps: raise the tablet with Tab, check Camera 8, lower it and wait for the first fault.
- Expect: the clock and camera work before the alarm. The burst pipe in Storage is the first job. No advance warning or amber exit before it breaks.

## Find the next door
- Start: the burst pipe alarm in the Security office.
- Steps: look back toward the Lobby, check the tablet again, walk through the marked doorway and look toward the Great Hall.
- Expect: the tablet distinguishes the guard's room from the selected camera. The indicated exit changes from behind to ahead on the turn. Amber moves from the Lobby sign to Great Hall after crossing.

## Follow a repair around exhibits
- Start: a climate alarm. Enter the Workshop from the Service corridor and raise the tablet.
- Steps: turn in place, follow the amber arrow past the worktable, then face the wall panel. Change cameras. Lower the tablet to work.
- Expect: the arrow follows the guard's view, not the camera feed. It points around the table before pointing at the climate controls. The other repairs have their own control names. There is no arrow when all reported faults are clear.

## Follow the first alarm without a walkthrough
- Start: the private title, no options or seed in the address. Start Night 1 and stay in Security. Open the tablet with Tab on desktop or X in VR (A with a left-hand flashlight).
- Steps: at the climate alarm, try another camera. Keep the tablet up until the original announcement has expired. Lower it and turn through the Lobby. Follow the amber names through the Great Hall and Service corridor. Check the tablet again in the Workshop.
- Expect: the haze takes the camera feed, not the instructions. Switching from Camera 1 to 2 changes the highlighted number and CAM, but not YOU, the next door or the repair. The large arrow turns with you, not the camera. The next door is distinct from the repair room. With the tablet down, brief directions return at each threshold. They leave room for danger, cover and hand prompts. Nothing steers or moves the player.
- Snap turns: try 30° and 45°. Follow “Turn” with one right-stick flick at a time. For “Forward left” or “Forward right”, tilt the left stick diagonally without turning. Head through the Lobby door and around the Workshop bench. Expect no left-right turn loop at a post.
- Repair: in VR, lower the tablet and follow the turn or step toward Reset until the finger prompt appears. Hold Reset with the free index finger, grip the dial and turn counterclockwise. On desktop, stand still and hold E. Verify the live feed returns after green, with no stale arrow or directions.
- Cover: the directions should take you to the spray booth opening before asking for the slide. Check both flashlight hands with `node tools/cover-prompts.mjs` and the handoff at Reset with `node tools/xrdial.mjs`.

## Find another hiding place

- Before the first alarm on the default night, look for the red CLOSED sign on the sheeted scaffold in the Sculpture court. The prompt names the crate by Security. Looking at a closed spot alone should not start turn directions.
- Squeeze the blocked grip (E on desktop). You stay outside. Let go and turn away. Look for **Cover: Bronze crate** and follow the turns to the green HIDE sign. Grip and pull the loose front toward you. When you leave, the old detour should be gone.
- Check the tablet (X with the flashlight on the right, A with it on the left, Tab on desktop). Switch cameras and turn your head. The arrow should turn with you and still point to the bronze crate, not to the room on camera. Lower the tablet to follow the same directions on foot. A new alarm or hunter warning takes priority. Without a blocked grip, the quiet camera view stays clear.
- Pause while the turn is visible on the tablet or on foot. Look for **Cover: Bronze crate** and the same turn. In VR the camera controls should disappear behind the pause board. Resume with the same camera selected and turn again. The instruction should update from where you're looking now.
- If the coat rail is bare or the gallery curtain is missing, use the free trigger instead of squeezing at empty air. At the rail the alternative is through the door to Security.
- Try the [Loading dock crate](#hide-in-the-loose-crate) on another night. Nailed boards point to the van. If the van is boarded instead, look for the loose crate past the jack. Passing the bottles, follow “Turn left” then “Straight ahead” to the hiding crate. You can still take the bottles with a grip in VR or click the pickup prompt on desktop.
- Run `node tools/cover-prompts.mjs` for the prompts, alternatives, pickup and fallback when neither spot is available. Run `node tools/tablet-watch.mjs` for camera controls and warning priority.

## Throw the Lobby coin tray
- Start: leave Security through the Lobby door, turn left and look along the west wall toward the ticket desk. The brass-handled tray on the donation stand should be in reach without blocking the way around the settee to the Great Hall.
- Steps: take the tray with a click or the free grip. The stand should be empty, with one tray in hand. In VR, release a still grip to drop it, then take it again. Swing and release toward the far side of the Lobby, or aim and click again on desktop.
- Expect: the tray leaves the hand, lands once and stays available where it fell. A nearby Listener should turn toward the clatter. Stay quiet and slip past it toward the Great Hall. Running can still bring it back to the guard.
- Retry: after a catch, retry the same night and return to the stand. Expect one tray at the original height, nothing in hand and no second tray on the floor.

## Pass the Lobby guide rack
- Start: walk from Security into the Lobby. Pass the round settee toward the Restrooms. Find the brass GUIDES sign by the cloakroom and look down at the map sticking out from the shelves.
- Walk across the map edge with the Listener close enough to hear. The rack should tip onto its side and clatter once. Backing over the empty footprint later should not knock a second rack over. The fallen guides should stay on the floor.
- Retry the same night. Look for one upright rack. Brush the map at half stick tilt or hold Z while moving on desktop. The binding should give without a clatter. Follow the tablet compass toward the tap. It should leave the stand clear even at a sprint.
- In VR, look down at the map during the warning. Both the name and the instruction should stay inside both eyes. Look back up: the words should sit above the action and clear as the Listener approaches. The next ordinary hand prompt should be low again.
- Run `node tools/guide-rack.mjs` for the two approaches, `node tools/directions-check.mjs` for the routes and `node tools/xrboard.mjs` for warning placement.

## Hide in the Lobby coats
- Start on Night 1 with `?seed=19`. Walk out of Security into the Lobby. Keep the round settee on your left and look for three long coats under a green HIDE sign near the Restrooms. Sneak past the foldout map so you don’t knock the guide rack over.
- Stop in front of the camel coat. Bring your free hand to the upright handle and squeeze the side grip. Slide it 20 cm to your right, whichever hand holds the flashlight. The coats part. Let go inside and look down between the sleeves for the Listener. The flashlight switches off when you hide.
- Wait for the search to pass. Use a fresh grip on the inside bar and slide it 15 cm toward your free hand. Step away quietly. On desktop press E to enter, Tab and 1 to view the Lobby camera, Tab to put the tablet away and E to leave.
- On the default night the rail is bare. Check that no grip appears and that E leaves you outside. Follow the sign back to Security and [hide in the office locker](#hide-in-the-security-office).
- Run `node tools/lib/matins-route.mjs left run` for a full controller route through the coats, Workshop, Armour hall and Security to dawn.

## Cross the Restrooms quietly
- Start: from Security, go straight across the Lobby through the Restrooms door. Look down to the left for the brass floor grille and the green pedal bin. The automatic dryer is on the opposite wall, just past the last basin.
- Cut across the grille at a walk. The pedal should dip, the lid kick up and the bin tip along the wall with a single clang. Come back after the noise dies away. It should stay down and the plate should not ring again.
- Approach the dryer at a walk. The shutters should open over the turning fan and close as it spins down. A Listener within earshot can follow the noise. If you return after the motor has cooled down, walking across the sensor can start it again.
- Look down at the dryer as the warning music starts. “The Listener is near” means stop and let it pass. “The Listener heard you” means move away quietly. In VR both lines should stay above the shutters. Turn back toward the door: the warning should disappear before the close encounter.
- Retry the same night. Expect a standing bin and closed dryer. Half stick tilt or Z should let you pass either quietly. On the tap alarm, follow the compass through the middle of the door, turn off the water and take the middle stall. Even at a sprint the directions should keep you off the grille and away from the sensor.
- Run `node tools/restrooms.mjs` for the two noises and reset, `node tools/directions-check.mjs` for the route and `node tools/cover-doors.mjs` for the stall opening.

## Use the cleaning cart
- Start: in the Service corridor, find the green cart with blue and amber spray bottles. Walk into it. The cart should fall from its wheels onto its bumper with one clatter. The pickup cue should return when the bottles settle on top and disappear when you turn away. Stay by the noise when the Listener is close to risk a catch.
- Retry the same night. Approach at half stick tilt or hold Z. The cart should stay upright. In VR, squeeze the handle between the bottles with your free grip. Lift the carrier and open your hand without swinging. It should land on the cart, not inside it. Take the handle again.
- Turn east, swing along the corridor and release the grip. On desktop, click once to take the carrier, drag to aim and click again to throw. The directions should stay clear of the flight. When the Listener hears the landing it should turn toward the bottles. Sneak west before your boots give you away.
- Find HIDE on the cleaner’s cupboard. Pull the front handle toward you. A short pull should swing shut when you let go. Finish the pull and release. Check the west end through the side slats, turn to check the doorway and look back toward the cart. Raise the tablet to read the repair, then lower it. Push the inside bar away to return to the aisle. On desktop press E to enter and E again to leave.
- Run `node tools/cleaning-cart.mjs` for the tip, pickup, drop, throw, pursuit and retry. Run `node tools/cover-doors.mjs` for the moving door, both grips and the view out, and `node tools/directions-check.mjs` for the routes around the cart.

## Escape past the stacked chairs
- Start: head east from the cleaning cart along the Service corridor. Look for three chairs strapped together under a yellow warning tag. Follow the compass past them or ease against the stack at half stick tilt (Z on desktop). They should stay upright. The tag is a warning, not a pickup.
- With the Listener nearby, walk into the stack. It should slide, tip, bounce twice and stay down with one crash. Waiting there can get you caught. Retry the same night: the stack should be upright again.
- If the crash starts a Listener hunt and the trolley is open, look for the turn toward the trolley. Raise the tablet during the sprint. The compass should point to the striped trolley, not the Workshop. Change cameras and pause: keep running until the last few steps, then look for half tilt or Shift off and Z held. No separate advice should float over the tablet or the grip prompt. Never recommend a closed trolley.
- Run east as soon as the stack goes over. Before you reach the striped trolley, centre the stick and sneak the last few steps. Check that the plate says HIDE, not CLOSED. Face the sheet, look down and squeeze the low handle with your free hand (E on desktop). No pull needed.
- Release the grip. Look back along the corridor under the raised hem. Both eyes should see the aisle. Once the search passes, check the tablet, lower it and squeeze the rail inside to leave (E again). The sheet should drop behind you and the compass should lead to the next repair.
- Run `node tools/stacked-chairs.mjs` for the fall, reset, sheet, sightlines and both grip settings. Run `node tools/directions-check.mjs` for the route past both corridor hazards.

## Escape the clang by the Plant room
- Start: continue east past the striped trolley to the Plant room door. Look for the yellow sign hanging from the wall and the drip falling into the striped steel bucket. The middle of the corridor is clear. At half stick tilt (hold Z on desktop), ease against the bucket without tipping it.
- Back up, then walk into it. The handle should fold down, the rim should bounce twice and the water should spread across the floor. No pickup. One clang, even if you walk past again. If the Listener hears you, staying by the noise can get you caught.
- Retry the same night. Check that the bucket is upright and full. This time, if the clang draws the Listener, sneak away from the drip toward the opposite wall, then stop. Watch the search. A sprint down the corridor can take you straight into the Listener.
- Keep the tablet up as you step away. The arrow should point away from the drip, then disappear at “Danger · Hold still”. Change cameras and pause. Keep the alarm list, but no arrow toward a repair while you wait. On resume the warning should still be there, even with Loudness at zero.
- When the warning clears, look for a turn toward the Riser cupboard if it's open. The cue should give way to switches and grip prompts. Look for the vented steel door on the south wall marked HIDE. Pull the handle toward you with your free grip (E on desktop). Let go. Check the tablet from cover, lower it and push the inside grip away to leave (E again). Pick up the compass route to the repair.
- If the climate alarm is still ringing, the tablet in the cupboard should say “Next door” for the Staff room and keep “Climate alarm (Workshop)” on the job list. Go through the Staff room, turn into the Workshop and follow the arrow to the climate panel.
- Run `node tools/drip-bucket.mjs` for the knock, spill, catch and quiet escape. `node tools/cover-doors.mjs` checks the opening and grips. `node tools/directions-check.mjs` checks both turns, a closed cupboard and the routes to the breaker and climate panel.

## Cross the Plant room
- Start: on a breaker night (seed 32), follow the amber signs from Security. Come through the Plant room door and look left. The striped circle around the loose grate starts outside the steel bars.
- Aim across the circle. If the grate is ready to ring, use half stick tilt or hold Z before you cross the stripes. If the Listener comes close, “Stop. Let it pass.” takes priority over the sneak hint. Wait for it to move on.
- Sneaking or crouching should leave the bars still. Walk or run across instead and the bars kick up with the noise. They can ring again after six seconds. If the Listener hears you, stop and ease back quietly.
- Follow the compass around the circle to MAIN BREAKER. Lift the lever with the free hand (hold E on desktop). After green, turn back toward the gap between the boilers. The direction should lead into the middle of the opening, not into a casing.
- At HIDE, squeeze the vertical handle and slide it across. Release it once inside. The hoses should part so you can see the aisle. Check the tablet, lower it and slide the inside grip to get out. On desktop, tap E to hide and tap E again to leave.
- Checks: `node tools/loose-grate.mjs`, `node tools/cover-doors.mjs` and `node tools/directions-check.mjs`.

## Escape from the Staff phone
- Start: on a phone night (seed 7), enter Staff from the Service corridor. Keep the table on your right and give the pulled-out chair room. Half stick tilt or Z lets you sneak past. Walking into the chair should tip it with a single crash. It stays down until a new attempt.
- To make noise somewhere else, reach over the edge of the table for the stack of mugs. Squeeze, swing away from the locker and release. On desktop, click to take them and click again to throw. The mugs should break where they land, even on the tabletop. You cannot take the pieces.
- Follow the alarm to the wall phone. Lift the handset up and away from the wall with your free grip, or hold E on desktop. Keep going until the four-second repair ends. The phone should disappear from the list, not the wall.
- Turn around and cross the clear aisle between the kitchenette and the table. At the far end of the lockers, face the double door marked HIDE. Squeeze the outside handle and pull toward you. Release too soon and the doors swing shut with you still outside. Let go and try again.
- Inside, release the grip and watch through the vents. Wait for the patrol to pass before checking the tablet. Lower it, take the inside grip and push it away to step back out. On desktop, E gets in and E gets out.
- Checks: `node tools/staff-room.mjs` covers the chair and mug impacts. `node tools/cover-doors.mjs` checks the actual steelwork and both grips. `node tools/directions-check.mjs` checks the approach to the phone and the turn toward the locker.

## Escape from the Antiquities case
- Start: add `?seed=7` to the local game address. The sarcophagus is open on this night and sealed on the default night. Silence the PA and [the Staff phone](#escape-from-the-staff-phone). When the case alarm appears, leave the locker and follow the amber signs to Antiquities. Look for a two-handled amphora on a stand near the entrance and three clay pots on a table near the painted sarcophagus.
- Approach each display at half stick tilt or hold Z. Leave room for the wood. On a separate pass, brush each display at a walk. The amphora should scatter across the floor and the three pots should break on the table. Each display makes one crash. The supports stay solid. Retry restores the pots.
- At the open case, grip the glass door and swing it shut. Release it, grip the key and turn your wrist a quarter turn counterclockwise. Hold until LOCKED. On desktop, hold E. Check for three repairs on the tablet and lower it.
- Follow the cover direction around the exhibits. It should keep pointing to the upright sarcophagus as you sneak closer, but yield to an immediate threat. If the Statue gives chase, keep it in the beam and back away. Break its line of sight before you hide. A sealed lid means you need other cover, such as the shrine in the tomb.
- At HIDE, grip the handle under the painted face and pull toward you. The lid should follow your hand. Release inside and look toward the clay pots as the Statue passes. The roof should clear its face in both eyes. Push the inside grip to leave. On desktop, use E to hide, Tab to check the cameras and E again to leave after lowering the tablet.
- Checks: `node tools/antiquities.mjs` for the pottery, `node tools/cover-doors.mjs` for the lid and sightlines, and `node tools/directions-check.mjs` for both cover routes.

## Escape from the gallery window
- Start: add `?seed=9` to the local game address. Clear the Armour hall keypad and the Staff room phone. Check the window alert from the Staff locker, push out and follow the signs to Paintings.
- On a separate pass, approach the portrait easel and then the brass posts at half stick tilt or with Z held. Each should stay upright. Back away, then brush each one at a walk. The portrait should fall face up. Both cords should drop as the posts tip across the plinth. Each display makes one crash. A nearby Listener should investigate the part of the rope you hit. You cannot walk through the base.
- At the banging window, squeeze the upright pull and swing the pane shut. Let go, grip the latch, turn your wrist counterclockwise and hold until LATCHED. On desktop, hold E. The last alarm should clear.
- Turn right from the window and take the narrow aisle between the bench and the wall. Try sprinting to the burgundy curtain. The Listener can catch you even after you have started to slide inside. In VR the slide should go dark, but if the Listener interrupts it, the view should clear at your own height. Look for it coming around the side, without the game turning your head. Retry the same night and sneak along the same aisle instead.
- Turn left at HIDE. Grip the handle and slide it along the arrow. Both edges should part with your hand. Release inside and watch for the Statue through the opening. Raise the tablet, check for three repairs, then lower it. Slide the inside grip to leave or stay until dawn. On desktop use E, Tab, Tab and E. On nights marked CLOSED the curtain should be gone, not hanging over the boards.
- Checks: `node tools/gallery.mjs` covers the paintings, falls, noise targets and reset. `node tools/cover-doors.mjs` checks the curtain and both grips. `node tools/directions-check.mjs` checks the approach to the window.

## Throw the glasses and hide in the confessional
- Start: add `?seed=1` to the local game address. The curtain is missing and the confessional is open. Try the throw and the window escape on separate starts. Your location when the alarm rings affects which fault you get. Retry keeps any alarm you already heard.
- For the throw, go through the Restrooms into Paintings. The linen-covered drinks table is on your right. Ease up to it at half stick tilt or hold Z. The warning should give way to a pickup instruction. Grip the handle, lift and open a still hand over the table. The glasses should break on the cloth, leaving the brass tray.
- Try again. This time, keep hold of the tray until the Listener is awake. Swing down the aisle past the boarded alcove and release. On desktop, click to take it, aim and click again. Listen for one crash. Stay still and watch where the Listener goes if it hears the landing. The empty table should not keep warning you. On the tested throw at 12:29 AM the Workshop alarm was active, so the cameras showed haze.
- For the window escape, reload `?seed=1` instead of choosing Retry. Run to the [Workshop paint tins](#distract-the-listener-in-the-workshop) before the first alarm and wait there. On this route the window alarm rang first. In Security it was the Storage pipe instead. Throw the tins through the doorway, slip into the spray booth and wait for the Listener to move off. Follow the amber signs through Antiquities to Paintings.
- Pull the window shut and turn the latch, or hold E on desktop. Turn your back to the window. Take the aisle with the long partition on your left and look right near its far end. Find HIDE above the brass lattice. The handle instruction should stay in both eyes as you turn and look down.
- Try a short pull and release. The doors should swing shut with you still outside. A sprint can bring the Listener right to the doorway. If caught, press X on the report (A with the flashlight on the left) or R on desktop to retry.
- Squeeze again and pull about 20 cm. Once inside, release and look down through the lattice. Wait for the search to pass. Check Camera 8 for the Storage alarm. Lower the tablet, squeeze the inside bar and push away to get out. On desktop use E, Tab, 8, Tab and E. On a night with a padlock and CLOSED, use another hiding place.
- Follow the route to the Storage valve. After the repair, check the next alarm from the [wardrobe](#escape-from-the-storage-valve). Reset the Armour hall keypad and make for the sentry box. At 6 AM, look for all three repairs on the report.
- Checks: `node tools/gallery.mjs` covers the tray, both landings and the Listener's target. `node tools/cover-doors.mjs` checks both hands, the lock and the sightline. `node tools/xrboard.mjs` checks the turn to the grip.

## Escape from the Storage valve
- Start: continue the [window escape](#throw-the-glasses-and-hide-in-the-confessional) on seed 1. Check Camera 8 in the confessional and lower the tablet. Leave through Antiquities. Sneak along the Service corridor into Storage. Take the aisle to the left of the crates and follow VALVE.
- On a separate visit, check both sides of the crates. Look for the tea chest with blue and white cups and the three leaning frames. With the tablet down, approach each at a walk until the warning appears. Ease back to half tilt or hold Z to pass without a crash. Walk into the same objects to break the china and tip the frames. Each crash should sound once, even if you walk back over the debris. Neither object can be picked up.
- At the [wheel](#shut-off-the-burst-pipe), wait for green. The Listener can already be hunting. If the wardrobe is available, turn left, pass the first shelf and turn left again down the outer aisle. The oak doors are on your right. On a night with a padlock and CLOSED, look for the sheeted figures at the other end of Storage.
- Try checking the tablet and sneaking to the doors first. Getting inside doesn’t mean you lost the Listener. After a catch, release X and press it again at the report (A if the flashlight is on the left, R on desktop). Check for midnight, no repairs, intact china and upright frames.
- On the retry, sprint as soon as the wheel goes green. At HIDE, centre the stick, take the grip and pull about 20 cm. Let go inside and look down and left through the brass grille to watch the aisle. Once the search passes, check Camera 3 for the Armour hall alarm. Lower the tablet and push the inside grip away to leave. On desktop use E, Tab, 3, Tab and E.
- Follow the signs to the keypad, clear the alarm and take cover in the sentry box. Check the report for three repairs at 6 AM. Use a fresh trigger pull or Enter to start Night 2 in Security.
- Checks: `node tools/storage.mjs` covers quiet passes, both impacts, pursuit and reset. `node tools/cover-doors.mjs` checks the doors, lock, both grips and view of a low hunter. `node tools/xrboard.mjs` checks the prompts on the turn.

## Hide among the sheeted figures
- Start: use `?seed=1180`. The Storage wardrobe is locked on this night. Follow the burst pipe alert to the valve. When the light turns green, turn right and sneak between the wall and the ends of the racks. At the last rack, turn right around it, then left toward the figures. Look left for HIDE over the striped sheets.
- Listen for the hunt. Going to a full walk too early can bring the Listener right to the sheets. If it catches you halfway in, the cloth and entry fade should clear for the lunge. Retry at the report with X (A with the flashlight on the left) or R on desktop.
- Keep to half stick tilt longer on the retry. At HIDE, stop and reach for the centre bar. Squeeze and slide about 20 cm in the direction of the arrow. A short slide should fall back when you release. Once inside, open your hand and watch the aisle through the gap. The flashlight should be off.
- Wait for the Listener to pass before checking the tablet. Even if the cameras are offline, the compass should point you back toward the Security office. Lower the tablet. Take the inside grip and slide about 15 cm to step back out. On desktop, use E to get in, Tab to check the tablet, Tab again to lower it and E to leave.
- Restart the recorder, check that the feed returns and take cover in the office locker. For the Antiquities alarm, pass the easel on the aisle side before turning toward the case. Swing the glass shut, turn the key and check for three repairs. Stay alive until 6 AM.
- Checks: `node tools/storage.mjs` checks that all five figures are still there. `node tools/cover-doors.mjs` checks both hands, the view of the low patrol, release and blocked entry. `node tools/xrboard.mjs` checks the grip and boarded prompts as you turn.

## Throw the bottle crate and hide under the van
- Start: use `?seed=1`. From the Service corridor, go through the last door on the right as you head west past Storage. Inside the Loading dock, face the van. The red oil drum is to your left. The yellow pallet jack and the bottles are to your right, past the stack of pallets.
- Watch for the warning as you approach the forks or the drum. Sneak at half stick tilt or hold Z. You should stop quietly against either obstacle. Walk into it instead and listen for a single clang. The jack rolls forward and its handle drops. The drum tips over and rolls. Neither can be picked up.
- On a fresh attempt, go between the pallets and the jack. Ease up to the wooden carrier in front of the packing bench. “Take bottles” is a distraction, not a hiding place. Crouch and squeeze your free grip on the yellow handle. Swing toward the open lane and let go. On desktop, click to take the bottles, drag to aim and click again. Expect one crash where the bottles break. Walking into the carrier breaks them at your feet instead.
- If the Listener is near, watch it turn toward the crash. Once it hears your boots it can follow you instead. Try walking to the van. After a catch, retry the same night and sprint as soon as the glass breaks. Look for HIDE and the downward chevrons over the open gap between the wheels. Stop below the sign, look down and squeeze the low bar once. Release inside. On desktop, E works both ways.
- During the hunt, raise the tablet in the open lane. Even before the first alarm, look for the arrow to the van, then “Hide between the wheels”. Pause and check another camera. Neither should tell you to stop sprinting or buy extra time. With the van boarded, the arrow should lead around the jack toward the loose crate instead. Breaking glass alone should not start the escape cue.
- Look along the lane, then turn right and follow the Listener past the wheels. The floor, tyres and underside should frame the view, without a black strip following your gaze. Look for the amber wait instruction by the squeeze control. Keep watching, check Camera 9 on the tablet, lower it and squeeze the inside grip to leave.
- On `?seed=9`, look for CLOSED and boards from wheel to wheel. Try the grip or E with no repair pending. Follow the arrow toward the [loose crate](#hide-in-the-loose-crate) past the jack near the Storage door. Ignore “take bottles” and the turn should stay visible. If you take them instead, the throw instruction takes over on foot. When the glass lands, look for the turn again unless a warning or alarm has taken priority. The boards should be gone when you play `?seed=1` again.
- For the roller door, start `?seed=9` and wait for the alarm in Security. Follow the amber signs. From the dock entrance turn left, keep the oil drum on your left and the van on your right. Hold the lower button under HOIST for six seconds with your free index finger or hold E. Look for green, then check the repair count on the tablet.
- Run `node tools/dock.mjs` for collisions, throws, broken glass at the bench edge and retry. Run `node tools/button-repairs.mjs` for the hoist and `node tools/directions-check.mjs` for steering and warnings.

## Hide in the loose crate
- Start: use `?seed=9` on the local game. Wait in Security for the roller door alarm and [reset the hoist](#throw-the-bottle-crate-and-hide-under-the-van). On this night the gap under the van is boarded up.
- Turn around at the hoist. Keep the van on your left and head down the lane. Just past the pallet jack, turn left toward the far corner. Pass the Storage doorway on your right. Look for HIDE over the gap in the boards, not the tall open crate behind the van. In VR the pull instruction should sit between the sign and the handle. Look back down the lane and the words should lift out of the way.
- Stop at the centre seam. Squeeze the handle with your free hand and pull about 20 cm toward you. Both panels should swing out. Release inside. On desktop, press E. Check the dock on the tablet with Tab and 9. Lower it with Tab before leaving.
- After the case alarm, raise the tablet again as you hear the Lamplighter approach. With the flashlight off, the amber row should warn about the tablet's glow. Leave it up to try a catch. A closed crate won't protect you if the Lamplighter sees the screen. Retry with X (A with the flashlight on the left) or R on desktop.
- On retry, check the tablet from cover. If the flashlight is on too, the amber row should name both controls. Pull the flashlight trigger (F on desktop). Without waiting for another sound, the warning should change to just the tablet. Keep the live picture, case alarm, repair count and VR exit control in view. Check that there's only one instruction to lower the tablet and no arrow toward the case. Lower it with X, A or Tab as shown. Once spotted, you can still get caught after putting it away.
- Look through the front gap over the pallet jack toward the Service corridor. Watch the Lamplighter cross the lane. Wait for it to pass through the Storage door and for “Stay hidden” to clear before checking the route. Squeeze the inside grip and push away about 15 cm to leave. On desktop, press E again.
- On the case alarm, take the Storage door and follow the signs through the Service corridor. Shut and lock the [Antiquities case](#escape-from-the-antiquities-case). Pull open the painted sarcophagus and check for the next alarm from cover. For the PA, go through Paintings and the Lobby to the Sculpture court. Swing the cupboard open, pull the plug and slide the sheet aside at the scaffold. Check for three repairs and survive until 6 AM.
- On `?seed=1` the two boards nailed across the gap mean the crate is shut. The warning should leave CLOSED and the red grip visible on approach. Neither panel should move. Use the van instead.
- Checks: `node tools/cover-doors.mjs` covers the hinges, grip alignment and sightlines. `node tools/xrboard.mjs` checks the prompts on the approach and while watching the patrol from inside.

## Hide in the sheeted scaffold
- Start in Security on `?seed=19`. Go west through the office door into the Sculpture court. Look for the wet-floor sign near the mop bucket. The scaffold is against the far wall, beyond the bucket. If the Listener hears the bucket hit the floor, sprint straight to the sheets.
- Stop at HIDE, facing the centre seam. Grip the bar with your free hand. Slide 20 cm left with the left hand or right with the right hand. The sheet should bunch to the sides. If you let go too soon, the folds fall back. Release the grip once you're in. On desktop, press E.
- Keep the flashlight off and the tablet down. Look a little down and left through the tear. Wait for the Listener to cross in front of you and move away. Leave your hand open until you're ready to get out. A late entry can still lead to a catch. Press X at the report to retry with the same alarms (A with the flashlight on the left, R on desktop).
- Check the tablet once the search passes. On desktop, use Tab, 4 and Tab to check the Sculpture court. Lower the tablet, squeeze the inside grip and slide 15 cm to the same hand's side. On desktop, press E again. Follow the Workshop alert through the Armour hall toward the Service corridor. See [the rest of this night](README.md#one-full-night-with-controllers).
- On `?seed=1912`, crossed boards and a red grip mean the scaffold is shut. The grip shouldn't travel and the cloth shouldn't part. Look for the hiding crate instead.
- Checks: `node tools/cover-doors.mjs` covers both grips, the moving sheet, the closed boards and sightlines through the cloth and posts. `node tools/xrboard.mjs` checks both eyes on approach, during the search and at the inside grip.

## Hide in the bronze crate
- From Security on the default night, head west through the doorway into the Sculpture court. Turn left just inside the room. The tall packing crate is against the south wall. Look for HIDE over the missing boards. The scaffold across the court is boarded up.
- In VR, squeeze the outside handle with your free hand and pull it toward you about 20 cm. Letting go halfway should close the two panels without hiding you. On desktop, face the gap and press E.
- Release the grip inside. The flashlight should go out and the boards should close, leaving a view of the court. On `?seed=29`, stay still with the tablet down and watch the Statue pass through the view from right to left.
- Check the tablet from cover. Lower it and take the inside bar with a fresh squeeze. Push it away about 15 cm to step out. On desktop, Tab opens and lowers the tablet, 4 selects the court and E gets you out. Follow the first amber repair direction.
- On `?seed=9`, two screwed braces and CLOSED mark the sealed crate. The red grip shouldn't move and you should stay outside. Head for the scaffold instead.
- Checks: `node tools/cover-doors.mjs` covers the two panels, either hand, sealed braces, and sightlines at rest and leaning. `node tools/xrboard.mjs` checks the entry and exit instructions in both eyes.

## Hide in the wolf diorama
- From the Lobby, enter the Great Hall. Go to the long glass display on the north wall. Round its right end and face the narrow oak door with a brass paw print.
- In VR, squeeze the upright grip with your free hand. Pull it about 20 cm toward you. A short tug should open the door partway and letting go should close it. On desktop, face the door and press E.
- Once inside, release the grip. Stay still, with the light off and tablet down. Watch the glass, not the door: the Statue can walk past, turn and come back. If it saw you enter, the door won't save you. On the report, press X with the default controls to retry.
- Wait for the Statue to leave. Grip the release below the glass and push about 15 cm away from you. On desktop, Tab and 2 show the Great Hall from cover. Lower the tablet with Tab and press E to leave. You should be back at the end of the display, not on the wolves' platform.
- On `?seed=9`, follow the motion sensor alert into the Armour hall. Hold the keys 1, 5, 9 and Enter in order. Check the tablet for the completed repair.
- Checks: `node tools/keeper-route.mjs` runs the chase, late catch and escape to the keypad with controller inputs. `node tools/cover-doors.mjs` checks both hands, the return after a short pull and the view through the glass.

## Hide in the campaign tent
- Start: on `?seed=9`, [escape the wolf diorama](#hide-in-the-wolf-diorama) and reset the Armour hall motion sensor. Follow the west aisle past the glass cases, turn left at the far end and face the centre seam of the tent.
- With the flashlight off, find the handle below HIDE. The grip instruction should not cover the sign or the arrow. Slide the bar halfway and let go: the folds should part and fall back and you should still be outside. A short slide will not protect you from the Statue.
- Grip again. Slide 20 cm left with the left hand or right with the right hand. Release inside. The canvas should fall back around a gap. Look up the aisle for the Statue, then down for the Listener. You should see the fabric itself, not a black border.
- Check the next alarm from cover. When the patrol clears, lower the tablet and slide the inside grip 15 cm toward the same hand's side. Step out toward the Staff phone. On desktop, use E to enter, Tab and 3 to check the Armour hall camera, then Tab and E to get out.
- On the default night, the tent is laced shut. The red CLOSED sign, crossed cord and blocked grip should stay in place when you try to enter. Look for the sentry box instead.
- Checks: `node tools/cover-doors.mjs` for the room, slide and view, `node tools/cover-prompts.mjs` for hand and keyboard instructions, `node tools/xrboard.mjs` for both eyes and `node tools/campaign-route.mjs` for two runs from Security via the keypad.

## Hide in the gilded shrine
- To try it before the first alarm on the default night, leave Security through the Lobby and head for the Great Hall. Pass to the right of the mammoth and follow the Antiquities sign. Go left around the giant stone head and through the low side entrance to the tomb. Look in the far left corner for two gold-trimmed jackal doors under a green HIDE sign. Walk up to the centre handle.
- On Night 1 with `?seed=1180`, fix the burst pipe, restart the recorder and lock the open case in Antiquities. Lower the tablet. Go around the stone head, enter the tomb and look for two jackals under a green HIDE sign. If the Statue is already watching, freeze it with the flashlight and break its line of sight first.
- Take the centre grip with your free hand and pull it 20 cm toward you. If you grabbed too early, let go, bring the glove back to the grip and squeeze again. Both doors should swing out. The flashlight goes off as you hide. Look right through the high opening to follow the Statue from the side entrance. If it saw you get in, the doors won't save you.
- Let go inside. After the patrol passes, squeeze the inside bar and push 15 cm to leave, or wait here for dawn. On desktop use E to hide, Tab and 5 for the Antiquities camera, Tab to lower the tablet and E to leave.
- On `?seed=7` the doors are wired shut. A red seal crosses the pull. Neither E nor the grip should let you in. Use the [upright sarcophagus](#escape-from-the-antiquities-case) instead.
- Run `node tools/lib/shrine-route.mjs seen save` for two controller routes from Security. Both fix all three alarms. The Statue sees the later entry and catches the guard. On the earlier entry it walks past and the guard survives to dawn.

## Distract the Listener in the Workshop
- Start: enter from the Service corridor. The red tool trolley is on the left, near the spray booth. The two paint tins share a wooden handle on the right. The route to CLIMATE should miss both.
- With the Listener close by, walk into the trolley. There is no pickup prompt. The trolley should tip from its wheels onto its stops with one clang. It stays down, even if you walk back through later. Stay by the noise to risk a catch.
- Retry the same night. The trolley should be upright again. At half stick tilt or with Z held, ease against it. It should block your path without a sound. Step around it and approach the tins quietly.
- Look down at the trolley and crouch to the tins. Both eyes should see the complete direction, then the pickup and swing instructions above the handle. Check the tablet after the drop: the grip text should clear the camera keys, arrow and climate panel name. Lower it and reach for the handle again.
- In VR, lower your free hand to the handle, squeeze, lift and release without swinging. Both tins should drop together, rock to a stop and be ready to take again. Pick them up, turn back to the open doors, swing and release. On desktop, click to take the tins, aim through the doors and click again.
- Expect one clatter at each landing. A Listener close enough to hear the throw should head for the landing, not the guard. Sneak away, fix the climate panel and follow the green direction to the spray booth if it's open. New footfalls can give you away.
- At the booth, slide the grip toward the arrow. A partial slide should part the strips but settle back on release. A full slide lets you hide. In the gap, look down the aisle and check the next alarm on X. Lower the tablet and slide the inside grip to get out. E works both ways on desktop. A red CLOSED plate and a lowered shutter mean you need another hiding place.
- Run `node tools/workshop.mjs` for the clang, quiet approach, drop, throw, hunt and reset. Run `node tools/directions-check.mjs` for the repair and cover routes, `node tools/cover-doors.mjs` for both hands and the sightlines, and `node tools/xrboard.mjs` for the crouching view.

## Play with the sound off
- Before clocking in, open Settings on desktop or Sound & mouse in the Quest tab with Enter VR. Set Loudness to 0 of 10 and close the panel. Use the default night. The warnings should also work with the device muted instead.
- At the first [Listener warning](#let-the-listener-pass), stop. Look for “Hold still” after the initial prompt, even after four seconds. Check the tablet and lower it. Don't follow a repair arrow while waiting. A close encounter takes priority over floating text. Check that the route returns after the warning, not a promise that the room is clear.
- On a retry, [run for the red curtains](#escape-down-the-carpet). Expect one amber “Danger · Stay hidden” by the exit or on the tablet. Switch cameras, pause, resume and lower it. Wait for the warning to disappear and look out before leaving. You can still choose to leave early.
- At the [drip bucket](#escape-the-clang-by-the-plant-room), follow the step away from the spill before holding still. When the warning clears, check for the Riser cupboard if it is open. At the [loose crate](#hide-in-the-loose-crate), the Lamplighter’s light controls must take priority.

## Let the Listener pass
- Start: default night, tablet lowered in Security after the first alarm. Walk from the Lobby to the Great Hall. Watch for “The Listener is near”.
- Steps: keep walking once. Check that the first warning changes when the hunt starts, then disappears on a close approach. At the report, retry the same night. This time release the stick or movement keys when the warning asks you to stop.
- Expect: “Hold still” stays up while the warning lasts, even if the first hint has timed out. The guard can look both ways. No marker reveals the hunter's position. When the warning ends, the next door returns briefly, not an all-clear. Hunter advice should not cover the tablet, a hand prompt or a close encounter.

## Escape down the carpet
- Start: in the default night, follow the first alarm through the Lobby. Keep walking when the Listener warning starts. At the arch, turn left into the Great Hall instead of heading straight past the mammoth.
- Steps: click the tilted left stick once, or hold Shift on desktop. Follow the carpet to the red curtains marked HIDE. Lower the tablet. In VR, let go of the stick, grip the striped bar and slide the cloth aside. On desktop, use E. Watch the aisle from cover. Let go, wait for the search to pass, then grip again and slide out. Return to the Workshop route.
- With the tablet up: expect “Run left onto the red carpet” at the arch, then “Hide behind the red curtains” on the carpet. The compass should point to those landmarks, not right to the Service corridor. Change cameras. Keep the alarm, clock, camera number and repair count. Pause and resume without restarting the hint. After the chase the compass should point to the repair again. A closed tree must not get an escape arrow.
- At the tree: the two red curtains part with the slide. Release partway and they fall shut without hiding you. Complete the slide and watch the Listener through the folds, not a black screen mask. Look down for the smaller inside rail. Its arrows point toward the free hand, including after a hand swap. Pull again to step out. On desktop, E operates the same opening in both directions.
- With the tablet down, watch the opening. “Danger · Stay hidden” stays by the exit even when the Listener turns away. It clears when the warning ends, even if your heart is still beating. Try leaving early: the exit still works and a hunter can still catch you.
- Raise the tablet and switch cameras. In the haze, look for one amber warning above the clock and the Workshop alarm. The VR grip should show only how to exit. Pause for “Danger” and “Stay hidden”, then resume. Lower the tablet mid-search: the wait cue returns to the grip. Raise it again and wait. The Service corridor arrow should return by itself, without declaring the aisle safe. If the Lamplighter is the only warning, follow the light controls first.
- Leaving cover: once the search has passed, face the aisle as you exit. The next repair direction should return without another invitation to hide. Turn back to the cover while still in reach to see the grip instruction again.
- Expect: steps soften on the carpet, not on the stone. Knocking glass makes a separate crash. The tree direction returns after the pickup prompt. Looking back at the Listener clears it immediately, as does reaching the grip. Getting in and out takes a deliberate action and the guard can still be caught. No automatic turn, teleport or hunter marker. Stopping in the Lobby remains an alternative.

## Dodge or throw the bottles
- Start: turn left onto the red carpet from the Lobby arch. The brass drinks trolley stands on the left with the bottle carrier on the top shelf. The open strip of carpet runs to its right.
- Pass on the right: the bottles stay upright. Cut close at a walk or sprint: the trolley rolls back, glass falls across the carpet and there is one crash. Keep running to the hollow tree.
- On a fresh attempt, stop short of the trolley. Reach for the handle and squeeze your free grip. Swing toward the mammoth and release. On desktop, click to take, aim away from the tree and click to throw. Check the grip prompt, the empty shelf, the carrier in flight and a single crash at its landing, not at the trolley. Wait until the Listener follows the impact, then run to the tree. Moving too soon can still get you caught.
- Expect: no duplicate jar, box or old shards. The carrier returns to the shelf at the start of a new attempt, even after a catch. The hand and the rug are empty.
- Return trip: leave the bottles standing. When the tap alarm sounds, follow the compass from the sentry box through the Great Hall to the Lobby. The arrow should lead around the trolley without a crash, even at a sprint. You can still steer into it yourself.

## Find cover on the run
- Start: default Night 1. Clear the Armour hall keypad and lower the tablet. On a separate visit, face the campaign tent before reaching its flap.
- With the flashlight off: turn right from the keys until you see “Step right”. Move sideways without turning. Sprint on “Straight ahead”. At “Walk forward”, centre the stick to stop sprinting and walk past the last suit of armour. Wait for “Step left” before crossing to the sentry box. Walk up to the pale brass handle under HIDE.
- At the last repair: let go of the tap at green. Turn the light off. From the basin, keep turning left until “Straight ahead”. Walk toward HIDE. Expect the direction to stay up as you approach the middle stall, then give way to “pull to hide” at the brass bar. Step back without reaching and the direction should return. Try standing and crouched, with either flashlight hand.
- In VR: expect the pull instruction only when close to the handle or when your glove reaches it. Try squeezing above the bar. Lower your closed hand onto it. The door should stay shut and ask you to let go. Release, grip again on the bar and pull about 20 cm. Once inside, let go and use a fresh grip to push out. When carrying an object, use the trigger instead of dropping it. On desktop, E works as soon as the entrance is in reach.
- Expect: the guard sees which way to turn for nearby open cover once the repair is clear. The prompt yields to alarms, hands, the tablet and danger. It does not move the guard, reveal a hunter or promise safety. With the torch off, a green HIDE sign with downward arrows marks a usable entrance. The laced tent has a cross and CLOSED instead. Walls and exhibits obscure the signs. Neither the outside sign nor a direction to get back in blocks the view from hiding.
- Retry: the same night keeps the same open entrances. A new night follows that night's boards, including missing cloth or coats, rather than the last night's signs.
- In cover: let the tablet hand rest low. Read the final tap alarm from the sentry box, then the clear message in the middle stall. In both eyes the lower line should be clear of the dark rim and the exit handle. Lower the tablet and use the same grip to get out. No part of the room outside the opening should be revealed.
- At the sentry box and middle stall: the two doors should part with the pull and close behind you. Look through the opening, then down at the inside grip. Check that the push instruction sits beside it. On desktop, press E again to leave. The moving panels should be visible, not covered by a flat black mask.
- Run `node tools/cover-doors.mjs` for the openings and brass fittings, `node tools/cover-prompts.mjs` for both approaches using only the displayed words, 30° and 45° turns at the tap and a missed squeeze at the sentry box, and `node tools/directions-check.mjs` for the museum routes.

## Play the default night
- Start: reload without a seed override (1912). Choose Enter VR, release both triggers and pull one at the green start prompt. Keep the flashlight in your right hand. The [example route](README.md#the-default-night) includes the clock readings.
- Workshop: follow the tablet despite the haze. Hold Reset halfway, lift your finger and come back. The meter should keep the time earned. Finish Reset and turn the dial counterclockwise. Check that the panel goes green and the camera clears.
- At green: raise the tablet straight away. Watch the restored Great Hall and Armour hall feeds for longer than eight seconds. There should be no cover text over the feeds. Lower the tablet facing the climate panel. Expect “Cover: Spray booth” and “Turn left”. Turn and sneak towards the booth. The cue should change with your view, then give way to the grip instructions. A nearby hunter, a new alarm or a shut booth takes priority. Opening the tablet repeatedly shouldn't keep the hint alive.
- Spray booth: [slide the grip](#distract-the-listener-in-the-workshop) to the left and let go inside. Check the motion sensor alert from behind the strips. The tablet should name Storage as the next door. Lower it, squeeze the inside grip and slide left again. On desktop, use Tab for the tablet and E for both slides.
- Armour hall: with the light off, follow the signs through Storage and the Service corridor. Lower the tablet near the keypad. Turn or move closer until you see “Hold 1”. Read the code on the top display. Use the small keys below “HOLD”, not the display. All four should now be within reach. Hold 1, 5, 9 and Enter for a second each, lifting between presses. The active key is amber, completed keys green. Look down: the timer should stay clear of your fingertip. Follow the cover directions to the sentry box, pull it open and release the grip inside.
- From cover: the new tap alarm should name the Restrooms and the tablet button without replacing the exit instruction. Raise the tablet. The alert should clear, and the route should lead to the Great Hall. Lower the tablet and push out with a fresh grip.
- Great Hall: leave after reading the tap alarm, not at a particular minute. Walk with the tablet up. When you hear the Statue alone, expect “Statue: use beam or switch” in place of YOU. The camera, clock, compass and repair count should stay put. Walk straight on without the light to try a catch. The report should mention a wall switch. Retry the same night. The warning must not follow you to Security.
- On retry, lower the tablet at the warning and keep the beam on the Statue. Sidestep to the green switch by the Lobby arch. Pull the free trigger at “light on”. The prompt should change to “light off”. With the Statue in the lit Hall, switch off the flashlight. Check that it stays still. Back away, pass wide of the Statue and sprint across the Lobby before the Lamplighter can put out the Hall lights.
- Other sounds: “Listener: stop” means let it pass. When it hears you in the Armour hall, [break the sprint](#escape-the-listener-in-armour-hall). At the Great Hall arch follow the [red carpet escape](#escape-down-the-carpet) if offered. In cover, a wait instruction can replace YOU. If several warnings overlap, the tablet should not name a hunter. If you hear the [Lamplighter](#hide-in-the-loose-crate) alone, expect the light controls instead. Run `node tools/tablet-watch.mjs` to check the warning row during camera changes and outages.
- Restrooms: head through the Lobby. Lower the tablet at the running water. Follow the turn or step until you reach the counter. If you come up against the basin off centre, follow “Step left” or “Step right” along the edge with the left stick. Click the right stick to crouch, grip the tap and turn clockwise. The stream should continue through the final hold and stop at green.
- Last cover: release the grip and switch off the flashlight. Follow the turn to the middle stall without standing up. Pull the door toward you, let go inside and check the tablet. Expect three completed repairs, dawn at 6 AM and a clean Night 2 after a fresh trigger pull.
- Try both 30° and 45° with the flashlight in either hand. A fingertip already on the correct key or a hand already on the tap should override the walking instructions. Run `node tools/cover-prompts.mjs` for the word-only walks from each hiding place and the approach from either side of the sink.

## Return to the Workshop after a second alarm
- Start the [default night](#play-the-default-night) with the flashlight on the right and 30° snap turns. In the Workshop hold Reset until the dial lights up. Leave the dial alone. Turn left and sneak around the bench to the spray booth. Slide the bar to hide and let go.
- Stay inside until the Armour hall motion sensor goes off. The alert should name the new fault and say “X: route to Workshop”. Press X. Both faults should be listed, with Route beside the climate alarm. In the haze the compass should say “Reset done · Turn dial counterclockwise”. On desktop, Tab should show “Stand still and hold E to finish”.
- Lower the tablet. Slide the inside grip left and follow the compass back around the bench. The approach should point to the dial, not Reset. Turn it counterclockwise and hold until green. Look for “1 of 3 fixed”, Armour hall and the turn to the Service corridor. Check that the selected camera comes back with only the motion sensor left.
- Step away from the dial. The first door should stay the Service corridor, then Armour hall once you step through. If you finished the panel before hiding, the shorter route from the booth still goes through Storage.
- Watch for the Statue on the crossing. After a catch, press X to retry the same night. Try clicking the left stick as you leave the panel to get through the corridor before it catches up. Follow the keypad, sentry box, tap and middle stall steps to dawn.
- Run `node tools/tablet-watch.mjs`, `node tools/directions-check.mjs` and `node tools/xrdial.mjs` to check the remaining actions, the two exits and the hand prompts.

## Escape the Listener in Armour hall
- Leave the sentry box on the tap alarm. Bring up the tablet and sprint down the aisle toward the Great Hall. When the Listener hears you, the amber line should say “Listener: center stick” in VR or “Listener: release Shift” on desktop. The camera, route and tap alarm stay visible. Keep sprinting to try a catch. The report should explain how to sneak back with the controls you are using now.
- Retry the same night. On the chase warning, let the left stick return to centre. The tablet should change to “Listener: half tilt back”. On desktop, release Shift and look for “Listener: hold Z + S”. Start sneaking and look for “Listener: keep sneaking”. Lower the tablet during the first four seconds. A brief hint can take over if the view is clear. Raising the tablet again must not restart the hint.
- Back up quietly. If the way back to the box is straight and clear, the hint can say “Sneak to the sentry box”. Turn toward it and sneak the last few steps. Pull the brass bar again and release inside. Wait until “Stay hidden” clears. Push out and check the aisle before you move.
- If the Statue closes in, hold the beam on it while you sidestep to the Armour hall switch by the Great Hall door. Use the free trigger at “light on”. Check that the Statue is still in the lit room before you switch off your beam. Leave the tablet down, sneak across the Great Hall, then run for the Restrooms. Shut off the tap and hide in the middle stall.

## Repair a button panel
- Start: load a fresh night with the seed shown. Use the hand opposite the flashlight. Lift your index finger partway through a hold, wait, then return. On desktop, release E and hold it again instead.
- Lobby (425): the fire doors shut. Pressing Reset first must not advance the meter. Hold Silence until its light goes green. Leave your finger there: the meter should stay halfway until you move to Reset. Finish Reset and check that the doors open.
- Loading dock (9): follow the two arrows to the lower hoist button. Let go with three seconds left. Finish the hold and check that the alarm stops.
- Security (132): select Camera 4. The outage should leave the route visible. Hold Restart for four seconds, lift, then finish the remaining four. Check the restored feed and switch to Camera 5.
- Run `node tools/button-repairs.mjs` for the controller checks. These exercise the game from the title without drawing it.

## Change grips during a repair
- Start: a fresh night with the flashlight in the right hand. Approach the Plant room breaker (32) or Staff phone (44). Follow the ring with the left grip. Release during the lift. The lever should stay put, the handset should spring back, and both meters should retain progress.
- For a two-part repair, close the case in Antiquities (1), shut the window in Paintings (38) or open the PA hatch in the Sculpture court (7). Wait for the second control to light up. Holding the first grip must not work the second control.
- Release and take the marked part. Turn the key or latch counterclockwise, or pull the plug straight out. Wait for green and check that the tablet removes just that job. With the flashlight on the left, use the right hand instead.

## Get caught and retry
- Start: let the Statue approach in the Sculpture court, the Lamplighter in the Loading dock or the Listener in Storage.
- Steps: face the creature as it closes in. Keep the tablet button down through the catch. On the report, expect an amber release instruction for retry and, with both triggers up, a separate green new-night prompt. Release the tablet button. Once retry turns green, press it again (X, or A with the flashlight on the left). On desktop choose Retry night or press R.
- Expect: a bronze face and reaching hands, a hanging bulb and open jaws, or broad ears and split jaws. Only the matching escape tip appears. Neither a win nor a fresh night keeps the previous tip.
- Holding a button or changing Settings must not start the shift. Retry returns to midnight in Security, same night number, same open hides and wake order. The tablet is down, flashlight on, hands empty and repairs back at zero. Discovered alarms recur at their original times even if you take a different path. The tablet must not reveal them early.
- On seed 19, stay at the recorder after three repairs. After the catch, retry and take cover in the office locker instead. At 6 AM read the report and pull a trigger for a new night. Expect Night 2, not Night 3, without leaving VR. On desktop choose New night or press Enter.
- On desktop after a loss, open Settings. R should leave it open. Close with Escape, then press R again without clicking the background. Expect midnight on the same night. Enter and Space should still activate a focused button.

## Retry after a missed repair
- Start: take cover in the office locker without doing any repairs. Wait until 6 AM.
- Expect: the doors remain chained. The report lists the unfinished repairs and offers the same two choices. Retry and move away from the office before the first alarm. Check the first room and time against the previous attempt. If caught earlier on a later attempt, retry must still remember the alarms reached on the longer run.

## Open the game from a Quest preview
- Run `node tools/lib/quest-launch-check.mjs` against the local private package to try the button with both the preview frame and the game response sandboxed.
- Start: open the private game in a Quest Browser preview that cannot use VR. Choose Open game in new tab, not Play on desktop. The button must not appear on an ordinary desktop or phone, or in a tab that can already enter VR.
- Expect: one new tab, same game and night settings, no connection back to the first tab and no referring address. Neither tab should start the clock. The menu must not print or copy the private address. If the browser blocks the tab, look for guidance on opening the preview separately.
- Open VR controls in Quest Browser. Check the two sticks, triggers, grip, settings, tablet and camera buttons. Switch to Desktop settings in the restricted frame or Sound & mouse in the game tab and back. Neither action should start a night. With the flashlight on the left the tablet and camera buttons should read A and B. On desktop, Controls should still explain the mouse and keyboard.
- At 1280×720 and 1600×800, open VR controls and then Desktop settings. Keep Museum Security, Midnight – 6 AM, both ways to play and the last line of the open panel in view together. Escape should close the panel and return focus to its button. In a shorter frame the whole menu can scroll.
- In a preview that offers Enter VR, cancel the request. Check that Enter VR still works and Open game in new tab is now an alternative. In a standalone tab, cancel and retry without opening another tab. Pressing Enter or Space on the background in Quest Browser must not start desktop play. Play on desktop is still an explicit choice.
- In the new tab, choose Enter VR, release both triggers, wait for the green start prompt and pull once. Expect midnight in Security. Press X to see Camera 1, switch to Camera 2 with Y and lower the tablet with X.

## Enter VR
- Start: title in a WebXR browser.
- Steps: choose Enter VR. With both triggers up, the title changes from “Getting ready for midnight…” to “Pull a trigger to start the night” after one second. Pull either one at the green prompt. Raise and lower the tablet with X (A with the flashlight on the left).
- Expect: two views, a fresh start in Security, the same room signs and directions as desktop, and the camera controls available above the feed.
- Hold a trigger on entry or pull it during the first second. The board should ask you to release it, not start the shift. Pulling the other trigger before letting go should ask you to release both. Release both, then pull either one at the green prompt.
- At the title open Settings with Y, swap the flashlight hand, and close with B. The board should now name the left flashlight, right grip, A for the tablet and B for Settings. A trigger held through closing Settings must be released before it can start a night.

## Pause during a warning
- Follow the Workshop alarm to the Great Hall arch. Pause while “The Listener heard you” and “Run left onto the red carpet” are on screen. In both eyes expect the same warning and escape direction, not “Hold Reset”. Turn your head or switch turning. The advice, room, time and repair count should stay put. Resume and try the left turn.
- Try again on desktop. Press P or switch tabs while the warning is up. Expect the same advice in Shift paused, even after opening Controls. Resume, then pause after the warning clears. The alarm and its remaining work should be back. A warning the live view left out must not appear just because you paused.
- Raise the tablet while the guard can hear a single hunter. Pause while the camera strip has a warning. Expect the same instruction, even from cover if the Lamplighter can see the light. Leave VR: when the buttons differ, check both VR and keyboard labels. If both use the same words, read them once. Cancel Resume VR, then Continue on desktop. Expect the same night, not a new alarm or a repeated warning on retry.

## Pause in VR
- Start a night with the flashlight in your right hand. The first office hint should say X for cameras, A to pause. Tap and release A by itself. The pause board should show the time, room, completed repairs and hand controls. Turn your head. The board should come back into view without the clock, sound or hunters running.
- From the default smooth setting, tap B while paused. The Right stick line should change to snap turn and the gold prompt should offer smooth turn. The board should not move. Holding B should not cycle the setting. Tap A to resume, centre the right stick, then push it sideways. One push turns you by one step. Hold it there and the view should stay put. Centre it and push again for a second step. Walking still uses the left stick.
- Try those two turns at clock-in, while the camera and pause hint is still up. Both eyes should see both button names after each turn. The hint stays still on a small glance and clears the clock when you face the desk.
- Tap A again with the sticks tilted. Centre them before moving or turning. In the Workshop, pause halfway through Reset. Both eyes should see the clock, the gold action and the last control. Expect 3.5 s in total and “Left index finger: Hold Reset (1.5 s)”. Switch turn modes. Neither timer should change. After Reset, pause again: expect 2.0 s total and “Left grip: Turn the dial counterclockwise”, not the Reset instruction or an E key.
- Finish the job and raise Camera 2. Pause again. The room should still be Workshop, not Great Hall. The alarm and action should be gone. The tablet should still show Camera 2 after you return.
- Pause midway through 5, 9 and Enter in the Armour hall. The board should name the current key without sending you back to 1. At the Restrooms tap, compare the standing and crouched instructions. Only the standing one should start with “Crouch first.” Run `node tools/repair-guide.mjs` for all twelve jobs, both hands and the choice between the panel you're using and an older alarm.
- Pause inside the spray booth and later in the middle stall. Switch turning while hidden. Check the hiding place and the change to the survival goal after all three repairs. Tap to resume, stay crouched and watch for dawn. Leaving VR with the board up should put the same shift on hold in the browser instead.
- Switch the flashlight to your left hand in Settings before a new night. Tap X to pause, Y for the other turn mode, then X to resume. A opens the tablet, B advances the camera, and the right grip works the handles. The two sticks never swap. Changing modes keeps the speed and step size you set at the title. In the private preview your choice lasts until you reload or close the tab.

## Pause on desktop
- Clock in with Play on desktop. Look for the Tab and P hints. Press 2, crouch with C and switch off the flashlight with F. Press P while walking. Check that the pause shows Security office, not the Great Hall on Camera 2. Open Controls and close the list with Escape. The clock and hunters should still be stopped, even if you press R.
- Choose Resume shift or press P. The guard should be stationary, still crouched in the dark with Camera 2 up. Press the movement key again to move. On a browser that captures the mouse, releasing capture should pause. In the private preview, drag to look instead. Run `node tools/desktop-pause.mjs` for the browser check, or pass `--preview` and supply the preview address on standard input.
- On the default night switch away during the Listener encounter. Returning to the same tab should not resume the chase until you choose to. If caught, retry with R. Pause while holding E at the climate panel. Expect the total time and a reminder to hold E again, not a glove instruction. Keep E down through resume: the repair should not advance. Let go and hold E again to finish.
- Try Escape while entering the spray booth, then pause again from inside with the tablet up. The view should finish turning into cover, and the guard should stay inside until you press E. Complete the keypad and tap, pause inside the middle stall, and resume through dawn. Reloading the tab is not a resume.

## Resume an interrupted shift
- End VR after pressing Reset in the Workshop but before turning the dial. The browser should offer the next VR grip and the desktop E instruction together, with 2.0 s left. Choose Resume VR and cancel. Check that both instructions and the time remain. Choose Continue on desktop. Stand still at the panel and hold E. The job should turn green without repeating Reset.
- After the Workshop climate repair, end the immersive session without closing the tab. Expect Shift paused, Night 1, Workshop, the current time, one repair done and no mouse capture. Wait and press Escape. The clock, guard, creatures and audio must stay stopped.
- Choose Resume VR, cancel the permission prompt and check that the same choices remain. Try again. Expect the same position and direction, not a title, a fresh start or a black view. Raise the tablet on Camera 2 and repeat. The camera should still be up and the next press should lower it.
- Repeat inside the Workshop spray booth. Resume, slide back out and finish the keypad and tap. Repeat while crouching inside the middle stall. The room and cover on the pause screen should match the guard, not the selected camera. Check the tablet for 3/3 and stay hidden to 6 AM.
- Start Night 2, leave VR and choose Continue on desktop. The clock should advance with the same night and keyboard controls. Leaving the title before clock-in should never open a shift pause.

## Shut off the burst pipe
- Start: the Storage alarm on seed 666, approaching from the Service corridor.
- Steps: enter Storage, follow the amber valve signs around the shelving and look down at the wheel. On desktop stand still and hold E. In VR squeeze the side grip on the rim with the hand opposite the flashlight, move that hand clockwise, then hold until green. Try releasing halfway and gripping again.
- Expect: the tablet names the aisle, then the valve. The broken pipe sprays water. The prompt names the correct grip, changes on contact and asks for a fresh grip after a release. The valve moves with the repair and the remaining time is preserved. The spray stops and the sign goes dark on repair, not on release. The Listener can still interrupt.
- In VR with the flashlight off, check that the glove is lit at the wheel and the time and confirmation sit clear of both arrows. Raising the tablet still gives its camera buttons priority.

## Take cover with the flashlight off
- Start: the default shift in VR. Approach the Armour hall sentry box after the keypad and the middle stall after the tap. Look down before you reach the door.
- Expect: HIDE is fixed above the entrance and PULL turns with the moving plate in either eye. The bright, ribbed part on the indicated side is the grip, not the middle of the plate. Close the grip on it and pull toward you until the door gives. Release inside, then grip and push to leave. The exit bar must leave the view through the opening clear.
- Try the scaffold on seed 19. Slide the edge in the direction of the arrow instead of pulling. When a spot is boarded up the handle should stay red, including before you can reach it. Do not show a handle where the entire curtain or row of coats is missing.

## Finish a shift
- Start: an active night.
- Steps: hide or try a repair, reach dawn or get caught, then start again at the report.
- Expect: the report describes the outcome. The next shift begins with no old repair, route or tablet left up.
- Compare two dawns: after three repairs, both pins retract, the chain lands on the Lobby floor and daylight comes through the open doors. After a missed repair, the doors stay shut with the chain hanging between them. In VR the message is above the doors. On desktop it is below them. Returning for another shift should restore the dark park and the chain.

## Hear the Listener
- Start: a Storage repair on seed 666.
- Steps: look back after running, hide, then release the valve halfway and take it again. Turn to the sound on the way out.
- Expect: a pale, eyeless four-legged creature turns its ears, searches and lunges. The jaws open and the claws reach towards the guard, without moving the headset camera. Both eyes stay clear. Start a new night with a fresh trigger.

## Survive a full night in VR
- Start: the title on seed 19. Use the right flashlight, left grip and continuous sticks.
- Steps: take cover in the scaffold. Reset the Workshop climate control and turn the dial. Leave the trolley hiding spot for the Armour hall keypad (1, 5, 9, Enter). Hide in the sentry box. Restart the recorder in Security, check the cameras and pull open the office locker.
- Expect: three repairs, the cameras working again, the front doors unchained at 6 AM and a successful night report. A fresh trigger starts Night 2 in Security at midnight.
