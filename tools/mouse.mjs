// node tools/mouse.mjs           R393 (lead mail 497 of Dec 16, 2026): a page that may not take the mouse is still played. In the
//                                real game in the test browser, with the real mouse and the real keys, the same short night on
//                                six pages:
//                                  allowed   the page as it is: the browser gives the mouse
//                                  frame     the game inside another page that does not allow it (a sandboxed frame): the
//                                            browser's own refusal
//                                  refused   the browser answers with a promise that fails
//                                  throws    the browser throws at the asking
//                                  old       the browser gives no promise and tells the page by its event
//                                  none      the browser has no such thing to ask for
//                                On `allowed` the game is as it was: the mouse is taken at the start, turns the view with no
//                                button held, a click picks up and throws, and after the mouse is given back (as Esc does) a
//                                click on the view takes it again. On every other page: the click on Start throws nothing, no
//                                promise fails unheard, the page writes no error of its own; the title's help names the drag;
//                                the mouse moved with no button turns nothing; held down and dragged it turns the view by the
//                                same angle a pixel as on `allowed`; the first turn clears the tip; a click without a drag picks
//                                up and throws, and a drag does neither; W walks, F and Tab switch as before; the page asks for
//                                the mouse no more often than it says.
//   --only frame,none            these pages alone
//   --tier quest | desktop       the setting (else the page's own)
//   --dist                       the built game in dist/ (else the dev server)
// Ends `MOUSE PASS` or `MOUSE FAIL`, exit 0 or 1. Record: out/mouse.json.
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place and `set` puts the three wakes
// off. These are not balanced nights. The pages that refuse are made by a script that stands in for the
// browser's own function before the game loads; the frame is the browser's own refusal.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, args, ROOT } from './lib/harness.mjs';
import { WORDS } from '../src/game/input.js';

const a = args({});
const size = { width: 960, height: 540 }, T0 = Date.now(), PIXELS = 120, WALL = 10 * 60000;
const CASES = ['allowed', 'frame', 'refused', 'throws', 'old', 'none'].filter((c) => !a.only || String(a.only).split(',').includes(c));
const KEYS = WORDS.keys, DRAG = WORDS['keys, drag'];
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const r5 = (v) => +v.toFixed(5);

// what stands in for the browser's own function, before the game's code runs; every asking is counted
const STAND_IN = (kind) => {
  window.__asks = 0; window.__unheard = [];
  addEventListener('unhandledrejection', (e) => window.__unheard.push(String(e.reason)));
  const own = Element.prototype.requestPointerLock;
  if (kind === 'none') { delete Element.prototype.requestPointerLock; return; }
  Element.prototype.requestPointerLock = function (...rest) {
    window.__asks++;
    if (kind === 'refused') return Promise.reject(new DOMException('refused for the test', 'NotAllowedError'));
    if (kind === 'throws') throw new DOMException('thrown for the test', 'SecurityError');
    if (kind === 'old') { setTimeout(() => document.dispatchEvent(new Event('pointerlockerror')), 0); return undefined; }
    return own.apply(this, rest);
  };
};

const site = await serve({ dist: !!a.dist }), browser = await launch();
const record = { cases: {} };

async function one(kind) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 });
  await ctx.addInitScript(STAND_IN, kind);
  const page = await ctx.newPage(), lines = [], errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  // the lines of the page; not the browser's word on the test's own frame, which is no line of the game
  page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warning') && !/^An iframe which has both allow-scripts and allow-same-origin/.test(m.text())) lines.push(`${m.type()}: ${m.text()}`); });
  const qs = new URLSearchParams({ mode: 'live', seed: '1', ...(a.tier ? { tier: a.tier } : {}) }).toString(), url = site.url + '?' + qs;
  let F = page;
  if (kind === 'frame') {
    // a page of the same site that holds the game in a frame which may run scripts and may not take the mouse
    const body = `<!doctype html><body style="margin:0;background:#000"><iframe id="f" sandbox="allow-scripts allow-same-origin" src="${url}" style="border:0;width:${size.width}px;height:${size.height}px;display:block"></iframe></body>`;
    await page.route('**/__frame.html', (r) => r.fulfill({ contentType: 'text/html', body }));
    await page.goto(site.url + '__frame.html', { waitUntil: 'load' });
    F = await (await page.waitForSelector('#f')).contentFrame();
  } else await page.goto(url, { waitUntil: 'load' });
  await F.waitForFunction(() => window.__game, null, { timeout: 60000 });
  await Promise.race([F.evaluate(() => window.__game.ready), new Promise((_, rej) => setTimeout(() => rej(new Error('the game did not become ready in 90 s: ' + errors.join(' | '))), 90000))]);
  const G = (fn, arg) => F.evaluate(fn, arg);
  const steps = () => G(() => window.__game.clock().steps);
  // waits until fn(arg) is true in the page, for at most `seconds` of the game's own time
  async function within(fn, arg, seconds = 3) {
    const limit = (await steps()) + Math.round(seconds * 60);
    const end = await F.waitForFunction(([src, arg, limit]) => { let ok = false; try { ok = !!(0, eval)('(' + src + ')')(arg); } catch { ok = false; } return ok ? 'yes' : window.__game.clock().steps >= limit ? 'no' : false; }, [fn.toString(), arg ?? null, limit], { timeout: WALL }).then((h) => h.jsonValue(), () => 'dead');
    return end === 'yes';
  }
  const wait = (seconds) => within(() => false, null, seconds);
  const mouse = () => G(() => window.__game.mouse()), look = () => G(() => window.__game.look()), screen = () => G(() => window.__game.screen());
  const cx = size.width / 2, cy = size.height / 2, row = { kind };
  const refuses = kind !== 'allowed';

  // ---- the title
  for (const [p, v] of [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6]]) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  const t0 = await screen(), m0 = await mouse();
  row.title = { help: t0.help, start: t0.start, settings: t0.settings?.line ?? null, mouse: m0 };
  await F.locator('#play-desktop').click({ timeout: 90000 });
  await page.mouse.move(cx, cy);
  row.started = await within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20);
  await wait(0.5);
  const t1 = await screen(), m1 = await mouse();
  row.night = { help: t1.help, said: t1.said, settings: t1.settings?.line ?? null, mouse: m1, asks: await G(() => window.__asks) };

  // ---- the mouse moved with no button held
  const l0 = await look();
  await page.mouse.move(cx + PIXELS, cy, { steps: 8 }); await wait(0.3);
  const l1 = await look();
  row.noButton = { yaw: r5((l1.yaw - l0.yaw) / PIXELS), pitch: r5(l1.pitch - l0.pitch) };

  // ---- held down and dragged: to the right, then down
  if (refuses) await within(() => window.__game.night().t >= 4, null, 5);
  await page.mouse.move(cx, cy); await wait(0.2);
  const l2 = await look();
  row.beforeFirstPress = (await screen()).said;
  await page.mouse.down(); await wait(0.2);
  row.saidAtTheFirstPress = (await screen()).said; row.mouseAtTheFirstPress = await mouse();
  await page.mouse.move(cx + PIXELS, cy, { steps: 8 }); await wait(0.3);
  const l3 = await look();
  row.afterFirstTurn = (await screen()).said;
  await page.mouse.move(cx + PIXELS, cy + PIXELS / 2, { steps: 8 }); await wait(0.3);
  const l4 = await look();
  await page.mouse.up(); await wait(0.2);
  const l5 = await look();
  await page.mouse.move(cx, cy, { steps: 4 }); await wait(0.3);
  const l6 = await look();
  row.dragged = { yaw: r5((l3.yaw - l2.yaw) / PIXELS), pitch: r5((l4.pitch - l3.pitch) / (PIXELS / 2)), afterTheButtonCameUp: { yaw: r5((l6.yaw - l5.yaw) / PIXELS), pitch: r5(l6.pitch - l5.pitch) } };

  // ---- a thing that can be thrown: a drag takes nothing, a click without a drag picks it up, the next one throws it
  const things = await G(() => window.__game.things()), holding = () => G(() => window.__game.night().player.holding);
  let stood = null;
  for (const m of things.makers.filter((q) => q.canThrow)) {
    const places = [...(m.from ? [m.from] : []), ...[0.7, 1.0, 0.45].flatMap((r) => Array.from({ length: 12 }, (_, k) => [m.x + Math.cos(k * Math.PI / 6) * r, m.z + Math.sin(k * Math.PI / 6) * r]))];
    for (const p of places) {
      if (!(await G(([p, at]) => window.__game.put(p[0], p[1], at[0], at[1]), [p, [m.x, m.z]]))) continue;
      if (await within(() => /^Click: pick up /.test(window.__game.screen().prompt), null, 0.5)) { stood = { code: m.code, name: m.name, at: p.map((v) => +v.toFixed(2)) }; break; }
    }
    if (stood) break;
  }
  row.thing = stood;
  if (stood) {
    row.promptAtTheThing = (await screen()).prompt;
    if (refuses) {          // a drag there and a drag back (on the page that holds the mouse a press is the click, as it always was)
      await page.mouse.move(cx, cy); await page.mouse.down(); await page.mouse.move(cx + 40, cy, { steps: 4 }); await page.mouse.up(); await wait(0.5);
      await page.mouse.move(cx + 40, cy); await page.mouse.down(); await page.mouse.move(cx, cy, { steps: 4 }); await page.mouse.up(); await wait(0.5);
      row.afterADrag = await holding();
      row.promptAfterADrag = (await screen()).prompt;
    }
    await page.mouse.move(cx, cy); await page.mouse.click(cx, cy);
    row.pickedUp = await within((c) => window.__game.night().player.holding === c, stood.code, 3);
    row.promptInTheHand = (await screen()).prompt;
    await page.mouse.click(cx, cy);
    row.thrown = await within(() => window.__game.night().player.holding === null, null, 3);
  }

  // ---- the keys: W walks, F switches the flashlight, Tab the tablet, as before
  const who = () => G(() => { const p = window.__game.night().player; return { x: p.x, z: p.z, flashlight: p.flashlight, tablet: window.__game.screen().tablet }; });
  const w0 = await who();
  await page.keyboard.down('KeyW'); await wait(0.6); await page.keyboard.up('KeyW'); await wait(0.2);
  const w1 = await who();
  await page.keyboard.press('KeyF'); await wait(0.3);
  const w2 = await who();
  await page.keyboard.press('Tab'); await wait(0.5);
  const w3 = await who();
  await page.keyboard.press('Tab'); await wait(0.5);
  const w4 = await who();
  row.keys = { walked: +Math.hypot(w1.x - w0.x, w1.z - w0.z).toFixed(2), flashlight: [w1.flashlight, w2.flashlight], tablet: [w2.tablet, w3.tablet, w4.tablet] };

  // ---- on the page that gives the mouse: given back as Esc gives it back, a click on the view takes it again
  if (kind === 'allowed') {
    await G(() => document.exitPointerLock()); await wait(0.5);
    const e0 = await mouse(), la = await look();
    await page.mouse.move(cx + 60, cy, { steps: 4 }); await wait(0.3);
    const lb = await look(), helpFree = (await screen()).help;
    let again = false;
    for (let k = 0; k < 4 && !again; k++) { await page.mouse.click(cx, cy); again = await within(() => window.__game.mouse().locked, null, 2); }
    const e1 = await mouse(), lc = await look();
    await page.mouse.move(cx + PIXELS, cy, { steps: 8 }); await wait(0.3);      // the click left the mouse at the middle
    const ld = await look();
    row.givenBack = { mouse: e0, turnedWhileFree: r5(lb.yaw - la.yaw), help: helpFree, takenAgain: again, mouseThen: e1, yaw: r5((ld.yaw - lc.yaw) / PIXELS), helpThen: (await screen()).help };
  }
  row.end = { mouse: await mouse(), asks: await G(() => window.__asks), unheard: await G(() => window.__unheard), help: (await screen()).help, tune: await G(() => document.getElementById('tuning')?.firstChild?.textContent ?? null) };
  row.pageErrors = errors; row.linesOfThePage = lines;
  row.refuses = refuses;
  await ctx.close();
  return row;
}

try {
  for (const kind of CASES) { try { record.cases[kind] = await one(kind); } catch (e) { record.cases[kind] = { kind, failed: String(e) }; } console.error(`${kind}: ${record.cases[kind].failed ? 'failed' : 'played'}, ${((Date.now() - T0) / 60000).toFixed(1)} min`); }
  const C = record.cases, A = C.allowed, others = CASES.filter((k) => k !== 'allowed').map((k) => C[k]);
  const whole = Object.values(C).filter((c) => !c.failed);
  say('every page was played to the end of its list', whole.length === CASES.length, { failed: Object.values(C).filter((c) => c.failed).map((c) => `${c.kind}: ${c.failed}`) });
  const helpIs = (h, W) => Array.isArray(h) && h[1] === W.help[0] && h[2] === W.help[1];
  if (A && !A.failed) {
    say('allowed: the title names the mouse, Start takes it once and the opening never asks for a drag',
      helpIs(A.title.help, KEYS) && A.title.mouse.free === false && A.started && A.night.mouse.locked && !A.night.mouse.free && helpIs(A.night.help, KEYS) && A.night.said !== DRAG.look && A.night.asks === 1,
      { title: A.title.mouse, night: A.night.mouse, asks: A.night.asks, help: A.night.help?.[1] });
    say('allowed: the mouse turns the view with no button held, to the right and down, and held down too, by the same angle a pixel; no drag tip at a press',
      A.noButton.yaw < 0 && A.dragged.yaw === A.noButton.yaw && A.dragged.pitch < 0 && A.saidAtTheFirstPress !== DRAG.look, { noButton: A.noButton, heldDown: A.dragged, said: A.saidAtTheFirstPress });
    say('allowed: a click picks the thing up and the next one throws it; W walks, F and Tab switch',
      !!A.thing && A.pickedUp && A.thrown && A.keys.walked > 0.3 && A.keys.flashlight[0] !== A.keys.flashlight[1] && A.keys.tablet[0] === false && A.keys.tablet[1] === true && A.keys.tablet[2] === false,
      { thing: A.thing, pickedUp: A.pickedUp, thrown: A.thrown, keys: A.keys });
    say('allowed: the mouse given back as Esc gives it back: the page is not free and nothing turns; a click on the view takes it again and it turns as before; the lines never named the drag',
      A.givenBack.mouse.locked === false && A.givenBack.mouse.free === false && A.givenBack.turnedWhileFree === 0 && A.givenBack.takenAgain && A.givenBack.mouseThen.free === false && A.givenBack.yaw === A.noButton.yaw && helpIs(A.givenBack.help, KEYS) && helpIs(A.givenBack.helpThen, KEYS),
      { givenBack: A.givenBack });
    say('allowed: no error of the page, no promise failed unheard, no line of the page', A.pageErrors.length === 0 && A.end.unheard.length === 0 && A.linesOfThePage.length === 0, { pageErrors: A.pageErrors, unheard: A.end.unheard, lines: A.linesOfThePage });
  }
  for (const c of others.filter((c) => c && !c.failed)) {
    const none = c.kind === 'none', k = c.kind;
    say(`${k}: the click on Start starts the night and throws nothing; no promise failed unheard; no error of the page`, c.started && c.pageErrors.length === 0 && c.end.unheard.length === 0, { pageErrors: c.pageErrors, unheard: c.end.unheard });
    say(`${k}: ${none ? 'the first title names the drag already' : 'the first title has the keyboard\'s own lines (the page has not been refused yet)'}; in the night the page is free, and the help that the next title shows names the drag; the line of the settings stays`,
      helpIs(c.title.help, none ? DRAG : KEYS) && c.title.mouse.free === none && c.night.mouse.free && !c.night.mouse.locked && helpIs(c.night.help, DRAG) && c.end.tune === DRAG.tune && c.title.settings === c.night.settings,
      { title: c.title.help?.[1], night: c.night.help?.[1], tune: c.end.tune, mouse: c.night.mouse, settings: [c.title.settings, c.night.settings] });
    say(`${k}: the mouse moved with no button held turns nothing; held down and dragged it turns the view to the right and down${A && !A.failed ? ', by the same angle a pixel as on the page that gives the mouse' : ''}; let go, it turns nothing again`,
      c.noButton.yaw === 0 && c.noButton.pitch === 0 && c.dragged.yaw < 0 && c.dragged.pitch < 0 && c.dragged.afterTheButtonCameUp.yaw === 0 && c.dragged.afterTheButtonCameUp.pitch === 0 && (!A || A.failed || (c.dragged.yaw === A.noButton.yaw && c.dragged.pitch === A.dragged.pitch)),
      { noButton: c.noButton, dragged: c.dragged, ...(A && !A.failed ? { onAllowed: { yaw: A.noButton.yaw, pitch: A.dragged.pitch } } : {}) });
    say(`${k}: the opening teaches the drag before pressing and clears on the turn`,
      c.beforeFirstPress === DRAG.look && c.saidAtTheFirstPress === DRAG.look && c.afterFirstTurn === '',
      { before: c.beforeFirstPress, held: c.saidAtTheFirstPress, turned: c.afterFirstTurn });
    say(`${k}: at a thing that can be thrown a drag takes nothing, a click without a drag picks it up, the next one throws it`, !!c.thing && c.afterADrag === null && c.pickedUp && c.thrown, { thing: c.thing, afterADrag: c.afterADrag, pickedUp: c.pickedUp, thrown: c.thrown, prompts: [c.promptAtTheThing, c.promptInTheHand] });
    say(`${k}: W walks, F switches the flashlight, Tab the tablet`, c.keys.walked > 0.3 && c.keys.flashlight[0] !== c.keys.flashlight[1] && c.keys.tablet[0] === false && c.keys.tablet[1] === true && c.keys.tablet[2] === false, { keys: c.keys });
    const most = none ? 0 : 2, own = c.linesOfThePage.filter((l) => !/pointer lock/i.test(l));
    say(`${k}: the page asked for the mouse ${none ? 'never' : 'twice at most (at the start and at the first press) and not again'}; the page wrote no line of its own (the browser's own lines about the mouse are told, and are no more than the askings)`,
      c.end.asks <= most && (none || c.end.asks >= 1) && own.length === 0 && c.linesOfThePage.length <= c.end.asks, { asks: c.end.asks, refused: c.end.mouse.refused, linesOfThePage: c.linesOfThePage });
  }
} catch (e) { say('the check ran to its end', false, { error: String(e?.stack ?? e) }); }

record.checks = checks; record.pass = pass;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/mouse.json'), JSON.stringify(record, null, 1));
await browser.close(); await site.close();
console.log(`MOUSE ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, pages ${CASES.join(', ')}, ${a.tier ?? 'the page\'s own'} setting, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/mouse.json.`);
process.exit(pass ? 0 : 1);
