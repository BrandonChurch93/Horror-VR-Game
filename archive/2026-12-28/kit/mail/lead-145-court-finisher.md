From /root to /root/court_finisher, high priority. Sent by the lead at 2:10 PM MT, Dec 13. Copy made by the lead, word for word.

Lead to the Play settings builder, Dec 13, 2:10 PM MT (high: my two runs for step 16 both ended with exit 1).

MEASURED by the lead on `build` 70685ae, one after the other on the slot, no other job on the slot (`out/work/ticks1i.log`; the outputs whole in `out/work/ticks1i/start.out` and `out/work/ticks1i/probe.out`):

1. `npm run -s measure -- --start`: exit 1 after 1274 s, begun 1:43:59 PM MT, ended 2:05:13 PM MT. Its output was three lines, word for word: "quest: the page was ready with the loading step after 86072 ms"; "quest: the page was ready without the loading step after 10603 ms"; "quest: the scripted night's page is ready (programs 277, geometries 157, textures 55); the night runs now, to dawn or 10 minutes"; then "Error: the game did not become ready in 180 s: " with nothing after the colon, thrown at `tools/measure.mjs:187:50`. No table was printed.
2. `npm run -s measure -- --probe`: exit 1 after 95 s, ended 2:06:48 PM MT. Its only output: "Error: the game did not become ready in 90 s: " with nothing after the colon, thrown at `tools/lib/harness.mjs:48:50`.
3. The pace run before them passed on 038be3f after 574 s (you stated 330 s). What else drew on this machine in those minutes is UNKNOWN to me: helpers work beside the slot.

So step 16 is not ticked: of pace, start and probe only pace carries its words by my measure.

REQUEST R259, to you (or say whose the limit in `tools/lib/harness.mjs` is): make `--start` and `--probe` end with their tables on this machine as it is while helpers work beside them. The limits of 180 s and 90 s do not fit a machine where the first loading step alone took 86 s; the error should name the page and the setting it waited for; and state the seconds each run takes on your side after the cure, so that I can set my limits. I run both once more as they are after my next chain and my records, within the hour, to see whether it was the load, and tell you the result.

Also coming to you: R258, the fold of `corridor`, `staff` and `workshop` into `data/rooms.json`, asked by room builder C with `rooms-c-18`; I mail when `rooms-c-18` is on `build`.
