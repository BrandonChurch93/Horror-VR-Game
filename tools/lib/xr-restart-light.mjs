// Lead QA. Node only: compare the first and later light inputs after a real
// rules ending. No page, screen transition, drawing, sound or hardware here.
// Run from the lead root: node tools/lib/xr-restart-light.mjs
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { createHash } from 'node:crypto';
import { loadWorld } from './world-node.mjs';
import { createSim } from '../../src/sim/night.js';
import { openSession } from '../../src/game/session.js';
import { makeBody } from '../../src/game/body.js';
import { blankIntent } from '../../src/game/input.js';
import { BODY_HZ, BODY_PER_RULE } from '../../src/core/time.js';

const json = p => JSON.parse(read(p));
const rules = json('config/rules.json'), map = json('data/map.json');
const grid = loadWorld('data',{ losTable:false, keep:1500 }), { nav,sight } = grid;
const free = read('data/free.u8'), sim = createSim(grid);
const newBody = () => makeBody({ nav,sight,map,free,rules });
const { x, y:z } = map.start;
const hash = () => createHash('sha256');
const sha = v => hash().update(JSON.stringify(v)).digest('hex');
const diffs = (a,b) => [...new Set([...Object.keys(a),...Object.keys(b)])]
  .filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
// Plain controls. Neither moves from the desk; a hand can point away from
// where the player is looking. Make old and new beams unambiguously different.
function play(body,seed,style) {
  const intent = blankIntent(), old = seed === 1;
  if (style === 'hand') {
    intent.hand = [x-0.25,1.1,z-0.24];
    intent.beam = old ? { from:[x+0.25,1.32,z-0.12], dir:[0.6,0.4,-0.8] }
      : { from:[x+0.21,1.45,z-0.18], dir:[0,-0.25,1] };
  }
  const s = openSession({ seed,sim,map,rules,body,nav,source:{read:() => intent} });
  const light = () => body.view(1,body.state.steps/BODY_HZ).torch;
  const initial = structuredClone(light()), hand = structuredClone(body.state.hand);
  assert.equal(body.state.steps,0); assert(!rules.exit);
  const views = hash();
  let first, lightAfterStep;
  const max = rules.night*BODY_HZ+BODY_PER_RULE;
  for (let k=1; k<=max && !s.over; k++) {
    s.step();
    assert.equal(body.state.steps,k);
    if (k===1) { first = structuredClone(s.inputs[0]); lightAfterStep = structuredClone(light()); }
    views.update(JSON.stringify(light())+'\n');
  }
  assert(s.over);
  const end = s.night.result;
  assert(['caught','jobs left broken'].includes(end.reason));
  assert.equal(s.inputs.length,Math.round(end.endT/rules.dt)+1);
  return { seed,style,initial,hand,first,lightAfterStep,steps:body.state.steps,
    inputCount:s.inputs.length, rest:sha(s.inputs.slice(1)), lights:views.digest('hex'),
    events:sha(s.story), result:sha(end), why:end.reason, at:end.endT };
}

const modes = ['keys','hand'];
const control = modes.map(style => play(newBody(),2,style));
const pairs = [];
for (const prior of modes) for (const [j,next] of modes.entries()) {
  const body = newBody(), a = play(body,1,prior), b = play(body,2,next), fresh = control[j];
  const compare = ['rest','lights','lightAfterStep','events','result','steps','inputCount'];
  const matches = Object.fromEntries(compare.map(k => [k,sha(b[k]) === sha(fresh[k])]));
  const row = { prior,firstEnd:[a.why,a.at],next,secondEnd:[b.why,b.at],
    beforeFirstStep:b.initial,previousHand:b.hand,firstRuleDiff:diffs(fresh.first,b.first),
    firstBeam:[b.first.fx,b.first.fy,b.first.fup,b.first.fh],matches };
  pairs.push(row);
  if (!Object.values(matches).every(Boolean)) process.exitCode = 2;
}
console.log(JSON.stringify({ scope:'Stationary intents at the office, seeds 1 then 2; not a rendered replay',
  control, pairs },null,2));
