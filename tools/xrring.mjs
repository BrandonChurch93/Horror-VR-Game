// node tools/xrring.mjs
// Does the thin amber ring show? (the lead's mail 424 of Dec 15: "whether the ring shows in the dark at J5, J10, J11 and J6
// (a number or a picture)"). The ring is the one shape of mine at a fault whose buttons are the room's own (src/xr/fix.js,
// R320): it lies round the button the count is in. On the emulated Meta Quest 3 (iwer), at each fault of the table that has
// buttons, from the map's own standing place, the fault broken and no hand at it, two pairs of pictures are made that differ
// in nothing but the ring (the number `fix.seen`, the distance within which the ring is drawn, is set under 0 for the second
// of a pair and put back): one pair with the flashlight on and pointed at the button, one with the flashlight off. The
// picture points of the left eye that are not alike in a pair are the ring as it is seen there. Said for each pair:
//   how many picture points the ring is, and how wide and high the box round them
//   their level with the ring (0 to 255: 0.2126 R + 0.7152 G + 0.0722 B) and their colour, the level of the same points
//   without it (what the ring lies on), and the level of what is round it within a few picture points
//   which room lights were on at the picture, and the level of the whole left eye
// MEASURE lines, one PASS or FAIL line (the ring was found at every fault asked for, in both pairs), XRRING PASS (exit 0) or
// XRRING FAIL (exit 1). The whole result goes to out/work/xrring.json (a folder git leaves alone).
// What this cannot know: whether a ring this thin is seen in a real headset, whose picture points are finer and whose black
// is not a screen's. UNKNOWN until Brandon plays on the Quest 3. No bar is set here on how well it must show.
//   --only J5,J6                the faults (of those with buttons)
//   --width 1600 --height 800   the emulator's window (each eye half of it)
//   --seed 1                    the night's number
//   --head 1.7                  the height of the emulated head over the play space's floor, m
//   --shot out/work/ring/x.jpg  also writes, for each fault, x-<code>-dark.jpg and x-<code>-lit.jpg (both eyes side by side,
//                               as drawn, with the ring) and x-<code>-near.jpg (the ring's place in the left eye six times
//                               as large: flashlight on with and without the ring, flashlight off with and without it)
//   --dist [folder]             draws from the built game (dist/, or the folder given) instead of the source
//   --tell                      says on the way what was done (to stderr)
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 1600, height: 800, seed: 1, head: 1.7 });
const HEAD = +a.head, SEED = +a.seed >>> 0, size = { width: +a.width, height: +a.height };
if (!(HEAD > 0.2 && HEAD < 2.5)) throw new Error('--head wants metres, as --head 1.7');
const r = (v, n = 2) => (v == null ? null : Math.round(v * 10 ** n) / 10 ** n), degOf = (v) => (v * 180) / Math.PI;
const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const { XR } = await import('../src/xr/numbers.js');
const ONLY = typeof a.only === 'string' ? a.only.split(',').map((c) => c.trim()).filter(Boolean) : null;
const CODES = Object.keys(XR.fix.jobs).filter((c) => XR.fix.jobs[c].kind === 'buttons' && (!ONLY || ONLY.includes(c)));
if (!CODES.length) throw new Error('--only names no fault with buttons of the table fix.jobs');
const JOB_TIMES = nav.jobs.map((_, i) => 2 + i);            // every fault breaks, one a second from 2 s on (tools/xrfix.mjs)

const T0 = Date.now();
const measures = [], out = { when: new Date().toISOString(), window: size, seed: SEED, head: HEAD, codes: CODES, jobs: {} };
const tell = (text) => { if (a.tell) console.error(`  . ${Math.round((Date.now() - T0) / 1000)} s  ${text}`); };
const measure = (text) => { measures.push(text); console.log(`MEASURE  ${text}`); };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
out.emulator = `iwer ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version}, Meta Quest 3`;

const serveFrom = async (dir) => { const { preview } = await import('vite'); const sv = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dir }, preview: { host: '127.0.0.1', port: 4188 } });
  return { url: sv.resolvedUrls.local[0], close: () => Promise.race([Promise.resolve(sv.httpServer.close()).catch(() => {}), new Promise((r2) => setTimeout(r2, 1500))]) }; };
const site = typeof a.dist === 'string' && a.dist ? await serveFrom(a.dist) : await serve({ dist: !!a.dist });
const browser = await launch();
const withHeadset = {
  newPage: async (o) => {
    const page = await browser.newPage(o);
    await page.addInitScript({ path: emulator });
    await page.addInitScript(() => { const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true }); d.installRuntime({ forceInstall: true }); window.__headset = d; });
    return page;
  },
};
let errors = [], stoppedAt = null;
try {
  const opened = await openGame(withHeadset, site.url, { mode: 'live', seed: SEED }, size);
  const page = opened.page; errors = opened.errors; out.commit = opened.info.commit;
  const xr = (f, arg) => page.evaluate(f, arg);
  const state = () => xr(() => window.__gameXR.state());
  const after = (steps) => xr((n) => window.__gameXR.after(n), steps);
  const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
  const holdAt = (per) => xr((p) => window.__gameXR.hold(true, p), per);
  const headTo = (x, y, z) => xr(([x2, y2, z2]) => { const d = window.__headset; d.position.set(x2, y2, z2); d.quaternion.set(0, 0, 0, 1); }, [x, y, z]);
  const button = (hand, id, v) => xr(([h, i, v2]) => window.__headset.controllers[h].setButtonValueImmediate(i, v2), [hand, id, v]);
  const lookAt = (x, z, tx, tz) => degOf(Math.atan2(-(tx - x), -(tz - z)));
  const fx = (name, ...list) => xr(([n, l]) => window.__fx[n](...l), [name, list]);

  await installHand(page, HEAD, false);      // window.__fx: the emulated hands (tools/xrfixdo.mjs)
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: 240000 });
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  out.ring = { thick: N.fix.ring, seen: N.fix.seen, radius: Object.fromEntries(CODES.map((c) => [c, N.fix.jobs[c].ring ?? N.fix.jobs[c].r])) };
  await holdAt(10);
  await headTo(0, HEAD, 0);
  // a night in which nothing wakes and every fault breaks in its first seconds
  await xr(([times]) => { const R = window.__gameXR.rules; R.wakes = [100000, 100000, 100000]; R.jobs.times = times; R.jobs.jitter = 0; R.night = 36000; }, [JOB_TIMES]);
  await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 3600, 1);
  await button('right', 'trigger', 1); let st = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
  await after(2);
  if (st.phase !== 'night') stoppedAt = 'the night did not start on the trigger';
  else {
    await holdAt(60);
    for (let k = 0; k < 40; k++) { const f = (await xr(() => window.__game.night())).faults; if (CODES.every((c) => f.some((q) => q.code === c && q.fixedAt < 0))) break; await after(1); }
    await holdAt(3);
    const T = await xr(() => window.__game.things());
    const png = async () => (await xr(() => window.__gameXR.picture('image/png'))).url;
    const light = async (on) => { if ((await state()).game.torch !== on) { await button('right', 'trigger', 1); await after(1); await button('right', 'trigger', 0); await after(2); } return (await state()).game.torch; };
    const ringOn = (on) => xr(([v]) => { window.__gameXR.numbers.fix.seen = v; }, [on ? N.fix.seen : -1]);
    const lit = () => xr(() => window.__game.night().lit);
    // the night's own beacon over the hoist button pulses while J5 is broken: its strength as each picture is taken
    const lamp = () => xr(() => { try { const d = window.__game.things().dome; return (typeof d === 'function' ? d() : d)?.light ?? null; } catch { return null; } });
    // a pair of pictures that differ in the ring alone, and a third without it (what else differs from one picture to the next)
    const pair = async () => {
      await ringOn(true); let q = await after(3); const p = q.fix.pieces;
      const beacon = [await lamp()], withRing = await png(), drawn = Object.fromEntries(CODES.map((c) => [c, !!p[c].buttons?.[Math.max(0, p[c].turn)]?.ring]));
      await ringOn(false); await after(3); beacon.push(await lamp()); const without = await png(); await after(2); beacon.push(await lamp()); const again = await png();
      await ringOn(true); q = await after(2);
      return { withRing, without, again, drawn, beacon, torch: q.game.torch, lit: await lit() };
    };
    const calc = await browser.newPage();
    const count = (set) => calc.evaluate(async ([A, B, B2, D, E, E2]) => {
      const data = async (url) => { const im = new Image(); im.src = url; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
      const lev = (d, i) => 0.2126 * d[4 * i] + 0.7152 * d[4 * i + 1] + 0.0722 * d[4 * i + 2];
      const unlike = (p, q, i) => Math.max(Math.abs(p[4 * i] - q[4 * i]), Math.abs(p[4 * i + 1] - q[4 * i + 1]), Math.abs(p[4 * i + 2] - q[4 * i + 2]));
      const one = async (A2, B3, B4) => {
        const [wa, wo, ag] = await Promise.all([A2, B3, B4].map(data)), W = wa.width, H = wa.height, N2 = W * H, half = W / 2;
        const mask = new Uint8Array(N2); let n = 0, noise = 0, x0 = W, x1 = -1, y0 = H, y1 = -1, most = 0;
        for (let i = 0; i < N2; i++) {
          if (i % W >= half) continue;                                   // the left eye
          if (unlike(wo.data, ag.data, i) > 0) { noise++; continue; }      // what changes from one picture to the next by itself
          const m = unlike(wa.data, wo.data, i); if (m <= 6) continue;
          mask[i] = 1; n++; if (m > most) most = m; const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
        const wholeOf = (d) => { let t = 0; for (let i = 0; i < N2; i++) if (i % W < half) t += lev(d.data, i); return t / (N2 / 2); };
        return { W, H, N2, half, points: n, noise, mostUnlike: most, box: n ? [x0, y0, x1, y1] : null, mask, wholes: [wholeOf(wa), wholeOf(wo), wholeOf(ag)], wa, wo };
      };
      // other: the other pair at the same button. Where this pair is spoiled by a light of the night's that pulses (the beacon
      // over the hoist button, the strobe of the Armour hall, a tell-tale that blinks): it differs in far more points than a
      // ring has (the light changed between the picture with the ring and the one without), or far more points than that
      // change by themselves from one picture without the ring to the next (and are left out of the count, the ring's own
      // among them), and the other pair is not so, the ring's points are those of the other pair:
      // the head has not moved between them. The level of the ring is then set against what is round it in the same picture.
      const levels = (o, other) => {
        const { W, H, N2, half, wa, wo } = o; let mask = o.mask, n = o.points, from = 'pair'; const unlikeAll = n;
        const MOST = 4000, spoiled = (q) => q.points > MOST || q.noise > MOST;      // picture points: no ring is near that large (the largest measured: 197)
        // (seen Dec 15 at J11, with night-47 on build) A tell-tale whose blink falls between the picture with the ring and the
        // one without it lights its small plate alone: far fewer points than MOST, yet ten times a ring's (1,075 beside 104).
        // The ring is the same ring in both pairs and the head has not moved: a pair with more than half again as many
        // points as the other is spoiled so, and the other pair's points are the ring's
        const swollen = other.points > 0 && n > 1.5 * other.points;
        if ((spoiled(o) || swollen) && other.points && !spoiled(other)) { mask = other.mask; n = other.points; o.box = other.box; o.mostUnlike = null; from = 'other'; }
        const [x0, y0, x1, y1] = o.box ?? [0, 0, -1, -1];
        const R = Math.max(3, Math.round(W / 260)), round = new Uint8Array(N2);
        if (n) for (let y = Math.max(0, y0 - R); y <= Math.min(H - 1, y1 + R); y++) for (let x = Math.max(0, x0 - R); x <= Math.min(half - 1, x1 + R); x++) { const i = y * W + x; if (mask[i]) continue; let near = false; for (let v = -R; v <= R && !near; v++) for (let u = -R; u <= R && !near; u++) { const xx = x + u, yy = y + v; if (xx >= 0 && yy >= 0 && xx < half && yy < H && mask[yy * W + xx]) near = true; } if (near) round[i] = 1; }
        const over = (d, m) => { let sum = 0, k = 0, lo = 255, hi = 0, rgb = [0, 0, 0]; for (let i = 0; i < N2; i++) if (m[i]) { const v = lev(d, i); sum += v; k++; if (v < lo) lo = v; if (v > hi) hi = v; for (let c = 0; c < 3; c++) rgb[c] += d[4 * i + c]; } return { points: k, mean: k ? sum / k : null, least: k ? lo : null, most: k ? hi : null, rgb: rgb.map((v) => (k ? v / k : null)) }; };
        return { W, H, points: n, noise: o.noise, mostUnlike: o.mostUnlike, box: o.box, around: R, ring: over(wa.data, mask), behind: over(wo.data, mask), round: over(wo.data, round), roundWith: over(wa.data, round), from, unlikeAll, wholes: o.wholes, whole: o.wholes[0], wa, wo };
      };
      const l0 = await one(A, B, B2), d0 = await one(D, E, E2), lit2 = levels({ ...l0 }, d0), dark = levels({ ...d0 }, l0);
      const jpg = (d) => { const c = document.createElement('canvas'); c.width = d.width; c.height = d.height; c.getContext('2d').putImageData(d, 0, 0); return c.toDataURL('image/jpeg', 0.88); };
      // the ring's place in the left eye, six times as large: flashlight on with and without, flashlight off with and without
      const b = lit2.box ?? dark.box; let near = null;
      if (b) {
        const pad = 24, x0 = Math.max(0, b[0] - pad), y0 = Math.max(0, b[1] - pad), w = Math.min(lit2.W / 2, b[2] + pad) - x0, h = Math.min(lit2.H, b[3] + pad) - y0, K = 6;
        const c = document.createElement('canvas'); c.width = 4 * w * K; c.height = h * K; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
        [lit2.wa, lit2.wo, dark.wa, dark.wo].forEach((d, i) => { const t = document.createElement('canvas'); t.width = d.width; t.height = d.height; t.getContext('2d').putImageData(d, 0, 0); x.drawImage(t, x0, y0, w, h, i * w * K, 0, w * K, h * K); });
        near = c.toDataURL('image/jpeg', 0.88);
      }
      const pics = { lit: jpg(lit2.wa), dark: jpg(dark.wa), near };
      for (const o of [lit2, dark]) { delete o.wa; delete o.wo; }
      return { lit: lit2, dark, pics };
    }, set);
    const save = (code, tag, url) => { if (!a.shot || !url) return null; const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${code}-${tag}$1`)); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64')); return path.relative(ROOT, file); };

    for (const code of CODES) {
      const f = T.faults.find((q) => q.code === code), spec = XR.fix.jobs[code], job = MAP.jobs.find((j) => j.code === code), rec = out.jobs[code] = { code, room: job.room };
      const pitch = degOf(Math.atan2(spec.height - HEAD, Math.max(0.2, Math.hypot(f.node[0] - f.x, f.node[1] - f.z) - spec.off))) * 0.65;
      let s = await fx('stand', f.node[0], f.node[1], lookAt(f.node[0], f.node[1], f.x, f.z), pitch);
      if (!s) { rec.why = 'the body could not be stood at the map\'s place'; continue; }
      const p = s.fix.pieces[code], b = p.buttons?.[Math.max(0, p.turn)];
      rec.real = !!p.real; rec.stood = [r(s.game.x), r(s.game.z)];
      // the ring as the page has it at this button: its radius, and the room's body it goes round (measured by the page on the body's own nodes)
      rec.ringR = p.ringR ?? null; rec.body = b ? { lift: b.lift ?? null, across: b.across ?? null, measured: !!b.measured } : null;
      if (!p.real || !b) { rec.why = 'the night poses no button for this fault on this page: no ring is drawn'; continue; }
      rec.face = b.face.map((v) => r(v, 3)); rec.far = r(Math.hypot(b.face[0] - s.game.x, b.face[1] - HEAD, b.face[2] - s.game.z), 3);
      // the left hand low at the body's side, out of the way of the button
      await xr(([y]) => { window.__headset.controllers.left.position.set(-0.3, y, -0.05); }, [HEAD - 0.75]);
      await light(true); await fx('light', ...b.face); await after(3);
      const A = await pair(); tell(`${code}: flashlight on: ring drawn ${A.drawn[code]}, rooms lit: ${A.lit.join(', ') || 'none'}`);
      const off = await light(false); await after(4);
      const D = await pair(); tell(`${code}: flashlight ${off ? 'STILL ON' : 'off'}: ring drawn ${D.drawn[code]}, rooms lit: ${D.lit.join(', ') || 'none'}`);
      await light(true);
      const got = await count([A.withRing, A.without, A.again, D.withRing, D.without, D.again]);
      rec.lit = { ...got.lit, drawn: A.drawn[code], torch: A.torch, rooms: A.lit, beacon: A.beacon }; rec.dark = { ...got.dark, drawn: D.drawn[code], torch: D.torch, rooms: D.lit, beacon: D.beacon };
      rec.files = { dark: save(code, 'dark', got.pics.dark), lit: save(code, 'lit', got.pics.lit), near: save(code, 'near', got.pics.near) };
      for (const [tag, o, what] of [['dark', rec.dark, 'the flashlight off'], ['lit', rec.lit, 'the flashlight on and pointed at the button']]) {
        measure(`${code} (${job.room}), ${what} (the flashlight on: ${o.torch}; room lights on: ${o.rooms.join(', ') || 'none'}; the ring drawn: ${o.drawn}): the ring is ${o.points} picture points of the left eye (${o.W / 2} by ${o.H})`
          + (o.points ? ` in a box ${o.box[2] - o.box[0] + 1} wide and ${o.box[3] - o.box[1] + 1} high; their level with the ring ${r(o.ring.mean, 1)} of 255 (the brightest ${r(o.ring.most, 1)}; colour ${o.ring.rgb.map((v) => Math.round(v)).join(', ')}); what is round it within ${o.around} picture points in the same picture: ${r(o.roundWith.mean, 1)}`
            + (o.from === 'pair' ? `; the same points without the ring: ${r(o.behind.mean, 1)}; the most one point changes with the ring: ${o.mostUnlike} of 255`
              : `; (a light of the night's changed between this pair's pictures: they differ in ${o.unlikeAll} points beside ${o.noise} that change by themselves, so the ring's points are those of the other pair at this button, the head not having moved)`) : '')
          + (o.beacon?.some((v) => v > 0) ? `; the night's beacon over the button as the three pictures were taken: ${o.beacon.map((v) => r(v, 2)).join(', ')} (it pulses between 1 and 10 while J5 is broken)` : '')
          + `; the whole left eye in the three pictures (with the ring, without, without again): ${o.wholes.map((v) => r(v, 1)).join(', ')} of 255; points that change by themselves from one picture to the next: ${o.noise}; the button's face ${rec.far} m from the head${rec.files[tag] ? `; picture ${rec.files[tag]}` : ''}`);
      }
      { const q = (await state()).fix.pieces[code], bq = q.buttons?.[Math.max(0, q.turn)]; rec.ringR = q.ringR ?? rec.ringR; if (bq) rec.body = { lift: bq.lift ?? null, across: bq.across ?? null, measured: !!bq.measured }; }
      measure(`${code}: the ring's radius is ${r(rec.ringR * 1000, 1)} mm` + (rec.body?.measured ? `, round a body of the room's that reaches ${r(rec.body.across * 1000, 1)} mm from its line of travel (measured by the page on the body's own nodes); the face the finger meets and the ring lies at is the body's front, ${r(rec.body.lift * 1000, 1)} mm in front of the point the night gives for the hand` : ' (the job\'s own number: the page could not measure the room\'s body)'));
      if (rec.files.near) measure(`${code}: ${rec.files.near}: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it`);
    }
  }
} catch (e) { stoppedAt = `the tool stopped: ${String(e?.stack ?? e).split('\n').slice(0, 3).join(' | ')}`; }
await browser.close(); await site.close();

const found = CODES.filter((c) => out.jobs[c]?.lit?.points > 0 && out.jobs[c]?.dark?.points > 0 && out.jobs[c].lit.drawn && out.jobs[c].dark.drawn);
const ok = !stoppedAt && !errors.length && found.length === CODES.length;
console.log(`${ok ? 'PASS' : 'FAIL'}  the ring is found in the pictures at every fault asked for, with the flashlight on and with it off: ${found.length} of ${CODES.length} (${CODES.map((c) => `${c}: ${out.jobs[c]?.why ?? `${out.jobs[c]?.dark?.points ?? 0} points in the dark, ${out.jobs[c]?.lit?.points ?? 0} in the light`}`).join('; ')})${stoppedAt ? `; ${stoppedAt}` : ''}${errors.length ? `; page errors: ${errors.slice(0, 3).join(' | ')}` : ''}`);
out.measures = measures; out.pass = ok; out.seconds = Math.round((Date.now() - T0) / 1000);
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'out/work/xrring.json'), JSON.stringify(out, null, 1));
console.log(`(${out.emulator}; commit ${out.commit ?? '?'}; ${out.seconds} s)`);
console.log(ok ? 'XRRING PASS' : 'XRRING FAIL');
process.exit(ok ? 0 : 1);
