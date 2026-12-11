// npm run judge -- --unit room:sculpture --round 1 [--only match,wide] [--w 1600 --h 900 --samples 16]
// Draws a unit's fixed judging stills (config/judge.json) one after another with tools/still.mjs
// into out/judge/<unit>/rNN/<view>.png and writes record.json beside them. The views never change between rounds.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, ROOT } from './lib/harness.mjs';

const a = args({ unit: 'room:sculpture', round: 1, only: '', w: 0, h: 0, samples: 0 });
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/judge.json'), 'utf8'));
const unit = cfg.units[a.unit];
if (!unit) { console.error('no such unit in config/judge.json: ' + a.unit); process.exit(1); }
const dir = path.join('out/judge', String(a.unit).replace(':', '-'), 'r' + String(a.round).padStart(2, '0'));
fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
const only = String(a.only || '').split(',').filter(Boolean);
const record = [];
for (const [id, v] of Object.entries(unit.stills)) {
  if (only.length && !only.includes(id)) continue;
  const out = path.join(dir, id + '.png');
  const argv = ['tools/still.mjs', '--take', v.take, '--tier', cfg.tier, '--w', String(Number(a.w) || cfg.size[0]), '--h', String(Number(a.h) || cfg.size[1]), '--samples', String(Number(a.samples) || cfg.samples), '--out', out];
  if (v.frame != null) argv.push('--frame', String(v.frame));
  for (const k of ['eye', 'aim']) if (v[k]) argv.push('--' + k, v[k].join(','));
  for (const k of ['fov', 'torch']) if (v[k] != null) argv.push('--' + k, String(v[k]));
  const r = JSON.parse(execFileSync('node', argv, { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').pop());
  record.push({ view: id, what: v.what, ...r });
  console.log(JSON.stringify({ view: id, out: r.out, ms: r.ms, calls: r.calls, triangles: r.triangles, errors: r.errors }));
}
fs.writeFileSync(path.join(ROOT, dir, 'record.json'), JSON.stringify({ unit: a.unit, round: Number(a.round), drawnAt: new Date().toISOString(), views: record }, null, 2) + '\n');
