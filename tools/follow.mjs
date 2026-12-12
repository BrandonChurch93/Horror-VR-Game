// R89: does a creature's drawn place ever jump?
// Nights of the 3D game's rules played by the scripted body (Node, no browser). For each creature, each step of the rules:
//   the rules' place (session.ruledCreature) and the drawn place (session.creature), how far each moved in the step against the
//   fastest the creature walks, and how far the drawn place is from the rules' place.
// PASS: outside the step down from where it waited (stage.wakeStep, counted apart), no drawn place moved faster than
//   stage.follow.most times the fastest its creature walks, and the Statue's drawn place never moved while a light was on it.
// node tools/follow.mjs [--nights 40] [--seed 1] [--skill average] [--set stage.follow.slack=2]   -> out/follow.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
for (let i = 2; i < process.argv.length; i++) if (process.argv[i] === '--set') {       // --set a.b.c=value (or =null to take the entry out)
  const [k, v] = process.argv[i + 1].split('='), ks = k.split('.'); let o = rules;
  for (const s of ks.slice(0, -1)) o = o[s]; if (v === 'null') delete o[ks.at(-1)]; else o[ks.at(-1)] = Number(v);
}
const { createSim, SKILLS } = await import('../src/sim/night.js');
const { loadWorld } = await import('./lib/world-node.mjs');
const { makeBody } = await import('../src/game/body.js');
const { makeBot } = await import('../src/game/bot.js');
const { openSession, topSpeeds } = await import('../src/game/session.js');
const top = topSpeeds(rules);
const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
const sim = createSim(W), nav = W.nav, map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const free = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/free.u8')));
const nights = Number(arg('nights', 40)), first = Number(arg('seed', 1)), skill = arg('skill', 'average');
const { RULES_DT: dt, BODY_PER_RULE: sub } = await import('../src/core/time.js');
const names = ['statue', 'lamplighter', 'listener'];
const slip = 0.02;                                   // metres over the top speed's step that still count as inside it
const most = rules.stage.follow?.most ?? 1;
const rows = names.map((name, i) => ({ name, topSpeed: top[i], steps: 0, ruledOver: 0, ruledWorst: 0, drawnOver: 0, drawnWorst: 0, drawnOverMost: 0, wakeSteps: 0, wakeOver: 0, wakeWorst: 0, apartOver: 0, apartWorst: 0, apartLongest: 0, movedLit: 0, apartLit: 0, catches: 0, apartAtCatch: 0 }));
const body = makeBody({ nav, map, free, sight: W.sight, rules }), source = makeBot({ sim, nav, body, skill: SKILLS[skill], rules });
for (let seed = first; seed < first + nights; seed++) {
  const s = openSession({ sim, nav, map, rules, seed, body, source, brain: skill });
  let last = null, run = [0, 0, 0], n = 0;
  while (!s.over) {
    s.step(); if (++n % sub) continue;                // once a step of the rules
    const now = [0, 1, 2].map((i) => [s.ruledCreature(i, 1), s.creature(i, 1)]);
    if (last) now.forEach(([r, d], i) => {
      const [r0, d0] = last[i], o = rows[i]; if (!r.awake || !r0.awake) return;
      const mr = Math.hypot(r.x - r0.x, r.z - r0.z) - top[i] * dt, md = Math.hypot(d.x - d0.x, d.z - d0.z) - top[i] * dt, apart = Math.hypot(d.x - r.x, d.z - r.z);
      if (d0.up > 0) { o.wakeSteps++; if (md > slip) { o.wakeOver++; o.wakeWorst = Math.max(o.wakeWorst, md); } return; }   // stepping down from where it waited
      o.steps++;
      if (mr > slip) { o.ruledOver++; o.ruledWorst = Math.max(o.ruledWorst, mr); }
      if (md > slip) { o.drawnOver++; o.drawnWorst = Math.max(o.drawnWorst, md); }
      if (md - top[i] * dt * (most - 1) > slip) o.drawnOverMost++;
      if (i === 0 && r.lit && apart > 0.3) o.apartLit++;
      if (apart > 0.3) { o.apartOver++; run[i]++; o.apartLongest = Math.max(o.apartLongest, run[i]); } else run[i] = 0;
      o.apartWorst = Math.max(o.apartWorst, apart);
      if (i === 0 && r.lit && r0.lit && Math.hypot(d.x - d0.x, d.z - d0.z) > 1e-6) o.movedLit++;
    });
    last = now;
  }
  const M = s.night.result;
  if (M.reason === 'caught' && last) { const i = s.night.C.findIndex((c) => c.id === M.caughtBy); if (i >= 0) { const [r, d] = last[i]; rows[i].catches++; rows[i].apartAtCatch = Math.max(rows[i].apartAtCatch, Math.hypot(d.x - r.x, d.z - r.z)); } }
}
const f2 = (v) => +v.toFixed(2);
for (const o of rows) {
  o.ruledWorst = f2(o.ruledWorst); o.drawnWorst = f2(o.drawnWorst); o.wakeWorst = f2(o.wakeWorst); o.apartWorst = f2(o.apartWorst); o.apartAtCatch = f2(o.apartAtCatch); o.apartLongestSeconds = f2(o.apartLongest * dt); delete o.apartLongest;
  console.log(`${o.name.padEnd(11)} top ${o.topSpeed} m/s  steps ${o.steps}  rules' place over it: ${o.ruledOver} (worst by ${o.ruledWorst} m)  drawn place over it: ${o.drawnOver} (worst by ${o.drawnWorst} m), over ${most} times it: ${o.drawnOverMost}  stepping down: ${o.wakeOver} of ${o.wakeSteps} steps over it (worst by ${o.wakeWorst} m)  drawn over 0.3 m from the rules' place: ${o.apartOver} steps (${(100 * o.apartOver / Math.max(1, o.steps)).toFixed(2)} %), worst ${o.apartWorst} m, longest ${o.apartLongestSeconds} s  at a catch: worst ${o.apartAtCatch} m in ${o.catches}${o.name === 'statue' ? `  moved while lit: ${o.movedLit} steps  lit and over 0.3 m from the rules' place: ${o.apartLit} steps` : ''}`);
}
const bad = rows.reduce((a, o) => a + o.drawnOverMost + o.movedLit, 0);
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/follow.json'), JSON.stringify({ nights, firstSeed: first, skill, follow: rules.stage.follow ?? null, rows }, null, 1));
console.log(`FOLLOW ${bad === 0 ? 'PASS' : 'FAIL'}: ${bad} steps in ${nights} nights where a drawn place moved faster than ${most} times the fastest its creature walks, or the Statue's moved in a light (out/follow.json)`);
process.exit(bad === 0 ? 0 : 1);
