// npm run play                              every kind, one line a thing, PASS or FAIL, with what was measured
// npm run play -- --only flow,cameras       some kinds only (flow, cameras, standins, popin, seen, switches, hides, makers, faults, catch, dawn)
// npm run play -- --only flow --look full   the same lines drawn as a player gets it (slow in a test browser with no graphics card)
// npm run play -- --shots                   also keeps the pictures of each kind in out/play/ (not committed)
// npm run play -- --only hides --noviews  the hiding spots without the pictures from inside (the keys and the rules only)
// npm run play -- --only hides --clock none   the room-dark pictures without the night held (as before R290); `frames`: see play-hides.mjs
// npm run play -- --only leaves --who D3 --side room --to out/leaves-D3.json   one fire door, the player on one side of it, kept out of the record
// npm run play -- --tier quest              the same lines on the Quest setting (default: desktop, what the game picks by itself)
// npm run play -- --dev                     from the dev server, not from dist/ (default: `npm run build` first, then dist/)
//
// The hand-play check. The tests' own `window.__game.put` stands the player in front of a thing; everything after that is the
// real keys and the real mouse. What should happen comes from the kit and config/rules.json. Nothing waits on seconds: every
// wait counts steps of the rules (tools/play-lib.mjs). The record is out/play.json (`lines`), one kind replaced at a time.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, ROOT } from './lib/harness.mjs';
import { openSite, saveLines, setSetting } from './play-lib.mjs';

const KINDS = ['flow', 'cameras', 'standins', 'popin', 'seen', 'switches', 'hides', 'hideview', 'lean', 'hidden', 'makers', 'faults', 'catch', 'dawn', 'answers', 'prompts', 'meets', 'dock', 'armour', 'antiq', 'hidesee', 'leaves', 'buttons'];
const a = args({});
if (typeof a.tier === 'string') setSetting(a.tier);
const only = typeof a.only === 'string' ? a.only.split(',') : KINDS;
if (!fs.existsSync(path.join(ROOT, 'out/play.json'))) execFileSync(process.execPath, [path.join(ROOT, 'tools/play-list.mjs')], { stdio: 'inherit' });
if (!a.dev && !a.nobuild) execFileSync('npm', ['run', 'build', '--silent'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
// the commit each line is said to have run on: the one the built game was made from. With --nobuild the built game may be
// older than the branch's head (a merge since), so the note written beside the build (out/work/dist.commit, not committed)
// is taken where it is there; else the head.
const head = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT }).toString().trim();
const built = path.join(ROOT, 'out/work/dist.commit');
const commit = a.nobuild && fs.existsSync(built) ? fs.readFileSync(built, 'utf8').trim() || head : head;
if (typeof a.at === 'string' && typeof a.to !== 'string') { console.error('--at (places given by hand, hidesee) is a look, not a line of the record: give --to <file> with it'); process.exit(2); }
if (a.side !== undefined && (!['corridor', 'room'].includes(a.side) || typeof a.to !== 'string')) { console.error('--side corridor|room (the leaves: the player on that side of the door only) is a look, not a line of the record: give --to <file> with it'); process.exit(2); }
if (a.metres !== undefined && typeof a.to !== 'string') { console.error('--metres (the leaves: the far place at another distance than 6 m) is a look, not a line of the record: give --to <file> with it'); process.exit(2); }
if (a.put !== undefined && typeof a.to !== 'string') { console.error('--put (the faults: the put at another second after the break than the set one) is a look, not a line of the record: give --to <file> with it'); process.exit(2); }
if (a.slow !== undefined && (typeof a.slow !== 'string' || !['read', 'back', 'asitis'].includes(a.slow.split(':')[0]) || typeof a.to !== 'string')) { console.error('--slow read|back|asitis[:spot] (the hiding view: the slow machine made on purpose) is a look, not a line of the record: give --to <file> with it'); process.exit(2); }
if (a.aim !== undefined && (!['box', 'origin'].includes(a.aim) || typeof a.to !== 'string')) { console.error('--aim box|origin (the buttons: the 1 m and the eyes by the middle of the part\'s own box, or by its place\'s origin, whatever the part\'s own rule) is a look, not a line of the record: give --to <file> with it'); process.exit(2); }
if (a.one && typeof a.to !== 'string') { console.error('--one (the buttons: one round of pictures, without the other half of the blink) is a look, not a line of the record: give --to <file> with it'); process.exit(2); }
const ctx = await openSite({ dist: !a.dev });
let fail = 0, pass = 0, none = 0, notCounted = 0;
try {
  for (const k of KINDS) {
    if (!only.includes(k)) continue;
    const file = path.join(ROOT, 'tools', `play-${k}.mjs`);
    if (!fs.existsSync(file)) { console.log(`-- ${k}: not written yet`); continue; }
    console.log(`-- ${k}${typeof a.tier === 'string' ? ' (' + a.tier + ')' : ''}`);
    const mod = await import(file);
    const out = await mod.run(ctx, { look: typeof a.look === 'string' ? a.look : undefined, shots: !!a.shots, noviews: !!a.noviews, seed: a.seed !== undefined ? Number(a.seed) : undefined, who: typeof a.who === 'string' ? a.who : undefined, side: typeof a.side === 'string' ? a.side : undefined, put: a.put !== undefined ? Number(a.put) : undefined, metres: a.metres !== undefined ? Number(a.metres) : undefined, jobs: a.jobs !== undefined ? Number(a.jobs) : undefined, shared: !!a.shared, wait: a.wait !== undefined ? Number(a.wait) : undefined, slow: typeof a.slow === 'string' ? a.slow : undefined, deep: !!a.deep, edge: !!a.edge, led: !!a.led, at: typeof a.at === 'string' ? a.at : undefined, turn: a.turn !== undefined ? String(a.turn) : undefined, tfrom: a.tfrom !== undefined ? Number(a.tfrom) : undefined, tstep: a.tstep !== undefined ? Number(a.tstep) : undefined, tfar: a.tfar !== undefined ? Number(a.tfar) : undefined, tonly: !!a.tonly, dark: !!a.dark, three: !!a.three, clock: typeof a.clock === 'string' ? a.clock : undefined, one: !!a.one, aim: typeof a.aim === 'string' ? a.aim : undefined });
    for (const l of out.lines) { if (l.result === 'PASS') pass++; else if (l.result === 'FAIL') fail++; else if (l.result === 'NOT COUNTED') notCounted++; else none++; }   // NOT COUNTED: a row the lead ruled out of the list's fails (mail 441); it is neither a pass nor a fail
    // `--to file`: a look that is not a line of the record (it is written to that file and out/play.json is left as it is)
    if (typeof a.to === 'string') { fs.writeFileSync(path.resolve(ROOT, a.to), JSON.stringify({ kind: k, commit, lines: out.lines, run: out.run }, null, 1) + '\n'); continue; }
    saveLines(k, out.lines, { ...out.run, commit, pass: out.lines.filter((l) => l.result === 'PASS').length, fail: out.lines.filter((l) => l.result === 'FAIL').length, notTested: out.lines.filter((l) => l.result === 'NOT TESTED').length, notCounted: out.lines.filter((l) => l.result === 'NOT COUNTED').length }, typeof a.who === 'string', (k === 'hidesee' || k === 'leaves') && typeof a.who === 'string' ? a.who.split(',') : null);
  }
} finally { await ctx.close(); }
console.log(`PLAY ${fail ? 'FAIL' : 'PASS'}: ${pass} pass, ${fail} fail${notCounted ? `, ${notCounted} not counted` : ''}${none ? `, ${none} not tested` : ''}`);
process.exit(fail ? 1 : 0);
