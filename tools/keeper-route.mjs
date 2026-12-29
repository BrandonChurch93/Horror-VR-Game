// Replay the Great Hall chase with a hinged door, not the old stationary
// squeeze. Preserve the original recordings (also used by longer nights).
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { keeperRadius } from '../src/game/keeper-door.js';
import { XR } from '../src/xr/numbers.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { hash, hz } from './lib/listener-walk.mjs';
import { route as chase } from './lib/diorama-route.mjs';
import { route as escape } from './lib/crossing-route.mjs';
import { play as crossHall, keySteps } from './lib/crossing-play.mjs';
import { shift } from './lib/tree-xr-device.mjs';
import { wolves } from './lib/trolley-pass-play.mjs';

export function keeperInput(plan) {
  assert.deepEqual([plan.seed, plan.cover, plan.hand], [9, 'H16', 'left']);
  // Longer recordings hash the ending animation, too. Only adapt the
  // playable rows; the game itself will advance the end and report.
  assert.equal(hash(plan.rows.concat(plan.extra ?? [])), plan.commands);
  const rows = structuredClone(plan.rows), offset = shift('left');
  const turn = XR.turn.smooth * Math.PI / (180 * hz);
  const sample = tick => plan.timeline.find(t => t.k === tick);
  const radius = keeperRadius;
  for (const entry of [true, false]) {
    const tick = entry ? plan.labels.take : plan.labels.exit;
    if (tick > plan.timeline.at(-1).k) continue; // caught in cover
    const at = rows[sample(tick).i].left, rest = rows[sample(tick - 19).i].left.pos;
    const centre = at.pos.map((v, j) => v + offset[j]);
    const distance = entry ? XR.way.pull + .005 : -XR.way.inside.push - .005;
    const release = entry ? 2 : 1;
    for (const { i, k } of plan.timeline) {
      const t = k - tick;
      if (t < -16 || t > release + 24) continue;
      // Reach as the stick turn finishes. Keep the wrist on the arc of
      // the brass handle. Inside, push straight out toward the glass.
      const d = distance * Math.min(1, Math.max(0, (t + 10) / 10));
      const angle = entry ? Math.max(0, -t) * turn : 0;
      const c = Math.cos(angle), s = Math.sin(angle);
      const x = centre[0] + (entry ? radius - Math.sqrt(radius * radius - d * d) : 0);
      const z = centre[2] + d;
      const grip = [c * x + s * z, centre[1], -s * x + c * z];
      const reach = Math.min(1, (t + 19) / 6, (release + 24 - t) / 24);
      rows[i].left.pos = rest.map((v, j) => Math.fround(v + (grip[j] - offset[j] - v) * reach));
      rows[i].left.buttons[1] = Number(t >= -10 && t < release);
    }
  }
  return { ...plan, rows, extra: [], commands: hash(rows) };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const { api } = await engine();
  const seen = wolves(api, keeperInput(chase('seen')));
  assert.equal(seen.summary.result.caughtBy, 'statue');
  assert(seen.events.some(e => e.type === 'found' && e.hide === 'H16' && e.how === 'saw you get in'));
  const away = await crossHall(api, keeperInput(escape('clear')));
  // Both approaches draw pursuit. Only the late entry is witnessed.
  // "hunt" is the event name, not the Statue's movement state.
  for (const { plan, beats } of [seen, away]) {
    const crossing = beats.findLast(b => b.step <= plan.labels.cross);
    const statue = crossing.actors.find(a => a.id === 'statue');
    assert.deepEqual([statue.mode, statue.sees], ['chase', true], 'Statue at the Great Hall crossing');
  }
  assert.deepEqual(away.summary.changes.map(c => c[2]), ['entering', 'hidden', 'exiting', 'free']);
  assert.deepEqual(away.summary.uses.slice(0, 2), [[4189, 'free'], [5281, 'hidden']]);
  assert(away.events.some(e => e.type === 'giveup' && e.who === 'statue'));
  assert.deepEqual(away.beats.filter(b => b.input.fix >= 0).map(b => b.step), keySteps);
  assert(away.beats.some(b => b.sounds.some(s => s.what === 'fault fixed' && s.job === 'J6')));
  assert.equal(away.panel.at(-1).broken, false);
  assert.equal(away.summary.result, null);
  console.log('Wolf diorama: witnessed entry caught; earlier run hid, waited, pushed out and repaired the Armour hall keypad.');
}
