// node tools/stand.mjs [--tier desktop] [--dist]
// R111: window.__game.stand(id, x, z, faceX, faceZ), the test-only way to stand a creature's stand-in at a place, facing a point.
// In a night, with the player stood in the Great Hall with the flashlight on, each of the three is stood 3 m and then 6 m in
// front of the player, facing the player (each is stood once at the start of the night, before any has woken). Checked for
// each: the call says yes; the game draws it at that place; it is in the picture (the picture with it and the picture with it
// left out differ in 12 squares of 4 pixels or more by more than 12 of 255, and in more than two pictures without it do);
// 3 seconds later it is at the same place, the rules still have it asleep and the night goes on. Then: with all three stood
// within 3 m for 10 seconds nobody is caught; let go, each is drawn where it waits again; and in a second night, one the
// rules have woken cannot be stood (the call says no and it stays where the rules have it).
// Pictures in out/work/stand/ (not committed), record out/stand.json.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';

const a = args({ tier: 'desktop' });
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const dir = path.join(ROOT, 'out/work/stand'); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, ids = ['statue', 'lamp', 'listener'], me = [24, 21.5], ahead = [1, 0];
// how many squares of 4 by 4 pixels differ between two pictures by more than 12 of 255 on average (Rec. 709 brightness): the
// measure of tools/standcheck.mjs, under which the dust and the grain count for nothing
const differ = (page, p, q) => page.evaluate(async ([p, q]) => {
  const px = async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
  const A = await px(p), B = (await px(q)).data, W = A.width, H = A.height; let n = 0;
  for (let y = 0; y + 4 <= H; y += 4) for (let x = 0; x + 4 <= W; x += 4) {
    let d = 0;
    for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) { const i = ((y + v) * W + x + u) * 4; d += 0.2126 * (A.data[i] - B[i]) + 0.7152 * (A.data[i + 1] - B[i + 1]) + 0.0722 * (A.data[i + 2] - B[i + 2]); }
    if (Math.abs(d / 16) > 12) n++;
  }
  return n;
}, [p.toString('base64'), q.toString('base64')]);

const site = await serve({ dist: !!a.dist }), browser = await launch(), rows = [], pageErrors = [];
const say = (check, ok, more = {}) => { const r = { check, ok: !!ok, ...more }; rows.push(r); console.log(JSON.stringify(r)); };
try {
  // ---- the first night: each of the three, stood at 3 m and at 6 m
  {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 1, tier: a.tier }, size);
    const P = await playing(page), { G } = P, until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
    await P.click();
    if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
    const shot = async (file) => { await P.pass(0.2); return page.screenshot({ path: path.join(dir, file), type: 'png', timeout: 180000 }); };
    say('the player stands in the Great Hall, looking east', await G(([m, d]) => window.__game.put(m[0], m[1], m[0] + d[0] * 10, m[1] + d[1] * 10), [me, ahead]), { at: me });
    // first of all, each is stood where it is and let go: that puts its wake off for the night (the first wakes 30 s in)
    const first = []; for (const id of ids) { first.push(await G((id) => window.__game.stand(id, 0, 0), id)); first.push(await G((id) => window.__game.stand(id), id)); }
    say('at the start of the night each of the three can be stood and let go, which puts its wake off for the night', first.every((f) => f === true), { said: first });
    say('before a place is given, stand() with a name the game does not know says no', (await G(() => window.__game.stand('wolf', 1, 1, 0, 0))) === false);
    for (const [i, id] of ids.entries()) for (const far of [3, 6, 0]) {
      if (!far) { await G((id) => window.__game.stand(id), id); continue; }            // let go, so that the next one is alone in the picture
      const at = [me[0] + ahead[0] * far, me[1] + ahead[1] * far];
      const yes = await G(([id, at, me]) => window.__game.stand(id, at[0], at[1], me[0], me[1]), [id, at, me]);
      const withIt = await shot(`${id}-${far}m-${a.tier}.png`);
      await G((i) => window.__game.leaveOut(i, true), i); const without = await shot(`${id}-${far}m-${a.tier}-left-out.png`), again = await shot(`${id}-${far}m-${a.tier}-left-out-again.png`); await G((i) => window.__game.leaveOut(i, false), i);
      const seen = await differ(page, withIt, without), noise = await differ(page, without, again), drawn = await G((i) => window.__game.screen().creatures[i], i);
      await P.pass(3);
      const later = await G((i) => ({ drawn: window.__game.screen().creatures[i], rules: window.__game.night().creatures[i], phase: window.__game.screen().phase }), i);
      const there = (d) => d.shown && Math.hypot(d.at[0] - at[0], d.at[2] - at[1]) < 0.011 && Math.abs(d.at[1]) < 0.011;
      say(`${id} stood ${far} m in front of the player`, yes === true && there(drawn) && seen >= 12 && seen > noise && there(later.drawn) && later.rules.awake === false && later.phase === 'night',
        { said: yes, askedFor: at, drawnAt: drawn.at, squaresItChanges: seen, squaresTheDustChanges: noise, threeSecondsLater: later.drawn.at, rulesHaveItAwake: later.rules.awake, phase: later.phase });
    }
    // all three within 3 m, 10 seconds: nobody is caught
    for (const [i, id] of ids.entries()) await G(([id, x, z, me]) => window.__game.stand(id, x, z, me[0], me[1]), [id, me[0] + 2.5, me[1] + (i - 1) * 1.2, me]);
    await shot(`all-three-${a.tier}.png`); await P.pass(10);
    const after = await G(() => ({ phase: window.__game.screen().phase, awake: window.__game.night().creatures.map((c) => c.awake), t: window.__game.night().t }));
    say('all three stood within 3 m of the player for 10 seconds: nobody is caught, the rules have none awake', after.phase === 'night' && after.awake.every((w) => !w), after);
    // let go: drawn where each waits again
    const waits = ids.map((id) => { const w = map.creatures.find((c) => c.id === id || (id === 'lamp' && c.id === 'lamplighter')).wake; return [w.x, w.y]; });      // where the map has each waiting
    const gone = []; for (const id of ids) gone.push(await G((id) => window.__game.stand(id), id));
    await P.pass(0.5);
    const back = await G(() => window.__game.screen().creatures);
    say('let go (stand(id) with no place), each is drawn where it waits: the Statue on its plinth, the other two out of sight',
      gone.every((g) => g === true) && back[0].shown && Math.hypot(back[0].at[0] - waits[0][0], back[0].at[2] - waits[0][1]) < 0.05 && back[0].at[1] > 0.1 && !back[1].shown && !back[2].shown, { said: gone, drawn: back, theMapHasThemWaitingAt: waits });
    pageErrors.push(...errors); await page.close();
  }
  // ---- a second night: one the rules have woken cannot be stood
  {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 1, tier: a.tier }, size);
    const P = await playing(page), { G } = P, until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
    await P.click();
    if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
    const woke = await until(() => window.__game.night().creatures.some((c) => c.awake), null, 90);
    const who = await G(() => window.__game.night().creatures.findIndex((c) => c.awake));
    const yes = woke ? await G(([id, me]) => window.__game.stand(id, me[0] + 3, me[1], me[0], me[1]), [ids[who], me]) : null;
    await P.pass(0.5);
    const d = woke ? await G((i) => ({ drawn: window.__game.screen().creatures[i].at, rules: window.__game.night().creatures[i] }), who) : null;
    say('a creature the rules have woken cannot be stood: the call says no and it is not drawn at the place asked for',
      woke && yes === false && Math.hypot(d.drawn[0] - (me[0] + 3), d.drawn[2] - me[1]) > 0.5, { who: ids[who] ?? null, said: yes, drawnAt: d?.drawn ?? null, rulesHaveItAt: d ? [d.rules.x, d.rules.z] : null });
    pageErrors.push(...errors); await page.close();
  }
} finally { await browser.close(); await site.close(); }
say('no page errors', !pageErrors.length, { errors: pageErrors });
const pass = rows.every((r) => r.ok);
fs.writeFileSync(path.join(ROOT, 'out/stand.json'), JSON.stringify({ tier: a.tier, pass, rows }, null, 1) + '\n');
console.log(`STAND ${pass ? 'PASS' : 'FAIL'}: ${rows.filter((r) => r.ok).length} of ${rows.length} checks (out/stand.json, pictures in out/work/stand/)`);
process.exit(pass ? 0 : 1);
