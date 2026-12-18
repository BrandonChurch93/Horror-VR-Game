// Read-only lead QA. Count only named observations from the owner's split XR test.
// node tools/lib/xr-parts-read.mjs <tested checkout> --prefix 1 <stdout> [complete bytes]
// node tools/lib/xr-parts-read.mjs <tested checkout> --reports <part.json> [...]
// A successful read means the accounting is consistent, not that the game passed.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const [root, mode, ...args] = process.argv.slice(2);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const source = read(join(root, 'tools/xrtest.mjs'), 'utf8');
const header = { test: sha(source) };

// Read only the literal list, not the test's browser launcher. Reject a changed
// grammar instead of guessing how to count it. Never execute a log or report.
const block = source.match(/^const LINES = \{\n([\s\S]*?)^\};/m)?.[1];
assert(block, 'No list in xrtest.mjs');
const pages = {};
const rem = block.replace(/(night|pace|probe): \[([^\]]*)\],/g, (_, page, names) => {
  assert(!pages[page]);
  const rows = pages[page] = [];
  assert(!names.replace(/'((?:[^'\\]|\\')+)'/g, (_, word) => {
    rows.push(word.replaceAll("\\'", "'"));
    return '';
  }).replace(/[,\s]/g, ''));
  assert(rows.length);
  return '';
});
assert(!rem.trim());
const { night, pace, probe } = pages;
const split = night.findIndex(name => name.startsWith('the catch, measured'));
assert(split > 0 && night.at(-1) === 'no page error');
const all = [...night, ...pace, ...probe];
assert.equal(new Set(all).size, all.length);
const parts = [null, night.slice(0, split).concat(night.at(-1)), night.slice(split), pace.concat(probe)];
const counts = parts.slice(1).map(p => p.length);
const total = counts.reduce((a, b) => a + b);
assert.equal(total, all.length + 1);
Object.assign(header, { plannedByPart: counts, distinctLines: all.length, countedAcrossParts: total,
  repeated: 'no page error, required independently in parts 1 and 2' });

function tally(part, rows) {
  assert(Number.isInteger(part) && parts[part]);
  const names = parts[part], seen = new Set(), way = new Set();
  const result = { part, listed: names.length, passed: 0, failed: [], notJudged: [], onTheWay: 0 };
  for (const { status, body, log, from } of rows) {
    const matches = all.filter(line => {
      const label = status === 'NOT JUDGED' ? line.replace(/:$/, '') : line;
      if (label.endsWith(':')) return body.startsWith(label + ' ');
      return log ? body.startsWith(label + ':') : body === label;
    });
    // A page can die before an assertion; xrtest adds a failure outside the list.
    if (!matches.length && status === 'FAIL' && body.startsWith('the check ran to the end of its page (')) {
      result.failed.push(body.split(':')[0]);
      continue;
    }
    assert.equal(matches.length, 1, 'Unrecognised or ambiguous check: ' + body.slice(0, 150));
    const name = matches[0], own = names.includes(name);
    if (status === 'ON THE WAY') {
      assert(!own && !way.has(name) && !seen.has(name), name);
      if (from !== undefined) assert.equal(from, parts.findIndex(p => p?.includes(name)));
      way.add(name);
      result.onTheWay++;
      continue;
    }
    assert(own || status === 'FAIL', 'Foreign result ' + name);
    assert(!seen.has(name) && !way.has(name), 'Repeated observation ' + name);
    seen.add(name);
    if (status === 'PASS') result.passed++;
    else if (status === 'FAIL') result.failed.push(name);
    else { assert.equal(status, 'NOT JUDGED'); result.notJudged.push(name); }
  }
  const pending = names.filter(n => !seen.has(n));
  return { ...result, pending: pending.length, firstPending: pending[0] ?? null };
}

function fromLog(part, bytes) {
  assert(bytes.length > 0 && bytes.at(-1) === 10, 'End at a whole line');
  const lines = bytes.toString().split('\n');
  const rows = lines.flatMap(line => {
    const m = /^(PASS|FAIL|NOT JUDGED|ON THE WAY)  (.+)$/.exec(line);
    return m ? [{ status: m[1], body: m[2], log: true }] : [];
  });
  assert(rows.length);
  return { bytes: bytes.length, sha256: sha(bytes), ...tally(part, rows), scope: 'Log only, no part verdict' };
}

function fromReport(run) {
  const p = run.part;
  assert.deepEqual([p.of, p.lines, p.linesOfTheWholeCheck, p.linesOfAllParts],
    [3, counts[p.part - 1], all.length, total]);
  const checks = run.checks.map(c => {
    assert([true, false, null].includes(c.pass));
    assert.equal(c.judged, c.pass !== null);
    if (!c.judged) { assert(c.why); assert.equal(c.check, c.listed.replace(/:$/, '')); }
    return { status: c.pass === null ? 'NOT JUDGED' : c.pass ? 'PASS' : 'FAIL', body: c.check };
  });
  for (const c of p.onTheWay) {
    assert(c.pass === true && Number.isInteger(c.part));
    checks.push({ status: 'ON THE WAY', body: c.check, from: c.part });
  }
  const got = tally(p.part, checks);
  const verdict = got.failed.length ? 'FAIL' : got.notJudged.length ? 'NOT JUDGED' : 'PASS';
  assert.deepEqual([got.pending, got.passed, got.failed.length, got.notJudged.length, verdict, verdict === 'PASS'],
    [0, run.passed, run.failed, run.notJudged, run.verdict, run.pass]);
  return { ...got, verdict };
}

if (mode === '--prefix') {
  const [part, log, length] = args;
  const buf = read(log);
  const n = length === undefined ? buf.lastIndexOf(10) + 1 : Number(length);
  assert(Number.isSafeInteger(n) && n > 0 && n <= buf.length);
  console.log(JSON.stringify({ ...header, reading: fromLog(Number(part), buf.subarray(0, n)) }, null, 2));
} else if (mode === '--reports') {
  assert(args.length && args.length <= 3);
  const head = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const done = new Set(), readings = [];
  let settings;
  for (const name of args) {
    const raw = read(name), run = JSON.parse(raw);
    assert(/^[0-9a-f]{7,40}$/.test(run.commit) && head.startsWith(run.commit), 'Wrong game');
    const config = [run.seed, run.window.width, run.window.height, run.emulator, run.three];
    assert(config.every(v => v != null));
    settings ??= config;
    assert.deepEqual(config, settings);
    const r = fromReport(run);
    assert(!done.has(r.part), 'Part supplied twice');
    done.add(r.part);
    readings.push({ sha256: sha(raw), ...r });
  }
  const missing = [1, 2, 3].filter(n => !done.has(n));
  console.log(JSON.stringify({ ...header, head, settings, readings, missing }, null, 2));
} else {
  assert.equal(mode, '--self-test');
  const line = s => Buffer.from(s + '\n');
  const first = 'PASS  ' + night[0] + ': example';
  assert.equal(fromLog(1, line(first)).pending, counts[0] - 1);
  assert.throws(() => fromLog(1, Buffer.from(first)));
  assert.throws(() => fromLog(1, line(first + '\n' + first)));
  assert.throws(() => fromLog(3, line(first)));
  const pass = name => ({ check: name, judged: true, pass: true });
  const r = { part: { part: 3, of: 3, lines: counts[2], linesOfTheWholeCheck: all.length,
    linesOfAllParts: total, onTheWay: [{ ...pass(night[0]), part: 1 }] },
    checks: parts[3].map(pass), passed: counts[2], failed: 0, notJudged: 0, pass: true, verdict: 'PASS' };
  assert.equal(fromReport(r).onTheWay, 1);
  assert.throws(() => fromReport({ ...r, checks: r.checks.slice(1) }));
  r.checks[0] = { check: pace[0], listed: pace[0], pass: null, judged: false, why: 'synthetic' };
  assert.throws(() => fromReport(r));
  Object.assign(r, { notJudged: 1, passed: r.passed - 1, verdict: 'NOT JUDGED', pass: false });
  assert.equal(fromReport(r).notJudged.length, 1);
  r.checks.push({ check: 'the check ran to the end of its page (probe)', pass: false, judged: true });
  assert.equal(fromReport({ ...r, failed: 1, verdict: 'FAIL' }).failed.length, 1);
  console.log('Synthetic tests only: short line, duplicate, foreign row, missing row, transit, non-judgement and page failure checked.');
}
