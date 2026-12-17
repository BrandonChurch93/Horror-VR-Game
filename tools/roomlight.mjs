// tools/roomlight.mjs            What the trial options `--lit on | off` and `--set path=n,path=n` of tools/handlight.mjs and
//                                tools/madeout.mjs mean, in one place (lead mail 612 of Dec 16, 2026), and a check of it.
//   node tools/roomlight.mjs     the check, in Node alone (no browser): every way an option can be wrongly written is refused,
//                                and a room's light counts as "as asked" only when the room has a switch, the player stood at it,
//                                its words came, and the night itself said the room was in the asked state at the switch, at
//                                every measured step and (where a tool reads it) at the end. A missing switch, a state that is
//                                not a plain true or false, or the other state at any one of them is never a pass.
// Ends `ROOM LIGHT PASS` or `ROOM LIGHT FAIL`, exit 0 or 1. No record: the cases are the lines of this file.
//
// litOption(v): 'on' | 'off' | null (not given); throws on anything else (also on `--lit` with no word after it).
// setOption(v): [[path, number], ...] ([] when not given); throws on anything that is not path=number with a finite number.
// asAsked({ asked, switchFound, stood, words, atTheSwitch, atTheMeasures, atTheEnd }): true only as said above. `atTheEnd` may be
// left out (undefined) by a tool that does not read it; given, it counts.
// Lead mail 691 of Dec 16, 2026:
// roomLit(list, room): true | false | null: is the room in the night's own list of lit rooms, AS READ. A list that is not a list
// (the state not read, the member missing) gives null, never false: a state not known is not "off", and asAsked refuses a null.
// outforOption(v, names): { name: metres } ({} when not given); throws on the bare option, on anything that is not name=number
// with a finite number over nought, on a name given twice and, where `names` is given, on a name that is none of them.
// trialTag(tried, tag): the name a trial's record and pictures are kept under ('' for a plain run); picturesDir(dir, tag): the
// folder of a run's pictures: a trial's is a folder of its own (`trial-<tag>`) inside `dir`, so it never writes or clears a
// plain run's pictures; plainPictures(names, code): the plain run's own picture files of a fault among the names of `dir`.
import { fileURLToPath } from 'node:url';

export function litOption(v) {
  if (v === undefined || v === '') return null;
  if (v !== 'on' && v !== 'off') throw new Error('--lit takes on or off');
  return v;
}

export function setOption(v) {
  if (v === undefined || v === '') return [];
  if (typeof v !== 'string') throw new Error('--set takes path=value,path=value');
  return v.split(',').map((q) => {
    const i = q.lastIndexOf('='), p = i > 0 ? q.slice(0, i).trim() : '', t = i > 0 ? q.slice(i + 1).trim() : '', n = t === '' ? NaN : Number(t);
    if (!p || !Number.isFinite(n)) throw new Error(`--set: \`${q}\` is not path=number`);
    return [p, n];
  });
}

export function roomLit(list, room) {
  if (!Array.isArray(list) || typeof room !== 'string' || room === '') return null;
  return list.includes(room);
}

export function outforOption(v, names) {
  if (v === undefined || v === '') return {};
  if (typeof v !== 'string') throw new Error('--outfor takes name=metres,name=metres');
  const out = {};
  for (const q of v.split(',')) {
    const i = q.lastIndexOf('='), name = i > 0 ? q.slice(0, i).trim() : '', t = i > 0 ? q.slice(i + 1).trim() : '', n = t === '' ? NaN : Number(t);
    if (!name || !Number.isFinite(n) || !(n > 0)) throw new Error(`--outfor: \`${q}\` is not name=metres with a number over nought`);
    if (Object.hasOwn(out, name)) throw new Error(`--outfor: ${name} is given twice`);
    if (names && !names.includes(name)) throw new Error(`--outfor: ${name} is no part of the fault tried`);
    out[name] = n;
  }
  return out;
}

export const trialTag = (tried, tag) => (tried.length ? String(tag !== undefined && tag !== true && tag !== '' ? tag : tried.join('-')).replace(/[^a-z0-9-]+/gi, '-') : '');
export const picturesDir = (dir, tag) => (tag ? `${dir}/trial-${tag}` : dir);
export const plainPictures = (names, code) => names.filter((f) => f.endsWith('.png') && f.includes(` ${code} `));

export function asAsked({ asked, switchFound, stood, words, atTheSwitch, atTheMeasures, atTheEnd }) {
  if (asked !== 'on' && asked !== 'off') return false;
  const want = asked === 'on';
  return switchFound === true && stood === true && words === true && atTheSwitch === want
    && Array.isArray(atTheMeasures) && atTheMeasures.length > 0 && atTheMeasures.every((v) => v === want)
    && (atTheEnd === undefined || atTheEnd === want);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  let pass = true, n = 0, ok = 0;
  const say = (check, good, more = {}) => { n++; if (good) ok++; else pass = false; console.log(JSON.stringify({ check, ok: good, ...more })); };
  const throws = (fn) => { try { fn(); return false; } catch { return true; } };
  say('--lit: on, off and not given are taken', litOption('on') === 'on' && litOption('off') === 'off' && litOption(undefined) === null && litOption('') === null);
  const badLit = [true, 'maybe', 'ON', 'On', '1', 'true', 'on ', 0, null];
  say('--lit: anything else is refused (also the bare option)', badLit.every((v) => throws(() => litOption(v))), { refused: badLit.map((v) => [v, throws(() => litOption(v))]) });
  const good = setOption('stage.lamp.candelaOf.office fitting 1=70, jobs.count=1,a.b=-0.5,c=1e3');
  say('--set: path=number is taken, the path with its spaces, the number as a number', JSON.stringify(good) === JSON.stringify([['stage.lamp.candelaOf.office fitting 1', 70], ['jobs.count', 1], ['a.b', -0.5], ['c', 1000]]) && setOption(undefined).length === 0, { taken: good });
  const badSet = [true, 'foo', 'a.b=', 'a.b=abc', 'a.b=Infinity', 'a.b=-Infinity', 'a.b=NaN', '=3', 'a=1,,b=2', 'a=1,', 'a=1 2', 'a=0x', 7];
  say('--set: anything that is not path=number with a finite number is refused', badSet.every((v) => throws(() => setOption(v))), { refused: badSet.map((v) => [v, throws(() => setOption(v))]) });
  const base = (asked) => ({ asked, switchFound: true, stood: true, words: true, atTheSwitch: asked === 'on', atTheMeasures: [asked === 'on', asked === 'on'], atTheEnd: asked === 'on' });
  say('a room in the asked state at the switch, at every measured step and at the end is as asked (on and off)', asAsked(base('on')) && asAsked(base('off')) && asAsked({ ...base('on'), atTheEnd: undefined }));
  const wrong = [];
  for (const asked of ['on', 'off']) {
    const b = base(asked), w = asked !== 'on';
    wrong.push(['no switch', { ...b, switchFound: false }], ['the player did not stand at the switch', { ...b, stood: false }], ['no words for the switch', { ...b, words: false }],
      ['the other state at the switch', { ...b, atTheSwitch: w }], ['the other state at the first measured step', { ...b, atTheMeasures: [w, !w] }], ['the other state at the last measured step', { ...b, atTheMeasures: [!w, w] }],
      ['the other state at the end', { ...b, atTheEnd: w }], ['no measured step', { ...b, atTheMeasures: [] }], ['a measured step not read (null)', { ...b, atTheMeasures: [!w, null] }],
      ['the state at the switch not read (undefined)', { ...b, atTheSwitch: undefined }], ['the state at the end not read (null)', { ...b, atTheEnd: null }], ['a state said in a word, not read', { ...b, atTheMeasures: [asked, asked] }]);
  }
  wrong.push(['nothing asked', { ...base('on'), asked: null }], ['a wrong word asked', { ...base('on'), asked: 'maybe' }]);
  say(`a missing switch, a state not read or the other state anywhere is never as asked (${wrong.length} cases)`, wrong.every(([, c]) => asAsked(c) === false), { cases: wrong.map(([name, c]) => [name, c.asked, asAsked(c)]) });
  // lead mail 691: the conversion the tools really use, from the night's list as read to on / off / not known
  const conv = [[['office'], 'office', true], [['plant', 'office'], 'office', true], [[], 'office', false], [['plant'], 'office', false],
    [undefined, 'office', null], [null, 'office', null], ['office', 'office', null], [{ office: true }, 'office', null], [true, 'office', null], [['office'], undefined, null], [['office'], '', null]];
  say('roomLit: a list read gives true or false; a list that is missing, not read or not a list gives null, never false', conv.every(([l, r, w]) => roomLit(l, r) === w), { cases: conv.map(([l, r, w]) => [l === undefined ? 'undefined' : l, r ?? 'undefined', w, roomLit(l, r)]) });
  const through = [];
  for (const asked of ['on', 'off']) {
    const want = asked === 'on', good = want ? ['office'] : [], other = want ? [] : ['office'];
    const run = (sw, ms, end) => asAsked({ asked, switchFound: true, stood: true, words: true, atTheSwitch: roomLit(sw, 'office'), atTheMeasures: ms.map((l) => roomLit(l, 'office')), ...(end === 'none' ? {} : { atTheEnd: roomLit(end, 'office') }) });
    through.push([asked, 'read as asked everywhere', run(good, [good, good], good), true], [asked, 'read as asked, no end read by the tool', run(good, [good], 'none'), true],
      [asked, 'the list missing at the switch', run(undefined, [good, good], good), false], [asked, 'the list missing at the first measured step', run(good, [undefined, good], good), false],
      [asked, 'the list missing at the last measured step', run(good, [good, undefined], good), false], [asked, 'the list missing at the end (the last sample)', run(good, [good, good], undefined), false],
      [asked, 'the list null at the end (the last sample)', run(good, [good, good], null), false], [asked, 'the list missing everywhere', run(undefined, [undefined, undefined], undefined), false],
      [asked, 'the other state at the switch', run(other, [good, good], good), false], [asked, 'the other state at the last measured step', run(good, [good, other], good), false], [asked, 'the other state at the end', run(good, [good, good], other), false]);
  }
  through.push(['off', 'an empty list read everywhere (a night with no room lit)', asAsked({ asked: 'off', switchFound: true, stood: true, words: true, atTheSwitch: roomLit([], 'office'), atTheMeasures: [roomLit([], 'office')], atTheEnd: roomLit([], 'office') }), true],
    ['on', 'an empty list read everywhere', asAsked({ asked: 'on', switchFound: true, stood: true, words: true, atTheSwitch: roomLit([], 'office'), atTheMeasures: [roomLit([], 'office')], atTheEnd: roomLit([], 'office') }), false]);
  say(`through roomLit and asAsked together: a state not read never counts, for on and for off, at the switch, at a measured step and at the last sample (${through.length} cases)`, through.every(([, , got, want]) => got === want), { cases: through });
  const of = outforOption('climate_dial@J3=0.15, phone_handset@J2=0.2', ['climate_dial@J3', 'phone_handset@J2', 'x']);
  say('--outfor: name=metres is taken, and not given is nothing', JSON.stringify(of) === JSON.stringify({ 'climate_dial@J3': 0.15, 'phone_handset@J2': 0.2 }) && Object.keys(outforOption(undefined)).length === 0 && Object.keys(outforOption('')).length === 0, { taken: of });
  const badOut = [[true], ['climate_dial@J3'], ['climate_dial@J3='], ['=0.15'], ['climate_dial@J3=abc'], ['climate_dial@J3=0'], ['climate_dial@J3=-0.1'], ['climate_dial@J3=Infinity'], ['climate_dial@J3=NaN'],
    ['climate_dial@J3=0.15,'], ['climate_dial@J3=0.15,climate_dial@J3=0.2'], ['a=0.1,,b=0.2'], [7], ['other_part@J3=0.15', ['climate_dial@J3']]];
  say('--outfor: the bare option, a number that is not finite and over nought, a name twice and a name that is no part of the fault are refused', badOut.every(([v, names]) => throws(() => outforOption(v, names))), { refused: badOut.map(([v, names]) => [v, names ?? null, throws(() => outforOption(v, names))]) });
  const names = ['1 J2 broken, no key held, flashlight off.png', '2 J2 phone_handset@J2 in turn, key held, flashlight off.png', '3 J2 fixed.png', '1 J11 broken, no key held, flashlight off.png', 'trial-lit-on', 'trial-J2-x', 'notes J2 .txt'];
  say('pictures: a trial has a folder of its own under its tag; a plain run clears its own fault\'s picture files and no folder, no other fault and no other file',
    picturesDir('out/work/handlight', trialTag(['lit-on'], undefined)) === 'out/work/handlight/trial-lit-on' && picturesDir('out/work/handlight', trialTag(['lit-on', 'set'], 'r398 b/off')) === 'out/work/handlight/trial-r398-b-off'
    && picturesDir('out/work/handlight', trialTag([], 'named')) === 'out/work/handlight' && trialTag([], undefined) === '' && trialTag(['outfor'], true) === 'outfor'
    && JSON.stringify(plainPictures(names, 'J2')) === JSON.stringify(names.slice(0, 3)) && plainPictures(names, 'J1').length === 0, { cleared: plainPictures(names, 'J2') });
  console.log(`ROOM LIGHT ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${n} checks.`);
  process.exit(pass ? 0 : 1);
}
