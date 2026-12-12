// An extra kind, asked by the lead on Dec 11 (after `play-03`): on the two Play settings (`desktop`, `quest`) what stands
// behind walls from where the eye is, is no longer drawn. Is anything a player should see now missing?
// What should happen: nothing a player can see changes. Measured from where a player looks into another room, not from the
// game's own table of what is seen from where:
//   each of the 23 doorways, from both sides: stood with `put` two metres back from it, facing through it, flashlight on
//   each of the nine cameras on the tablet, from the start desk
// At each view three pictures are taken: two as the game draws it now (how much two pictures of one view differ by themselves:
// dust, grain), then one with everything drawn (the game's own test switch for this, `window.__play.unseen.test(false)`; it
// draws what was left out and changes nothing else). The pictures are compared in squares of 4 pixels; a square that differs
// by more than 12 of 255 counts. A view passes when the picture with everything drawn differs from the picture as drawn by no
// more squares than two pictures as drawn differ from each other, and eight more (my measure; the kit gives none).
// Every picture is taken before the first creature wakes and before any fault, a new night as often as that needs.
// Rooms are dark, as a player gets them: a thing left out in a dark room beyond the flashlight's reach would not show here.
import { openPage, makeLines, round, rules, map, differ, isFree, roomAt, TABLET, LOOKS, say } from './play-lib.mjs';

export const kind = 'seen';
LOOKS.small ??= { q: {}, size: { width: 640, height: 360 } };

// where to stand to look through a doorway from each side: about two metres back, on a place a body can stand
function sides(d) {
  const n = d.wall === 'h' ? [0, 1] : [1, 0], t = d.wall === 'h' ? [1, 0] : [0, 1], out = [];
  for (const sign of [1, -1]) {
    let best = null;
    for (const dist of [2, 1.5, 2.5, 1, 3]) { for (const off of [0, 0.25, -0.25, 0.5, -0.5]) {
      const x = d.x + n[0] * sign * dist + t[0] * off, z = d.y + n[1] * sign * dist + t[1] * off;
      if (isFree(x, z)) { best = { x: round(x), z: round(z), back: dist, room: roomAt(x, z), faceX: d.x - n[0] * sign * 4, faceZ: d.y - n[1] * sign * 4, into: roomAt(d.x - n[0] * sign * 1.5, d.y - n[1] * sign * 1.5) }; break; }
    } if (best) break; }
    out.push(best);
  }
  return out;
}

export async function run(ctx, opt = {}) {
  const seed = opt.seed ?? 1, L = makeLines(kind), { line, skip } = L, errors = [];
  const QUIET = Math.min(rules.wakes[0], rules.jobs.first - rules.jobs.jitter);
  const HOME = [map.start.x, map.start.y, map.start.x + 1, map.start.y], TIERS = ['desktop', 'quest'];
  const views = [];
  for (const d of map.doors) sides(d).forEach((s, k) => views.push({ id: d.code, what: 'door', door: d, side: k, stand: s }));
  map.cams.forEach((c, i) => views.push({ id: c.code, what: 'camera', cam: i, name: c.name }));
  const got = {}, nights = {};
  for (const tier of TIERS) {
    let P = null, cost = 6; nights[tier] = 0;
    const fresh = async () => { if (P) { errors.push(...P.errors); await P.close(); } P = await openPage(ctx, seed, 'small', { tier }); await P.start(); nights[tier]++; return P.G(() => !!window.__play?.unseen?.test); };
    let has = await fresh();
    if (!has) { got[tier] = null; errors.push(...P.errors); await P.close(); continue; }
    got[tier] = {};
    let up = false;
    for (const v of views) {
      const key = v.what === 'door' ? `${v.id}/${v.side}` : v.id;
      if (v.what === 'door' && !v.stand) { got[tier][key] = { noPlace: true }; continue; }
      for (let k = 0; k < 2; k++) {
        let n = await P.last();
        if (n.t + cost + 1 > QUIET || n.over || k > 0) { await fresh(); up = false; n = await P.last(); }
        const t0 = n.t;
        if (v.what === 'door') {
          if (up) { await P.tap('Tab'); await P.settle((s) => s.player.tablet === false, null, 1, 24); up = false; }
          await P.put(v.stand.x, v.stand.z, v.stand.faceX, v.stand.faceZ);
        } else {
          await P.put(...HOME);
          if (!up) { await P.tap('Tab'); await P.settle((s) => s.player.tablet === true, null, 1, 24); up = true; }
          await P.tap('Digit' + (v.cam + 1));
          await P.settle((s, c) => s.player.cam === c, v.cam, 1, 24);
        }
        const wait = v.what === 'door' ? 2 : 4, part = v.what === 'door' ? [0, 0, 1, 1] : TABLET.picture;
        await P.settle((s) => s.player.pace === 'still', null, wait, 40);
        const a1 = await P.png(opt.shots ? `seen-${tier}-${key.replace('/', '-')}-as-drawn` : null);
        await P.settle(() => true, null, wait - 1, 40);
        const a2 = await P.png(), left = await P.G(() => window.__play.unseen.last());
        await P.G(() => window.__play.unseen.test(false));
        await P.settle(() => true, null, wait, 40);
        const b = await P.png(opt.shots ? `seen-${tier}-${key.replace('/', '-')}-all-drawn` : null);
        await P.G(() => window.__play.unseen.test(true));
        const e = await P.now();
        cost = Math.max(cost, e.t - t0);
        const quiet = e.t < QUIET && e.creatures.every((c) => !c.awake) && e.faults.every((f) => !(f.brokeAt >= 0)) && !e.over;
        const base = await differ(ctx, a1, a2, part), all = await differ(ctx, a2, b, part);
        got[tier][key] = { t: e.t, quiet, flashlight: e.player.flashlight, tablet: e.player.tablet, cam: e.player.cam, partsLeftOutInTheLastDrawing: left?.hidden ?? null,
          twoAsDrawn: { squares: base.changed, share: base.share }, allDrawn: { squares: all.changed, share: all.share, box: all.box, meanDifference: all.meanDifference, greatest: all.greatestDifference }, ...(v.stand ? { stoodAt: [v.stand.x, v.stand.z], in: v.stand.room, lookingInto: v.stand.into } : {}) };
        say(tier, key, 'as drawn twice', base.changed, 'all drawn', all.changed, 'left out', left?.hidden, 't', e.t);
        if (quiet) break;
      }
    }
    errors.push(...P.errors); await P.close();
  }
  const same = (g) => !!g && !g.noPlace && g.quiet && g.allDrawn.squares <= g.twoAsDrawn.squares + 8;
  const ids = [...new Set(views.map((v) => v.id))];
  for (const id of ids) {
    const vs = views.filter((v) => v.id === id), v0 = vs[0], m = {}; let ok = true, any = false;
    for (const tier of TIERS) {
      if (!got[tier]) { m[tier] = 'NOT TESTED: this build has no switch to draw everything (window.__play.unseen)'; continue; }
      any = true;
      m[tier] = vs.map((v) => { const g = got[tier][v.what === 'door' ? `${v.id}/${v.side}` : v.id]; if (!same(g)) ok = false; return { ...g, same: same(g) }; });
    }
    const what = v0.what === 'door' ? `doorway ${id} (${v0.door.a} to ${v0.door.b}), looked through from both sides` : `camera ${v0.cam + 1}, ${v0.name}, on the tablet`;
    if (!any) skip(id, `${what}: nothing a player sees is left out`, 'this build has no switch to draw everything');
    else line(id, `${what}: on desktop and quest the picture is the same as with everything drawn`, ok, m);
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { seed, look: 'the full drawing at 640 by 360', settings: TIERS, nights, measure: 'mine, not the kit\'s: squares of 4 pixels, a square counts when it differs by more than 12 of 255; same means no more squares than two pictures as drawn differ by, and eight more' } };
}
