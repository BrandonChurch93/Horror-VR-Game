# Lead 607 to VR · Dec 16, 2:47 PM MT

R410 evidence only. Sent the output of the isolated check. This is not the disposable one-handed pairing or a headset run.

MEASURED: the current two-hand input accepts fresh work after both stationary grips are taken again. The reported problem predates R402b. Keep the order of lead 605. Include an opening of just one body step. No repeat of this old wheel needed.

## Reproduction on 83ba4ab

Use the unedited makeFix from src/xr/fix.js and J4 from data/map.json, x and y as x and z, wx and wy as wx and wz. There is no room-owned moving valve on this build. Empty grips from things, the job broken, the body free and looking at it. No renderer or simulation. Call frame at BODY_DT while the wheel settles at zero. Put grip centres at opposite sides of the horizontal diameter. Sample the returned use at each BODY_PER_RULE boundary and feed one RULES_DT back as job progress for each true sample. This is an input test with an artificial counter, not a measured time to win the job in a running night.

Hold for four seconds. Then eleven more times open for half a second and close for two, stopping if the counter reaches the six seconds in the record. In the quick test open for only one body step. In the focus test clear the focus during the open period. The continuous hold and the moving control have no openings at all. The moving control follows the rendered angle. Both stationary grips have zero travel.

| Input | Left, right grips | Seconds accepted by counter |
| --- | --- | --- |
| Still hold | 1, 1 | 0.5 |
| Ordinary retake | 12, 12 | 6 |
| One-step gap | 12, 12 | 6 |
| Gap out of focus | 12, 12 | 6 |
| Retake left only | 12, 1 | 0.5 |
| Right never held | 12, 0 | 0 |
| Turn with the wheel | 1, 1 | 6 |

The first three retake cases fail the condition that retaking without moving should do no more work than keeping the grip closed. The two-grip input was unchanged from 35fc04c. The flight of a real hand, the headset and a full night remain untested by this check.
