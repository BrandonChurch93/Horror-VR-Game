// npm run textures
// Makes the texture files the game loads, for every texture named in data/materials.json:
//   public/tex/<id>/{diff,nor,arm}_1k.jpg   (Play settings; kept in the repo)
//   public/tex/<id>/{diff,nor,arm}_2k.jpg   (Film setting; not in the repo, remade by this command)
// Sources are the Poly Haven files in assets/src/materials (fetched by pipeline/assets/polyhaven.mjs, pinned by its lock file).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const MATS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/materials.json'), 'utf8'));
const MAPS = ['diff', 'nor', 'arm'];
const missing = [];
let made = 0, bytes = { '1k': 0, '2k': 0 };
for (const id of Object.keys(MATS.textures).sort()) {
  const outDir = path.join(ROOT, 'public/tex', id);
  fs.mkdirSync(outDir, { recursive: true });
  for (const map of MAPS) {
    const src = path.join(ROOT, 'assets/src/materials', id, `${map}_2k.jpg`);
    if (!fs.existsSync(src)) { missing.push(id); continue; }
    const big = path.join(outDir, `${map}_2k.jpg`), small = path.join(outDir, `${map}_1k.jpg`);
    if (!fs.existsSync(big) || fs.statSync(big).size !== fs.statSync(src).size) { fs.copyFileSync(src, big); made++; }
    if (!fs.existsSync(small) || fs.statSync(small).mtimeMs < fs.statSync(src).mtimeMs) {
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-vf', 'scale=1024:1024:flags=lanczos', '-q:v', '3', small]);
      made++;
    }
    bytes['2k'] += fs.statSync(big).size; bytes['1k'] += fs.statSync(small).size;
  }
}
if (missing.length) {
  const ids = [...new Set(missing)].join(',');
  console.error(`Source files missing for: ${ids}\nFetch them first: node pipeline/assets/polyhaven.mjs --res 2k --ids ${ids}`);
  process.exit(1);
}
console.log(JSON.stringify({ textures: Object.keys(MATS.textures).length, filesMade: made, mb1k: +(bytes['1k'] / 1e6).toFixed(1), mb2k: +(bytes['2k'] / 1e6).toFixed(1) }));
