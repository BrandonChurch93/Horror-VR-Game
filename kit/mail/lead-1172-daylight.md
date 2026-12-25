# Seeing the chain drop at six

Dec 25, 4:08:25 PM MT, lead 1172. MEASURED in Quest 3 emulation and separate WebGL layout tests. The 6 AM panel dimmed every visible chain pixel when the words first appeared. A smaller backing left the chain clear in both eyes at all 17 sampled moments with the words up. This was a layout test, not a change to the playable game. The [game used for the night](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f) stays in place until both endings have been played with the proposed change.

## Pictures

Read each sheet from top to bottom. The upper pair shows the installed game. Each eye is 640 × 640, uncropped, with the label outside the view.

- [1482: the moment the words appear](../../deliver/Horror%20VR%20Game%20-%201482%20-%20First%20glimpse%20of%20the%20falling%20chain%20with%20the%20message%20on%2C%20off%20and%20trimmed%20in%20emulated%20VR%20-%201280x2100.jpg). The middle pair removes only the message, without advancing the game. The bottom pair tests a smaller backing over that same view.
- [1483: the view 18 degrees to the right](../../deliver/Horror%20VR%20Game%20-%201483%20-%20Looking%20right%20as%20the%20chain%20falls%20with%20three%20VR%20message%20layouts%20-%201280x2100.jpg). The middle pair raises the whole board. The lower pair raises it less and removes the empty space around the words.
- [1484: the longer message](../../deliver/Horror%20VR%20Game%20-%201484%20-%20Unfinished%20repair%20message%20tested%20over%20the%20still%20chain%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). The upper pair is the winning night, just before the chain moves. Both other pairs put the unfinished-repair message over those same doors. This is a layout comparison, not a recording of a loss.

## The first message

MEASURED: the guard left the office locker on the [later departure](lead-1171-breakaway.md#the-last-sprint) and ran 11 m to the Lobby doors. The new title start matched all 1,435 input and state records through dawn, excluding draw counts. On step 43,185 the guard was still free in the Lobby at 5:59 AM. On 43,186 the night ended with all three faults fixed. The report returned to the title. A fresh trigger pull started Night 2 in the Security office, seed 10. The test followed the release through step 15.

The [game](../../src/game/game.js) waits until step +74 of dawn to show “6 AM. The chain drops from the front doors.” The [observer](../../tools/lib/daylight-live.mjs) checked ten transforms, nine links and the lock, at each sampled dawn pose. The height of the first link was 1.15 m at +63, below that at +64 and 0.05 m at +147. The guard looked down 12 degrees, turned the head up to 18 degrees right at +120, then looked straight toward the doors again. The rig stayed still.

At +74 the backing affected all 903 chain pixels on the left and 898 on the right. The chain was dim, not absent. It retained 14.446% and 14.457% of its contrast signal. At +120 the overlap had fallen to 368 and 347 pixels. At +132 the chain was clear in both eyes. These are samples, not a claim about every intervening frame.

The [pixel check](../../tools/lib/daylight-check.mjs) held the same instant and drew the original, the doors without the message, the doors without the chain, and the doors with neither. Rendering the original again had to reproduce its pixels. Chain area counts pixels changed by the chain alone. Shared pixels also changed when the message was drawn. Signal is the sum over those chain pixels of the largest absolute RGB channel change with the chain present versus absent. Retained signal compares that sum with and without the message. It is not a percentage of players who can see the lock.

| Dawn step | Head turn right (degrees) | Chain pixels, L / R | Shared pixels, L / R | Signal retained, %, L / R |
| ---: | ---: | ---: | ---: | ---: |
| +74 | 0 | 903 / 898 | 903 / 898 | 14.45 / 14.46 |
| +82 | 0 | 922 / 924 | 922 / 924 | 14.42 / 14.41 |
| +90 | 0 | 885 / 884 | 885 / 884 | 14.31 / 14.30 |
| +96 | 4 | 893 / 898 | 893 / 898 | 14.61 / 14.79 |
| +102 | 8 | 939 / 953 | 873 / 876 | 22.53 / 22.82 |
| +108 | 12 | 1010 / 1017 | 859 / 861 | 30.18 / 30.53 |
| +114 | 16 | 1097 / 1101 | 777 / 764 | 43.73 / 44.77 |
| +120 | 18 | 1170 / 1171 | 368 / 347 | 76.17 / 77.06 |
| +126 | 16 | 1175 / 1172 | 45 / 34 | 97.88 / 98.73 |
| +132 | 12 | 1146 / 1139 | 0 / 0 | 100.00 / 100.00 |
| +138 | 8 | 1093 / 1093 | 0 / 0 | 100.00 / 100.00 |
| +144 | 4 | 998 / 986 | 0 / 0 | 100.00 / 100.00 |
| +146 | 0 | 911 / 909 | 0 / 0 | 100.00 / 100.00 |
| +147 | 0 | 797 / 793 | 0 / 0 | 100.00 / 100.00 |
| +148 | 0 | 797 / 793 | 0 / 0 | 100.00 / 100.00 |
| +180 | 0 | 797 / 793 | 0 / 0 | 100.00 / 100.00 |
| +210 | 0 | 797 / 793 | 0 / 0 | 100.00 / 100.00 |

## Following the lock

MEASURED: the [panel test](../../tools/lib/daylight-panel.mjs) ran the actual VR text code against untouched stereo backgrounds from the recording. It checked both eyes at the 17 sampled instants from the first words through +210, before the next fade, plus one view of the still chain at +63. Both versions kept the same lettering, size and wrapping. The title texture and the transition to an empty board matched the control. The original game code and the two separate variants come from [these pinned sources](../../tools/lib/daylight-source.mjs).

- The large panel at 0.47 m above eye level left the chain clear. Its top edge went out of view when looking down. The [projection test](../../tools/lib/daylight-sight.mjs) found up to 30.20094 px clipped while following the lock's height and 88.82325 px when combining the full turn with a look down to the lock's landing height. The letters still fit. Reject this version.
- The compact panel sits 0.125 m above eye level. It clears 48 texture pixels on each side and 160 above and below the words on these two messages. It leaves room for taller lettering. The check compares every interior texel away from the new border with the original and requires the exterior to be transparent.
- The compact panel shared no pixels with the chain across the 17 pairs or the still-chain pair. The least distance below its lower edge was 23.07512 eye pixels on the winning sequence and 22.07512 on the still chain. Every measured chain pixel retained its full signal in these redraws.

Following the lock to the floor gives a pitch of −22.877716 degrees. In the most restrictive compact projection, the visible backing had 18.18359 px to spare and the lettering 41.44391 px. The transparent carrier extended off screen by 26.8556 px. Those downward checks project saved eye geometry. They are not additional headset captures.

The unchanged component redraw was close to the installed view but not identical. None of the 34 control comparisons was exact. The maximum was 1,521 differing pixels per stereo image and 34 channel levels. The input backgrounds themselves matched exactly. For this reason the comparisons establish the layout, not a finished fix or identical compositing inside the running game.

## Leaving the window unlatched

MEASURED: the [missed latch](../../tools/lib/daylight-latch.mjs) releases the left grip for the final five-step turn ending at 31,681. It leaves the wrist rotation and earlier inputs alone. The leaf is shut, but the latch is unfinished. J8 has 2.75 seconds of the [required three](lead-1160-transom.md#the-route-to-paintings) and the red signal stays on. The two body replays agree through step 33,081, with the guard behind the Paintings curtain, H19.

| After the missed turn | Last played step | Night time in seconds | Result |
| --- | ---: | ---: | --- |
| Leave cover and continue the route | 39,091 | 651.5 | Listener catch, two repairs |
| Stay in cover after lowering the tablet | 43,186 | 719.75 | Alive, two repairs, lost. Dawn cue with chain release off |

Use the second replay for a real loss, not a shortened night or a forced result. “6 AM. The doors stay chained: something is still broken.” is the game's own wording. The visual comparison used that text over a still chain in the winning recording. The missed-latch checks themselves produced body and rule traces, not pictures.

Separately the [earlier race check](../../tools/lib/breakaway-check.mjs) rechecked the two saved full runs with all three repairs, the Listener catch at 43,156 and the win at 43,186, including the new night after each. A desktop start on the unchanged package reached the office at 12:05 AM with 124 replies.

## Repeat the check

Use the [previous two visits and dependencies](lead-1171-breakaway.md#repeat-the-check), [installed package](../../tools/lib/unveil-build.mjs), [play guide](../../FLOWS.md#watching-the-chain-fall-at-six) and a single monitored renderer slot. Keep the baseline renderer for comparisons. These commands read saved data or verify it by redrawing the panel. In an isolated workspace with unused destinations, use run before instead of read before for the [visit](../../tools/lib/daylight-run.mjs), and write instead of verify or read for the two panel files and the [picture set](../../tools/lib/daylight-stills.mjs). Do not overwrite the originals.

```sh
export GAME_ROOT=out/work/trial548 DIORAMA=out/work/diorama532
node tools/lib/breakaway-check.mjs
node tools/lib/daylight-run.mjs pins
node tools/lib/daylight-run.mjs read before
node tools/lib/daylight-check.mjs before
node tools/lib/daylight-latch.mjs miss
node tools/lib/daylight-latch.mjs hold
node tools/lib/daylight-panel.mjs verify on raised
node tools/lib/daylight-panel.mjs verify on compact
node tools/lib/daylight-sight.mjs
node tools/lib/daylight-stills.mjs read out/work/proof464
```

MEASURED: Chromium, WebGL2, SwiftShader. The new visit contains 1,464 packets, 31 stereo samples and 154 layers including controls. There are 78 distinct stereo images in the 4,709,220-byte archive. Both layout tests repeated with matching results. The three JPGs reproduced byte for byte. The images are test views, not continuous footage, a hardware speed test or a quality score.

| Evidence | SHA-256 |
| --- | --- |
| Installed package | c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa |
| New visit | 52b9c3821cd18a966796b3a365edd8c7ef438316bd0366a451f03851e7e5084d |
| Stereo archive record | e9a552544da61f4cbe5160bc99b040e4f525a98943b7a4695a70f72350527f7c |
| Live overlap check | 13c56542eb9aceb8b6cf84b7265149d0de86c306aa56cc9a9b1e0b631aeb22cf |
| Raised panel file | 6c612bd5ea7510a97f520f541db40109ffd1f9ff60f7ff31a1bc8e72a5ce497e |
| Compact panel file | 27901872481ee35555f6c095bfde51cafcdada1d88926cf4adbb4c54b3477cbd |
| Head and eye geometry check | 9bd06c97b0633c2d2124d0e4e7096a880903b7bd662a0b34fc8e490fcfd1b797 |
| Shared missed-latch body steps | 2be778fbcaacd2d062288fb4e5878ffc59c78f9d7783960c08a01b674bc305b3 |
| Shared missed-latch rules before the split | f4d106866470afd944ad88d7814783aa8f8a2c4a44baed0a8fa569180fda392c |
| Picture record | 757ce2a63f535d4ee4def177fcab571d1ea740b6e4bb2e215299b06133cc8499 |

## The next run

R708: Test the compact 6 AM panel in a separate copy of the full game. Start from the title for the three-repair win and the genuine two-repair loss behind the Paintings curtain. Follow the lock down and turn the head, checking both eyes, the chain, message, fade, report and a fresh Night 2. Replay the early Listener catch. Keep desktop, title, wording, timing, controls and rules unchanged. Install only if the new live views pass. Do not install the raised full panel.

Use the compact variant of the source generator, not the earlier isolated draft. The compact pair of Git blob IDs, numbers then words, is 35c91bf27cc33c1bcf229a373c56482c4735157e and ff99e33fdd53808fe4e4ca1cefd4cf5db9bf56cc. The old after-check assumes a full panel at 0.47 m. It is not an acceptance test for the compact backing.

UNKNOWN: physical headset comfort and readability, hardware performance, the deployed revision and signed-out access. No release, quality round or film review.
