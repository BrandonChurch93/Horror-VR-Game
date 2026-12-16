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
  console.log(`ROOM LIGHT ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${n} checks.`);
  process.exit(pass ? 0 : 1);
}
