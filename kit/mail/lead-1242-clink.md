# Throwing the mugs to lose the Listener

Horror VR Game · R777 · Dec 27, 9:42:45 AM MT · Rough night, Security office and Lobby

MEASURED: The Listener caught the guard after the one-metre sprint with empty hands or with the mugs still held. A long throw through the Lobby doorway drew it away long enough to pull the office locker open and reach dawn. A shorter throw led to a catch inside. Both hands produced the same outcomes in a controller replay of the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). This adds a reproducible escape and a failing collision example, not a new ability or a change to the game.

## The escape

After the Workshop, Armour hall and camera recorder repairs, lower the tablet. Turn back to the office shelf and take the mugs before [sidestepping to the window](lead-1241-portent.md#the-office-window). Look right. Sprint backwards one metre, stop, and throw the stack through the open door. Sneak back to the middle locker. Pull its handle just over 20 cm, then release. The Listener doubles back. It can hear the locker even on the escape.

MEASURED: On seed 19 the repairs cleared at steps 8040, 21015 and 35025. The guard took the mugs on 40972, reached the window on 41730 and ran on 41761–41775. The Listener started hunting at 41775. The long throw left the hand at 41805, cleared the doorway, broke on the Lobby floor at 41860 and took the Listener's attention on 41865. Its target changed to the crash instead of staying on the guard. The path from its previous node to the crash was 8.10 m, inside the 12 m hearing radius.

MEASURED: The guard pulled the handle on 42169. The 201 mm input crossed the 200 mm threshold. The rules registered entry on 42255. The Listener heard the locker 11.31 m away by the walkable route and turned back. By the time it got within catching distance at 42465, the entry was 3.5 seconds old. It remembers the player for 2.5 seconds. It searched from 42495, gave up at 43095 and the guard reached dawn with three repairs. The noise made the detour possible. The locker did not make the guard invulnerable.

### How far the mugs go

MEASURED: These throws start on the same step at the same point for a given hand. They share the same footpath, upward speed of 3.45 m/s, impact time and locker entry time. Only the horizontal speed changes. Paths are from the Listener's node immediately before it moves in response to the locker.

| Horizontal speed | Left-hand landing x | Path to locker | Time to reach the guard | Ending |
| --- | ---: | ---: | ---: | --- |
| 6 m/s | 28.370 m | 7.31 m | 2 s | Caught inside at 5:53 AM |
| 8.5 m/s | 30.703 m | 8.35 m | 2.5 s | Caught inside at 5:53 AM |
| 12.4 m/s | 34.343 m | 11.31 m | 3.5 s | Hidden until 6 AM |

MEASURED: At exactly 2.5 seconds the Listener still caught the guard. In the long-throw run with only a 199 mm pull, the guard survived outside without entering the locker or making an entry noise. In the empty-hand sneak, the Listener did not hunt and the locker was out of hearing range at 16.63 m. An empty-hand sprint and a sprint still holding the mugs both ended in the same catch at 5:49 AM. Survival alone is not evidence of a working grip.

### The last release

MEASURED: The same full throw on step 41840 landed on 41895. The Listener followed the crash that very beat, then heard the guard hide at 42285 and reached the locker too late. Letting go one movement step later, at 41841, still put the fragments on the floor at 41896. But the rules had already committed the catch at 41895, so no landing event reached the Listener. Both grips agreed. The gap is 1/60 second in this replay, not a measured reaction time or a promise about a physical controller.

## Pictures

- [1721 · From shelf to doorway](../../deliver/Horror%20VR%20Game%20-%201721%20-%20Left%20glove%20taking%20the%20office%20mugs%20and%20throwing%20them%20through%20the%20doorway%20in%20stereo%20depth%20-%201280x2100.jpg). Left glove taking the mugs, letting go and clearing the door. Gold marks only mug geometry in front of every other surface. No colour is added through a glove or a wall.
- [1722 · Diversion and catch](../../deliver/Horror%20VR%20Game%20-%201722%20-%20The%20Listener%20at%20the%20long%20throw%20and%20the%20catch%20after%20a%20shorter%20throw%20in%20stereo%20depth%20-%201280x2100.jpg). Top and middle: the Listener just after the long throw lands, then the locker pull. Bottom: a separate short throw, 0.30 seconds into the catch inside. The last row is not the end of the escape.

MEASURED: Each row is the guard's two 640 by 640 eye views from the recorded head pose. The mug samples remaining in the left and right eyes were 4,329/4,257 at pickup, 6,304/6,829 at release and 337/345 in the doorway. The Listener's head covered 819/811 samples on 41866 and 45,413/45,322 at the illustrated catch. The pictures show opaque depth, not the game's light. The Listener is still a stand-in.

MEASURED: There is also a sightline problem in cover. On 42466, only 510/586 samples of the Listener survived, none of them head samples. On 42496, the first view sampled during its search, 48,673/49,191 projected samples were completely hidden. On 43096 the head was back in both eyes. UNKNOWN: what the player can recognise in actual light, which cues are audible, and whether the throw is comfortable or practical on Quest. Do not turn the player or show an enemy through solid metal to force a sighting.

## The high throw fails

MEASURED: The [flight check](../../tools/lib/clink-flight.mjs) reads the drawn stack, not only its centre. It checks all 1,568 vertices and sweeps the upright bounds between steps against 34 triangles from both sides of doorway D21. The long throw crossed on steps 41819–41821 with 200.946 mm of clearance on the left grip and 201.377 mm on the right. The 1,008 fragment vertices spanned floor level to 40 mm above it. This is a check at this opening, not a collision guarantee elsewhere.

MEASURED: In the higher arc, the stack passed through the lintel. The first occupied step was 41797. On 41798, 1,032 model vertices were above the 2.1 m opening within the wall thickness on each run. Both throws still landed in the Lobby, diverted the Listener and ended at dawn. Exclude both from the escape count. This needs a physical impact test, not a change in sound timing.

MEASURED: The [flight loop](../../src/game/body.js#L171) asks the [floor-plan collision check](../../src/game/body.js#L25) only about the next horizontal point. It advances height separately and queues the landing when the base reaches the floor. It never compares the top of the stack with the top of the opening. For a fix, distinguish a hit on the near face from a hit on the underside, and verify the first actual impact and the resting pieces before judging who heard the crash.

## Repeat the escape

Use Node 20.20.2 from the repository root with the installed game data. Run one line at a time. Use a new, absent folder directly in out/work for the two picture commands. The second picture command recomputes the views from fresh starts, then compares the results against the first.

```sh
for hand in left right; do
  node tools/lib/clink-check.mjs "$hand" cast short || exit 1
  node tools/lib/clink-check.mjs "$hand" empty keep || exit 1
  node tools/lib/clink-check.mjs "$hand" edge soft || exit 1
  node tools/lib/clink-check.mjs "$hand" last late || exit 1
  node tools/lib/clink-check.mjs "$hand" still loft || exit 1
done
node tools/lib/clink-plates.mjs write out/work/repeat534
node tools/lib/clink-plates.mjs read out/work/repeat534
```

MEASURED: The [input tape](../../tools/lib/clink-input.mjs) does not steer from the Listener or set a game result. The [controller check](../../tools/lib/clink-check.mjs) starts at the title and verifies the report, chain or catch, return to title and a fresh trigger for Night 2. The [hearing check](../../tools/lib/clink-hearing.mjs) follows rule events, not generated sound. The [picture check](../../tools/lib/clink-plates.mjs) uses the same tapes. The 60 Hz movement clock and four rule updates per second are simulation clocks, not headset performance.

MEASURED: 20 title starts, 852,800 movement steps and 314,084 simulated frame submissions. The two high throws are failed geometry controls. The other 18 runs ended in 8 dawns and 10 catches. The set includes deliberate losses and a win outside cover. It is not a win-rate estimate.

- MEASURED: Input tapes a1b354900f3b1bc0034b09dbc95796ee638c557e7f3bb319d2f7906c8fa9dc4d. All controller records d89e961f981073445853fbd59a711a671bb2fcfe3e2088f5c98764291fec67b7. Cross-hand outcomes 3f318bab707bd29475fc1559bd20d17ac9c9574051333d61b2f2cee5f46fb948. Night 2 state a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8.
- MEASURED: Flights 3e76700de32ae0f60b3127d5a22a29ef32efa06359072363a2fea83754b85245. Hearing 309a12add33935d11b2271519378b0028e0e5c42ccfdb06db04d2cca94adef63. Stereo scan 7c5224a31bca0d822c71f14dcc6df0ed58a2a668979fa9485a98235676eb831e. Picture evidence 7baad7b64864cccde96d3c0f9fadaf2f5993081da6c5608ffb20c4e3fe1cd032. Joined results 5a849c59a79a1d48ac07d313142cec034ad611000d504ee32d1c900d5c805e12. Picture manifest 6fdf313efb334eb3781fd5e09fadd4c46957d376fd64f46360ac33805f1414a0.
- MEASURED: The early reader treated a throw vector as a unit vector and predicted 159.600328 instead of 12.4 m/s. It now follows the game's normalization. The initial dawn check used 5:59 AM from the last rule tick instead of the actual 6 AM report. A later high throw returned 4.650001 for an input of 4.65 m/s. The check allows 0.000002 m/s of reconstruction error on each axis. No collision or hearing tolerance was relaxed.

## The next run

MEASURED: The delivered picture check began with 2,102,812 KiB free, below the lit browser threshold. Keep the [paired lid comparison](lead-1196-crosshand.md#what-changed-hands) and the [lock landing](lead-1240-keel.md#what-changed) open. No change to the installed game, no public release and no new film.

R778: verify approvals, branch, free space, links and earlier receipts. Recover room for lit VR only from reversible, verified copies of builder-owned data. Preserve original paths and histories. With more than 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with either grip and with and without the Listener at the first ear, head, foreleg, last light and black. Otherwise build a reversible collision test for the high mug throw at D21. Make the crockery hit the lintel rather than pass through it. Follow the break, noise and Listener to a real ending. Test a near miss and both grips, retain the clean long escape, the short catch and the one-step release boundary. Do not aim the head, move the creature, change its hearing or fake a collision with a sound. Keep the installed game unchanged until the required checks pass.
