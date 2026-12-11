// npm run judge -- --unit room:sculpture --round 1 [--only match,wide] [--w 1600 --h 900 --samples 16]
// Draws a unit's fixed judging stills (config/judge.json) one after another with tools/still.mjs
// into out/judge/<unit>/rNN/<view>.png and writes record.json beside them. The views never change between rounds.
// A unit's "words" in config/judge.json are passed to every still and to the clip (the court: creatures 0, so that the
// Statue's plinth is empty and no stand-in is in a judged picture, fault F6); a view may carry "words" of its own.
// --dist draws from the built copy in dist/ (npm run build first). --stills 0 leaves the stills out.
// --clip 1 also draws the unit's clip, with the same words, into out/clip/<unit>-rNN and <that>.mp4, at the unit's clip
// settings ("draw" in config/judge.json: size, every which frame, samples a frame).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, ROOT } from './lib/harness.mjs';

const a = args({ unit: 'room:sculpture', round: 1, only: '', w: 0, h: 0, samples: 0, stills: 1, clip: 0 });
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/judge.json'), 'utf8'));
const unit = cfg.units[a.unit];
if (!unit) { console.error('no such unit in config/judge.json: ' + a.unit); process.exit(1); }
const dir = path.join('out/judge', String(a.unit).replace(':', '-'), 'r' + String(a.round).padStart(2, '0'));
fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
const only = String(a.only || '').split(',').filter(Boolean);
const record = [];
const wordsOf = (...sets) => Object.entries(Object.assign({}, ...sets.map((w) => w ?? {}))).flatMap(([k, v]) => ['--' + k, String(v)]);
const dist = a.dist ? ['--dist'] : [];
for (const [id, v] of Object.entries(String(a.stills) === '0' ? {} : unit.stills)) {
  if (only.length && !only.includes(id)) continue;
  const out = path.join(dir, id + '.png');
  const argv = ['tools/still.mjs', '--take', v.take, '--tier', cfg.tier, '--w', String(Number(a.w) || cfg.size[0]), '--h', String(Number(a.h) || cfg.size[1]), '--samples', String(Number(a.samples) || cfg.samples), '--out', out];
  if (v.frame != null) argv.push('--frame', String(v.frame));
  for (const k of ['eye', 'aim']) if (v[k]) argv.push('--' + k, v[k].join(','));
  for (const k of ['fov', 'torch']) if (v[k] != null) argv.push('--' + k, String(v[k]));
  argv.push(...wordsOf(unit.words, v.words), ...dist);
  const r = JSON.parse(execFileSync('node', argv, { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').pop());
  record.push({ view: id, what: v.what, words: { ...unit.words, ...v.words }, ...r });
  console.log(JSON.stringify({ view: id, out: r.out, ms: r.ms, calls: r.calls, triangles: r.triangles, errors: r.errors }));
}
if (String(a.clip) !== '0' && unit.clip) {
  const c = unit.clip, d = c.draw ?? { size: [960, 540], step: 4, samples: 6 };
  const name = path.join('out/clip', String(a.unit).replace(':', '-') + '-r' + String(a.round).padStart(2, '0'));
  const argv = ['tools/clip.mjs', '--take', c.take, '--from', String(c.frames[0]), '--to', String(c.frames[1]), '--step', String(d.step), '--tier', cfg.tier,
    '--w', String(d.size[0]), '--h', String(d.size[1]), '--samples', String(d.samples), '--fps', String(c.fps), '--out', name, '--mp4', name + '.mp4', ...wordsOf(unit.words, c.words), ...dist];
  execFileSync('node', argv, { cwd: ROOT, stdio: 'inherit' });
  record.push({ clip: name + '.mp4', what: c.what, words: { ...unit.words, ...c.words }, draw: d });
}
fs.writeFileSync(path.join(ROOT, dir, 'record.json'), JSON.stringify({ unit: a.unit, round: Number(a.round), drawnAt: new Date().toISOString(), views: record }, null, 2) + '\n');
