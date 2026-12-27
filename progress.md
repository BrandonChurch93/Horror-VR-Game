Original prompt: You may start build everything start to finish.

The live project record is in [kit/PROGRESS.md](kit/PROGRESS.md). Read its current status, instructions and session log before working. See [FLOWS.md](FLOWS.md) for player actions and checks.

R599, Dec 22. MEASURED on an emulated Quest 3: on the old build the office mugs crossed the right glove on the first three saved steps of one throw. The same swing and its opposite turn both cleared the glove on trial C. In ten matched visits, all 304 sampled holds met the surface test and none of the 96 sampled released poses intersected the hand. The controller, object trajectory, light, crash and hunt outcomes matched the originals. Other angles and physical headset comfort are UNKNOWN.

Ten previous-game control visits were checked, including close and reverse views. At 270° the cup and then its handle crossed the glove on steps 555–557. The opposite pivot at 90° released one step sooner and had no such cuts. Trial A passed contact in the saved poses but moved the wrist 108 mm and 60° per step in the wind-up. Rejected without installing.

Trial B passed the two saved swings but a sprint with a fixed wrist displaced the glove by 121.63548 mm relative to the controller. Rejected in isolation. Trial C subtracts player translation before measuring the swing. Check with `node tools/lib/swing-carry.mjs` from the project root. It needs no saved inputs or browser. It compares both hands, both turns, three movement speeds and four travel directions with and without a swing. It caught B. All 48 fixed-grip and 48 moving-grip comparisons passed on C. This checks movement, not collision or comfort.

When replaying a locker carry, still call the hand update on frames with no controller or ray. Skipping them omits the reset. Including them reproduced the saved glove geometry for both hands on every visible hold.

R600: see [the throw and the hunt](kit/mail/lead-1075-follow-throw.md#the-throw-and-the-hunt) and [the next playable step](kit/mail/lead-1075-follow-throw.md#next-playable-step). Record the existing Sculpture court crate route in the compiled game with both eyes. Do not infer visibility from a pathfinding line or brighten the game for the check.

R600, Dec 22. MEASURED in the compiled game from the title, in both eyes of an emulated Quest 3. The left glove took the crate edge and the scaffold sheet on separate walks. On both, the 199 mm pull fell short and the 201 mm command registered once. The flashlight was off from step 2, the tablet stayed down and the player remained in cover. See [the four visits](kit/mail/lead-1076-sightlines.md) and [replay commands](FLOWS.md#replay-the-court-patrols).

The Statue stand-in came closest to the crate at the 180 s sample, 2.669 m from the hiding spot. At 179.75 and 180 s neither standing nor leaning produced a qualifying contrast block or a strong head-region change in either eye. The rest of the picture was not identical when the Statue was omitted. At 182 s, leaning revealed more of the projected head. In the first scaffold patrol the sheet blocked most of the early head projection, then the head went out of the forward view. Keep these distinct from a lighting failure.

R601: compare the raised thin slat in a separate drawing at the same instants and poses. The one-board change misses the lower obstruction. The slat clears the measured local lines, but texture, shadow, other occlusion and actual visibility still need checking. No room, lighting or game files changed in R600. Keep level 3. See [the next playable step](kit/mail/lead-1076-sightlines.md#next-playable-step).

R601, Dec 22. MEASURED on the same walk and patrol in the compiled game. A thin slat substituted in memory helped only the lowered pose at the closest pass. At 179.75 and 180 s the two emulated eyes gained 44 / 44 and 40 / 40 contrast blocks with the head 190 mm down and 185 mm forward. Standing, the best 4 × 4 patch anywhere in either eye still fell short of 12 at both times. The left grip worked as before. Do not install this room or require the lean.

The scaffold has a different problem. Turning 61 degrees left put the head projection in both eyes, but cloth intercepted the rays at 57–59 s. At 63.5 s the projection was behind the opaque part of the fixed VR opening. Neither the cover nor the enemy moved to follow the gaze. See [R601](kit/mail/lead-1077-thin-slat.md) and [how to replay the visits](FLOWS.md#replay-the-crate-slat-and-the-scaffold-turn).

R602: try one fixed opening derived from the physical gap above the thin slat, in a separate copy. Test standing first. Keep the dimming, level 3, prompt, patrol and controls. No automatic reveal, camera motion or adjustment based on the Statue. If it fails, carry the failure forward and move to a different unfinished gameplay item. See [the next playable step](kit/mail/lead-1077-thin-slat.md#next-playable-step).

R602, Dec 22. MEASURED: at the nearest sample the standing guard gained 36 qualifying blocks in each emulated eye with the opening raised to the underside of the upper board. The left eye still had none at 184 s. Both comparison rooms used the thin slat in memory. Neither the wood nor the VR opening is installed. Keep the original room, level 3 and the separate scaffold finding. See [the view and the exit](kit/mail/lead-1078-crate-exit.md) and [replay steps](FLOWS.md#replay-the-crate-opening-and-the-exit).

The same left-hand push after waits of zero, one and two seconds led to three catches in the night code. After a four-second wait, the guard left the crate and took thirty steps of stick movement over one metre. The Statue began hunting on the way out. The recording ends at 186.5 s. It does not prove escape.

R603, Dec 22. MEASURED offline: the same walk, kneel and left grip after a 55-second office wait put the guard under the trolley at 81.25 s. The Lamplighter passed 0.913 m from the hiding spot without detecting the guard. After a 57-second wait it saw the guard get in at 83.25 s and caught them inside at 83.75 s. Next: [replay both routes](FLOWS.md#replay-the-close-pass-under-the-trolley) in the compiled game and check both eyes. Keep the entry fade, even if it hides the catch. No room or game change.

R603, Dec 22. MEASURED in the compiled game, emulated Quest 3: the 55-second walk and the 57-second start with two four-metre stick sprints both got the guard under the trolley at 81.25 s. Neither led to detection through 100 s. Walking the late start instead triggered a hunt at 82.75 s during the black entry cut. The guard was caught inside at 83.75 s. The first sampled two-eye figure signal in the lunge came 0.20 s after contact. These are game times, not a frame rate or a test of a physical headset.

The closest pass was out to the left at 85.5 s. No figure signal looking straight out. The first later sample with head signal in both eyes was at 86.25 s. The grip and exit words did not cover it. The fixed VR opening reduced the signal. [Reproduce the visits](FLOWS.md#replay-the-trolley-entry-and-catch) before judging a change. R604: render a tracked left turn from the same approach. Do not steer the head with the creature, turn up the light or replace an actual display with a diagnostic redraw.

R604, Dec 22. MEASURED in the compiled game with an emulated Quest 3: the Lamplighter stand-in at 85.5 s changed no pixels in either eye, even after the guard looked 90° left. Removing just the hiding shell in a stopped comparison revealed the figure. The low side opening exposed the legs but not the head at any of three close samples. It was inferred from the grip, not a cloth edge. Leave it out. The original level 3 and game rules stand. [Pictures, checks and limitations](kit/mail/lead-1080-trolley-turn.md).

R605, Dec 22. MEASURED offline with the installed breaker: a fresh grip exits the trolley. Both forward sprint timings reach the repair. On the earlier timing, one rightward step at the panel leads to a repair at 116.5 s. A second step adds 6.67 cm, triggers a hunt at 112.25 s and ends in a catch at 113.25 s. Next: [replay both inputs](FLOWS.md#replay-the-turn-under-the-trolley) from the title in the compiled game. Check what each eye sees before the chase and through the repair or lunge. No forced facing, creature movement, light or rules changes.

R605, Dec 22. MEASURED in the compiled game from the title on seed 20: the open hand stays under the trolley, the left grip gets out. On the sprint toward the breaker the Staff wall covers the Lamplighter stand-in at 107.75 s. It is back in both eyes at 109.25 s. Facing the lever puts the patrol outside the view. A single extra stick step to the right (6.67 cm) changes the first repair at 116.5 s into a catch at 113.25 s. Both runs take the actual lever. [The two sprints and the wall](kit/mail/lead-1081-trolley-stride.md).

R606, Dec 22. Continue from the same 450 inputs after restoring power. Sneak to the boilers and slide the left grip to get in. Look at the tablet from hiding. [Reproduce the two visits](FLOWS.md#replay-the-breaker-sprint-and-second-hiding-place) before changing the approach. The next step is the next fault, not a new spawn. Leave the turn, the grip, level 3 and the rules alone.

R607, Dec 22. MEASURED on seed 20 in the compiled game with an emulated Quest 3. After the breaker repair, raising the tablet between the boilers at 266 s exposed the guard. The Lamplighter caught the guard at 266.25 s. Removing the X press prevented the catch. Waiting let the guard read the camera failure in both eyes and leave on a fresh left grip. The boiler hid the head on the right at the early press. Do not claim there was a readable warning. [Both outcomes](kit/mail/lead-1082-trolley-outage.md).

R608 and R609, Dec 22. MEASURED in game logic only. The same escape leads to the recorder by sneaking. Pressing 8 mm instead of 5 mm earns the full repair. From there a walk reaches the Armour hall keypad. A sprint draws the Listener and a sneak gives the Statue time to catch up. [Replay the inputs](FLOWS.md#continue-to-the-recorder-and-the-armour-hall) from the title for the next compiled checks. Do not correct the walking offset, move a patrol, reset the night or force a look.

R610 and R611, Dec 22. MEASURED in game logic only. At the actual stopping point, four 10 mm presses of 1, 5, 9 and Enter clear the strobe at 540 s. The left grip opens the sentry box on the detour. All three repaired routes with the last hide win, as do the three without it. Staying at the keypad with a shallow or wrong reset instead brings the Lamplighter at 635.5 s. [Keep all eight endings](FLOWS.md#replay-the-keypad-and-the-sentry-box). The last hide is not proof of an escape. No rendered keypad or dawn on this route yet.

R608, Dec 22. MEASURED in four compiled runs with emulated Quest 3 controls from the title. Sneaking from the boilers reached Security. Pressing Restart 5 mm with the left index finger did not start the timer. Holding an 8 mm press for eight seconds restored the Lobby feed. The Listener caught the sprint in Antiquities and the walk in the Great Hall. Its first strong sampled sprint view was low on the left, eight body steps before contact. Do not count the lunge as warning. The shallow press still leaves the Restart prompt over the amber camera warning. [Pictures and checks](kit/mail/lead-1083-trolley-return.md).

R609 next. Keep all 916 inputs through step 24,921, not the five extra X inputs used to check Camera 1. All three planned continuations matched that prefix and the actual position and heading. [Continue on foot to Armour hall](FLOWS.md#return-to-the-office-after-the-boiler-escape) in the compiled game, then the keypad and sentry box. Leave the patrols, flashlight, level 3 and rules alone.

R609–611, Dec 22. MEASURED in three compiled visits from the title with emulated Quest 3 controls on seed 20. After the breaker and recorder repairs, walking from Security reached the Armour hall. The guard held 1, 5, 9 and Enter with the left index finger, pulled the sentry box open and reached dawn with all three repairs. The Listener caught the sprint and the Statue caught the sneak. Both approached from behind. The Statue was visible earlier, before waking. At 0.80 s into the lunge its stand-in fills both eyes but reads as a nearly featureless dark shape. Keep advance warning and recognition open. [Pictures and checks](kit/mail/lead-1084-trolley-armour.md).

R612 next. MEASURED offline only: the proposed instruction followed the next ring, not the key still under the finger. Only the 49 keypad instructions changed in the replay. All 339 hand checks passed. [Compare a compiled walk](FLOWS.md#from-security-to-the-armour-hall-and-dawn) before taking the change. Preserve the original recordings. Keep the hands, lights, patrols, keyboard and trigger prompts, and outcome unchanged.

R612, Dec 22. MEASURED in the compiled game at 0329b06f with emulated Quest 3 controls. The instruction counts the holds on 1, 5, 9 and Enter. It advances with the ring, even with the previous key still down. All three repairs and the sentry box route led to dawn on the same inputs. In 50 stereo samples, 37 matched exactly and 13 changed only inside the instruction. The wall flash makes the words hard to read and the glove nearly disappears in the dark. [Comparison and tests](kit/mail/lead-1085-ringed-key.md).

R613 next. MEASURED in six logic replays only: preset head turns with left-stick compensation kept the Listener catch at 518.5 s and the Statue catch at 536.5 s. Neither a bearing nor the lunge proves the guard saw the attacker beforehand. Use [the four matched controller sequences](FLOWS.md#looking-back-on-the-two-losing-routes) in the compiled game and check both eyes before contact. Preserve the earlier captures and out/work/glance467.mjs. No forced camera or brighter scene.

R613, Dec 23. MEASURED in [four compiled approaches](kit/mail/lead-1086-two-pursuits.md). At one second before contact, looking back showed the Listener on the sprint and the Statue on the sneak in both emulated eyes. Neither appeared looking ahead. All ten selected closing views on each turn passed contrast, but the head projection stayed off the edges in only nine for the Listener and six for the Statue. Neither was framed on the final step. The turn did not change detection, sound requests or either loss. No change to the game or its lighting.

R614 next. MEASURED: the Service corridor switch lost lettering twice on the turn. The trolley lost only empty space around the words. [Check the switch alone](FLOWS.md#check-clipped-instructions-on-the-approach-to-the-trolley) against the saved baseline, then verify both hands and the return turn. Keep level 3, the trolley grip and the view from hiding unchanged.

R614, Dec 23. MEASURED in [matched emulated VR turns](kit/mail/lead-1087-service-turn.md): the switch warning lost letters on 17 of 78 steps with the flashlight in the right hand and 20 of 78 with it in the left. Both counts fell to zero. Only the empty-handed prompt for Service corridor switch 6 returns sooner. The player, torch, camera, rules, sounds requested and reach are unchanged. No creature was in those close photographs.

R615 next. MEASURED in [six right-glove logic replays](FLOWS.md#check-a-right-hand-trolley-reach-before-recording-the-chase): closing out of range and staying closed gave no hide request. Opening and squeezing again at the grip matched the clean take. Leaving two seconds later led to the Lamplighter catching the guard under the trolley at 83.75 s instead of no catch through 100 s. Record the same inputs from the title in both eyes, including the miss and the first view out. Do not change the first displayed hidden frame, motion, reach or level 3.

Dec 23, job 470. MEASURED in [six emulated visits from the title](kit/mail/lead-1088-right-trolley.md): the missed right grip gave no request even after reaching the trolley. Opening and squeezing again worked at both departure times. All 18 shared stereo views matched the clean take. Leaving the office at 55 seconds kept the guard unseen through 100 seconds. Waiting two seconds longer led to detection during the entry blackout and a catch at 83.75 seconds. The Lamplighter stand-in registered in neither eye at contact. The first sample showing its head was 0.20 seconds into the catch. Keep the unsampled interval open. No runtime change.

R616 next. MEASURED on the separate room proposal, not in play: both gloves cut through the trial cloth at the squeeze, and the wheels sit 3.806 mm off the floor. Keep this version out. Give both hands finger room at the hem, ground the wheels and repeat the [same two walks](FLOWS.md#check-the-right-glove-at-the-trolley-in-both-eyes) before accepting a room change. Do not move the player, the target, the view or the creature to make the model fit.

Dec 23, job 471. MEASURED in [the revised trolley trial](kit/mail/lead-1089-trolley-sheet.md): all four wheels reached the floor. Contact or crossings dropped from 24 of 44 glove observations to zero. Leaving after 55 seconds kept the guard unseen through 100 seconds. Leaving after 57 seconds produced the same catch at 83.75 seconds. The early patrol failed the strict left-eye comparison at 87.25 seconds: two pixels fell below the cutoff. Both eyes kept their head signal. Kept the original game, the failed test and the [separate late check](FLOWS.md#verify-the-wheeled-trolley-against-the-two-walks).

R617 next: use the installed game and the archived right-hand control. Add the eight missing samples between contact and 0.20 seconds. Distinguish an off-screen head from a blocked view. Do not steer the player. Then test the two Staff room mug proposals together, including the throw and break, before any merge.

Dec 23, job 472. MEASURED in [the catch and Staff room tests](kit/mail/lead-1090-staff-throw.md): on the late trolley route the Lamplighter stand-in entered both emulated eyes eight steps after contact, not at contact. Its head was outside the view for the first eight samples. Exact cross-run equality failed, despite identical in-play live views at the shared catch samples. Neither the Staff jar nor the trial mugs cleared the vending machine. Both gloves could take and throw the trial mugs, but the airborne objects and broken pieces crossed the metal. The conservative collision trial moved 53 of 60 office timing-test landings. All five Listener pursuit outcomes and all four Loading dock replays stayed the same. [Reproduction and strict checks](FLOWS.md#replay-the-trolley-catch-and-staff-room-throw). No change to the installed game.

The final rebound trial cleared this Staff room throw in both hands, but still moved 50 of 60 office timing-test landings. Its five chase outcomes and four dock replays also matched the control. Leave all three collision proposals aside. R620 next. Use the installed game and start at the title. Follow the recorded Staff room route on seed 425 to the table. Take the real N10 and clear the east end of the table on foot to reach the noisy Staff locker H6. Compare a sprint and a sneak to the grip, with the same starting position and the flashlight in the opposite hand. Include the first clean view through the slats, what a nearby creature sees or hears on entry and a fresh grip out. If the patrol is not near, vary the wait before the approach and keep a no-throw control. Test the team's planned “Head first” moment T4 against actual play, not a placed enemy. No teleport, forced gaze, synthetic catch, early reveal or change to the rules. Do not repeat the vending-machine revisions.

Dec 23, job 473. MEASURED in [the Staff locker](kit/mail/lead-1091-staff-locker.md): the left glove kept the jar through a hide, the Listener's search and a fresh exit. Throwing it instead led to a catch inside. A later sprint with the light off let the guard watch the Lamplighter enter head first. This is a natural patrol in emulated VR, not a staged shot. [Rebuild the recordings and compare the results](FLOWS.md#replay-the-staff-locker).

The installed instruction crossed the exit grip. The local shift cleared it straight ahead but a turn puts letters across the handle in a texture check. The glove added no pixels on the first trigger press in either version. Do not install that proposal yet. Use the installed game for R622. Replay the successful H6 sneak from the title, then change only head yaw toward the handle. Check 0°, 22°, 23°, 32°, 33° and 35° around the final push. Read both original eye buffers, not a texture intersection, with the existing and proposed instruction. Mirror the hand and compare carrying the jar with an empty hand on a surviving path. At the first squeeze, separate the glove from the handle, object, words, locker geometry and dark shell in zero-step redraws and require the original pixels back. Keep the Listener visible, the fresh press and hand travel, stick control and darkness 3. No forced gaze in game, moved enemy, synthetic catch or broad lighting change.

Dec 23, job 474. MEASURED in [Between two](kit/mail/lead-1092-between-two.md): On sticks, waiting two seconds switched the catch from the Lamplighter ahead to the Listener behind. At the trolley, one movement step separated a survivor from a catch. The same split held without a grip. These are controller and rules tests, not a claim that the player can see both creatures. [Rebuild the comparison](FLOWS.md#replay-the-staff-locker-turn-and-between-two).

At the Staff locker, a 23° turn puts the shifted words back over the exit handle. A tighter second proposal loses the centre of the line from one eye on a wider turn. The dark locker shell, not the lettering, hides the glove on the first press. No runtime or deployment change. R624: record T9 from the title in both emulated eyes on the installed game, seed 425. Start with the lit west sprint at 279 s and 281 s, then the dark run and voluntary shoulder check. Omit each actor separately at zero elapsed time and require both original eyes back. Distinguish the last step before contact, contact and first clear view. Compare the early H9 walk, the catch on entry and the unfinished entry. Use the actual left grip, the nearest search and the open-hand control. Preserve the first hidden display at 16926 on early. Check the neighbouring departures 16579 and 16580 separately. Darkness 3, no teleport, staged actor, forced gaze, boosted light, shortcut or deployment.

Dec 23, job 475. MEASURED in [The last stride](kit/mail/lead-1093-last-stride.md): Leaving two seconds later changed which stand-in caught the guard. The Lamplighter’s face dropped below view on the last stride. On the later run the Listener first appeared in both eyes 0.15 s after catching the guard from behind. The later catch shows both figures at +0.20 s, not before the catch. These are two uninterrupted controller runs from the title, not a trailer edit. No runtime or deployment change.

[Repeat the stereo comparison](FLOWS.md#replay-the-last-stride). R624 continues from the two saved lit runs. Record dark and shoulder from the title on seed 425 in the installed game. Keep the same west departure at 279 s. Compare the flashlight off and the voluntary look back, with both normal eyes restored after each actor omission. Measure whether and when the Listener becomes visible before contact and whether the Lamplighter stays in frame on return. Then test the H9 trolley: early, edge, shelter and open, including the left grip, nearest search and first actual hidden display at step 16926 on early. Compare departures 16579 and 16580 with and without the grip. Keep stick movement, darkness 3 and real outcomes. No forced gaze, placed enemy, boosted light or checkpoint jump.

## Job 476: look back without stopping

MEASURED: [R624 and R625B](kit/mail/lead-1094-look-back.md), [how to replay the tests](FLOWS.md#replay-the-look-back-and-the-trolley). Standing guard, level camera: the Lamplighter stand-in lifts its neck on approach and releases the lift in the lunge. The shoulder sample has head pixels in both eyes on the last stride, with the right edge still touching the frame. The unlit flank and late rear catch remain open. At the trolley, a last footfall can change the outcome even without using the grip. Next is the escape toward the tripped breaker, not another framing variant. No real Quest, perception or public access claim.

## Job 477: five seconds under the sheet

MEASURED: [R626](kit/mail/lead-1095-five-seconds.md), [replay instructions](FLOWS.md#replay-the-escape-from-the-trolley). In the same seed 425 night, using the tablet too early drew the Lamplighter. The Listener caught the immediate sprint after a later check. Sneaking worked, and waiting five more seconds before sprinting led to a complete win with the breaker, motion sensor and recorder fixed. The full run started at the title, hid once and returned to the title after dawn. Emulation only. No production change. Next: the upper edge of the left-grip panel on the trolley approach, not another timing sweep.

## Job 478: keeping the trolley instructions in view

MEASURED: [R627](kit/mail/lead-1096-trolley-grip.md), [replay instructions](FLOWS.md#replay-the-trolley-grip). On game 82062729abb76b7ba434927c8c964806331dce8a, the entry instruction stays visible in both emulated eyes at 38° down. A fresh squeeze still works with either hand, while an early squeeze held through the approach still misses. Both catches and the timed escape to dawn match the earlier game. The Listener is hard to identify, even though the words do not cover it when the guard stands up. Next: check the breaker timer across the left glove in 1222, not a broader change to grip timing. No physical Quest or public build claim.

## Job 479: keep the breaker lever in view

MEASURED: [R628](kit/mail/lead-1097-breaker-lift.md), [replay instructions](FLOWS.md#replay-the-breaker-lift). Game 3918aee7dc9cb39328d5489d968b36ca372fb53b. The countdown no longer covers the glove or lever in the tested stereo views. Releasing early keeps the fault on the tablet, while completing the lift restores power. R506 is still open: after an early release the words cross the number row rather than the camera picture. The tablet catch, sprint catch and three-repair dawn still match the previous game. No physical Quest or live-site claim. Next: on the seed 32 trip from the Armour hall keypad to the campaign tent, actually take and throw the gauntlet instead of walking past its prompt. With no pickup the immediate exit still lost to the Statue at 626 s and the 30 s wait still reached the tent and dawn.

MEASURED: [gauntlet input pilot](FLOWS.md#gauntlet-controls-for-the-next-recording) produced one N16 landing after a drop and a different one after a swing, both with the 30 s wait. Neither altered the recorded creature paths or the win. Next test the same motions with the object visible in both eyes. No proven distraction or physical-hand claim.

## Job 480: the gauntlet at the campaign tent

MEASURED: [R629–632](kit/mail/lead-1098-gauntlet.md), [replay](FLOWS.md#replay-the-gauntlet-and-the-tent). Game 0fe7027ddb402b59319026cbae620dfb37071670. The left glove now picks up a steel gauntlet instead of a pail in the Armour hall. Two throws landed 47 cm apart in emulated VR. The shorter one left the Listener on patrol. The other drew it within 2.20 m of the hidden guard. Both runs reached dawn, as did the run without a throw. The Statue caught the immediate departure before the landing. A delay of 30 s was enough to get in with no throw. The two new turned views show why identifying the low Listener is still difficult. Keep the physical headset, R506 and the remaining visual work open.

One T4 was assigned, but Chromium failed to create WebGL. The [cloud receipt](kit/mail/lead-1098-gauntlet.md#cloud-frame) is not a rendered frame. Keep like-for-like software tests, use managed GPUs for work that benefits and never hand rendering to a personal computer. R633: follow the searching Listener past the campaign tent from inside H12. Compare the short and reach runs at the same head poses, then look down and lean naturally before the closest pass. Check both eyes, the tent edge, exit instruction and grip. Test a fresh pull to leave before and after the search, including what the creature really does. If the opening or words hide the threat in view, ask the owner for the smallest local correction, check outside and inside, and replay the same runs. No scripted enemy placement, forced look, teleport, added glow or change to hearing or pursuit.

## Job 481: the view out of the campaign tent

MEASURED: [R633–634](kit/mail/lead-1099-tent-view.md), [replay](FLOWS.md#replay-the-view-out-of-the-campaign-tent). The tent edge hid most of the Listener when the guard leaned down. Lowering it exposed more of the stand-in but cut off the exit instruction in both eyes when looking up 3°. Trial A stays out of the game. The installed game remains 0fe7027ddb402b59319026cbae620dfb37071670. Both early and late pulls worked. The longer throw ended in a Statue catch after leaving cover, the shorter throw in dawn. The [cloud test](kit/mail/lead-1099-tent-view.md#cloud-frame) returned a verified T4 game frame, not a headset test or film render.

Keep R506 and signed-out Quest access open. R635: test the VR owner’s second and last local H12 proposal in isolation. Start from the installed game, not A. Try the clear edge 0.30 m below the entry eye and a 0.025 m lower soft edge, same gap to the instruction, in hide.js and numbers.js only. These are proposed values, not a result. Check the actual outline and letters in each eye at level, looking 3° up, turned and leaning, with a fresh left pull before and after search on both throws. Keep the other 22 spots and exterior views fixed. No forced look, text rewrite, teleport, glow, hearing or pursuit change. If B fails, leave H12 open, keep the existing tent and move on to the next playable task.

## Job 482: the revised campaign tent

MEASURED: [R635](kit/mail/lead-1100-tent-opening.md) on 46d67550277a7f33e9eecbebb8d0db305c8731e0. The lower edge of the campaign tent now reveals more of the Listener when the guard leans down. Both lines of the exit instruction stayed inside each eye when the guard looked up 3°. Both early and late left pulls worked. The two longer-throw exits ended in a Statue catch. The shorter-throw exits reached dawn. [Replay the checks](FLOWS.md#replay-the-revised-campaign-tent) with the original controls. The T4 readback verified one lean in emulation, not recognition on a real Quest.

Keep R506 and the signed-out Quest address open. R636: build the shield that can give away the guard in the Armour hall. The map calls N17 a shield leaning on the wall, but the shared clang model is a pail. Have the Play owner give just N17 a rough shield, with a supported resting pose and a distinct fallen pose. Match a run close past it to one that knocks it down. Check floor and wall contact, the sound request, the real creature response and whether the player can keep running to cover, on desktop and in both emulated eyes. Keep N16, the remaining pails, body collision, sound reach, patrols, lighting and controls unchanged. No staged enemy or new pickup.

## Job 483: the shield and the sentry box

MEASURED: [R636](kit/mail/lead-1101-shield.md) on 6a0ad0c927c1725b3c53740dfbc6bdd35db3e224. At 40 cm the shield fell with one clang and drew the Listener. At 53.3 cm it stayed upright and the Listener kept patrolling. Both routes reached the sentry box. The clang started the hunt, then running footsteps drew the Listener to the guard. The closest sampled pass was 1.05 m from cover. The view from inside is still poor. [Replay the same approaches](FLOWS.md#replay-the-armour-hall-shield) without changing the actors, hearing or lighting. A single cloud T4 stereo readback confirmed the upright shield, not physical headset performance.

Keep R506 and the signed-out Quest address open. R637: check what the guard can see through the H11 sentry box as the Listener follows the clang. Replay the same sprint from the office, left pull and search with natural head turns and a modest lean. Check the closest pass at 47 s and samples on either side. Compare both unaltered eyes against diagnostic draws without the creature, the opening mask, the grip or the lettering, one change at a time. Use the desktop frame at step 2805 as a separate view without a VR grip. Separate obstruction from lighting. Test a fresh exit during the search and another after patrol resumes. Keep the player in control and record any catch. Do not move or light the enemy for the picture, adjust hearing or reopen the H12 tent work.

## Job 484: what the guard can see from the sentry box

MEASURED: [R637](kit/mail/lead-1102-sentry.md) on 6a0ad0c927c1725b3c53740dfbc6bdd35db3e224. Leaving during the search led to a catch after half a metre. Waiting ten seconds longer let the guard sneak five metres without being caught. At the nearest drawn pose neither eye saw the Listener stand-in, upright or leaning. Removing the shell revealed it; removing only the grip or words made no difference to its contribution. All 4,322 measured head-area rays in the upright right eye met the right wall. The [replay](FLOWS.md#replay-the-sentry-box-search) now checks both exits, both eyes and the fixed corner. No game change or deployment.

Keep R506 and the signed-out Quest address open. R638: test one fixed opening at the right front corner of the H11 sentry box with the VR owner. Keep the normal view and start with a reversible trial outside the game branch. Check the real side wall AND the lower front, not the sill alone. Replay both R637 exits from the title, upright and leaning, and compare unmodified eyes and lossless layer tests before and after. Preserve the exit grip, whole prompt, black rear wall, exterior and other 22 spots, including H12. Recheck the Statue route from H11, both hands and the separate desktop view. Keep the darkness setting, hearing, pursuit, catch, player movement and timing fixed. No actor-following window, forced look, extra light or teleport. If there is no clear gain or the opening shows the box from inside, reject it and keep the baseline.

## Job 485: a low view out of the sentry box

MEASURED: [R638](kit/mail/lead-1103-corner.md) at aaa0d36ef818790cbf2021077a472ed272863aca opens the right front corner only in H11. The guard can now see the Listener stand-in at the closest drawn pose from the sentry box, standing or leaning. It is still hidden at 47.5 s. Part of the head is behind the glove. Exiting during the search still led to a catch. After a longer wait the guard still made it five metres back into the Armour hall. See the [replay and negative controls](FLOWS.md#replay-the-sentry-box-corner). All four paired visits start at the title. The separate desktop visit, the rear view and the nine Statue frames were unchanged. Real Quest play is UNKNOWN. No deployment.

Keep R506 open. R639: give the active repair its own line on the tablet instead of placing the floating words across the camera. Work with the VR and tablet owners on a reversible test. Start from the real seed 425 stick approach, release the Plant room breaker halfway, lift the tablet, switch cameras and lower it again. Compare against the full repair. Trace the actual screen through the entire lift and return, not just the input flag. At step 22567 check the 1.5 s retained after release. Keep the action, target and countdown visible exactly once without covering any camera number, feed, job, glove, grip or threat. Test the Antiquities key and Storage wheel as controls. No third local J1 height trial, loss of words or smaller type to make the test pass.

## Job 486: seeing the camera buttons during a repair

MEASURED: [R639](kit/mail/lead-1104-repair-line.md) compared the same paused breaker and full lift on two builds through the camera switch and all 16 steps of the tablet’s descent. The trial moved the breaker instruction clear of all nine camera buttons. The Storage wheel instruction still crossed the feed with either grip, and some letters got narrower at the case key. The trial stays out of the playable game. The [replay](FLOWS.md#replay-the-repair-line-on-the-moving-tablet) checks the letters, all nine input cells, other drawing and controller state. A T4 ran the ten visits in emulation. Real headset behaviour remains UNKNOWN. The installed game stays at aaa0d36ef818790cbf2021077a472ed272863aca. No deployment.

Keep R506 open. The key instruction also jumped after the tablet disappeared at step 7220. [D on the recorded poses](kit/mail/lead-1104-repair-line.md#revised-placement-on-the-saved-poses) found room for both wheel grips but still shortened one projected edge at the key and another at the breaker. No live test of D. R640: use the VR owner’s off-centre placement only if it preserves the projected size of every line and restores the previous instruction after lowering. D alone fails the saved key and breaker checks. Give the owner those two counterexamples before any live run. Check a correction first on the saved poses, then on the same five routes in both eyes. Protect the nine buttons, camera image, list, grip, hands and any visible threat. No per-job tuning, missing words or smaller text. If it still fails, keep R506 open and move on to the shield fall at N17, which currently jumps between two poses.

## Job 487: checking the cameras before a repair is finished

MEASURED: [R640](kit/mail/lead-1105-pulse.md) landed as 0de50e2f4146bc9889087a33e6ab9949e6e84f25. In the five emulated VR replays, the repair instruction now clears the camera controls without shrinking. It returns to its original position as the tablet disappears. The [matched replay](FLOWS.md#replay-the-repair-instruction-above-the-tablet) includes the half and full breaker lifts, the case key and both wheel grips. The old instruction crossed the tablet in 162 sampled poses per eye. The revised one crossed it in none. All 5,208 measured letter-box edges kept their projected size or grew. The first tablet-free poses match the original placement, including the key at 7220. The interruption also passed on SwiftShader. Emulation only. No deployment.

The right-hand Storage view still puts some text on the red light. No active sample tested a visible enemy. Neither claim is covered by the tablet result. The [next gameplay replay](kit/mail/lead-1105-pulse.md#next-playable-step) uses the existing run past N17 and the matched miss. R641: verify the Armour hall shield fall on the current game. Check the night owner’s isolated change to src/game/things.js against the original knock and miss. On each of the 3,510 steps keep the guard, grip, single clang on the knock, hearing, pursuit and hiding outcomes unchanged. Measure the mesh against the floor, trim and wall through the fall and at fractional times. Show the run, impact, moving shield and dash to the sentry box in the same eyes. Use the managed GPU and like-for-like controls. Keep R506 open for the red fault light, the rail warning and an actual threat in view.

## Job 488: the clang and the run to cover

MEASURED: [R641](kit/mail/lead-1106-fall.md) landed as f55724f95555513ba1c508f62981f6d17125ea05. The Armour hall shield now tips for 0.6 seconds instead of jumping flat. The 40 cm pass still draws the Listener. At 53.3 cm the shield stays up and the Listener keeps patrolling. The guard can still take the sentry box with one left pull. In the [matched emulated replay](FLOWS.md#replay-the-falling-armour-hall-shield), only the shield's fall changed the pictures. The hunt, approach to within 1.05119 m, search and return to patrol kept their timing. No Quest measurement or deployment.

The next noise maker is not in this merge. The [first rack crossed the path and the second crossed the flashlight](kit/mail/lead-1106-fall.md#checking-the-next-rack). R642: test only Play 338 C in an isolated build against the current N15 pail. A crossed the miss path and B crossed the glove and flashlight. C cleared the same model paths. Do not change the placement, clang, other props, hides or night rules. Replay the tested seed 27 stick and cloth inputs from the office in live emulated WebXR on the managed GPU. Compare knock and miss, a short pull and entry, keeping still and the 20 cm backward step. Inspect both eyes for hand, light, armour and floor contact, the Listener at the tent, the stationary near-overlap at 50.75 s and the separate catch at 50.25 s. Do not pose the guard or threat. Keep R506 open for the red light, rail warning and a threat in the repair view.

## Job 489: three halberds and one step too many

MEASURED: [R642](kit/mail/lead-1107-rack.md) landed on 3d66138f95b3646e369e3e799d1b26885cccee81. Three halberds on a low wooden stand replace the pail in the Armour hall. A run 40 cm from the stand knocks it down. At 50 cm it stays upright. Miss the flap after the clang and a single 20 cm step backwards at 50 s leads to a Listener catch. The still path stays uncaught to 69.5 s, as does the path with a full pull. The [emulated VR replay](FLOWS.md#replay-the-halberd-rack-and-tent-escape) starts in the office on seed 27. None of these tests measures a physical headset or updates the live address.

The [near pass](kit/mail/lead-1107-rack.md#the-listener-outside-the-tent) is a separate drawing issue on both versions. R643: keep the Listener visible on the close pass without moving the player or forcing a catch. Start with seed 27 after the 199 mm pull. Compare level, downward and turned views on the same still path. Separate a creature below the view from one blocked by the tent or passing through the guard. Try a continuous, local correction to the drawn path only if it clears the guard, tent and hall. Recheck both eyes on the managed GPU. Keep every stick and grip input, hearing rule, chase, search, catch at 50.25 s and successful 201 mm entry intact. Reject a jump, a new obstruction or a changed outcome. Keep R506 open for the red light, rail warning and the threat in the repair view.

## Job 490: the Listener at the guard's feet

MEASURED: [the campaign tent replay](FLOWS.md#replay-the-listener-outside-the-campaign-tent) separates looking away from the Listener passing through the guard. On step 3061 the Listener is absent straight ahead. Part of its head shows at the bottom when the guard turns back and looks down. The [rejected path](kit/mail/lead-1108-pass.md#the-detour) clears the guard, but its legs pass through the steel gauntlet and the stand-in drops out of the downward view on 12 of 15 samples. None of the three ideas shipped. The game stays at 3d66138f95b3646e369e3e799d1b26885cccee81. No new live release or physical headset claim.

R644: test the N15 halberd rack falling instead of snapping flat. Stay on the installed R642 game. Start with the existing night owner's isolated work. Check the full sweep against floor, room, guard, gloves and flashlight on the recorded 40 cm approach, then the 50 cm miss, reset and second impact. Preserve the two resting poses, yaw, N17 shield, sticks, hand controls, one clang, search, successful hide and 50.25 s catch. Verify both eyes on one managed T4 before any merge. R643 stays open without a fourth detour. Keep R506 separate for the light, rail warning and threat in the repair view.

## Job 491: the knock that starts the hunt

MEASURED: run past the rack in the Armour hall and look back. The halberds now tip for 0.7 seconds instead of appearing flat the instant the guard clips the rack. In [the replay](FLOWS.md#replay-the-falling-halberds), a 40 cm pass starts the hunt with one clang and a 50 cm pass does not. A full left pull gets the guard into the campaign tent. Stop short and step back 20 cm on the noisy route and the Listener catches the guard at 50.25 seconds. The [fall check](kit/mail/lead-1109-topple.md#clearance) covers the guard, both gloves, flashlight, hall and nearby props on the recorded paths. It does not fix [the Listener passing through the guard](kit/mail/lead-1108-pass.md#where-to-look). Game 03fa13168ff738a2bad1ede7984aa93237279b02 on build. No site update or physical headset claim.

R645: check whether a visible threat, the red fault light and the repair controls remain readable together. Start with the interrupted Storage valve and tablet replay from R640. For seed 666 keep the ten-second wait at 7737 as a shelving control. At the shorter wait try a voluntary rightward glance near step 7752, or release the rim and turn if needed. Find a playable approach with a visible enemy during the repair itself. No forced camera or actor edit. Match the same wrist turn and glance with and without the tablet, then swap hands. Check the cloakroom warning separately. Use both unaltered eyes. Distinguish an enemy outside the view or behind a shelf from one hidden by text or the tablet. No layout change without a measured failing pose. Keep R506 open and R643 separate. No fourth detour.

## Job 492: caught at the Storage wheel

MEASURED in [the replay](FLOWS.md#look-back-at-the-storage-wheel): sneak diagonally up to the wheel and look right while turning it. The Listener stand-in comes into view on the right while the red warning is still visible on the left. At the last free step the timer reads 0.8 s. On the next step the Listener catches the guard. Neither raising the tablet nor swapping hands removes the earlier clipping of the instruction. An [earlier turn of the words](kit/mail/lead-1110-glance.md#earlier-turn) fits the board but makes the timer narrower in projection. This is a test record, not a game change. Game 03fa13168ff738a2bad1ede7984aa93237279b02 stays on build. No site update or physical headset claim.

R646: compare a Storage-only instruction change in isolation against the saved left, right, tablet and swapped paths. The 22 degree proposal already shortens the countdown in projection. Use the 7056 warning, 7164–7167 tablet strip, 7197–7212 rim, 7242 Listener and 7290–7291 interruption as rejection tests. Keep both eyes, the same type size, all nine controls, timer, release, light, free head turns and the catch. Do not install by board fit alone. Keep R506 open and the cloakroom warning separate. No fourth R643 detour.

## Job 493: the valve instruction crossed the wheel

MEASURED: [R646](kit/mail/lead-1111-ink.md). Rejected VR 551. Moving the first line kept the Storage instruction in both eyes on 79 of 79 sampled grips instead of 59, but it crossed the wheel in the right eye in three views. The countdown and Listener catch were unchanged. The playable game stays at 03fa13168ff738a2bad1ede7984aa93237279b02. In the failed pose, the full outline needed at least 74 texture pixels of shift but touched the rim after 70. The tablet itself can still hide the red light. [Replay and evidence](FLOWS.md#read-the-valve-instruction-while-looking-back). No site update or physical Quest result.

R647: keep the empty cloakroom rail warning clear of Camera 1, its strip and all nine buttons as the tablet lowers. Replay H21 from the title with and without the tablet. Compare 534–551 step by step, then 565 and 590–591 in both eyes. At 536 check the picture and buttons 1–6 left, 1–7 right. Keep the refusal at 441, the warning while looking away, its original expiry and the blocked hiding place. Try a steady position through expiry so the warning cannot jump at 551. Reject hiding, delaying, shrinking or clipping the text, any new obstruction or a change to the Storage grip or catch. Keep R506 open. Do not install VR 551.

## Job 494: clear view of Camera 1 as the tablet lowers

MEASURED: [R647](kit/mail/lead-1112-rail.md) installed at c7c96c94ca1783d2f42baba0d0c10afd3ac7ef72. The empty-rail warning now returns above Camera 1 as the tablet lowers. Neither eye lost a camera or button pixel to it in the 16 descent steps checked. The warning still ends at step 591. The same Storage turn still ends in a Listener catch with 5.5 of 6 seconds credited. Neither the rejected VR 551 trial nor any change to night rules came with the fix. [Gameplay replay](FLOWS.md#lower-the-tablet-at-the-empty-cloakroom-rail). No site update or physical Quest result.

R648: keep the ordinary prompt at the blocked H21 rail inside both eyes on the return turn. Start from the installed R647 game. Replay the nod, second trigger at 572 and turn at 579 from the title. Repeat toward both edges with and without a tablet visit. Measure letters as well as the board on a managed T4. Try an earlier reset only for this focused, blocked rail, not a head lock or a global threshold. Reject lost, resized or doubled words, any new obstruction of a hand, camera or visible threat, changes to free head or stick motion, the refusal, either expiry or the Storage repair and catch. Do not reopen VR 551. Keep R506 open.

## Job 495: turning away from the empty cloakroom rail

MEASURED: [R648](kit/mail/lead-1113-focus.md) installed at 82c96802666ec059e19caafeb5dc7e7aeef6cf25. The ordinary empty-rail prompt now fits both eyes on all 78 sampled inputs, up from 70. Both directions pass with or without a visit to Camera 1. The view still turns freely. The timed warning and the Storage repair did not change. The Listener still interrupts that repair after 5.5 of 6 seconds. The [matched playbacks](FLOWS.md#turn-toward-either-edge-at-the-blocked-cloakroom-rail) used emulation. No new site or physical Quest result.

MEASURED: the [unrendered chase rehearsal](FLOWS.md#rehearse-the-run-back-to-the-office) on the previous game reached the blocked rail and then the office doorway. The Listener caught the guard before the locker. No escape or view of the pursuer is established by that test.

R649: replay the 46-second Listener catch on R648 from the title. Keep the seed 666 control through 2387, the sprint through D16, left trigger at H21 at 2641 and return to D21 at 2756. Compare an earlier, quieter approach through the Lobby. Add a voluntary look back during the run, then try the real Security office locker grip at H22 if reached. On the cloud GPU, check both eyes as the warning changes, at the look back and at the catch or first view from hiding. Separate a pursuer hidden by words from one behind scenery or outside the view. Keep the actual result even if neither route escapes. Sticks, head and hands only. No forced spawn, teleport, hidden enemy, slower pursuit or rules change. Retain R647 and R648, leave R506 open and do not reopen VR 551.

## Job 496: looking back at the Listener on the run to Security

MEASURED: [R649](kit/mail/lead-1114-hunt.md) on 82c96802666ec059e19caafeb5dc7e7aeef6cf25. The Listener caught the sprint at the office door at 46 seconds, with or without a look back. A separate quiet approach reached the locker while the Listener was on patrol. No game change. The [replay](FLOWS.md#look-back-during-the-lobby-sprint) compares the same stride looking across the Lobby and back at the Listener. Turning changes what the guard can see, not when the Listener catches up. Only the separate half-stick approach reached the office locker. A 199 mm pull did not trigger entry. A 205 mm pull triggered it once.

MEASURED: the empty rail's first line clips on the run. Reprojecting the same letters with either the turn or the movement alone keeps both eyes clear. This is a different case from the stationary turn fixed in R648. The timer remains separate. UNKNOWN: physical headset legibility and comfort. No release, game merge or completed phase.

R650: keep the ordinary blocked H21 prompt inside both eyes while running and turning together. Start from R648. Replay the same seed 666 inputs through 2634, 2640, the press at 2641, release at 2642 and next placement at 2645. Compare movement alone, turning alone, the quiet approach at 3304 and the opposite edge. Test a local placement rule only for the focused empty rail. Preserve small head movements, R648 stationary turns, R647 tablet clearance, warning expiry, switch, Listener visibility, 46-second catch and quiet H22 entry. Compare both eyes on the cloud GPU. Do not lower all thresholds, pin text to the head, steer the view or change pursuit. Keep R506 open and VR 551 out.

## Job 497: reading the empty rail while running and turning

MEASURED: [R650](kit/mail/lead-1115-stride.md) on fc787920007ec57d7235a2b499d0cb0d387a3215. On the running turn, the full empty-rail message fits both eyes at the press and release. The Listener still catches the sprint at 46 seconds. The quiet route still reaches the office locker. In the [matched replay](FLOWS.md#run-and-turn-at-the-empty-cloakroom-rail) the guard turns 20 degrees and covers 0.4 m. The ordinary prompt now moves before its first word leaves the view. Movement alone, the stationary turn, the return from the other side and the tablet controls keep their earlier behavior.

MEASURED in emulation: the changed lettering does not cover the Listener at the sampled steps. Five and three body pixels still disappear behind the unchanged switch message at the office. The quiet locker entry happens on patrol, not during that chase. UNKNOWN: physical headset comfort and visibility. No release or phase end.

R651: run for the hanging coats at H21 with the Listener moving. Try seed 621 from the title, confirm the actual open spots and wake order in the game, and retain seed 666 as the empty-rail control. Compare the current grip with the nearer coat edge from R395 in isolation. Check both hands and both slide directions from the entry and a closer stand. Test a miss, a short slide, a full slide and a later attempt. Check the hunt, search or catch and both eyes on the cloud GPU. Keep what actually happens, even if no route escapes. No forced wake, teleport, hidden creature, tolerance or pursuit change. Keep R396, R647, R648 and R650, leave R506 open and VR 551 out.

## Job 498: finding the cloakroom grip during a chase

MEASURED: [R651](kit/mail/lead-1116-coat.md) on 532231b90a811ee03efe9712913ad5e2ee7f4452. Closing the glove on the near coat now takes hold instead of missing a grip in empty space. A 199 mm slide stays short. At 205 mm either hand can start entry, but the Listener still catches the guard partway in on the chase route. The [replay guide](FLOWS.md#grip-a-hanging-coat-on-the-run) separates the two open nights from the empty-rail control. Reaching into the old gap no longer works. The visible bar moves, but the two hanging coat meshes do not.

MEASURED in emulation: the full patrol run stays hidden at 3540. On the chase route the Listener still catches the guard at 2716, even after a good pull. Do not cut from the chase to the quieter night as though they were one run. UNKNOWN: comfort, hand fit and visibility on physical hardware. No deployment or phase end.

R652: try making the visible fabric follow the hand at H21 instead of letting the bar leave both hanging coats. Test a drawing-only change in isolation, with both grips, a reset after a short pull, a full slide, the empty rail and the view out from hiding. Keep the window clear. Compare the same Listener approach and catch in both eyes on the cloud GPU. If that costs a view of the creature or changes the timing, keep R651. Do not move the guard, change the chase, relax the grip, brighten the room or alter other hiding places.

## Job 499: moving the first coat on the cloakroom rail

MEASURED in emulated WebXR: [R652](kit/mail/lead-1117-drape.md) on cd5c423d4b609d2d4312d95a6908b4c5e4896cde. The nearest coat now moves up to 20 cm with either glove. Letting go at 199 mm returns it to rest in 0.4 seconds without hiding. The guard reached cover on patrol night. On a different night the Listener caught the guard partway in. In [the paired replays](FLOWS.md#slide-the-coat-and-let-go), all 27 stereo poses at rest, including 4 from inside, matched the previous game. The other coat stays put. No change to room light or the night rules.

MEASURED: the guard reaches cover on 621 at 2761 and stays hidden through the patrol sample at 3540. On 1180 the Listener catches the guard after 31 of 72 entry steps. The first contact image peaks at only 14/255 per eye. Do not edit the two nights together as an escape or use a later lunge as proof of first-contact visibility. UNKNOWN: comfort and recognition on a physical headset. No deployment or phase end.

R653: test the first instant of the Listener catch when it interrupts the slide into H21. Compare the existing fade with a version that releases only the leftover entry blackout once the night actually reports caught, never before. Do not release it on a height, seat or forced heading change. Keep full protection for height and seat changes and the existing automatic turn when the guard reaches cover. Keep R592, the player's own look, the headset comfort settings, the ordinary entry and exit fades and the final cut to black. Repeat the full pull and retry on 1180, a catch outside, a clean hide on 621 and the empty rail on 666. Check both eyes before, at and after impact on the cloud GPU. Reject any change to the approach, body, flashlight, Listener, timing or successful hide. No staging the enemy for the camera.

## Job 500: the Listener interrupts a cloakroom entry

MEASURED in emulated WebXR: [R653](kit/mail/lead-1118-impact.md) on 9b1e0e6375258ff765344459ca96b6fbe2dfdfc0. When the guard looks back, the Listener stand-in appears at first contact instead of disappearing into the entry fade. Facing the coats, the guard sees the rail first. The game does not turn the player to show the enemy. The [same input on both builds](FLOWS.md#look-back-as-the-listener-catches-the-guard) ends at step 2716. No extra time to hide, change of light or adjustment to the Listener.

The first contact image on the look back changes from a peak of 14 / 14 to 255 / 255 out of 255, left / right. The retry still protects a recent change of height. The first tested view with a Listener signal in both eyes on the retry is +12 catch steps. Both runs cut to black at +85. The successful hide belongs to a different night. UNKNOWN: recognition and comfort on a physical headset. No new deployment.

R654: play for a real escape on pursuit night 1180. Keep the failed sprint and look back on the same seed. Try leaving earlier or cutting the last noisy strides, using only stick, head, wrist and grip inputs from the title. If the guard can slip behind the coats on this night, follow the Listener through the gap and try to leave by hand. Check both eyes and the outcome on the cloud GPU. A quiet approach with no hunt is avoidance, not an escape from pursuit. Do not move or slow the creature, change detection, force a turn, skip the entry or splice in the patrol from 621. Keep the failure if the chase is unwinnable on the tested routes and continue the rough game.

## Job 501: leaving the cloakroom a quarter second later

MEASURED in emulated WebXR: [night 1180](kit/mail/lead-1119-slip.md) now has a repeatable escape from a hunt, using the [same game](FLOWS.md#escape-the-listener-at-the-cloakroom) as R653. The left glove slides the coat, takes the inside grip and pushes back out. After the same walk, the early turn looks back at a charging Listener. On the later turn it is still on patrol. The difference in the inputs is one wait of 30 rather than 15 steps.

MEASURED: the 9 m hearing test gives 8.9779 m on the early walk and 9.4279 m on the later one. The Listener catches the guard at 4021 on the first run. On the other run the guard walks five metres and stays free through 4609. That is 11 seconds after stopping, not dawn. The burst pipe remains open. One T4, nine visits, no new game build, public release or quality round.

R655: find what blocks the Listener through the cloakroom opening on 1180. Reproduce the recorded standing and 8 cm lower views at 2820, the one-eye view at 2784, the loss at 2835 and 2880 and the return at 3045. Keep the live draw first. Only then isolate the hide mask and the scenery separately and together, with and without the Listener, at the same pose in both eyes. Restore everything and check the live draw again. Keep the early catch, the escape, the open hand and avoidance controls. Do not move the actor, steer the player, change the lighting or remove real cover to make it visible. Log any unresolved loss and move on with the rough night.

## Job 502: why the Listener disappears behind the coats

MEASURED in emulated WebXR: [R655](kit/mail/lead-1120-veil.md) reproduced all 561 previous frame records. At step 2820 the standing player gets a faint trace of the Listener stand-in at the lower edge of the opening. Eight centimetres lower, neither eye gets a trace. Hiding just the dark border for a [stopped comparison](FLOWS.md#trace-the-cloakroom-sight-lines) brings it back in both eyes with the coats still in place.

MEASURED: earlier in the chase, hiding the loose props brings back the missing right-eye view. Looking toward the end board later, hiding the border alone does not help. No change to play, no quality restart and no release. What a person can recognise in the headset remains UNKNOWN.

R656: continue the successful 1180 night toward the burst pipe in Storage. Start at the title, repeat the same controller inputs through step 4609, then read the J4 alert on the tablet. Try to reach the wheel and close it by hand. Keep the route continuous and save a failure as well as any success. Compare a noisy approach with a quieter one if the Listener intervenes. Check the grip, water, alert, pursuit and both eyes on a cloud GPU. No spawn at the wheel, teleports, direct repair events, copied state, retiming of the night or changes to the enemies. Do not spend this step repeating the cloakroom tests.

## Job 503: reaching the Storage valve under pursuit

MEASURED in emulated WebXR: [R656](kit/mail/lead-1121-flood.md) continues the cloakroom escape from the title. Both guards follow the same path. Sprinting across the wet corridor brings the Listener to the wheel before the guard can take hold. Walking the last leg leaves enough time to shut the pipe. At 1:03 AM the tablet says “Nothing broken right now.” Moving the same hand without gripping it leaves the alert in place.

MEASURED: the Listener is still hunting after the repair. A metal panel crosses the sight lines toward its head on the turn back. The [replay](FLOWS.md#reach-the-storage-wheel-before-the-listener) preserves both catches, the successful turn and the open hand. No game, release or quality change. UNKNOWN: escaping after the repair or playing this route on a physical headset.

R657: continue the repaired 1180 night while the Listener is still hunting. Replay the walk from the title through 7833 with the same inputs and verify the cleared tablet and dry floors. Try to reach a real hiding place by stick and grip. Check which of the wardrobe and the sheeted figures is available on this night before choosing a route. Keep the attempt that fails, compare a different departure or pace, and record the approach, pull or slide, and view from cover if reached. Check pursuit, any noise, both eyes and the next playable state on a cloud GPU. No spawn at the valve, copied save, direct hide or repair event, teleport, forced enemy position or change to the night clock. Do not count a repair as an escape.

## Job 504: from the valve to the sheets

MEASURED in emulated WebXR: [R657](kit/mail/lead-1122-refuge.md) starts at the title and repeats the same escape and Storage repair. Sprinting away brought the Listener to the guard before the first grip. Walking too soon led to a catch on the way into the sheets. Delaying the walk by two simulation steps (1/30 second) kept the next footfall out of the Listener’s hearing.

The [replay](FLOWS.md#leave-the-repaired-storage-valve-under-pursuit) keeps the missed grip, the sidestep and the fresh squeeze. MEASURED: the guard who took cover and the one who stayed outside both survived to 157.25 seconds. That establishes a working grip, not a need to hide, a dawn win or a physical Quest test. No change to the installed game.

R658: test clearing only the unfinished entry fade when the Listener catches the guard among the Storage sheets (H4). Repeat night 1180 from the title, both walking starts, the miss, the open hand and the sprint. The Listener is outside both eyes at contact. Measure body and head separately at the +6 and +12 samples, not just the bright lunge at +18. Compare both eyes at matching poses on one managed GPU. Preserve all body and safety cuts, normal entry, final black, contact timing and the H21 correction. Recheck the 666 control and other hiding places. Keep the sprint prompt overlap at 8066 and the right-edge clipping at 8081 as separate controls. Keep the original if the trial exposes scenery through a wall, weakens a cut or fails to help the in-view catch. Then continue the surviving night from cover, checking why the patrol disappears at 9436. No forced view, teleport, spawn, copied state, injected event, enemy change, retiming or global light change.

## Job 505: the catch interrupted the entry

MEASURED in emulated WebXR: [R658](kit/mail/lead-1123-shroud.md) in a5f56aa1f0fb20e343b3d86032b6e30066597c2d. The Storage entry fade no longer dims the Listener stand-in after it catches the guard. The catch still starts at 143.5 s. The two builds match again at +13, and both eyes go black at +85. Body contrast improved in both eyes a tenth of a second after contact. At two tenths both head and body gained contrast. The first pose is still outside both eyes. No change to the view direction, timing, room lights or difficulty.

The [replay](FLOWS.md#see-the-listener-during-an-interrupted-storage-entry) checks the catch and successful entry separately. MEASURED: the patrol at 9436 had gone behind a solid wall. Removing the hiding mask alone did not bring it back. The new controls continue past that point from the title with ordinary inputs. They are rules checks, not pictures of the next alert. Keep the running prompt overlap at 8066 and clipping at 8081 open.

R659: continue night 1180 from the title through the Storage sheets and the Security office camera failure (J11 at 280.5 s). Use the same first 404 controller samples through 9436, not a saved state. On a managed GPU render the wait, the tablet at 17761 and 17821, the fresh left grip at 17913, the exit fade and the first free steps. Check the clock, location, missing feeds, both eyes, hearing and pursuit. Keep the open hand and the earlier walk and sprint controls, including the Listener catch at 160.5 s. Try to reach the recorder by stick, hold Restart with a tracked finger and verify the feeds return if fixed. Save failures as well as any success. No set time, body, camera or actor position, teleport, injected job or retuned hunt. A rules replay is not a rendered view, a repair or a dawn win.

## Job 506: the camera failure and the way back to the office

MEASURED in emulated WebXR on a managed T4: [R659](kit/mail/lead-1124-relay.md) tested the installed game a5f56aa1f0fb20e343b3d86032b6e30066597c2d. The Listener caught the guard after the drinks trolley rattled. Crossing one metre earlier avoided it. Holding Restart for eight seconds brought back the Lobby and Great Hall feeds. The 5 mm press left both feeds out. Only the 8 mm press worked. Both reached the same spot at the same time.

The [route guide](FLOWS.md#from-the-storage-sheets-to-the-office-recorder) includes the two catches and the [tablet failure](kit/mail/lead-1124-relay.md#the-missing-location). In hiding, the player can see that the cameras failed but cannot read where to go. This is a measured defect, not a fix. The camera restart is the second repair. The [locker continuation](kit/mail/lead-1124-relay.md#after-the-recorder) reached the next alarm in the rules only. No change to the game, deployment, quality work or phase.

R660: make the tablet clock and “Broken: Cameras (Security office)” visible to both eyes inside H4, without losing cover, the exit instruction or its handle. Reproduce night 1180 on the installed client and an isolated trial on the same managed GPU. Match the recorded head, hands, feeds, 404 inputs through 9436 and 721 through 21722. Check lift 17761, settled card 17821, lowering, grip 17913, fade 17926–17971 and ordinary movement. Compare live, prompt-off and tablet-off layers. Keep the mask on the room, all nine tiles, camera switches, normal blackouts, movement, hearing and catches intact. Retain the shallow press, both failed runs and prior controls. Follow with a rendered locker and J7 continuation using the two measured H22 pulls. Do not call an event a picture or count J7 as fixed. No forced aim, teleport, time or state setters, injected alarm or gameplay tuning.

## Job 507: read the fault in hiding and reach the office locker

MEASURED on a managed T4 in emulated WebXR: [R660](kit/mail/lead-1125-glass.md) changed only the way the VR tablet is drawn in the Storage sheets. The clock and Security office alert now show in both eyes inside the Storage sheets. At the office locker, 199 mm left the guard outside. A 201 mm pull got the guard inside through the next alarm. The player can now find the recorder even with the feeds out. The left grip still works and the room stays masked.

Follow the [replay guide](FLOWS.md#read-the-outage-in-hiding-and-reach-the-office-locker) to compare the same clock, card and pose. The short pull ends in a Statue catch. The longer pull gets as far as the open case alarm in Antiquities, not a third repair or dawn. See [the limits of the catch](kit/mail/lead-1125-glass.md#what-the-player-could-see). Game da3dbcd4b1168befa57a5d65c0e06099e1c55837, no deployment or quality round.

R661: continue night 1180 from the office locker toward the open case in Antiquities. Repeat the successful title start through 32282 with the same 937 controller samples. Check the alert, the Statue and both eyes before leaving. Push out by hand, then compare a run and a quieter crossing by stick. Keep any failed exit or catch, including the last turn before it. If the guard gets there, swing the case shut, turn the key with the wrist and check the tablet before moving on. Check the night clock, pursuit, physical grip, exposure and both eyes on the managed GPU. Keep the 199 mm failure and the 201 mm escape as controls. Do not call hiding a win, an alert a repair, a projected head a visible face or a rules trace a rendered night. No forced look, teleport, steering assist, saved state, injected events, actor placement, retiming or tuning.

## Job 508: leave the locker and lock the last case

MEASURED in emulated WebXR on a managed T4: [R661](kit/mail/lead-1126-portico.md) tested the installed game with no product change. The Listener caught the sprint and the Statue caught the quiet exit. Waiting 74 seconds still ended in a catch. Waiting 78 seconds let the guard sneak 56 m, swing the case shut and turn its key. The tablet reported no faults at 5:42 AM. The recording ends with the guard free, not at dawn.

See the [playtest guide](FLOWS.md#from-the-office-locker-to-the-antiquities-case). Keep the timing failures, the weak creature views and the separate rules-only endings. The full eye pairs are pictures 1333–1335.

MEASURED: the original cloud result was retrieved and verified; the separate stop request was denied. Shutdown and any further charges are UNKNOWN. Partner acknowledged the report. Do not send another stop request or resubmit job 508. Check the disk reserve before any new work.

R662: take night 1180 through its ending in the installed browser game. Begin at the title and replay all 1,212 successful controller samples through step 41149 unchanged. Continue with the flashlight and tablet down. Compare staying at the case, turning to watch the aisle, running back and sneaking back. Use the actual night and ending clocks. Check any pursuit, first visible danger, last stride, contact, black, dawn doors if earned, report, return to title and one fresh start in both eyes on the managed GPU. Keep a losing branch as well as any win. No forced gaze, teleport, saved state, steering assist, skipped night time, placement, retiming or tuning. Do not count a rules-only result as a rendered win.

## Job 509: from the third repair to the next midnight

MEASURED in emulated WebXR on one managed T4: [R662](kit/mail/lead-1127-daybreak.md) finishes night 1180 in the installed game. The Listener caught the sprint at 5:45 AM. The Statue caught the shorter quiet route at 5:58 AM. Another 2.4 m past the winged bull kept the guard outside its range until dawn. On that route the screen goes from 5:59 AM to 6:00 AM. The chain falls, the title reports three repairs and the next left trigger starts Night 2 in the Security office.

See the [controller guide](FLOWS.md#seven-endings-after-the-last-repair). The seven attempts share the first 1,212 commands. Keep all six losses, the win, the per-eye readings before and after contact, and pictures 1336–1338. No runtime, quality, audio, film, deployment or publication change. MEASURED: the service confirmed the stop of ap-cz5qGxzNroQje8OEcWGqyx at Dec 24 06:27:42 AM MT. This does not confirm a stop for the earlier, separate application.

R663: make the result of the last night readable at the VR title. Compare the installed game with an isolated title-only change on one managed GPU if stop support is available. Use the actual Night 1 win, Statue and Listener reports from R662. Measure the last-night line in both moving eyes, not just the canvas, and inspect at normal exposure. Check the first title with no report, the longest loss, the win, Settings, the hand swap and the prompt for a fresh trigger. Retain the help, closing words, clock, cause and all three repairs. No forced head turn, stale result, input or game-rule change. Keep the early danger and unseen approaches as separate open work.

## Job 510: a larger night report in VR

MEASURED: [R663](kit/mail/lead-1128-folio.md) changes the VR title only. The report grew from 7–9 to 16–20 bright pixel rows per line in the two emulated eyes. All 40 sampled views outside the title matched the previous game pixel for pixel. Two catches and a win retained their actual clock, cause and repair count. All six replays reached the next midnight on a fresh left trigger pull. The controller directions remain on the title, including when the flashlight changes hands.

The [comparison](FLOWS.md#the-vr-title-after-a-catch-or-dawn) uses emulated Quest 3 views on one cloud T4. See pictures 1339–1341. The original no-report title, the three endings, the trigger and the first steps in the office have separate checks. UNKNOWN: legibility and comfort on a physical headset. No deployment, quality restart, sound generation or film render. MEASURED: the service confirmed the stop of ap-TKamsoSp6VVsWePLuxCIC8 at Dec 24 07:06:29 AM MT. This does not confirm a stop for the earlier, separate application.

R664: replay the four unwarned Statue approaches after the case repair, with matched views toward the threat using ordinary controller or headset input. Keep the two visible approaches and the winged-bull win as controls. Use both recorded eye matrices, the drawn figure rather than just the simulation position, projected head area and actual actor-removal differences. Separate an off-axis approach from scenery blocking the view, low contrast and movement that changes the encounter. Hold the route, timing and enemy behaviour fixed where possible. Show the approach, not just the lunge. Never turn a player's head for them, move an enemy, change the lighting or tune the rules for the comparison.

## Job 511: the Statue after the last repair

MEASURED: [R664](kit/mail/lead-1129-parallax.md) separates looking away from a roof collision. Facing away, neither eye showed a change from the Statue in any of 26 chase samples. After a player turn on the same path, the Statue changed pixels in both eyes in all 26. The head, unlike the rest of the body, cuts through the stone on two approaches. The crown reaches 39.6 cm above the underside. No animation change yet.

See [the same step from two angles and two approaches](kit/mail/lead-1129-parallax.md#pictures). The [replay guide](FLOWS.md#watching-the-statue-after-the-case-repair) includes a command that works without captured frames. A real Quest test and human recognition in motion remain UNKNOWN. No release, quality restart or phase end.

R665: make the Statue duck under the low tomb roof in Antiquities and uncurl as it emerges. Change the animated pose, not where its feet travel, its size, the roof, the light or the rules. Start before the leading edge and clear the lip on the way out. Use a smooth, threatening bend from the hips, shoulders and neck rather than a scale change or a snap. Run the free-standing clearance test on all four approaches, with an unchanged approach outside the tomb. Check turning, both directions, standing still, freezing in the beam, release, the transition into the catch and a fresh night. Compare the same player views in both eyes on the managed GPU, including the weak approach, not just the lunge. Keep player gaze free and stick travel intact.

## R665: the Statue under the tomb roof

Dec 24, 8:49:19 AM MT, job 512. MEASURED: installed 1e3f521ee0d002ef647d46b7a566087bfe79f9d5 on build. On the two routes beneath the stone, the crown went from 39.6 and 37.5 cm through the underside to 18.4 cm and 17.3 cm clear. The other two routes stayed outside the roof. The [replay](FLOWS.md#ducking-under-the-tomb-roof) and [measurements](kit/mail/lead-1130-stoop.md) distinguish geometry, image changes and what a person can recognise. The other two routes, gaze and game rules are unchanged. No deployment or quality restart.

R666: take the gilded shrine grip in Antiquities with the left hand on the same night, after the same three repairs. Start with the actual tomb approach. Find out whether an early pull gets the guard out of sight and whether a later one gets seen. Show the approach, the hand at the grip and the first clear view from inside or at contact in both eyes. Let the player choose where to look. Compare a miss or early release with a fresh squeeze. Record the earliest difference in the hunt, entry, search or catch. If neither timing gets the guard out, keep both honest failures and test a quieter approach instead of changing the rules. No warps, forced gaze, spawned threat, softer pursuit or change to the light.

## Job 513: one last pull at the gilded shrine

MEASURED: [R666](kit/mail/lead-1131-shrine.md) followed the three repairs on Night 1 through two catches in the doorway, one inside and one escape to dawn. One left-hand sample moved entry by a quarter second. The Statue walked past the earlier entry and caught the guard inside on the later one. The [three pictures](kit/mail/lead-1131-shrine.md#pictures) show both eyes at normal brightness. The catch at the doorway is shown 22 steps after contact, not on its black first image.

The [source replay](FLOWS.md#hiding-in-the-gilded-shrine) reproduces the split without any recordings. No runtime change, deployment, quality restart or phase end. UNKNOWN: readability in a real headset and the revision on the private preview.

R667: fix the first view of the Statue catch when H18 entry is interrupted. Start with the early and missed grips at 41911 and 41926. Compare both eyes on every step from contact through +22 in the unchanged game and an isolated VR change on the same managed GPU. Test keeping the current eye height when a catch aborts the move before the guard gets inside. Never make a real change of height visible, loosen R250, cancel an unrelated fade or force the head toward the Statue. Preserve seated play, crouch, lean, wall and roof protection, normal entry and exit, the R592 turn, the R653 rail, the R658 sheets, the final blackout, night reports and restarts. Retain the two short routes as controls, including the visible catch inside and the win. Keep the clipped grip instruction separate. Do not change the simulation, lighting, speed, pursuit, grip threshold or outcome.

## Job 514: interrupted entry at the gilded shrine

MEASURED: [R667](kit/mail/lead-1132-threshold.md) keeps the player's eye height when a catch interrupts the move before the guard gets inside. Both doorway catches now open on the room instead of a black frame. The chase, both grips, the catch inside and the escape to dawn kept their original timing. The [pictures](kit/mail/lead-1132-threshold.md#pictures) show the doorway at contact and the lunge in both emulated eyes. The [replay guide](FLOWS.md#caught-at-the-shrine-door) separates a lit room from a visible Statue.

UNKNOWN: comfort and readability on a physical headset, current signed-out access and the private preview revision. No deployment, phase end, quality restart or film review.

R668: keep the gilded shrine grip instruction in both eyes on the turn before the Statue catch. Start with the missed left grip and fresh squeeze on seed 1180. Check every step from 41915 through 41925, including both sides of the predicted move at 41918 and the possible first loss on the right at 41920. Check the last step before the earlier entry. Compare the original with a shrine-only trial of the rail's turn and travel rule on one managed GPU. Measure the actual letters and the view with them removed at the same pose. Do not hide the Statue, glove or door edge, shrink the type, change the head pose or change when the message appears. Preserve the earlier hide, the catch inside, both interrupted entries, the final blackout and Night 2. Reject the change if it trades one obstruction for another.

## Job 515: the turn at the gilded shrine

MEASURED in emulated VR: [R668](kit/mail/lead-1133-jamb.md) moves the instruction once on the missed-grip route. The full grip instruction now stays in both eyes on the turn after a missed squeeze. In the four matched runs the same three attempts ended in a catch, and the earlier entry still reached dawn. The [comparison](kit/mail/lead-1133-jamb.md#what-the-line-covers) uses the room without the instruction, then checks the hands, grip and Statue separately at the same pose. See [how to replay it](FLOWS.md#turning-at-the-gilded-shrine).

UNKNOWN: physical headset comfort and legibility, current signed-out access and the private preview revision. The first public address, sound budget and creature holds remain separate. No phase gate, deployment or quality restart.

R669: play the Lamplighter encounter at the Paintings confessional (H20, moment T8). Start at the title on an ordinary night with the door available. Use the sticks and an actual grip to reach cover. Find a pass with the flashlight and tablet down, then change one action to risk discovery. Keep ordinary wakes, patrols, collisions and light rules. Measure the approach, closest pass, stop or return and any catch in both eyes on a managed GPU. Separate what the guard can see through the lattice from what the enemy knows. Do not move the creature into frame, stage an alert, add a light or force a win. If no return occurs, report that and keep the playable route.

See the [floor route and seven starting seeds](kit/mail/lead-1133-jamb.md#route-to-try-not-a-recorded-encounter). The floor is checked, not the pursuit. Do not assume the Lamplighter comes back.

## Job 516: the Lamplighter comes back

MEASURED in emulated VR: [R669](kit/mail/lead-1134-lattice.md) runs from the title to the Paintings confessional with ordinary controls. The Lamplighter passed the confessional and came back. Checking the tablet at 80 s led to discovery at 81.25 s and a catch at 81.5 s. Waiting until 84.25 s left the guard hidden through 87 s. The [replay](FLOWS.md#the-lamplighter-at-the-confessional) works from source without a GPU. The two-eye comparison needs the checked captures. No game files changed.

MEASURED: body contrast without the bulb passed the grid check in both eyes at 26 of 34 sampled times. The closest approach in the rules need not be the closest rendered pose. UNKNOWN: headset recognition, current signed-out access and which revision the private preview serves. No review, quality restart, phase end or deployment.

R670: leave the Paintings confessional and try to restore power in the Plant room. Replay the delayed tablet check from the title on Night 1, seed 12, through step 5221. Lower the tablet, take the inside edge with a fresh left grip and test 149 mm then 151 mm on one push. Record the first free step. Compare leaving as soon as the tablet is down with waiting longer, changing only the start of the push. Use the sticks to get back through the arch to Antiquities (D17), the Service corridor (D12) and the Plant room (D5). Keep ordinary light, noise, collision and wake rules. Check both eyes on a time-limited managed GPU. Show the actual pursuit or escape. If the guard reaches the breaker, lift its lever by hand and check the fault list. Do not place a creature, skip travel, force a repair or assume a safe return.

## Job 517: leaving the confessional

MEASURED in emulated VR on the [same game](kit/mail/lead-1135-fuse.md): The Lamplighter caught the immediate sprint at 93.75 s. Waiting ten more seconds before pushing out let the guard reach the Plant room and restore power at 116.75 s. The hunt began at the same time with or without a grip. The [source replay](FLOWS.md#from-the-confessional-to-the-breaker) now loads the actual moving lever and agrees with the browser. At 116.5 s the lever looks fully raised, but the last quarter second of work has not registered. No change to gameplay.

MEASURED: the Lamplighter moved beyond the right edge of both views before the early catch. Its head came back into both views in the lunge. On the later attempt the tablet was clear at 118.5 s but the hunter was behind the player. UNKNOWN: escape, physical headset results, current signed-out access and preview revision. No phase end, quality restart or publication.

R671: try for the gap between the boilers (H7) with the Lamplighter behind the guard. Replay the delayed exit and the successful J1 lift from the title on Night 1, seed 12. Compare leaving as soon as the lever is released with first checking the cleared tablet. Hold the repair and the route fixed. Record the flashlight and X inputs separately so any difference is not attributed to timing alone. Use the sticks to round the boiler and a fresh left grip to slide the edge. Check both eyes during the turn, pursuit and entry or catch on a time-limited managed GPU. Keep collisions, sight and noise live. Do not jump to the panel, move the hunter, force a hide or assume an escape.

## Job 518: the run around the chiller

MEASURED in emulated VR on the [unchanged game](kit/mail/lead-1136-flue.md): The Lamplighter caught the immediate sprint at 119.75 s. After a 77-step pause, the guard hid between the boilers at 124 s and stayed hidden through 134 s, with or without a tablet check. Leaving the flashlight on got the guard caught during entry at 123 s. Moving an open glove left the guard outside until contact at 125.75 s. The [stick and grip instructions](FLOWS.md#from-the-breaker-to-the-boiler-gap) include both failures.

MEASURED: the Lamplighter’s sight flag stayed on at 119.25 s even though the chiller covered its head, body and bulb in both views. The [corner comparison](kit/mail/lead-1136-flue.md#behind-the-chiller) separates the rule’s navigation points from the moving positions and the rendered eyes. UNKNOWN: effect on fairness, physical headset results, signed-out access and current preview revision. No phase end, quality restart or publication.

R672: test whether the Lamplighter should lose sight of the unlit guard at the chiller. First replay Night 1, seed 12, from the title with the R671 inputs. At each sight decision compare the existing node ray, the moving endpoints before the hunter advances and the solid corner. Separate the two light sources, last known position, ordinary pursuit and actual contact. Try a reversible line-of-sight correction only if the error is reproducible. Check the open lane and both corner directions, all five outcomes, earlier routes and night balance before adopting it. Use a bounded managed GPU for changed views. Do not brighten the hunter, show it through metal or tune the rule just to save this run.

## Job 519: escaping behind the chiller

MEASURED in emulated VR: On Night 1, seed 12, sprinting on release reached cover at 122.75 s. The Lamplighter stopped searching at 129.5 s. Waiting 77 steps before running led to a catch during entry at 122.75 s, with or without checking the tablet. The Lamplighter now checks the line between the moving guard and hunter. It can still follow its last lead or detect a nearby flashlight around a corner. [Playing the escape](FLOWS.md#escaping-the-lamplighter-at-the-chiller) and [the five different attempts](kit/mail/lead-1137-chiller.md#five-outcomes) replace the previous timing advice on this build.

MEASURED: the [sight fix](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985) changes one simulation file. It does not reveal an enemy through a solid machine or change the lighting. The Lamplighter is still a stand-in. UNKNOWN: physical headset performance, overall difficulty for players, current signed-out access and private preview revision. No phase end, quality restart or deployment.

R673: follow the same guard out of the gap between the boilers and try to repair the second fault. Start from the title on Night 1, seed 12, with the R672 sprint, not the R671 delay. Match every event through the end of the search, including the first display in cover. Read the next real alert on the tablet. Compare leaving as soon as it is safe to try with a later departure on the same stick path. Try the inside edge with an open hand, then a fresh left grip. Record the first free step, the room crossings, any pursuing creature in each eye and the hand action at the fault. Check the alert after the attempt. If interrupted, keep the catch and compare a quieter approach rather than bypassing it. Use the managed GPU for changed views.

## Job 520: the long way back to Security

MEASURED in emulated VR: The Listener caught both sprints in the Great Hall, at 313.75 s and 319.5 s. Walking restored the recorder at 343.5 s and sneaking at 370.25 s. A shallow touch did not start the timer. Holding Restart with the left index finger for all eight seconds brought the Lobby and Great Hall cameras back. See [how to play](FLOWS.md#from-the-boiler-gap-to-the-camera-recorder) and the [five attempts](kit/mail/lead-1138-spill.md#five-attempts).

The [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985) is unchanged. The managed GPU request was refused before allocation. These are software captures, not a hardware result or a new deployment. UNKNOWN: the current private preview revision, signed-out access and physical Quest performance.

R674: take this same guard beyond the recorder. From the title replay the R673 walk with the successful left finger press through the fresh Great Hall feed at step 20805. Lower the tablet, try for cover with ordinary sticks and a real grip, and compare a quick getaway with a quieter one. Follow the surviving route to the third actual alert and try to fix it. Retain any pursuit, catch or failed grip and show what reaches both eyes. No skipped time, save, moved enemy or teleport. Check current managed GPU instructions first and use a time-limited managed T4 for changed views if available. Do not repeat job 520 or its refused submission.

## Job 521: ten seconds in the locker

MEASURED in software VR: The Listener caught the office sprint at 350 s and the sprint out of cover at 531.75 s. Sneaking cleared the third repair, but the Statue caught the guard a second later. Waiting ten seconds longer in the locker left the guard alive at 604.25 s. The difference between the two quiet exits was ten seconds of stillness in cover, not a different path to the case. See [how to play](FLOWS.md#from-restart-through-the-locker-to-the-third-repair) and [the three catches](kit/mail/lead-1139-hasp.md#where-to-look).

The [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985) has not changed. This check adds repeatable controller tests and screenshots, not another deployment or a hardware result. UNKNOWN: physical Quest performance, signed-out access, the private preview revision and survival to dawn on this route.

R675: continue the same Night 1, seed 12, from the title with the exact R674 secure inputs through step 36259. All three repairs are complete but the guard is still in Antiquities at 604.25 s. Turn to locate the Statue, compare a sprint with a quieter escape and try for cover or dawn with the sticks and a real grip. Keep the failed approach, the view back and any catch. If the guard survives, show the doors, night report and a fresh start. No state injection, skipped time, teleport or moved enemy. Check current managed GPU instructions first. Use a time-limited managed GPU for new views when available without repeating the prior refused submission.

## Job 522: a full night through Antiquities

MEASURED in software VR: The Statue caught the sprint at 5:03 AM. Holding it in the beam for ten seconds, sneaking past it and pulling the sarcophagus open with the left grip got the guard to 6 AM. Both runs started Night 2 on a fresh trigger pull. [Play the route](FLOWS.md#from-the-repaired-case-to-dawn) or see the [side-by-side eye views](kit/mail/lead-1140-effigy.md#pictures).

This adds a repeatable test of the [existing game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985), not a deployment. The entry instruction goes past the left edge during the turn and returns before the squeeze. UNKNOWN: how many letters are lost on that turn, physical Quest performance, signed-out access today and the private preview revision.

R676: keep the R675 flashlight escape playable while fixing the sarcophagus entry instruction. Reproduce the turn in both eyes at 37781, 37801 and 37806, then compare a local H17-only placement trial with the installed game. Check the actual letters, not just board corners. Keep the Statue, the left grip and any raised tablet clear. Recheck the 199 to 201 mm pull, release, search, dawn, night report, fresh trigger and the sprint catch without changing the inputs or moving an enemy. Preserve the failed views. Use the current managed GPU instructions for new work without repeating the refused submission.

## Job 523: the turn into the upright sarcophagus

MEASURED in emulated VR on the [game build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088): The first letters of the left-grip instruction now stay in both eyes through the tested turn. The Statue still caught the sprint at 5:03 AM. The flashlight escape still reached 6 AM with three repairs and four hides. [Try the route](FLOWS.md#turning-to-the-upright-sarcophagus-in-vr) or see [the same turn before and after](kit/mail/lead-1141-casket.md#pictures).

The winning run kept the tablet down. The separate projection test cleared all 72 sampled tablet positions. Physical Quest performance, signed-out access today and the revision served by the private preview are UNKNOWN. No deployment or new movie.

R677: make the approaching Statue easier to see through the upright sarcophagus without revealing it through solid stone. Reuse the Night 1 escape, including the left pull, flashlight off, first clear view at 38085, search at 38116 and 38146, and patrol at 38836. Compare the actual per-eye opening with the projected head and exposed body. Separate real obstruction from contrast with matched diagnostic redraws. If the opening is at fault, test one local shape change that still reads as cover from outside. If lighting is at fault, test a local, physically plausible edge light instead. No x-ray effect, global lift, forced gaze, change to the hunt, speed or player route. Keep the entry text, grip and both endings as controls. Use the current managed GPU instructions for changed views, without repeating the prior refused submission.

## Job 524: the Statue outside the upright sarcophagus

MEASURED on the [same game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) in software VR. With the flashlight off, the first glimpse failed in both eyes even without the lining. Light on the pedestal raised contrast from 9/12 to 12/12 passing eye views without changing the Statue’s interior pixels. It also darkened one unrelated right-eye pixel, so it stays out of the game. [Play it from cover](FLOWS.md#looking-through-the-upright-sarcophagus-in-vr) or compare [the game and three experiments](kit/mail/lead-1142-brow.md#pictures).

The winning input still reaches dawn with three repairs and four hides. The sprint control still ends at the Statue catch. The display cone lit a moving Statue, so it cannot go in the game. No runtime edit, deployment, quality round or new movie. Physical Quest visibility and the served preview revision remain UNKNOWN.

R678: keep the original sarcophagus and move to the Antiquities case. At the end of the key turn the instruction covered 436 left-eye and 461 right-eye door pixels on both routes (R674, 35535 and 36135). Reproduce both, including the earlier 36091 pose. Test a case-only instruction position that clears the door, key, glove and tablet while keeping the text inside both eyes. Keep the door swing, release and fresh grip, quarter turn, timer, green signal and both endings. Compare matched views with each part removed before accepting a change. Leave the separate visibility failure open for the room pass, with no fourth lighting or lid experiment.

## Job 525: reading the case lock in VR

MEASURED in software Quest emulation, [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) versus a local trial. In the last two key views on both routes, the instruction hid 436 left-eye and 461 right-eye door pixels. Trial A hid zero in all 11 sampled case views. It still shares the original tablet problem: 17 of 44 projected positions intersect. Trial B cleared all 528 simulated moving positions; neither trial is installed. See [the nine views](kit/mail/lead-1143-vitrine.md#pictures) and [play instructions](FLOWS.md#reading-the-lock-while-turning-the-antiquities-key-in-vr).

The hand opens between the door and the key. The next squeeze gives no free work. The early attempt still ends in a Statue catch, and on the later one the player is still free after lowering Camera 2. Full endings are saved controls, not new trial recordings. No quality round, release or new film. Physical headset results and the private preview revision remain UNKNOWN.

R679: replay the later locker exit from the title with a real X press while J7 is active, not only after green. First record what the installed game actually does to the grip, work and prompt. Use the same inputs on an isolated build of B. Measure the camera picture, nine buttons, repair line, timer, door, gloves, key, signal and any visible Statue in each eye through lift and drop. Recheck the tablet-down catch and escape to dawn before an install. Reject a change to the game rules, movement, light or gaze. Keep the independent sarcophagus visibility item open for the room pass.

## Job 526: checking the cameras while turning the key

MEASURED in software Quest 3 emulation. Two X presses raised and lowered Camera 2 without dropping the key or changing the repair time. In the right eye the instruction crossed the feed and button 1, but not the repair list. The alternate placement B built twice and has not been played or installed. See [the controller sequence](FLOWS.md#checking-camera-2-without-letting-go-of-the-key), [results](kit/mail/lead-1144-lockstep.md#what-the-two-eyes-show) and [pictures](kit/mail/lead-1144-lockstep.md#pictures).

The extra camera check did not let go of the key, advance the repair for free or change the last repair time. The player was free at 604.25 s. That is not the end of the night. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) stayed unchanged. No new film, release or quality round. Physical headset results and the current private preview revision are UNKNOWN.

R680: verify space and the saved control first. Run the isolated B build from the title with the same two X presses. Compare all 19 stereo pairs, the separate door, key, gloves, lights, timer and tablet faces, the camera exposures and all rule updates. Reject any change to play, gaze, hunt or lighting. If clear, replay the catch and the escape to dawn with the tablet down. Require Film, smoke and client checks before installing anything.

## Job 527: room for the key countdown

MEASURED in software Quest 3 emulation. During the key turn in Antiquities, the trial kept the countdown below Camera 2 in both eyes. The installed instruction crossed button 1 in the right eye. The trial touched none of the nine buttons. See the [case test](FLOWS.md#checking-the-clearance-below-camera-2), [per-eye comparison](kit/mail/lead-1145-clearance.md#what-the-two-eyes-show) and [pictures](kit/mail/lead-1145-clearance.md#pictures).

The Statue caught the sprinting guard at 5:03 AM. Holding it in the flashlight beam, backing away and hiding in the upright sarcophagus led to dawn. Both reports matched the installed game. Both routes returned to the title and started Night 2. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) did not change. No deployment or new film. Physical headset results and the private preview revision are UNKNOWN.

R681: Keep both verified endings and the two X presses. Reuse the saved replays only if the executable code and assets still match. Check the five Film samples, browser startup and the game client in isolation. Rebuild only the three tested XR changes on the newest records commit. Compare both production packages with compileSuccessor, then run the gate before accepting the change on build. No deployment.

## Job 528: the case repair and the sprint to cover

MEASURED in software Quest 3 replays matched to the [installed build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179). The Antiquities key countdown now stays below the moving camera tablet on the tested VR route. Before the fix the words crossed button 1 in the right eye. They now leave all nine buttons and the camera image clear in both eyes. See [how to play it](FLOWS.md#checking-the-installed-case-fix-and-both-endings) and [pictures 1404–1407](kit/mail/lead-1146-keyway.md#pictures).

MEASURED on two separate runs with the tablet down during the repair: The Statue caught the sprinting guard at 5:03 AM. Backing away with the flashlight on the Statue and hiding in the upright sarcophagus led to 6:00 AM. Both runs returned to the title and started Night 2. The [first view in 1407](kit/mail/lead-1146-keyway.md#the-dark-catch) is dark before the deliberate cut to black. No deployment or new film. Physical Quest results and the private preview revision are UNKNOWN.

R682: Follow the sprint from the last stride through the Statue catch in Antiquities. Use both eyes before contact, during the flashlight flicker and after the beam returns. Compare the moving views with the Statue removed at the same poses. Check the head against the edge of the picture separately from its contrast. Keep the cut to black, the title report, the flashlight escape and the start of Night 2 as controls. Do not brighten the whole room or change the hunt to make the comparison pass.

## Job 529: what disappears on the last stride

MEASURED in the saved software Quest 3 views: on step 36405, the coat covers the rest of the Statue’s head. The whole-figure check still passes in both eyes. The dark frame in [1407](kit/mail/lead-1146-keyway.md#the-dark-catch) comes later, during the flashlight flicker. It is not the cut to black. See [how to play it](FLOWS.md#following-the-statue-through-the-last-stride) and [pictures 1408–1410](kit/mail/lead-1147-dusk.md#pictures).

MEASURED in [the two pose tests](kit/mail/lead-1147-dusk.md#two-running-poses): straightening earlier hurt the Armour hall rush. Straightening only as the guard crosses a shoulder exposed part of the head in Antiquities without changing the sampled Armour hall poses. One hand moved farther on the last running step. No change to the [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179) or deployment. UNKNOWN: how the second test looks in motion or feels on a headset.

R683: Compare the installed Statue with the shoulder test in moving stereo views on the same unlit sprint. Match the inputs, camera, timing and room. Remove only the pursuer for the comparison, then restore it. Check the exposed chin, the faster hand and the transition to the first flash. Keep the Armour hall rush, delayed exit, flashlight freeze, escape to dawn and Night 2 as controls. Do not change the hunt or force a player turn.

## Job 530: running past the Statue’s shoulder

MEASURED in software Quest 3 emulation: The shoulder turn brought the bottom of the Statue’s head back into both eyes on the last stride. Only a dim strip appeared, and both hands still jumped at the first flash. The test stays out of the game. [Picture 1412](kit/mail/lead-1148-sidestep.md#pictures) compares the last running step in both eyes. The enlarged view in 1413 holds the same crop through the first flash. [Try the sprint and the escape](FLOWS.md#comparing-the-shoulder-turn-in-antiquities) with the normal controls.

MEASURED: [the matched replays](kit/mail/lead-1148-sidestep.md#what-stayed-the-same) kept the controller input, clock, camera and empty aisle the same. The unlit sprint still lost at 5:03 AM. Holding the Statue in the beam and hiding in the upright sarcophagus still led to dawn in the saved control. Both outcomes returned to the title and started Night 2. No change to the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179) or deployment. UNKNOWN: readability and comfort on a physical headset.

R684: Test carrying the Statue’s last running arm pose into the first flash instead of dropping both wrists to a hanging position. Start with the installed run and compare the shoulder turn separately. Track both hands and the head through the flash, the dark interval and full reach. Reject a new obstruction, a loss of head visibility or a jump moved one tick later. Keep the folded catch under the low roof, the Armour hall rush, flashlight freeze, escape to dawn and Night 2 as controls. Do not change the hunt, the light or the player’s view.

## Job 531: the Statue’s hands at contact

MEASURED in software Quest 3 emulation: Keeping the Statue’s running arm swing reduced the jump at contact, but the body hid a different hand from each eye at the first flash. Neither test went into the game. [Picture 1414](kit/mail/lead-1149-wrist.md#pictures) compares the last stride and first flash. In 1415 one hand is hidden from both eyes on the next step. In 1416 the hands come back into view as the blank head fills the screen. [Try the sprint](FLOWS.md#following-the-hands-through-the-first-flash) with the normal controls.

MEASURED: [the replay](kit/mail/lead-1149-wrist.md#what-stayed-the-same) caught the guard at 5:03 AM after three repairs. In the saved escape the guard held the beam on the Statue, hid in the upright sarcophagus and reached dawn. Both endings started Night 2. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179) did not change. UNKNOWN: recognition at speed and physical Quest comfort.

R685: Try “Hold still” in the Great Hall. Start at the office and use the sticks to reach the keeper door of the wolf diorama, H16. Grip the pull and get inside during an ordinary hunt. Compare staying still with moving while the Statue passes the glass. Test stick input and headset motion separately. Check what the game actually detects, what each eye can see and whether the guard can get back out. Keep the catches as well as the escapes. Do not move the Statue, force the camera or change the hunt for the shot.

## Job 532: the wolf diorama in the Great Hall

MEASURED in software Quest 3 emulation: The Statue caught the guard inside the wolf diorama when the sprint started a quarter second later, and outside when the guard left ten seconds early. Holding the stick forward or leaning did not give away an unseen entry. [Play the route](FLOWS.md#hiding-behind-the-wolf-diorama-glass) with the normal sticks and left grip. Waiting for the Statue to walk back past the glass let the guard leave and walk two metres. That is an escape from the case, not a win at dawn.

MEASURED: [1417–1419](kit/mail/lead-1150-diorama.md#pictures) show the sprint, grip, search, return pass and three outcomes. The body fills the opening on the return pass but the head is lost above it. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179) did not change. UNKNOWN: recognition at speed, headset comfort and signed-out Quest access.

R686: Try raising just the upper edge of the VR opening inside the wolf diorama. Compare the same search and return pass in both eyes, standing still and leaning. Check the real glass, the view up and to each side, the grip instructions, safety fade, both catches and the return to the hall. Keep the other hiding places, desktop view, guard height, camera, lighting and hunt unchanged. Do not remove the whole lining or turn the guard for the shot.

## Job 533: watching the Statue come back

MEASURED in software Quest 3 emulation: Raising just the top of the wolf diorama’s VR opening brought the Statue stand-in’s head back into view on the return pass, both standing and leaning. It did not change when the Statue spotted or caught the guard. [Try the return pass](FLOWS.md#watching-the-statue-double-back-past-the-glass) with the flashlight off. The guard can leave after the search, but going early still leads to a catch in the hall.

MEASURED: [1420–1422](kit/mail/lead-1151-skylip.md#pictures) compare both eyes on the same step and show the search, patrol and exit in [the installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/c7a7112e278e9705c4d9ccc1450e008ed7f2ec51). At 84 seconds the head appears against the case, but the whole figure is still faint. The entry words are clipped and the exit instruction drops out of sight during the lean. UNKNOWN: recognition in motion, physical Quest comfort and signed-out access.

R687: Fix the clipped grip instructions at the wolf diorama. Check the running approach, entry squeeze, 18 cm lean and return to centre in both eyes. Keep the text off the Statue, the keeper pull and the hands. Keep the new view, safety fade, hunt and grip timing. Leave the other hiding places alone.

## Job 534: getting in and out of the wolf diorama

MEASURED in Quest 3 emulation: The grip instructions now fit both eyes when you turn to enter the wolf diorama and when you lean 18 cm toward the glass. The Statue still sees a late entry and catches an early exit. [Try the grip](FLOWS.md#finding-the-grip-as-you-turn-and-lean) with the tablet down. The view through the glass has not moved. The words fit under the glass, close to the lower edge when you lean.

MEASURED: [1423–1425](kit/mail/lead-1152-sill.md#pictures) compare the old and [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) at the same entry and lean, then show the return to centre and exit grip. UNKNOWN: reading in motion on a physical headset and signed-out Quest access. The Statue is still faint on the way back and absent at the start of the inside catch.

R688: Follow the motion sensor alert from the Great Hall to the Armour hall on seed 9. Continue the successful night from step 5425 with the light off. Check the tablet, compare a sprint with a quieter approach, and try the keypad by hand. Record where the guard is seen, caught or able to get clear. Keep the two catches at the wolf case as controls.

## Job 535: the cost of checking a repair

MEASURED on the [unchanged game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in Quest 3 emulation: After the motion sensor turned green, checking the tablet for one second brought the Statue back. It caught the guard outside the locked sentry box at 117.5 s. With the same movement and the tablet down, the Statue gave up at 119.5 s and the guard was still free at 121 s. The box never opened. The escape was a break in the pursuit, not a win at dawn. [Try the route](FLOWS.md#running-from-the-wolf-case-to-the-keypad) and compare [1426–1428](kit/mail/lead-1153-crossing.md#pictures).

MEASURED: the [sentry box test](kit/mail/lead-1153-crossing.md#behind-the-oak) distinguishes a head outside the view from a head hidden by the oak. At ticks 12 and 22 the Statue made no difference to either eye even though the head projected inside both. By tick 42 the close-up was in front. No fix installed. UNKNOWN: first visible tick between those samples, recognition in motion, physical Quest behaviour and signed-out access.

R689: Test a constrained path for the Statue’s lunge outside the padlocked sentry box. Use the recorded contact at step 7051, keep the player and both eyes fixed to the original tracking, and test the approach against the actual oak. Preserve the late close-up, the cut to black, the other catches and the escape. No transparent wood, teleport, extra light, change to contact or free escape.

## Job 536: the Statue outside the locked box

MEASURED in software Quest 3 emulation: [what the guard actually sees](FLOWS.md#facing-the-padlocked-sentry-box). The Statue came into view sooner in both eyes, but its head crossed the oak and pulled back before the close-up. I kept the test and left the playable game unchanged. Compare [the installed view and the test](kit/mail/lead-1154-gable.md#pictures) at the same instant. The original [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) still loses the first part of this catch behind the front of the box.

The [test recipe](kit/mail/lead-1154-gable.md#repeat-the-check) builds the rejected path in memory. The four routes retain the same controller inputs up to contact. No production source, movement, camera, lighting, sound, cover or catch rule changed. UNKNOWN: recognition at speed, comfort on a real headset and the final character's silhouette.

R690: Continue the tablet-down escape on seed 9 from step 7261 at 121 s. The motion sensor is fixed and the guard is outside the padlocked sentry box. Use the sticks to reach an available hiding spot and try the grip by hand. Compare a sprint with a quieter approach, keeping a catch if one happens. Verify the original route first, then record what reaches both eyes and the next alert or pursuit. No teleport, unlocked box, free escape or change to the rules.

## Job 537: inside the tent or still in the aisle

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in software Quest 3 emulation: [follow the stick route](FLOWS.md#from-the-padlocked-box-to-the-campaign-tent). The sprint and the quiet approach both got the guard inside the campaign tent. Stopping the hand 2 mm earlier left the guard outside. The Statue caught that guard at 303.75 s. In the last run the player stopped facing the tent, with the Statue behind both eyes. It was not an invisible enemy straight ahead.

Compare [the three paired pictures](kit/mail/lead-1155-awning.md#pictures) and [the same instants](kit/mail/lead-1155-awning.md#what-the-guard-could-see). The padlock warning still extends off both eye images at one sampled turn. The grip, the phone alert, the patrol and the catch are now [repeatable tests](kit/mail/lead-1155-awning.md#repeat-the-check). No game source or release changed. UNKNOWN: headset recognition, performance and comfort.

R691: Follow the Staff room phone alert on seed 9. Replay the successful sprint to the campaign tent through step 16306 at 271.75 s, when the tablet is down again. Use the left grip to leave. Compare going now with waiting for the Statue to pass. Use the sticks, try the phone by hand if reached and keep any catch. Record both eyes, the alert and the outcome. No teleport, extra protection, forced turn or change to the rules.

## Job 538: leaving the tent for the Staff room

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in software Quest 3 emulation. Only the immediate exit got the guard to the Staff room phone. The Lamplighter caught the guard with 2.25 of 4 seconds credited. After the two longer waits, the Statue caught the guard outside the tent and in the Great Hall. All three started at the title. The [player guide](FLOWS.md#leaving-the-campaign-tent-for-the-staff-room-phone) follows the same left-hand slide and stick route.

The [last live countdown](kit/mail/lead-1156-bellwire.md#the-last-quarter-second) showed 2.0 s left. The next rule update credited a quarter-second and ended the run at 299 s. Compare [what each eye showed](kit/mail/lead-1156-bellwire.md#what-reached-each-eye), [the three pictures](kit/mail/lead-1156-bellwire.md#pictures) and [the repeatable checks](kit/mail/lead-1156-bellwire.md#repeat-the-check). No game source, level, difficulty or deployment changed. UNKNOWN: recognition, comfort and performance in a headset.

R692: Use the immediate left-hand exit on seed 9. Try a shorter stick route to the Staff room, using strafes instead of stopping to turn. Keep the same handset motion and the original run for comparison. Check for a full four seconds, green signal and cleared phone alert on the tablet. Keep the actual chases and both eye views, including any catch. No teleport, changed clocks, patrol edits or free repair.

## Job 539: the phone goes green before the catch

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in software Quest 3 emulation. Skipping four stops to turn got the guard to the phone four seconds earlier. Both runs finished the repair at 296.75 s, cleared the tablet alert and ended in a Lamplighter catch at 299 s. Use the [stick route](FLOWS.md#reaching-the-phone-without-stopping-at-every-turn) to try it. Neither run changed the room, the handset, the rules or the patrol.

[Compare the original repair and the new one](kit/mail/lead-1157-switchback.md#the-last-quarter-second). Facing the phone left the Lamplighter outside the final view. Turning left put the stand-in in both eyes before contact. See [both views of the chase](kit/mail/lead-1157-switchback.md#what-the-guard-could-see), [the three pictures](kit/mail/lead-1157-switchback.md#pictures) and [the checks](kit/mail/lead-1157-switchback.md#repeat-the-check). UNKNOWN: physical headset performance or comfort, and whether a player would have time to react.

R693: On seed 9, replay the immediate left-hand exit and the quicker stick route through the first green signal at step 17806. Run for the Staff room locker H6 instead of standing at the phone. Compare leaving at once with checking the tablet first. Use the actual grip and door. Keep both eyes, any catch, and the view of the search if the guard gets inside. No forced hiding, altered clocks, flashlight assistance or patrol changes.

## Job 540: the sprint to the Staff locker

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in software Quest 3 emulation. Leaving as soon as the phone went green got the guard inside the Staff locker at 300 seconds. Checking Camera 1 first ended in a Lamplighter catch at 300.75 seconds, while the guard was still getting in. Try the [stick turn and left-hand pull](FLOWS.md#running-to-the-staff-locker-after-the-phone-repair). The two visits began at the title and used the same seed, handset motion, sprint and grip.

MEASURED: waiting the same time with the tablet down produced the same hunt at 298.5 s and the same catch during entry at 300.75 s. The recorded Lamplighter state matched on every rules update. On this route the delay alone was enough. See [the patrol from H6](kit/mail/lead-1158-bolt.md#the-view-from-inside), [the catch](kit/mail/lead-1158-bolt.md#the-second-run), [the three pictures](kit/mail/lead-1158-bolt.md#pictures) and [the checks](kit/mail/lead-1158-bolt.md#repeat-the-check). UNKNOWN: physical headset comfort, performance and whether a player could repeat the timing on the first try.

R694: Reproduce the late Staff locker catch on seed 9. At 12 steps after contact the bulb projects inside both eyes but the Lamplighter contributes no pixels. Sample every step to 22. Isolate the door, locker lining and entry fade one at a time at the same poses. If an opaque part hides the lunge after it has come into view, test a local fix against the immediate escape and the later catch. Keep the door solid in play, the grip, clocks, lighting and patrols unchanged. Then continue the surviving route: check the tablet from hiding, wait for the next alarm and use the left grip to push out.

## Job 541: the locker hides the start of the lunge

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in software Quest 3 emulation. The fixed steel hid the Lamplighter from both eyes 12 steps after contact. The entry fade was gone by +17. The first model pixels appeared at +11 / +15 (left / right). At +22 the model affected 227,080 / 223,767 pixels (left / right). The [side approach](kit/mail/lead-1159-wick.md#why-the-trial-stays-out) brought the head around sooner but still crossed the steel. I left the game unchanged.

MEASURED separately with the [controller route](FLOWS.md#checking-the-tablet-inside-the-staff-locker). Checking the tablet at 330 seconds ended in a catch at 333.75. Waiting until 335 let the guard stay hidden through the Paintings alarm and push out with the left grip at 508.75 seconds. See [the eye comparison](kit/mail/lead-1159-wick.md#the-steel), [the two pictures](kit/mail/lead-1159-wick.md#pictures) and [the tablet timing](kit/mail/lead-1159-wick.md#the-tablet-in-hiding). UNKNOWN: readability during the later tablet checks and comfort on a physical headset.

R695: Follow the surviving seed 9 route from the title in both emulated eyes. Compare the tablet check at 330 seconds with the one at 335. On the later run, check the Paintings window alert, grip, push, fade and first free step against the controller replay. Then take the sticks toward Paintings and try the third repair. Keep the locker opaque and the lunge issue open.

## Job 542: a sprint to the last repair

MEASURED from the title on seed 9 in software Quest 3 emulation on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98). The guard checked the tablet at 330 seconds and the Lamplighter caught him in the Staff locker at 333.75. Checking at 335 instead left him hidden until the window alarm. After one left-hand push he ran 57.217 m to Paintings, shut the window and turned the latch. The third repair registered at 528 seconds. The game was still running at 528.5 seconds. No runtime changes.

See the [input guide](FLOWS.md#from-the-staff-locker-to-the-paintings-window), [timing comparison](kit/mail/lead-1160-transom.md#five-seconds-in-the-locker), [tablet visibility](kit/mail/lead-1160-transom.md#what-the-guard-can-see) and [three pictures](kit/mail/lead-1160-transom.md#pictures). With the head level, both eyes showed the [green light](kit/mail/lead-1160-transom.md#the-green-light). Looking 18 degrees up put it below both eyes. Separate controller replays: walking reached green at 542.25 s, sneaking ended in a Listener catch at 523 s. Neither is a new eye recording. UNKNOWN: physical Quest performance and survival after the latch.

R696: Start again at the title on seed 9. Repeat the sprint through the third repair at 528 seconds. Turn from the window and use the sticks and a real grip to reach cover in Paintings. Compare a sprint with a quieter approach. Keep the actual catches, check the cleared tablet and try to survive to dawn. Record both eyes and check the night report if reached. No forced hiding, skipped time, moved hunters or change to the locker.

## Job 543: two endings at the Paintings curtain

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) in software Quest 3 emulation, from separate title starts on seed 9. The Listener caught the guard a quarter second into the curtain entry after a sprint. On the same route at half stick tilt, the guard hid, watched the Statue pass and survived to 6 AM with all three repairs complete. Both reports counted all three repairs. A fresh trigger press started Night 2 in the Security office after each ending.

Follow the [player route](FLOWS.md#from-the-window-to-the-curtained-alcove). See [the two endings](kit/mail/lead-1161-recess.md#two-endings), [what the guard could see](kit/mail/lead-1161-recess.md#what-reached-each-eye) and [the three pictures](kit/mail/lead-1161-recess.md#pictures). The 199 mm pull and full movement with an open glove did not put the guard in hiding. Those were separate controller replays, not pictures from a headset. No change to the game or the Staff locker.

R697: Replay the two seed 9 crossings. Capture the H19 entry prompt at 120° and 165° in each eye and test a local placement fix. Separately redraw the raised tablet at step 33,060 with just the exit grip omitted to identify the obstruction. Keep the working grip, player path, hunters, locker, timing, real catch and dawn. Do not hide enemies to make words fit.

## Job 544: turning to the Paintings curtain

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1e854eafdfff9493405734b11526b93b6301da33) in software Quest 3 emulation. The gallery curtain instruction stayed inside both eyes on the sprint and at half stick tilt, including the 120° and 165° turns. No change to the grip, path or hunters. Sprinting still led to a Listener catch while entering. At half tilt the guard hid and reached 6 AM with all three repairs complete.

Follow the [player route](FLOWS.md#looking-back-at-the-gallery-curtain). See [the turn](kit/mail/lead-1162-valance.md#the-turn), [the tablet](kit/mail/lead-1162-valance.md#the-tablet-from-hiding) and [the pictures](kit/mail/lead-1162-valance.md#pictures). The paused comparison without the grip is not a playable view. The live exit grip still covers part of the repair text in both eyes.

R698: Keep the gallery exit grip visible and usable. Test a local way to clear the tablet repair line at 33,060 in both eyes. Preserve the exposed handle below the tablet. Follow the tablet up and down and try the grip with each hand. Keep the entry fix, the view of passing hunters, the real sprint catch and the escape to dawn. Reject a change that just removes the grip, moves the hand or hides an enemy.

## Job 545: reading the tablet behind the gallery curtain

MEASURED in an isolated trial against the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1e854eafdfff9493405734b11526b93b6301da33) in software Quest 3 emulation. The trial cleared the repair line in both eyes, but it cut off the exit grip before the tablet appeared. Rejected. The playable game is unchanged. The entry prompt still fits. Sprinting still got the guard caught by the Listener during entry. The quiet route still reached dawn with three repairs.

Follow the [player route](FLOWS.md#reading-the-tablet-behind-the-gallery-curtain). See [both eyes](kit/mail/lead-1163-bezel.md#the-repair-line), [the hand tests](kit/mail/lead-1163-bezel.md#leaving-by-hand) and [the pictures](kit/mail/lead-1163-bezel.md#pictures). The synthetic controllers tested the exit request separately. Neither full run left the alcove by hand.

R699: Repeat the gallery test with identical draws and camera refreshes on both sides. Mask the grip only where the tablet is visible, not wherever its geometry writes depth. Test the first lift at 33,001 and the drop at 33,061 as well as the raised tablet. Keep the hand controls, entry prompt, hunters and both endings. Check the draw order in src/xr/hands.js and src/xr/way.js. If it still fails, retain the original and continue the escape route.

## Job 546: the exit handle and the gallery tablet

MEASURED in software Quest 3 emulation on the [tested version](https://github.com/BrandonChurch93/Horror-VR-Game/commit/933167144a3909b6841ef2a3b845c1bd70e465ed). The gallery exit handle no longer crosses the repair message in the two tested eyes. The full handle stays in view on the first lift and returns when the tablet is down. Restoring the old grip now restores the entire old frame, including Camera 1. The sprint ended in the Listener catch during entry. The guard who crossed quietly reached dawn after watching the Statue pass.

Follow the [player route](FLOWS.md#checking-the-gallery-grip-as-the-tablet-moves). See [the matched cameras](kit/mail/lead-1164-aperture.md#matched-cameras), [both hands](kit/mail/lead-1164-aperture.md#leaving-by-hand) and [both eyes](kit/mail/lead-1164-aperture.md#pictures). No new public deployment or physical headset test.

R700: Continue the quiet gallery night after the tablet drops. Try leaving the curtain by hand with the Statue still approaching and again after it passes. Keep the slide, stick route and player view matched. Check what both eyes see at the grip, the first free steps and the closest approach. Keep the real controls and report any catch, including one during the fade. Do not move the guard or the Statue to stage a result.

## Job 547: the Statue at the gallery curtain

MEASURED in software Quest 3 emulation on the [tested version](https://github.com/BrandonChurch93/Horror-VR-Game/commit/933167144a3909b6841ef2a3b845c1bd70e465ed). The Statue caught the guard on the first step out at 632.25 s, while the view was almost black. Leaving four seconds later allowed a six-metre sprint, but the Statue caught the guard from behind one second after stopping. After five more seconds in hiding, the guard was still free one second after the same sprint. That is the end of the comparison, not dawn.

Follow the [player route](FLOWS.md#slipping-past-the-statue-in-paintings). See [the first contact](kit/mail/lead-1165-parting.md#the-first-catch-under-the-exit-fade), [the separate catch from behind](kit/mail/lead-1165-parting.md#what-the-guard-sees) and [both eyes](kit/mail/lead-1165-parting.md#pictures). No game change, public deployment or physical headset test.

R701: Test a narrow VR fix for the Statue catch on the first free step out of the Paintings curtain. Remove only the remaining H19 exit fade on that catch. Preserve black during the move, height and seat changes, other cuts, body protection and final black. Replay the same three nights against R700. Keep the guard, hunter, controls, timing and darkness level unchanged. Reject the change if it exposes the move or changes an ordinary exit.

## Job 548: the first flash at the curtain

MEASURED in Quest 3 software emulation on the [tested game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). The Statue is visible in both eyes the instant it catches the guard outside the Paintings curtain. The catch still happens at 632.25 seconds. The move out of cover stays black, and images from both later departures are unchanged. The fix affects only this VR exit. The game still uses a stand-in for the Statue.

Follow the [player route](FLOWS.md#seeing-the-statue-at-the-gallery-exit). Compare [first contact](kit/mail/lead-1166-unveil.md#the-first-flash), [the three exits](kit/mail/lead-1166-unveil.md#the-three-exits) and [both eyes](kit/mail/lead-1166-unveil.md#pictures). No new deployment or physical headset test.

R702: Continue the longer wait from the title on Night 1, seed 9, through the six-metre sprint and stop at 38,626. Try to reach the Lobby doors before dawn using the sticks. Compare running on with slipping into cover when the next hunter approaches. Check what the guard can actually see when looking back, and follow each outcome to the night report. No teleport, staged hunter or rule change.

## Job 549: reaching the doors is not enough

MEASURED in software Quest 3 emulation on the [tested game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). The Statue caught the unlit sprint at 652.25 seconds. With one flashlight press the guard reached the chained Lobby doors at 653.5 seconds, then got caught at 654. Keeping the beam on the Statue and pulling the office locker open with the left hand led to dawn with all three repairs done.

Try the [stick route](FLOWS.md#running-from-paintings-to-the-front-doors). The [two Lobby catches](kit/mail/lead-1167-homeward.md#looking-back) differ by one flashlight press. The [office route](kit/mail/lead-1167-homeward.md#the-locker-pull) changes the path and the aim as well. The [pictures](kit/mail/lead-1167-homeward.md#pictures) show live stereo views. No client change or new public release.

R703: Turn off the flashlight on reaching the office locker at step 39,352 instead of 39,528. Replay the same left-hand pull from the title and follow the Statue catch through the night report in both eyes. Check whether the entry fade or the locker front hides the first lunge. If a stale fade is responsible, fix just that handoff. Keep the move into cover black, preserve the later win and do not change the hunt, brightness or player controls.

## Job 550: a catch at the back of the office locker

MEASURED in software Quest 3 emulation on the [tested game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). With the same run and left-hand pull, switching the flashlight off on arrival let the Statue catch the guard in the office locker at 5:29 AM. Keeping it aimed back for another 2.93 seconds led to dawn with all three repairs done.

Follow the [two timings](FLOWS.md#switching-off-at-the-office-locker) from the title. On the early run the guard became hidden and caught together. The [normal turn toward the opening](kit/mail/lead-1168-latched.md#where-the-guard-faced) did not run. The [stereo comparison](kit/mail/lead-1168-latched.md#pictures) shows the wall still hiding the Statue after the fade. Removing the wall was a diagnostic redraw only. No change to play or the hosted build.

R704: Test the missing turn on the first hidden step when the Statue catches the guard at that same instant. Use the normal locker exit direction under the existing blackout, not a turn toward the hunter. Keep the head and wrist free during play. Compare both eyes, solid surfaces and head clearance through the lunge. Preserve the later win, disabled turns, other catches and Night 2. Keep the trial out if it reveals the Statue through steel or plaster.

## Job 551: looking out of the office locker

MEASURED in Quest 3 emulation on the [tested game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f) and a separate turn test. The normal turn showed the Statue through the shut steel door in both eyes. Its head came within 89.278 mm of the midpoint between the eyes, short of the 110 mm minimum. The later flashlight switch still led to dawn with all three repairs done.

Follow the [locker check](FLOWS.md#checking-the-locker-turn). The [comparison](kit/mail/lead-1169-faceout.md#pictures) includes both eyes at the same instant and a separate winning hide. The test turns toward the usual exit, not toward a hunter. See [the surface test](kit/mail/lead-1169-faceout.md#the-solid-surfaces) before using this camera direction. No change to play or to the hosted build.

R705: Test a separate, solid middle door on the office locker. Keep the fixed frame, top rail, adjacent steel and plaster in place. Check the full swing against the guard and the Statue, then check the approach and lunge through the real opening in both eyes with at least 110 mm clearance. Do this in isolation before changing play. Do not hide surfaces, point the headset at the hunter or steer the player's wrist. Preserve the same pull, the later win, disabled turns, other catches and Night 2.

## Job 552: a solid middle door in the Security office

MEASURED in Quest 3 emulation on an isolated variant of the [tested game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). Both eyes first had a sampled line of sight through the opening to the Statue's head at +17 steps (0.28 s). The early views still failed the contrast test, the Statue's palms cut into its own head and the guard's gloves crossed the fixed locker frame.

Use the [two timings](FLOWS.md#watching-the-locker-door-during-a-catch). [Picture 1476](kit/mail/lead-1170-pintle.md#pictures) shows two experiments, not a change to the live game. The lower pair uses a real opening and a different reach. The [surface and glove checks](kit/mail/lead-1170-pintle.md#where-the-hands-go) explain what still fails. Keep this trial out of play.

R706: Take the winning route back to the office locker from the title on Night 1, seed 9. Keep the later flashlight switch. Instead of waiting in cover until dawn, push out with a fresh grip and try to reach the chained Lobby doors on foot before six. Compare an earlier and a later exit. Look back during the run without steering the headset for the player. Check the actual view in both eyes, the last free step before the outcome, the night report and a fresh Night 2. No staged hunter, teleport, rule, light or catch change. Leave the locker pose experiments out.

## Job 553: a quarter second at the locker

MEASURED in Quest 3 emulation on the [tested game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). A quarter second in the office locker changed the ending. Both runs covered 11 m to the chained front doors. On the early run the Listener caught the guard there at 5:59 AM. On the later one the chain fell at six. Both reports counted all three repairs. At the title a new trigger pull started Night 2 in the office on both runs.

Use the [play guide](FLOWS.md#racing-the-listener-to-the-front-doors). [Pictures 1479–1481](kit/mail/lead-1171-breakaway.md#pictures) show the push, the sprint, the look back, the lunge and the win. The [hearing check](kit/mail/lead-1171-breakaway.md#why-the-hunt-started) compares the same footsteps at two different points in the patrol. The final view of the front doors alone is not proof of arrival. Both players got there on foot before either ending began.

R707: Make the falling chain and the 6 AM message readable together in VR. Reuse the later exit from the title. Compare both eyes with and without just the closing panel at the same instant, then try a separate placement for that panel only. Check the whole drop, a natural head turn, the chained ending with a fault left, the early Listener catch and a fresh Night 2. Keep the words, timing, title, desktop view, rules and player control unchanged. Install only if the chain clears the board and the text still fits both eyes.

## Job 554: the chain and the closing message

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f) in Quest 3 emulation and separate panel tests. The 6 AM panel dimmed every visible chain pixel when the words first appeared. A smaller backing left the chain clear in both eyes at all 17 sampled moments with the words up. This was a layout test, not a change to the playable game. [Pictures 1482–1484](kit/mail/lead-1172-daylight.md#pictures) separate the live views from the diagnostic redraws.

Use the [play guide](FLOWS.md#watching-the-chain-fall-at-six) and the [missed-latch inputs](tools/lib/daylight-latch.mjs). A five-step early release leaves the window shut but not latched. The body replay ends in a Listener catch on the way out, or a loss at dawn if the player stays hidden. The still chain in 1484 is from the winning night before the drop, not that loss.

R708: Test the compact 6 AM panel in a separate copy of the full game. Start from the title for the three-repair win and the genuine two-repair loss behind the Paintings curtain. Follow the lock down and turn the head, checking both eyes, the chain, message, fade, report and a fresh Night 2. Replay the early Listener catch. Keep desktop, title, wording, timing, controls and rules unchanged. Install only if the new live views pass. Do not install the raised full panel.

## Job 555: the lock at six

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) in Quest 3 emulation. The VR message at six no longer dims the chain in either eye on the two tested endings. After three repairs the lock fell. After an early release at the window the guard survived behind the curtain, but the doors stayed chained. The earlier sprint still ended in a Listener catch at 5:59 AM. [Pictures 1485–1487](kit/mail/lead-1173-sunrise.md#pictures) show the old and new views at the same instant, the falling lock and a recorded loss.

Use the [play guide](FLOWS.md#checking-both-endings-at-the-front-doors) to try all three outcomes. The closing panel left the chain untouched in all 84 sampled eye views with the message up. The game returned to the title and waited for a fresh trigger after each ending. No public release. Hardware performance and signed-out access remain UNKNOWN.

R709: Check whether the guard can actually see the Listener when looking back from the doors on the later sprint. Start with the seven recorded looks and the earlier hunt as a control. Trace both eyes to the moving figure, distinguish an off-screen or blocked view from poor contrast, and show the closest unobstructed comparison if one exists. Keep the route, patrol, darkness, movement, catch and new dawn panel fixed. Do not brighten the room to compensate for a wall.

## Job 556: looking back from the doors

MEASURED in the [paired emulated VR recordings](kit/mail/lead-1174-farwatch.md#pictures). On the later sprint the urn pedestal blocked the Listener’s head in both eyes on all seven looks back. Only a sliver of body and legs showed in the first three. On the earlier sprint it rounded the seat and closed to 1.87 m in clear view before the catch. The first three distant glimpses did not meet the contrast test. No brightness change or alteration to the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87).

Use the [play guide](FLOWS.md#looking-back-from-the-chained-doors) to try the two departures. The [measurements](kit/mail/lead-1174-farwatch.md#what-blocked-the-view) cover only these poses of the stand-in. Actual headset readability, signed-out access and the deployed revision remain UNKNOWN.

R710: Replace the generic jar at N22 in Antiquities with a two-handled amphora and matching broken pieces for the shatter in T7. Keep the stand, floor height for the pieces, other jars, movement, patrol, lighting and rules unchanged. Compare walking into it with sneaking past it, then check the Listener’s response and the run to the sarcophagus. Test in isolation before installing.

## Job 557: the break in Antiquities

MEASURED: [The new two-handled amphora](kit/mail/lead-1175-vessel.md#pictures) is an isolated test for the shatter in T7. Walking into the trial amphora broke it and drew the Listener. Sneaking past left it standing without a hunt. Both routes reached the sarcophagus. All five replay outcomes matched the original jar. The three pictures use a test light. They are not screenshots from a headset or a change to the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87).

The [play guide](FLOWS.md#the-two-handled-amphora-test) separates a walk, a sneak and a sprint after impact. On the sprint, a 204 mm pull missed and a 205 mm pull got the guard inside. See [the exact inputs and checks](kit/mail/lead-1175-vessel.md#repeat-the-check) before changing the prop. Signed-out access, the hosted revision and hardware results remain UNKNOWN.

R711: Make the break at N22 read in motion instead of jumping from an intact pot to settled pieces. Test in isolation. Keep the same impact, noise, Listener response, hiding inputs, other objects and level 3 lighting. Check the approach, break and settling in both eyes under the game lights before installing anything. If the browser reserve is unavailable, work on the motion and clearance checks separately.

## Job 558: looking back at the break in Antiquities

MEASURED: The amphora breaks into 12 moving pieces in the isolated test. The Listener starts hunting before the first piece lands. Looking back while walking kept the landing in view and still got the guard into the sarcophagus. The five original routes kept their outcomes. The [pictures](kit/mail/lead-1176-splinter.md#pictures) show the model under a work light. The [playable version](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) still uses the plain jar.

The [play guide](FLOWS.md#looking-back-at-the-break) describes the walking, look-back and quiet passes. The turn belongs to a separate controller recording. The game never takes over the player's view for this effect. See [the paired replay](kit/mail/lead-1176-splinter.md#repeat-the-check) before changing the trial.

R712: Check the moving N22 amphora under the actual level 3 museum lights in isolation. Compare the original and the trial in both eyes on approach, at impact, during the look back and after landing. Keep the five original routes, grip inputs, stick movement, other props, light settings and Listener timing. Do not install on the strength of work-light pictures. If the browser reserve is still unavailable, prepare and verify the isolated game-light replay inputs, then continue independent rough build work.

## Job 559: a glance back in the dark

MEASURED: The walk broke the amphora and started the Listener hunt. Sneaking left it whole. At 450 ms, both eyes registered three of the twelve pieces on the ordinary walk and all twelve on a look back. The five original routes kept their outcomes. See the [three pictures](kit/mail/lead-1177-glaze.md#pictures) and the [inputs and checks](kit/mail/lead-1177-glaze.md#repeat-the-check). These are emulated VR views from the two local game versions. The [playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) still has the original jar.

Keep the original jar for now. At normal brightness the ceramic is hard to distinguish from the floor. In the brightened views the pieces spread too evenly around the stand. The [play guide](FLOWS.md#the-break-with-the-flashlight-off) includes the walk, the quiet crossing and the reset from the title. Keep the true moving view separate from the paused tests.

R713: Keep the amphora isolated. Try a lighter exposed clay edge and an uneven break that follows the impact instead of opening in a ring. Compare both eyes at normal brightness in level 3 darkness, with the flashlight off and then aimed at the stand. Check the shadow, first contact, clearance, landing, quiet pass, hunt, hide and next-night reset. Keep stick movement, head control, the room, other props and gameplay unchanged. If the trial still fails, leave the original jar in play, log the fault and move on with the rough game.

## Job 560: the flashlight follows the break

MEASURED: The revised amphora scatters farther along the knock. The flashlight picks out the broken edges, but the pieces still open like petals and nearly disappear in the dark. All five controller routes kept their outcomes. The [comparison pictures](kit/mail/lead-1178-terracotta.md#pictures) are a work-light study and two estimates of the museum lighting, not game captures.

Keep the original jar in the playable build. Retain the experiment for the later art pass. See the [play guide](FLOWS.md#following-the-break-with-the-flashlight) and [repeatable checks](kit/mail/lead-1178-terracotta.md#repeat-the-check).

R714: Test T5, the empty crate in the Loading dock, on the installed game. Travel from the office with the sticks. Look into the tallest open crate, follow the Lamplighter behind the van and try the grip to hide underneath. Compare a dark approach with a light or a later entry. Check what each eye can see, what the lamp detects and whether the guard survives. Do not aim the player's head, teleport the guard or move an enemy for the shot.

## Job 561: a chase around the delivery van

MEASURED in emulated VR: The guard reached the same van grip on both runs. With the flashlight off, the guard hid at 59 s and the Lamplighter gave up at 66.25 s. Switching it on at the start of the sprint led to a catch at 57.75 s, before the guard got under the van. The [two routes](FLOWS.md#the-empty-crate-and-the-van) differ by one trigger press. The van cut off direct sight, but the hunter could still follow the flashlight's glow.

Keep the chase rules and the van as they are. Test the interrupted entry separately: the view drops while the guard is still outside, and the bulb goes below the floor during the lunge. See the [paired views](kit/mail/lead-1179-amber.md#pictures), [sight rules](kit/mail/lead-1179-amber.md#what-the-lamplighter-detects) and [replay instructions](kit/mail/lead-1179-amber.md#repeat-the-check).

R715: In isolation, test keeping the player's existing height when the Lamplighter catches the guard on the very first step into H2, still outside the van. Compare both eyes from the last free step through the cut to black. Preserve head control, the roof and floor guards, the entire dark escape, later entries, other hides, other catches and all rule timings. Reject the change if it reveals a height jump, unsafe clearance or a new obstruction.

## Job 562: the Lamplighter at the van edge

MEASURED in emulated VR: Keeping the crouched view at 1 m removed the 0.70 m drop and the entry blackout. The Lamplighter still caught the guard at 57.75 s. With the flashlight off, all 25 saved stereo views matched the installed game. At 0.20 s the van newly covered 1,035 left and 846 right head samples in the depth model. Of those, 598 and 646 also lost a strong response when the figure was removed in the saved comparisons.

Rejected the height change. The van hid part of the Lamplighter’s head in both eyes, and the bulb still dipped through the floor. See [the route](FLOWS.md#catch-at-the-van-edge), [the pictures](kit/mail/lead-1180-quay.md#pictures), [the clearances](kit/mail/lead-1180-quay.md#head-control-and-clearance) and [repeat instructions](kit/mail/lead-1180-quay.md#repeat-the-check).

R716: Test the Lamplighter’s lunge at the interrupted H2 entry in isolation. Keep the guard at the existing crouch with head control. Check the path of the head and neck against the van sill and the whole bulb against the floor before rendering. Preserve both eye guards, the van, the dark escape, other entries and catches, and all rule timings. No camera steering, teleport or erased scenery. Reject new obstruction or clipping. Count the height-only trial as the first attempt against the three-try limit.

## Job 563: keeping the Lamplighter clear of the van

MEASURED in emulated VR: The Lamplighter caught the guard at 57.75 s without pulling the view down under the van. At 1.40 s after contact, both eyes still showed the bulb and open mouth. All 25 flashlight-off stereo views matched the installed game. MEASURED in the movement model: the Lamplighter crossed the van in 365 of 2,352 poses across eight of 28 inputs, including a 15° downward change in pitch. The 4 cm forward offset cleared it. At 6 cm the first crossing was the upper neck at +9. At 10 cm it was the head at +5, and at 20 cm an arm at +1. No tested input crossed a lens plane or the floor, fell short of the midpoint rule or triggered the protective fade.

Rejected attempt two of three. In the movement model, a 6 cm forward lean put the neck through the van. Even in the recorded crouch, the modeled stalk crossed the jaw. The playable build is unchanged. See [the route](FLOWS.md#following-the-lamp-past-the-sill), [the pictures](kit/mail/lead-1181-outrigger.md#pictures), [head movement tests](kit/mail/lead-1181-outrigger.md#when-the-player-moves) and [repeat instructions](kit/mail/lead-1181-outrigger.md#repeat-the-check).

R717: Make the third and final isolated attempt at the interrupted H2 catch. Keep the body on the approach side when the player leans. Fit the whole neck, head and arms outside the van, and the stalk clear of the jaw. Before rendering, test the fixed path and all 28 head inputs, both near planes, floor, face and bulb. Preserve free head control, the van, both eye guards, the dark escape, other entries and catches, and rule timings. Reject clipping or new obstruction. If it fails, log the open issue and continue the rough night from the successful hide.

## Job 564: a quarter second under the van

MEASURED in two emulated VR runs: The Lamplighter caught the guard on the Service corridor turn at 68 s. An extra quarter second under the van put the same sprint outside its detection range. The guard reached the Sculpture court PA cupboard at 79.5 s. No repair or win on either run. See [the playable route](FLOWS.md#running-out-from-under-the-van) and [the same running pose](kit/mail/lead-1182-davit.md#pictures).

Rejected the third and last isolated van catch pose before rendering. The body cleared the van in the sampled poses, but the bulb disappeared on turns and leans. Leave the interrupted entry open and continue the night. The playable code is unchanged. The [model checks](kit/mail/lead-1182-davit.md#what-hid-the-bulb) are separate from [the two installed runs](kit/mail/lead-1182-davit.md#why-the-chase-changed). Use [the replay instructions](kit/mail/lead-1182-davit.md#repeat-the-check) to verify both.

R718: Stay under the van for the later PA alert, not the first Staff phone fault. Test the tablet, exit grip and sprint against the Statue. At the cupboard try the left-hand door swing and plug pull. Verify the repair event and the remaining jobs on the tablet, including J2. Compare the early catch with the later run in both eyes. Keep the sticks, free gaze, rule timings and installed game as the control. Do not start another van pose.

## Job 565: the Statue and the PA plug

MEASURED from the title in emulated VR: The Statue caught the early sprint in the Armour hall at 288.75 s. Waiting 15 s longer under the van let the guard reach the PA cupboard. Pulling the plug cleared the PA at 314.5 s. Holding still left it broken. The Staff room phone stayed on the tablet in both cases. See [the playable route](FLOWS.md#the-statue-and-the-pa-plug) and [the four pictures](kit/mail/lead-1183-intercom.md#pictures).

Kept the playable build unchanged. This checks a route and a repair, not a win or a headset pass. The [sight and contact checks](kit/mail/lead-1183-intercom.md#the-sprint) use the rules clock. The [plug comparison](kit/mail/lead-1183-intercom.md#the-two-grips) holds the camera and the squeeze times fixed. [Repeat the check](kit/mail/lead-1183-intercom.md#repeat-the-check).

R719: From the same seed 7 title, keep the first 458 packets through the PA repair and lowered tablet. In both emulated eyes compare the immediate unlit sprint and Statue catch with waiting another 15 seconds at the cupboard before the same sprint. Check the left glove on the Staff room handset, the tilt, the repair event and the tablet against the same motion with the grip open. Keep the installed rules, stick movement and free gaze. Do not start another van pose.

## Job 566: the Great Hall chase and the Staff phone

MEASURED from the title in emulated VR: Leaving the repaired PA at once led to a Statue catch in the Great Hall at 328.25 s. Waiting 15 s longer let the guard outrun it and fix the Staff room phone at 359.5 s. The same wrist movement without squeezing left the phone broken. See [the playable route](FLOWS.md#the-great-hall-chase-and-the-staff-phone) and [the four pictures](kit/mail/lead-1184-earpiece.md#pictures).

Keep the two departures as a timing comparison, not a safe route for every night. No change to the installed game. The [chase check](kit/mail/lead-1184-earpiece.md#the-chase) separates the Statue's sight of the guard from what the guard can see. The [handset comparison](kit/mail/lead-1184-earpiece.md#the-handset) keeps the wrist path fixed and checks the wall light and the tablet separately. [Repeat the check](kit/mail/lead-1184-earpiece.md#repeat-the-check).

R720: Start from the seed 7 title and repeat the first 553 packets through the repaired phone and lowered tablet at step 21,707. In both emulated eyes compare left-hand pulls of 202 and 199 mm at the Staff locker H6. Check the handle, entry, view of the Lamplighter, short-pull catch and the Antiquities case alert from cover. Preserve the stick route, free gaze, timing and installed rules.

## Job 567: two pulls on the Staff locker

MEASURED from the title in emulated VR: A 202 mm left-hand pull got the guard inside the Staff locker. A 199 mm pull left the guard outside. The Lamplighter caught the guard who stayed still at 401.25 s. From hiding, the guard saw the patrol and read the open case alert for Antiquities. See [the play guide](FLOWS.md#two-pulls-on-the-staff-locker) and [four current pictures](kit/mail/lead-1185-catchplate.md#pictures).

Keep the existing handle threshold, free gaze and stick movement. No change to the installed game. [The door](kit/mail/lead-1185-catchplate.md#the-door) separates grabbing the handle, moving it and getting inside. [The patrol](kit/mail/lead-1185-catchplate.md#the-patrol) compares what crossed the opening with what the Lamplighter could see. [Repeat the check](kit/mail/lead-1185-catchplate.md#repeat-the-check).

R721: Replay seed 7 from the title through the first 764 packets of the longer pull, ending at step 32,252 with the tablet down. Check the left-hand push from inside the Staff locker. After 45 more seconds in hiding compare the unlit sprint and the sneak to the Antiquities case in both emulated eyes. Follow the Listener catch on the sprint. On the quiet route check the door swing, key turn, repair event and tablet if the guard survives. Preserve the controls, gaze, timing and installed rules. Do not start another van pose.

## Job 568: out of the Staff locker and back to work

MEASURED on seed 7 in emulated VR: After the same left-hand push out of the Staff locker, the Listener caught the sprint at 591 s. Sneaking got the guard to the Antiquities case. Closing the door and turning the key finished the third repair at 632.75 s. The tablet showed no faults. The night was not over. The guard used the sticks, two grips and the flashlight. [Play this route](FLOWS.md#from-the-staff-locker-to-the-antiquities-case) or [see all four pictures](kit/mail/lead-1186-turnkey.md#pictures).

Keep the installed movement, hand controls, camera and hearing rules. Neither replay required a change to the game. [The sprint](kit/mail/lead-1186-turnkey.md#the-sprint) and [the case](kit/mail/lead-1186-turnkey.md#the-case) separate what happened in the rules from what reached each eye. [Repeat the check](kit/mail/lead-1186-turnkey.md#repeat-the-check).

R722: On seed 7, start at the title and keep the first 958 quiet-route packets through the repaired case and lowered tablet at step 38,089. Reach for the upright sarcophagus H17 earlier with the left hand. Compare sprinting and sneaking in the dark with backing away while aiming the flashlight with the right hand. Check the offer, grip, pull, entry and any catch in both emulated eyes. If the guard survives, follow the patrol through dawn and check the report. Keep the actual outcome, unforced gaze, stick movement, timing and installed rules. No new van poses.

## Job 569: the last crossing in Antiquities

MEASURED on seed 7 in an emulated Quest 3: After the third repair, all three pulls started entry into the upright sarcophagus. The Listener caught the sprinting guard 0.25 s into entry. The Statue caught the sneaking guard 0.50 s into entry. Backing away with the flashlight aimed at the Statue got the guard inside and through to dawn. [Play the crossing](FLOWS.md#from-the-repaired-case-to-dawn) or [compare the four pictures](kit/mail/lead-1187-clasp.md#pictures).

Keep the installed game unchanged. A completed pull starts entry, not protection. The [two catches](kit/mail/lead-1187-clasp.md#two-catches) and [escape](kit/mail/lead-1187-clasp.md#the-escape) use the same game and the same inputs up to the repaired display case. [Repeat the check](kit/mail/lead-1187-clasp.md#repeat-the-check).

R723: find what blocks the Statue during the interrupted H17 entry. Test the actual lunging mesh against the solid sarcophagus and the moving edge in each eye at +22, +27 and +42. Compare a change limited to this catch with the recorded controls. Preserve the player's gaze, the normal entry turn, other fades, the final black cut, both outcomes and Night 2. Do not brighten the whole room or treat a shorter fade alone as a fix.

## Job 570: why the Statue vanished during entry

MEASURED on seed 7: The fixed sarcophagus hid the Statue in both eyes even after the entry fade cleared. Opening the lid alone failed. With a lined opening and a shorter lunge, the head cleared both sight lines at 0.37 and 0.45 s in the depth test. Follow [the same route](FLOWS.md#when-the-statue-catches-you-in-the-sarcophagus-doorway) and [compare the four pictures](kit/mail/lead-1188-crypt.md#pictures). The top row is the original game in emulated VR. The other rows show depth, not light.

A [later head fit](kit/mail/lead-1188-crypt.md#distance-from-the-eyes) held the nearest surface at least 0.11 m from the centre of the eyes in the 289 samples. Keep the trial separate from the game. Clear sight lines do not prove the Statue is visible in the dark. [Repeat the check](kit/mail/lead-1188-crypt.md#repeat-the-check).

R724: check the generated XR hooks of the fitted trial on the same seed 7 tapes, including the first turn, a simulated leave during the lunge, black at +85, the title and Night 2. When the monitored space check permits, record the candidate in matched software VR. Compare both eyes against the original at +12, +22, +27, +42, +72 and +84, including the dark flickers, hands, opening, shadows and any sudden change of scale. Keep the normal entry, both catches, the flashlight escape, the gaze, the timing and display 39121. Do not install on depth results alone.

## Job 571: the sarcophagus catch in the browser

MEASURED on seed 7: At 0.37 and 0.45 s after contact, the original lid hid the Statue in both eyes. The trial showed the top of its head in the dark. At 0.70 s the flashlight revealed the head and both block hands in both emulated eyes. [Repeat the entry](FLOWS.md#comparing-the-catch-in-both-eyes) or [open the four comparisons](kit/mail/lead-1189-bronze.md#pictures). The upper pair is the game and the lower rows are the trial in emulated VR. No exposure adjustment.

[The sprint, quiet approach and flashlight retreat](kit/mail/lead-1189-bronze.md#the-three-routes) still lead to two catches and one win. Keep the trial separate. The head shrinks by 5.707 percentage points of its original scale in one simulated step near the end of the lunge. The recording skips that step, so a visible jump is UNKNOWN. [Compare the motion](kit/mail/lead-1189-bronze.md#between-the-flashes) and [repeat the test](kit/mail/lead-1189-bronze.md#repeat-the-check).

R725: make one bounded correction to the last dark movement of the H17 Statue catch. Ease into the final head size without overshooting it, using lunge progress so nothing moves on a lit hold. Check the 0.11 m clearance throughout, including fractional steps, and preserve the 0.45 m final reach. Compare actual views at +46 through +50 if space permits. Keep the early silhouette, both hands, gaze, controls, cut at +85, the two catches, the flashlight escape and Night 2. If it passes, integrate only this catch and verify the installed build. If not, leave it out, log why and move on to the next unfinished interaction.

## Job 572: the Statue interrupts a hiding attempt

MEASURED: The old lid hid the Statue in both eyes 0.37 seconds after it caught the guard. With the lid open, the top of its head shows in the dark. The head and both hands show when the light returns at 0.70 seconds. [Try the catch or escape](FLOWS.md#seeing-the-statue-before-black) and [follow the last five steps](kit/mail/lead-1190-taper.md#pictures). These are views from an emulator, not a physical headset.

Use the opening only when the Statue interrupts entry into the upright sarcophagus in VR. It closes on black or on leaving VR. The final movement no longer shrinks past its resting size. Neither the camera nor the rules changed. [All three routes](kit/mail/lead-1190-taper.md#the-three-routes) reached their old results and restarted. [Repeat the test](kit/mail/lead-1190-taper.md#repeat-the-check) against the [installed game](kit/mail/lead-1190-taper.md#installed-game).

R726: on the H17 escape, check where the grip instruction crosses the Statue at steps 38,970 and 38,990. Isolate text, hand, head and body in both eyes before moving anything. If a cue hides a feature, test one local placement on the same approach. Keep the left grip, the view during the turn, the first hidden display at 39,121, the Listener catch on the sprint, the Statue catch on the quiet approach and the win with the beam. If there is no meaningful obstruction, leave the words alone and move to the next unfinished hand action.

## Job 573: backing toward the sarcophagus

MEASURED: At the stop by the glass case, the grip instruction crossed the Statue’s lower leg in both eyes. Placing it 18 cm lower left 11 clear pixel rows in the left eye and 14 in the right. [Compare the two eyes](kit/mail/lead-1191-hem.md#pictures) at the same instant. The middle row of 1552 removes the words for diagnosis, not for play.

Keep the game unchanged. On the turn toward the lid, the projected centre of the words rose 85.82 pixels instead of 44.13 in 50 ms of simulated time. [Try the flashlight escape](FLOWS.md#keeping-the-statue-in-view-while-backing-up), [compare the endings](kit/mail/lead-1191-hem.md#the-three-routes) or [repeat the check](kit/mail/lead-1191-hem.md#repeat-the-check). The previous fix for the interrupted entry is still in the game.

R727: check the actual letters at 38,993 and both sides of the return at 38,999 and 39,002. Test one placement that keeps the leg clear without adding a jump to the ordinary turn. Keep the whole instruction in both eyes, the left grip, first hidden display at 39,121 and all three endings. No changes to the camera, enemy visibility rules or controls. If the placement fails, leave it out, log the obstruction and move to the next unfinished hand action.

## Job 574: keeping the grip text below the Statue

MEASURED: The original grip instruction crossed the Statue’s leg in 11 of 40 eye views. The new placement cleared it in all 40. During the same 50 ms of the turn, the words rose 42.38 pixels instead of the earlier trial’s 85.82. [Compare the start of the turn](kit/mail/lead-1192-ledge.md#pictures) in 1555. Compare 1556 and 1557 row for row. The stopped redraws show the two older positions. Only the new trial was played on this run.

Keep this placement for integration, not the earlier trial. The playable game is unchanged. [Try the turn](FLOWS.md#turning-from-the-statue-to-the-lid), [check the three routes](kit/mail/lead-1192-ledge.md#the-three-routes) or [repeat the check](kit/mail/lead-1192-ledge.md#repeat-the-check). The previous fix for the interrupted entry remains in the game.

R728: integrate only the three tested VR prompt modules from R727 over the R725 game. Verify the source and the rebuilt package against the trial before accepting it. Run the game and film smoke checks, map checks and determinism checks. Keep the installed interrupted-entry fix, the three endings, the 200 mm left pull and the first recorded view from inside at 39,121. If the package differs, isolate the difference before calling it the tested game. No deployment.

## Job 575: a clear view of the Statue while backing up

MEASURED: The sarcophagus grip instruction now stays clear of the Statue’s leg on the flashlight retreat. On the recorded approach, the letters crossed the leg in 11 of 40 eye views before the change and none afterward. The left grip still triggered entry once at 200 mm. [Try it](FLOWS.md#backing-up-to-the-sarcophagus-with-the-flashlight-on) or [compare the original and installed views](kit/mail/lead-1193-sill.md#pictures). In 1562 the glove is still just short of entering. The next step is the pull that counts.

The [installed package](kit/mail/lead-1193-sill.md#installed-game) matches the emulated run except for the build stamp and the script filename. The [browser and map checks](kit/mail/lead-1193-sill.md#browser-and-map) used the installed game. The VR evidence uses the existing recording, not a new headset test. No site change.

R729: check the Listener catch during the sprint to the upright sarcophagus. Use the saved approach first. At contact and through the first contribution in both eyes, distinguish a pursuer behind the player from one hidden by the entry fade, the lid or the lining. Check the actual visible body parts before changing anything. Preserve head control, the sprint, the other two outcomes and the installed grip instruction. If the approach is sound, move on to the next unfinished interaction.

## Job 576: what hides the Listener on the sprint to cover

MEASURED: The Listener starts behind the guard. The shut lid blocks it as it enters both eyes. The left-grip trial shows part of the ear and body at 117 ms instead of the first sliver of ear at 183 ms. In the model, the opposite hinge covers part of the foreleg and hits the table if folded flat. [Try the sprint](FLOWS.md#sprinting-from-the-glass-case-to-the-upright-sarcophagus) or [compare the two views](kit/mail/lead-1194-rush.md#pictures). The first row of 1563 is the installed game. The second shows the same moment with the door held open in the test.

Both [emulated runs](kit/mail/lead-1194-rush.md#the-sprint) used the left grip. The [right grip](kit/mail/lead-1194-rush.md#the-other-hand) was checked with geometry, not a fresh headset run. No change to the playable game or site.

R730: test a lid that swings to a right angle, then slides back beside the sarcophagus. Start with the saved sprint and both grip sides. Check the whole path against the room, table, lining and player, not just the final angle. Compare every previously clear part of the Listener in each eye. Keep the installed game unless both grips work. Preserve the three endings, the free view, the lower grip instruction, the steady beam and the cut to black.

## Job 577: making room for the Listener at the lid

MEASURED: The fixed hinge crossed the guard’s head with either grip. In the depth test, the wider slide preserved every previously clear sightline to the Listener in both eyes over 85 poses. Part of an ear first cleared the lid at 117 ms instead of 183 ms. The playable game still uses the shut lid for this catch. [Picture 1568](kit/mail/lead-1195-stow.md#pictures) shows exactly where the short slide hid the foreleg. [Picture 1569](kit/mail/lead-1195-stow.md#three-lid-paths) shows why the hinge alone fails.

The [grip comparison](FLOWS.md#checking-the-lid-with-either-hand) used the recorded left pull and a second sequence of right-controller inputs. The [three endings](kit/mail/lead-1195-stow.md#what-stayed-the-same) came from existing runs. UNKNOWN: game brightness and motion with this lid in a browser. No change to the game or site.

R731: test the wider slide in a separate browser build. Check free space first. Match the saved sprint and record both grips, with no camera steering. Compare each eye at the first ear, head, foreleg, last light and black, with and without the Listener. Confirm the lower grip words, steady beam, Statue catch, escape to dawn, leaving VR and a fresh Night 2. Keep the installed game until both grips work in play. If space is short, prepare the two controller programs and verify their inputs before recording. Do not try a fourth lid path.

## Job 578: one grip hand from the title to Night 2

MEASURED: The sprint ended with the Listener at 5:20 AM, sneaking ended with the Statue at 5:25 AM, and backing away with the flashlight reached dawn. Each outcome matched with either grip chosen before the title. The wider lid reset at black or on leaving VR in the simulated sessions. The [two controller layouts](FLOWS.md#playing-the-whole-night-with-one-grip-hand) keep the stick assignments, head movement and flashlight aim. Neither moves the player to a saved position.

The [replay checks](kit/mail/lead-1196-crosshand.md#repeat-the-check) exercised the installed game and the separate trial without drawing to either eye. UNKNOWN: whether the Listener is easy to see through the fade in the wider opening. No game or site update.

R732: check free space before recording. If the XR threshold and output allowance are met, compare the installed lid and the separate wider slide with each fixed grip in the same browser. Check each eye with and without the Listener at the first ear, head, foreleg, last light and black. Keep the lower instruction, free view, three endings, VR exit and Night 2. Do not install from geometry alone or try another lid path. If space is still short, leave recording open and use the saved case repair to identify what hides the key in each eye at steps 37,965 and 37,966. Compare 37,921 and the open glove at 37,996.

## Job 579: what hid the case key

MEASURED: The glove hid the case key in both eyes at the end of the turn. Opening the grip in place did not reveal it. Pulling back did. The separate light turned green in the saved left-hand views. In the installed game’s geometry, neither hand covered that light. The [playtest](FLOWS.md#checking-the-case-lock-with-either-hand) keeps the view still while you pull back so you can tell which movement reveals the key.

The [three comparisons](kit/mail/lead-1197-keyhole.md#pictures) use saved left-hand gameplay, close-ups and fresh depth tests of both hands. No new headset recording, game change or deployment. UNKNOWN: readability at headset speed.

R733: check free space before recording. If the XR threshold and output allowance are met, compare the installed lid and the separate wider slide with both fixed grips in the same browser. Keep the free view, lower words, three endings, VR exit and Night 2. Check both eyes with and without the Listener at the first ear, head, foreleg, last light and black. No new lid path or installation from geometry alone. If space is still short, keep recording open. Use the saved Staff locker short pull to identify what hides the Lamplighter bulb in each eye at catch step 82. Compare contact, step 22 and black at 85. Do not steer the view or add light.

## Job 580: the Lamplighter at the Staff locker

MEASURED: The Lamplighter’s head and stalk hid the bulb in the left eye. In the right eye, the locker blocked the sliver they left clear. The face was visible in both eyes before the cut to black. The [playtest](FLOWS.md#what-to-watch-after-a-short-staff-locker-pull) distinguishes the light on the door from the bulb itself.

The [three sheets](kit/mail/lead-1198-filament.md#pictures) separate saved emulated VR from depth tests. Use the patrol from cover for a view of the bulb. No new headset recording, game change or deployment. UNKNOWN: visibility at headset speed.

R734: check free space before recording. If the XR threshold and output allowance are met, compare the installed lid and the separate wider slide with both fixed grips in the same browser. Keep the free view, lower words, three endings, VR exit and Night 2. Check both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Do not install from geometry alone. If space is still short, keep recording open. After the 199 mm pull on the Staff locker, test whether a fresh grip and full pull can still save the guard. Compare waiting, an open hand, another short pull and a real retry on the same approach. Check the rule that decides cover and the subsequent patrol or catch. No forced turn, teleport or extra light.

## Job 581: trying the Staff locker again

MEASURED: After a 199 mm miss, a fresh grip and a 202 mm pull let the guard hide and reach dawn with all three repairs. Waiting, moving an open hand and trying another short pull all led to a catch outside. The [player instructions](FLOWS.md#getting-a-second-chance-at-the-staff-locker) describe the retry. On the same approach, delaying the pull by one movement step at the boundary let the Lamplighter see the guard climb in.

The [three pictures](kit/mail/lead-1199-regrip.md#pictures) show a saved miss, a separate patrol and two new depth tests. The [13 controller runs](kit/mail/lead-1199-regrip.md#through-the-next-night) used the installed game with a simulated XR device, not a new browser recording. No change to the game or deployment.

R735: check free space before recording. Above the XR threshold plus output space, compare the installed and wider sarcophagus lids in one browser on both fixed grips. Keep the free view, lower words, three endings, XR exit and Night 2. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Do not install from geometry alone. If recording still lacks space, test the interrupted Staff entry at different standing and seated heights, one step per display around contact. Separate black required for a real rig lift or turn from the remaining entry fade. Try a narrower fade only in an isolated comparison that keeps all position changes under black, preserves free gaze and matches ordinary entry, exit, catches and both wins. Keep the game unchanged without player-view evidence.

## Job 582: separating the Staff locker fade from the metal in front of the guard

MEASURED: A shorter fade cleared the view earlier in the Staff locker test. In one catch the locker still hid the Lamplighter’s head from both eyes for five steps while its bulb stayed in view. The [test](kit/mail/lead-1200-stillcut.md#two-layers-of-steel) isolated the door plate and the closed cabinet behind it. Taking out the green frame in the depth calculation did not help. Neither the game nor the live site changed.

The [two pictures](kit/mail/lead-1200-stillcut.md#pictures) are diagrams, not headset footage. The [32 pairs](kit/mail/lead-1200-stillcut.md#same-night-different-fade) preserved both routes to dawn and the other catches. The comparison stayed in memory.

R736: check free space before recording. Above the XR threshold plus output space, record the installed and wider sarcophagus lids in the same browser on both fixed grips. Keep the lower words, free gaze, three endings, XR exit and Night 2. Check both eyes with and without the Listener at the first ear, head, foreleg, last light and black. If that still cannot fit, build an isolated physical Staff locker trial. Cut a real opening in the H6 bay only, with returns and a moving door in place of both fixed fronts. Keep the rest of the row solid. Test the ordinary pull, patrol, interrupted entries 24,030 and 24,060, and both exits. Check each eye continuously, the hand, bulb, body and head, and any intersections. No disappearing geometry, forced turn, actor drawn through steel or installation from depth alone.

## Job 583: a sliding door on the Staff locker

MEASURED: With the entry fade omitted, the sliding door cut the gap after the first glimpse of the Lamplighter’s head from five simulation steps to one in the later catch. The shut door and its frame then blocked the head in both eyes for part of a separate patrol. The creature still passed through solid metal in both catches. The door stays out of the game. See [the four depth comparisons](kit/mail/lead-1201-tambour.md#pictures). They show surfaces in each eye, not brightness, final art or actual headset playback.

Both complete hand replays reached dawn with three repairs and started Night 2. The [two catches](kit/mail/lead-1201-tambour.md#the-interrupted-pulls) still ended the night. The current game and site did not change.

R737: check free space before recording. Above the XR threshold plus output space, record the installed and wider sarcophagus lids on both fixed grips in the same browser. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Retain the lower words, free gaze, three endings, VR exit and Night 2. Otherwise keep recording open. Leave the three Staff door designs alone. In a separate test, change the Lamplighter’s approach to an interrupted H6 entry, not the player or the locker. Start from its actual last patrol pose, keep the same contact and black cut, and respect the floor, north wall, adjoining lockers and moving steel. Check both 24,030 and 24,060 from before contact to black. No forced gaze, moving the guard, drawing through metal, thinning the creature, changing the night result or installing from depth alone.

## Job 584: the Lamplighter at the Staff locker

MEASURED: The Lamplighter cleared the locker in both test catches, but the visible area of its open mouth fell to 4.56% of the original across both eyes after the fade cleared. A stick turn also put the right glove and flashlight through the test locker on the earlier pull. Neither the new turn nor the sliding door went into the game. [Four diagrams](kit/mail/lead-1202-crook.md#pictures) show the old and new lunge, the bulb arriving before the face, the last step before black and the hand crossing steel. These are geometry tests, not a recording of the game.

The [two pulls](kit/mail/lead-1202-crook.md#the-two-pulls) still ended in a catch at 24,061. Moving the head and turning with the stick changed the player’s view without steering the creature. No deployment this run. UNKNOWN: the revision served by the private link.

R738: check free space before recording. Above the XR threshold plus output space, record the installed and wider sarcophagus lids on both fixed grips in the same browser. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise leave that recording open and build a different playable escape: take the route from the Workshop repair to the Service corridor riser cupboard H10 instead of the trolley. Compare a sprint with a quiet approach from identical inputs up to the fork. Test an early release, a fresh pull, looking through the grille and pushing back out. Keep the real patrols and report a catch if it comes first. No fourth Staff variant or installation from depth.

## Job 585: letting the Listener pass before taking cover

MEASURED: After a sprint from the Workshop, the guard stood still and let the Listener pass. One left-stick input moved the guard 16.7 mm in a matched run and drew a catch at 270 s. On the escape, the guard pulled the cupboard open, hid, pushed out and went 3 m east. The Armour hall alarm was still active. The [matched replays](kit/mail/lead-1203-riser.md#one-step) use the installed game controls from the title, not a saved position. This adds a reproducible route, not a change to the game rules.

The [four depth diagrams](kit/mail/lead-1203-riser.md#pictures) also show an unresolved catch. When the fade cleared, the cupboard still hid the head in both eyes. The jaw was visible along the lower edge. No deployment. UNKNOWN: the revision served by the private address.

R739: check free space first. Above the XR threshold plus output space, record the installed and wider sarcophagus lids on both fixed grips in the same browser. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise keep that recording open and extend the successful H10 exit to the Armour hall motion sensor J6. Replay from the title with normal patrols. Compare a sprint and a quiet approach from the identical exit, try the keypad by hand and check the tablet or record the first catch. No fourth Staff variant or installation from depth alone.

## Job 586: sprinting back to the Armour hall alarm

MEASURED: On the same night, walking back from the cupboard led to the Lamplighter and sneaking drew the Listener. A 62.7 m sprint route reached the Armour hall keypad. After a two-second wait before the run, lowering the tablet one simulation step later changed a patrol into a chase and a catch. The [nine replays](kit/mail/lead-1204-backtrack.md#nine-routes) use the game from the title, not a saved position. The left glove reached all four keys. A shallow Enter press kept the alarm on and the first three seconds of work intact. No game or site change.

The [paired views](kit/mail/lead-1204-backtrack.md#pictures) show geometry, not WebGL colour. The Listener came from behind on the sneak. Its ear reached both eyes seven simulation steps after contact, then its head at step ten. UNKNOWN: recognition under the game lighting, headset performance and the served revision.

R740: check free space before recording. Above 2,125,824 KiB plus output, record both sarcophagus lid paths on both fixed grips in the same browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue from the J6 repair. Replay from the title, trigger the measured tablet pursuit and try to outrun the Lamplighter instead of standing at the panel. Use the open Armour hall hide, check the grip by hand and compare with the earlier tablet close. Keep real patrols and record the next alert or the first catch. No fourth Staff variant or installation from depth alone.

## Job 587: outrunning the Lamplighter after the keypad repair

MEASURED: After the keypad repair, the Lamplighter caught the guard on the shortcut. A 27.53 m sprint around the mounted knight reached the sentry box. Raising the tablet during the search gave the guard away inside. The [nine routes](kit/mail/lead-1205-postern.md#nine-routes) begin at the title. In the three surviving runs the guard watched Camera 3 fail and selected Camera 4 before stopping at 537 s, not dawn. No change to the game or site.

The [paired views](kit/mail/lead-1205-postern.md#pictures) are geometry tests. A separate change to the left controller position uncovered the head and bulb at eight sampled times in both eyes. It did not prevent the catch. UNKNOWN: visibility under game light, headset comfort, performance and the revision served.

R741: check disk first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in the same browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue the seed 19 escape from the title through J11. Push out of H11 by hand, test a short push and compare routes back to the Security office. Try Restart on the recorder with a tracked finger and check the camera feed requests or first catch. No fourth Staff variant or installation from depth alone.

## Job 588: the camera repair and the office locker

MEASURED: On the same escape to dawn, an 8 mm press on Restart restored the cameras and won the night. At 5 mm the doors stayed chained. In a third run the Statue caught the guard after all three repairs. The [eleven paired replays](kit/mail/lead-1206-redial.md#eleven-routes) start at the title and use the existing controls. The two guards who made it to dawn followed the same path and faced the same patrols. No game or site change.

The [four stereo comparisons](kit/mail/lead-1206-redial.md#pictures) show depth, not game light. On a win seven links and the lock went through the Lobby floor. A [flat landing](kit/mail/lead-1206-redial.md#where-the-lock-lands) avoided that in the geometry check only. UNKNOWN: lit appearance, comfort, headset performance and served revision.

R742: check disk first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in the same browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise develop the dawn landing separately from the game. Check all ten pieces throughout the fall against the floor, the doors and one another, compare both endings and verify the title and next night. Do not install on depth evidence alone. No fourth Staff locker variant.

## Job 589: the chain on the front doors

MEASURED: In the playable game the lock sinks 100.36 mm into the Lobby floor after a win. In the separate test all nine iron links and the brass lock landed on the stone after three repairs and stayed pinned to the doors after two. [The two endings](kit/mail/lead-1207-shackle.md#the-two-nights) still give the corresponding reports at the title and start Night 2 with the chain back up. No change to the game, its lighting or the live address.

The [work-light pictures](kit/mail/lead-1207-shackle.md#pictures) show the old blocks, the rejected flat landing and the new trial. The third picture is a fourfold enlargement of stereo depth. The links move together, not as loose bodies. UNKNOWN: appearance and motion in the game, comfort, headset performance and served revision.

R743: check disk first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids in one browser on both fixed grips. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise test the new chain in an isolated copy of the game scene. Replace only the ten old instances, not the whole shared draw. Check the mount, fall, title, restart, both endings and cleanup. Compare the same cameras, words, tablet and unrelated objects before and after. No installation from depth alone and no fourth Staff locker variant.

## Job 590: the pin and lock at dawn

MEASURED: In a separate game scene, three repairs released the chain and all nine links and the lock landed on the Lobby floor. With two repairs the chain stayed up. Both catches and the start of Night 2 matched the original game. [Four routes and a removal during the fall](kit/mail/lead-1208-crosspin.md#four-routes) tested the scene switch. On removal the original lock again sank 100.3596 mm below the floor. The game and the hosted preview have not been updated.

The [two inspection sheets](kit/mail/lead-1208-crosspin.md#pictures) show the pin retracting and the lock turning onto the stone. The trial moves as one piece. The pictures do not test game lighting, timing on a headset or the live build.

R744: check space for the paired lid recording first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids in one browser on both fixed grips. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise return to the Service corridor cupboard. Replay the close pass, the escape and the interrupted pull. Locate the first head contact with the steel. Test a way in through the opening, not through the door, without changing the chase, hand controls or view. Keep this separate until tested in the game light. No fourth Staff locker variant.

## Job 591: the Listener at the cupboard

MEASURED: When the Listener caught the guard halfway into the Service corridor cupboard, the steel hid its head in both eyes. A separate test took the head through the opening. Both ears stayed in view but the last lunge filled only about 29% of each eye instead of 81–82%. The [short and full pulls](kit/mail/lead-1209-scuttle.md#the-two-pulls) ended at the same time. On a different approach, the guard let the Listener pass and escaped. The game and hosted preview have not been updated.

The [two inspection sheets](kit/mail/lead-1209-scuttle.md#pictures) show the head paths, the first view after the fade and the last view before black. These are depth diagrams. The smaller lunge, possible foot sliding and overlap at the neck need a motion check in the scene. UNKNOWN: visibility in game light or a headset.

R745: check space for the paired lid recording first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids on both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise try the existing cupboard motion C in an isolated copy of the game scene. Check that only the interrupted entry switches the doors and actor, the hands and light stay on the original path, and removing the trial, black, the title and Night 2 leave no duplicate or missing pieces. Preserve the escape and short pull. No fourth motion or installation from depth. If that route cannot run, move to another unfinished gameplay step.

## Job 592: the Listener in the flashlight cone

MEASURED: The Listener still caught the sprinting guard. Waiting let the guard escape. In the cupboard trial, the visible part of the Listener’s head stayed inside the flashlight cone in both eyes from the first clear view until the cut to black. The last lunge was smaller. Removing the test at the first clear view brought back the original shut doors on the next step. All ten [controller recordings](kit/mail/lead-1210-wicket.md#the-guard-and-the-listener) kept their original outcomes. The separate scene did not change the game or the hosted preview.

In [the second sheet](kit/mail/lead-1210-wicket.md#pictures), compare the red cap above the metal bar with the green and amber head below. The head fits inside the beam in the test, but the whole creature fills only about 29% of each eye before black instead of 81–82%. UNKNOWN: how bright or frightening it is in the game. Check the feet and neck in motion before deciding.

R746: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids on both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise build the throwable spray bottles for the Service corridor cleaning cart (N12) in place of the plain block. Keep the cart distinct. Follow the same item from the upright and fallen cart through pickup, carry, throw, landing and a second grip. Preserve the noise and the Listener’s response. Keep the cupboard and dawn trials separate for recording. No fourth cupboard or Staff locker motion, and no installation based on depth alone.

## Job 593: a throw in the Service corridor

MEASURED: The guard threw the cleaning cart bottles and drew the Listener to the landing spot. Sprinting after them led to a catch. Waiting let the guard pick them up again. A low grab still pushes the glove and the load into the cart with both the box and the trial carrier. With either glove, the Listener heard the landing at 57 s. It caught the sprinting guard at 58 s. The quiet guard got the same bottles back after the search ended. Keeping the grip closed left the Listener on patrol.

The [four comparisons](kit/mail/lead-1211-caddy.md#pictures) show a new teal and amber pair on one handle, under work lights. The red cutaway shows why it is not installed. The same low grab also buries the original box. This is a separate build test, not a recording from the hosted game or a headset.

R747: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids on both fixed grips in one browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise fix the low pickup on N12 in a separate test. Keep the old inputs, reach, throw, clatter and hunt. Check both hands on the original and tipped cart, the floor pickup and a release near the cart. No new cupboard or Staff locker motion. Do not install from work-light or depth tests alone.

## Job 594: taking the bottles without losing them inside the cart

MEASURED: A low grab now leaves the glove and both bottles above the cart in the test. The old throws still draw the Listener to the same spot. Let go directly over the cart, though, and the bottles look stationary while the game drops them to the floor. The open hand now clears the rim. A squeeze outside reach does not turn into a pickup when the hand moves closer. Lift past the edge before releasing and the carrier falls clear with either hand.

The [four work-light comparisons](kit/mail/lead-1212-trestle.md#pictures) show the old grab, the new grip, a retry and the failed release. This is not a headset capture. In one approach the drawn palm was more than half a metre from the tracked grip. The game still uses the box.

R748: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise test an actual landing on the cart in a separate copy of the game, not another wrist pose. Compare a stationary release with a drop beyond the rim. Check the physical position, first new offer and one clatter together. Preserve both original recordings and the Listener routes. Record any timing change rather than silently changing the rules. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.

## Job 595: the noise of setting the bottles down

MEASURED: In the trial, the bottles land on the cart and can be picked up straight away. The clatter draws the Listener. Stopping let the guard escape, but backing up another 16.7 mm led to a catch. Holding on instead left the Listener on patrol. A real throw down the corridor still drew it to the floor, away from the cart.

The [four comparisons](kit/mail/lead-1213-setdown.md#pictures) are work-light and stereo depth tests. The first two show why the carrier is still out of the game: a fresh low grip works, but taking it again from above makes it jump 204 mm before the hand moves. The playable build still uses the box.

R749: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise tackle the 204 mm jump on a fresh grip above the cart in an isolated test. Compare first contact, the empty closed glove, opening, the next squeeze and lifting with each hand. Keep the two original throw routes, single landing per release, reach, stick inputs and both retreat outcomes. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.

## Job 596: a second squeeze beside the cart

MEASURED: The bottles stayed on the cart until the controller moved. Releasing them one movement step later turned a harmless clatter into a hunt. On the later release, the guard survived the search by stopping. Moving the stick for one more step led to a catch at 58 seconds. A sprint got the guard caught on both routes.

The [four comparisons](kit/mail/lead-1214-regrip.md#pictures) show the two grips, the wrist fault and the Listener. The 204 mm jump is gone in the test, but the left glove falls 309 mm behind the controller on a fast sideways move. The playable build still uses the box. These are work-light views and stereo depth, not headset recordings.

R750: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise isolate the open glove crossing the end of the handle on a fast sideways withdrawal. Compare both wrists against raw tracking on each step and check the stationary high grip too. Keep the throw inputs, reach, missed squeeze, one clatter per landing and the two Listener timings. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.

## Job 597: letting go before the Listener turns

MEASURED: On the original sideways pull, the largest gap between glove and controller fell from 309 to 114 mm on the left and from 253 to 67 mm on the right. Letting go one step later brought the Listener’s head into both sight lines 1.8 seconds sooner. The [two sprints](kit/mail/lead-1215-unhook.md#the-sprint) used the same stick movement and gaze. At 58.5 seconds the later drop had already led to a catch. The earlier one gave the guard until 60.25 seconds.

The [four comparisons](kit/mail/lead-1215-unhook.md#pictures) show the left pull, the right pause, the return over the ring and the two chases. The returning left glove cleared the handle in the revised samples. The 207 mm gap when the controller stays high is still open. Work lights and stereo depth do not establish visibility at night or headset comfort. The playable game is unchanged.

R751: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips in one browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise tackle the 207 mm gap at a stationary high squeeze. Compare both hands from the empty fist through reopening, gripping, lifting and releasing. Keep the actual grip in charge of reach and launch, the supported base, the 351 mm miss, the sideways pulls, one clatter per landing and both chases. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.

## Job 598: taking the handle high before a throw

MEASURED: In the high grip test, the sliding handle reduced the gap between the glove and the controller from 207 to 36 mm on either hand. After a sideways throw, both handles still left the right glove 139 mm from the controller at the worst point. [Compare the left grip and right release](kit/mail/lead-1216-drawbar.md#pictures). The carrier stayed on the cleaning cart until the lift. A 351 mm sideways squeeze still missed. The handle changes the drawing, not how far a player can reach.

The [chase replays](kit/mail/lead-1216-drawbar.md#the-chase) kept the same footsteps, sound events and endings. Stopping left the guard free through 68.75 seconds. Sprinting led to catches at 60.25 and 58.5 seconds. The four pictures use work lights and stereo depth. UNKNOWN: night visibility and headset comfort. Nothing installed or deployed.

R752: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids together with each fixed grip. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise use the same sideways throw to reduce the drift after release. Compare both wrists against the controller from launch to landing, including finger clearance between draws. Keep the 350 mm reach, actual launch, support, landing, single clatter, stop and sprint outcomes. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.

## Job 599: throwing past the Listener

MEASURED: After the east throw the right glove lined up with the controller in six steps instead of sixteen. Its peak gap fell from 139 to 114 mm. Taking one more sneak step after the later west throw led to a catch at 57.75 s. After the east throw the Listener kept searching. [Compare the wrist and landings](kit/mail/lead-1217-castoff.md#pictures). The left glove also returned sooner. Neither the input nor the launch changed. The gap can be larger early in the swing, and the tipped-cart grip remains unresolved.

On the [matched retreat](kit/mail/lead-1217-castoff.md#the-last-step) a stop avoided a catch through 68.75 seconds with either grip. Both sprints ended in catches. The three sheets use work lights and stereo depth. UNKNOWN: headset comfort and visibility at night. The playable game still uses the box. No site update.

R753: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids together with both fixed grips. Check each eye with and without the Listener at first ear, head, foreleg, last light and black. Keep lower words, free gaze, three endings, VR exit and Night 2. Otherwise build the rough Workshop paint tins for N7 and test the diversion on the way to cover. Start with the existing tins and tins-held inputs. Compare pickup, throw, landing, one clatter and the Listener response with a hold. Keep reach and timing. Leave the remaining cart offsets open. No new cupboard or Staff locker motion. Do not install from work lights or depth alone.

## Job 600: throwing the paint tins through the Workshop doors

MEASURED: In the Workshop replay, the guard walked for a quarter second on the way to the spray booth. Throwing the paint tins through the doors drew the Listener away long enough to hide. Carrying them on the same route led to a catch at 62.75 seconds. [See the reach, landing and catch](kit/mail/lead-1218-tins.md#pictures). A sprint got the guard caught with either choice. Sneaking all the way worked both times.

The [playtest route](FLOWS.md#a-diversion-at-the-workshop-doors) starts at the title. The single new object follows the existing pickup and flight. The glove still crosses the handle and the carried object can pass through the booth steel. Both ears and the head show at the catch, but not the jaw. UNKNOWN: night visibility and headset comfort. The playable build still shows the tray. No site update.

R754: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids together with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise take the Workshop escape past the spray booth entry. Look back at the Listener from cover, test a fresh push to leave and compare a sprint with a quiet exit toward the banging window. Start at the title, keep the throw and the carried control, and follow the real patrol. Keep the glove, booth steel and missing jaw open. Do not install from work lights or depth alone.

## Job 601: when to run from the spray booth

MEASURED: After throwing the tins, the guard sneaked past the tool trolley, sprinted through Antiquities and fixed the gallery window at 98.75 seconds. The Listener caught an immediate sprint at 74.5 seconds and an uninterrupted sneak at 111.5 seconds. [See the booth, chase and latch](kit/mail/lead-1219-strips.md#pictures). Carrying the tins on the first route led to a catch at 87.25 seconds.

The [playtest route](FLOWS.md#from-the-spray-booth-to-the-gallery-window) uses both controller layouts. Only a fresh sideways pull opened the booth. The right glance points into solid steel, and the Listener stand-in loses its jaw from both views at contact. UNKNOWN: night visibility and headset comfort. No runtime or site change.

R755: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise build the Workshop tool trolley as a separate rough replacement for the N6 pail only. Compare the quiet pass and the running bump with both hands. Use the two delayed exits to check the sound location, hunt and repair against the unchanged game. Check floor, door and player clearance. Keep the booth steel, glove and missing jaw open. Do not install from depth or work lights alone.

## Job 602: running past the Workshop trolley

MEASURED: The trial tool trolley tipped onto its back in 450 ms. On the immediate sprint the Listener heard the first footstep before the knock and caught the guard at 74.5 seconds. Sneaking past before running kept the trolley upright and let the guard fix the window at 98.75 seconds. [Compare the pail, rolling trolley and chase](kit/mail/lead-1220-castor.md#pictures). The playable version still draws a pail.

The [four exits](FLOWS.md#the-trolley-by-the-workshop-doors) matched with both controller layouts. On all three running routes, the trolley left both eyes before the knock. At contact the Listener stand-in still lost its jaw, with or without the trolley. UNKNOWN: night visibility and headset comfort.

R756: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise make a voluntary look back on the Workshop sprint using the head and sticks, not a cut or a forced turn. Show the fall and turn back to find the Listener. Compare against the forward run and the two delayed departures with both grips. Keep the same path if possible, measure any drift, and test the window repair. Keep the booth steel, glove and missing jaw open. No installation from work light or depth alone.

## Job 603: looking back while running from the Workshop

MEASURED: The low glance kept the falling trolley in both eyes for all 28 poses. On the immediate sprint it cost 23 movement steps of warning. The Listener first entered both views at 4461 instead of 4438. The [three comparisons](kit/mail/lead-1221-shoulder.md#pictures) show depth, not game lighting. Try the [turn with the sticks](FLOWS.md#looking-back-on-the-workshop-sprint). The playable game still uses a pail.

Both grips gave the same two catches and a window repair at 99 seconds. On the delayed catch, the Listener stand-in's own head hid its jaw. UNKNOWN: night visibility and headset comfort.

R757: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue Night 1 from the later Workshop escape, through the green latch into cover in Paintings. Check which hiding spot is open before heading for the confessional or curtain. Compare sprint and sneak, take the grip with either hand and follow the next alert from hiding. Keep the patrol, lighting and sticks unchanged. No more shoulder angles or installation from depth alone.

## Job 604: the Listener outside the confessional

MEASURED: The Listener caught the guard during entry on one sprint. Waiting another quarter second at the window let the guard get inside and watch it search. After a short pull left the guard outside, staying still worked, but one sneak step led to a catch. Try the [stick route](FLOWS.md#from-the-gallery-window-to-the-confessional) with the flashlight in either hand.

The [four depth sheets](kit/mail/lead-1222-pew.md#pictures) show why the search can look over before it is. Even the lower sill trial missed the head. The playable game is unchanged. UNKNOWN: legibility in game lighting and on Quest.

R758: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue this Night 1 from the burst pipe alert in the confessional. Leave by hand, return through Antiquities and the Service corridor, and try to turn the Storage valve. Compare sprint and sneak, a missed grip and a full turn, then check Camera 8. Keep the patrol, controls and level 3 unchanged. Do not install the lower sill from depth alone.

## Job 605: leaving the confessional for the burst pipe

MEASURED: The Listener caught the sprint head-on in the corridor. Slowing earlier brought the guard into Storage, where it caught up from behind. Sneaking all the way gave either hand time to fix the pipe. On the [stick route](FLOWS.md#from-the-confessional-to-the-burst-pipe), open your hand at the rim and squeeze again if the wheel does not turn.

The [four depth sheets](kit/mail/lead-1223-sluice.md#pictures) show why the Storage catch can come as a surprise. A voluntary turn brought the Listener into both eyes at the same instant. The playable game is unchanged. UNKNOWN: readability in game lighting and on Quest.

R759: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check each eye with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue this night from the repaired Storage valve. Compare leaving at green with checking Camera 8 first. Try for cover among the sheeted figures with either hand. Follow the Listener through a catch or a search, and keep any missed grip as a control. Do not change the patrol, force a turn or install a visibility change from depth alone.

## Job 606: a noisy door in Storage

MEASURED: After fixing the pipe, the guard could sprint to the wardrobe and pull it open with either hand. Sneaking worked straight away. After a 2.8-second delay the Listener caught the slower guard inside. The [stick route](FLOWS.md#from-the-burst-pipe-to-the-wardrobe) starts at the repaired wheel. The sheeted figures were boarded off on this night.

In the [two matched pulls](kit/mail/lead-1224-ward.md#one-input-apart), a single grip position changed which quarter-second check heard the door. At the same range the Listener searched on one run and caught the guard on the other. The [four stereo depth sheets](kit/mail/lead-1224-ward.md#pictures) are not game lighting or headset footage. No runtime change.

R760: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue the successful wardrobe escape to the third fault. Check the tablet from cover, push out with either grip, compare leaving during the search with waiting and try to reach the next repair. Keep the hunt, warnings and player-controlled view intact.

## Job 607: a quarter second in the wardrobe

MEASURED: On Night 1, the Listener caught the sprint from the Storage wardrobe. Waiting another quarter second on a later attempt put the same run outside its hearing range. Either hand could finish the third repair. The other way through was to [sneak past the racks](FLOWS.md#from-the-wardrobe-to-the-armour-hall-keypad). These were controller replays of the installed game, not a change to it.

In the [two sprints](kit/mail/lead-1225-sally.md#a-quarter-second-in-cover), the Listener heard a running step at 19.84 m. After the extra wait the closest running step was 20.29 m away, outside its 20 m range. Turning around while running backward revealed the pursuit without changing either result. The [four pictures](kit/mail/lead-1225-sally.md#pictures) use depth colours, not game lighting.

R761: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise take the successful delayed sprint past the keypad. Compare moving straight away with checking Camera 3 first. Try the sentry box and campaign tent with either grip, follow the patrol to dawn or a catch and check the report. Keep the shallow Enter as a control. Do not move the player or change a patrol to force an ending.

## Job 608: the last run for cover

MEASURED: On Night 1 the tent grip turned green even though the flap was laced shut. Staying there let the Statue catch the guard at 4:55 AM, even after all three repairs. Turning back and sprinting to the sentry box instead got the guard through to dawn with either hand. The [stick route](FLOWS.md#from-the-keypad-to-dawn) and [three reports](kit/mail/lead-1226-bivouac.md#three-reports) include a second dawn with the motion sensor still broken. The patrol passed the sentry box and the doors stayed chained.

The [red warning test](kit/mail/lead-1226-bivouac.md#the-wrong-colour) changed a shut grip, not the chase or the next night. The [four pictures](kit/mail/lead-1226-bivouac.md#pictures) show stereo depth only. No change to the installed game or the site.

R762: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise develop the blocked-grip fix across all hiding places, not just the tent. Check open, blocked and missing edges on real night layouts, both hands, short and successful pulls, fresh release, exit, loss of tracking and restart. Keep a non-colour cue and the real warnings. Make a trial that can be tested in lit VR before any installation. No changes to what is open or to a patrol.

## Job 609: a warning on the grip

MEASURED: The shut tent gave a false green signal. In a private test the grip turned red and changed shape instead. A board across the tent hid the middle of the warning, leaving a V at the top. With either hand the guard could let go, sprint to the sentry box and survive until dawn. The [playtest guide](FLOWS.md#when-the-hiding-place-is-shut) explains how to tell whether the pull actually worked.

The [paired checks](kit/mail/lead-1227-crossbolt.md#all-the-hiding-places) covered all 23 hiding places and the [three ways the night ended](kit/mail/lead-1227-crossbolt.md#the-chase). The [three pictures](kit/mail/lead-1227-crossbolt.md#pictures) show stereo depth, not the light in the museum. In seven views, the outline extended past the old grip in only three of the four regions checked. The installed game and site are unchanged.

R763: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise try one warning shape that clears the board across the tent. Compare it without colour in all 80 views of the refused grip, especially steps 33957–33959. Check for a complete mark in each eye, not just extra pixels. Preserve grip reach, warnings, release, tracking loss, open and missing grips, the chase and the exits. Keep it out of the game until tested in lit VR. If it still reads poorly, log it and move to another unfinished interaction.

## Job 610: move the warning onto the board

MEASURED: The board and glove left the entire X uncovered in all 80 depth views of the shut tent, even with colour removed. Staying there ended in a Statue catch at 4:55 AM. Letting go and sprinting to the sentry box got the guard through to dawn with either hand. The [playtest guide](FLOWS.md#what-the-x-at-the-tent-means) shows where to look and how to get away.

The [three comparisons](kit/mail/lead-1228-saltire.md#pictures) use the actual grip mesh at the recorded eye positions. They are not a lighting test. [Only three of thirteen entrances](kit/mail/lead-1228-saltire.md#where-it-fits) supported the raised mark with either hand. Do not apply this position everywhere. The installed game and site are unchanged.

R764: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise move to the Lobby donation box. Build a removable coin tray for N29 and compare it with the stand-in at pickup, release, landing and re-grip. Use both hands. Keep the mouse throw at the sloping wall as a separate control. Test throwing to distract the Listener against carrying the tray on the same run to cover. Do not change reach, noise, physics, patrols or the public build. Leave the tent warning for lit VR, not another unlit variation.

## Job 611: throw the tray or keep running

MEASURED: On the same run to the cloakroom, throwing the tray and slowing to a sneak got the guard into hiding. Carrying it instead led to a Listener catch at 53.25 seconds. One extra running step after the throw also cost the guard the escape. Follow the [playtest guide](FLOWS.md#distracting-the-listener-in-the-lobby) to compare the two routes. Both the original drawing and the removable tray gave the same outcomes.

The [four pictures](kit/mail/lead-1229-alms.md#pictures) show the pickup and drop under a work light, then the last quarter second in stereo depth. The body stays in view when the head leaves the lower left edge. A [separate downward glance](kit/mail/lead-1229-alms.md#where-the-head-goes) brings part of the head back into both eyes. The game never turns for the player. The [grip still cuts through the glove](kit/mail/lead-1229-alms.md#what-still-clips), and the straight throw clips wood. This is not a change to the installed game or site.

R765: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise fit the Lobby tray to both gloves. Test the handle, its metal collars and the arch at approach, squeeze, lift, release and second grip. Compare with R764 at the same hand poses. Keep the low pickup and landing fixed, expose the high pickup jump, and repeat the short sprint, carry, extra step and mouse controls. Preserve player reach, movement, sound, collisions, sight lines and catch timing. Do not install a drawing that still clips.

## Job 612: taking the donation tray a second time

MEASURED: The new coin tray handle cleared both gloves through the low pickup, drop and second grip with the wrists level. A five-degree roll still put the leather through the glove. The test stays out of the playable game. Of 130 wrist samples per hand, 38 left and 39 right still cut through the fitting. The three differences between mirrored tests occur one step after release. Keep both hands in the [next comparison](kit/mail/lead-1230-spindle.md#turning-the-wrist).

MEASURED: Throwing the tray still drew the Listener away from the cloakroom on the short sprint. Holding on or taking one extra running step ended in a catch at 53.25 seconds. Pictures 1683–1685 show the [grips and the high pickup jump](kit/mail/lead-1230-spindle.md#pictures) under a work light, not a headset capture.

R766: check free space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower instruction, free gaze, all three endings, VR exit and Night 2. Otherwise fit the tray to pitched and rolled wrists. Start with the release at 365, both signs of five degrees and the 30° downward grip. Test against the same 260 poses and the level runs. Keep reach, the glove path, pickup, landings, noise, player movement, sight and catch time fixed. Do not install a drawing that still clips.

## Job 613: tilting the coin tray grip

MEASURED: The old swivel crossed the glove in 77 of 260 wrist poses. The new joint cleared all 260 and both longer sweeps. It still moves too abruptly to put in the game. The [replay](kit/mail/lead-1231-gimbal.md#the-wrist-test) checks both sides of the release. A short sliding stem failed at steps 369 and 370 despite passing all the original samples. The longer one returns to its seat before the next squeeze.

MEASURED: On the [run to the cloakroom](kit/mail/lead-1231-gimbal.md#the-chase), throwing the tray and slowing to a sneak still got the guard into the coats. Carrying it or sprinting one step longer still meant a catch. [Pictures 1686–1688](kit/mail/lead-1231-gimbal.md#pictures) use a work light, not the museum lighting.

R767: check free space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise build the Lobby brochure stand at N28, still using the shared clatter model. Test a sprint that tips it and a near miss on the way to the cloakroom. Compare when the Listener turns, where the guard can hide and what both eyes see. Check the moving stand against the floor, the wall and the player. Keep noise, reach, speed and patrols unchanged. Leave the tray and tent warning out of the game pending lit tests.

## Job 614: past the Lobby guide rack

MEASURED: Walking past the Lobby rack without a knock gave the guard time to hide. Knocking it over started the hunt 0.75 seconds earlier and the guard was caught at 52.5 seconds. Sprinting drew the Listener either way. The [paired routes](kit/mail/lead-1232-pamphlet.md#running-or-walking) match the original with either hand. The new stand did not cover the Listener in 4,704 eye views. The view from cover still cuts off much of the creature.

MEASURED: [Pictures 1689–1692](kit/mail/lead-1232-pamphlet.md#pictures) show a work-light model and stereo depth, not the playable game. The 450 mm trigger can fire while the guard's swept body square clears the entire falling stand by at least 248.333 mm. Keep the trial out of play. The [closed progress log](kit/PROGRESS.md) can be read from the compressed Markdown or directly from the parent commit.

R768: check free space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise test a visible contact point on the aisle side of the Lobby rack. Measure the position at the actual knock, not only at closest approach. Try a flexible map holder that can brush the guard on the knock and stay clear on the miss. Check both directions, the bench, the fall, the two grips and both eyes. Do not change the trigger, reach, footsteps, patrols or camera. If the contact cannot be justified, leave it open and move on. Keep the rack, coin tray and tent warning out of the game pending lit tests.

## Job 615: past the folding map shelf

MEASURED: Brushing the map on a walk brought the Listener to the rack. Walking clear let the guard hide. Sneaking bent the edge without a clatter, but the rack still fell when the guard stopped 29 mm short. The [rack trial](kit/mail/lead-1233-foldout.md#why-it-stays-out) cannot account for the last knock. Neither the shelf nor a new trigger went into the playable game.

MEASURED: [Pictures 1693–1695](kit/mail/lead-1233-foldout.md#pictures) show a work light, measured plan and stereo depth. The stand never covered the Listener in the 6,448 eye views checked. That is not proof of visibility in museum lighting.

R769: check available space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check each eye with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise continue the successful westbound walk from the title into the Lobby coats on seed 19, with the installed objects. Follow the actual alert on the tablet. Compare leaving at once with waiting for the search to pass, and a sprint with a quiet route to the repair. Test release, fresh grip, looking back and the result with each hand. Keep the exit and caught alternatives. No new rack variation, trigger change, forced camera, teleport or paid call.

## Job 616: the Listener and the last turn into the Workshop

MEASURED: When the guard sprinted from the Lobby arch, the Listener caught up in the Great Hall. Starting three metres before the Workshop turn got the guard one second into Reset before the catch. Starting at the turn let either hand clear the alarm at 2:14, eleven seconds faster than sneaking all the way. These are elapsed times on seed 19. The [replay guide](FLOWS.md#from-the-lobby-coats-to-the-workshop-alarm) starts at the title. The installed game has not changed.

MEASURED: [Pictures 1696–1699](kit/mail/lead-1234-thaw.md#pictures) show the search, sprint, controls and three routes. The signal stayed clear of the glove in both eyes at the three sampled poses. The pictures show geometry, not the museum at night.

R770: check space, branch, prior seals and approved references first. Above 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise continue the seed 19 Workshop sprint from the title. Verify the same green light and tablet before moving on. Get the guard from the panel to cover or the next actual fault. Compare sprinting with sneaking, a voluntary look back with looking ahead, and a short pull with a fresh grip in each hand. Record the chase and the escape if they happen. Do not move patrols, change hearing, add a camera cut or teleport.

## Job 617: a chase from the Workshop to the Riser cupboard

MEASURED: The guard sprinted down the Service corridor, sneaked the last five metres and hid in the Riser cupboard. In two other runs with identical footsteps, delaying the pull by 1/60 of a second changed the outcome. The Listener heard the earlier entry and caught the guard inside. It missed the later entry, and the guard got out after the Armour hall alert. The [route](FLOWS.md#from-the-workshop-to-the-riser-cupboard) plays from the title. No changes to the installed game.

MEASURED: [Pictures 1700–1703](kit/mail/lead-1235-grille.md#pictures) show the walk, look back, grip and patrol in stereo depth. At the closest pass neither eye saw the Listener. Its ears cleared the edge four steps later and its head appeared 24 steps after the pass. Night lighting and headset visibility are unverified.

R771: check space, branch, prior seals and approved references first. Above 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise follow the seed 19 guard from the title through the Workshop repair and the five-metre approach to H10. Keep the real J6 alert at 17115 and the exit at 17326. Get to the Armour hall motion sensor using smooth sticks. Compare a sprint and a quiet approach, with voluntary looks back. Try the actual keypad with either hand, a shallow press and a fresh press. Check the signal and tablet or record where the chase interrupts the job. Keep the cupboard sightline and near pass open. No patrol edits, new hearing rules, forced camera turns or teleporting.

## Job 618: the Listener at the Armour hall keypad

MEASURED: Sprinting to the Armour hall keypad got the guard caught halfway through the second key. Walking the last five metres instead let the guard pause after 9, watch the Listener pass just 45 cm away and finish with a fresh press of Enter. Both hands cleared the alarm. The [recording](FLOWS.md#from-the-riser-cupboard-to-the-armour-hall-keypad) starts at the title and keeps the earlier Workshop repair and cupboard exit. The installed game is unchanged.

MEASURED: [Pictures 1704–1707](kit/mail/lead-1236-sabre.md#pictures) compare a voluntary look down, a turn away from the keypad, the search between 9 and Enter and the right glove on the panel. They show stereo depth, not night lighting or headset footage.

R772: check space, branch, prior seals and approved references first. With more than 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise continue the seed 19 search recording from the title through the green sensor at 21016 and clear Camera 3. From the keypad at 21301, find which Armour hall cover is open that night. Compare a sprint with a quiet departure, let the guard choose where to look, try both grips and a short pull or slide. Verify the view during the next patrol and the actual third fault on the tablet or show where the chase stops the guard. Keep hearing, patrols, reach, movement and camera control unchanged. Keep the cupboard and keypad near passes open.

## Job 619: escaping to the sentry box

MEASURED: The guard can walk to the sentry box or wait at the keypad and sprint. In two runs the guard pulled the latch at the same instant, but the Listener heard the door only on the earlier start and caught the guard inside. On the escape it disappeared from both eyes at its closest pass. The [seed 19 replay](FLOWS.md#from-the-armour-hall-keypad-to-the-sentry-box-on-seed-19) keeps the Workshop repair and motion sensor reset. Both hands can reopen a missed grip and hide before Camera 3 goes out. No change to the installed game.

MEASURED: [Pictures 1708–1711](kit/mail/lead-1237-picket.md#pictures) show a voluntary look down on the sprint, the second pull, the lost view and the Statue catching the guard outside. They show stereo depth, not headset footage or game lighting.

R773: check approvals, space, old records and branch first. Above 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips, with and without the Listener at first ear, head, foreleg, last light and black. Otherwise continue the seed 19 watch recording from the title through the keypad and sentry box to the real recorder failure at 31935. From 32090, test the H11 exit with both grips. Compare an immediate sprint with a quieter or delayed return to the Security office. Use smooth sticks and voluntary looks. Test a short press and a full Restart at J11. Check the green signal and Camera 3 or record exactly where the chase interrupts the return. Retain the earlier cupboard and keypad near passes and the H11 blind spot for a separate sightline check. Do not change hearing, patrols, reach, lighting, player control or the clock.

## Job 620: getting the cameras back

MEASURED: The Listener caught the guard at Restart on the immediate sprint. Turning 60° right kept the repair going but revealed part of the Listener in both eyes only 0.10 s before the catch. Turning 90° stopped the repair. Sneaking back or waiting 24 seconds in cover before sprinting let the guard restore the cameras. The [seed 19 replay](FLOWS.md#from-the-sentry-box-to-the-recorder-on-seed-19) carries forward two repairs and the outage on Camera 3, with no skipped walk or actor placement. Both hands worked. Pressing 5 mm did not count. Holding 8 mm for eight seconds turned the signal green. After a 7.75-second hold, a one-second break and the last quarter second also worked.

MEASURED: [Pictures 1712 and 1713](kit/mail/lead-1238-reboot.md#pictures) compare three head angles at the last step, then two releases and a Camera 3 request. These are depth tests, not a lit playthrough or camera imagery. The game has not changed.

R774: verify approvals, branch, space and earlier records first. If free space exceeds 2,125,824 KiB plus output, check the installed and wider sarcophagus lids in lit VR with both recorded grips and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise replay seed 19 from the title through the delayed sprint. Continue from 35284 at the office recorder, matching the full and shallow holds with either hand. Try a stick run and a quiet approach to the office locker. Test taking cover, voluntary looks at any pursuer, the last tablet check and the outcome at dawn. Compare the chain and night report with two versus three repairs if both guards survive. Record any catch rather than moving an actor or forcing a win. Keep the cupboard, keypad, H11 and recorder sightlines open. Do not change hearing, patrols, reach, player control, lighting or time.

## Job 621: from the recorder to dawn

MEASURED: After waiting at the repaired recorder, the guard sprinted one metre and the Listener caught up at 5:49 AM. Looking back revealed it without changing the catch. Sneaking from the same start let either hand open the office locker and reach dawn. Three repairs dropped the chain. Two left the doors locked. [Repeat the route](FLOWS.md#from-restart-to-dawn-on-seed-19) from the title with the sticks. The late sprint and shoulder check had the same contacts. The open glove and 199 mm pull on the earlier runs both left the guard outside, but neither run ended in a catch. The locker was not necessary to win those runs.

MEASURED: [Pictures 1714–1716](kit/mail/lead-1239-matins.md#pictures) compare the Listener on the turn, a quiet entry and two dawn outcomes. They show stereo geometry, not final art or lighting. The installed lock still goes through the floor. Both the replay precision difference and the unchanged game are recorded in the [check log](kit/mail/lead-1239-matins.md#repeat-the-check).

R775: verify approvals, branch, space and earlier records first. Above 2,125,824 KiB free plus output, test both sarcophagus lids in lit VR with both grips and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise address the installed lock sinking through the Lobby floor. Use the two new routes through H22 to test a floor-supported drop against the untouched original. Check every moving link, clearance, both dawns, a catch after three repairs and the reset into Night 2. Keep the previous iron-link trial separate, the chain fixed on a loss, the player's gaze free and the timer and rules unchanged. Retain the working installation until the required checks pass. Keep the late warning on the office turn open.

## Job 622: the front door lock at dawn

MEASURED: The original lock sank 100.36 mm through the Lobby floor. In the trial the lock and nine links landed flat after three repairs. Two repairs kept the doors chained. Turning away and looking down changed the view but not the outcome. Follow [the same route from the title](FLOWS.md#following-the-lock-to-the-lobby-floor) with either grip. The Listener can still catch a sprint at 5:49 AM even if the guard finished all three repairs. Both catches skip the door scene.

MEASURED: [Pictures 1717 and 1718](kit/mail/lead-1240-keel.md#pictures) compare the original and trial landings and show both outcomes at six. The work light reveals the lower face of the lock, but the separate rectangular blocks are not finished chain links. [Repeat the check](kit/mail/lead-1240-keel.md#repeat-the-check) before comparing game light. No change to the installed game.

R776: verify approvals, branch, space and earlier records first. Above 2,125,824 KiB free plus output, test both sarcophagus lids in lit VR with both grips and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise work on the late Listener warning between Restart and H22. Replay seed 19 from the title. Compare the delayed sprint, a voluntary look over the shoulder and the quiet return. Locate the first warning the guard actually gets, the first sight of the Listener in each eye, and the last point a player can still choose cover. Test a player-controlled way to see it earlier without drawing through walls, turning the camera for the player, changing sound thresholds or moving the pursuer. Keep failed runs. Keep the landing trial separate until it passes the lit checks.

## Dec 27, 9:00:56 AM MT · Job 623 · Status 533

MEASURED: [R776, seeing the Listener before retreating](kit/mail/lead-1241-portent.md). On the forward sprint from the recorder, the Listener stayed out of sight until the catch. Sneaking three metres left put the first head samples in both eyes 2.92 seconds before backing away. One walking step there let the guard hide until dawn. A running step triggered a chase and a catch. Matched 16 title-start comparisons with the independent reader and 10 stereo scans. The two new pictures are opaque depth, not lit play. [Repeat the route](FLOWS.md#watching-the-listener-through-the-office-window). No installed change.

MEASURED: Phase 0 done. Phase 2 at 16/17, signed-out Quest playtest address open. Rough 3–5 continue. Phase 1 quality deferred, Sculpture court 4/10, 3.038 of 36 hours used. No helper, audio spend, model change, phase end, decision or pause. [Current log](kit/PROGRESS.md#session-log). Check rec564.pushed against GitHub.

Next: [R777](kit/mail/lead-1241-portent.md#the-next-run). R777: verify approvals, branch, space and earlier records. Make room for lit play with a reversible, verified move of builder-owned duplicate data only. Preserve originals, links and receipts. Above 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with each grip and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise build a playable escape from the office window after attracting the Listener, not another quiet wait. Try a thrown office mug as a distraction, a stick sprint and a real grip on cover. Compare holding the mugs and moving without them. Keep catches and quiet controls. Never steer the head, change hearing, move a creature or reveal it through a wall. Keep the installed game until the required checks pass.

## Dec 27, 9:42:45 AM MT · Job 624 · Status 534

MEASURED: [R777, throwing the mugs at the office window](kit/mail/lead-1242-clink.md). The Listener caught the guard after the one-metre sprint with empty hands or with the mugs still held. A long throw through the Lobby doorway drew it away long enough to pull the office locker open and reach dawn. A shorter throw led to a catch inside. Of 20 controller replays from the title, two high throws clipped the lintel and were excluded. The other 18 ended in 8 wins and 10 catches. Both hands agreed on outcomes. [Pictures 1721 and 1722](kit/mail/lead-1242-clink.md#pictures) show stereo depth, not a lit browser. No game change.

MEASURED: Phase 0 done. Phase 2 at 16/17, signed-out Quest playtest still open. Rough 3–5 continue before quality. Phase 1 deferred, Sculpture court 4/10, 3.038 of 36 quality hours used. No helpers, paid calls, release, GPU retry or pause.

Next: [R778](kit/mail/lead-1242-clink.md#the-next-run). R778: verify approvals, branch, free space, links and earlier receipts. Recover room for lit VR only from reversible, verified copies of builder-owned data. Preserve original paths and histories. With more than 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with either grip and with and without the Listener at the first ear, head, foreleg, last light and black. Otherwise build a reversible collision test for the high mug throw at D21. Make the crockery hit the lintel rather than pass through it. Follow the break, noise and Listener to a real ending. Test a near miss and both grips, retain the clean long escape, the short catch and the one-step release boundary. Do not aim the head, move the creature, change its hearing or fake a collision with a sound. Keep the installed game unchanged until the required checks pass.

## Dec 27, 10:22:15 AM MT · Job 625 · Status 535

MEASURED: [R778, hitting the top of the office doorway](kit/mail/lead-1243-soffit.md). The high throw bounced back and broke on the office floor. The Listener caught the guard in the locker two seconds after hearing the guard get in. A flatter throw cleared the doorway, broke in the Lobby and gave the guard time to survive until dawn. Of 20 controller replays, two reproduced the existing fault and were excluded. The 18 valid runs ended in 12 wins and 6 catches. Eight earlier controls reproduced exactly. [Pictures 1723 to 1725](kit/mail/lead-1243-soffit.md#pictures) are work-light and stereo depth checks. No installed game change.

MEASURED: Phase 0 done. Phase 2 at 16/17 pending the signed-out Quest playtest. Rough 3–5 continue before quality. Phase 1 deferred. Sculpture court 4/10, quality paused at 3.038 of 36 hours. No helpers, paid calls, release, GPU retry or pause to the build.

Next: [R779](kit/mail/lead-1243-soffit.md#the-next-run). R779: check approvals, GitHub, free space and earlier receipts. Recover browser space only from verified reversible copies of builder-owned data. Preserve originals, links and histories. Above 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with each grip, with and without the Listener at first ear, head, foreleg, last light and black. Otherwise turn the door test into a small browser-ready collision candidate, not another replay of the same arc. Use the actual doorway profile, handle off-centre throws and the side posts, and bound the work per movement step. Keep ordinary throws and the locker escape intact. Check both hands on a centre hit, edge hit, near miss and clear throw. Leave the installed game alone until the required checks pass. Never steer the head, move a creature, change hearing or show it through solid walls.

## Dec 27, 11:16:53 AM MT · Job 626 · Status 536

MEASURED: [R779, aiming past the office doorposts](kit/mail/lead-1244-jamb.md). With either hand, a direct hit sent the mugs back into the office. The Listener caught the guard in the locker at 5:53 AM on one side and 5:52 AM on the other. Graze the inside edge instead and the mugs break in the Lobby. The Listener reaches the locker a quarter-second too late and the guard survives until dawn. 28 valid simulated controller nights: 17 dawns and 11 catches. Eight of those nights matched the earlier controls exactly. [Pictures 1726 to 1728](kit/mail/lead-1244-jamb.md#pictures) show the work-light and stereo depth checks, not game lighting. The installed game has not changed.

MEASURED: Phase 0 done. Phase 1 deferred. Phase 2 at 16/17 pending signed-out Quest verification. Rough 3–5 before quality. Sculpture court 4/10, quality paused at 3.038 of 36 hours. No helpers, paid calls, release, GPU retry or pause to the build.

Next: [R780](kit/mail/lead-1244-jamb.md#the-next-run). R780: check approvals, remote, receipts, locks and free space. Keep the space reserve, original files, hard links and history. Above 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with each hand and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise return to the installed long throw on seed 19. Find what hides the Listener at the office locker on 42496. Follow it from approach to departure with both eyes, compare a natural lean or turn with the still view, and try one reversible change to the real opening only if solid parts allow it. Keep the short throw and the catch as controls. Do not steer a player's head, move a creature, change hearing or draw through a solid panel. No more repeats of the same throws in isolation.

## Dec 27, 11:51:28 AM MT · Job 627 · Inside the office locker

MEASURED: [R780](kit/mail/lead-1245-louvre.md) follows the installed long throw through the search and the short throw through the catch. At the start of the search, the Listener disappeared from both eyes for a third of a second at rest. Looking down alone did not help. Leaning forward kept part of the body in view. Even with a higher viewpoint, the head disappeared at the closest pass. All four long throws ended at dawn. The short throw ended in a catch inside the locker at 5:53 AM. The head rays pass through solid metal. Moving the exit grip or lowering the mask would not open the steel. No runtime change.

MEASURED: [Three depth comparisons](kit/mail/lead-1245-louvre.md#pictures), not headset footage. [Repeat the test](kit/mail/lead-1245-louvre.md#repeat-the-test). Signed-out access, comfort and recognition in the game light remain UNKNOWN. No quality clock restart, generation spend or new release.

R781: check approvals, remote, locks, prior receipts and free space first. Prioritise Phase 2 step 17: check the game-only playtest route and its contents against the installed game. Distinguish the existing private link from a verified signed-out address. Do not make a new public release. Preserve the reserve, original files, hard links and history. If space permits, run the outstanding lit sarcophagus test with each hand and lid. Otherwise extend the installed seed 19 escape: push out of H22 by hand during the search or after the patrol turn, then run for the front doors. Keep a quiet exit and the hidden win as controls. Follow the Listener and the chain to the report without steering the head or moving the enemy. No more isolated throw or stationary locker repeats.

## Dec 27, 12:39:50 PM MT · Rough Phase 5 · Running for the front doors

MEASURED: [R781](kit/mail/lead-1246-evensong.md). Moving the sprint click from step 43080 to 43081 delayed the Listener’s hunt by a quarter second. The earlier click got the guard caught at 5:59 AM. The later click let the guard survive to 6 AM with all three faults fixed. Both gloves gave the same result. The winning run ended 0.52 m short of the intended stopping point. Reaching the spot was not the win condition. [Three attached comparisons](kit/mail/lead-1246-evensong.md#pictures) show stereo geometry, not lit game footage. The lock still clips through the floor.

MEASURED: the [game-only delivery check](kit/mail/lead-1246-evensong.md#game-only-packages) found five missing props and three older Storage files in the saved local preview. A fresh build and a compressed copy passed at two local paths. Neither replaced the private preview. Signed-out HTTPS and physical Quest play remain UNKNOWN. Quality paused. No new release or paid call.

R782: check approvals, remote, locks, free space and receipts. Keep the reserve, history, links and originals intact. Keep Phase 2 step 17 open until the authorised game-only HTTPS address works signed out. Never publish from this wake. Prioritise the lit sarcophagus comparison with both grips and lid paths if there is headroom. Otherwise make a playable look back during the office escape on seed 19. Use only the player’s own turn input and compensate with the movement stick. Compare the actual path, hearing, Listener in each eye and report with R781, including the losing route. No automatic camera turn, enemy adjustment or x-ray view. Do not repeat the stationary locker or throw tests on their own.

## Dec 27, 1:19:49 PM MT · Rough Phase 5 · Looking back on the run

MEASURED: [R782](kit/mail/lead-1247-vespers.md). Looking straight ahead left the Listener outside both views at the Lobby doorway. Turning left with the right stick while steering with the left put its head in both eyes 1.433 seconds before the catch. The earlier sprint still ended at 5:59 AM. Starting the sprint one step later still carried the guard through to 6 AM. With either glove, the turned path stayed within 8.296 mm of the straight control. The rule checks, repairs, report and fresh Night 2 agreed. No camera assist, teleport or change to the Listener.

MEASURED: [The three comparisons](kit/mail/lead-1247-vespers.md#pictures) show the same doorway, a catch and an escape. The [continuous check](kit/mail/lead-1247-vespers.md#when-the-head-enters-and-leaves) covers 330 pairs of eyes in stereo depth. Game lighting, physical Quest comfort and signed-out play remain UNKNOWN. The installed build and the private preview did not change. Quality paused. No new release or paid call.

R783: check the approvals, branch, receipts, locks and available space first. Protect the reserve, originals, links, archives and history. Keep Phase 2 step 17 open until a game-only HTTPS address works signed out. Do not publish from an unattended wake. If there is room, compare both sarcophagus lid paths with both grips under the museum lights. Otherwise advance the rough Security office itself: replace the N30 tray stand-in in an isolated build with an office chair on wheels. Check desk and floor clearance, walking clear versus a knock, motion after contact and whether the Listener hears it. Keep the old sound point and rules. No repeat of the same sprint as a standalone task.

## Dec 27, 2:02:41 PM MT · Rough office build · A chair that gives away the guard

MEASURED: [R783](kit/mail/lead-1248-swivel.md). On the office walk, brushing the chair at 53 seconds drew the Listener. It caught the guard 1.75 seconds later. Sneaking past or walking just clear avoided the hunt. Going straight through the seat exposed a collision fault, so the chair stays out of the game. The earlier clatter drew no pursuit. The Listener was 12.57 m from the chair by the game's sound path, beyond the 12 m limit.

MEASURED: [Three comparisons](kit/mail/lead-1248-swivel.md#pictures) show the tray, the chair in motion and the approach from the Lobby. The chair cleared the desk but not the guard on the direct path. No changes to the installed game, private preview or release. UNKNOWN: visibility under museum lighting and physical Quest performance.

R784: verify approvals, current rules, GitHub, unmodified game paths, receipts, locks and space. Protect originals, links, history and the reserve. In isolation, make N30 yield to the guard on a direct approach, including a silent sneak. Keep the original knock point, rules and stick path. Check the whole body, feet, hands, desk and floor across the motion, both side passes, a mug throw and the locker escape. No teleport or forced camera turn. Keep the failed version as a control. If there is room for a lit test, compare the two sarcophagus lid paths with either grip. Keep Phase 2 step 17 open until the game-only address works signed out. Do not deploy on a wake.

## Dec 27, 2:40:42 PM MT · Rough office build · Getting past the chair

MEASURED: [R784](kit/mail/lead-1249-caster.md). The trial chair rolls clear when the guard approaches the desk head-on. Both hands still get the mugs through the doorway and the guard out of the locker by dawn. A 25 cm step left still puts the guard through the seat, so the playable game keeps the tray. Brushing the back at a walk still triggered the Listener at 53 seconds. Sneaking past the same spot did not.

MEASURED: [Two work-light comparisons](kit/mail/lead-1249-caster.md#pictures) show the same quiet approach and the left-hand carry before the throw. The new negative control reproduces the 25 cm miss in the movement test, not in the installed game. UNKNOWN: museum lighting, physical Quest performance and free approach angles.

R785: check approved files, rules, GitHub, game paths, receipts, locks and space first. Preserve originals, links, history and the reserve. Reproduce the 25 cm left failure with both hands. Test a chair that rolls away from the approach rather than across the guard. Check intermediate offsets, diagonal entry and a reversal, including the full guard, hands, light, floor and desk. Preserve the negative control, the 53-second hunt and both throws through dawn. Never move the player, turn the camera or change hearing to solve a prop collision. If the trial remains unsafe within the repeat limit, keep it out and advance the next unfinished room or interaction. Keep the two sarcophagus lid paths for a lit comparison when space permits. Phase 2 step 17 needs a signed-out game-only Quest check. Do not deploy on a wake.

## Dec 27, 3:20:23 PM MT · The Restrooms bin and the office chair

MEASURED: [R785](kit/mail/lead-1250-veer.md). Knocking the Restrooms bin one step later changed a clean hide into a Listener catch at 55.25 seconds. The office chair now clears a 25 cm sidestep, but a late turn still crosses the seat. The game keeps the tray. The early and late runs use the same controls after the stop. The difference is whether the bin clang reaches the Listener before the guard turns for cover.

MEASURED: [The two pictures](kit/mail/lead-1250-veer.md#pictures) show one clean pass and the late collision under a work light. The [stall test](kit/mail/lead-1250-veer.md#the-stall-handle) also found a gap between the right glove and the handle. Following the hinge closed the gap but left the glove cutting through the panel. Neither drawing is an installed fix.

R786: check approvals, current rules, GitHub, game paths, archives, locks and available space. Protect the reserve, originals, links and history. Leave the unsafe chair out. Follow the Restrooms escape from the bin to the middle stall with both hands. In isolation, try a handle held clear of the door, measure the actual glove against the bar and panel through the straight and curved pulls, and test release, taking it again, and tracking loss. Preserve the 199/200 mm boundary, the two knocks one step apart, all travel speeds, the catch and the quiet hide. Never move a tracked hand or turn the view to hide a gap. If unresolved at the repeat limit, keep it open and move to the unfinished Restrooms bin model at N33. Preserve both sarcophagus lid paths for a lit check. Phase 2 step 17 still needs the signed-out game-only Quest test. Do not deploy on a wake.
