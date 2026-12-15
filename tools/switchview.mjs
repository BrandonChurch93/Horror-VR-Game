// node tools/switchview.mjs [--tier quest|desktop] [--switches 6,7,8|all] [--strength N] [--tag name]
//   How bright the view at a light switch is with the room light on (finding 31 of the hand-play checker; ruled Dec 14, mail 240),
//   in the real 3D game in the test browser, measured as the Play settings builder's table was (its mail of 1:14 PM MT, Dec 14):
//   seed 5, a click starts the night, F puts the flashlight off (read back), the player is put on the game's own standing place for
//   the switch, facing it, E lights the room (read back from the night's state), the night is held at a rules step (R199), three
//   pictures are drawn and the page's own picture is taken, 960 by 540, the words on the screen in it. Brightness is Rec. 709 from
//   the 8-bit values. One fresh page a switch.
//   For each switch: the mean of the view of 255 with the light off and with it on; with it on also the share of the view at 250
//   or more of brightness and the share with one of the three colours at 250 or more.
//   Then the corridor's measure point (config/measure.json, `corridor`: from its west end along its length): the mean with the
//   corridor's light off and on, and whether the light reads as on by the hand-play checker's own measure (tools/play-switches.mjs:
//   the mean rises by 10 of 255 or more and a quarter of the view or more changes by more than 12 of 255).
//   --strength N: the lamps that have a strength of their own in config/rules.json (stage.lamp.candelaOf) are set to N for this
//   run, as a test sets a number (for the row before the cure: 70).
//   Checks: with the light on no switch measured reads higher than the bar of mail 240 (the brightest of the 13 switches outside
//   the corridor at 70 in that table: 193.8 on the Quest setting, 184.5 on the desktop setting); the corridor's light reads as on
//   from its measure point; no page error.
//   Record: out/switchview[-tag]-<tier>.json. Pictures: out/work/switchview/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve, launch, openGame, args } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = args({ tier: 'quest', switches: '6,7,8', strength: '', tag: '' });
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), spots = read('data/lampspots.json').spots, POINT = read('config/measure.json').points.find((p) => p.id === 'corridor');
const dir = path.join(ROOT, 'out/work/switchview');
fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now(), SEED = 5;
const BAR = { quest: 193.8, desktop: 184.5 };          // ruled by the lead, mail 240 of Dec 14, from the Play settings builder's table; not a number of the kit
const RISE = 10, CHANGE = 12, SHARE = 0.25;            // the hand-play checker's own measure of "the room lights up" (tools/play-switches.mjs)
const own = rules.stage.lamp.candelaOf ?? {}, strength = a.strength === '' ? null : Number(a.strength);
const list = String(a.switches) === 'all' ? map.switches.map((_, i) => i + 1) : String(a.switches).split(',').map(Number);
const name = `switchview${a.tag ? '-' + a.tag : ''}-${a.tier}`;

let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const record = { tier: a.tier, seed: SEED, picture: size, lampStrength: { default: rules.stage.lamp.candela, ofTheirOwn: strength === null ? own : Object.fromEntries(Object.keys(own).map((k) => [k, strength])), ...(strength === null ? {} : { setForThisRun: strength }) }, bar: BAR[a.tier] ?? null, switches: [] };

const site = await serve({ dist: !!a.dist }), browser = await launch(), errors = [];
try {
  const open = async () => {
    const { page, errors: e } = await openGame(browser, site.url, { mode: 'live', seed: SEED, tier: a.tier }, size);
    const P = await playing(page), { G } = P;
    if (strength !== null) for (const k of Object.keys(own)) if (!(await G(([p, v]) => window.__game.set(p, v), [`stage.lamp.candelaOf.${k}`, strength]))) throw new Error('could not set the strength of ' + k);
    await P.click();
    if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
    if (await G(() => window.__game.night().player.flashlight)) await P.tap('KeyF');
    await P.within(() => !window.__game.night().player.flashlight, null, 3);
    const drawn = (n) => page.evaluate((n) => new Promise((done) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : done()); f(); }), n);
    // the night held at its next rules step, three pictures drawn, the page's own picture
    const held = async (file) => {
      const n = (await G(() => window.__game.night().step)) + 1;
      await G((n) => window.__game.holdAt(n), n); await page.waitForFunction((n) => window.__game.night().step >= n, n, { timeout: 120000 }); await drawn(3);
      const png = await page.screenshot(); fs.writeFileSync(path.join(dir, file), png);
      const s = await G(() => { const n = window.__game.night(); return { step: n.step, flashlight: n.player.flashlight, lit: n.lit }; });
      await G(() => window.__game.holdAt());
      return { png: png.toString('base64'), ...s };
    };
    // E at the switch the player stands at; true once the night's state has the room lit
    const light = async (room) => { await P.within(() => /light on/.test(window.__game.screen().prompt ?? ''), null, 8); await P.tap('KeyE'); const r = await P.within((room) => window.__game.night().lit.includes(room), room, 16); await P.pass(2); return r.ok; };
    return { page, P, G, held, light, close: async () => { errors.push(...e); await page.close(); } };
  };
  // in the page: the brightness of one picture, or of two and how they differ
  const bright = (page, b64, other) => page.evaluate(async ([b64, other, CHANGE]) => {
    const px = async (s) => { const im = await createImageBitmap(await (await fetch('data:image/png;base64,' + s)).blob()), c = new OffscreenCanvas(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, im.width, im.height).data; };
    const d = await px(b64), n = d.length / 4, Y = (q, i) => 0.2126 * q[i * 4] + 0.7152 * q[i * 4 + 1] + 0.0722 * q[i * 4 + 2];
    let sum = 0, hi = 0, col = 0; for (let i = 0; i < n; i++) { const y = Y(d, i); sum += y; if (y >= 250) hi++; if (d[i * 4] >= 250 || d[i * 4 + 1] >= 250 || d[i * 4 + 2] >= 250) col++; }
    const out = { mean: +(sum / n).toFixed(1), at250OrMoreIn100: +(100 * hi / n).toFixed(1), aColourAt250OrMoreIn100: +(100 * col / n).toFixed(1) };
    if (other) { const o = await px(other); let ch = 0; for (let i = 0; i < n; i++) if (Math.abs(Y(d, i) - Y(o, i)) > CHANGE) ch++; out.changedShare = +(ch / n).toFixed(3); }
    return out;
  }, [b64, other ?? null, CHANGE]);

  for (const no of list) {
    const sw = map.switches[no - 1];
    if (!sw) { record.switches.push({ switch: no, notTaken: 'the map has no such switch' }); continue; }
    const g = await open();
    try {
      const place = (await g.G(() => window.__game.things().switches)).find((q) => q.i === no - 1);
      const lamp = Math.min(...spots.filter((s) => s.room === sw.room).map((s) => Math.hypot(s.x - sw.x, s.z - sw.y, s.lamp - rules.stage.switchAt)));
      const row = { switch: no, room: sw.room, at: [sw.x, sw.y], stoodAt: place.node.map((v) => +v.toFixed(2)), metresFromThePlateToTheNearestLamp: +lamp.toFixed(2) };
      if (!(await g.G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [place.node[0], place.node[1], place.x, place.z]))) { row.notTaken = 'the player could not be put on the standing place'; record.switches.push(row); continue; }
      const off = await g.held(`${name} switch ${no} light off.png`);
      const lit = await g.light(sw.room);
      if (!lit) { row.notTaken = 'the room did not light at E'; record.switches.push(row); continue; }
      const on = await g.held(`${name} switch ${no} light on.png`);
      row.off = { step: off.step, ...(await bright(g.page, off.png)) };
      row.on = { step: on.step, flashlight: on.flashlight, lit: on.lit.includes(sw.room), ...(await bright(g.page, on.png)) };
      record.switches.push(row); console.log(JSON.stringify(row));
    } finally { await g.close(); }
  }
  // the corridor from its measure point, its light off and on (lit at its first switch, then the player put back)
  {
    const g = await open();
    try {
      const sws = (await g.G(() => window.__game.things().switches)).filter((q) => q.room === 'corridor'), eye = POINT.eye, aim = POINT.aim;
      let at = null;
      for (const dx of [0, 0.1, 0.2, 0.3, 0.5, 0.8]) if (await g.G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [eye[0] + dx, eye[2], aim[0], aim[2]])) { at = [+(eye[0] + dx).toFixed(2), eye[2]]; break; }
      const row = { point: 'corridor', what: POINT.what, asked: [eye[0], eye[2]], at, aim: [aim[0], aim[2]] };
      if (at && sws.length) {
        const off = await g.held(`${name} corridor point light off.png`);
        await g.G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [sws[0].node[0], sws[0].node[1], sws[0].x, sws[0].z]);
        const lit = await g.light('corridor');
        await g.G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [at[0], at[1], aim[0], aim[2]]); await g.P.pass(0.5);
        const on = await g.held(`${name} corridor point light on.png`);
        row.litAt = `corridor switch ${sws[0].i + 1}`; row.lit = lit && on.lit.includes('corridor');
        row.off = { step: off.step, ...(await bright(g.page, off.png)) };
        row.on = { step: on.step, flashlight: on.flashlight, ...(await bright(g.page, on.png, off.png)) };
        row.rise = +(row.on.mean - row.off.mean).toFixed(1);
        row.readsAsOn = row.lit && row.rise >= RISE && row.on.changedShare >= SHARE;
      } else row.notTaken = 'the player could not be put at the measure point';
      record.corridorPoint = row; console.log(JSON.stringify(row));
    } finally { await g.close(); }
  }
  const taken = record.switches.filter((r) => r.on), bar = BAR[a.tier];
  say('every switch asked for was measured', taken.length === list.length, { notTaken: record.switches.filter((r) => !r.on).map((r) => `${r.switch}: ${r.notTaken}`) });
  say(`with the room light on and the flashlight off, no switch measured reads higher than the bar (${bar} of 255 on this setting)`, taken.length > 0 && taken.every((r) => r.on.mean <= bar && r.on.lit && !r.on.flashlight), { means: taken.map((r) => `switch ${r.switch} ${r.on.mean}`).join('; ') });
  say(`from the corridor's measure point the light still reads as on (the mean rises by ${RISE} or more and ${SHARE * 100} in 100 of the view or more changes by more than ${CHANGE})`, !!record.corridorPoint?.readsAsOn, { off: record.corridorPoint?.off?.mean ?? null, on: record.corridorPoint?.on?.mean ?? null, rise: record.corridorPoint?.rise ?? null, changedShare: record.corridorPoint?.on?.changedShare ?? null });
  say('the page gave no error', errors.length === 0, { errors });
}
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.writeFileSync(path.join(ROOT, `out/${name}.json`), JSON.stringify(record, null, 1) + '\n');
const ok = checks.filter((c) => c.ok).length;
console.log(`SWITCH VIEW ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${checks.length} checks, switches ${list.join(', ')}, ${a.tier}${strength === null ? '' : ', the lamps with a strength of their own set to ' + strength}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/${name}.json. Pictures: out/work/switchview/.`);
