// npm run sound:clips
// Short offline renders of what matters most in the sound, for Brandon to judge by ear: the three warning musics from
// far to near, the three creatures passing, a hunt from its sting to the catch, a shatter and the Listener's answer,
// the kit's six sounds (the hour, the heart, breath, cloth, the catch hit), the title's music, one fault alarm with
// the doors open, through one shut fire door and through two, and the Listener's clicks with the guard's heart and fast
// breath (apart and together, and as a hunt from beyond the music gives them).
// The scripts are in tools/sound-clip-scripts.js; they go through the real sound core (src/audio/offline.js) in the
// test browser. Writes out/sound-clips/*.wav and out/sound-clips/clips.json. Not committed.
// The clips are .wav (16 bits, 48 kHz, two channels) and nothing else: MEASURED Dec 11, 2026, ffmpeg's AAC at 192k turned
// a scream whose highest sample was -3.9 dBFS into one that decodes to +2.4 dBFS and is cut flat at full scale. So each
// file is read back here as a player would decode it, and the tool fails if its highest sample is not the render's own
// or is over N.master.top.
//   --only 1,7     some clips only (numbered from 1)
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, args, ROOT } from './lib/harness.mjs';
import { N } from '../src/audio/numbers.js';

const a = args({}), only = typeof a.only === 'string' || typeof a.only === 'number' ? String(a.only).split(',').map(Number) : null;
const dir = path.join(ROOT, 'out/sound-clips'); fs.mkdirSync(dir, { recursive: true });
// a .wav file read back: its highest sample and its length (16-bit PCM, as written by tools/sound-clip-scripts.js)
function decoded(file) {
  const b = fs.readFileSync(file); let at = 12, fmt = null, data = null;
  while (at + 8 <= b.length) { const id = b.toString('latin1', at, at + 4), n = b.readUInt32LE(at + 4); if (id === 'fmt ') fmt = { ch: b.readUInt16LE(at + 10), rate: b.readUInt32LE(at + 12), bits: b.readUInt16LE(at + 22) }; if (id === 'data') { data = b.subarray(at + 8, at + 8 + n); break; } at += 8 + n + (n & 1); }
  if (!fmt || !data || fmt.bits !== 16) throw new Error('not a 16-bit .wav: ' + file);
  let top = 0; for (let i = 0; i + 1 < data.length; i += 2) { const v = Math.abs(data.readInt16LE(i)); if (v > top) top = v; }
  return { peak: top / 32768, seconds: data.length / 2 / fmt.ch / fmt.rate };
}
const bad = [];
const site = await serve(), browser = await launch(), page = await browser.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.route(site.url + '__sound**', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Horror VR Game: sound clips</title>' }));
await page.goto(site.url + '__sound');
const count = await page.evaluate(async () => (await import('/tools/sound-clip-scripts.js')).CLIPS.length);
const made = [];
for (let i = 0; i < count; i++) {
  if (only && !only.includes(i + 1)) continue;
  const c = await page.evaluate(async (k) => (await import('/tools/sound-clip-scripts.js')).clip(k), i);
  const wav = path.join(dir, c.name + '.wav'); fs.writeFileSync(wav, Buffer.from(c.wav, 'base64')); delete c.wav;
  const file = wav, back = decoded(wav); fs.rmSync(path.join(dir, c.name + '.m4a'), { force: true });      // an older make of the same clip
  c.decoded = { peak: +back.peak.toFixed(4), dB: +(20 * Math.log10(Math.max(back.peak, 1e-10))).toFixed(2), seconds: +back.seconds.toFixed(3) };
  const want = 10 ** (c.mix.peak / 20);
  if (back.peak > N.master.top + 1e-3 || Math.abs(back.peak - want) > 0.02 * want + 1e-4) bad.push(`${c.name}: decodes to a highest sample of ${c.decoded.peak}, the render's was ${want.toFixed(4)} and the master's top is ${N.master.top}`);
  c.file = path.relative(ROOT, file); c.bytes = fs.statSync(file).size;
  made.push(c);
  console.log(`${i + 1}. ${path.basename(file)}\n   ${c.about}\n   ${c.seconds} s, ${Math.round(c.bytes / 1024)} KB; mix ${c.mix.level} dBFS (highest sample ${c.mix.peak} dBFS in the render, ${c.decoded.dB} dBFS in the file as read back); music ${c.music.level}, effects ${c.effects.level}, creatures ${c.creatures.level}; left ear ${c.left}, right ear ${c.right}; ${c.facts.dropped} dropped, ${c.facts.missing.length} cues missing\n   each second, dBFS: ${c.eachSecond.join(' ')}`
    + (c.parts.length ? `\n   by part: ${c.parts.map((q) => `${q.from} to ${q.to} s, ${q.words}: the alarm alone ${q.alone} dBFS, the room's tone alone ${q.tone} dBFS, both as in the clip ${q.mix} dBFS`).join('; ')}` : ''));
}
fs.writeFileSync(path.join(dir, 'clips.json'), JSON.stringify({ errors, bad, clips: made }, null, 1));
console.log(`\nsound:clips: ${made.length} clips in out/sound-clips/${errors.length ? '; PAGE ERRORS: ' + errors.slice(0, 3).join(' | ') : ', no page error'}. ${bad.length ? ' FAILED: ' + bad.join(' | ') + '.' : ` No file's highest sample is over ${N.master.top} (${(20 * Math.log10(N.master.top)).toFixed(1)} dBFS), and each is its render's own.`} These are stand-ins made in code; nobody has heard them.`);
await browser.close(); await site.close();
process.exit(errors.length || bad.length ? 1 : 0);
