// tools/xrboard.mjs: R507 (lead 1022). The headset's prompt board must not stand in the scene while the game's frame() runs,
// because the tablet's camera picture is drawn in there (src/game/tablet.js), and it must be back, exactly as it was, before
// words.frame() reads it and before the eyes are drawn. Node only: no page, no browser, no emulator, no renderer, no picture.
//
//   node tools/xrboard.mjs          lines, the record out/xrboard.json; exit 1 if a line fails
//   node tools/xrboard.mjs --no-write  leave an existing record alone
//
// What it is and is not. It runs the real src/xr/words.js on a three.js scene with a page canvas that draws nothing, and reads
// the real text of src/xr/index.js. "What a drawing of the scene would take up" is stood in for by scene.traverseVisible():
// three's renderer leaves out an object whose `visible` is false, and so does that walk (STATED, three r187; not drawn here).
// So this proves the switch, its order and that nothing else of the board changes. It proves no pixel.
import fs from 'node:fs';
import path from 'node:path';
import { closedCover, coverPrompt, FIX_BY_HAND, WORDS } from '../src/game/input.js';
import { coverHeading, coverStatus, DAWN_GOAL, DISPATCH_BREAK } from '../src/game/directions.js';
import { nightReport, retryTip } from '../src/game/screens.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json')));
const coverMap = map.hides;
function refusal(code) {
  const spot = coverMap.find(h => h.code === code);
  return closedCover(spot, coverMap, coverMap.map(h => Number(h !== spot))).text;
}
const lines = [], out = { when: new Date().toISOString(), lines };
const say = (ok, name, measured) => { lines.push({ check: name, pass: !!ok, measured }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${measured}`); };

// a page canvas that draws nothing (words.js measures its lines with it and writes them on it)
const measureText = s => {
  const width = String(s).length * 11;
  return { width, actualBoundingBoxLeft: width/2, actualBoundingBoxRight: width/2,
    actualBoundingBoxAscent: 14, actualBoundingBoxDescent: 4 };
};
const printed = [];
const pen = new Proxy({ measureText, fillText(text) { printed.push(text); } },
  { get: (t, k) => k in t ? t[k] : () => {}, set: (t, k, v) => { t[k] = v; return true; } });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => pen }) };

const THREE = await import('three');
const { XR, insideGripUnder } = await import('../src/xr/numbers.js');
const { facingFixedPanel, makeWords, promptLens, raisedPrompt } = await import(path.join(ROOT, 'src/xr/words.js'));

const NAME = 'xr words prompt', SCREEN = 'xr words screen';
const taken = (scene) => { const seen = []; scene.traverseVisible((o) => { if (o.isMesh) seen.push(o.name); }); return seen; };
const snap = (w) => JSON.stringify({
  boards: Object.fromEntries(Object.entries(w.boards).map(([k, b]) => [k, { visible: b.mesh.visible, p: b.mesh.position.toArray(), q: b.mesh.quaternion.toArray(), s: b.mesh.scale.toArray(), layers: b.mesh.layers.mask, order: b.mesh.renderOrder, parent: b.mesh.parent?.type ?? null, tex: b.tex.version, key: b.key, placed: b.placed, yaw: b.yaw, at: b.at, fits: b.fits, small: b.small, wall: b.wall, spot: b.spot, size: b.size }])),
  state: w.state, where: w.where(),
});
const make = () => { const scene = new THREE.Scene(); return { scene, w: makeWords({ scene }) }; };
const PROMPT = { lines: [{ text: 'Turn the key until the light is green', size: 0.28 }, { text: '0.3 s', size: 0.28 }] };
const TITLE = { key: 'title', lines: [{ text: 'Horror VR Game', size: 0.2 }] };

// ---- 1. a prompt is up: out for the game's frame, back after it, nothing else changed ----
{
  const { scene, w } = make();
  w.frame({ screen: null, prompt: PROMPT, head: [1, 1.6, 2], yaw: 0.3 });
  const before = snap(w), plain = taken(scene);
  say(plain.includes(NAME), 'without the change the camera would take the prompt up', `in the scene's drawing before: ${JSON.stringify(plain)}`);
  let calls = 0, inside = null, mid = null; const answer = { pos: [0, 0, 0] };
  const got = w.offCamera(() => { calls++; inside = taken(scene); mid = w.boards.small.mesh.visible; return answer; });
  say(calls === 1 && got === answer, 'the game\'s frame is asked once and its answer is handed on', `calls ${calls}, the same object ${got === answer}`);
  say(mid === false && !inside.includes(NAME), 'the prompt is out of the drawing while the game\'s frame runs', `visible ${mid}, taken up inside: ${JSON.stringify(inside)}`);
  say(w.boards.small.mesh.visible === true && snap(w) === before, 'the prompt is back exactly as it was', `visible ${w.boards.small.mesh.visible}, every read field the same ${snap(w) === before}`);
  say(taken(scene).includes(NAME), 'the eyes\' drawing takes the prompt up', JSON.stringify(taken(scene)));
  // ---- 2. the game's frame throws ----
  let caught = null; const boom = new Error('thrown by the stand-in frame');
  try { w.offCamera(() => { mid = w.boards.small.mesh.visible; throw boom; }); } catch (e) { caught = e; }
  say(caught === boom && mid === false && w.boards.small.mesh.visible === true && snap(w) === before, 'a throw in the game\'s frame leaves the prompt as it was', `the same error handed on ${caught === boom}, out inside ${mid === false}, visible after ${w.boards.small.mesh.visible}, fields the same ${snap(w) === before}`);
}
// ---- 3. no prompt, a hidden prompt, the screen board: nothing is touched ----
{
  const { scene, w } = make();
  let before = snap(w), sets = 0, calls = 0;
  const m = w.boards.small.mesh; let v = m.visible;
  Object.defineProperty(m, 'visible', { get: () => v, set: (x) => { sets++; v = x; }, configurable: true });
  let got = w.offCamera(() => { calls++; return 7; });
  say(got === 7 && calls === 1 && sets === 0 && snap(w) === before, 'no prompt yet: nothing is written', `answer ${got}, calls ${calls}, writes to the switch ${sets}, fields the same ${snap(w) === before}`);
  let err = null; try { w.offCamera(() => { throw new Error('x'); }); } catch (e) { err = e; }
  say(!!err && sets === 0 && v === false && snap(w) === before, 'no prompt and a throw: nothing is written', `error handed on ${!!err}, writes ${sets}, visible ${v}`);
  w.frame({ screen: null, prompt: PROMPT, head: [0, 1.6, 0], yaw: 0 }); w.hide();
  before = snap(w); sets = 0;
  got = w.offCamera(() => 8);
  say(got === 8 && sets === 0 && v === false && snap(w) === before, 'a prompt put away by hide(): nothing is written', `answer ${got}, writes ${sets}, visible ${v}, fields the same ${snap(w) === before}`);
  w.frame({ screen: TITLE, prompt: PROMPT, head: [0, 1.6, 0], yaw: 0 });
  before = snap(w); sets = 0; let inside = null;
  w.offCamera(() => { inside = taken(scene); });
  say(sets === 0 && inside.includes(SCREEN) && !inside.includes(NAME) && snap(w) === before, 'the screen board (title, catch, dawn) is not this change\'s: left as it is', `writes to the prompt's switch ${sets}, taken up inside: ${JSON.stringify(inside)}`);
}
// ---- 4. a run of pictures beside a twin without the change: the same board at every picture, the camera never has it ----
const run = (wrap) => {
  const { scene, w } = make(), rows = []; let cam = 0;
  for (let i = 0; i < 240; i++) {
    const head = [0.02 * i, 1.6 - (i > 150 ? 0.4 : 0), 0.5 * Math.sin(i / 17)], yaw = (i / 40) * (i % 90 < 45 ? 1 : -0.6);
    const game = () => { if (taken(scene).includes(NAME)) cam++; return i; };
    wrap(w, game);
    const up = i % 60 < 44 && i > 3, title = i >= 200 && i < 215;
    w.frame({ screen: title ? TITLE : null, prompt: up ? { lines: [{ text: i % 7 ? PROMPT.lines[0].text : 'Hold the grip', size: 0.28 }, { text: `${(i % 12) / 4} s`, size: 0.28 }] } : null, head, yaw });
    rows.push(snap(w) + '|' + JSON.stringify(taken(scene)));
  }
  return { rows, cam };
};
const base = run((w, g) => g()), now = run((w, g) => w.offCamera(g));
const differ = (a, b) => a.rows.reduce((n, r, i) => n + (r !== b.rows[i] ? 1 : 0), 0);
say(base.cam > 0 && now.cam === 0, 'over 240 pictures the camera pass never has the prompt', `pictures whose game frame had the prompt in the scene: ${base.cam} without the change, ${now.cam} with it`);
say(differ(base, now) === 0, 'over 240 pictures the board, its words, its state and the eyes\' drawing are the same as without the change', `${differ(base, now)} of ${now.rows.length} pictures differ`);
// two WRONG ways, on purpose: each must be caught, or the line above proves nothing
const lost = run((w, g) => { const m = w.boards.small.mesh; m.visible = false; g(); });                    // never put back
const late = (() => { let undo = null; const r = run((w, g) => { undo?.(); const m = w.boards.small.mesh, was = m.visible; m.visible = false; g(); undo = () => { m.visible = was; }; }); return r; })();   // put back a picture late
say(differ(base, lost) > 0, 'WRONG on purpose (never put back) is caught', `${differ(base, lost)} of ${lost.rows.length} pictures differ`);
say(differ(base, late) > 0, 'WRONG on purpose (put back after words.frame) is caught', `${differ(base, late)} of ${late.rows.length} pictures differ`);
// ---- 5. the text of the source ----
{
  const idx = fs.readFileSync(path.join(ROOT, 'src/xr/index.js'), 'utf8'), wj = fs.readFileSync(path.join(ROOT, 'src/xr/words.js'), 'utf8');
  const all = fs.readdirSync(path.join(ROOT, 'src/xr')).filter((f) => f.endsWith('.js')).map((f) => [f, fs.readFileSync(path.join(ROOT, 'src/xr', f), 'utf8')]);
  const count = (s, t) => s.split(t).length - 1;
  const frames = all.map(([f, s]) => [f, count(s, 'G.frame(')]).filter(([, n]) => n);
  const call = 'words.offCamera(() => G.frame(clock.alpha, body.state.look, repair))';
  say(frames.length === 1 && frames[0][0] === 'index.js' && frames[0][1] === 1 && count(idx, call) === 1, 'the only call of the game\'s frame in src/xr/ is inside the cover', `${JSON.stringify(frames)}, the covered call ${count(idx, call)} time(s)`);
  const a = idx.indexOf(call), b = idx.indexOf('words.frame({', a), c = idx.indexOf('renderer.render(scene, camera)', a), d = idx.indexOf('hands.frame(wish, true', a);
  say(a > 0 && a < d && d < b && b < c, 'in a picture the cover ends before the hands, before words.frame() and before the eyes are drawn', `at characters ${a} < ${d} < ${b} < ${c}`);
  const body = wj.slice(wj.indexOf('function offCamera(run) {'), wj.indexOf('function hide()'));
  say(count(wj, 'function offCamera(run) {') === 1 && /try \{ return run\(\); \} finally \{ small\.mesh\.visible = was; \}/.test(body) && !/big|wide|state|getObjectByName|traverse|layers|position|key/.test(body.replace(/^\s*\/\/.*$/gm, '')), 'the cover is a try and a finally on the one switch of the one board, found by no name', `${body.split('\n').filter((l) => l.trim() && !l.trim().startsWith('//')).length} lines of code`);
  // The separate sarcophagus lid helper looks up metal, not a board.
  const draw = idx.slice(idx.indexOf('function frame(dt)'), idx.indexOf('function doors()'));
  say(draw.includes(call) && !draw.includes('getObjectByName') && !wj.includes('getObjectByName'), 'no board is looked up by its name', `getObjectByName in frame ${count(draw, 'getObjectByName')}, in words.js ${count(wj, 'getObjectByName')}`);
}
// With the mock's 11 px letters, 288 px leaves room for "Keep Reset
// pressed (1.8" but not " s)". Check the rows the player actually sees.
{
  const { w } = make();
  const board = w.boards.small;
  const hold = WORDS.headset.byPart.J3[2];
  board.canvas.width = 288;
  for (const seconds of [1.75, 0.25]) {
    const text = FIX_BY_HAND(hold, seconds);
    printed.length = 0;
    w.frame({ screen: null, prompt: { lines: [{ text, size: .28 }] }, head: [0, 1.62, 0], yaw: 0 });
    say(board.fits && printed.length === 2 && printed[0] === hold && printed.join(' ') === text,
      'Reset countdown stays with its unit at ' + seconds + ' s', printed.join(' / '));
  }
}
// The risk belongs to the entry offer, not the warning/exit pair. Keep
// it readable even when there isn't room after the name of the cover.
{
  const { w } = make(), board = w.boards.small;
  board.canvas.width = 368;
  const edge = Object.assign(() => true, { hint: () => 'pull' });
  for (const spot of coverMap.filter(h => h.entry === 'noisy')) {
    for (const input of [WORDS.headset, WORDS['headset, flashlight left']]) {
      const text = coverPrompt(input, edge, spot, false, false);
      printed.length = 0;
      w.frame({ screen: null, prompt: { lines: [{ text, size: .24, balance: true }] }, head: [0, 1.62, 0], yaw: 0 });
      say(!coverStatus(text) && board.fits && printed.at(-1)?.endsWith('Opens loudly') &&
        printed.join(' ').replace(' · ', ' ') === text.replace(' · ', ' '),
        spot.code + ': noise warning stays together for ' + input.grab, printed.join(' / '));
    }
  }
}
// At the door the old layout put "cm" on its own line. Keep the whole
// motion readable as the count drops through single digits.
{
  const { w } = make(), board = w.boards.small;
  for (const hand of ['Left', 'Right']) {
    board.canvas.width = 306;
    const held = hand + ' grip held:';
    for (const motion of ['pull 20 cm', 'pull 10 cm', 'pull 1 cm', 'push 15 cm', 'slide left 10 cm', 'slide right 1 cm']) {
      const text = held + ' ' + motion;
      printed.length = 0;
      w.frame({ screen: null, prompt: { lines: [{ text, size: .28 }] }, head: [0, 1.62, 0], yaw: 0 });
      say(board.fits && board.small === 1 && printed.length === 2 && printed[0] === held && printed[1] === motion,
        'Whole grip motion: ' + text, printed.join(' / '));
    }
    board.canvas.width = 384;
    const input = hand === 'Left' ? WORDS.headset : WORDS['headset, flashlight left'];
    const box = coverMap.find(h => h.code === 'H11');
    for (const full of [false, true]) for (const cm of [15, 8, 1]) {
      const edge = Object.assign(() => true, { hint: () => ({ pushLeft: cm / 100 }) });
      const { exit } = coverStatus(coverPrompt(input, edge, box, true, full, 'Danger · Stay hidden'));
      const release = 'Release ' + hand.toLowerCase() + (full ? ' trigger' : ' grip') + ' to stay';
      printed.length = 0;
      w.frame({ screen: null, prompt: { lines: [{ text: exit, size: .215 }] }, head: [0, 1.62, 0], yaw: 0 });
      say(board.fits && board.small === 1 && printed.length === 2 && printed[0] === release && printed[1] === cm + ' cm to exit',
        'Sentry box: keep release and exit distance intact: ' + exit, printed.join(' / '));
    }
  }
}
// Model a wide headset font. A short control can fit at the second
// reduction, but a long destination must still wrap rather than vanish.
{
  const { w } = make(), board = w.boards.small;
  pen.measureText = function (text) {
    const px = Number(this.font.match(/(\d+)px/)[1]);
    return { width: text.length * px * (this.font.startsWith('700') ? .58 : .50) };
  };
  try {
    const turn = 'Lights hold it · Ahead: Lobby';
    for (const [cue, action] of [
      ['', 'Reach for switch: right hand'], ['', 'Right trigger: room light on'],
      [turn, 'Right trigger: room light off'], [turn, 'Left trigger: beam off'], [turn, ''],
      ['Lights hold it · Bear right: Service corridor', 'Right trigger: beam off']
    ]) {
      const lines = [{ text: cue, size: .24, bold: true, oneRow: true, balance: true },
        { text: action, size: .28, oneRow: true }].filter(l => l.text);
      printed.length = 0;
      w.frame({ screen: null, prompt: { lines }, head: [0, 1.62, 0], yaw: 0 });
      const expected = lines.map(l => l.text);
      const long = cue.includes('corridor');
      say(board.fits && printed.join(' ') === expected.join(' ') &&
        (long ? printed.length > expected.length : printed.length === expected.length && board.small >= .84),
        'Switch control and turn: ' + expected.join(' / '), printed.join(' / '));
    }
  } finally { pen.measureText = measureText; }
}
// Turning the head during a sprint changes the direction, not the
// heading. Leave both intact on the same two rows without a third line.
{
  const { w } = make(), board = w.boards.small;
  const heading = 'The Lamplighter found you';
  for (const goal of ['Restrooms', 'Middle stall']) for (const side of ['behind you', 'on your left', 'on your right', 'ahead']) {
    const action = goal + ' ' + side;
    const lines = [{ text: heading, size: .23, gap: .28, balance: true },
      { text: action, size: .24, bold: true, ink: '#ffce80', balance: true }];
    printed.length = 0;
    w.frame({ screen: null, prompt: { lines }, head: [0, 1.62, 0], yaw: 0 });
    say(board.fits && printed.length === 2 && printed[0] === heading && printed[1] === action,
      'Sprint with ' + action, printed.join(' / '));
  }
}
// The old wrap stranded "6 AM" below the rest of the clock. Compare the
// painted rows, not just the logical heading, with and without room for it.
{
  const { w } = make(), board = w.boards.small;
  const warning = 'Danger · Stay hidden';
  const stall = coverMap.find(h => h.code === 'H23');
  for (const [input, minute] of [[WORDS.headset, '5:04'], [WORDS['headset, flashlight left'], '5:59']])
    for (const full of [false, true]) for (const action of ['push', 'retry', { pushLeft: .15 }]) {
    const edge = Object.assign(() => true, { hint: () => action });
    const heading = coverHeading(warning, minute + ' AM · ' + DAWN_GOAL);
    const status = coverStatus(coverPrompt(input, edge, stall, true, full, heading));
    const exit = status.exit, ink = status.danger ? '#ffce80' : undefined;
    const release = 'Release ' + (full ? input.use : input.grab).toLowerCase() + ' to stay';
    const controls = action === 'push' ? [] : action.pushLeft ? [release, '15 cm to exit'] : [exit];
    for (const width of [375, 480]) {
      const lines = exit
        ? [{ text: status.heading, size: .215, bold: true, ink, gap: .32 }, { text: exit, size: .215 }]
        : [{ text: status.heading, size: .24, bold: true, ink }];
      board.canvas.width = width;
      printed.length = 0;
      w.hide();
      w.frame({ screen: null, prompt: { lines }, head: [0, 1.62, 0], yaw: 0 });
      const rows = width === 375 ? [warning, minute + ' / 6 AM', ...controls] : [heading, ...controls];
      // On the narrow board only, four rows need three 8% type reductions.
      // A missed squeeze or open hand must still fit at the original size.
      const minScale = rows.length === 4 ? .92 ** 3 : 1;
      say(board.fits && board.small >= minScale && JSON.stringify(printed) === JSON.stringify(rows),
        'whole dawn clock ' + (exit ? 'and ' + exit : 'without an exit hint') + ' at ' + width + ' px', printed.join(' | '));
    }
  }
}
// One catch, two ways to carry the flashlight. These are the individual
// lines painted on the board, not just the unwrapped screen strings.
{
  const { w } = make();
  const loss = { reason:'caught', caughtBy:'lamp', jobsFixed:1, atCatch:{ flashlight:false, tablet:true } };
  const report = nightReport(1, { night:{ result:loss }, cfg:{ jobs:{ count:3 } }, clock:'2:28 AM',
    catchRoom:'Service corridor' }, map.creatures);
  for (const input of [WORDS.headset, WORDS['headset, flashlight left']]) {
    const tip = retryTip(loss, input.tabletKey);
    const screen = { key:'title', lines:[
      { role:'name', text:'Horror VR Game' },
      { role:'report', text:report },
      { role:'tip', text:tip }, { role:'retry', text:input.retry, state:'ready' },
      { role:'start', text:input.next, state:'ready' }, { role:'settings', text:input.settings },
    ] };
    printed.length = 0;
    w.frame({ screen, head:[0,1.62,0], yaw:0, prompt:null });
    const rows = ['Night 1 · 2:28 AM · Service corridor', 'The Lamplighter caught you · 1 of 3 faults fixed',
      ...tip.split('\n'), input.retry, input.next, input.settings];
    say(w.boards.big.fits && rows.every((row,i) => printed.at(i-rows.length) === row),
      'the light controls sit above retry and new night for ' + input.tabletKey, printed.slice(-rows.length).join(' / '));
  }
}
// The player can swap hands on this screen. Keep the observation and
// the movement stick, but update the flashlight, retry and settings buttons.
{
  const { w } = make();
  const catches = [
    ['Listener', { heard:'walk' }], ['Listener', { heard:'N5', object:'Picture frames leaning on a shelf' }],
    ['Statue', { flashlight:false }], ['Statue', { flashlight:true }],
    ['Statue', { cover:'sight' }], ['Statue', { cover:'search' }],
    ['Statue', { flashlight:false, sawExit:true }],
  ];
  for (const input of [WORDS.headset, WORDS['headset, flashlight left']]) {
    for (const [name, atCatch] of catches) {
      const result = { reason:'caught', caughtBy:name.toLowerCase(), jobsFixed:0, atCatch };
      const tip = retryTip(result, input.tabletKey);
      const report = nightReport(1, { night:{ result }, cfg:{ jobs:{ count:3 } }, clock:'12:36 AM',
        catchRoom:'Sculpture court' }, map.creatures);
      const screen = { key:'title', lines:[
        { role:'name', text:'Horror VR Game' },
        { role:'report', text:report },
        { role:'tip', text:tip }, { role:'retry', text:input.retry, state:'ready' },
        { role:'start', text:input.next, state:'ready' }, { role:'settings', text:input.settings },
      ] };
      printed.length = 0;
      w.frame({ screen, head:[0,1.62,0], yaw:0, prompt:null });
      const rows = ['Night 1 · 12:36 AM · Sculpture court', `The ${name} caught you · 0 of 3 faults fixed`,
        ...tip.split('\n'), input.retry, input.next, input.settings];
      const detail = atCatch.heard ?? atCatch.cover ?? (atCatch.sawExit ? 'early exit' : atCatch.flashlight ? 'beam on' : 'beam off');
      say(w.boards.big.fits && tip && (!atCatch.heard || tip.includes('left stick')) &&
        rows.every((row,i) => printed.at(i-rows.length) === row),
        `${name} ${detail} and both choices fit for ${input.tabletKey}`, printed.slice(-rows.length).join(' / '));
    }
  }
}
// The last attempt's numbers sit above the two choices, even on a hand swap.
{
  const { w } = make();
  const result = { reason:'dawn', win:true, jobsFixed:3, chases:[0,0,1], closeCalls:1, hides:4 };
  const report = nightReport(1, { night:{ result }, cfg:{ jobs:{ count:3 } } }, map.creatures);
  for (const input of [WORDS.headset, WORDS['headset, flashlight left']]) {
    const screen = { key:'title', lines:[
      { role:'name', text:'Horror VR Game' }, { role:'report', text:report },
      { role:'retry', text:input.retry, state:'ready' }, { role:'start', text:input.next, state:'ready' },
      { role:'settings', text:input.settings },
    ] };
    printed.length = 0;
    w.frame({ screen, head:[0,1.62,0], yaw:0, prompt:null });
    const rows = ['Night 1 · 6 AM · You survived', '3 of 3 faults fixed', '1 chase · 1 close call · You hid 4 times',
      input.retry, input.next, input.settings];
    say(!retryTip(result, input.tabletKey) && w.boards.big.fits && w.boards.big.small === 1 &&
      rows.every((row,i) => printed.at(i-rows.length) === row),
      'winning shift and both choices for ' + input.tabletKey, printed.slice(-rows.length).join(' / '));
  }
}
// Three missed repairs must each occupy their own line without displacing either action.
{
  const { w } = make();
  const result = { reason:'jobs left broken', jobsFixed:0, faultsAtEnd:['J3','J6','J12'] };
  const report = nightReport(1, { night:{ result }, cfg:{ jobs:{ count:3 } }, body:map,
    roomName:job => map.rooms.find(r => r.id === job.room).name }, map.creatures);
  for (const input of [WORDS.headset, WORDS['headset, flashlight left']]) {
    const tip = retryTip(result, input.tabletKey);
    const screen = { key:'title', lines:[
      { role:'name', text:'Horror VR Game' }, { role:'report', text:report }, { role:'tip', text:tip },
      { role:'retry', text:input.retry, state:'ready' }, { role:'start', text:input.next, state:'ready' },
      { role:'settings', text:input.settings },
    ] };
    printed.length = 0;
    w.frame({ screen, head:[0,1.62,0], yaw:0, prompt:null });
    const rows = ['Workshop — Climate alarm', 'Armour hall — Motion sensor', 'Restrooms — Tap',
      tip, input.retry, input.next, input.settings];
    say(w.boards.big.fits && rows.every((row,i) => printed.at(i-rows.length) === row),
      'three missed rooms above both choices for ' + input.tabletKey, printed.slice(-rows.length).join(' / '));
  }
}
// The Workshop is played looking down at Reset. Check the actual guide
// geometry at that angle, not just whether the ink fits its canvas.
{
  const { w } = make(), m = w.boards.big.mesh;
  const screen = { key: 'pause', lines: [{ role: 'name', text: 'Shift paused' },
    { role: 'start', text: 'Tap A to resume', state: 'ready' },
    { role: 'turn', text: 'Tap B for snap turn' },
    { role: 'control', text: 'X: open/close tablet. Lift to read. Y: next camera' }] };
  const head = [40.2, 1.62, 1.01], eyes = [90, 88].map(fov => new THREE.PerspectiveCamera(fov, 1, .05, 50));
  const guideView = { whole: (corners, limit) => corners.every(c => eyes.every(e => {
    const p = new THREE.Vector3(...c).project(e);
    return Math.abs(p.z) < 1 && Math.max(Math.abs(p.x), Math.abs(p.y)) <= limit;
  })) };
  let worst = 0;
  function look(down, left) {
    const pitch = THREE.MathUtils.degToRad(-down), yaw = THREE.MathUtils.degToRad(left);
    for (const [i, eye] of eyes.entries()) {
      eye.rotation.set(pitch, yaw, 0, 'YXZ');
      eye.position.set(i ? .032 : -.032, 0, 0).applyQuaternion(eye.quaternion).add(new THREE.Vector3(...head));
      eye.updateMatrixWorld();
    }
    w.frame({ screen, head, yaw, pitch, guideView });
    for (const x of [-.5, .5]) for (const y of [-.5, .5]) for (const eye of eyes) {
      const p = m.localToWorld(new THREE.Vector3(x*m.geometry.parameters.width, y*m.geometry.parameters.height, 0)).project(eye);
      worst = Math.max(worst, Math.abs(p.x), Math.abs(p.y));
    }
    return m.matrixWorld.clone();
  }
  const anchor = look(29, 0), nod = look(27, 2);
  say(anchor.equals(nod), 'small nods leave the pause guide fixed in the room', anchor.equals(nod));
  const version = w.boards.big.tex.version;
  screen.lines[2].text = 'Tap B for smooth turn';
  const changed = look(27, 2);
  look(27, 2);
  say(changed.equals(anchor) && w.boards.big.tex.version === version + 1 && w.state.screenLines.includes(screen.lines[2].text),
    'changing turn redraws the guide once without moving it', w.boards.big.tex.version - version);
  const { wordsOf } = await import('../src/game/input.js');
  const { pausedRepair } = await import('../src/game/repair-guide.js');
  const words = wordsOf({ words: 'headset', light: 'left' });
  const guide = words.guide({ mode: 'snap', smooth: 90, snap: 30 },
    { words: 'Volume: 10 of 10', less: 'quieter', more: 'louder' });
  const repair = pausedRepair({ code: 'J3', secs: 5 }, { prog: 3 }, words, () => 1, false);
  screen.lines = [screen.lines[0],
    { role: 'goal', text: '0/3 fixed   ·   Climate alarm in Workshop. ' + repair.time },
    { role: 'action', text: repair.vr },
    { role: 'start', text: guide.hint, state: 'ready' }, { role: 'turn', text: guide.turnHint },
    { role: 'volume', text: guide.volumeHint },
    ...['Night 1: Workshop', ...guide.controls].map(text => ({role:'control', text}))];
  look(27, 2);
  say(w.state.screenLines[2] === 'Right grip: Turn the dial counterclockwise' && w.state.screenLines.length === 14 &&
    printed.includes('Volume: 10 of 10   ·   A quieter   ·   B louder') &&
    w.boards.big.fits && printed.includes(repair.vr) && printed.includes('open/close tablet. Lift to read. B: next camera'),
    'an interrupted repair fits with volume, turn, resume, place and all seven controls', w.state.screenLines[2]);
  const atVolume = m.position.clone(), beforeLevel = w.boards.big.tex.version;
  screen.lines[5].text = 'Volume: Muted   ·   A quieter   ·   B louder';
  look(27, 2); look(27, 2);
  say(atVolume.equals(m.position) && w.boards.big.tex.version === beforeLevel + 1 && printed.includes(screen.lines[5].text),
    'muting repaints the setting once at the same point in the room', w.state.screenLines[5]);
  for (const [down, left] of [[29, 9], [40, 14], [68, 35], [0, 65], [-43, 65], [29, 0]]) look(down, left);
  say(m.visible && worst < 1, 'both eyes see the complete guide at Reset, looking up and turning back', worst);
  printed.length = 0;
  screen.lines[1].text = '1/3 fixed   ·   Motion sensor in Armour hall. 4.0 s left in total.';
  screen.lines[2].text = 'Right grip: slide right to get out';
  screen.lines[6].text = 'Night 1: Workshop   ·   Hidden in Spray booth';
  look(0, 0);
  say(w.boards.big.fits && worst < 1 && [1, 2].every(i => printed.includes(screen.lines[i].text)) &&
    printed.includes('Night 1:') && printed.includes('Workshop   ·   Hidden in Spray booth') &&
    !printed.includes(repair.vr), 'both eyes keep the alarm, exit motion and current hiding place', w.state.screenLines[2]);
  printed.length = 0;
  screen.lines[1].text = '0/3 fixed   ·   Listener! Left past the arch';
  screen.lines[2].text = 'Run: click tilted left stick';
  screen.lines[6].text = 'Night 1: Lobby';
  look(5, 0);
  say(w.boards.big.fits && worst < 1 && w.state.screenLines.length === 14 &&
    printed.includes(screen.lines[1].text) && printed.includes(screen.lines[2].text) && !printed.includes(repair.vr),
    'the escape replaces the repair on the canvas without losing the controls', w.state.screenLines[2]);
  screen.lines[1].text = '0/3 fixed   ·   Follow the red carpet';
  screen.lines[2].text = 'Hide behind the red curtains';
  screen.lines[6].text = 'Night 1: Great Hall';
  look(0, 0);
  say(w.boards.big.fits && worst < 1 && printed.includes(screen.lines[1].text) && printed.includes(screen.lines[2].text),
    'the second escape leg names the visible curtains in both eyes', w.state.screenLines[2]);
  w.hide();
  w.frame({ head, screen: TITLE, pitch: -.5, yaw: 0 });
  say(m.rotation.x === 0 && m.position.y === head[1] + XR.words.screen.up, 'the title does not inherit the guide tilt', m.rotation.x);
}
// On the way past the Lobby map, both eyes must see the whole warning,
// including the name. The right lens in this check has less headroom.
{
  const { w } = make();
  const eyes = [96, 88].map(fov => new THREE.PerspectiveCamera(fov, 1, 0.05, 50));
  const lines = [{ text: 'The Listener is near' }, { text: 'Stop. Let it pass.' }];
  const glance = (x, pitch, raised) => {
    const head = [x, 1.62, 34.067], yaw = Math.PI;
    w.frame({ screen: null, prompt: { lines, raised }, head, yaw, pitch, lens: promptLens(eyes, pitch, raised, false) });
    const m = w.boards.small.mesh;
    const edges = [];
    for (const [i, eye] of eyes.entries()) {
      eye.position.set(x + (i ? -0.032 : 0.032), head[1], head[2]);
      eye.rotation.set(pitch, yaw, 0, 'YXZ');
      eye.updateMatrixWorld();
      for (const u of [-0.5, 0.5]) for (const v of [-0.5, 0.5]) {
        const p = m.localToWorld(new THREE.Vector3(u * m.geometry.parameters.width, v * m.geometry.parameters.height, 0)).project(eye);
        edges.push(Math.abs(p.x), Math.abs(p.y));
      }
    }
    return Math.max(...edges);
  };
  glance(34.9, -0.81, true);
  const brush = glance(34.55, -1.1, true), clear = glance(34.2, -1.06, true);
  say(brush < 0.9 && clear < 0.9, 'both lenses keep a margin as the guard looks down and sidesteps', [brush, clear].join(', '));
  const lowered = w.where().prompt.y;
  glance(34.2, 0, true);
  const upright = w.where().prompt.y;
  glance(34.2, -1.06, true);
  const low = glance(34.2, -1.06, false);
  glance(34.2, 0, false);
  const ordinary = w.where().prompt.y;
  say(low < 0.9 && lowered < upright && upright > 1.62 && ordinary === 1.62 + XR.words.prompt.up,
    'looking up restores the high warning; the next hand prompt is low', [lowered, upright, ordinary].join(', '));
}
// Looking straight at the Restrooms dryer from the sensor. A warning
// can fit both eyes yet cover the very thing that made the noise.
{
  const { w } = make();
  const eyes = [96, 88].map(fov => new THREE.PerspectiveCamera(fov, 1, 0.05, 50));
  const head = new THREE.Vector3(38.992, 1.42, 36.4);
  const aim = new THREE.Vector3(39.65, 1.23, 36.2).sub(head);
  const yaw = Math.atan2(-aim.x, -aim.z), pitch = Math.atan2(aim.y, Math.hypot(aim.x, aim.z));
  const lines = [{ text: 'The Listener heard you' }, { text: 'Center stick. Half tilt back' }];
  w.frame({ prompt: { lines, raised: true }, head: head.toArray(), yaw, pitch, lens: promptLens(eyes, pitch, true, false) });
  const board = w.boards.small.mesh;
  const { width, height } = board.geometry.parameters;
  for (const [i, eye] of eyes.entries()) {
    eye.rotation.set(pitch, yaw, 0, 'YXZ');
    eye.position.set(i ? 0.032 : -0.032, 0, 0).applyQuaternion(eye.quaternion).add(head);
    eye.updateMatrixWorld();
    const edges = [];
    for (const x of [-width/2, width/2]) for (const y of [-height/2, height/2])
      edges.push(board.localToWorld(new THREE.Vector3(x, y, 0)).project(eye));
    // Top of the east-wall housing, including the raised brass rim.
    const top = [];
    for (const x of [39.642, 39.85]) for (const z of [36.07, 36.33])
      top.push(new THREE.Vector3(x, 1.36, z).project(eye).y);
    const gap = Math.min(...edges.map(p => p.y)) - Math.max(...top);
    say(gap > 0 && edges.every(p => Math.abs(p.x) < 1 && Math.abs(p.y) < 1),
      'warning clears the dryer and stays in eye ' + i, 'projected gap ' + gap);
  }
}
// Looking down at the upright Workshop trolley, then crouching for a
// floor pickup. Keep the world anchor through the grip and stand up
// without taking a step. The right lens has the lower top edge.
{
  const hides = coverMap.filter(h => ['H2', 'H9', 'H17'].includes(h.code)).map(h => ({ ...h, z: h.y, ez: h.ey }));
  const van = hides.find(h => h.code === 'H2');
  const w = makeWords({ scene: new THREE.Scene(), hides });
  const eyes = [96, 88].map(fov => new THREE.PerspectiveCamera(fov, 1, 0.05, 50));
  const m = w.boards.small.mesh, { width, height } = m.geometry.parameters;
  const view = (head, yaw, pitch, text, raised, switchLine = false, direction = false, about = null, dawn = false,
    { at = null, coverLine = false, cover = null, desk = false } = {}) => {
    const lines = text.split('|').map(text => ({ text, size: 0.28 }));
    for (const [i, eye] of eyes.entries()) {
      eye.rotation.set(pitch, yaw, 0, 'YXZ');
      eye.position.set(i ? 0.032 : -0.032, 0, 0).applyQuaternion(eye.quaternion).add(new THREE.Vector3(...head));
      eye.updateMatrixWorld();
    }
    const whole = (points, lim) => eyes.every(eye => points.every(point => {
      const p = new THREE.Vector3(...point).project(eye);
      return Math.abs(p.x) <= lim && Math.abs(p.y) <= lim && Math.abs(p.z) < 1;
    }));
    const vanView = about === 'H2' || about === 'H2 shut' ? { head, whole } : null;
    const lidView = about === 'H17' ? { view: { head, whole }, spot: lid } : null;
    const repairView = XR.words.panelLine.jobs.includes(about) ? { head, whole } : null;
    const dawnView = dawn ? { head, whole } : null;
    const deskView = desk ? { head, whole } : null;
    w.frame({ head, yaw, pitch, about, at, coverLine, vanView, repairView, dawnView, deskView, switchLine, aisle: lidView,
      prompt: { lines, raised, route: direction, cover }, lens: promptLens(eyes, pitch, raised, coverLine) });
    const pts = [];
    for (const eye of eyes) {
      for (const x of [-width/2, width/2]) for (const y of [-height/2, height/2])
        pts.push(m.localToWorld(new THREE.Vector3(x, y, 0)).project(eye));
    }
    return {
      inside: m.visible && pts.every(p => Math.abs(p.x) < 0.92 && Math.abs(p.y) < 0.92 && Math.abs(p.z) < 1),
      right: Math.max(...pts.map(p => p.x)),
      bottom: Math.min(...pts.map(p => p.y)), top: Math.max(...pts.map(p => p.y)), y: m.position.y,
    };
  };
  // A first-time player can change turn mode before the two-line
  // clock-in instruction expires. Neither button may leave either eye.
  for (const [sign, buttons] of [[-1, 'A for cameras, X to pause'], [1, 'X for cameras, A to pause']]) {
    for (const label of ['Night 1', 'Night 1 (retry)', 'Night 2']) {
      const heading = label + ' · Security office';
      const office = deg => view([23, 1.62, 37.4], THREE.MathUtils.degToRad(deg), 0,
        heading + '|' + buttons, false);
      w.hide();
      const row = printed.length;
      const start = office(92), anchor = m.position.clone();
      office(92 + sign * 4);
      const steady = m.position.equals(anchor);
      const first = office(92 + sign * 30), second = office(92 + sign * 60);
      const rows = printed.slice(row);
      say(steady && rows.length === 2 && rows[0] === heading && rows[1] === buttons &&
        [start, first, second].every(p => p.inside && p.y === start.y),
        label + ', ' + buttons + ': two steady rows inside both eyes after each snap', JSON.stringify({rows, steady, first, second}));
    }
  }
  // Look right at the desk before the controls expire. Even the lower
  // edge of the board must clear the brass rim of the Lobby plaque.
  for (const eyeHeight of [1.62, 1.7]) {
    w.hide();
    const desk = (pitch, yaw = 3) => view([23, eyeHeight, 37.4],
      THREE.MathUtils.degToRad(yaw), THREE.MathUtils.degToRad(pitch),
      'Night 1 (retry) · Security office|A for cameras, X to pause', false, false, false, null, false, { desk: true });
    const level = desk(0), anchor = m.position.clone();
    const rim = eyes.flatMap(eye => [23.26, 25.74].map(x => new THREE.Vector3(x, 2.571, 30.224).project(eye).y));
    const gap = level.bottom - Math.max(...rim);
    const glance = desk(-4, 8), steady = m.position.equals(anchor);
    const time = desk(-25), chair = desk(-48), back = desk(0);
    say(gap > 0 && steady && [level, glance, time, chair, back].every(v => v.inside) &&
      level.y > time.y && time.y > eyeHeight && chair.y < eyeHeight && back.y === level.y,
      'desk at ' + eyeHeight + ' m: both eyes clear TICKETS and keep the controls on the look down',
      JSON.stringify({ gap, steady, level, time, chair, back }));
  }
  // After leaving the middle stall the guard looks from the Lobby sign
  // up to the ceiling trim, then back to the light switch at 5:59.
  const clock = (deg, pitch, minute = 58) => view([36.5, 1.62, 37.45],
    THREE.MathUtils.degToRad(deg), pitch, '5:' + minute + ' AM · ' + DAWN_GOAL,
    false, false, false, null, true);
  w.hide();
  const lobby = clock(91.15, .01), atLobby = m.position.clone();
  clock(87, .01);
  const clockStill = m.position.equals(atLobby);
  const lamp = clock(68.79, .34), wall = clock(114.70, -.03, 59);
  say(clockStill && [lobby, lamp, wall].every(v => v.inside),
    'clock stays put on a glance and fits both eyes at the lamp and switch', JSON.stringify({ clockStill, lamp, wall }));
  const sweep = [];
  for (const sign of [-1, 1]) {
    w.hide();
    for (let i = 0; i <= 24; i++) sweep.push(clock(91 + sign * i, .34 * i / 24));
  }
  say(sweep.every(v => v.inside), 'clock stays inside both eyes through slow turns in either direction',
    sweep.filter(v => !v.inside).length + ' outside');
  // The two snap approaches to the wall on the default shift. Project
  // the actual keypad, not the fallback four-button arrangement.
  const props = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/props.json')));
  const keys = ['1', '5', '9', 'enter'].map(k => props['reset_key_' + k].place.find(p => p.code === 'J6'));
  for (const [x, z, deg, hand] of [[0.62619, 23.24454, 120, 'left'], [0.52355, 23.11371, 135, 'right']]) {
    w.hide();
    const pad = text => view([x, 1.62, z], THREE.MathUtils.degToRad(deg), -0.56, text, false, false, false, 'J6');
    const press = pad('Hold 1 with your ' + hand + '|index finger (1.0 s)'), anchor = m.position.clone();
    const enter = pad('Hold Enter with your ' + hand + '|index finger (0.5 s)');
    const left = Math.min(...eyes.flatMap(eye => keys.map(k =>
      new THREE.Vector3(k.x + 0.032, k.y, k.z).project(eye).x)));
    say([press, enter].every(v => v.inside && v.right < left - 0.08) && m.position.equals(anchor),
      hand + ' index: steady countdown clear of all four keys in both eyes', JSON.stringify({ right: enter.right, left }));
  }
  w.hide();
  const route = 'Climate alarm in Workshop|Behind you: Climate panel';
  view([33.57, 1.62, 7.12], 1.51, 0, route, false);
  const trolley = view([33.57, 1.22, 7.12], 1.51, -1.06, route, false);
  say(trolley.inside, 'both climate lines survive the crouch at the trolley', JSON.stringify(trolley));
  // On the next alarm the guard is still at the completed panel.
  // Project the enamel CLIMATE sign and the bottom of the control face
  // (climate.js) into both eyes, not just the prompt rectangle.
  const use = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'))).hand.use;
  const reset = props.climate_reset.place.find(p => p.code === 'J3');
  const jobs = map.jobs.map(j => ({ ...j, wz: j.wy }));
  const fromPanel = (look, hz = 1.007, fixedAt = 151.75) =>
    facingFixedPanel({ hx: 40.197, hz, look }, jobs, [{ code: 'J3', fixedAt }, { code: 'J6', fixedAt: -1 }], use);
  const alert = 'Motion sensor in Armour hall|Behind you: Service corridor';
  const atPanel = pitch => view([40.197, 1.62, 1.007], 0, pitch, alert, false, false, true, fromPanel(0));
  const projectedY = (x, y, z) => eyes.map(eye => new THREE.Vector3(x, y, z).project(eye).y);
  const up = atPanel(0);
  const signTop = Math.max(...projectedY(reset.x, reset.y + .43 + .069, reset.z - .071));
  const downAtPanel = atPanel(-.95);
  const panelBottom = Math.min(...projectedY(reset.x, reset.y + .03 - .215, reset.z + .0015));
  say(up.inside && up.bottom > signTop && downAtPanel.inside && downAtPanel.top < panelBottom,
    'turn clears the climate sign and restored panel in both eyes', JSON.stringify({ up, signTop, downAtPanel, panelBottom }));
  say(fromPanel(0) === 'J3' && !fromPanel(Math.PI / 2) && !fromPanel(0, 2) && !fromPanel(0, 1.007, -1),
    'only a nearby completed panel in front of the guard borrows the repair layout', fromPanel(0));
  const offer = 'Left grip: take paint tins', swing = 'Swing and release grip';
  const shared = { routeCue: true, hunterCue: false };
  const junction = view([37.52, 1.62, 8.22], -5*Math.PI/4, 0,
    'Ahead: Service corridor|' + offer, raisedPrompt(shared, true, -1, 0), false, true);
  const door = map.doors.find(d => d.code === 'D3');
  const signBottom = Math.min(...[-.8, .8].flatMap(x =>
    projectedY(door.x + x, map.door_h + .34 - .15, door.y - map.wall - .083)));
  say(junction.inside && junction.top < signBottom, 'turn and paint tins stay below the Service corridor sign in both eyes',
    JSON.stringify({ junction, signBottom }));
  say(raisedPrompt(shared, true, -1, -.95) && raisedPrompt(shared, true, 0, 0) &&
    raisedPrompt({ hunterCue: true }, false, -1, 0), 'looking down, gripping or seeing danger still raises the prompt', 'high slot');
  const tins = (eye, pitch, text) => view([38.2, eye, 7.7], -Math.PI/2, pitch, text, true);
  tins(1.62, 0, offer);
  const down = tins(1.05, -1.05, offer), reach = tins(0.93, -0.91, offer), grip = tins(0.93, -0.91, swing);
  say([down, reach, grip].every(v => v.inside && v.bottom > 0.2) && grip.y === reach.y,
    'pickup and swing stay together above the wooden handle', JSON.stringify([down, reach, grip]));
  const lift = tins(1.03, -0.83, swing), chest = tins(1.4, -0.68, swing), stand = tins(1.62, 0, swing);
  say([lift, chest, stand].every(v => v.inside && v.bottom > 0.1) && stand.y > 1.62,
    'a standing throw clears the hand after a crouched pickup', JSON.stringify([lift, chest, stand]));
  const normal = view([38.2, 1.62, 7.7], -Math.PI/2, 0, route, false);
  say(normal.inside && normal.y === 1.62 + XR.words.prompt.up, 'letting go restores the low directions', normal.y);
  // The route from the sheeted trolley curves past the switch at the
  // Workshop door. The guard turns 30 degrees and steps diagonally.
  const atDoor = (x, z, deg) => view([x, 1.62, z], THREE.MathUtils.degToRad(deg), 0, 'Left trigger: room light on', false, true);
  const lights = [atDoor(35.687, 10.256, -50), atDoor(35.8, 10.05, -10), atDoor(35.981, 9.744, -40)];
  const sidesteps = ['Forward right · Beam holds it', 'Forward right · Aim again', 'Turn on the flashlight', 'Turn around to switch']
    .map(move => view([27.79, 1.62, 34.41], -.47, -.09, 'Green switch by Security|' + move, true));
  say(sidesteps.every(p => p.inside), 'Lobby switch directions fit both eyes', JSON.stringify(sidesteps));
  const aisle = ['Walk forward · Beam holds it', 'Forward right · Beam holds it', 'Step right · Aim again', 'Turn right to switch']
    .map(move => view([28.128, 1.62, 28.26], -Math.PI/2, -.09, 'Green switch by arch|' + move, true));
  const leave = ['Left', 'Right'].flatMap(hand => [
    view([28.128, 1.62, 29.26], -9.292, -.48, 'Lights hold it · Left: Lobby|' + hand + ' trigger: room light off', false, true),
    view([28.128, 1.62, 29.26], -9.292, -.48, 'Lights hold it · Left: Lobby|' + hand + ' trigger: beam off', false),
    view([28.128, 1.62, 29.26], -7.104, -.09, 'Lights hold it · Right: Lobby|' + hand + ' trigger: beam off', false),
    view([28.128, 1.62, 29.26], -8.247, -.09, 'Lights hold it · Ahead: Lobby|' + hand + ' trigger: room light off', false, true)
  ]);
  leave.push(view([28.128, 1.62, 29.26], -Math.PI/2, -.09, 'Room lights hold the Statue|Bear right: Lobby', false));
  say([...aisle, ...leave].every(p => p.inside), 'Great Hall sidesteps, room hold and exit beside the switch fit both eyes',
    JSON.stringify([...aisle, ...leave]));
  const holds = ['Right trigger: beam on', 'Left trigger: beam on', 'Aim at its chest', 'Beam holds it. Sneak past.', 'Room lights hold it']
    .map(action => view([21.50, 1.62, 25.47], -1.96, -.09, 'Light stops the Statue|' + action, true));
  holds.push(view([21.007, 1.62, 25.139], -Math.PI/2, -.09, 'Statue out of range|Aim at its chest', true));
  say(holds.every(p => p.inside), 'Statue warnings and confirmations fit both eyes', JSON.stringify(holds));
  const charges = [['left', -8.639], ['right', 0], ['around', Math.PI/2]].flatMap(([side, yaw]) =>
    ['Right trigger: beam on', 'Left trigger: beam on', 'Aim at its chest'].map(action =>
      view([21.007, 1.62, 25.139], yaw, -.09, 'Statue: turn ' + side + '|' + action, true)));
  say(charges.every(p => p.inside), 'Great Hall turns and flashlight actions fit both eyes', JSON.stringify(charges));
  for (const [layout, hand] of [['headset', 'left'], ['headset, flashlight left', 'right']]) {
    const text = WORDS[layout].reachSwitch;
    const plate = view([26.79, 1.62, 36.42], 1.70, -.32, text, false, true);
    say(text === 'Reach for switch: ' + hand + ' hand' && plate.inside,
      hand + ' glove named before the Lobby trigger is in reach', JSON.stringify(plate));
    const reach = WORDS[layout].reachBell;
    const bell = [reach, WORDS[layout].use + ': ring ticket bell'].map(action =>
      view([24.5, 1.62, 32.15], 0, -.46, 'Right: Great Hall|' + action, true, false, true));
    say(reach === 'Reach for bell: ' + hand + ' hand' && bell.every(p => p.inside),
      hand + ' glove and trigger beside the Great Hall turn at the ticket desk', JSON.stringify(bell));
  }
  say(lights.every(p => p.inside && p.y === normal.y),
    'both eyes keep the trigger name on the turn through the Workshop door', JSON.stringify(lights));
  // At the repaired keypad, look north and sidestep, then run to the
  // far end of the row. Test the narrow snap line as well as the stripe.
  // The high HIDE sign moves up and left as the player draws near.
  for (const y of [1.4, 1.62, 1.8]) {
    let inside = true, gap = Infinity, closest;
    const read = (x, z, word) => {
      const cue = view([x, y, z], 0, 0, 'Cover: Sentry box|' + word,
        false, false, false, null, false, { cover: 'H11', coverLine: true });
      inside = inside && cue.inside;
    };
    const clear = (x, z, name, px, py, pz, w, h) => {
      const bottom = projectedY(px, py - h/2, pz), top = projectedY(px, py + h/2, pz);
      for (const [i, eye] of eyes.entries()) {
        const a = m.localToWorld(new THREE.Vector3(-width/2, -height/2, 0)).project(eye);
        const b = m.localToWorld(new THREE.Vector3(width/2, height/2, 0)).project(eye);
        const left = new THREE.Vector3(px-w/2, py, pz).project(eye).x;
        const right = new THREE.Vector3(px+w/2, py, pz).project(eye).x;
        const space = Math.max(a.x - right, left - b.x, a.y - top[i], bottom[i] - b.y);
        if (space < gap) { gap = space; closest = { x, z, name, eye: i }; }
      }
    };
    for (const x of [1.32, 1.9, 2.15]) {
      w.hide();
      read(.95, 23.35, 'Step right of the armour');
      clear(.95, 23.35, 'right', .6, 1.61, 21.37, .64, .64 * 192/512);
      for (let step = 0; step <= 166; step++) {
        const z = 23.35 - step * .05;
        read(x, z, z < 15.5 ? 'Step left' : z < 17.55 ? 'Walk forward, then left' : 'Straight up the aisle');
        clear(x, z, 'HIDE', .9, 2.55, 14.622, .94, .94 * 144/512);
        clear(x, z, 'left', 2.35, 1.54, 13.225, 1.38, 1.38 * 96/512);
      }
    }
    say(inside && gap > 0, 'sentry box at ' + y + ' m: both arrows and HIDE clear in both eyes',
      JSON.stringify({ inside, gap, closest }));
  }
  // After the climate repair with the booth closed, read between D3
  // and TROLLEY 09. Check each lens separately: their FOVs differ.
  const arrowZ = map.doors.find(d => d.code === 'D11').y - map.wall - .07;
  const lintelZ = door.y - map.wall - .129;
  const toSheet = (z, y, danger = false) => view([door.x, y, z], Math.PI, -Math.PI/20,
    danger ? 'Danger|Hold still' : 'Cover: Striped trolley|Through Service, then right',
    danger, false, false, null, false, { cover: 'H9', coverLine: true });
  for (const y of [1.4, 1.62, 1.8]) {
    w.hide();
    let gap = Infinity, inside = true;
    for (let step = 0; step <= 96; step++) {
      const z = 6.6 + step * .05;
      inside = toSheet(z, y).inside && inside;
      const arrow = projectedY(door.x, 1.4 + .75 * 96/512, arrowZ);
      for (const [i, eye] of eyes.entries()) {
        // With the head tipped down, the lintel passes behind the
        // near plane before the guard's feet cross the threshold.
        const lintel = new THREE.Vector3(door.x, map.door_h + .34 - .15, lintelZ).project(eye);
        for (const x of [-width/2, width/2]) {
          const edge = v => m.localToWorld(new THREE.Vector3(x, v, 0)).project(eye).y;
          gap = Math.min(gap, edge(-height/2) - arrow[i]);
          if (Math.abs(lintel.z) <= 1) gap = Math.min(gap, lintel.y - edge(height/2));
        }
      }
    }
    say(inside && gap > 0, 'striped trolley at ' + y + ' m: both signs clear on the walk out of the Workshop',
      JSON.stringify({ inside, gap }));
  }
  w.hide();
  const planned = toSheet(6.6, 1.62), danger = toSheet(6.6, 1.62, true), restored = toSheet(6.6, 1.62);
  say(danger.inside && danger.bottom > planned.top && restored.y === planned.y,
    'danger still gets the high slot and gives it back without a step', JSON.stringify({planned, danger, restored}));
  w.hide();
  const nearHide = (x, name, at) => view([x, 1.62, 11.4], Math.PI / 2, 0,
    'Forward left: Armour hall|Right grip: ' + name, false, false, true, null, false, { at, coverLine: at === 'H9' });
  const along = [nearHide(33.51, 'squeeze to hide', 'H9'),
    nearHide(11.56, "pull to hide (Cleaner's cupboard)", 'H8')];
  say(along.every(p => p.inside), 'the turn and grip fit both eyes when stopping in the Service corridor', JSON.stringify(along));
  // From D11 to D3, look down at the sheet from the side, then at
  // the brass lift. Project the full board, not just the line centre.
  const sheetView = (x, y, deg, pitch, text) => {
    const p = view([x, y, 11.76], THREE.MathUtils.degToRad(deg), pitch, text, false, false,
      text.includes('|'), null, false, { at: 'H9', coverLine: true });
    const gaps = eyes.map(eye => {
      const project = (x,y,z) => new THREE.Vector3(x,y,z).project(eye).y;
      const top = [], bottom = [];
      for (const u of [-width/2, width/2]) for (const v of [-height/2, height/2])
        (v > 0 ? top : bottom).push(m.localToWorld(new THREE.Vector3(u,v,0)).project(eye).y);
      const edge = .29 * 144 / 512;
      const plate = [32.3-.29, 32.3+.29];
      const above = Math.min(...bottom) - Math.max(...plate.map(x => project(x,1.30+edge,11.047)));
      const below = Math.min(...plate.map(x => project(x,1.30-edge,11.047))) - Math.max(...top);
      const grip = Math.min(...bottom) - Math.max(...[32.3-.145,32.3+.145].map(x => project(x,.85,10.95)));
      return Math.min(grip, Math.max(above, below));
    });
    return { inside: p.inside, gaps };
  };
  for (const hand of ['Left', 'Right']) {
    const grip = hand + ' grip: squeeze to hide';
    w.hide();
    const views = [sheetView(31.555,1.62,327.064,-.41,'Bear right: Workshop|' + grip),
      sheetView(32.305,1.62,360.286,-.7,'Right: Workshop|' + grip),
      sheetView(32.305,1,360.286,-.52,grip), sheetView(32.305,1,360.286,-.24,grip),
      sheetView(32.305,1.62,360.286,-.7,grip)];
    say(views.every(v => v.inside && v.gaps.every(g => g > 0)),
      hand + ' grip: Workshop turn and trolley instruction clear the sign and bar in both eyes', JSON.stringify(views));
  }
  // Seed 1: the diagonal from the pots to H17 starts before any grip
  // is in reach. Compare both ends of the angled sign to the entire
  // board in each lens, including steps between anchor changes.
  const lid = hides.find(h => h.code === 'H17');
  const yawToLid = THREE.MathUtils.degToRad(-247.546);
  const toLid = (head, pitch, yaw = yawToLid) => {
    // On the last step the body focuses the entrance before the glove
    // reaches the pull. The same directions are still on screen.
    const at = Math.hypot(head[0] - lid.ex, head[2] - lid.ez) <= use ? lid.code : null;
    return view(head, yaw, pitch, 'Cover: ' + lid.name + '|Straight ahead',
      false, false, false, null, false, { at, coverLine: true, cover: lid.code });
  };
  for (const y of [1.4, 1.62, 1.8]) {
    w.hide();
    const far = toLid([49.816, y, 26.984], -.16);
    let clearance = Infinity, inside = true;
    for (let step = 0; step <= 48; step++) {
      const head = [48.707 - Math.sin(yawToLid) * step/60, y, 27.442 - Math.cos(yawToLid) * step/60];
      const pose = toLid(head, step < 24 ? -.16 : -.25);
      inside &&= pose.inside;
      for (const eye of eyes) {
        const project = (x, y, z) => new THREE.Vector3(x, y, z).project(eye).y;
        const edge = (u, v) => m.localToWorld(new THREE.Vector3(u*width/2, v*height/2, 0)).project(eye).y;
        const sign = Math.min(...[-.29,.29].map(dx => project(lid.x + dx, 2 - .29*144/512, lid.z - .572)));
        const pull = Math.max(...[-.021,.021].map(dx => project(lid.x + dx, 1.17, lid.z - .5)));
        clearance = Math.min(clearance, sign - Math.max(edge(-1,1), edge(1,1)), Math.min(edge(-1,-1), edge(1,-1)) - pull);
      }
    }
    const near = [47.968, y, 27.748];
    const back = toLid(near, -.16, yawToLid + Math.PI);
    const front = toLid(near, -.25);
    const warning = view(near, yawToLid, -.25, 'Danger|Hold still', true);
    say(inside && clearance > 0 && far.y === back.y && front.y < back.y && warning.y > back.y,
      'H17: the cover turn clears the sign and pull in both eyes at ' + y + ' m, not lowered on a look back or warning',
      JSON.stringify({ inside, clearance, far: far.y, back: back.y, front: front.y, warning: warning.y }));
  }
  // The same entry offer can start while backing away from the Statue
  // or looking at the mask. Only the latter uses the dark lining.
  const atLid = (yaw, down, text) => view([46.83333, 1.62, 28.38333], yaw, -THREE.MathUtils.degToRad(down),
    text, false, false, false, lid.code, false, { at: lid.code });
  for (const hand of ['Left', 'Right']) {
    const offer = hand + ' grip: pull to hide (Upright sarcophagus) · Opens loudly';
    w.hide();
    const poses = [atLid(Math.PI, 0, offer), atLid(Math.PI, 33, offer)];
    const fixed = m.position.clone();
    for (const cm of [20, 10, 1]) poses.push(atLid(Math.PI, 40, hand + ' grip held:|pull ' + cm + ' cm'));
    let gap = Infinity;
    for (const eye of eyes) {
      const rim = new THREE.Vector3(lid.x, 1.51, lid.z - .48).project(eye).y;
      const bottom = m.localToWorld(new THREE.Vector3(0, -height/2, 0)).project(eye).y;
      gap = Math.min(gap, bottom - rim);
    }
    say(poses.every(p => p.inside && p.y === fixed.y) && fixed.equals(m.position) && gap > 0,
      'H17: ' + hand + ' grip warning and pull hold above the mask in both eyes', JSON.stringify({ gap, poses }));
    w.hide();
    const retreat = [0, Math.PI/2, Math.PI].map(yaw => atLid(yaw, 0, offer));
    say(retreat.every(p => p.inside && p.y < normal.y),
      'H17: the retreat keeps the low line through the turn to the ' + hand + ' grip', JSON.stringify(retreat));
  }
  const toTap = (x, z, deg, next) => view([x, 1.62, z], THREE.MathUtils.degToRad(deg), 0,
    'Tap in Restrooms|Ahead: ' + next, false, false, true);
  const fromLobby = toTap(34.2, 37.24, 615, 'Restrooms');
  const beforeTurn = m.position.clone();
  const step = toTap(34.29, 37.27, 615, 'Restrooms');
  const steady = m.position.equals(beforeTurn);
  const toHandle = toTap(34.445, 37.32, 645, 'Tap handle');
  say(steady && [fromLobby, step, toHandle].every(p => p.inside && p.y === normal.y),
    'tap directions stay still on a step and fit both eyes after turning in', JSON.stringify([fromLobby, step, toHandle]));
  // The hoist beacon is well above the two buttons. Offset the right
  // projection so its lower rim is tighter than its upper rim.
  eyes[1].projectionMatrix.elements[9] = .08;
  const hoist = (up, turn = 0) => view([2.4, 1.62, 7.7], THREE.MathUtils.degToRad(90 + turn),
    THREE.MathUtils.degToRad(up), 'Roller door in Loading dock|Ahead: Hoist button', false, false, true);
  const level = hoist(0), beacon = hoist(27), glance = hoist(32, 12), returnToPanel = hoist(-19);
  say([level, beacon, glance, returnToPanel].every(v => v.inside) && beacon.y > level.y && returnToPanel.y === level.y,
    'both hoist directions fit on a look up and return to rest at the panel', JSON.stringify([level, beacon, glance, returnToPanel]));
  eyes[1].updateProjectionMatrix();
  // The van offers a squeeze, not a door pull. Turn down to the sill
  // while crouching and check both the offer and the blocked version.
  for (const [about, message] of [['H2', 'Left grip: squeeze to hide (Under the delivery van)'],
    ['H2 shut', refusal('H2')]]) {
    const turn = Array.from({ length: 13 }, (_, i) => {
      const u = i / 12;
      return view([3.802, 1.7 - .63 * u, 6.451], (1 - u) * Math.PI / 2,
        THREE.MathUtils.degToRad(-19 - 29 * u), message, false, false, false, about);
    });
    say(turn.every(v => v.inside), about + ': both eyes keep the instruction on the crouching turn to the van', turn.filter(v => !v.inside).length + ' outside');
    // The Listener is in the middle of the lane, at the same height
    // as the low prompt. A glance along it must leave the face clear.
    const glance = deg => view([3.802, 1.28, 6.451], THREE.MathUtils.degToRad(deg),
      THREE.MathUtils.degToRad(-22.5), message, false, false, false, about);
    const lane = glance(-90), edge = glance(-58), sill = glance(-30);
    say([lane, edge, sill].every(v => v.inside) && lane.bottom > .3 && Math.abs(edge.y - lane.y) < 1e-9 && sill.y < 1.28,
      about + ': look back above the Listener, then lower the cue at the sill', JSON.stringify([lane, edge, sill]));
    const front = (z, eye, down) => view([van.ex, eye, z], 0, THREE.MathUtils.degToRad(-down),
      message, false, false, false, about);
    const above = [[7.70, 18], [6.47, 26]].every(([z, down]) => {
      const p = front(z, 1.62, down);
      return p.inside && eyes.every(eye => p.bottom > new THREE.Vector3(van.x, 1.52, 6.072).project(eye).y);
    });
    const reach = front(6.47, 1.07, about === 'H2' ? 48 : 51);
    const below = eyes.every(eye => reach.top < new THREE.Vector3(van.x, .46, 6.026).project(eye).y);
    const steady = m.position.clone();
    const held = front(6.47, 1.07, 49);
    say(above && reach.inside && below && held.inside && m.position.equals(steady),
      about + ': cue clears the sign on approach and stays below the hand at the grip',
      JSON.stringify({ above, below, reach, held }));
  }
}
// Face the locker after the phone or the loose crate after the van.
// The prompt must fit between the pull and sign, then lift on a look back.
for (const about of ['H6', 'H22', 'H1', 'H1 shut']) {
  const h = coverMap.find(h => h.code === about.split(' ')[0]);
  const dock = h.code === 'H1', shut = about.endsWith(' shut');
  const w = makeWords({ scene: new THREE.Scene(), hides: [{ ...h, z: h.y }] });
  const text = shut ? refusal(h.code) : 'Left grip: pull to hide (' + h.name + ')' + (dock ? '' : ' · Opens loudly');
  const prompt = { lines: [{ text, size: dock ? .28 : .24, balance: !dock }] };
  const place = (z, yaw, eye) => {
    w.frame({ prompt, head: [h.ex, eye, z], yaw, at: shut ? null : h.code, about, coverLine: true });
    return w.where().prompt;
  };
  const side = Math.sign(h.ey - h.y), yaw = side > 0 ? 0 : Math.PI;
  const plateZ = h.ey - side * (Math.min(.5, Math.abs(h.ey - h.y) / 2) - .072);
  const bottom = (dock ? 2.013 : 1.96) - (dock ? .29 : .23) * 144 / 512;
  const gripZ = dock ? h.ey - .70 : about === 'H22' ? h.y - .35 : plateZ;
  const clear = [1.62, 1.8].every(eye => {
    for (let i = dock ? 18 : 12; i >= 0; i--) {
      const z = h.ey + side * i / 15, p = place(z, yaw, eye);
      const slope = y => (y - eye) / (side * (z - p.z));
      if (slope(p.y + p.high / 2) >= (bottom - eye) / (side * (z - plateZ)) ||
          slope(p.y - p.high / 2) <= (1.19 - eye) / (side * (z - gripZ))) return false;
    }
    return true;
  });
  const back = place(h.ey, yaw + Math.PI, 1.62), front = place(h.ey, yaw, 1.62);
  say(clear && back.y > 1.85 && front.y < 1.75, about + ': cue clears the sign and grip without lowering the look-back prompt',
    JSON.stringify({ clear, back: back.y, front: front.y }));
}
// On the sprint past the bucket the board survives several steps before
// it reanchors. Compare angular extents, not just the two world heights.
for (const shut of [false, true]) {
  const h = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'))).hides.find(h => h.code === 'H13');
  const w = makeWords({ scene: new THREE.Scene(), hides: [{ ...h, z: h.y }] });
  const about = shut ? 'H13 shut' : 'H13', at = shut ? null : h.code;
  const text = shut ? refusal('H13') : 'Left grip: slide left to hide (Sheeted scaffold)';
  const prompt = { lines: [{ text, size: .28 }] };
  const place = (x, yaw) => {
    w.frame({ head: [x, 1.62, 31.47], yaw, prompt, at, about, coverLine: true });
    return w.where().prompt;
  };
  const misses = [];
  for (let step = 0; step <= 15; step++) {
    const x = 4.282 - step / 15, p = place(x, Math.PI / 2);
    const slope = y => (y - 1.62) / (x - p.x);
    if (slope(p.y + p.high / 2) >= (1.948 - .29 * 144 / 512 - 1.62) / (x - 2.822) ||
        slope(p.y - p.high / 2) <= (1.168 - 1.62) / (x - 2.8)) misses.push(step);
  }
  const back = place(3.282, -Math.PI / 2), front = place(3.282, Math.PI / 2);
  say(!misses.length && back.y > 1.85 && front.y < 1.62, about + ': grip cue clears the plate and lifts on a look back',
    JSON.stringify({ misses, back: back.y, front: front.y }));
}
// Sprint north from the gallery window, then face the low grip on the
// east wall. Check the outside corners through the turn, not just at rest.
{
  const eyes = [96, 88].map(fov => new THREE.PerspectiveCamera(fov, 1, .05, 50));
  for (const [about, text] of [['H20', 'Left grip: pull to hide (Confessional)'], ['H20 shut', refusal('H20')],
    ['H3', 'Left grip: pull to hide (Wardrobe) · Opens loudly'], ['H3 shut', refusal('H3')],
    ['H4', 'Right grip: slide right to hide (Among the sheeted figures)'], ['H4 shut', refusal('H4')],
    ['H7', 'Right grip: slide right to hide (Gap between the boilers)'],
    ['H12', 'Left grip: slide left to hide (Campaign tent)'], ['H12 shut', refusal('H12')],
    ['H13', 'Left grip: slide left to hide (Sheeted scaffold)'], ['H13 shut', refusal('H13')],
    ['H14', 'Left grip: pull to hide (The crate the bronze came in) · Opens loudly'], ['H14 shut', refusal('H14')],
    ['H15', 'Left grip: slide left to hide (Red curtains)'],
    ['H16', 'Left grip: pull to hide (Inside the wolf diorama)'],
    ['H18', 'Left grip: pull to hide (Gilded shrine in the tomb)'], ['H18 shut', refusal('H18')],
    ['H19', 'Left grip: slide left to hide (Curtained drawings alcove)'], ['H19 shut', refusal('H19')],
    ['H21', 'Left grip: slide right to hide (Cloakroom rail)'], ['H21 shut', refusal('H21')],
    ['H22', 'Right grip: pull to hide (Office locker) · Opens loudly'],
    ['H1', 'Left grip: pull to hide (Crate with a loose side)'], ['H1 shut', refusal('H1')]]) {
    const scaffold = about.startsWith('H13'), keeper = about === 'H16', east = scaffold || keeper || about.startsWith('H3') || about === 'H15';
    const shrine = about.startsWith('H18'), crate = about.split(' ')[0] === 'H1';
    const north = crate || shrine || about.startsWith('H4') || about === 'H7', court = about.startsWith('H14');
    const tent = about.startsWith('H12'), rail = about.startsWith('H21'), at = about.endsWith(' shut') ? null : about;
    const h = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'))).hides.find(h => h.code === about.split(' ')[0]);
    const office = h.code === 'H22', alcove = h.code === 'H19';
    const head = alcove || office || about === 'H7' || about === 'H15' ? [h.ex, 1.7, h.ey] : rail ? [32.4, 1.7, 35.833] : shrine ? [57.606, 1.7, 18.106] : tent ? [12.491, 1.7, 28] : keeper ? [41.167, 1.7, 14.033] : court ? [16.204, 1.62, 37.627] : scaffold ? [3.28, 1.7, 31.47] : crate ? [10.9, 1.7, 2.35] : north ? [28.4, 1.7, 2.75] : east ? [13.75, 1.7, 7.6] : [58, 1.7, 32.2];
    const w = makeWords({ scene: new THREE.Scene(), hides: [{ ...h, z:h.y, ez:h.ey }] }), m = w.boards.small.mesh;
    const loud = text.endsWith(' · Opens loudly');
    const prompt = { lines: [{ text, size: loud ? .24 : .28, balance: loud }] }, { width, height } = m.geometry.parameters;
    let edge = 0;
    for (let step = 0; step <= 42; step++) {
      const u = THREE.MathUtils.smoothstep(step, 0, 42), yaw = (court || alcove || office ? 1+u : north ? u-1 : east ? u : -u)*Math.PI / 2;
      const pitch = office ? THREE.MathUtils.degToRad(-8-38*u)
        : tent || shrine || rail || alcove ? THREE.MathUtils.degToRad(-42*u) : -.19 - .49 * u;
      w.frame({ head, yaw, pitch, prompt, about, at, coverLine: true, lens: promptLens(eyes, pitch, false, true) });
      for (const [i, eye] of eyes.entries()) {
        eye.rotation.set(pitch, yaw, 0, 'YXZ');
        eye.position.set(i ? .032 : -.032, 0, 0).applyQuaternion(eye.quaternion).add(new THREE.Vector3(...head));
        eye.updateMatrixWorld();
        for (const x of [-width/2, width/2]) for (const y of [-height/2, height/2]) {
          const p = m.localToWorld(new THREE.Vector3(x, y, 0)).project(eye);
          edge = Math.max(edge, Math.abs(p.x), Math.abs(p.y));
        }
      }
    }
    say(m.visible && edge < 1, about + ': both eyes keep the door instruction through the turn', edge);
  }
}
// Follow the Lamplighter from the crate and the low Listener through
// the scaffold's diagonal opening. Both hands must keep the prompt.
for (const code of ['H1', 'H3', 'H4', 'H7', 'H8', 'H10', 'H12', 'H13', 'H14', 'H15', 'H16', 'H17', 'H18', 'H19', 'H20', 'H21', 'H22']) {
  const { makeHide } = await import('../src/xr/hide.js');
  const { hand, stage } = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json')));
  const h = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'))).hides.find(h => h.code === code);
  const spot = { ...h, i: 0, z: h.y, ez: h.ey, lx: h.look?.[0], lz: h.look?.[1] }, head = [spot.x, h.eye ?? hand.eye, spot.z];
  const hide = makeHide({ scene: new THREE.Scene(), view: () => ({ ...stage.hide, fov: hand.fov }) });
  hide.frame({ spot, eye: head[1], physical: true });
  const shell = hide.state, clear = XR.words.inSpot.clear[code];
  const eyes = [90, 88].map(fov => new THREE.PerspectiveCamera(fov, 1, .05, 50));
  const inside = (p, limit) => Math.abs(p.x) <= limit && Math.abs(p.y) <= limit && Math.abs(p.z) < 1;
  const whole = (points, lim) => points.every(p => eyes.every(e => inside(new THREE.Vector3(...p).project(e), lim)));
  const shape = XR.words.sill[code], sill = shape ? { shape, eyes: { whole } } : null;
  const tent = code === 'H12', wardrobe = code === 'H3', office = code === 'H22';
  const crates = code === 'H1' || code === 'H14', cupboards = code === 'H8' || code === 'H10';
  const antiquities = code === 'H17' || code === 'H18', pushAlarm = wardrobe || office || antiquities || crates || cupboards;
  const pushBar = pushAlarm || code === 'H16' || code === 'H20';
  const sheets = code === 'H4', slideAlarm = sheets || ['H7', 'H13', 'H15', 'H21'].includes(code);
  const slide = tent || slideAlarm || code === 'H19';
  const sin = Math.sin(shell.look), cos = Math.cos(shell.look);
  const atSpot = (side, under, far) => [head[0] + side*cos - far*sin, head[1] - under, head[2] - side*sin - far*cos];
  // On a sharp turn one end of the grip can be behind the eye. Test
  // the whole swept bar against each edge of the prompt in clip space:
  // dividing by a negative w would mirror that end across the screen.
  const clearOfStroke = (corners, stroke, eye) => {
    const { min, max } = new THREE.Box2().setFromPoints(corners.map(p => new THREE.Vector3(...p).project(eye)));
    const clip = new THREE.Matrix4().multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
    const bar = stroke.map(p => new THREE.Vector4(...p, 1).applyMatrix4(clip));
    return bar.every(p => p.x < min.x * p.w) || bar.every(p => p.x > max.x * p.w) ||
      bar.every(p => p.y < min.y * p.w) || bar.every(p => p.y > max.y * p.w);
  };
  const poses = slide && code !== 'H13' && code !== 'H21' ? [[0,0], [-23,8], [11,5], [0,3], [0,7], [30,3], [42,-9], [-15,-22], [0,-40], [0,-42],
      [19,-30], [19,-32], [20,-34], [26,-34], [27,-38], [34,-36], [0,0,.18], [0,-39,.18], [23,-33,.18], [32,1,.12], [39,-31,.18], [48,-31,.18]]
    : antiquities ? [[0,0], [-76,4], [-68,6], [-52,6], [-39,5], [-32,5], [0,-32], [0,-42],
      [76,4], [68,6], [52,6], [39,5], [32,5], [-68,6,.18], [68,6,.18], [0,0,.18],
      [-39,5,.18], [39,5,.18], [-23,-35,.18], [23,-35,.18], [0,-38,.18]]
    : code === 'H21' ? [[0,0], [-36,-12], [-22,-9], [14,-13], [24,-14], [31,-21],
      [-5,-29], [6,-30], [18,-30], [29,-30], [1,-22], [20,-36], [0,-39]]
    : pushBar && !crates ? [[0,0], [9,4], [14,3], [24,5], [32,3], [39,6], [49,4], [-18,5], [-41,2], [0,-30], [0,-38], [23,-34],
      [0,0,.18], [32,4,.18], [36,5,.18], [37,5,.18], [49,4,.18], [37,-34,.18], [32,-34,.18], [0,-38,.18]]
    : code === 'H14' ? [[0,0], [-37,6], [-21,8], [-14,7], [0,6], [19,4], [36,6], [0,-38]]
    : code === 'H13' ? [[0,0], [32,-18], [26,0], [8,-23], [-8,-28], [40,-25], [0,-40],
    [33,-20], [22,-20], [11,-20], [0,-20], [-11,-20], [24,-17], [23,-48],
    [21.9,-23.26], [24.2,-15.5], [22.07,.52], [25.13,.7], [32.24,.54], [38.74,.52]]
    : [[0,0], [-49,-4], [19,-6], [-66,-2], [-63,-2], [-42,-2], [-24,-2],
    [-23.76,6.26], [-1.82,6.58], [17.66,6.08], [60,-2], [0,-32]];
  // Mirror the long look from the side grille back to the corridor,
  // including the dip to the push bar as the Listener goes past.
  if (cupboards) poses.push([-77,2], [-63,-16], [-47,-23], [-31,-29], [77,2], [63,-16], [47,-23], [31,-29]);
  if (crates) poses.push([0,-40], [0,0,.18], [23,-35,.18], [-23,-35,.18], [0,-38,.18]);
  // Down the valve aisle as the Listener closes in, then down at the
  // grip. Mirror the glimpse for the opposite flashlight hand.
  if (wardrobe) poses.push([46,-19], [40,-26], [-46,-19], [-40,-26], [23,-35,.18]);
  // Face the desk, then the Lobby through the neighbouring bay. Mirror
  // the turns so the doorway is tested with the bar on either side.
  if (office) poses.push([0,-25], [-41,-19], [41,-19], [-67,-9], [-67,0], [-76,5],
    [67,-9], [67,0], [76,5], [23,-36], [0,-36]);
  if (sheets) poses.push([-52,-18], [-24,-24], [-18,-26], [-4,-28], [3,-28], [11,-24]);
  if (slideAlarm && !sheets) poses.push([0,0,.18], [0,-39,.18], [24,-27,.15], [-25,-14], [40,-16], [-36,-22]);
  for (const [name, sign] of [['Left', 1], ['Right', -1]]) {
    const { w } = make(), m = w.boards.small.mesh, { width, height } = m.geometry.parameters;
    const action = slide ? 'slide ' + name.toLowerCase() : 'push';
    const prompt = { lines: [{ text: name + ' grip: ' + action + ' to get out', size: .28 }] };
    w.aside(sign * clear.offset, clear.turn, clear.peekSlope);
    const misses = [];
    // Bound the collars at both ends of the stroke. The cloth grips slide
    // sideways; the hinged doors push away.
    const stroke = [];
    if (pushBar || slide) {
      const { inside: rod, bar } = XR.way, r = bar.thick * .62;
      for (const d of [0, rod.push]) for (const x of [-r, r])
        for (const y of [-bar.long/2, bar.long/2]) for (const z of [-r, r])
          stroke.push(atSpot(-sign * (rod.aside + (slide ? d : 0)) + x, insideGripUnder(code) + y, rod.far + z + (pushBar ? d : 0)));
    }
    // A new phone alarm replaces the tent's status, not the exit action.
    // Alternate the two layouts so the canvas must actually paint both
    // lines again at every angle, including a glance down at the glove.
    const views = [prompt], alarmMisses = [], warningMisses = [];
    let warningView;
    if (slide || pushAlarm) {
      const input = sign > 0 ? WORDS.headset : WORDS['headset, flashlight left'];
      const edge = Object.assign(() => true, { hint: () => pushAlarm ? { pushLeft: .079 } : { slide: name.toLowerCase(), slideLeft: .079 } });
      const heading = wardrobe ? 'Repair: Motion sensor in Armour hall'
        : crates ? 'Repair: Shut and lock the case in Antiquities'
        : cupboards ? 'Repair: Climate panel in Workshop'
        : office ? 'Repair: Shut and lock the case in Antiquities'
        : antiquities ? '5:59 AM · ' + DAWN_GOAL
        : sheets || code === 'H7' ? 'Repair: Cameras in Security office'
        : slideAlarm ? 'Repair: Climate panel in Workshop'
        : tent ? 'No alarms' : coverHeading('Danger · Stay hidden', '5:59 AM · ' + DAWN_GOAL);
      const { compact, exit } = coverStatus(coverPrompt(input, edge, h, true, false, heading));
      if (pushAlarm || slideAlarm) {
        views.push({ lines: [{ text: heading, size: .215, bold: true }, { text: exit, size: .215 }] });
        views.push({ lines: [{ text: compact + ' · ' + input.tabletKey + ': tablet', ink: '#ffce80', bold: true }, { text: exit, size: .28 }] });
        // During a patrol, name the control to release and keep the distance.
        const watched = coverHeading('Danger · Stay hidden', heading);
        const status = coverStatus(coverPrompt(input, edge, h, true, false, watched));
        warningView = { lines: [{ text: status.heading, size: .215, bold: true, ink: '#ffce80', gap: .32 },
          { text: status.exit, size: .215 }] };
        views.push(warningView);
      } else if (tent) views.push({ lines: [{ text: 'Phone in Staff room · ' + input.tabletKey + ': tablet', ink: '#ffce80', bold: true },
        { text: exit, size: .28 }] });
      else views.push({ lines: [{ text: compact + ' · ' + exit, size: .24, ink: '#ffce80' }] });
    }
    for (const [turn, tilt, lean = 0] of poses) for (const label of views) {
      const yaw = shell.look + THREE.MathUtils.degToRad(slide || pushBar ? sign * turn : turn), pitch = THREE.MathUtils.degToRad(tilt);
      const view = atSpot(0, 0, lean);
      for (const [i, eye] of eyes.entries()) {
        eye.rotation.set(pitch, yaw, 0, 'YXZ');
        eye.position.set(i ? .0315 : -.0315, 0, 0).applyQuaternion(eye.quaternion).add(new THREE.Vector3(...view));
        eye.updateMatrixWorld();
      }
      printed.length = 0;
      w.frame({ head: view, yaw, pitch, shell, prompt: label, sill });
      const corners = [];
      for (const x of [-width/2, width/2]) for (const y of [-height/2, height/2])
        corners.push(m.localToWorld(new THREE.Vector3(x, y, 0)).toArray());
      const underGap = w.boards.small.wall !== 0 || corners.every(p => p[1] < head[1] - shell.under - shell.soft.under);
      // At 35 cm, the near side of the inside bar projects 18 cm
      // off centre on the 50 cm front plane. Keep the entire line clear.
      const besideGrip = stroke.length ? eyes.every(e => clearOfStroke(corners, stroke, e))
        : slide ? Math.abs(turn) > 26 || w.boards.small.along * sign - w.where().prompt.wide / 2 >= -.15
        : turn !== 0 || w.boards.small.along * sign >= clear.offset - 1e-6;
      // While watching the low pass, keep the whole line beneath the
      // bottom of the inside bar as projected onto the 50 cm plane.
      const lowPass = code !== 'H21' || tilt > -22 || corners.every(p => p[1] < head[1] - .55);
      const clearView = m.visible && w.boards.small.fits && whole(corners, stroke.length ? shape.inside : 1) &&
        underGap && besideGrip && lowPass;
      if (label !== prompt) {
        const size = w.where().prompt;
        const exit = name + ' grip held: ' + action + ' 8 cm';
        const warning = antiquities ? 'Danger · Stay hidden · 5:59 / 6 AM' : 'Danger · Stay hidden';
        const cancel = 'Release ' + name.toLowerCase() + ' grip to stay · 8 cm to exit';
        const expected = label === warningView ? [warning, cancel]
          : tent || pushAlarm || slideAlarm ? [label.lines[0].text, exit] : ['Wait · 5:59 / 6 AM · ' + cancel];
        if (!clearView || Math.abs(size.wide / size.high - shape.aspect / expected.length) > 1e-6 ||
          JSON.stringify(printed) !== JSON.stringify(expected))
          (label === warningView ? warningMisses : alarmMisses).push([turn, tilt, lean, ...printed]);
      } else if (!clearView) misses.push([turn, tilt, lean]);
    }
    say(!misses.length, name + ' grip: ' + code + ' exit fits both eyes below the opening through the patrol and ' + action, JSON.stringify(misses));
    if (crates || cupboards) {
      say(!alarmMisses.length, name + ' grip: ' + code + ' repair and push distance clear both eyes and the stroke', JSON.stringify(alarmMisses));
      say(!warningMisses.length, name + ' grip: ' + code + ' danger and release cue leave the patrol in view', JSON.stringify(warningMisses));
    }
    if (tent) say(!alarmMisses.length, name + ' grip: tent phone alert and slide distance clear the full stroke in both eyes', JSON.stringify(alarmMisses));
    if (wardrobe) say(!alarmMisses.length, name + ' grip: wardrobe motion sensor alert and push distance clear the full stroke in both eyes', JSON.stringify(alarmMisses));
    if (wardrobe) say(!warningMisses.length, name + ' grip: wardrobe warning and release cue clear the full stroke in both eyes', JSON.stringify(warningMisses));
    if (office) say(!alarmMisses.length, name + ' grip: Security case alert and push distance clear both eyes through the Lobby turn', JSON.stringify(alarmMisses));
    if (office) say(!warningMisses.length, name + ' grip: Security warning and release cue clear both eyes through the Lobby turn', JSON.stringify(warningMisses));
    if (antiquities) say(!alarmMisses.length, name + ' grip: ' + code + ' dawn clock and push distance clear the lookout and stroke', JSON.stringify(alarmMisses));
    if (antiquities) say(!warningMisses.length, name + ' grip: ' + code + ' warning keeps the clock and release cue through both side turns', JSON.stringify(warningMisses));
    if (slideAlarm) say(!alarmMisses.length, name + ' grip: ' + code + ' repair and slide distance clear the full stroke in both eyes', JSON.stringify(alarmMisses));
    if (slideAlarm) say(!warningMisses.length, name + ' grip: ' + code + ' warning and release cue clear the full stroke in both eyes', JSON.stringify(warningMisses));
    if (code === 'H19') say(!alarmMisses.length, name + ' grip: gallery 5:59 clock, warning and slide distance clear the full stroke in both eyes', JSON.stringify(alarmMisses));
    if (code !== 'H1') continue;
    // Checking the case alarm from the dock crate. A whole prompt can
    // still obscure the tablet's warning and count as it turns a corner.
    w.aside(0);
    const blocked = [];
    for (const turn of [0, -60, -66, 60, 66, 0]) {
      const yaw = shell.look + THREE.MathUtils.degToRad(turn), pitch = THREE.MathUtils.degToRad(-2);
      const see = eyes.map((eye, i) => {
        eye.rotation.set(pitch, yaw, 0, 'YXZ');
        eye.position.set(i ? .0315 : -.0315, 0, 0).applyQuaternion(eye.quaternion).add(new THREE.Vector3(...head));
        eye.updateMatrixWorld();
        return { m: new THREE.Matrix4().multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse) };
      });
      const slab = [];
      for (const x of [-.13, .13]) for (const y of [-.12, .12]) for (const z of [-.31, -.318])
        slab.push(new THREE.Vector3(x - sign * .045, y + .01, z).applyQuaternion(eyes[0].quaternion).add(new THREE.Vector3(...head)).toArray());
      const args = { head, yaw, pitch, shell, prompt };
      w.frame(args);
      const rest = m.position.clone(), scale = m.scale.clone();
      w.dockAt({ head, see, whole, slab, moving: slab });
      w.frame(args);
      const plane = [];
      for (const x of [-width/2, width/2]) for (const y of [-height/2, height/2])
        plane.push(m.localToWorld(new THREE.Vector3(x, y, 0)).toArray());
      const separate = eyes.every(eye => {
        const project = pt => new THREE.Vector3(...pt).project(eye).y;
        return Math.min(...slab.map(project)) - Math.max(...plane.map(project)) >= XR.words.caseLine.slabGap - 1e-6;
      });
      if (!separate || !whole(plane, 1) || !m.visible || !scale.equals(m.scale) ||
          rest.x !== m.position.x || rest.z !== m.position.z || (!turn && !rest.equals(m.position))) blocked.push(turn);
      w.dockAt(null);
      w.frame(args);
      if (!rest.equals(m.position)) blocked.push('lower at ' + turn);
    }
    say(!blocked.length, name + ' grip: crate exit clears the tablet in both eyes and returns after lowering it', JSON.stringify(blocked));
  }
}
const failed = lines.filter((l) => !l.pass).length;
out.failed = failed;
if (!process.argv.includes('--no-write')) {
  fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'out/xrboard.json'), JSON.stringify(out, null, 1));
}
console.log(`${lines.length} lines, FAILED: ${failed}`);
process.exit(failed ? 1 : 0);
