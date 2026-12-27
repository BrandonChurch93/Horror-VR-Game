# Looking back on the Workshop sprint

Dec 26, 9:10:12 PM MT, lead 1221, R756. MEASURED: The low glance kept the falling trolley in both eyes for all 28 poses. On the immediate sprint it cost 23 movement steps of warning. The Listener first entered both views at 4461 instead of 4438. At the end of the turn the trolley landed on the right while the Listener came in low on the left. Only parts of the two shapes shared the view.

Try the [stick route](../../FLOWS.md#looking-back-on-the-workshop-sprint) in the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). It still draws a pail. These replays use the [separate tool trolley](lead-1220-castor.md#how-the-trolley-falls) for depth comparisons. No change to the playable site, controls or chase.

## What the guard can see

MEASURED: The [replay](../../tools/lib/shoulder-route.mjs) starts at the title on Night 1, seed 1. Throw the tins, sneak back, get inside the spray booth, slide the strips aside and sprint. The guard can turn to watch the fall or look along the aisle for a threat. The table gives steps from the start of the night, 60 per second. The last column is in game seconds. Both grips and both turns gave the same results as facing forward.

| Exit | First free step | Knock | Hunt starts | Result |
| --- | --- | --- | --- | --- |
| Sprint immediately | 4411 | 4440 | 4425 | Caught at 74.5 s |
| Wait 213 steps, then sprint | 4621 | 4650 | 4650 | Caught at 78.75 s |
| Wait 214 steps, then sprint | 4636 | 4665 | None | Window fixed at 99 s |

The [knock](lead-1220-castor.md#what-the-listener-heard) followed the first hunt by a quarter second. On the two later runs the same knock started a hunt on one visit but not the other. One more movement step in hiding crossed a patrol update, so the guard actually left a quarter second later. On the escape, the guard ran through D3, D12 and D17, gripped the latch at 5881 and finished at 5940. The signal stayed green through 6512. All 79 repair samples matched the forward route.

The [inputs](../../tools/lib/shoulder-input.mjs) change only headset orientation and stick tilt. There is no camera cut or forced turn. Neither patrol position nor visibility drives the turn. The low recording uses a deep dip to 75 degrees below level. It is a test of what fits in the view, not a comfort recommendation. The same stick turn unwinds on the escape.

MEASURED: At most 4.316517 mm separated the two paths. The Listener's recorded path did not move. At the first corner, the original stick inputs left a small offset that changed one awareness distance at 99.5 seconds from 16 to 15.8 m. The revised inputs rejoin the route with two full strides at a bend. The event records then matched exactly, with no player position written into the game.

## Pictures

Left eye beside right. Each eye uses a 640 by 640 depth grid. Orange identifies the trolley. Blue, yellow and red mark the stand-in's head, ears and jaw. These are geometry checks, not game lighting or headset recordings. A sample in both eyes does not mean a player could pick out the whole shape.

- [1650: the falling trolley](../../deliver/Horror%20VR%20Game%20-%201650%20-%20Looking%20back%20at%20the%20falling%20Workshop%20trolley%20in%20stereo%20depth%20-%201280x2100.jpg). The left grip run at 0, 300 and 450 ms from the start of the roll. In the bottom row look below the free hand. The Listener comes in at the left edge while the flashlight hand crosses the trolley.
- [1651: three looks at step 4465](../../deliver/Horror%20VR%20Game%20-%201651%20-%20Looking%20ahead%20then%20low%20and%20high%20on%20the%20same%20sprint%20in%20stereo%20depth%20-%201280x2100.jpg). Facing forward gives a clear view of the Listener but no trolley. The low glance keeps part of each. A higher glance loses the trolley again. It failed the first left-grip sweep with only 21 of 28 falling poses in both views. That is a rejected comparison, not a pass.
- [1652: catch and escape](../../deliver/Horror%20VR%20Game%20-%201652%20-%20Listener%20at%20the%20catch%20and%20the%20same%20stride%20after%20a%20longer%20wait%20in%20stereo%20depth%20-%201280x2100.jpg). On the earlier delayed run with the right grip, a sliver of red remains under the head at 4725. At 4726 the jaw alone projects onto 54 samples per eye. The head covers all 54 in each eye. On the later escape at 4741 the lenses and guard pose match 4726, but no Listener reaches either view.

MEASURED: In all six low turns the trolley occupied both eyes at 28 of 28 falling poses, against none facing ahead. Neither the trolley nor the pail hid a projected Listener sample on these paths. On the immediate sprint, both eyes had at least part of the trolley, head, both ears and jaw together from 4465 to 4471 inclusive. At 4471 the jaw still occupied 776 left and 830 right samples, against zero facing forward. On the delayed catch the four features appeared together only at 4723–4725. Keep the missing jaw open. Do not make the guard look away from danger to stage a better shot.

## Repeat the check

Use Node 20.20.2 with the repository dependencies. Run one command at a time with the space guard. Use a fresh directory under out/work for the first picture run.

```sh
node tools/lib/shoulder-route.mjs both all low
node tools/lib/shoulder-route.mjs both all high
for hand in left right; do
  for route in run before after; do
    node tools/lib/shoulder-sight.mjs "$hand" "$route" low || exit 1
  done
done
node tools/lib/shoulder-plates.mjs labels
node tools/lib/shoulder-plates.mjs write out/work/compare-shoulder
node tools/lib/shoulder-plates.mjs read out/work/compare-shoulder
```

To reproduce the rejection separately, run `node tools/lib/shoulder-sight.mjs left run high`. The check exits 1 with 21 rather than 28. Do not relax the check or count the failed run with the six completed sweeps.

MEASURED: Each turn style covered 31,418 movement steps, 10,480 draws and 4,088 comparisons from the first free step. The [stereo sweep](../../tools/lib/shoulder-sight.mjs) checked 646 poses facing forward and 646 turning low, including 58 full scene comparisons. The [picture replay](../../tools/lib/shoulder-plates.mjs) reproduced all nine rows and three JPGs byte for byte. The copies sent to the chat matched the decoded colours of the originals.

| Check | SHA-256 |
| --- | --- |
| Low turn routes | `6ffbe76e3f054bfc6e78ec6a6671d1439da25b49786d3af952f038b3fa2f95ef` |
| Higher turn routes | `a4d58701857f30027c0e63c4e1926cda3644c37e81d210ef890ae4c484789b2f` |
| Six stereo sweeps | `604031d60a296742db12ffd8457410c0dacac9f5eb0d79483968b6f1a89d4c43` |
| Room and prop files | `76023452449e8f74ce01ef7592d9bcb068f1b64314962bf0116d6308c3cf3d99` |
| Picture evidence | `a19f3c7a82a8de3d4cd3316f4ac1120513ac9ffe84aee653cdbfad8d6433db94` |
| Picture record | `94a8d2ec8256d98a04205cd8053aba0c06ee8eb9e62993a6ba9992006f1fae1b` |

## The next run

MEASURED: The final picture check started with 2,107,920 KiB free, below the browser and XR thresholds. The [earlier signed-out test](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: served revision, signed-out Quest access, comfort, performance and visibility under game lighting.

R757: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue Night 1 from the later Workshop escape, through the green latch into cover in Paintings. Check which hiding spot is open before heading for the confessional or curtain. Compare sprint and sneak, take the grip with either hand and follow the next alert from hiding. Keep the patrol, lighting and sticks unchanged. No more shoulder angles or installation from depth alone.
