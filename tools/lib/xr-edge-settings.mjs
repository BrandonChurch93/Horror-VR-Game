// Lead QA: can a returning player actually put the moving border away?
// node tools/lib/xr-edge-settings.mjs [--require-truthful-save]
// New process per page, only one simulated storage key carried forward.
// The controllers, canvas and storage are doubles; the input interpreter,
// board and edge mesh are the game's. This is not a new headset visit.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { Scene, PerspectiveCamera } from 'three';
import { BODY_DT } from '../../src/core/time.js';
import { makeInput } from '../../src/xr/input.js';
import { makeSettings } from '../../src/xr/settings.js';
import { makeVeil } from '../../src/xr/veil.js';
import { readOptions, XR } from '../../src/xr/numbers.js';
import { pose } from './xr-edge-pair.mjs';

const savedText = 'Kept in this browser for the next visit.';

function visit({ stored, search = '', select = null, deny = false }) {
  assert.equal(XR.edge.on, false);
  const reads = [], attempts = [], labels = [], changed = [];
  globalThis.window = { localStorage: {
    getItem(key) { reads.push(key); return stored; },
    setItem(key, value) {
      attempts.push(key);
      if (deny) throw new Error('Test: read allowed, write refused');
      stored = value;
    },
  } };
  // No pixels are measured here. Observe the actual words passed to fillText.
  const noop = () => {};
  const context = {
    clearRect() { labels.length = 0; }, fillText(text) { labels.push(text); },
    measureText() { return { width: 0 }; }, strokeRect: noop, fillRect: noop,
    beginPath: noop, moveTo: noop, lineTo: noop, closePath: noop, fill: noop,
  };
  globalThis.document = { createElement(tag) {
    assert.equal(tag, 'canvas');
    return { getContext(name) { assert.equal(name, '2d'); return context; } };
  } };
  readOptions(search);
  const input = makeInput(), camera = new PerspectiveCamera(), veil = makeVeil(camera);
  const board = makeSettings({ scene: new Scene(), on: key => changed.push(key) });
  const session = { inputSources: ['left', 'right'].map(handedness => ({
    handedness, gamepad: { axes: [0,0,0,0], buttons: Array.from({ length: 6 }, () => ({ pressed: false, value: 0 })) },
  })) };
  const [l,r] = session.inputSources.map(s => s.gamepad);
  assert.deepEqual(reads, []);
  input.reset();
  board.begin();
  const before = board.report().now;
  const key = before.light === 'left' ? 'B' : 'Y';
  function frame({ button, x = 0, y = 0, turn = 0, title = true } = {}) {
    l.buttons[5].pressed = button === 'Y';
    r.buttons[5].pressed = button === 'B';
    l.axes[2] = x; l.axes[3] = y; r.axes[2] = turn;
    const wish = input.read(session, null, null, BODY_DT);
    wish.panel.on = board.frame({ wish, dt: BODY_DT, head: [0,pose.eye,0], yaw: 0, title });
    assert.equal(wish.pace, 'still');
    assert.equal(wish.turn, turn);
    assert(!wish.trigger && !wish.use && !wish.tune);
    veil.frame({ dark: 0, moving: wish.pace !== 'still' || wish.turn !== 0, tanHalf: 1, dt: BODY_DT });
    return board.report();
  }
  frame(); // neutral: a saved change of hand must not turn a held key into a new press
  assert(!frame({ button: key === 'Y' ? 'B' : 'Y' }).open);
  frame();
  assert(frame({ button: key }).shown);
  assert.equal(frame().sel, 0);
  for (let i = 1; i <= 3; i++) {
    assert.equal(frame({ y: 1 }).sel, i);
    assert.equal(frame().sel, i);
  }
  const row = board.report().row;
  assert.equal(row.key, 'edge');
  assert.equal(row.label, 'Darkened edge while a stick moves the view');
  assert.equal(row.value, before.edge ? 'on' : 'off');
  if (select !== null) {
    const x = select ? 1 : -1;
    for (let i = 0; i < pose.step; i++) assert.equal(frame({ x }).now.edge, select);
    frame();
  }
  const report = board.report();
  const after = select ?? before.edge;
  assert.deepEqual(report.now, { ...before, edge: after });
  assert.equal(report.row.value, after ? 'on' : 'off');
  assert(labels.includes(row.label) && report.notes.every(line => labels.includes(line)));
  const claimsKept = labels.includes(savedText);
  assert(!frame({ button: key }).shown);
  frame();
  for (let j = 0; j < pose.step; j++) frame({ turn: -1, title: false });
  const edge = camera.getObjectByName('xr edge');
  assert.equal(edge.visible, after);
  assert.equal(edge.material.opacity, Number(after));
  const opacity = veil.state.edge;
  for (let j = 0; j < pose.step; j++) frame({ title: false });
  assert(!edge.visible && veil.state.edge === 0);
  board.end();
  const n = Number(before.edge !== after);
  assert.deepEqual(reads, [XR.settings.key]);
  assert.deepEqual(attempts, n ? [XR.settings.key] : []);
  assert.deepEqual(changed, n ? ['edge'] : []);
  assert.deepEqual([report.changes,report.writes,report.refused], [n,deny ? 0 : n,deny ? n : 0]);
  return { key, search, initial: before.edge, selected: after, opacity, stored,
    writes: report.writes, refused: report.refused, claimsKept };
}

function run() {
  const page = options => JSON.parse(execFileSync(process.execPath,
    [process.argv[1], '--visit', JSON.stringify(options)], { encoding: 'utf8' }));
  const blank = page({ stored: null });
  assert.deepEqual([blank.initial,blank.opacity,blank.stored], [false,0,null]);
  const trials = [];
  for (const light of ['right','left']) {
    const start = JSON.stringify({ light, buzz: false });
    const enable = page({ stored: start, select: true });
    assert.deepEqual(JSON.parse(enable.stored), { light, buzz: false, edge: true });
    const reopen = page({ stored: enable.stored });
    const zero = page({ stored: enable.stored, search: '?xredge=0' });
    const off = page({ stored: enable.stored, select: false });
    const next = page({ stored: off.stored });
    assert.deepEqual(JSON.parse(off.stored), { light, buzz: false, edge: false });
    const forced = page({ stored: off.stored, search: '?xredge=1' });
    const retry = page({ stored: enable.stored, select: false, deny: true });
    const afterRefusal = page({ stored: retry.stored });
    const rows = { enable,reopen,zero,off,next,forced,retry,afterRefusal };
    for (const p of Object.values(rows)) assert.equal(p.key, light === 'left' ? 'B' : 'Y');
    assert.deepEqual(Object.values(rows).map(p => p.initial),
      [false,true,true,true,false,true,true,true]);
    assert.deepEqual(Object.values(rows).map(p => p.opacity), [1,1,1,0,0,1,0,1]);
    assert.equal(forced.stored, off.stored);
    assert.equal(retry.stored, enable.stored);
    trials.push({ light, rows });
  }
  const falseSaves = trials.filter(({ rows: { retry,afterRefusal } }) =>
    retry.refused && retry.claimsKept && retry.selected !== afterRefusal.initial).map(t => t.light);
  console.log(JSON.stringify({ blank, trials, falseSaves,
    scope: 'Input and settings modules, synthetic buttons, memory-only store; no headset, browser storage or pixels.' }, null, 2));
  if (process.argv[2] === '--require-truthful-save' && falseSaves.length) process.exitCode = 2;
}

if (process.argv[2] === '--visit') console.log(JSON.stringify(visit(JSON.parse(process.argv[3]))));
else {
  assert(process.argv.length === 2 || (process.argv.length === 3 && process.argv[2] === '--require-truthful-save'));
  run();
}
