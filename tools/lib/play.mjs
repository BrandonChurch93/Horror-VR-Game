// For the checks that play the game in the test browser (smoke, flow, things).
// They wait on the game's own steps, never on seconds: a slow machine draws fewer pictures, and a key or a click reaches the page
// only between two of them, so a wait counted in seconds means a different thing on every machine. A limit here is in seconds of
// GAME time (60 body steps each; the title, the night and a catch all step), and every answer says how many pictures and steps
// went by. Behind each wait stands one long limit in real time (WALL), only so that a page that has died does not hang a check.
export const WALL = 15 * 60000;

export async function playing(page) {
  await page.evaluate(() => {
    if (window.__t) return;
    const t = window.__t = { down: {}, up: {}, mouse: 0 };
    addEventListener('keydown', (e) => { if (!e.repeat) t.down[e.code] = (t.down[e.code] ?? 0) + 1; }, true);
    addEventListener('keyup', (e) => { t.up[e.code] = (t.up[e.code] ?? 0) + 1; }, true);
    addEventListener('mousedown', () => { t.mouse++; }, true);
  });
  const G = (fn, arg) => page.evaluate(fn, arg);
  const now = () => G(() => window.__game.clock());
  const seen = (fn, arg) => page.waitForFunction(fn, arg, { timeout: WALL }).then(() => true, () => false);

  // Waits until fn(arg) is true in the page, for at most `seconds` of game time. Answers { ok, pictures, steps }.
  async function within(fn, arg, seconds = 3) {
    const a = await now(), limit = a.steps + Math.round(seconds * 60);
    const end = await page.waitForFunction(([src, arg, limit]) => {
      let ok = false; try { ok = !!(0, eval)('(' + src + ')')(arg); } catch { ok = false; }
      return ok ? 'yes' : window.__game.clock().steps >= limit ? 'no' : false;
    }, [fn.toString(), arg ?? null, limit], { timeout: WALL }).then((h) => h.jsonValue(), () => 'dead');
    const b = await now();
    return { ok: end === 'yes', pictures: b.pictures - a.pictures, steps: b.steps - a.steps, ...(end === 'dead' ? { note: `the page gave no answer in ${WALL / 60000} minutes` } : {}) };
  }
  // `seconds` of game time go by
  const pass = (seconds) => within(() => false, null, seconds);
  // a key goes down, and the page has seen it; a key comes up, and the page has seen it
  async function down(key) { const n = await G((k) => window.__t.down[k] ?? 0, key); await page.keyboard.down(key); return seen(([k, n]) => (window.__t.down[k] ?? 0) > n, [key, n]); }
  async function up(key) { const n = await G((k) => window.__t.up[k] ?? 0, key); await page.keyboard.up(key); return seen(([k, n]) => (window.__t.up[k] ?? 0) > n, [key, n]); }
  // a press and a release. The game's keyboard keeps a press until it has been read once, so a tap between two slow pictures is not lost.
  async function tap(key) { return (await down(key)) && (await up(key)); }
  async function click(x = 480, y = 270) { const n = await G(() => window.__t.mouse); await page.mouse.click(x, y); return seen((n) => window.__t.mouse > n, n); }
  // adds up what several waits took, for one line of a check
  const took = (...rs) => ({ pictures: rs.reduce((n, r) => n + (r?.pictures ?? 0), 0), steps: rs.reduce((n, r) => n + (r?.steps ?? 0), 0) });
  return { G, now, within, pass, down, up, tap, click, took };
}
