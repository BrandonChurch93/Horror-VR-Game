// The words that tell the player what E does (the prompt), by hand, on the picture the player gets. Two things the lead saw
// in a scripted night and passed on as R54 (Dec 11, 6:23 PM MT), held here as lines:
//   light-off-S<n>   at each of the 16 switches with the room's light on, the prompt ("E: room light off") can be read on the
//                    picture. My measure, not the kit's: the reader of words (tesseract) is given the plate the words stand
//                    on as it is, three times bigger and nothing brightened, and must give back the prompt's words (two
//                    letters wrong allowed). The line also gives how far the words stand from the plate, as a ratio
//                    (see `ink` in play-lib), with the room dark ("E: room light on") and with it lit.
//   tablet-prompt    stood at an open hiding spot with the tablet lifted, the prompt for E is not on the picture (the lead's
//                    reading in R54: no prompt while the tablet is up). The line gives what the state says and what the reader
//                    of words finds where the prompt is drawn.
// Drawn as a player gets it (the full look). Where the prompt is drawn was MEASURED on pictures of the night at 960 by 540:
// rows 436 to 451 of 540, centred.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, stepsFor, ink, words, holds, say } from './play-lib.mjs';

export const kind = 'prompts';
const BOX = [0.15, 0.79, 0.85, 0.855];
// Since `night-07` the words stand on a dark plate (MEASURED on pictures of b0b2a30 at 960 by 540: rows 424 to 453, and for
// "E: light off" columns 430 to 529). The reader of words is given that plate: the middle of the frame, as wide as the words
// (6.5 pixels a letter and 30 more, of 960). Given the whole strip from 0.15 to 0.85 of the width it gave nothing back at
// switches 13 and 15 with the room lit (43812e4, desktop), where the plate alone reads at once: wall edges beside the plate
// throw the reader, not the words. Both readings are in the line; the line holds to the plate's.
const plateOf = (prompt) => { const w = (prompt.length * 6.5 + 30) / 960 / 2; return [0.5 - w, 0.785, 0.5 + w, 0.84]; };
export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const roomName = (id) => map.rooms.find((r) => r.id === id)?.name ?? id;
  const pick = Object.entries(all.seeds.firstFault).filter(([j, f]) => j !== 'J1' && f.stand === 'the start desk').sort((a, b) => b[1].breaksAt - a[1].breaksAt)[0];
  const seed = opt.seed ?? pick[1].seed, errors = [], nights = [];
  const WHO = opt.who ? opt.who.split(',') : null;
  const readAt = async (P, name) => {
    const png = await P.png(opt.shots ? name : undefined), prompt = (await P.screen()).prompt, want = prompt.replace(/^E:\s*/, '');
    const k = await ink(ctx, png, plateOf(prompt || 'E: room light off')), text = words(k.png);
    const wide = words((await ink(ctx, png, BOX)).png);
    return { prompt, read: text, readsIt: prompt ? holds(text, want) : null, readInTheWholeStrip: wide, theWholeStripReadsIt: prompt ? holds(wide, want) : null, ground: k.ground, ink: k.ink, ratio: k.ratio };
  };

  // ---- the 16 switches ----
  let P = await openPage(ctx, seed, 'full'); await P.start();
  const T = await P.things(); let note = { seed, look: 'full', restarts: 0 };
  for (let i = 0; i < map.switches.length; i++) {
    const id = `light-off-S${i + 1}`; if (WHO && !WHO.includes(id)) continue;
    const s = T.switches.find((q) => q.i === i) ?? T.switches[i], r = { seed, room: s.room, stoodAt: s.node };
    for (let k = 0; k < 2; k++) {
      const n = await P.last();
      // a night of its own for each switch, so that all three creatures are still asleep (the first wakes at 30 s): on `quest`
      // (a3d7e02, seed 5) switches 7 and 15 were reached 74 s and 118 s into a night shared with others, and the Statue had
      // ended it: the picture read was the title, and then the black of the catch. That was this check's fault, not the game's.
      if (n.over || n.t > 3 || n.lit.length || n.resting.includes(s.room) || n.effects.dark || k > 0) { errors.push(...P.errors); await P.close(); P = await openPage(ctx, seed, 'full'); await P.start(); note.restarts++; }
      const s0 = await P.stepNow();
      await P.put(s.node[0], s.node[1], s.x, s.z);
      await P.screenIs(() => /light/.test(window.__game.screen().prompt), null, 8);
      if (!(await P.last()).lit.includes(s.room)) {
        await P.settle(() => true, null, 2);
        r.dark = await readAt(P, `prompt-S${i + 1}-dark`);
        await P.tap('KeyE');
        if (!(await P.until((e, room) => e.lit.includes(room), s.room, 12, s0))) continue;
      } else r.dark = 'not taken: the room was lit already';
      await P.screenIs(() => /light off/.test(window.__game.screen().prompt), null, 8);
      await P.settle(() => true, null, 2);
      r.lit = await readAt(P, `prompt-S${i + 1}-lit`); { const e = await P.last(); r.t = e.t; r.roomLit = e.lit.includes(s.room); r.nightOver = e.over; r.creaturesAwake = e.creatures.filter((c) => c.awake).map((c) => c.id); }
      break;
    }
    say(id, JSON.stringify(r.lit ?? null));
    line(id, `switch ${i + 1}, ${roomName(s.room)}: with the room's light on, the words for E can be read on the picture`, !!r.lit && r.roomLit && !r.nightOver && r.lit.readsIt === true, r);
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
    lifted.readWhereThePromptWas = words((await ink(ctx, await P.png(null), plateOf(down.prompt))).png);
    const both = `${lifted.read} ${lifted.readInTheWholeStrip} ${lifted.readWhereThePromptWas}`;
    const readsOld = holds(both, down.prompt.replace(/^E:\s*/, '')), readsHide = holds(both, 'hide in here');
    line('tablet-prompt', `stood at ${g.code} with the tablet lifted: the prompt for E is not on the picture`, named && !!up && lifted.prompt === '' && !readsOld && !readsHide,
      { seed: hs[1], spot: g.code, tabletDown: down, tabletUp: { ...lifted, stateSaysTablet: !!up, readsThePromptOfBefore: readsOld, readsHideInHere: readsHide } });
    errors.push(...P.errors); await P.close(); nights.push({ seed: hs[1], look: 'full' });
  }
  line('errors', 'no page errors in the nights of the prompts', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { seed, nights, measure: { readsIt: 'mine, not the kit\'s: the reader of words (tesseract) gives back the prompt\'s words from the plate they stand on (the middle of the frame, as wide as the words), three times bigger, nothing brightened, two letters wrong allowed; what it gives back from the whole strip is in the line too', ratio: 'the words against the plate behind them as light (see `ink` in tools/play-lib.mjs); given, not a pass rule' } } };
}
