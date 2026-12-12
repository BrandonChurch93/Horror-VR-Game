// node tools/catchlook.mjs                                   the three catches, the player facing each: how much of the frame it covers
// node tools/catchlook.mjs --who statue --way unseen         one creature (statue, lamp, listener), from out of view
// node tools/catchlook.mjs --tier quest                      on the Quest setting (default: desktop)
// node tools/catchlook.mjs --set stage.catch.reach=0.6,stage.catch.loom.0=1.8     with numbers of config/rules.json set for the look (test only)
// node tools/catchlook.mjs --sweep "stage.catch.loom.0=1.2;stage.catch.loom.0=1.6,stage.catch.reach=0.5"    at the end of the lunge, the same
//                                                            instant drawn with each set of numbers in turn (a set stays until a later one changes it)
// node tools/catchlook.mjs --dev                             from the dev server, not from dist/ (default: dist/ as it is; run `npm run build` first)
//
// A look for the night builder at the catch (R79): the hand-play checker's own measure (tools/play-catch.mjs: each frame as drawn
// and with the creature left out, in squares of 4 pixels that differ by more than 8 of 255; half the frame or more at its most),
// one creature at a time and without the lines about music and the title, so that a number of stage.catch can be tried in a minute
// or two. The first creature's wake is brought forward to 1 s (test only), which the checker's kind does not do: its run is the
// proof, this is the workbench. Pictures: out/work/catchlook/ (not committed). Record: out/work/catchlook/catchlook[-quest].json.
import fs from 'node:fs';
import path from 'node:path';
import { args, ROOT } from './lib/harness.mjs';
import { openSite, openPage, setSetting, SETTING, round, rules, map, DT, stepsFor, read, differ, isFree, clearWalk, framesCtx, framesOf } from './play-lib.mjs';

const a = args({});
if (typeof a.tier === 'string') setSetting(a.tier);
const who = typeof a.who === 'string' ? a.who.split(',') : ['statue', 'lamp', 'listener'];
const way = a.way === 'unseen' ? 'unseen' : 'seen';
const sets = typeof a.set === 'string' ? a.set.split(',').map((s) => s.split('=')).map(([p, v]) => [p, Number(v)]) : [];
const sweep = typeof a.sweep === 'string' ? a.sweep.split(';').map((combo) => combo.split(',').map((q) => q.split('=')).map(([p, v]) => [p, Number(v)])) : null;
const all = JSON.parse(fs.readFileSync(path.join(ROOT, 'out/play.json'), 'utf8'));
const firstOf = (id) => all.seeds.tenNights.nights.find((n) => n.order[0] === id)?.seed;
const OUT = path.join(ROOT, 'out/work/catchlook'); fs.mkdirSync(OUT, { recursive: true });
const WHOLE = [0, 0, 1, 1], FAR = [59.05, 2.75, 59.05, 1.75], SMALL = { width: 320, height: 180 };
const tag = SETTING === 'desktop' ? '' : '-' + SETTING;

const ctx = await openSite({ dist: !a.dev });
const FC = framesCtx(ctx), out = [];
let bad = 0;
try {
  for (const id of who) {
    const c = map.creatures.find((q) => q.id === id), seed = a.seed !== undefined ? Number(a.seed) : firstOf(id);
    const P = await openPage(FC, seed, 'full', { tune: 'hidden' }), F = framesOf(P), o = { who: id, way, seed, setting: SETTING, sets };
    try {
      for (const [p, v] of sets) await P.G(([p, v]) => window.__game.set(p, v), [p, v]);
      await P.start();
      const me = (n) => n.creatures.find((q) => q.id === id);
      if (id === 'statue' && way === 'seen') { await P.tap('KeyF'); await P.until((e) => e.player.flashlight === false, null, 12); }
      await P.put(...FAR);
      await P.G(() => window.__game.set('wakes.0', 1));
      await P.page.setViewportSize(SMALL);
      const woke = await P.until((e, id) => e.creatures.some((q) => q.id === id && q.awake), id, stepsFor(rules.wakeWait + 12), 0);
      if (!woke) { o.note = 'it did not wake'; out.push(o); bad++; continue; }
      await P.steps(stepsFor(3));
      const ahead = async (D) => {
        const rec = await P.record((await P.stepNow()) - 2), p = me(rec[0]), b = me(rec[rec.length - 1]);
        const dx = b.x - p.x, dz = b.z - p.z, moving = Math.hypot(dx, dz) > 0.05;
        for (let k = 0; k < 24; k++) {
          const base = moving ? Math.atan2(dz, dx) : 0, ang = base + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * Math.PI / 12;
          const x = b.x + Math.cos(ang) * D, z = b.z + Math.sin(ang) * D;
          if (isFree(x, z) && clearWalk(b.x, b.z, x, z, 0.05)) return { x: round(x), z: round(z), b };
        }
        return null;
      };
      await F.pace(0.05); await F.holdAt('caught');
      let end = null;
      for (const D of way === 'unseen' ? [10, 6, 2.5, 1.5, 0.8] : [2.5, 1.5, 0.8]) {
        const at = await ahead(D); if (!at) continue;
        const b = at.b, face = way === 'seen' ? [b.x, b.z] : [2 * at.x - b.x, 2 * at.z - b.z];
        await P.put(at.x, at.z, face[0], face[1]);
        if (id === 'listener') await P.down('KeyW');
        for (let k = 0; k < (D > 3 ? 320 : 160) && !end; k += 8) { await F.wait(8); if (await F.held()) end = await P.last(); }
        if (id === 'listener') await P.up('KeyW');
        if (end) break;
      }
      await P.page.setViewportSize(P.size); await F.wait(3);
      if (!end) { o.note = 'no catch came'; out.push(o); bad++; continue; }
      // the rules' place of the creature in the step of the catch, beside where the game drew it from (R81 d)
      { const cr = me(end), n0 = await P.night(); o.atTheCatch = { rulesMetresOff: round(Math.hypot(cr.x - end.x, cr.z - end.z)), drawnMetresOff: n0.caught?.far ?? null, mode: cr.mode }; }
      const measure = async (name) => {
        const A = await P.png(null), r = (await read(ctx, A, { v: WHOLE })).parts.v;
        await F.show('night creatures', id, false); await F.wait(2);
        const B = await P.png(null);
        await F.show('night creatures', id, true); await F.wait(1);
        const d = await differ(ctx, A, B, WHOLE, 4, 8);
        if (name) fs.writeFileSync(path.join(OUT, name + '.png'), A);
        return { covers: d.share, box: d.box, itsBrightness: d.brightnessInFirst, frame: r.mean };
      };
      o.frames = [];
      for (let i = 0; i < 14; i++) {
        const n = await P.night(); if (n.phase !== 'caught' || !n.caught || n.caught.black) break;
        if (sweep && !(n.caught.k >= 1 && n.caught.beam)) { await F.on(0.15); continue; }      // a sweep looks at the end of the lunge only
        const m = await measure(`${id}-${way}${tag}-${String(i).padStart(2, '0')}`);
        o.frames.push({ since: n.caught.since, lunge: n.caught.k, beam: n.caught.beam, ...m });
        if (sweep) {
          o.sweep = [];
          for (const [k, combo] of sweep.entries()) {
            for (const [p, v] of combo) await P.G(([p, v]) => window.__game.set(p, v), [p.replace('.I', '.' + ['statue', 'lamp', 'listener'].indexOf(id)), v]);      // loom.I: this creature's own
            await F.wait(2);
            o.sweep.push({ set: combo.map(([p, v]) => `${p.replace('stage.catch.', '')}=${v}`).join(' '), since: n.caught.since, ...(await measure(`${id}-${way}${tag}-sweep-${k}`)) });
          }
          break;
        }
        await F.on(0.15);
      }
      o.most = Math.max(0, ...o.frames.map((f) => f.covers));
      o.ok = o.most >= 0.5;
      if (!o.ok) bad++;
      o.errors = P.errors.slice(0, 3);
      out.push(o);
    } finally {
      await P.close();
      console.log(`${id} ${way} ${SETTING}: most ${o.most ?? '-'}${o.note ? '  (' + o.note + ')' : ''}  at the catch: ${JSON.stringify(o.atTheCatch ?? null)}`);
      for (const f of o.frames ?? []) console.log(`   ${String(f.since).padEnd(6)} lunge ${String(f.lunge).padEnd(5)} beam ${f.beam ? 'on ' : 'off'} covers ${String(f.covers).padEnd(6)} its squares ${String(f.itsBrightness).padEnd(6)} frame ${f.frame}  box ${JSON.stringify(f.box)}`);
      for (const [k, f] of (o.sweep ?? []).entries()) console.log(`   sweep ${k}: ${f.set}: covers ${f.covers} its squares ${f.itsBrightness} frame ${f.frame} box ${JSON.stringify(f.box)}`);
      if (o.errors?.length) console.log('   page errors: ' + o.errors.join(' | '));
    }
  }
} finally { await ctx.close(); }
fs.writeFileSync(path.join(OUT, `catchlook${tag}.json`), JSON.stringify({ what: 'the catch, by the hand-play checker\'s measure, one creature at a time (tools/catchlook.mjs)', lines: out }, null, 1) + '\n');
console.log(`CATCHLOOK ${bad ? 'FAIL' : 'PASS'} (wanted: half the frame or more at its most)`);
process.exit(bad ? 1 : 0);
