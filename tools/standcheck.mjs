// node tools/standcheck.mjs --unit room:sculpture [--view dark] [--kind statue] [--at x,z] [--w 960 --h 540 --samples 6] [--dist]
// The look lock's check: "a creature in view can always be seen". For each fixed judging view of the unit
// (config/judge.json), with the flashlight off, it stands a creature stand-in at the darkest place of the view where a
// creature could stand, facing the camera, and measures how far it differs from what was behind it.
//   1. the view is drawn empty (no stand-in). A take's frame is drawn as a look from the same eye, so that its
//      flashlight is off too;
//   2. the places a creature could stand are the room's floor on a half-metre grid, clear of the walls, the furniture,
//      the loose props and the casts, with the whole figure inside the picture, 2.5 to 16 m from the eye. They are tried
//      from the darkest (mean of the empty picture over the figure's box) upward, until one is found where the figure is
//      not hidden behind something (--at x,z names the place instead);
//   3. the figure's pixels are found from a pair of pictures drawn at fifteen times the exposure, where the least
//      difference shows; the measures are then taken from the pair at the film's own exposure.
// Written to out/standcheck/<unit>/: <view>-<kind>.jpg (empty beside with the figure, as drawn above, brightened four
// times below, white ticks at the corners of the figure's box) and record.json. It gives measures, not a verdict:
// tools/standcheck.py prints them. Nothing here is random or timed; the same command gives the same numbers.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import * as THREE from 'three';
import { args, ROOT } from './lib/harness.mjs';
import { VIEWS } from '../src/world/views.js';

const a = args({ unit: 'room:sculpture', view: '', kind: 'statue', at: '', w: 960, h: 540, samples: 6, tries: 4 });
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const cfg = read('config/judge.json'), MAP = read('data/map.json'), look = read('config/showcase.json').look;
const unit = cfg.units[a.unit];
if (!unit) { console.error('no such unit in config/judge.json: ' + a.unit); process.exit(1); }
const roomId = String(a.unit).split(':')[1], room = MAP.rooms.find((r) => r.id === roomId);
if (!room) { console.error('no such room in data/map.json: ' + roomId); process.exit(1); }
// the stand-ins of src/world/greybox.js: height and half-width of the box each fills (metres)
const SIZE = { statue: [2.98, 0.3], lamplighter: [1.8, 0.3], listener: [1.15, 0.5] };
if (!SIZE[a.kind]) { console.error('--kind is one of ' + Object.keys(SIZE).join(', ')); process.exit(1); }
const [tall, half] = SIZE[a.kind];

// everything a creature cannot stand in: furniture, props and casts of this room (a box each, with a margin)
const blocks = MAP.furn.filter((f) => f.room === roomId).map((f) => [f.x0, f.y0, f.x1, f.y1]);
for (const file of ['data/props.json', 'data/statues.json']) {
  for (const p of Object.values(read(file))) for (const at of p.place ?? []) if (at.room === roomId) blocks.push([at.x - 0.5, at.z - 0.5, at.x + 0.5, at.z + 0.5]);
}
const free = (x, z) => blocks.every(([x0, z0, x1, z1]) => x < x0 - 0.45 || x > x1 + 0.45 || z < z0 - 0.45 || z > z1 + 0.45);

const dir = path.join('out/standcheck', String(a.unit).replace(':', '-'));
fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
const still = (eye, aim, fov, out, more = []) => {
  const argv = ['tools/still.mjs', '--take', 'spot', '--eye', eye.join(','), '--aim', aim.join(','), '--fov', String(fov), '--torch', '0', '--tier', cfg.tier,
    '--w', String(a.w), '--h', String(a.h), '--samples', String(a.samples), '--out', out, ...more, ...(a.dist ? ['--dist'] : [])];
  const r = JSON.parse(execFileSync('node', argv, { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').pop());
  if (r.errors.length) throw new Error('the page gave errors: ' + r.errors.join(' | '));
};
const py = (...v) => JSON.parse(execFileSync('python3', ['tools/standcheck.py', ...v.map(String)], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').pop());
const bright = ['--look.exposure', String(look.exposure * 15)];

const record = [];
for (const [id, v] of Object.entries(unit.stills)) {
  if (a.view && !String(a.view).split(',').includes(id)) continue;
  // the view's camera
  const cam = new THREE.PerspectiveCamera(60, Number(a.w) / Number(a.h), 0.05, 200);
  cam.rotation.order = 'YXZ';
  let eye, aim, fov;
  if (v.take === 'spot') { eye = v.eye; aim = v.aim; fov = v.fov; } else {
    const s = VIEWS[v.take].view(v.frame ?? 0), d = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(s.pitch, s.yaw, 0, 'YXZ'));
    eye = s.pos; aim = [s.pos[0] + d.x * 10, s.pos[1] + d.y * 10, s.pos[2] + d.z * 10]; fov = s.fov;
  }
  cam.fov = fov; cam.position.set(...eye); cam.lookAt(...aim); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  const px = (x, y, z) => { const p = new THREE.Vector3(x, y, z).project(cam); return [(p.x + 1) / 2 * a.w, (1 - p.y) / 2 * a.h, p.z]; };
  const box = (x, z) => {
    // the figure's box on the picture: its feet and head on its axis, widened by its half-width at that distance
    const f = px(x, 0, z), t = px(x, tall, z), dist = Math.hypot(x - eye[0], z - eye[2]);
    const wpx = half / (dist * Math.tan(fov * Math.PI / 360)) * (a.h / 2);
    return { x0: Math.round(Math.min(f[0], t[0]) - wpx), x1: Math.round(Math.max(f[0], t[0]) + wpx), y0: Math.round(t[1]), y1: Math.round(f[1]), dist, behind: f[2] > 1 || t[2] > 1 };
  };
  const base = path.join(dir, `${id}-empty.png`), baseB = path.join(dir, `${id}-empty-bright.png`);
  still(eye, aim, fov, base, ['--creatures', '0']);
  still(eye, aim, fov, baseB, ['--creatures', '0', ...bright]);

  let places = [];
  if (a.at) { const [x, z] = String(a.at).split(',').map(Number); places = [{ x, z, ...box(x, z) }]; } else {
    for (const [x0, z0, x1, z1] of room.rects) for (let x = x0 + 1; x <= x1 - 1 + 1e-6; x += 0.5) for (let z = z0 + 1; z <= z1 - 1 + 1e-6; z += 0.5) {
      if (!free(x, z)) continue;
      const b = box(x, z);
      if (b.behind || b.dist < 2.5 || b.dist > 16 || b.x0 < a.w * 0.03 || b.x1 > a.w * 0.97 || b.y0 < a.h * 0.03 || b.y1 > a.h * 0.97) continue;
      places.push({ x, z, ...b });
    }
    if (!places.length) { console.log(JSON.stringify({ view: id, note: 'no place in this view where the whole figure would stand in the picture' })); record.push({ view: id, place: null }); continue; }
    // the darkest first: mean of the empty picture over each box
    const means = py('means', base, JSON.stringify(places.map((p) => [p.x0, p.y0, p.x1, p.y1])));
    places.forEach((p, i) => { p.mean = means[i]; });
    places.sort((p, q) => p.mean - q.mean || p.x - q.x || p.z - q.z);
  }
  let done = null;
  const tried = [];
  for (const p of places.slice(0, a.at ? 1 : Number(a.tries))) {
    const turn = Math.atan2(-(eye[0] - p.x), -(eye[2] - p.z)) * 180 / Math.PI;       // 0 degrees faces north; it faces the eye
    const stand = ['--stand', `${a.kind}@${p.x},${p.z},${turn.toFixed(1)}`];
    const withB = path.join(dir, `${id}-${a.kind}-bright.png`), withF = path.join(dir, `${id}-${a.kind}.png`);
    still(eye, aim, fov, withB, [...stand, ...bright]);
    const rect = [p.x0, p.y0, p.x1, p.y1];
    const shown = py('shown', baseB, withB, JSON.stringify(rect));
    tried.push({ x: p.x, z: p.z, boxMean: p.mean ?? null, shareOfBoxFilled: shown.share });
    if (shown.share < 0.12 && !a.at) continue;                                    // hidden behind something: the next darkest
    still(eye, aim, fov, withF, stand);
    const m = py('measure', base, withF, baseB, withB, JSON.stringify(rect), path.join(dir, `${id}-${a.kind}.jpg`), `${a.unit}, view ${id}, flashlight off: empty, and with the ${a.kind} stand-in at x ${p.x}, z ${p.z}`);
    done = { view: id, kind: a.kind, place: { x: p.x, z: p.z, metresFromEye: +p.dist.toFixed(2) }, box: rect, tried, ...m };
    break;
  }
  if (!done) done = { view: id, kind: a.kind, place: null, tried, note: `the ${a.tries} darkest places were all hidden behind something; name one with --at x,z` };
  record.push(done);
  console.log(JSON.stringify(done));
}
fs.writeFileSync(path.join(ROOT, dir, 'record.json'), JSON.stringify({ unit: a.unit, kind: a.kind, size: `${a.w}x${a.h}`, samples: Number(a.samples), views: record }, null, 2) + '\n');
process.exit(0);
