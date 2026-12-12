// npm run sound:keep -- <file> ...
// Turns a bought take into kept takes: brings any sound file ffmpeg can read to a 48000 Hz .wav, cuts a strip into its
// single sounds, and names each by its cue, in src/audio/kept/ (see the README there). CALLS NOTHING: no key is read,
// nothing is fetched, no credit is spent. It reads a file that is already on the disk, and ffmpeg does the decoding.
// Nobody here can hear: the tool says what it MEASURED (where each sound starts and ends, its highest sample, its
// length beside its stand-in's) and how a take sounds stays UNKNOWN until Brandon has heard it.
//
//   <file>                      with nothing else: lists the single sounds found in the file and writes nothing
//   --cue knock.N9              the whole file (or the part --from 1.2 --to 2.7, in seconds) becomes this cue
//   --cue knock.N5,knock.N9     ... the same sound under each of these names
//   --cues a,b,-,c              the file is a strip: its single sounds, in order, become these cues ('-' leaves one
//                               out; a+b gives one sound to two cues). As many names as sounds found, or nothing is written
//   --quiet 40                  dB under the file's highest sample that counts as silence between two sounds
//   --gap 0.15                  s of silence that parts two sounds
//   --ring 60                   dB under the file's highest sample down to which a sound's ringing on is kept
//   --lead 0.005 --tail 0.05    s kept before a sound's start and after its end
//   --fade 0.003,0.03           s faded in at the cut's start and out at its end (0,0: none; a loop gets none)
//   --cross 0.3                 for a loop whose end does not meet its start: the ends are crossed over this long
//   --take noise.wood           the planned take (src/audio/takes.js) this file is, for the recipe; found by the cue if not given
//   --out <folder>              where to write (as given: src/audio/kept/)
//   --dry                       say what would be written and write nothing
//   --self                      the tool's own check: a strip is made of three stand-ins, turned into an .mp3 at 44100 Hz,
//                               cut and named again in a folder of the system's own; says PASS or FAIL per line
// Beside each .wav it writes <cue>.recipe.md: the tool, the input (its name, size and SHA-256), the exact commands, what
// was cut and what was measured, and the planned take's exact prompt. The ledger line of the call is the lead's.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { makeBank } from '../src/audio/bank.js';
import { readWav, writeWav } from '../src/audio/wav.js';
import { TAKES } from '../src/audio/takes.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RATE = 48000, TOP = 0.891;        // the bank's rate; the highest sample of a written file (1 dB under full scale: the bank sets the level, the file only has to use its 16 bits)
const argv = process.argv.slice(2), opt = {}, files = [];
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) { files.push(argv[i]); continue; }
  const k = argv[i].slice(2); opt[k] = ['dry', 'self'].includes(k) ? true : argv[++i];
}
const num = (k, d) => { if (opt[k] === undefined) return d; const v = Number(opt[k]); if (!Number.isFinite(v)) stop(`--${k} wants a number, got "${opt[k]}"`); return v; };
function stop(why) { console.error(`sound:keep: ${why}`); process.exit(1); }
const dB = (v) => (v > 0 ? +(20 * Math.log10(v)).toFixed(1) : -200);
const sec = (frames) => +(frames / RATE).toFixed(3);
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/showcase.json'), 'utf8'));
const MAX_MB = cfg.repo?.maxFileMb ?? 50;

// ---- reading: any file ffmpeg reads, brought to 48000 Hz floats of one or two channels
function probe(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=codec_name,sample_rate,channels,duration', '-of', 'json', file], { encoding: 'utf8' });
  if (r.error) stop('ffprobe is not there (it comes with ffmpeg)');
  const s = r.status === 0 ? JSON.parse(r.stdout).streams?.[0] : null;
  if (!s) stop(`ffprobe finds no sound in ${file}: ${String(r.stderr).trim().split('\n').pop() ?? ''}`);
  return { codec: s.codec_name, rate: Number(s.sample_rate), channels: Number(s.channels), seconds: Number(s.duration) };
}
function decode(file) {
  const was = probe(file), channels = Math.min(2, was.channels);
  const args = ['-v', 'error', '-i', file, '-map', 'a:0', '-f', 'f32le', '-acodec', 'pcm_f32le', '-ar', String(RATE), '-ac', String(channels), '-'];
  const r = spawnSync('ffmpeg', args, { maxBuffer: 1 << 30 });
  if (r.error || r.status !== 0) stop(`ffmpeg could not read ${file}: ${String(r.stderr ?? r.error).trim().split('\n').pop()}`);
  const all = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, Math.floor(r.stdout.byteLength / 4)), n = Math.floor(all.length / channels), ch = [];
  for (let c = 0; c < channels; c++) { const x = new Float32Array(n); for (let i = 0; i < n; i++) x[i] = all[i * channels + c]; ch.push(x); }
  const bytes = fs.readFileSync(file);
  return { file, was, ch, n, command: `ffmpeg ${args.map((a) => (a === file ? JSON.stringify(path.basename(file)) : a)).join(' ')}`, size: bytes.length, sha: crypto.createHash('sha256').update(bytes).digest('hex') };
}
const peakOf = (ch, a = 0, b = ch[0].length) => { let p = 0; for (const x of ch) for (let i = a; i < b; i++) { const v = x[i] < 0 ? -x[i] : x[i]; if (v > p) p = v; } return p; };
const rmsOf = (ch, a = 0, b = ch[0].length) => { let s = 0; for (const x of ch) for (let i = a; i < b; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, ch.length * (b - a))); };

// ---- a strip's single sounds: the runs that rise above `quiet` dB under the highest sample, parted by `gap` s of silence
function sounds(ch, { quiet, gap, lead, tail, ring }) {
  const n = ch[0].length, win = Math.round(RATE / 100), top = peakOf(ch), floor = top * 10 ** (-quiet / 20), low = top * 10 ** (-ring / 20), runs = [];
  if (!(top > 0)) return [];
  let cur = null;
  for (let w = 0; w * win < n; w++) {
    const a = w * win, b = Math.min(n, a + win);
    if (peakOf(ch, a, b) > floor) { if (cur && a - cur.b <= gap * RATE) cur.b = b; else { cur = { a, b }; runs.push(cur); } }
  }
  // a sound rings on under `quiet`: it is kept until it has fallen `ring` dB under the highest sample, or the next sound starts
  for (let k = 0; k < runs.length; k++) {
    const until = k + 1 < runs.length ? runs[k + 1].a - Math.round(lead * RATE) : n; let b = runs[k].b;
    for (let a = runs[k].b; a < until; a += win) if (peakOf(ch, a, Math.min(until, a + win)) > low) b = Math.min(until, a + win);
    runs[k].end = b;
  }
  return runs.map((r, k) => {
    const a = Math.max(k ? runs[k - 1].end : 0, r.a - Math.round(lead * RATE)), b = Math.min(k + 1 < runs.length ? runs[k + 1].a - Math.round(lead * RATE) : n, r.end + Math.round(tail * RATE));
    return { a, b, from: sec(a), to: sec(b), seconds: sec(b - a), peak: dB(peakOf(ch, a, b)) };
  });
}

// ---- one cut: its span, its fades (or a loop's ends crossed over), brought to TOP
function cut(ch, a, b, { fadeIn, fadeOut, cross }) {
  let out = ch.map((x) => Float32Array.from(x.subarray(a, b)));
  const n = out[0].length, did = [];
  if (cross > 0) {
    // the last `cross` s are laid under the first `cross` s, the one going as the other comes (their powers add up to one), and cut off
    const k = Math.min(Math.round(cross * RATE), Math.floor(n / 2)), m = n - k;
    out = out.map((x) => { const y = new Float32Array(m); for (let i = 0; i < m; i++) { if (i < k) { const t = (i + 0.5) / k; y[i] = x[i] * Math.sin(t * Math.PI / 2) + x[m + i] * Math.cos(t * Math.PI / 2); } else y[i] = x[i]; } return y; });
    did.push(`its ends crossed over ${sec(k)} s (the last ${sec(k)} s laid under the first; ${sec(k)} s shorter)`);
  } else {
    const fi = Math.min(Math.round(fadeIn * RATE), Math.floor(n / 2)), fo = Math.min(Math.round(fadeOut * RATE), Math.floor(n / 2));
    for (const x of out) { for (let i = 0; i < fi; i++) x[i] *= i / fi; for (let i = 0; i < fo; i++) x[n - 1 - i] *= i / fo; }
    if (fi || fo) did.push(`faded in over ${sec(fi)} s and out over ${sec(fo)} s`);
  }
  const p = peakOf(out), g = p > 0 ? TOP / p : 0;
  for (const x of out) for (let i = 0; i < x.length; i++) x[i] *= g;
  did.push(`brought to a highest sample of ${TOP} (times ${g.toPrecision(4)}; the bank sets the cue's level, see the README here)`);
  return { ch: out, did, gain: g, peakWas: dB(p) };
}

// ---- writing: the .wav, read back by the bank as the game reads it, and its recipe
const bank = makeBank();
const hits = (p, name) => (p.endsWith('*') ? name.startsWith(p.slice(0, -1)) : p === name);
function planned(cue) { if (opt.take) return TAKES.filter((t) => t.id === opt.take); return TAKES.filter((t) => t.replaces.some((p) => hits(p, cue))); }
function keepAs(names, src, a, b, o, outDir, said) {
  for (const cue of names) if (!bank.has(cue)) stop(`"${cue}" is no cue of the bank (the names are in src/audio/CUES.md)`);
  const loop = !!bank.stand(names[0]).loop;
  const c = cut(src.ch, a, b, { ...o, fadeIn: loop ? 0 : o.fadeIn, fadeOut: loop ? 0 : o.fadeOut, cross: loop ? o.cross : 0 });
  const bytes = writeWav(c.ch, RATE), n = c.ch[0].length, rows = [];
  // a loop: what the ear gets where its end meets its start, in numbers
  const seam = loop && n > 2 ? { jump: Math.max(...c.ch.map((x) => Math.abs(x[0] - x[n - 1]))), step: Math.max(...c.ch.map((x) => { let m = 0; for (let i = 1; i < n; i++) m = Math.max(m, Math.abs(x[i] - x[i - 1])); return m; })), head: dB(rmsOf(c.ch, 0, Math.min(n, RATE / 10))), foot: dB(rmsOf(c.ch, Math.max(0, n - RATE / 10), n)) } : null;
  for (const cue of names) {
    const stand = bank.stand(cue), took = bank.keep(cue, bytes), file = path.join(outDir, `${cue}.wav`);
    const row = { cue, file: path.relative(ROOT, file), ok: took.ok, why: took.why ?? null, seconds: sec(n), standIn: +stand.seconds.toFixed(3), loop: !!stand.loop, channels: c.ch.length, standInChannels: stand.ch.length, bytes: bytes.length, from: sec(a), to: sec(b), peakWas: c.peakWas, seam };
    if (bytes.length > MAX_MB * 1e6) { row.ok = false; row.why = `the file would have ${(bytes.length / 1e6).toFixed(1)} MB; no file over ${MAX_MB} MB goes into the repo`; }
    if (row.ok && !opt.dry) {
      fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(file, bytes);
      const back = readWav(fs.readFileSync(file)); row.readBack = back.ch.length === c.ch.length && back.ch[0].length === n && back.rate === RATE;
      fs.writeFileSync(path.join(outDir, `${cue}.recipe.md`), recipe(cue, src, row, c, o, said));
    }
    rows.push(row);
  }
  return rows;
}
function recipe(cue, src, row, c, o, said) {
  const takes = planned(cue), L = [];
  L.push(`# Recipe: \`${cue}.wav\``, '');
  L.push(`A kept take of Horror VR Game: it plays where the cue \`${cue}\` plays, in the place of its stand-in made in code (\`../CUES.md\`).`, '');
  L.push('## Where it comes from', '');
  if (takes.length === 1) L.push(`The planned take \`${takes[0].id}\` (\`../takes.js\`, number ${takes[0].n}): ${takes[0].kind}, ${takes[0].kind === 'speech' ? `${takes[0].chars} characters` : `${takes[0].seconds} s`}${takes[0].loop ? ', asked to loop' : ''}. Its exact prompt:`, '', `> ${takes[0].prompt}`, '');
  else L.push(takes.length ? `One of the planned takes ${takes.map((t) => `\`${t.id}\``).join(', ')} (\`../takes.js\`); which one was not said to the tool (\`--take\`).` : 'No planned take of `../takes.js` names this cue, and none was said to the tool (`--take`).', '');
  L.push('The call that made the file (its day, its model and settings, what the account charged) is the ledger\'s: one line a call under "Sound" in `kit/PROGRESS.md`, written by the lead. This tool calls nothing.', '');
  L.push('## The file that was given', '');
  L.push(`- name: \`${path.basename(src.file)}\`; ${src.size} bytes; SHA-256 \`${src.sha}\``);
  L.push(`- as ffprobe reads it: ${src.was.codec}, ${src.was.rate} Hz, ${src.was.channels} channel${src.was.channels === 1 ? '' : 's'}, ${Number.isFinite(src.was.seconds) ? `${+src.was.seconds.toFixed(3)} s` : 'length not stated'}`, '');
  L.push('## What was done', '');
  L.push(`1. The tool: \`tools/sound-keep.mjs\`, run as \`npm run sound:keep -- ${said}\`.`);
  L.push(`2. Read by ffmpeg and brought to ${RATE} Hz floats: \`${src.command}\`.`);
  L.push(`3. Cut: from ${row.from} s to ${row.to} s of it${o.strip ? ` (sound ${o.strip} of the ${o.found} found in the strip: silence is ${o.quiet} dB under the file's highest sample, ${o.gap} s of it part two sounds, a sound's ringing on is kept down to ${o.ring} dB under, ${o.lead} s kept ahead and ${o.tail} s after)` : ''}.`);
  c.did.forEach((d, i) => L.push(`${4 + i}. ${d[0].toUpperCase()}${d.slice(1)}.`));
  L.push(`${4 + c.did.length}. Written as a .wav of 16 bits, ${RATE} Hz, ${row.channels} channel${row.channels === 1 ? '' : 's'}, by \`src/audio/wav.js\`.`, '');
  L.push('## MEASURED', '');
  L.push(`- length ${row.seconds} s (its stand-in: ${row.standIn} s); ${row.channels} channel${row.channels === 1 ? '' : 's'} (its stand-in: ${row.standInChannels}); ${row.bytes} bytes`);
  L.push(`- highest sample of the cut before it was brought up: ${row.peakWas} dBFS`);
  if (row.seam) L.push(`- a loop. Where its end meets its start the sample jumps by ${row.seam.jump.toFixed(4)}; the largest jump between two samples anywhere in it is ${row.seam.step.toFixed(4)}; its first tenth of a second is at ${row.seam.head} dBFS, its last at ${row.seam.foot} dBFS`);
  L.push('- read back by the bank as the game reads it (`src/audio/bank.js`, `keep`): taken', '');
  L.push('## UNKNOWN', '', 'How it sounds. Nobody who made this file can hear: Brandon judges every kept take by ear.', '');
  return L.join('\n');
}

// ---- the work
function run(file, o, outDir, said) {
  if (!fs.existsSync(file)) stop(`there is no file ${file}`);
  const src = decode(file), lines = [];
  lines.push(`${path.basename(file)}: ${src.was.codec}, ${src.was.rate} Hz, ${src.was.channels} channel${src.was.channels === 1 ? '' : 's'}; read as ${sec(src.n)} s at ${RATE} Hz, ${src.ch.length} channel${src.ch.length === 1 ? '' : 's'}, highest sample ${dB(peakOf(src.ch))} dBFS`);
  if (!(peakOf(src.ch) > 0)) stop('the file is silent');
  let rows = [];
  if (o.cue) {
    const a = Math.max(0, Math.round((o.from ?? 0) * RATE)), b = Math.min(src.n, o.to === undefined ? src.n : Math.round(o.to * RATE));
    if (!(b > a)) stop(`nothing lies between ${o.from ?? 0} s and ${o.to} s of the file`);
    rows = keepAs(o.cue.split(','), src, a, b, o, outDir, said);
  } else {
    const found = sounds(src.ch, o);
    lines.push(`${found.length} single sound${found.length === 1 ? '' : 's'} found (silence: ${o.quiet} dB under the highest sample; ${o.gap} s of it part two sounds; a sound's ringing on is kept down to ${o.ring} dB under):`);
    found.forEach((s, k) => lines.push(`  ${k + 1}. ${s.from} s to ${s.to} s (${s.seconds} s), highest sample ${s.peak} dBFS`));
    if (o.cues) {
      const names = o.cues.split(',');
      if (names.length !== found.length) { lines.push(`sound:keep: ${names.length} names were given for ${found.length} sounds: nothing is written. Change --quiet or --gap, or give the spans by hand (--cue with --from and --to).`); return { lines, rows, found, ok: false }; }
      names.forEach((name, k) => { if (name !== '-') rows.push(...keepAs(name.split('+'), src, found[k].a, found[k].b, { ...o, strip: k + 1, found: found.length }, outDir, said)); });
    } else { lines.push('Nothing is written: name them with --cues, or one span with --cue.'); return { lines, rows, found, ok: true }; }
  }
  for (const r of rows) lines.push(`${r.ok ? (opt.dry ? 'WOULD KEEP' : 'KEPT') : 'REFUSED'}  ${r.cue}: ${r.from} s to ${r.to} s of the file, ${r.seconds} s (its stand-in: ${r.standIn} s${r.loop ? ', a loop' : ''}), ${r.channels} channel${r.channels === 1 ? '' : 's'} (its stand-in: ${r.standInChannels})${r.ok ? `, ${opt.dry ? 'not written' : r.file}` : `: ${r.why}`}`
    + (r.seam ? `; where the loop's end meets its start the sample jumps by ${r.seam.jump.toFixed(4)} (the largest jump anywhere in it: ${r.seam.step.toFixed(4)})` : ''));
  return { lines, rows, ok: rows.length > 0 && rows.every((r) => r.ok) };
}
const options = () => {
  const [fi, fo] = String(opt.fade ?? '0.003,0.03').split(',').map(Number);
  if (!Number.isFinite(fi) || !Number.isFinite(fo)) stop('--fade wants two numbers, as in 0.003,0.03');
  return { cue: opt.cue, cues: opt.cues, from: opt.from === undefined ? undefined : num('from'), to: opt.to === undefined ? undefined : num('to'), quiet: num('quiet', 40), ring: num('ring', 60), gap: num('gap', 0.15), lead: num('lead', 0.005), tail: num('tail', 0.05), fadeIn: fi, fadeOut: fo, cross: num('cross', 0) };
};

// ---- the tool's own check: nothing of it is written into the repo
function self() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sound-keep-')), out = path.join(dir, 'kept'), lines = [];
  const say = (ok, name, detail) => { lines.push({ ok, name }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}\n      ${detail}`); };
  try {
    // a strip: three stand-in hits, a second of silence ahead, 0.6 s between them, one channel, at half of full scale
    const cues = ['knock.N9', 'hand.flashlight.on', 'knock.N3'], parts = cues.map((c) => bank.stand(c).ch[0]), gapN = Math.round(0.6 * RATE), at = [];
    let n = RATE; for (const p of parts) { at.push(n); n += p.length + gapN; }
    const strip = new Float32Array(n); parts.forEach((p, k) => { const g = 0.5 / Math.max(1e-9, peakOf([p])); for (let i = 0; i < p.length; i++) strip[at[k] + i] = p[i] * g; });
    const wav = path.join(dir, 'strip.wav'), mp3 = path.join(dir, 'strip.mp3');
    fs.writeFileSync(wav, writeWav([strip], RATE));
    const f = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', wav, '-ar', '44100', '-b:a', '192k', mp3], { encoding: 'utf8' });
    if (f.error || f.status !== 0) { say(false, 'ffmpeg is there and writes an .mp3', String(f.stderr ?? f.error).trim()); return lines; }
    const o = { ...options(), cue: undefined, cues: cues.join(',') }, r = run(mp3, o, out, `${JSON.stringify('strip.mp3')} --cues ${cues.join(',')}`);
    const found = r.found ?? [], rows = r.rows;
    // an .mp3 comes back a little later than it went in (its coder's own delay): starts are held to 0.06 s, lengths to 0.12 s
    // and what is cut off a sound's end has to be its last, quietest ringing: at least 54 dB under its highest sample (the
    // tool cuts at 60 dB under, as it finds the sound in the .mp3)
    const where = rows.map((x, k) => { const p = parts[k], cutAt = Math.min(p.length, Math.max(0, Math.round(x.to * RATE) - at[k])); return { cue: x.cue, start: x.from, wanted: sec(at[k]), seconds: x.seconds, standIn: sec(p.length), lost: cutAt < p.length ? +(dB(peakOf([p])) - dB(peakOf([p], cutAt))).toFixed(1) : null }; });
    say(rows.length === 3 && where.every((w) => Math.abs(w.start - w.wanted) < 0.06 && w.seconds < w.standIn + 0.12 && (w.lost === null || w.lost >= 54)), 'a strip of three sounds, given as an .mp3 at 44100 Hz, is cut into its three sounds where they lie',
      where.map((w) => `${w.cue}: found from ${w.start} s (laid at ${w.wanted} s), ${w.seconds} s long (laid ${w.standIn} s long; ${w.lost === null ? 'nothing of it is cut off' : `what is cut off its end is ${w.lost} dB under its highest sample`})`).join('; ') || r.lines.join(' | '));
    const files = rows.map((x) => path.join(out, `${x.cue}.wav`)), read = files.map((p) => (fs.existsSync(p) ? readWav(fs.readFileSync(p)) : null));
    say(rows.length === 3 && rows.every((x) => x.ok && x.readBack) && read.every((w) => w && w.rate === RATE && Math.abs(peakOf(w.ch) - TOP) < 1e-3), 'each is written as a 48000 Hz .wav named by its cue, with its highest sample at 0.891, and the bank takes it',
      rows.map((x, k) => `${x.cue}.wav: ${read[k] ? `${read[k].rate} Hz, ${read[k].bits} bits, highest sample ${peakOf(read[k].ch).toFixed(3)}` : 'not written'}, the bank: ${x.ok ? 'taken' : x.why}`).join('; '));
    // what was cut is what was laid: each cut against its stand-in, slid to where they agree best
    const like = rows.map((x, k) => {
      const y = read[k]?.ch[0], p = parts[k]; if (!y) return { cue: x.cue, r: 0 };
      let best = -2; for (let d = -3600; d <= 3600; d += 8) { let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < p.length; i += 4) { const v = y[i + d] ?? 0; sxy += v * p[i]; sx += v * v; sy += p[i] * p[i]; } const q = sxy / Math.sqrt(sx * sy || 1); if (q > best) best = q; }
      return { cue: x.cue, r: +best.toFixed(3) };
    });
    say(like.every((l) => l.r > 0.9), 'what was cut is the sound that was laid there', like.map((l) => `${l.cue}: alike to ${l.r} (1 is the same; the .mp3 loses a little)`).join('; '));
    const rec = rows.map((x) => path.join(out, `${x.cue}.recipe.md`)).map((p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''));
    say(rec.every((t, k) => t.includes(`\`${cues[k]}.wav\``) && t.includes('SHA-256') && t.includes('ffmpeg -v error -i "strip.mp3"') && /Its exact prompt:\n\n> \S/.test(t) && t.includes('UNKNOWN')), 'each has its recipe beside it: the input and its SHA-256, the commands, the cut, the planned take\'s prompt',
      rec.map((t, k) => `${cues[k]}.recipe.md: ${t.split('\n').length} lines`).join('; '));
    // one sound under two names, a span given by hand, a loop with its ends crossed over, and what is refused
    const two = run(wav, { ...options(), cue: 'knock.N5,knock.N13', from: sec(at[0]) - 0.005, to: sec(at[0] + parts[0].length) + 0.05 }, out, 'x');
    say(two.rows.length === 2 && two.rows.every((x) => x.ok), 'a span given by hand becomes one sound under two names', two.rows.map((x) => `${x.cue}: ${x.seconds} s, ${x.ok ? 'taken' : x.why}`).join('; '));
    const bed = bank.stand('bed.hall'), bedWav = path.join(dir, 'bed.wav'); fs.writeFileSync(bedWav, writeWav(bed.ch.map((x) => x.subarray(Math.round(0.37 * RATE))), RATE));
    const plain = run(bedWav, { ...options(), cue: 'bed.hall' }, path.join(dir, 'plain'), 'x').rows[0], crossed = run(bedWav, { ...options(), cue: 'bed.hall', cross: 0.3 }, out, 'x').rows[0];
    say(!!plain?.seam && !!crossed?.seam && crossed.ok && crossed.seam.jump <= crossed.seam.step && plain.seam.jump > crossed.seam.jump && Math.abs(plain.seconds - crossed.seconds - 0.3) < 1e-3, 'a loop whose end does not meet its start: with its ends crossed over, the jump there is no larger than between any two samples of it',
      `the room tone of the hall with its first 0.37 s cut off, so that its end no longer meets its start: as it is, the sample jumps by ${plain?.seam?.jump.toFixed(4)} there (the largest jump anywhere in it ${plain?.seam?.step.toFixed(4)}); crossed over 0.3 s, by ${crossed?.seam?.jump.toFixed(4)} (anywhere ${crossed?.seam?.step.toFixed(4)}), ${crossed?.seconds} s long for ${plain?.seconds} s`);
    const silent = path.join(dir, 'silent.wav'); fs.writeFileSync(silent, writeWav([new Float32Array(RATE)], RATE));
    const no = [['a name that is no cue', ['--cue', 'no.such.cue', wav]], ['an echo', ['--cue', 'echo.long', wav]], ['a silent file', ['--cue', 'knock.N9', silent]], ['a file that is no sound', ['--cue', 'knock.N9', fileURLToPath(import.meta.url)]], ['two names for three sounds', ['--cues', 'knock.N9,knock.N3', mp3]]]
      .map(([what, args]) => { const r2 = spawnSync(process.execPath, [fileURLToPath(import.meta.url), ...args, '--out', path.join(dir, 'no')], { encoding: 'utf8' }); return { what, status: r2.status, said: (r2.stderr.trim() || r2.stdout.trim()).split('\n').pop().slice(0, 160) }; });
    say(no.every((x) => x.status === 1) && !fs.existsSync(path.join(dir, 'no')), 'what cannot be a kept take is refused, with its reason, and nothing is written', no.map((x) => `${x.what}: "${x.said}"`).join('; '));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  return lines;
}

if (opt.self) {
  const lines = self(), bad = lines.filter((l) => !l.ok).length;
  console.log(`\nsound:keep ${bad ? 'FAIL' : 'PASS'}: ${lines.length - bad} of ${lines.length} lines pass. Nothing was written into the repo, nothing was called, nothing here was heard by anyone.`);
  process.exit(bad ? 1 : 0);
}
if (files.length !== 1) stop('give one sound file (see the head of tools/sound-keep.mjs for the rest)');
if (opt.cue && opt.cues) stop('--cue names one sound, --cues a strip\'s sounds: give one of the two');
const outDir = path.resolve(opt.out ?? path.join(ROOT, 'src/audio/kept'));
const r = run(path.resolve(files[0]), options(), outDir, argv.map((x) => (x === files[0] ? JSON.stringify(path.basename(x)) : x)).join(' '));
console.log(r.lines.join('\n'));
if (r.rows.length && !opt.dry && r.rows.some((x) => x.ok)) console.log('Each kept take has its recipe beside it. How any of them sounds: UNKNOWN until Brandon has heard it.');
process.exit(r.ok ? 0 : 1);
