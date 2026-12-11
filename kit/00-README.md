# 00 · Read me first

For the Builder of Horror VR Game, who has no memory of the planning. `AGENTS.md` holds the rules of work; this folder holds the project. Where the kit is silent, make the better call and log it.

## Reading order

1. `AGENTS.md`
2. This file
3. `kit/shared/`: `HOUSE-RULES.md`, `quality-bar.md`, `status.md`, `openers.md`, `closing-blocks.md`
4. `kit/01-BRIEF.md`: what is built and what Brandon receives
5. `kit/02-SUBJECT.md`: the museum, the night, the three creatures, the map
6. `kit/03-METHOD.md` to `kit/09-QA-GAUNTLET.md`, in number order
7. `kit/11-SOUND.md`, `kit/12-FILM.md`, `kit/13-AUDIT.md`
8. `kit/PROGRESS.md`: your memory
9. `kit/addenda/`: every change made after the kit was written

`kit/10-KICKOFF.md` is for Brandon. `MASTER-BUILD-PLAN.md` is the same kit in one file for him to read; the kit files win if they ever differ.

## Which file wins

1. What Brandon says in the chat today.
2. `kit/shared/HOUSE-RULES.md`, then the rest of `kit/shared/`.
3. The kit: the newest addendum first, then the table below.
4. Anything an assistant came up with.

| Topic | The file that wins |
| --- | --- |
| Any number, id, name or file path | `config/showcase.json`; for the night, `config/rules.json`; for the building, `data/map.json` |
| Rules of work: memory, waits, stops, statuses, git | `AGENTS.md` |
| What the game and the film show | `kit/01-BRIEF.md`, `kit/12-FILM.md` |
| What a thing is, what it looks like, what moves | `kit/02-SUBJECT.md` |
| How a creature or a catch should look | The approved picture, then `kit/04-LOOK.md` |
| How a room should look | `kit/04-LOOK.md` and the Phase 1 look lock, with the room picture as direction |
| How a part is made | `kit/03-METHOD.md` |
| Whether something passes; the quality clock | `kit/shared/quality-bar.md`, then `kit/07-QUALITY-BAR.md` |
| What happens in which phase | `kit/08-BUILD-ORDER.md` |
| A measurement of this workspace | Your own record in `kit/PROGRESS.md` |

Words and an approved picture disagree: the picture wins. Between two approved pictures of one creature, the one Brandon named a favourite wins: for the Statue the S22 set with C3, for the Lamplighter M47-A with C6. M47-B to M47-E show its mouth hanging open at rest.

## Vocabulary

| Word | Meaning |
| --- | --- |
| Unit | A piece that gets its own quality rounds: a room, a creature, a catch, the hands, the tablet, the title screen, the film. The list is `units` in the config |
| Stand-in | A placeholder. Never shipped |
| Fallback | A simpler finished technique for a part (`kit/03-METHOD.md`) |
| Round | One pass of build, checks, scoring and fixes on one unit |
| Open item | Something still wrong when its loop ended. Logged and reported, never called a pass |
| Fault | Something broken in the museum that the guard must fix. Twelve exist (J1 to J12); three happen each night |
| Wake | The moment a creature starts to hunt |
| Catch | A creature reaching the player: the scream in the face, then the title screen |
| Moment | One of the eleven staged scenes for the film (T1 to T11) |
| Take | A recorded moment: a seed, an input track and staged cues |
| Setting | Quest, desktop or film: the same game drawn at three levels |
| Tuning panel | A hidden panel that changes the night's numbers while playing |
