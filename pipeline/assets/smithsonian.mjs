// node pipeline/assets/smithsonian.mjs [--ids mammoth]
// Fetches the scans listed in pipeline/assets/skeleton.json from the Smithsonian's own address into
// assets/src/statues/<id>.glb and checks each against the size the source states and against the SHA-256 locked in
// that list. The source states no hash, so the first fetch locks it: the hash of the file that came, with the size the
// source states, is written into the list once. After that a file that differs is refused and deleted.
// The downloads themselves are not committed. Every file is listed in ASSETS.md.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const a = Object.fromEntries(process.argv.slice(2).reduce((o, v, i, all) => (v.startsWith('--') ? [...o, [v.slice(2), all[i + 1]]] : o), []));
const want = a.ids ? new Set(String(a.ids).split(',')) : null;
const UA = { 'User-Agent': `HorrorVRGameBuild/0.1 (https://github.com/BrandonChurch93/Horror-VR-Game) node/${process.versions.node}` };
const listPath = path.join(ROOT, 'pipeline/assets/skeleton.json');
const list = JSON.parse(fs.readFileSync(listPath, 'utf8'));
const dir = path.join(ROOT, 'assets/src/statues');
fs.mkdirSync(dir, { recursive: true });

const sha256 = (file) => new Promise((ok, no) => {
  const h = crypto.createHash('sha256');
  fs.createReadStream(file).on('data', (d) => h.update(d)).on('end', () => ok(h.digest('hex'))).on('error', no);
});

let bad = 0, locked = 0;
for (const it of list.items) {
  if (want && !want.has(it.id)) continue;
  if (!it.url.startsWith('https://3d-api.si.edu/content/document/3d_package:' + it.package + '/')) { console.log(`FAIL  ${it.id}  the address is not the Smithsonian's own for package ${it.package}`); bad++; continue; }
  const out = path.join(dir, `${it.id}.glb`);
  let fetched = false;
  if (!fs.existsSync(out) || fs.statSync(out).size !== it.bytes) {
    const t0 = Date.now();
    const res = await fetch(it.url, { headers: UA });
    if (!res.ok) { console.log(`FAIL  ${it.id}  HTTP ${res.status}`); bad++; continue; }
    await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(out + '.part'));
    fs.renameSync(out + '.part', out);
    fetched = true;
    console.log(`fetched ${it.id}  ${fs.statSync(out).size} bytes in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  }
  const size = fs.statSync(out).size, hash = await sha256(out);
  if (size !== it.bytes) { console.log(`FAIL  ${it.id}  ${size} bytes, the source states ${it.bytes}`); fs.unlinkSync(out); bad++; continue; }
  if (!it.sha256) { it.sha256 = hash; locked++; console.log(`LOCKED ${it.id}  sha256 ${hash} (first fetch)`); }
  else if (hash !== it.sha256) { console.log(`FAIL  ${it.id}  sha256 ${hash}, locked ${it.sha256}`); fs.unlinkSync(out); bad++; continue; }
  console.log(`ok    ${it.id}  ${size} bytes  sha256 ${hash}${fetched ? '' : '  (already here)'}`);
}
if (locked) fs.writeFileSync(listPath, JSON.stringify(list, null, 1) + '\n');
console.log(bad ? `FAIL: ${bad} file(s)` : 'PASS');
process.exit(bad ? 1 : 0);
