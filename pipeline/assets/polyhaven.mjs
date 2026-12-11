// node pipeline/assets/polyhaven.mjs --res 2k --ids floor_tiles_06,marble_01
// Fetches free scanned materials from Poly Haven (CC0) into assets/src/materials/<id>/ and writes what it took,
// with sizes and hashes, to pipeline/assets/polyhaven.lock.json. The downloads themselves are not committed.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const a = Object.fromEntries(process.argv.slice(2).reduce((o, v, i, all) => (v.startsWith('--') ? [...o, [v.slice(2), all[i + 1]]] : o), []));
const res = a.res ?? '2k';
const ids = String(a.ids ?? '').split(',').filter(Boolean);
const MAPS = { Diffuse: 'diff', nor_gl: 'nor', arm: 'arm', Rough: 'rough', AO: 'ao', Displacement: 'disp' };
const UA = { 'User-Agent': 'horror-vr-game-build (github.com/BrandonChurch93/Horror-VR-Game)' };
const lockFile = path.join(ROOT, 'pipeline/assets/polyhaven.lock.json');
const lock = fs.existsSync(lockFile) ? JSON.parse(fs.readFileSync(lockFile, 'utf8')) : {};

for (const id of ids) {
  const files = await (await fetch(`https://api.polyhaven.com/files/${id}`, { headers: UA })).json();
  const dir = path.join(ROOT, 'assets/src/materials', id);
  fs.mkdirSync(dir, { recursive: true });
  const took = {};
  for (const [key, short] of Object.entries(MAPS)) {
    const f = files[key]?.[res]?.jpg ?? files[key]?.[res]?.png;
    if (!f) continue;
    if (short === 'rough' && files.arm?.[res]) continue; // already inside the packed map
    if (short === 'ao' && files.arm?.[res]) continue;
    const ext = f.url.split('.').pop();
    const out = path.join(dir, `${short}_${res}.${ext}`);
    if (!fs.existsSync(out) || fs.statSync(out).size !== f.size) {
      const buf = Buffer.from(await (await fetch(f.url, { headers: UA })).arrayBuffer());
      fs.writeFileSync(out, buf);
    }
    const buf = fs.readFileSync(out);
    took[short] = { url: f.url, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex') };
  }
  lock[id] = { ...(lock[id] ?? {}), [res]: took, page: `https://polyhaven.com/a/${id}`, licence: 'CC0' };
  console.log(id, res, Object.keys(took).join(' '), (Object.values(took).reduce((s, t) => s + t.bytes, 0) / 1e6).toFixed(1) + ' MB');
}
fs.writeFileSync(lockFile, JSON.stringify(lock, null, 1));
