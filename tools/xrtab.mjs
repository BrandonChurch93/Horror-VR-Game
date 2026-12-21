// node tools/xrtab.mjs
// The settings board (src/xr/settings.js) on the playtest tab (R534), without a browser and without a picture.
// The playtest tab's page gives the board a store that takes every write and is made anew at every load of the page
// (tools/lib/private-preview.mjs, the lead's). So the board must not say there "Kept in this browser for the next visit.".
// The page is known by `__HVG_PLAYTEST_TAB__ === true`, put in at compile time; here it is put on globalThis before a
// board is made. The canvas is a stand-in that writes down every line of words drawn (nothing is rendered, nothing measured
// of how it looks). One line a FAIL; the last line says XRTAB PASS or XRTAB FAIL with the count. Exit 1 on a FAIL.
//   normal build     the words, the flags and what is written are as before (kept, refused, not read, tried again)
//   playtest tab     a write that was taken says "Settings reset when you reload or close this tab." under the rows and at
//                    the top right, also seated (the seated line stays); nowhere "kept" or "next visit"; the same writes;
//                    refused, not read and the * of a row as in the normal build; a second night in the tab; a new load
import * as THREE from 'three';

const TAB = 'Settings reset when you reload or close this tab.', KEPT = 'Kept in this browser for the next visit.';
const UNSAVED = 'Not saved: this browser refused. The rows marked * hold for this visit only.', UNSAVED_FLAG = '* not saved: for this visit only';
const UNREAD = 'Saved settings could not be read here. What you set may hold for this visit only.', UNREAD_FLAG = 'saved settings could not be read';
const REFUSED = 'This browser refused the last save. What you set may hold for this visit only.', REFUSED_FLAG = 'the last save was refused';
let passed = 0, failed = 0;
const ok = (name, cond, got) => { if (cond) passed++; else { failed++; console.log(`FAIL  ${name}: ${typeof got === 'string' ? got : JSON.stringify(got)}`); } };
const eq = (name, got, want) => ok(name, JSON.stringify(got) === JSON.stringify(want), { got, want });

// the stand-in canvas: every line of words drawn since the board was last wiped
let ink = [];
const g = new Proxy({ font: '', textAlign: 'left', measureText: (t) => ({ width: String(t).length * (parseInt(/(\d+)px/.exec(g.font)?.[1] ?? '20', 10)) * 0.5 }),
  clearRect: () => { ink = []; }, fillText: (text, x, y) => { ink.push({ text, x, y, align: g.textAlign }); } },
  { get: (o, k) => (k in o ? o[k] : (o[k] = () => {})), set: (o, k, v) => { o[k] = v; return true; } });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => g }) };
// the stores: one that keeps (as a browser, or as the tab's Map), one that can be told to refuse, one that cannot be read
const store = () => { const m = new Map(); const s = { m, refuse: false, blind: false, sets: 0,
  getItem: (k) => { if (s.blind) throw new Error('no reading'); return m.get(k) ?? null; },
  setItem: (k, v) => { if (s.refuse) throw new Error('no room'); s.sets++; m.set(k, String(v)); } }; return s; };
globalThis.window = { localStorage: store() };

const { XR } = await import('../src/xr/numbers.js');
const { makeSettings } = await import('../src/xr/settings.js');
const FIRST = { turn: XR.turn.mode, snap: XR.turn.snap, smooth: XR.turn.smooth, edge: XR.edge.on, buzz: XR.buzz.on, light: XR.hands.light, seat: XR.seat.mode };
const now = () => ({ turn: XR.turn.mode, snap: XR.turn.snap, smooth: XR.turn.smooth, edge: XR.edge.on, buzz: XR.buzz.on, light: XR.hands.light, seat: XR.seat.mode });
const fresh = () => { XR.turn.mode = FIRST.turn; XR.turn.snap = FIRST.snap; XR.turn.smooth = FIRST.smooth; XR.edge.on = FIRST.edge; XR.buzz.on = FIRST.buzz; XR.hands.light = FIRST.light; XR.seat.mode = FIRST.seat; };
// a load of the page: the numbers of today, a board, and the store given (a new one: nothing kept)
function load(tab, st = store()) {
  fresh(); window.localStorage = st;
  if (tab === undefined) delete globalThis.__HVG_PLAYTEST_TAB__; else globalThis.__HVG_PLAYTEST_TAB__ = tab;
  const b = makeSettings({ scene: new THREE.Scene(), on: () => {}, seat: () => ({ by: 0.45, head: 1.2 }) });
  const f = (wish) => b.frame({ wish: { settings: false, panel: { on: true, x: 0, y: 0, any: false }, ...wish }, dt: 1 / 72, head: [0, 1.7, 0], yaw: 0, title: true });
  const o = { b, st, f, open: () => f({ settings: true, panel: { on: false, x: 0, y: 0, any: false } }),
    side: (x) => { f({ panel: { on: true, x, y: 0, any: false } }); f({}); }, down: () => { f({ panel: { on: true, x: 0, y: -1, any: false } }); f({}); },
    r: () => b.report(), words: () => ink.map((i) => i.text), top: () => ink.filter((i) => i.align === 'right' && i.y < 60).map((i) => i.text) };
  return o;
}
const says = (o) => JSON.stringify(o.r()) + '|' + o.words().join('|');
const noKeep = (name, o) => ok(name, !/next visit|Kept in this browser/.test(says(o)) && o.r().save !== 'kept', says(o).slice(0, 300));

// what one walk over the board gives, on a page that is the tab or is not: the same steps, written down at each
function walk(tab) {
  const o = load(tab), at = [];
  const mark = (name) => at.push({ name, save: o.r().save, flag: o.r().flag, note: o.r().notes[1], top: o.top(), stars: o.words().filter((t) => t === '*').length,
    unsaved: o.r().unsaved, kept: o.r().kept, writes: o.r().writes, refused: o.r().refused, reads: o.r().reads, changes: o.r().changes, now: now(), line: o.st.m.get(XR.settings.key) ?? null, rows: o.r().rows.map((x) => [x.key, x.value, x.unsaved]) });
  o.b.begin(); o.open(); mark('up');
  o.side(1); mark('turn set');                       // the first row: smooth to in steps, written
  o.st.refuse = true; o.down(); o.side(1); mark('step refused');   // the second row, the store says no
  o.down(); o.side(1); mark('speed refused');
  o.st.refuse = false; o.down(); o.side(1); mark('edge taken, with the two');   // tried again with the next real change
  o.st.refuse = true; o.down(); o.side(1); o.side(-1); mark('buzz there and back, refused');   // nothing unsaved, the last write refused
  o.st.refuse = false; o.down(); o.down(); o.side(1); mark('seated');
  o.b.end(); o.b.begin(); o.open(); mark('a second night');   // the headset off and on in the same page
  return { o, at };
}

// 1. the normal build, with nothing defined and with things that are not `true`
for (const [name, v] of [['nothing defined', undefined], ['false', false], ['the word "true"', 'true'], ['1', 1]]) {
  const { at, o } = walk(v), by = Object.fromEntries(at.map((x) => [x.name, x]));
  eq(`normal (${name}): up`, [by.up.save, by.up.flag, by.up.note, by.up.top], ['kept', '', KEPT, []]);
  eq(`normal (${name}): a row set and taken`, [by['turn set'].save, by['turn set'].note, by['turn set'].writes, by['turn set'].now.turn], ['kept', KEPT, 1, 'snap']);
  eq(`normal (${name}): refused`, [by['step refused'].save, by['step refused'].flag, by['step refused'].note, by['step refused'].top, by['step refused'].stars, by['step refused'].refused], ['unsaved', UNSAVED_FLAG, UNSAVED, [UNSAVED_FLAG], 1, 1]);
  eq(`normal (${name}): two refused`, [by['speed refused'].save, by['speed refused'].stars, Object.keys(by['speed refused'].unsaved)], ['unsaved', 2, ['snap', 'smooth']]);
  eq(`normal (${name}): tried again and taken`, [by['edge taken, with the two'].save, by['edge taken, with the two'].flag, by['edge taken, with the two'].note, by['edge taken, with the two'].stars, Object.keys(by['edge taken, with the two'].kept)], ['kept', '', KEPT, 0, ['turn', 'snap', 'smooth', 'edge']]);
  eq(`normal (${name}): the last write refused`, [by['buzz there and back, refused'].save, by['buzz there and back, refused'].flag, by['buzz there and back, refused'].note, by['buzz there and back, refused'].stars], ['refused', REFUSED_FLAG, REFUSED, 0]);
  eq(`normal (${name}): seated`, [by.seated.save, by.seated.flag, by.seated.top, /^Seated: your head was 1\.20 m over the floor, and the view is raised by 0\.45 m\./.test(by.seated.note)], ['kept', '', [], true]);
  eq(`normal (${name}): a second night`, [by['a second night'].save, by['a second night'].reads, by['a second night'].now.turn, by['a second night'].now.seat], ['kept', 2, 'snap', 'seated']);
  ok(`normal (${name}): tab is not said`, !says(o).includes(TAB) && o.r().tab === false, says(o).slice(0, 200));
}

// 2. the playtest tab
const N = walk(undefined), T = walk(true), tb = Object.fromEntries(T.at.map((x) => [x.name, x]));
eq('tab: up, nothing set yet', [tb.up.save, tb.up.flag, tb.up.note, tb.up.top], ['tab', TAB, TAB, [TAB]]);
eq('tab: a row set and taken', [tb['turn set'].save, tb['turn set'].flag, tb['turn set'].note, tb['turn set'].top, tb['turn set'].writes, tb['turn set'].stars], ['tab', TAB, TAB, [TAB], 1, 0]);
eq('tab: refused, as the normal build', [tb['step refused'].save, tb['step refused'].flag, tb['step refused'].note, tb['step refused'].top, tb['step refused'].stars], ['unsaved', UNSAVED_FLAG, UNSAVED, [UNSAVED_FLAG], 1]);
eq('tab: two refused', [tb['speed refused'].save, tb['speed refused'].stars, Object.keys(tb['speed refused'].unsaved)], ['unsaved', 2, ['snap', 'smooth']]);
eq('tab: tried again and taken', [tb['edge taken, with the two'].save, tb['edge taken, with the two'].flag, tb['edge taken, with the two'].note, tb['edge taken, with the two'].stars], ['tab', TAB, TAB, 0]);
eq('tab: the last write refused', [tb['buzz there and back, refused'].save, tb['buzz there and back, refused'].flag, tb['buzz there and back, refused'].note], ['refused', REFUSED_FLAG, REFUSED]);
eq('tab: seated, the seated line stays and the top right says it', [tb.seated.save, tb.seated.flag, tb.seated.top, /^Seated: your head was 1\.20 m over the floor, and the view is raised by 0\.45 m\. Sit as you will play, then set this row again\.$/.test(tb.seated.note)], ['tab', TAB, [TAB], true]);
eq('tab: a second night in the tab holds what was set', [tb['a second night'].save, tb['a second night'].reads, tb['a second night'].now], ['tab', 2, N.at.at(-1).now]);
ok('tab: the report says it is the tab', T.o.r().tab === true, T.o.r().tab);
// nothing but the words differs from the normal build: the same values, writes, refusals, rows, stars and stored line
const bare = (x) => ({ ...x, save: 0, flag: 0, note: 0, top: 0 });
T.at.forEach((x, i) => eq(`tab against normal, "${x.name}": values, writes, rows and the stored line`, bare(x), bare(N.at[i])));
T.at.forEach((x, i) => { const n = N.at[i]; if (n.save !== 'kept') eq(`tab against normal, "${x.name}": the words of a refusal`, [x.save, x.flag, x.note, x.top], [n.save, n.flag, n.note, n.top]); });
// no step of the tab's walk says kept or next visit, in the report or in the words drawn
{ const o = load(true); o.b.begin(); o.open(); noKeep('tab: nothing kept is said, up', o);
  for (let k = 0; k < 7; k++) { o.side(1); noKeep(`tab: nothing kept is said, row ${k} set`, o); ok(`tab: row ${k} set says the tab`, o.r().save === 'tab' && o.r().flag === TAB && o.top().includes(TAB), o.r().save); o.down(); }
  eq('tab: seven rows, seven writes', [o.r().writes, o.st.sets, o.r().refused], [7, 7, 0]); }
// not read at the start: said as in the normal build, and after a write that was taken the tab's line
for (const tab of [undefined, true]) { const s = store(); s.blind = true; const o = load(tab, s); o.b.begin(); o.open();
  eq(`not read (${tab ? 'tab' : 'normal'})`, [o.r().save, o.r().flag, o.r().notes[1], o.top()], ['unread', UNREAD_FLAG, UNREAD, [UNREAD_FLAG]]);
  o.side(1); eq(`not read, then a write taken (${tab ? 'tab' : 'normal'})`, [o.r().save, o.r().notes[1]], tab ? ['tab', TAB] : ['kept', KEPT]); }
// a new load of the tab's page: its store is new, so the numbers of today are back; the same tab and store: they hold
{ const a = load(true); a.b.begin(); a.open(); a.side(1); const set = now().turn; const again = load(true); again.b.begin(); again.open();
  eq('tab: a new load (a new store) is back at the numbers of today', [set, now(), again.r().took, again.r().save], ['snap', FIRST, [], 'tab']);
  const full = load(undefined); full.b.begin(); full.open(); full.side(1); const same = load(undefined, full.st); same.b.begin(); same.open();
  eq('normal: a new load with the browser\'s store holds what was set', [now().turn, same.r().took, same.r().save, same.r().notes[1]], ['snap', ['turn'], 'kept', KEPT]); }
fresh(); delete globalThis.__HVG_PLAYTEST_TAB__;
console.log(`${failed ? 'XRTAB FAIL' : 'XRTAB PASS'}  ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
