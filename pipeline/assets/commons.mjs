// node pipeline/assets/commons.mjs [--ids venus_milo,niobid] [--pause 20]
// Fetches the scanned plaster casts listed in pipeline/assets/statues.json from Wikimedia Commons into
// assets/src/statues/<id>.stl and checks each against the size and SHA-1 the Commons file page gave.
// The downloads themselves are not committed. Every file is listed in ASSETS.md.
// Commons turns away calls that come too close together (429 with a retry-after of up to 600 s), and a new call
// during that wait starts it again. So: a pause between files (--pause, seconds), a short wait is sat out, and a
// long one ends the run at once (exit 2) with the time to try again.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const a = Object.fromEntries(process.argv.slice(2).reduce((o, v, i, all) => (v.startsWith('--') ? [...o, [v.slice(2), all[i + 1]]] : o), []));
const want = a.ids ? new Set(String(a.ids).split(',')) : null;
// Wikimedia asks for: <client>/<version> (<contact>) <library>/<version>  (https://meta.wikimedia.org/wiki/User-Agent_policy)
const UA = { 'User-Agent': `HorrorVRGameBuild/0.1 (https://github.com/BrandonChurch93/Horror-VR-Game) node/${process.versions.node}` };
const list = JSON.parse(fs.readFileSync(path.join(ROOT, 'pipeline/assets/statues.json'), 'utf8')).items;
// an item marked "use": false was set aside; it is fetched only when named with --ids
const dir = path.join(ROOT, 'assets/src/statues');
const pause = Number(a.pause ?? 20);
const SHORT = 120;   // seconds: a wait up to this long is sat out, a longer one ends the run
fs.mkdirSync(dir, { recursive: true });

const sha1 = (file) => new Promise((ok, no) => {
  const h = crypto.createHash('sha1');
  fs.createReadStream(file).on('data', (d) => h.update(d)).on('end', () => ok(h.digest('hex'))).on('error', no);
});

let bad = 0;
for (const it of list) {
  if (want && !want.has(it.id)) continue;
  if (!want && it.use === false) continue;
  const out = path.join(dir, `${it.id}.stl`);
  let fetched = false;
  if (!fs.existsSync(out) || fs.statSync(out).size !== it.bytes) {
    const t0 = Date.now();
    let res = null;
    for (let turn = 0; turn < 3; turn++) {
      res = await fetch(it.url, { headers: UA });
      if (res.status !== 429 && res.status !== 503) break;
      const asked = Number(res.headers.get('retry-after')) || 0;
      const said = (await res.text().catch(() => '')).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 400);
      if (said) console.log(`${it.id}: the refusal reads: ${said}`);
      if (asked > SHORT || turn === 2) {
        const again = new Date(Date.now() + Math.max(asked, 600) * 1000).toLocaleTimeString('en-US', { timeZone: 'America/Boise', hour: 'numeric', minute: '2-digit' });
        console.log(`${it.id}: the address answered ${res.status} and asks for a wait of ${asked} s. Stopped; no further call made. Try again after ${again} MT`);
        process.exit(2);
      }
      const wait = asked || 30 * (turn + 1);
      console.log(`${it.id}: the address answered ${res.status}, waiting ${wait} s`);
      await new Promise((ok) => setTimeout(ok, wait * 1000));
    }
    if (!res.ok) { console.log(`${it.id}: the address answered ${res.status}`); bad++; continue; }
    await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(out + '.part'));
    fs.renameSync(out + '.part', out);
    console.log(`${it.id}: fetched ${fs.statSync(out).size} bytes in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    fetched = true;
  }
  const size = fs.statSync(out).size;
  const sum = await sha1(out);
  const ok = size === it.bytes && sum === it.sha1;
  if (!ok) bad++;
  console.log(`${it.id}: ${ok ? 'matches' : 'DOES NOT MATCH'} the Commons record (${size} bytes, sha1 ${sum})`);
  if (fetched) await new Promise((done) => setTimeout(done, pause * 1000));   // a pause after each download keeps Commons from turning the next one away
}
process.exit(bad ? 1 : 0);
