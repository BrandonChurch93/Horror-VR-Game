// Independent readback for Night 157. Run from the main repo with the separate
// candidate available in git. No checkout, changed game, controller or live view.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { Vector3, Box3, Ray } from 'three';

const git = (...args) => execFileSync('git', args, { maxBuffer: 4 * 1024 * 1024 });
const tip = 'b9e0631c65770c5d36b212ebf80c85f3f10d8836';
const read = path => git('show', tip + ':' + path);
const json = path => JSON.parse(read(path));
const nav = json('data/nav.json'), free = read('data/free.u8');
const { hand } = json('config/rules.json');
const spot = nav.hides.find(h => h.code === 'H19');
const [before, after, pull] = ['hemmark-before.json', 'hemmark.json', 'hemmark/curtainpull-on-a7c11fd9.json']
  .map(s => json('out/' + s));
for (const [i, rec] of [before, after, pull].entries()) {
  assert.equal(rec.tree, git('rev-parse', tip + '~' + (3 - i)).toString().trim());
  const passed = rec.checks.filter(c => c.ok === true).length;
  assert.deepEqual([passed, rec.checks.length], [[30, 66], [66, 67], [39, 39]][i]);
  for (const r of rec.files) {
    assert.equal(r.here, r.build);
    assert.equal(r.here, git('rev-parse', tip + ':' + r.file).toString().trim());
  }
  console.log(rec.tree.slice(0, 8), passed, 'of', rec.checks.length);
}
assert.match(after.checks.find(c => !c.ok).check, /east upright counted too/);
assert.deepEqual(before.byHand, after.byHand);
const { EAST, POST, GRIP, GRIP_UP, GRIP_Z, HEM, MM } = after.byHand;
const post = new Box3().setFromCenterAndSize(new Vector3(...EAST), new Vector3(...POST));
const blocked = new Vector3(), ray = new Ray();
const stands = [];
for (let i = 456; i < 496; ++i) for (let j = 368; j < 388; ++j) {
  const x = (i + .5) / 10, z = (j + .5) / 10;
  if ([-1, 1].every(u => [-1, 1].every(v => free[Math.floor((x + u * hand.body) / nav.res)
    + nav.NX * Math.floor((z + v * hand.body) / nav.res)] === 1))) stands.push([x, z]);
}
assert.equal(stands.length, after.geometry.lines.feet);
const eyes = [.1, .4, hand.crouch, 1.2, 1.4, hand.eye, 1.8];
assert.deepEqual(eyes, after.geometry.lines.eyeHeights);
const all = new Set();
let nearest = Infinity, inRadius = 0;
for (const [i, mm] of MM.entries()) {
  const step = rec => rec.pages['curtain hung'].steps.find(s => s.name === 'the pull says ' + mm + ' mm');
  const x0 = HEM - mm / 1000;
  for (const rec of [before, after]) {
    const s = step(rec);
    assert(s.pictures.length > 0);
    for (const pic of s.pictures) {
      assert(Math.abs(pic.hem - x0) < 1e-6);
      assert.equal(pic.H19, (rec === after ? 'west not drawn' : 'west ' + rec.byHand.WEST.join(' '))
        + '; east ' + EAST.join(' ') + '; top ' + rec.byHand.TOP.join(' '));
    }
  }
  const points = [];
  for (const a of [-.5, 0, .5]) for (const b of [-.5, 0, .5]) for (const c of [-.5, 0, .5])
    points.push(new Vector3(x0 + a * GRIP[0], GRIP_UP + b * GRIP[1], GRIP_Z + c * GRIP[2]));
  const counts = [0, 0], positions = new Set();
  for (const [x, z] of stands) {
    // A ray to the hem cannot cross the east box if both eyes start west of it.
    if (x + .032 < post.min.x) continue;
    for (const turned of [0, 1]) {
      const angle = turned ? Math.atan2(x0 - x, GRIP_Z - z) : 0;
      for (const sign of [-1, 1]) for (const y of eyes) {
        ray.origin.set(x - sign * .032 * Math.cos(angle), y, z + sign * .032 * Math.sin(angle));
        for (const target of points) {
          ray.direction.subVectors(target, ray.origin).normalize();
          if (!ray.intersectBox(post, blocked) ||
              blocked.distanceToSquared(ray.origin) >= target.distanceToSquared(ray.origin)) continue;
          counts[turned]++;
          const d = Math.hypot(x - spot.ex, z - spot.ey);
          nearest = Math.min(nearest, d);
          if (d <= hand.use) inRadius++;
          positions.add(x + ',' + z);
          all.add(x + ',' + z);
        }
      }
    }
  }
  const row = after.geometry.lines.table[i];
  assert.equal(row.mm, mm);
  assert.deepEqual(counts, [row.byGaze.straight[0], row.byGaze.turned[0]]);
  assert.equal(positions.size, row.from['east upright'].places);
  assert.equal(counts[0] + counts[1], before.geometry.lines.table[i].stoppedBy['east upright']);
  console.log(mm, 'mm:', ...counts, 'east intersections; positions:', positions.size);
}
assert.equal(inRadius, 0);
console.log('H19 EAST VERIFIED:', all.size, 'positions; nearest to entry', nearest.toFixed(4),
  'm; inside', hand.use, 'm:', inRadius, 'rays. Centred heads only, not a visibility pass.');
