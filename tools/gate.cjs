// Checks that must hold before every commit and at the start of every run. Exit code 1 on any failure.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process');
const root = path.join(__dirname, '..'); const cfg = JSON.parse(fs.readFileSync(path.join(root, 'config/showcase.json'), 'utf8'));
let fail = 0; const ok = (name, pass, note) => { console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${note ? '  ' + note : ''}`); if (!pass) fail++; };
// 1. approved pictures (stop condition 1)
const man = path.join(root, cfg.keys.manifest), dir = path.dirname(man);
if (!fs.existsSync(man)) ok('approved pictures', false, 'MANIFEST.sha256 is missing');
else { const rows = fs.readFileSync(man, 'utf8').trim().split('\n').map(l => l.trim().split(/\s+/)); let bad = [];
  for (const [h, ...rest] of rows) { const f = path.join(dir, rest.join(' ').replace(/^\*/, '')); if (!fs.existsSync(f) || crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex') !== h) bad.push(rest.join(' ')); }
  ok('approved pictures', bad.length === 0, bad.length ? 'changed or missing: ' + bad.join(', ') : `${rows.length} of ${rows.length} hashes match`); if (bad.length) console.log('BLOCKED: the reference images are not approved.'); }
// 2. file sizes in git
const files = execSync('git ls-files -z', { cwd: root }).toString().split('\0').filter(Boolean); const lim = cfg.repo.maxFileMb * 1048576; const big = files.filter(f => { try { return fs.statSync(path.join(root, f)).size > lim; } catch (e) { return false; } });
ok('file sizes', big.length === 0, big.length ? 'over ' + cfg.repo.maxFileMb + ' MB: ' + big.join(', ') : `${files.length} tracked files, none over ${cfg.repo.maxFileMb} MB`);
// 3. secrets
const pat = /(sk-[A-Za-z0-9]{24,}|sk_[a-f0-9]{32,}|ghp_[A-Za-z0-9]{30,}|xi-api-key\s*[:=]\s*['"]?[A-Za-z0-9]{20,}|custom-cred:[0-9a-f-]{20,})/; const hits = [];
for (const f of files) { if (/\.(png|jpg|jpeg|u8|u16|glb|ktx2|mp4|webm|wav|mp3|ogg|bin)$/i.test(f)) continue; try { if (pat.test(fs.readFileSync(path.join(root, f), 'utf8'))) hits.push(f); } catch (e) {} }
ok('no keys or handles in the repo', hits.length === 0, hits.join(', '));
// 4. free disk
const free = +execSync("df -Pk . | tail -1 | awk '{print $4}'", { cwd: root }).toString() / 1048576; ok('free disk', free > 2, free.toFixed(1) + ' GB free');
// 5. configs parse; branch
try { JSON.parse(fs.readFileSync(path.join(root, 'config/rules.json'), 'utf8')); ok('configs', true, 'showcase.json and rules.json read'); } catch (e) { ok('configs', false, String(e)); }
const br = execSync('git branch --show-current', { cwd: root }).toString().trim(); ok('branch', br === cfg.repo.branch, 'on ' + br);
console.log(fail ? `GATE FAILED (${fail})` : 'GATE PASSED'); process.exit(fail ? 1 : 0);
