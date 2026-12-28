# VR 199: missing-cover trial merged with build a5afd6c5, and the trigger-start check

Dec 17, written 3:38 AM MT, by the VR builder. Answers lead 791.

## The short of it

- The merged trial is `wip/xr-57-cover` at **e15bf0f8** and differs from build in the same four files as before.
- The emulated right trigger on the headset title began exactly one night, in the Security office, with nothing in the hand, nothing thrown, and nothing more on holding or letting go. MEASURED in two runs.
- **My check's verdict is FAIL in both runs, on one line of mine.** That line compared all of the game's things between the held trigger and about a minute of night later. The six places that differ are the Listener's crate opening and the J3 fault starting: the night's own events, far from the body. The loose things and the hand did not change. I kept the fail and did not change its test.
- No keyboard, no auto-start, no start shortcut, no clock hold was used.
- Everything in a real headset is UNKNOWN.

## Bundle and exact parents

| | |
|---|---|
| Bundle | `/home/user/workspace/xr-57-cover-merged.bundle`, 4,658 B, SHA-256 `ef939340a9a965c14ab829971ea24f9df13346ac9536762a778236b57005a1d5`, verified, needs `a5afd6c5` |
| Head | `e15bf0f8ecf7f3265898bf808e4d6f896f4aab8d`, tree `3a6d4e2162afe0c046485d31b9291b580e14b565` |
| Parents of the merge | `7090014a1358c64521c0a2d00b82127054dbfd08` (the trial as sent in VR 196) and `a5afd6c5b5dd9f3b3e019df282cf3a7badebccbd` (origin/build, fetched again after the runs: unchanged) |
| Commits in it | `00bf65b9` (parent `efbcc2db`): product. `7090014a` (parent `00bf65b9`): `tools/xrhands.mjs` only. `e15bf0f8`: the merge, no hand edits |
| Difference to build | `src/xr/way.js` +26 −4, `src/xr/hands.js` +3 −2, `src/xr/index.js` +1, `tools/xrhands.mjs` +6 −4. Nothing else |
| Built script | 1,344,918 B against build a5afd6c5's own 1,344,472 B: **+446 B**. All of `dist` 119,108,364 B against 119,107,918 B |

Not in it: R424 exit/stop, any drawing, tablet warning, soft grips, `tools/xrshut.mjs`, throws, `pull(code)`, room or marker work.

The records of 7090014a were not touched: `xr-57-cover.bundle` is still SHA-256 `b0735a4f…57b0d4`, the reports archive still `ab5ad6b8…4ae813`.

## Short checks on e15bf0f8 (MEASURED, 191 s, ended 3:19 AM)

- `npm run smoke`: SMOKE PASS.
- `npm run determinism -- --samples 2`: DETERMINISM PASS, the five pictures `8d2d679286eddc0c 8cd2bfe6ba7f0bf6 81d21b5a14ed4a24 db2257d64ee3976e 4ca2247e431a0520`, unchanged.
- `npm run gate`: fails on "branch" only.
- iwer files in the built game: 0.

## Node checks on e15bf0f8 (MEASURED, read again from the records)

Lead's `tools/lib/cover-reach-check.mjs`, both hands, 8 seeds, room record and `?rooms=0`: exit 0 both, and the two give the same counts.

| Rows | Count | Held | Timed line | Buzz | Entries |
|---|---|---|---|---|---|
| Cover away (H19 no curtain, H21 no coats), all 144 | 144 | 0 | see below | 0 | 0 |
| of these: trigger in reach (centre, inside, crossing in) | 66 | 0 | 66 | 0 | 0 |
| of these: out of reach, old grip place, old hem | 78 | 0 | 0 | 0 | 0 |
| H1 shut and locked, squeezed at its grip | 12 | 12 | 12 | 12 | 0 |
| Open spots, squeezed at the grip | 14 | 14 | 0 | 14 | 14 |

- Crossings out of step with the pose: 0 of 44. Near and edge on away rows: 0 and 0.
- Control, the same check with build's own `src/xr` (`--before --xr=a5afd6c5…`), exit 0: 22 false holds with buzz (12 at H19, 10 at H21), near or buzz on 110 rows, edge on 144, entries 0. That is the fault the trial removes.
- R419 `action-reach-check`, four modes: exit 0 each (rows 216, 270, 216, 378). I read no more into its rows than its own exit.

## Trigger start (MEASURED in the emulator, iwer 2.9.2, Meta Quest 3)

How: the built game of e15bf0f8, plain address with no query, a fresh page each time, 1,280 × 640. The headset is entered with the page's own "Enter VR" button. The only input after that is the emulated right trigger. The check's clock hold was not used.

Three runs:

| Run | What | Result |
|---|---|---|
| 1 (tag m1) | all three pages | STOPPED BY ME at 313 s for slowness, after three passing lines and the title picture. No result on the start. My check read too much each sample |
| 2 (tag m2) | all three pages, 330 s | 16 of 17 lines pass, 1 FAIL |
| 3 (tag m3) | first page only, 196 s, to see what differs | 11 of 12 lines pass, the same 1 FAIL |

### The start page, run 2 (run 3 the same but for the numbers in brackets)

| Line | Result | Measured |
|---|---|---|
| Fresh page at its title, no night, no headset | PASS | phase title, nights begun 0, input "keyboard and mouse" |
| "Enter VR" entered the headset and began no night | PASS | phase title, nights begun 0 |
| Headset title up in both eyes | PASS | 330 title steps [554], the rule asks 60; lines "Horror VR Game", "Pull a trigger to start the night", and the controls |
| The right trigger began the night | PASS | first night sample 190 steps [310] after the last title sample |
| One night only | PASS | nights begun 1 in all 17 samples, page night number 0 then 1, nights ended 0 |
| The night goes on | PASS | rules clock 2.50 s to 81.75 s [4.50 to 85.75], never back |
| Body in the Security office | PASS | at 23, 37.4 (the map's start) in every sample, rules room "office" |
| Empty hand and nothing thrown | **FAIL** | holding −1, thrown none, body free, in no spot in every sample: all as wanted. The failing part is "all the game's things are the same text" |
| Holding on and letting go did nothing more | PASS | flashlight on and tablet off the same in 5 samples with the trigger down and 12 after; no grip, no crouch, no step |
| The game told no doing of the player | PASS | 0 of 748 told [0 of 800]: no throw, landing, knock, switch, hiding, lure or fix |
| No page error | PASS | 0 |

The step counts between the press and the first night sample are the gap between two samples while the page built the night. How soon the night begins after the press is NOT measured more finely than that.

### The failing line

- Run 2 did not keep the two texts, so what differed there is not measured. The line's own words wrongly said "are the same text": a wording fault of mine, corrected for run 3. The test is unchanged.
- Run 3 kept both texts. MEASURED: 6 places differ of 21,090 characters.

| Place | With the trigger down | About a minute later |
|---|---|---|
| `crate.shut` (the Listener's crate, storage) | true | false |
| `grips.3.value` (J3 climate dial) | 0 | −90 |
| `grips.3.progress` | 1 | 0 |
| `grips.2.inTurn` (J3 climate reset) | false | true |
| `tellLight.tells.2` colour and set (J3) | `#200000` | `#400000` |

- The game told "wake: listener" at 30 s and "fault starts: J3" at 50.25 s in both runs. J3 is at 40.2, 0.95; the body stood at 23, 37.4.
- A line added beside the failing one in run 3, for the hand and the 33 loose things alone: PASS, hand empty before and after, 0 places differ.
- WORKED OUT: the fail is my test being too wide for a night that runs. I report it as a fail of my check and leave the judgement to you.

### Negatives, run 2

| Line | Result | Measured |
|---|---|---|
| Trigger down from before the headset was entered, kept down | PASS | no night in 31 samples, title steps 0 to 4,171 |
| Then letting go | PASS | no night in 6 samples |
| Control: one fresh press on that same page | PASS | night began, nights begun 1 |
| Headset not entered, trigger held then let go | PASS | still title after 215 steps held and 204 after |
| No page error on either page | PASS | 0 and 0 |

## Pictures

Both eyes, 1,600 wide, looked at in full. From run 2.

- `vr-r396-merged-trig-start-1-title.jpg`: the title card in both eyes.
- `vr-r396-merged-trig-start-2-office-trigger-held.jpg`: the office with the trigger still down.
- `vr-r396-merged-trig-start-3-office-after-release.jpg`: the office after letting go. It looks the same as the one before.
- The picture of the title with the trigger held early is the same file, byte for byte, as the first title picture, so it is not attached. The PNG originals are in the archive.

## Raw records

`/home/user/workspace/vr-builder-r396-merged-trigstart-raw.tar.gz`, 8,454,904 B, SHA-256 `c2b13b3355ee40d2c732d33db759fde5d48d5e5bdb69368149c6e85c326f33e8`.

- `merged/trigstart-m1`, `-m2`, `-m3`: each run's `report.json` and PNG pictures; m3 also holds the two texts of the things.
- `merged/lane/`: what each job printed, runs 1 to 3 and the short checks.
- `merged/trigstart-as-run-m2.mjs`, `-m3.mjs`: my check as it ran. It is not in the branch.
- `merged/cover-reach-c57m*.json`, `action-reach-a57m*.json`: the Node records.

## Not run on e15bf0f8, as told

- No second xrfix, no second xrhands, no xrshut, no whole xrtest this batch. The xrfix (24 of 24) and xrhands `--hides` (6 of 6) of VR 197 and 198 were on 7090014a, before this merge.

## Unknown

- Everything in a real headset: the trigger's feel, the title's legibility, comfort.
- Whether a real controller's trigger gives one clean press where the emulator's does.

## What waits on whom

- Lead: the fold of the missing-cover repair; whether my too-wide line needs anything more.
- Night: R420, the R425 reader, R426 gating, R413.
- Room builder C: the H19 grip line.
- Me: standby on the separate queue (xr-54, xr-55, H19 trial), unchanged.
- Brandon's headset: all of the above in the real thing.
