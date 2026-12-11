// npm run sound:clips
// Short offline renders of what matters most in the sound, for Brandon to judge by ear: the three warning musics from
// far to near, the three creatures passing, a hunt from its sting to the catch, a shatter and the Listener's answer.
// The scripts are in tools/sound-clip-scripts.js; they go through the real sound core (src/audio/offline.js) in the
// test browser. Writes out/sound-clips/*.m4a (or .wav without ffmpeg) and out/sound-clips/clips.json. Not committed.
//   --only 1,7     some clips only (numbered from 1)      --wav     keep the .wav files too
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { serve, launch, args, ROOT } from './lib/harness.mjs';

const a = args({}), only = typeof a.only === 'string' || typeof a.only === 'number' ? String(a.only).split(',').map(Number) : null;
const dir = path.join(ROOT, 'out/sound-clips'); fs.mkdirSync(dir, { recursive: true });
const ffmpeg = spawnSync('ffmpeg', ['-version']).status === 0;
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
  let file = wav;
  if (ffmpeg) {
    const m4a = path.join(dir, c.name + '.m4a');
    const run = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', m4a]);
    if (run.status === 0) { file = m4a; if (!a.wav) fs.rmSync(wav); } else console.log('ffmpeg failed, the .wav is kept: ' + String(run.stderr).slice(0, 300));
  }
  c.file = path.relative(ROOT, file); c.bytes = fs.statSync(file).size;
  made.push(c);
  console.log(`${i + 1}. ${path.basename(file)}\n   ${c.about}\n   ${c.seconds} s, ${Math.round(c.bytes / 1024)} KB; mix ${c.mix.level} dBFS (highest sample ${c.mix.peak}); music ${c.music.level}, effects ${c.effects.level}, creatures ${c.creatures.level}; left ear ${c.left}, right ear ${c.right}; ${c.facts.dropped} dropped, ${c.facts.missing.length} cues missing\n   each second, dBFS: ${c.eachSecond.join(' ')}`);
}
fs.writeFileSync(path.join(dir, 'clips.json'), JSON.stringify({ ffmpeg, errors, clips: made }, null, 1));
console.log(`\nsound:clips: ${made.length} clips in out/sound-clips/${errors.length ? '; PAGE ERRORS: ' + errors.slice(0, 3).join(' | ') : ', no page error'}. These are stand-ins made in code; nobody has heard them.`);
await browser.close(); await site.close();
process.exit(errors.length ? 1 : 0);
