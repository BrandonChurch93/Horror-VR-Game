# 08 · Build order

Work the phases in order. A phase ends when its gate is met with evidence, then: mark it done in `kit/PROGRESS.md`, commit, push, deliver the status, start the next. A status or a question is never a pause (house rule 7). Build work has no hour cap; the only clock is the quality clock.

Sound work slots in whenever the budget arrives and never holds a gate. With helpers allowed, the look work (Phases 1 and 3) and the game work (Phases 2 and 5) run side by side.

## Phase 0 · Ground truth

Repo and kit pushed. Shared rules copied. The quality clock. The scaffold: config, seeded random, fixed steps, the frame interface and `capture` mode. Blender installed. Workspace measured: frame time per setting on a test room, largest picture, disk. The wake-up set.

Brandon receives: this plan and the first status. Gate: a push succeeded; records written. Review stop: no.

## Phase 1 · The look sample

One room finished to the Film setting: the Sculpture court. It holds most of what the project shares: stone, oak, brass, old glass, scanned sculpture, a moon shaft, dust in the beam, deep shadow, and the Statue's plinth. One still, the same view in the Play setting, and a six second clip of the flashlight sweeping the room.

Brandon receives: the still beside the room picture, and the clip. Gate: 7 or more, by his word or by the builder's score beside the approved picture; "Look lock" written in `kit/PROGRESS.md` with the recipes later rooms use. Review stop: no. The other rooms' final surfaces wait for this gate; Phase 2 does not.

## Phase 2 · The grey-box night

The whole game from title screen to dawn on stand-ins: plain rooms at true size, simple creature stand-ins running the full rules, tablet and nine cameras, twelve faults, 23 hiding spots, 33 noise makers, catch, win, lose, the tuning panel, stand-in sound made in code. Keyboard and mouse, and VR. `npm run balance` matches Round 15.

Brandon receives: the live address, three screenshots, and how to open it on the Quest. Gate: a scripted player finishes a night in the real 3D game; the VR test passes; balance within 5 points. Review stop: no, but this is where he is asked to walk it in the headset.

## Phase 3 · The museum

The other 13 rooms to the look, in film order: Great Hall, Armour hall, Antiquities, Paintings, Lobby, Service corridor, Security office, Restrooms, Staff room, Loading dock, Storage, Workshop, Plant room. Exhibits, furniture, hiding spots, the twelve fault set-pieces, baked light, reflections, wear.

Brandon receives: each room's still beside its room picture as it lands, and the live address updated. Gate: every room built with no stand-in; each scored. Review stop: no.

## Phase 4 · The three creatures

One at a time: the Statue, then the Lamplighter, then the Listener. For each: mesh from the approved pictures, rig, surface, the full movement set, behaviour wired to the rules, three catches, sound cues, then a played night and a balance run.

Brandon receives, per creature: one sheet from the approved angles, two stills in the game, the three catches beside their approved frames, and the live address. Gate: no stand-in left; each creature and each catch scored. Review stop: no. Creature meshes need Tripo or the fallback in `kit/03-METHOD.md`.

## Phase 5 · Hands, jobs and the finished game

Final hands, flashlight and tablet; the twelve fixes as real hand actions; hiding by hand; doors; throwing and breaking; the title, win and lose screens; settings and comfort options; the Play settings measured on the Quest. Then the game freezes.

Brandon receives: the live address and a short capture of a full night. Gate: QA sections 1 to 4; freeze logged. Review stop: no.

## Phase 6 · Sound

Needs Brandon's ElevenLabs number. Order: ambient beds, key events, creature voices and catch screams, music layers, then second takes of failures only. Until then every cue has a stand-in made in code, so the game is always playable with sound.

Brandon receives: short audio clips to judge, since a model cannot hear. Gate: every cue has a kept take or is listed as missing; ledger complete. Never holds another gate.

## Phase 7 · The film

Takes staged in the real game for the eleven moments, cameras, the cut, the mix, then a low-resolution preview of the whole film with sound.

Brandon receives: the preview film and the review page. Gate: preview delivered. Review stop: yes. He approves the cut and answers the resolution question (house rule 8).

## Phase 8 · Quality finish and delivery

Quality work on the frozen film with the hours left. Fine detail checked at the delivery resolution. [Managed cloud GPU recording](addenda/03-cloud-only.md): test a frame, verify the hardware and readback, then run the approved film in resumable chunks. With Prompt and Without Prompt. The portfolio package. The public review page, opened signed out. The QA gauntlet. `BUILD COMPLETE`.

Brandon receives: the two cuts, the portfolio files, the review page and the live address. Gate: final scores from the frozen build; gauntlet evidence; signed-out check. Review stop: no.
