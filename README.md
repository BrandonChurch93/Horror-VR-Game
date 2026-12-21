# Horror VR Game

A night-guard horror game for the web, and the showcase film made from it. You are locked in an old museum from midnight to six. Three things wake during the night. Fix what breaks, hide, watch the cameras, and live until dawn.

The `build` branch is playable with a keyboard and mouse. It also has a WebXR mode with stick movement, not teleporting. The creatures and sound are temporary. The showcase film will be recorded from the game itself.

## Start a night on your computer

In a fresh checkout of `build`, use Node.js 20.19 or newer in the 20.x line, or 22.12 and above. From the game folder:

```sh
npm ci
npm run dev
```

Open the local address Vite prints in a WebGL 2 browser. Click to start or press Enter. You begin at the Security office. Fix all three faults and survive until 6 AM. Reaching dawn with an unfinished job leaves the doors chained.

| Action | Controls |
| --- | --- |
| Move and look | W A S D and mouse. If the page cannot hold the pointer, drag with the left button. |
| Run or sneak | Hold Shift to run or Z to sneak. C toggles crouching. |
| Check the museum | Tab raises or lowers the tablet. Keys 1–9 switch cameras. F switches the flashlight. |
| Use or hide | Press E at a prompt. Press it again to leave a hiding spot. |
| Repair a fault | Stop at the prompt and hold E. You can look around while you work. |
| Distract a creature | Click to pick up an object, then click to throw it. |

For Quest 3, follow the [headset setup](src/xr/HOW-TO-PLAY-IN-VR.md) and [first walk](src/xr/FIRST-WALK-IN-VR.md). Choose **Enter VR before starting the night**. Then use a trigger at the title. The build has been tested in emulation. Comfort and performance on a real headset are still unknown.

## Try the same first alarm twice

Open the local site at `/?mode=live&tier=quest&seed=666`. This selects the lighter graphics on a normal browser; it does not put you into VR. Stay in the office and watch the tablet until the burst pipe appears in Storage. Lower it, head through the Lobby and turn north into the Great Hall.

Try two routes. **Reload the page** before each attempt: starting another night at the title without reloading advances the seed.

- Sneak toward the Service corridor and into Storage. Hold E at the valve. If the Listener comes close, you can turn to watch it without moving your feet. Even sneaking makes noise at close range.
- Run for the hollow tree in the Great Hall and press E as soon as the hiding prompt appears. Wait for the search to pass, then press E again to get out. The flashlight switches off when you hide; press F outside if you want it back. The pipe still needs fixing.

### Try the hollow tree with controllers

Use the same address and choose **Enter VR** at the title. Start with either trigger. The left stick moves you; click it while moving to sprint, and let it return to centre to stop running. Turn with the right stick. These sticks stay the same when you swap the flashlight hand.

1. Press X to check the tablet (A if the flashlight is in your left hand). Lower it with the same button. Walk through the Lobby into the Great Hall. When the Listener closes in, back away, run around the pier and face the split in the hollow tree.
2. Look down at the cloth. With the flashlight in your right hand, reach across to the upright bar on the **right** of the cloth with your empty **left** hand. Squeeze the side grip there and slide the bar **20 cm left**. With your right hand free, start on the left and slide right. Squeezing alone won't hide you.
3. Once inside, let go. Wait for the search to pass. Find the new bar just below eye level, squeeze again and slide **15 cm** toward that hand's side. Keeping the original grip squeezed won't get you out. The pipe is still broken.

Other hiding places use the **side grip** too. Pull a door toward you to enter and push it away to leave. Slide a cloth across its opening. For a bare bar, a fresh squeeze is enough. If you’re carrying an object, use that hand’s trigger on the edge instead of the grip. The movement stays the same.

## Rebuild the balance test

The browser does not need the distance table. To run the separate rules simulation, regenerate that local file first:

```sh
npm run nav -- --rebuild
npm run balance
```

See the [build plan](MASTER-BUILD-PLAN.md), [current progress](kit/PROGRESS.md), [replay instructions](FLOWS.md) and [builder rules](AGENTS.md). Do not commit `data/dist.u16`.
