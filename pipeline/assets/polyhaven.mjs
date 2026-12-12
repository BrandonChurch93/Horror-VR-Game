// node pipeline/assets/polyhaven.mjs --res 2k --ids floor_tiles_06,marble_01
// Fetches free scanned materials from Poly Haven (CC0) into assets/src/materials/<id>/ and writes what it took,
// with sizes and hashes, to pipeline/assets/polyhaven.lock.json. The downloads themselves are not committed.
//
// node pipeline/assets/polyhaven.mjs --res 2k
// Without --ids: a fresh clone's way to get what the build draws. Fetches every material the lock file holds at
// that size from the addresses written there, checks each file's bytes and hash against the lock, prints one
// line a material and leaves the lock file as it is. A file that differs from the lock ends the run with exit 1.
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

if (!ids.length) {
  const held = Object.entries(lock).filter(([, e]) => e[res]);
  if (!held.length) {
    console.log(`nothing fetched: the lock file holds no material at ${res}. Name the materials with --ids a,b,c`);
    process.exit(1);
  }
  let wrong = 0;
  for (const [id, e] of held) {
    const dir = path.join(ROOT, 'assets/src/materials', id);
    fs.mkdirSync(dir, { recursive: true });
    const said = [];
    let bytes = 0, fetched = 0;
    for (const [short, f] of Object.entries(e[res])) {
      const out = path.join(dir, `${short}_${res}.${f.url.split('.').pop()}`);
      if (!fs.existsSync(out) || fs.statSync(out).size !== f.bytes) {
        const r = await fetch(f.url, { headers: UA });
        if (!r.ok) { said.push(`${short}: the address answers ${r.status}`); wrong++; continue; }
        fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
        fetched++;
      }
      const buf = fs.readFileSync(out);
      bytes += buf.length;
      if (buf.length !== f.bytes || crypto.createHash('sha256').update(buf).digest('hex') !== f.sha256) {
        said.push(`${short}: DIFFERS from the lock file`);
        wrong++;
      }
    }
    console.log(id, res, Object.keys(e[res]).join(' '), (bytes / 1e6).toFixed(1) + ' MB',
      `${fetched} fetched, ${Object.keys(e[res]).length - fetched} already here,`, said.length ? said.join('; ') : 'same as the lock file');
  }
  console.log(`${held.length} materials at ${res}; ${wrong ? wrong + ' files wrong' : 'every file is the one the lock file names'}`);
  process.exit(wrong ? 1 : 0);
}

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
