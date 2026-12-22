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
