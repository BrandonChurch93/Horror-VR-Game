// The words that tell the player what E does (the prompt), by hand, on the picture the player gets. Two things the lead saw
// in a scripted night and passed on as R54 (Dec 11, 6:23 PM MT), held here as lines:
//   light-off-S<n>   at each of the 16 switches with the room's light on, the prompt ("E: light off") can be read on the
//                    picture. My measure, not the kit's: the reader of words (tesseract) is given the prompt's part of the
//                    picture as it is, three times bigger and nothing brightened, and must give back the prompt's words (two
//                    letters wrong allowed). The line also gives how far the ink stands from what is behind it, as a ratio
//                    (see `ink` in play-lib), with the room dark ("E: light on") and with it lit.
//   tablet-prompt    stood at an open hiding spot with the tablet lifted, the prompt for E is not on the picture (the lead's
//                    reading in R54: no prompt while the tablet is up). The line gives what the state says and what the reader
//                    of words finds where the prompt is drawn.
// Drawn as a player gets it (the full look). Where the prompt is drawn was MEASURED on pictures of the night at 960 by 540:
// rows 436 to 451 of 540, centred.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, stepsFor, ink, words, holds, say } from './play-lib.mjs';

export const kind = 'prompts';
const BOX = [0.15, 0.79, 0.85, 0.855];
export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const roomName = (id) => map.rooms.find((r) => r.id === id)?.name ?? id;
  const pick = Object.entries(all.seeds.firstFault).filter(([j, f]) => j !== 'J1' && f.stand === 'the start desk').sort((a, b) => b[1].breaksAt - a[1].breaksAt)[0];
  const seed = opt.seed ?? pick[1].seed, errors = [], nights = [];
  const WHO = opt.who ? opt.who.split(',') : null;
  const readAt = async (P, name) => {
    const png = await P.png(opt.shots ? name : undefined), prompt = (await P.screen()).prompt, k = await ink(ctx, png, BOX);
    const text = words(k.png), want = prompt.replace(/^E:\s*/, '');
    return { prompt, read: text, readsIt: prompt ? holds(text, want) : null, ground: k.ground, ink: k.ink, ratio: k.ratio };
  };

  // ---- the 16 switches ----
  let P = await openPage(ctx, seed, 'full'); await P.start();
  const T = await P.things(); let note = { seed, look: 'full', restarts: 0 };
  for (let i = 0; i < map.switches.length; i++) {
    const id = `light-off-S${i + 1}`; if (WHO && !WHO.includes(id)) continue;
    const s = T.switches.find((q) => q.i === i) ?? T.switches[i], r = { seed, room: s.room, stoodAt: s.node };
    for (let k = 0; k < 2; k++) {
      const n = await P.last();
      if (n.over || n.resting.includes(s.room) || n.effects.dark || k > 0) { errors.push(...P.errors); await P.close(); P = await openPage(ctx, seed, 'full'); await P.start(); note.restarts++; }
      const s0 = await P.stepNow();
      await P.put(s.node[0], s.node[1], s.x, s.z);
      await P.screenIs(() => /light/.test(window.__game.screen().prompt), null, 8);
      if (!(await P.last()).lit.includes(s.room)) {
        await P.settle(() => true, null, 2);
        r.dark = await readAt(P, `prompt-S${i + 1}-dark`);
        await P.tap('KeyE');
        if (!(await P.until((e, room) => e.lit.includes(room), s.room, 12, s0))) continue;
      } else r.dark = 'not taken: the room was lit already (the corridor has three switches for one light)';
      await P.screenIs(() => /light off/.test(window.__game.screen().prompt), null, 8);
      await P.settle(() => true, null, 2);
      r.lit = await readAt(P, `prompt-S${i + 1}-lit`); r.t = (await P.last()).t; r.roomLit = (await P.last()).lit.includes(s.room);
      break;
    }
    say(id, JSON.stringify(r.lit ?? null));
    line(id, `switch ${i + 1}, ${roomName(s.room)}: with the room's light on, the words for E can be read on the picture`, !!r.lit && r.roomLit && r.lit.readsIt === true, r);
  }
  errors.push(...P.errors); await P.close(); nights.push(note);

  // ---- the prompt with the tablet up ----
  if (!WHO || WHO.includes('tablet-prompt')) {
    const hs = all.seeds.hidingSpots.seeds ?? all.seeds.hidingSpots.fewest ?? [8, 16];
    const P = await openPage(ctx, hs[1], 'full'); await P.start();
    const T = await P.things(), shut = (await P.night()).hides.shut, g = T.hides.find((q) => !shut.includes(q.code) && q.code === 'H9') ?? T.hides.find((q) => !shut.includes(q.code));
    await P.put(g.node[0], g.node[1], g.x, g.z);
    const named = await P.screenIs((c) => /hide in here/.test(window.__game.screen().prompt), null, 8);
    await P.settle(() => true, null, 2);
    const down = await readAt(P, 'prompt-tablet-down');
    await P.tap('Tab');
    const up = await P.until((e) => e.player.tablet === true, null, 12);
    await P.settle(() => true, null, 6);
    const lifted = await readAt(P, 'prompt-tablet-up');
    const readsOld = holds(lifted.read, down.prompt.replace(/^E:\s*/, '')), readsHide = holds(lifted.read, 'hide in here');
    line('tablet-prompt', `stood at ${g.code} with the tablet lifted: the prompt for E is not on the picture`, named && !!up && lifted.prompt === '' && !readsOld && !readsHide,
      { seed: hs[1], spot: g.code, tabletDown: down, tabletUp: { ...lifted, stateSaysTablet: !!up, readsThePromptOfBefore: readsOld, readsHideInHere: readsHide } });
    errors.push(...P.errors); await P.close(); nights.push({ seed: hs[1], look: 'full' });
  }
  line('errors', 'no page errors in the nights of the prompts', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { seed, nights, measure: { readsIt: 'mine, not the kit\'s: the reader of words (tesseract) gives back the prompt\'s words from its part of the picture, three times bigger, nothing brightened, two letters wrong allowed', ratio: 'the ink against what is behind it as light (see `ink` in tools/play-lib.mjs); given, not a pass rule' } } };
}
