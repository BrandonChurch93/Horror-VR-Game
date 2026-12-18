// A second reading of xrtest's saved stereo PNGs. No game, session or reference edits.
// Run with the folder of --shot .../eye.png and either --frames-only or the part 1 report.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';
import { compareFigure } from './figure-contrast.mjs';

const digest = data => createHash('sha256').update(data).digest('hex');

// Use the exact channel sum and strict >9 from apart() in tools/xrtest.mjs.
// Count each eye independently. Pixel co-ordinates are local to that eye.
function changes(a, b, size) {
  assert.equal(a.length, 6 * size * size);
  assert.equal(b.length, a.length);
  return [0, 1].map(eye => {
    let n = 0, brighter = 0, first = 0, second = 0, delta = 0;
    let left = size, top = size, right = -1, bottom = -1;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = 3 * ((2 * y + eye) * size + x);
      const p = a[i] + a[i + 1] + a[i + 2], q = b[i] + b[i + 1] + b[i + 2];
      if (Math.abs(p - q) <= 9) continue;
      n++;
      if (p > q) brighter++;
      first += p; second += q; delta += Math.abs(p - q);
      left = Math.min(left, x); top = Math.min(top, y);
      right = Math.max(right, x); bottom = Math.max(bottom, y);
    }
    const mean = sum => n ? sum / n / 3 : null;
    return { n, of: size * size, a: mean(first), b: mean(second), brighter,
      darker: n - brighter, meanAbsoluteChange: mean(delta), bounds: n ? [left, top, right, bottom] : null };
  });
}

// Look for contrast confined to one small detail. Slide one 4x4 square one pixel
// at a time (all 16 origins). Check both counts against the independent grid
// reader before reporting an inclusive pixel extent, never a summed area.
function extent(a, b, size, grid) {
  const cells = grid.map(() => ({ squares: 0, darker: 0 }));
  const mean = (bytes, x, y) => {
    let sum = 0;
    for (let j = y; j < y + 4; j++) for (let k = x; k < x + 4; k++) {
      const p = 3 * (j * size + k);
      sum += .2126 * bytes[p] + .7152 * bytes[p + 1] + .0722 * bytes[p + 2];
    }
    return Math.fround(sum / 16);
  };
  let left = size, top = size, right = -1, bottom = -1;
  for (let y = 0; y + 3 < size; y++) for (let x = 0; x + 3 < size; x++) {
    const delta = mean(a, x, y) - mean(b, x, y);
    if (Math.abs(delta) <= 12) continue;
    const cell = cells[(y % 4) * 4 + x % 4];
    cell.squares++;
    if (delta < 0) cell.darker++;
    left = Math.min(left, x); top = Math.min(top, y);
    right = Math.max(right, x + 3); bottom = Math.max(bottom, y + 3);
  }
  assert.deepEqual(cells, grid.map(({ squares, darker }) => ({ squares, darker })));
  return right < 0 ? null : [left, top, right, bottom];
}

// This is a sensitivity reading only. The entry frame precedes turns and leans.
// It is not the same-step redraw used in xrhides, so don't issue a spot verdict.
function contrast(a, b, size) {
  const stride = size * 3;
  assert.equal(a.length, stride * size * 2);
  assert.equal(b.length, a.length);
  return [0, 1].map(eye => {
    const half = frame => {
      const out = Buffer.alloc(stride * size);
      for (let y = 0; y < size; y++) {
        const at = (2 * y + eye) * stride;
        frame.copy(out, y * stride, at, at + stride);
      }
      return out;
    };
    const shown = half(a), empty = half(b);
    const c = compareFigure({ width: size, height: size, channels: 3, shown, empty });
    const { squares, darker, by } = c.original;
    return { squares, darker, meanDifference: by, squareRange: c.squareRange, meanRange: c.meanRange,
      allOriginsBounds: extent(shown, empty, size, c.grid) };
  });
}

// The rear view can be black apart from the exit instruction. Check that frame
// visually before interpreting its nonzero pixels as text. Compare those exact
// pixels at 90 degrees, not the whole frame (the opening can still show at 90).
function turns(front, side, back, size) {
  const views = [front, side, back];
  for (const v of views) assert.equal(v.length, 6 * size * size);
  return [0, 1].map(eye => {
    const lit = [0, 0, 0];
    let nonzero = 0, changed = 0, maxChannelDelta = 0;
    let x0 = size, y0 = size, x1 = -1, y1 = -1;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = ((y * 2 + eye) * size + x) * 3;
      for (const [k, v] of views.entries()) if (v[i] + v[i + 1] + v[i + 2] > 9) lit[k]++;
      if (!(back[i] || back[i + 1] || back[i + 2])) continue;
      nonzero++;
      x0 = Math.min(x0, x); y0 = Math.min(y0, y);
      x1 = Math.max(x1, x); y1 = Math.max(y1, y);
      const change = Math.max(Math.abs(back[i] - side[i]), Math.abs(back[i + 1] - side[i + 1]),
        Math.abs(back[i + 2] - side[i + 2]));
      if (change) changed++;
      maxChannelDelta = Math.max(maxChannelDelta, change);
    }
    return { eye: eye ? 'right' : 'left', over3Of255: { front: lit[0], side: lit[1], back: lit[2] },
      rearNonzero: nonzero, rearBounds: nonzero ? [x0, y0, x1, y1] : null,
      changedAtSideOnRearPixels: changed, maxChannelDelta };
  });
}

function selfTest() {
  const a = Buffer.alloc(24), b = Buffer.alloc(24);
  a[0] = 10; b[3] = 9;        // just over the threshold, then exactly on it
  a[6] = 40; b[7] = 40;       // different colour, identical channel sum
  b[21] = 12;                  // last pixel of the right eye
  const [l, r] = changes(a, b, 2);
  assert.deepEqual([l.n, l.of, l.a, l.b, l.brighter, l.bounds], [1, 4, 10 / 3, 0, 1, [0, 0, 0, 0]]);
  assert.deepEqual([r.n, r.of, r.a, r.b, r.darker, r.bounds], [1, 4, 0, 4, 1, [1, 1, 1, 1]]);
  for (const eye of changes(a, a, 2)) assert.deepEqual([eye.n, eye.a, eye.bounds], [0, null, null]);
  assert.throws(() => changes(a, b.subarray(1), 2));
  const [zero, right] = turns(a, a, Buffer.alloc(24), 2);
  assert.deepEqual([zero.rearBounds, right.rearNonzero, right.changedAtSideOnRearPixels], [null, 0, 0]);
  const [sideL, sideR] = turns(a, a, b, 2);
  assert.deepEqual([sideL.over3Of255, sideL.rearBounds], [{ front: 1, side: 1, back: 0 }, [1, 0, 1, 0]]);
  assert.deepEqual([sideR.rearNonzero, sideR.changedAtSideOnRearPixels, sideR.maxChannelDelta], [2, 2, 40]);
  const dark = Buffer.alloc(6 * 32 * 32), sample = Buffer.from(dark);
  for (let y = 0; y < 4; y++) {
    const row = y * 64 * 3;
    sample.fill(12, row, row + 4 * 3);
    sample.fill(13, row + 4 * 3, row + 8 * 3);
    dark.fill(22, row + 56 * 3, row + 64 * 3);
  }
  const levels = contrast(sample, dark, 32);
  assert.deepEqual(levels.map(c => [c.squares, c.darker, c.meanDifference]), [[1, 0, 13], [2, 2, 22]]);
  assert.deepEqual(levels.map(c => c.allOriginsBounds), [[1, 0, 7, 3], [23, 0, 31, 4]]);
  assert(contrast(dark, dark, 32).every(c => c.allOriginsBounds === null));
  console.log('Stereo split, channel threshold, equal sums, zero change, truncation, turns and 4x4 extents checked.');
}

async function inspect(dir, report) {
  assert(dir && report, 'Expected <eye shots folder> --frames-only | <eye shots folder> <part 1 JSON>');
  const file = report === '--frames-only' ? null : readFileSync(report);
  const run = file && JSON.parse(file);
  if (run) {
    assert.deepEqual([run.part.part, run.part.of], [1, 3]);
    assert.equal(run.hide.inside, 'hidden');
    assert.equal(run.hide.inn.light.in, false);
    assert.equal(run.hide.inn.figs.length, 4);
  }
  const frames = new Map(), inputs = {};
  let size;
  for (const tag of ['hidden', 'hidden-turned', 'hidden-turned-back', 'hidden-statue-3m', 'hidden-statue-6m',
    'hidden-statue-3m-flashlight-off', 'hidden-statue-6m-flashlight-off']) {
    const name = resolve(dir, 'eye-' + tag + '.png'), png = readFileSync(name);
    const image = sharp(png);
    const { width, height, format } = await image.metadata();
    size ??= height;
    assert.deepEqual([format, width, height], ['png', size * 2, size]);
    if (run) {
      const rows = run.pictures.filter(p => p.tag === tag);
      assert.equal(rows.length, 1);
      const [p] = rows;
      assert.equal(resolve(dirname(report), '..', '..', p.file), name);
      assert.deepEqual([run.window.width, run.window.height, p.phase], [width, height, 'night']);
      assert(Number.isInteger(p.step) && p.step >= 0);
    }
    assert(size >= 20);
    frames.set(tag, await image.removeAlpha().raw().toBuffer());
    inputs[tag] = digest(png);
  }
  const comparisons = [];
  const pair = (a, b, reference) => {
    const [left, right] = changes(frames.get(a), frames.get(b), size);
    // 'hidden' is the earlier entry view. It is not the immediate control that
    // the owner read in memory. Never assume that an intervening turn had no effect.
    const leftMatchesOwner = reference ? ['n', 'of', 'a', 'b'].every(k => left[k] === reference[k]) : null;
    if (b === 'hidden') {
      [left.entryContrast, right.entryContrast] = contrast(frames.get(a), frames.get(b), size);
    }
    comparisons.push({ a, b, left, right, leftMatchesOwner });
  };
  for (const far of [3, 6]) {
    const lit = 'hidden-statue-' + far + 'm', dark = lit + '-flashlight-off';
    const rows = run?.hide.inn.figs.filter(f => f.light === false && f.far === far);
    if (run) assert.equal(rows.length, 1);
    pair(dark, 'hidden', rows?.[0].fig);
    pair(lit, dark, far === 3 ? run?.hide.inn.reach : null);
  }
  const matched = comparisons.filter(c => c.leftMatchesOwner === true).length;
  const reference = run ? { commit: run.commit, report: digest(file), spot: run.hide.code, name: run.hide.name,
    leftAgreements: matched, expectedComparisons: 3 } : null;
  const headTurns = turns(frames.get('hidden'), frames.get('hidden-turned'), frames.get('hidden-turned-back'), size);
  console.log(JSON.stringify({ reference, size, inputs, headTurns, comparisons,
    scope: 'Dark figure vs earlier entry; beam on vs off with figure. Entry contrast: 4x4 luminance cell differences over 12/255; ranges across 16 grid offsets. Bounds are inclusive x0,y0,x1,y1 in each eye. No same-step control pair here. Neither a visibility nor a route verdict.' }, null, 2));
  if (run && matched !== 3) process.exitCode = 2;
}

const [folder, report] = process.argv.slice(2);
if (folder === '--self-test') selfTest();
else await inspect(folder, report);
