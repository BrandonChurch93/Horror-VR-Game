// node tools/cover-grips.mjs — drive the game's handles and read the
// rendered fingers. The hand can miss a bar even with a full squeeze.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, Scene } from 'three';
import { makeBody } from '../src/game/body.js';
import { XR } from '../src/xr/numbers.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { map, nav, rules, world } from './lib/listener-walk.mjs';

const { api } = await engine();
const scene = new Scene(), rig = new Group(), tablet = { group: new Group() };
scene.add(rig, tablet.group);
const body = makeBody({ map, nav, rules, sight: world.sight, free: readFileSync('data/free.u8') });
const game = { body, live: rules, tablet, phase: 'night', session: { night: { jobs: [] } }, things: { group: new Group() } };
const way = api.makeWay({ game, scene, lookOut: () => 0 });
const hands = api.makeHands({ game, rig, holdsCover: way.holds });
const b = body.state, turn = [0, .6, 0, .8];

function picture(grip, expected, { grab = true, index = 0, rest = Number(grab), presenting = true,
  gap = false, gripLost = false, opened = false } = {}) {
  const curl = { index, rest }, left = { grip, turn, gripLost };
  hands.frame({ hands: { left }, curl: { left: curl }, grab, fresh: { gap, opened } }, presenting, null);
  assert.deepEqual(hands.curls().left, [expected, rest]);
  assert.deepEqual(hands.state.hand, grip);
  assert.deepEqual(hands.shapes.left.quaternion.toArray(), turn);
  assert.equal(hands.shapes.left.scale.x, XR.hands.light === 'left' ? -1 : 1);
  assert.deepEqual(curl, { index, rest });
}

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  for (const h of body.hides) for (const mode of ['in', 'out']) {
    const inside = mode === 'out';
    b.phase = inside ? 'hidden' : 'free';
    b.hidden = inside ? h.i : -1;
    b.focus = inside ? null : { kind: 'hide', o: h, open: true };
    const edge = way.edgeOf(h, mode), bar = edge.rest;
    const high = [bar[0], bar[1] + .6, bar[2]];
    const step = (grip, grab, closed = false, lost = false) =>
      way.step(b, { left: { grip } }, { grab, closed, at: grip, lost });
    step(high, true, true);
    step(bar, true);
    assert(!way.holds());
    picture(bar, 0);
    step(bar, false);
    picture(bar, .4, { grab: false, index: .4 });
    step(bar, true, true);
    assert(way.holds());
    picture(bar, 1);
    game.phase = 'title';
    picture(bar, 0);
    game.phase = 'night';
    picture(bar, .7, { rest: .7 });
    picture(bar, .9, { rest: .7, index: .9 });
    picture(bar, 0, { presenting: false });
    picture(bar, 0, { gripLost: true });
    picture(bar, 0, { gap: true });
    picture(bar, 0, { opened: true });
    step(bar, true, false, true);
    assert(!way.holds());
    picture(bar, 0);
    step(bar, false);
    step(bar, true, true);
    const mid = edge.way ? bar.map((v, i) => v + edge.way[i] * edge.need / 2) : bar;
    step(mid, true);
    picture(mid, 1);
    b.holding = 0; // A carried object uses the trigger instead of the grip.
    picture(mid, .2, { index: .2 });
    b.holding = -1;
    picture(mid, 0, { grab: false });
    step(mid, false);
    assert(!way.holds());
    way.hide();
    hands.reset();
    picture(bar, 0);
  }
}
console.log('Cover grips:', body.hides.length, 'spots, inside and out, both hands, misses, regrips, tracking gaps, carrying and release passed.');
