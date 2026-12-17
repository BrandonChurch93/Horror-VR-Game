// Lead QA. From root: node tools/lib/figure-contrast.mjs shown.png empty.png [empty-again.png]
// Compare lossless captures of one held picture, same camera, with only the figure
// left out. The extra origins are a sensitivity check, not sixteen new opinions,
// a different threshold, evidence of recognition, or a new gate for the game.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Plain decoded sRGB bytes, row-major RGB or RGBA. Also runs inside page.evaluate.
export function compareFigure({ width, height, channels = 4, shown, empty, repeat }) {
  if (![width, height].every(x => Number.isSafeInteger(x) && x >= 20) || ![3, 4].includes(channels)) {
    throw new RangeError('Expected RGB or RGBA images at least 20 × 20.');
  }
  const N = width * height;
  function pixels(buf) {
    if (!(buf instanceof Uint8Array || buf instanceof Uint8ClampedArray) || buf.length !== N * channels) {
      throw new Error('Mismatched image data.');
    }
    const y = new Float64Array(N);
    for (let i = 0, p = 0; i < N; i++, p += channels) {
      if (channels === 4 && buf[p + 3] !== 255) throw new Error('Expected opaque pixels.');
      y[i] = .2126 * buf[p] + .7152 * buf[p + 1] + .0722 * buf[p + 2];
    }
    return y;
  }
  const A = pixels(shown), B = pixels(empty), C = repeat == null ? null : pixels(repeat);
  const round = n => +n.toFixed(1);
  function scan(ox, oy) {
    let cells = 0, darker = 0, sum = 0, dust = 0, n = 0;
    const d = new Float64Array(Math.floor((width - ox) / 4) * Math.floor((height - oy) / 4));
    for (let y = oy; y + 3 < height; y += 4) for (let x = ox; x + 3 < width; x += 4) {
      let a = 0, b = 0, c = 0;
      for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) {
        const i = (y + j) * width + x + k;
        a += A[i]; b += B[i]; if (C) c += C[i];
      }
      // tools/madeout.mjs stores BOTH cell means separately as Float32.
      const ref = Math.fround(b / 16), delta = Math.fround(a / 16) - ref;
      if (C && Math.abs(Math.fround(c / 16) - ref) > 12) dust++;
      const abs = Math.abs(delta);
      d[n++] = abs;
      if (abs > 12) { cells++; sum += abs; if (delta < 0) darker++; }
    }
    d.sort();
    let top = 0;
    for (let i = 1; i <= 12; i++) top += d[n - i];
    const by = cells ? round(sum / cells) : 0, strongest12 = round(top / 12);
    const valid = !C || dust < 12;
    return { ox, oy, squares: cells, by, darker, strongest12, twelfth: round(d[n - 12]),
      dust: C ? dust : null, contrast: valid ? cells >= 12 && by >= 16 : null,
      alternative: valid ? cells >= 12 && strongest12 >= 16 : null };
  }
  const grid = Array.from({ length: 16 }, (_, i) => scan(i % 4, i >> 2));
  const range = key => [Math.min(...grid.map(r => r[key])), Math.max(...grid.map(r => r[key]))];
  const count = key => grid.filter(r => r[key] === true).length;
  return { width, height, repeatChecked: !!C, original: grid[0], contrastCount: count('contrast'),
    alternativeCount: count('alternative'), invalidCount: grid.filter(r => r.contrast === null).length,
    squareRange: range('squares'), meanRange: range('by'), peakRange: range('strongest12'), grid };
}

async function main(paths) {
  if (paths.length !== 2 && paths.length !== 3) throw new Error('Give shown.png empty.png [empty-again.png].');
  const files = paths.map(p => {
    const b = readFileSync(p);
    if (b.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error('PNG inputs only.');
    return { png: b.toString('base64'), hash: createHash('sha256').update(b).digest('hex') };
  });
  const { launch } = await import('./harness.mjs');
  const browser = await launch();
  try {
    const page = await browser.newPage();
    const args = await page.evaluateHandle(async input => {
      const frames = await Promise.all(input.map(async src => {
        const im = new Image();
        im.src = 'data:image/png;base64,' + src;
        await im.decode();
        const cvs = document.createElement('canvas');
        cvs.width = im.naturalWidth; cvs.height = im.naturalHeight;
        const ctx = cvs.getContext('2d');
        ctx.drawImage(im, 0, 0);
        return ctx.getImageData(0, 0, cvs.width, cvs.height);
      }));
      const { width, height } = frames[0];
      if (frames.some(f => f.width !== width || f.height !== height)) throw new Error('Image dimensions differ.');
      return { width, height, shown: frames[0].data, empty: frames[1].data, repeat: frames[2]?.data };
    }, files.map(f => f.png));
    const result = await page.evaluate(compareFigure, args);
    console.log(JSON.stringify({ sha256: files.map(f => f.hash), ...result }, null, 2));
    if (result.invalidCount) process.exitCode = 1;
  } finally { await browser.close(); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
