# Progress

The Builder's memory. Read it at the start of every run and after every compaction. Keep every section. Write `none` where there is nothing.

## Status

- Build: running since Dec 10, 2026 (Brandon: "You may start build everything start to finish")
- Phase: 0, Ground truth
- Review: not reached
- Quality check: not reached
- Extensions: 0
- Shared rules: `kit/shared/` copied from `studio-workflow` at commit 165d26fc1d74
- Review page: none
- Live address: none
- Repo: public, branch `build`
- Wake-up: see "Running jobs"

## Latest pictures

- `deliver/Horror VR Game - 01 - Approved creatures and catches the build is held to - 1600x1540.jpg` (sent with the first status, Dec 10)

## Clock

36 hours, picked by Brandon on Dec 10, 2026 at 11:27 PM MT ("Set the quality clock to 36 hours"). Not started: it starts when the first unit has no stand-in left. Used 0, left 36.

## Phases

| Phase | Plain summary (one line) | Brandon receives | Status |
| --- | --- | --- | --- |
| 0 | Ground truth: repo, kit, scaffold, tools, measurements | The plan and the first status | in progress |
| 1 | The look sample: the Sculpture court finished to the Film setting | One still beside its room picture, a six second clip | pending |
| 2 | The grey-box night: the whole game on stand-ins | The live address and how to open it on the Quest | pending |
| 3 | The museum: the other 13 rooms | Each room's still as it lands | pending |
| 4 | The three creatures, one at a time, with their catches | A sheet, two stills and three catches per creature | pending |
| 5 | Hands, jobs, hiding, screens: the finished game | The live address and a capture of a full night | pending |
| 6 | Sound, once there is a budget | Audio clips to judge | waiting on Brandon's number |
| 7 | The film: takes, cameras, cut, preview | The preview film. Review stop | pending |
| 8 | Quality finish, final render, delivery | Both cuts, portfolio files, review page | pending |

## Phase 0 steps

- [x] Project folder, approved pictures with hashes, map data, simulator copied in
- [x] Kit written: `kit/00` to `kit/13`, `AGENTS.md`, configs
- [x] `config/rules.json` made from the Round 15 sources; `npm run balance` matches Round 15
- [x] Master plan assembled and shared
- [x] Repo created and `build` pushed (public, `https://github.com/BrandonChurch93/Horror-VR-Game`)
- [x] Wake-up set: "Horror VR Game - build wake-up", every 15 minutes, until Jan 1, 2027
- [x] `npm run clock`, `npm run gate` (approved-picture hashes, file sizes, keys, free disk, branch). Scores live in `kit/SCORES.json`
- [ ] Vite and three r187 scaffold; settings quest, desktop, film; seeded random; fixed steps
- [ ] The frame interface `window.__game` and `capture` mode; `npm run still`
- [ ] `npm run determinism` on a test room
- [ ] Frame time per setting on a test room in the test browser; largest picture; record
- [ ] Blender 4.5.3 into `/home/user/workspace/tools/`; a test bake and a test export
- [ ] `tools/nav`: rebuild `data/dist.u16` from `data/nav.json`; path search on demand with a parity test
- [ ] Simulator moved to shared modules for browser and Node, results unchanged

## Units

| Unit | State | Rounds run | Score | Lowest of the five | Commit | What ended its loop |
| --- | --- | --- | --- | --- | --- | --- |
| Room: Sculpture court | not started | 0 | | | | |
| Room: Great Hall | not started | 0 | | | | |
| Room: Armour hall | not started | 0 | | | | |
| Room: Antiquities | not started | 0 | | | | |
| Room: Paintings | not started | 0 | | | | |
| Room: Lobby | not started | 0 | | | | |
| Room: Service corridor | not started | 0 | | | | |
| Room: Security office | not started | 0 | | | | |
| Room: Restrooms | not started | 0 | | | | |
| Room: Staff room | not started | 0 | | | | |
| Room: Loading dock | not started | 0 | | | | |
| Room: Storage | not started | 0 | | | | |
| Room: Workshop | not started | 0 | | | | |
| Room: Plant room | not started | 0 | | | | |
| Creature: The Statue (S22) | not started | 0 | | | | |
| Creature: The Lamplighter (M47) | not started | 0 | | | | |
| Creature: The Listener (L7) | not started | 0 | | | | |
| Catch C1 | not started | 0 | | | | |
| Catch C2 | not started | 0 | | | | |
| Catch C3 | not started | 0 | | | | |
| Catch C4 | not started | 0 | | | | |
| Catch C5 | not started | 0 | | | | |
| Catch C6 | not started | 0 | | | | |
| Catch C7 | not started | 0 | | | | |
| Catch C8 | not started | 0 | | | | |
| Catch C9 | not started | 0 | | | | |
| Hands and flashlight | not started | 0 | | | | |
| Tablet | not started | 0 | | | | |
| Title screen | not started | 0 | | | | |
| The film | not started | 0 | | | | |

### Parts

none yet

## Sound

- ElevenLabs budget: 0. Brandon has not given a number (asked Dec 10, 2026; recommended 45,000, lean 33,000)
- Ledger: no calls made, 0 credits spent

## Workspace record

MEASURED Dec 10, 2026:

- 2 processor cores, 7 GB memory, 9.9 GB free disk, no graphics card
- Test browser: Chromium at `~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`, driven by `/home/user/workspace/horror-plan/node_modules/playwright-core` (1.59.1) with `executablePath` set. Without `executablePath` it fails
- WebGL2 by software (SwiftShader through ANGLE), largest texture 8,192, floating-point render targets yes. Launch flags: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`
- Balance run: 1,500 nights for each of three scripted players in 41 s
- Frame time per setting: not measured yet

## Tool record

MEASURED Dec 10, 2026:

- Package registry: three 0.187.0, iwer 2.9.2, @iwsdk/core 1.2.0, three-mesh-bvh 0.10.1, three-gpu-pathtracer 0.0.31, postprocessing 6.39.6, n8ao 2.1.1, @recast-navigation/core 0.44.0, @dimforge/rapier3d-compat 0.21.0, vite 8.4.2
- Blender 4.5.3: `https://mirrors.ocf.berkeley.edu/blender/release/Blender4.5/blender-4.5.3-linux-x64.tar.xz` or `https://mirror.clarkson.edu/blender/release/Blender4.5/blender-4.5.3-linux-x64.tar.xz` (377 MB). `download.blender.org` answers 403. Not installed yet
- Python: 3.12 and uv; pip has trimesh, pymeshlab, xatlas, fast-simplification
- Reachable: Poly Haven, the Smithsonian 3D collection, ambientCG. Not reachable: the Met address tried (410), SMK (502)
- ElevenLabs: a saved key for `api.elevenlabs.io` exists in Brandon's vault (found by host through the custom-credentials skill; the handle is not written in this repo). Not used
- Tripo: no connector and no key. Route: custom connector at `https://msapi.tripo3d.ai/mcp` (STATED by Tripo)
- Cloud graphics card: `pplx gpu run`, T4 by default. Not used. Ask before anything larger
- three r187 is also in `/home/user/workspace/horror-map/vendor/`

## Pinned versions

none yet (set when `package.json` gets its dependencies)

## Render budget

none

## Judged list

none

## Look lock

none

## Decisions made by the Builder

- Dec 10: "This looks great" read as accepting the three Round 15 picks: wakes at 0:30, 4:30 and 8:30; one Balanced night with a hidden tuning panel; three faults a night.
- Dec 10: WebGL2, not WebGPU. Software WebGL2 is MEASURED working here; frame-exact capture matters more than new features.
- Dec 10: the rules engine is the Round 15 simulator itself, shared by browser and Node, so the balance that was approved is the balance that ships.
- Dec 10: the Sculpture court is the look sample.
- Dec 10: every job is one-handed (Round 15), J4 included.
- Dec 10: the Statue's catch plays as the light failing, so "frozen while lit" is never broken.
- Dec 10: a "first night" switch is added to the tuning panel, off by default (see `kit/13-AUDIT.md`).
- Dec 10: sound cap recommended at 45,000 from the cue list in `kit/11-SOUND.md` (an earlier working figure of 50,000 was replaced by the list's own sum).
- Dec 10: wake-up every 15 minutes, the shortest allowed, so gaps between runs stay short.
- Dec 10: working alone until Brandon allows helpers.
- Dec 10: creature descriptions in the kit were corrected against the approved pictures (the Statue wears a worn dark suit with a bronze head and hands; the Lamplighter is pale, not black, and has no eye in its mouth). Lesson: look at the pictures before writing or judging anything about a creature; never describe one from memory.

## Notes from Brandon

- Dec 10, 10:38 PM MT: "This looks great, I say let's go ahead and write the master build plan. Make sure you do plenty of auditing and really consider the planet itself. We wanna make sure this is a fun, and balance experience for the user, and it will make an incredibly cinematic and horrifying showcase at the end. Once you finish the bill plan, make sure there's nothing that's gonna make you work really really slow or cause blockers or anything. Everything looks good. You may start build everything start to finish." Heard as: "plan itself", "build plan".
- Dec 10, 11:27 PM MT: "Set the quality clock to 36 hours". Applied: `quality.hours` is 36 in `config/showcase.json` and `kit/CLOCK.json`.

## Probe results

none

## Declined issues

none

## Open items

none

## Review items not done

- Fresh reviewers (quality-bar rules 30 and 41): need helper agents; waiting on Brandon.
- The house comparison sets (`anchors/`): not in `studio-workflow`; scores are the builder's beside the approved pictures.
- One line to Partner when waiting on Brandon (house rule 22): no Partner address recorded for this project.

## For Brandon to decide

Asked Dec 10, 2026, 11:07 PM MT:

1. ElevenLabs credit cap (recommended 45,000; lean 33,000).
2. Creature meshes: connect Tripo Studio (recommended), or use the fallback.
3. Helper agents: allow or not.

Answered: quality hours, 36 (Dec 10, 11:27 PM MT).

Later: a public address for the Quest test, his headset walk test, the game's title, trailer music, final resolution, the render on his gaming PC.

## Running jobs

- Wake-up automation "Horror VR Game - build wake-up", id `0bb89307-7e4d-4b10-95b7-d33c53d4671d`, every 15 minutes (America/Boise), ends Jan 1, 2027, delivers into the planning chat. Pause it at a quality check, the Phase 7 review, BUILD COMPLETE, or when everything left waits on Brandon.

## Running agents

none

## Rounds

none

## Final scores

none

## QA results

- Balance, Dec 10: careless 4.7, average 54.7, careful 71.2 percent wins over 1,500 scripted nights each. Round 15: 4.7, 54.7, 71.2. PASS.
- Approved pictures, Dec 10: 23 of 23 hashes match.
- Careless scripted player, 600 nights: caught in 570; catch time one in ten by 1:12, half by 5:13, nine in ten by 9:36; 131 inside two minutes. Average player: caught in 257; half of those by 7:58; 21 inside two minutes. First meeting at about one minute.

## Failed QA items

none

## Last report block

- Dec 10, 11:13 PM MT: first status. Plan shared as "Horror VR Game - Master Build Plan" with picture 01. Four decisions asked (quality hours, ElevenLabs cap, Tripo, helpers). Next status picture number: 02.

## Push log

- Dec 10: first push, `build` at 98177f0 (committed 11:08 PM MT).
- Dec 10: `build` at da8b3b9 (committed 11:12 PM MT).

## Session log

- Dec 10, 10:38 PM to Dec 10, 2026, 11:07 PM MT: kit written, rules file made and checked, audit done, master plan assembled. Next: repo, wake-up, then the rest of Phase 0.
