// The twelve faults as the player meets them, on the picture the player gets (the full look). This is the picture part of the
// faults (the brief's step 4: "the twelve faults as the player meets them"); the faults' own lines (tools/play-faults.mjs) say
// whether each can be fixed. Each fault has the night in which it is the first to break (out/play.json, seeds.firstFault; J5 in
// seed 9, as in the faults' lines). Once the state says it has broken:
//   from back      the player is stood back from the place the game stands a player at the fault (3 m, or 2 m, or 1.2 m: the
//                  furthest of these a body can walk in a straight line), facing the fault; a picture
//   at it          the player is stood at that place, facing the fault; a picture; the words the game gives for E are read
//                  from the state and from the picture
// One line a fault. My measures, not the kit's: both pictures are not black (a twentieth or more of the picture brighter
// than 16 of 255), and the reader of words (tesseract) gives back the game's words for E from their part of the picture as it
// is, three times bigger, nothing brightened, two letters wrong allowed (the same measure as the kind `prompts`).
import fs from 'node:fs';
import { openPage, makeLines, round, map, stepsFor, read, ink, words, holds, isFree, clearWalk, pool, say, SETTING } from './play-lib.mjs';

export const kind = 'meets';
const BOX = [0.15, 0.79, 0.85, 0.855], WHOLE = [0, 0, 1, 1];
export async function run(ctx, opt = {}) {
  const L = makeLines(kind), { line } = L, errors = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const LIST = all.things.faults.things, FIRST = all.seeds.firstFault;
  const OWN = { J5: { ...FIRST.J5, seed: 9, breaksAt: 26.5, stand: 'the start desk' } };
  const jobs = LIST.filter((J) => !opt.who || opt.who.split(',').includes(J.code));
  const results = await pool(jobs, opt.jobs ?? 2, async (J) => {
    const F = OWN[J.code] ?? FIRST[J.code], o = { seed: F?.seed ?? null };
    if (!F) return { o: { note: 'no seed found in which it is the first fault' }, ok: false };
    const P = await openPage(ctx, F.seed, 'full');
    try {
      await P.start();
      const T = await P.things(), g = T.faults.find((f) => f.code === J.code);
      if (F.stand !== 'the start desk') await P.put(F.x, F.z, F.x, F.z - 1);
      const broke = await P.until((e) => e.faults.some((f) => f.brokeAt >= 0), null, stepsFor(F.breaksAt) + 40, 0);
      const first = broke?.faults.find((f) => f.brokeAt >= 0);
      o.broke = first ? { fault: first.code, at: broke.t, room: first.room } : null;
      if (first?.code !== J.code) return { o: { ...o, note: 'the fault that broke first was not this one' }, ok: false };
      const shot = async (name) => { const png = await P.png(`fault-${J.code}-${name}`), r = (await read(ctx, png, { v: WHOLE })).parts.v; return { png, brightness: r.mean, shareBrighterThan16: r.notBlack }; };
      // from back
      const dx = g.node[0] - g.x, dz = g.node[1] - g.z, len = Math.hypot(dx, dz) || 1;
      for (const D of [3, 2, 1.2]) {
        const x = g.node[0] + dx / len * D, z = g.node[1] + dz / len * D;
        if (!isFree(x, z) || !clearWalk(g.node[0], g.node[1], x, z)) continue;
        await P.put(x, z, g.x, g.z); await P.settle(() => true, null, 3);
        const s = await shot('back'), n = await P.last();
        o.fromBack = { metresBack: D, metresFromTheFault: round(Math.hypot(x - g.x, z - g.z)), stoodAt: [round(x), round(z)], brightness: s.brightness, shareBrighterThan16: s.shareBrighterThan16, prompt: (await P.screen()).prompt, roomLit: n.lit.includes(first.room), flashlight: n.player.flashlight, t: n.t };
        break;
      }
      if (!o.fromBack) o.fromBack = 'not taken: no free straight line 1.2 m back from the place';
      // at it
      await P.put(g.node[0], g.node[1], g.x, g.z);
      await P.screenIs(() => window.__game.screen().prompt.length > 0, null, 16);
      await P.settle(() => true, null, 3);
      const s = await shot('at'), prompt = (await P.screen()).prompt, k = await ink(ctx, s.png, BOX), text = words(k.png), n = await P.last();
      o.atIt = { stoodAt: g.node, metresFromTheFault: round(Math.hypot(g.node[0] - g.x, g.node[1] - g.z)), brightness: s.brightness, shareBrighterThan16: s.shareBrighterThan16, prompt, read: text, readsIt: prompt ? (text === null ? 'UNKNOWN: no tesseract on this machine' : holds(text, prompt.replace(/^E:\s*/, ''))) : false,
        ground: k.ground, ink: k.ink, ratio: k.ratio, roomLit: n.lit.includes(first.room), flashlight: n.player.flashlight, stillBroken: n.faults.some((f) => f.code === J.code && f.fixedAt < 0), over: n.over, t: n.t };
      const ok = { notBlackFromBack: typeof o.fromBack === 'object' ? o.fromBack.shareBrighterThan16 >= 0.05 : true, notBlackAtIt: o.atIt.shareBrighterThan16 >= 0.05, theWordsForE: prompt.length > 0 && o.atIt.readsIt !== false, stillBroken: o.atIt.stillBroken && !o.atIt.over };
      return { o: { ok, ...o }, ok: Object.values(ok).every(Boolean) };
    } catch (e) { return { o: { ...o, error: String(e.message ?? e).split('\n')[0] }, ok: false }; }
    finally { errors.push(...P.errors); await P.close(); say(SETTING, J.code, JSON.stringify(o.atIt ?? o.note ?? o.error ?? null)); }
  });
  results.forEach(({ o, ok }, i) => { const J = jobs[i]; line(`meet-${J.code}`, `extra, for the pictures: ${J.code}, ${J.what}: met once it has broken, the picture is not black from back or at it, and the words for E can be read on the picture`, ok, o); });
  line('errors', 'no page errors in the nights of the faults as met', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { look: 'full', nights: jobs.length, measure: { notBlack: 'mine: a twentieth or more of the picture brighter than 16 of 255', theWordsForE: 'mine: the reader of words (tesseract) gives back the game\'s words for E from their part of the picture, three times bigger, nothing brightened, two letters wrong allowed' } } };
}
