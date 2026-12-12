// node pipeline/rooms.mjs [--check] [--only <room>,<room>]
// Folds the rough rooms' own records, data/rooms/<room>.json (written by pipeline/blender/room.py for a room whose
// file sets ROUGH), into data/rooms.json, which the game reads. The entry of a room that has no record of its own
// (the court) is kept exactly as it stands. A record is taken only when the built files it names are there and are
// the files it describes (bytes and sha256), so a half-made room never reaches the game.
// One builder runs this (the one who owns data/rooms.json); a room's builder commits data/rooms/<room>.json and the
// built files, never data/rooms.json, so two builders at two rooms never write the same file.
// --check: writes nothing; exits 1 when data/rooms.json is not what this would write.
// --only: folds the records of these rooms and no other; every other entry is kept exactly as it stands. For a
// record that is on the branch before its turn to be folded has come (the lead says when a room is folded).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const indexPath = path.join(root, 'data', 'rooms.json'), dir = path.join(root, 'data', 'rooms');
const now = fs.readFileSync(indexPath, 'utf8');
const index = JSON.parse(now);
// The file's text an entry at a time, as the room builder's Python wrote it (one space a level, keys in order): an
// entry this step does not make is written back letter for letter, so the court's record never changes here.
const kept = {};
{
  const rows = now.split('\n');
  let id = null;
  for (const row of rows.slice(1, -1)) {
    const m = /^ "([^"]+)": \{$/.exec(row);
    if (m) { id = m[1]; kept[id] = []; }
    if (id) kept[id].push(row === ' },' ? ' }' : row);
    if (row === ' }' || row === ' },') id = null;
  }
  for (const k of Object.keys(index)) if (!kept[k]) throw new Error('data/rooms.json is not laid out as the room builder writes it (entry ' + k + ')');
}
// the same layout for an entry made here
const sorted = (v) => (Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorted(v[k])])) : v);
const laid = (id, entry) => (` ${JSON.stringify(id)}: ` + JSON.stringify(sorted(entry), null, 1).split('\n').map((r, i) => (i ? ' ' + r : r)).join('\n')).split('\n');
const own = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const sha = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const problems = [], lines = [];

// a rough room whose record is gone is dropped; any other entry stays
for (const id of Object.keys(index)) if (index[id].rough && !own.includes(id + '.json')) { delete index[id]; lines.push(`${id}: dropped (no data/rooms/${id}.json)`); }
const onlyAt = process.argv.indexOf('--only'), only = onlyAt < 0 ? null : (process.argv[onlyAt + 1] ?? '').split(',').filter(Boolean);
if (only) for (const id of only) if (!own.includes(id + '.json')) problems.push(`--only ${id}: no data/rooms/${id}.json`);
const asItStands = new Set();
for (const f of own) {
  if (only && !only.includes(f.slice(0, -5))) { asItStands.add(f.slice(0, -5)); lines.push(`${f.slice(0, -5)}: left as it stands (--only)`); continue; }
  const id = f.slice(0, -5), entry = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  if (!entry.rough) { problems.push(`${f}: not a rough room's record`); continue; }
  const files = [[entry.file, entry.bytes, entry.sha256], ...['light', 'air'].filter((k) => entry[k]).map((k) => [entry[k].one, entry[k].bytes, entry[k].sha256])];
  let bytes = 0;
  for (const [file, size, hash] of files) {
    const at = path.join(root, 'public', file);
    if (!fs.existsSync(at)) problems.push(`${id}: public/${file} is missing`);
    else if (fs.statSync(at).size !== size || sha(at) !== hash) problems.push(`${id}: public/${file} is not the file its record describes`);
    else bytes += size;
  }
  for (const k of ['light', 'air']) {
    if (!entry[k]) problems.push(`${id}: no baked ${k} (build it with --bake)`);
    else if (entry[k].room_sha256 !== entry.sha256) problems.push(`${id}: the baked ${k} was made for another build of the room`);
  }
  index[id] = entry;
  lines.push(`${id}: ${entry.parts.length} parts (${entry.parts.join(', ')}), ${entry.built.length} pieces of furniture, ${bytes} bytes in ${files.length} files`);
}
const text = '{\n' + Object.keys(index).sort().map((k) => (index[k].rough && !asItStands.has(k) ? laid(k, index[k]) : kept[k]).join('\n')).join(',\n') + '\n}';
if (JSON.stringify(sorted(JSON.parse(text))) !== JSON.stringify(sorted(index))) throw new Error('the text made for data/rooms.json does not hold what it should');
for (const l of lines) console.log(l);
if (problems.length) { for (const p of problems) console.error('PROBLEM ' + p); process.exit(1); }
if (process.argv.includes('--check')) {
  console.log(now === text ? 'data/rooms.json is up to date' : 'data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs');
  process.exit(now === text ? 0 : 1);
}
if (now !== text) fs.writeFileSync(indexPath, text);
console.log(now === text ? 'data/rooms.json: no change' : `data/rooms.json written: ${Object.keys(index).sort().join(', ')}`);
