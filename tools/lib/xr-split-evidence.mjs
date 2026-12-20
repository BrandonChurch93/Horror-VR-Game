// Read-only QA for the R492 replacement. Keep the older failure on its
// own commit. The old catch, probe and release readers stay pinned to it.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync as read, realpathSync, lstatSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const revision = 'f6b19445df1dc914428dfc7283d0762784cb2bf7';
const tree = 'c0367954fe6f2ae89a9936d928c63b6e8a5799d4';
export const ownerTest = 'd62fa2c8ef2f05690b1ba2a727c85fdf9c3023d0246ad9ae139f12833a85a65a';
export const sha = b => createHash('sha256').update(b).digest('hex');
const blob = b => createHash('sha1').update('blob ' + b.length + '\0').update(b).digest('hex');
const parts = fileURLToPath(new URL('./xr-parts-read.mjs', import.meta.url));
const eq = assert.deepEqual;
const owner = 'tools/xrtest.mjs';
const config = [1, 640, 320, 'iwer 2.9.2, Meta Quest 3', '187'];

function exactFile(p) {
  eq(realpathSync(p), resolve(p), 'Do not follow a redirected input');
  assert(lstatSync(p).isFile(), p);
  return read(p);
}

// The first two visits write structured stereo PNG records. The last
// writes path strings and JPEG bytes (despite reusing the .png suffix).
export function shotFiles(run) {
  const part = run.part.part;
  assert([1,2,3].includes(part));
  const paths = (run.pictures ?? []).map(row => {
    if (part === 3) {
      assert(typeof row === 'string' && /\/eye-probe(?:-start)?\.png$/.test(row));
      return row;
    }
    assert(/^[A-Za-z0-9-]+$/.test(row.tag) && typeof row.tag === 'string');
    assert(Number.isSafeInteger(row.step) && row.step >= 0 && typeof row.phase === 'string');
    assert(row.file.endsWith('/eye-' + row.tag + '.png'));
    return row.file;
  });
  if (run.pass) assert(paths.length > 0);
  for (const path of paths) assert(/^out\/work\/[a-zA-Z0-9-]+\/eye-[a-zA-Z0-9-]+\.png$/.test(path));
  eq(new Set(paths).size, paths.length, 'Duplicated picture');
  assert(new Set(paths.map(p => p.split('/')[2])).size <= 1);
  return paths;
}

export function candidate(dir) {
  const root = resolve(dir);
  const git = (...args) => execFileSync('git', ['-C', root, ...args], {encoding:'utf8'}).trim();
  eq(git('rev-parse','--show-toplevel'), root);
  eq(git('rev-parse','HEAD','HEAD^{tree}'), revision + '\n' + tree, 'Wrong XR candidate');
  eq(git('diff','--name-only','HEAD^','HEAD'), owner);
  const paths = ['src', 'config', 'data', 'index.html', 'package.json', 'package-lock.json', 'vite.config.js', owner];
  const entries = git('ls-tree','-r','HEAD','--',...paths).split('\n');
  // Compare actual bytes, not just index state: trial checkouts can be sparse.
  for (const row of entries) {
    const [,id,file] = /^100644 blob ([0-9a-f]{40})\t(.+)$/.exec(row) ?? [];
    assert(file && !file.startsWith('/') && !file.split('/').includes('..'), row);
    const b = exactFile(join(root,file));
    eq(blob(b), id, 'Different candidate bytes: ' + file);
    if (file === owner) eq(sha(b), ownerTest);
    else assert(b.equals(exactFile(file)), 'Different game inputs on the lead: ' + file);
  }
  assert(entries.some(row => row.endsWith('\t' + owner)));
  const check = (...args) => JSON.parse(execFileSync(process.execPath, [parts,root,...args], {encoding:'utf8'}));
  const identity = {revision,tree,ownerTest,files:entries.length};
  function reports(...numbers) {
    assert(numbers.length && numbers.every(n => [1,2,3].includes(n)));
    const names = numbers.map(n => join(root,'out/work','xrtest-part-' + n + '-of-3.json'));
    const result = check('--reports',...names);
    eq([result.head,result.test,result.settings,result.plannedByPart,result.distinctLines,result.countedAcrossParts],
      [revision,ownerTest,config,[73,8,4],84,85]);
    const pictures = [], folders = new Set();
    const runs = names.map((file,i) => {
      const raw = exactFile(file), run = JSON.parse(raw), part = numbers[i];
      eq([result.readings[i].part,result.readings[i].sha256], [part,sha(raw)]);
      assert(revision.startsWith(run.commit) && run.commit.length>=7);
      const files = shotFiles(run);
      if (files.length) {
        const dir = files[0].split('/').slice(0,-1).join('/');
        assert(!folders.has(dir), 'Reused picture directory');
        folders.add(dir);
        eq(readdirSync(join(root,dir)).sort(), files.map(f => f.split('/').at(-1)).sort());
      }
      for (const path of files) {
        const b = exactFile(join(root,path));
        if (part === 3) eq([b.readUInt16BE(0),b.readUInt16BE(b.length-2)], [0xffd8,0xffd9]);
        else {
          eq(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
          eq(b.subarray(-12).toString('hex'),'0000000049454e44ae426082');
        }
        pictures.push({part,path,bytes:b.length,sha256:sha(b)});
      }
      return run;
    });
    return {result,runs,pictures};
  }
  // A prefix is useful for a progress note. It must never satisfy reports().
  function prefix(n,log,length) {
    assert([1,2,3].includes(n));
    const bytes = exactFile(log), end = length ?? bytes.lastIndexOf(10)+1;
    assert(Number.isSafeInteger(end) && end>0 && end<=bytes.length && bytes[end-1]===10);
    const raw = bytes.subarray(0,end), lines = raw.toString().split('\n');
    const rows = lines.filter(s=>/^(PASS|FAIL|ON THE WAY|NOT JUDGED)  /.test(s));
    const begin = 'BEGIN one unmodified VR part: ' + n + ', ' + revision + ', ' + ownerTest;
    eq(lines.filter(s=>s.startsWith('BEGIN one unmodified VR part:')), [begin]);
    assert(rows.length && lines.indexOf(begin)<lines.indexOf(rows[0]));
    const p = check('--prefix',String(n),log,String(end));
    eq([p.test,p.reading.sha256,p.reading.bytes],[ownerTest,sha(raw),end]);
    return {reading:p.reading,rows};
  }
  return {root,identity,reports,prefix};
}
