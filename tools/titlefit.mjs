// node tools/titlefit.mjs        R394 (lead mail 502 of Dec 16, 2026): the title on a narrow view and on a low one. In the real game
//                                in the test browser, at each size: the title with its settings shut and open, with the
//                                keyboard's own lines and with those of a page that may not take the mouse (R393), with no line
//                                of a night before and with the longest one the game can say. Measured, in pixels of the view:
//                                where each line, the list of the settings, each of its rows and buttons and the line at the
//                                foot stand. Checked: every one of them lies whole inside the view and at least `--edge` pixels
//                                (else 8) from its two sides; none lies over another; no words are smaller than `--small`
//                                pixels (else 12); a button is at least `--hand` pixels high (else 20).
//   --sizes 375x812,1366x625     the sizes (else 375x812, 375x667, 1366x625, 1280x600, 1024x560, 960x540)
//   --short 375x520,960x400      R394b: views too low for the column even with its short gaps (else these two; `none`: left out).
//                                Beside the 48, not of them: the title scrolled, its first and last piece reached, the wheel
//                                not starting the night, a click on Start starting it
//                                R394b, lead mails 637 and 639: on the same views, with and without a line of a night before,
//                                the settings SHUT (the line at the foot over no other piece), then opened by a click on
//                                that line, a setting changed by its button and put back, the list shut from the scrolled
//                                end, opened and shut again; at every step the first and the last piece reached, nothing
//                                over another, the wheel not starting the night; at the end a click on Start starting it
//   --rects                      the record holds every measured place (to lay two builds beside each other)
//   --dist                       the built game in dist/ (else the dev server)
// Ends `TITLE FIT PASS` or `TITLE FIT FAIL`, exit 0 or 1. Record: out/titlefit.json. Pictures: out/work/titlefit/.
//
// What a test may do that a player cannot, and nothing else: it opens the list without a click and puts a line of a
// night before on the title (window.__game.titleFor), made of the game's own words for a night that ends at six with two
// faults left, the two with the longest names of the map. The page that may not take the mouse is made by taking the browser's
// function away before the game loads (as tools/mouse.mjs does for its page `none`).
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, args, ROOT } from './lib/harness.mjs';

const a = args({});
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const SIZES = String(a.sizes ?? '375x812,375x667,1366x625,1280x600,1024x560,960x540').split(',').map((s) => s.split('x').map(Number));
const SHORT = a.short === 'none' ? [] : String(a.short ?? '375x520,960x400').split(',').map((s) => s.split('x').map(Number));
const EDGE = Number(a.edge ?? 8), SMALL = Number(a.small ?? 12), HAND = Number(a.hand ?? 20), T0 = Date.now();
const dir = path.join(ROOT, 'out/work/titlefit');
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) fs.rmSync(path.join(dir, f));
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const low = (w) => w[0].toLowerCase() + w.slice(1);
const longest = map.jobs.map((j) => low(j.what)).sort((p, q) => q.length - p.length).slice(0, 2);
const LAST = `Night 12: 6 AM came with 1 of 3 faults fixed. Still broken: ${longest.join(', ')}. The doors stayed chained.`;

const site = await serve({ dist: !!a.dist }), browser = await launch();
const record = { edge: EDGE, small: SMALL, hand: HAND, lineOfTheNightBefore: LAST, rows: [], short: [], startOnTheShortView: [], shortShut: [] };

// every thing of the title that carries words, where it stands and how large its words are
const MEASURE = () => {
  const L = document.getElementById('settings-list'), F = document.getElementById('settings-line');
  const title = L ? L.parentElement : document.querySelector('#screens').lastElementChild;
  const r = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map((x) => +x.toFixed(1)); };
  const px = (e) => parseFloat(getComputedStyle(e).fontSize);
  const shown = (e) => getComputedStyle(e).display !== 'none' && e.textContent !== '';
  // a line of words: the place of the words themselves (a range over them), not of the box, which may be wider than they are
  const words = (e) => { const g = document.createRange(); g.selectNodeContents(e); const b = g.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map((x) => +x.toFixed(1)); };
  const out = { view: [innerWidth, innerHeight], things: [], fit: title.dataset.fit ?? null, scroll: [title.scrollTop, title.scrollHeight, title.clientHeight] };
  const names = ['name', 'line of the night before', 'start', 'help'];
  [...title.children].filter((e) => e !== L && e !== F).forEach((e, i) => { if (shown(e)) out.things.push({ what: names[i] ?? 'line ' + i, at: words(e), box: r(e), words: px(e), lines: Math.round((r(e)[3] - r(e)[1]) / parseFloat(getComputedStyle(e).lineHeight)) }); });
  if (L && shown(L)) {
    out.things.push({ what: 'list', at: r(L), box: r(L), words: px(L), list: true });
    for (const row of L.children) {
      const [w, steps] = row.children;
      out.things.push({ what: 'row: ' + w.textContent, at: words(w), box: r(w), words: px(w), inList: true });
      for (const b of steps.children) out.things.push({ what: `button: ${b.textContent} (${b.dataset.row})`, at: r(b), box: r(b), words: px(b), inList: true, button: true });
    }
  }
  if (F && shown(F)) out.things.push({ what: 'foot: ' + F.textContent, at: r(F), box: r(F), words: px(F), button: true });
  return out;
};
const over = (p, q) => p[0] < q[2] - 0.5 && q[0] < p[2] - 0.5 && p[1] < q[3] - 0.5 && q[1] < p[3] - 0.5;

try {
  for (const free of [false, true]) {
    const ctx = await browser.newContext({ viewport: { width: SIZES[0][0], height: SIZES[0][1] }, deviceScaleFactor: 1 });
    if (free) await ctx.addInitScript(() => { delete Element.prototype.requestPointerLock; });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(site.url + '?mode=live&seed=1', { waitUntil: 'load' });
    await page.waitForFunction(() => window.__game, null, { timeout: 60000 });
    await page.evaluate(() => window.__game.ready);
    const lines = free ? 'of a page that may not take the mouse' : 'the keyboard\'s own';
    for (const [w, h] of SIZES) {
      await page.setViewportSize({ width: w, height: h });
      for (const last of ['', LAST]) for (const open of [false, true]) {
        if (!(await page.evaluate(([last, open]) => window.__game.titleFor(last, open), [last, open]))) throw new Error('the title is not up');
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const m = await page.evaluate(MEASURE), T = m.things;
        const tag = `${w}x${h} ${free ? 'drag' : 'keys'} ${last ? 'with a line' : 'no line'} ${open ? 'open' : 'shut'}`;
        await page.screenshot({ path: path.join(dir, tag + '.png') });
        const outside = T.filter((t) => t.at[0] < EDGE - 0.05 || t.at[2] > w - EDGE + 0.05 || t.at[1] < 0 || t.at[3] > h).map((t) => `${t.what}: ${t.at.join(', ')}`);
        const pairs = [];
        for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
          const p = T[i], q = T[j];
          if (p.list && q.inList) continue;                                     // a row and a button are inside the list
          if (over(p.at, q.at)) pairs.push(`${p.what} over ${q.what}`);
        }
        const small = T.filter((t) => t.words < SMALL).map((t) => `${t.what}: ${t.words}`), flat = T.filter((t) => t.button && t.at[3] - t.at[1] < HAND).map((t) => `${t.what}: ${(t.at[3] - t.at[1]).toFixed(1)}`);
        const row = { size: [w, h], lines, lineOfTheNightBefore: !!last, settings: open ? 'open' : 'shut', things: T.length, outside, over: pairs, small, flat,
          fit: m.fit, name: T.find((t) => t.what === 'name')?.words, helpLines: T.find((t) => t.what === 'help')?.lines, list: T.find((t) => t.list)?.at ?? null, foot: T.find((t) => t.what.startsWith('foot'))?.at ?? null,
          ...(a.rects ? { rects: T.map((t) => [t.what, ...t.at]) } : {}), ok: !outside.length && !pairs.length && !small.length && !flat.length && T.length >= (open ? 12 : 4) };
        record.rows.push(row);
      }
    }
    // R394b (lead mail 569): views lower than the column even with its short gaps. Beside the 48, not of them: the title is
    // laid from its top and scrolled. At the top the first piece is whole in the view; at the end the last one (the line of
    // the settings) is; at both no piece lies over another, the sides are kept, no words are smaller and no button lower; the
    // wheel does not start the night; a click on Start does.
    for (const [w, h] of SHORT) {
      await page.setViewportSize({ width: w, height: h });
      if (!(await page.evaluate(([last]) => window.__game.titleFor(last, true), [LAST]))) throw new Error('the title is not up');
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const judge = (m) => {
        const T = m.things, pairs = [];
        for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const p = T[i], q = T[j]; if (p.list && q.inList) continue; if (over(p.at, q.at)) pairs.push(`${p.what} over ${q.what}`); }
        return { sides: T.filter((t) => t.at[0] < EDGE - 0.05 || t.at[2] > w - EDGE + 0.05).map((t) => t.what), over: pairs, small: T.filter((t) => t.words < SMALL).map((t) => t.what), flat: T.filter((t) => t.button && t.at[3] - t.at[1] < HAND).map((t) => t.what), things: T.length };
      };
      const top = await page.evaluate(MEASURE), tag = `${w}x${h} ${free ? 'drag' : 'keys'} short`;
      await page.screenshot({ path: path.join(dir, tag + ' top.png') });
      // the wheel, over the middle of the view, to the end
      await page.mouse.move(w / 2, h / 2);
      for (let k = 0; k < 12; k++) { await page.mouse.wheel(0, 200); await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); }
      const end = await page.evaluate(MEASURE), phaseAfterTheWheel = await page.evaluate(() => window.__game.screen().phase);
      await page.screenshot({ path: path.join(dir, tag + ' end.png') });
      const jt = judge(top), je = judge(end), first = top.things[0], lastThing = end.things.at(-1);
      const row = { size: [w, h], lines, fit: top.fit, scrolledBy: end.scroll[0], heightOfTheColumn: top.scroll[1], heightOfTheView: top.scroll[2],
        first: first && [first.what, ...first.at], last: lastThing && [lastThing.what, ...lastThing.at], atTheTop: jt, atTheEnd: je, phaseAfterTheWheel,
        ...(a.rects ? { rectsAtTheTop: top.things.map((t) => [t.what, ...t.at]), rectsAtTheEnd: end.things.map((t) => [t.what, ...t.at]) } : {}) };
      const clean = (j) => !j.sides.length && !j.over.length && !j.small.length && !j.flat.length && j.things >= 12;
      row.ok = top.fit === 'scrolled' && top.scroll[0] === 0 && end.scroll[0] > 0 && Math.abs(end.scroll[0] + end.scroll[2] - end.scroll[1]) <= 1 && !!first && first.what === 'name' && first.at[1] >= 0 && first.at[3] <= h
        && !!lastThing && lastThing.what.startsWith('foot') && lastThing.at[1] >= 0 && lastThing.at[3] <= h && clean(jt) && clean(je) && phaseAfterTheWheel === 'title';
      record.short.push(row);
    }
    // on the last of them, scrolled back to its top: a click on Start starts the night
    if (SHORT.length) {
      await page.evaluate(() => { document.getElementById('settings-list').parentElement.scrollTop = 0; });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const at = (await page.evaluate(MEASURE)).things.find((t) => t.what === 'start')?.at;
      if (at) await page.mouse.click((at[0] + at[2]) / 2, (at[1] + at[3]) / 2);
      const began = await page.waitForFunction(() => window.__game.screen().phase === 'night', null, { timeout: 30000 }).then(() => true, () => false);
      record.startOnTheShortView.push({ lines, startAt: at ?? null, began });
    }
    // R394b, lead mails 637 and 639 of Dec 16, 2026: the same low views with the settings SHUT, and the list opened and shut by
    // clicks as a player does. Each case on a page loaded anew. At every step the title is looked at twice, wheeled to its top
    // and wheeled to its end: at the top the name whole in the view, at the end the line of the settings; at both the sides
    // kept, no piece over another (the line at the foot against every other piece, by the place of the words themselves), no
    // words smaller, no button lower; and the night not begun. `asLeft` is the title as the step left it, before any wheel.
    const frames = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const phase = () => page.evaluate(() => window.__game.screen().phase);
    for (const [w, h] of SHORT) for (const last of ['', LAST]) {
      await page.goto(site.url + '?mode=live&seed=1', { waitUntil: 'load' });
      await page.waitForFunction(() => window.__game, null, { timeout: 60000 });
      await page.evaluate(() => window.__game.ready);
      await page.setViewportSize({ width: w, height: h });
      if (!(await page.evaluate(([last]) => window.__game.titleFor(last, false), [last]))) throw new Error('the title is not up');
      await frames();
      const judge = (m) => {
        const T = m.things, pairs = [];
        for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const p = T[i], q = T[j]; if (p.list && q.inList) continue; if (over(p.at, q.at)) pairs.push(`${p.what} over ${q.what}`); }
        return { sides: T.filter((t) => t.at[0] < EDGE - 0.05 || t.at[2] > w - EDGE + 0.05).map((t) => t.what), over: pairs, small: T.filter((t) => t.words < SMALL).map((t) => t.what), flat: T.filter((t) => t.button && t.at[3] - t.at[1] < HAND).map((t) => t.what), things: T.length };
      };
      const clean = (j, need) => !j.sides.length && !j.over.length && !j.small.length && !j.flat.length && j.things >= need;
      // the wheel over the middle of the view: three turns of 400 (the column is never 400 higher than its view), then two pictures
      const wheel = async (dy) => { await page.mouse.move(w / 2, h / 2); for (let k = 0; k < 3; k++) await page.mouse.wheel(0, dy * 2); await frames(); };
      const tag = `${w}x${h} ${free ? 'drag' : 'keys'} ${last ? 'with a line' : 'no line'} low`, steps = [];
      // one step: as it was left, then at its top and at its end
      const look = async (what, open) => {
        const need = (open ? 12 : 4) + (last ? 1 : 0), left = await page.evaluate(MEASURE), jl = judge(left);
        await wheel(-200); const top = await page.evaluate(MEASURE), jt = judge(top); await page.screenshot({ path: path.join(dir, `${tag} ${steps.length + 1} ${what} top.png`) });
        await wheel(200); const end = await page.evaluate(MEASURE), je = judge(end); await page.screenshot({ path: path.join(dir, `${tag} ${steps.length + 1} ${what} end.png`) });
        const first = top.things[0], foot = end.things.at(-1), ph = await phase();
        const step = { step: what, settings: open ? 'open' : 'shut', fit: end.fit, column: end.scroll[1], view: end.scroll[2], scrolledBy: end.scroll[0], first: first && [first.what, ...first.at], last: foot && [foot.what, ...foot.at],
          asLeft: { scrolledBy: left.scroll[0], ...jl }, atTheTop: jt, atTheEnd: je, phase: ph, ...(a.rects ? { rectsAsLeft: left.things.map((t) => [t.what, ...t.at]), rectsAtTheTop: top.things.map((t) => [t.what, ...t.at]), rectsAtTheEnd: end.things.map((t) => [t.what, ...t.at]) } : {}) };
        step.ok = top.scroll[0] === 0 && Math.abs(end.scroll[0] + end.scroll[2] - end.scroll[1]) <= 1 && !!first && first.what === 'name' && first.at[1] >= 0 && first.at[3] <= h
          && !!foot && foot.what.startsWith('foot') && foot.at[1] >= 0 && foot.at[3] <= h && clean(jl, need) && clean(jt, need) && clean(je, need) && ph === 'title' && left.things.find((t) => t.what.startsWith('foot'))?.what === (open ? 'foot: Settings (click to close)' : 'foot: Settings');
        steps.push(step); return end;
      };
      // a click where a player clicks: the middle of a thing as it stands now (the title is at its end after every look)
      const click = async (find) => { const t = (await page.evaluate(MEASURE)).things.find(find); if (!t || t.at[1] < 0 || t.at[3] > h) return false; await page.mouse.click((t.at[0] + t.at[2]) / 2, (t.at[1] + t.at[3]) / 2); await frames(); return true; };
      const foot = (t) => t.what.startsWith('foot');
      const rowWords = async () => (await page.evaluate(MEASURE)).things.find((t) => t.what.startsWith('row: Mouse speed'))?.what ?? null;
      await look('shut, as first shown', false);
      const opened = await click(foot); await look('opened by a click on the line', true);
      // a setting changed by its button and put back
      const was = await rowWords(), faster = await click((t) => t.what.startsWith('button: faster')), changed = await rowWords(), slower = await click((t) => t.what.startsWith('button: slower')), back = await rowWords();
      await look('after a setting changed and put back', true);
      const shutFromTheEnd = await click(foot); await look('shut from the scrolled end', false);
      const reopened = await click(foot); await look('opened again', true);
      const shutAgain = await click(foot); await look('shut again', false);
      // back at the top, a click on Start
      await wheel(-200);
      const startAt = (await page.evaluate(MEASURE)).things.find((t) => t.what === 'start')?.at ?? null;
      if (startAt) await page.mouse.click((startAt[0] + startAt[2]) / 2, (startAt[1] + startAt[3]) / 2);
      const began = await page.waitForFunction(() => window.__game.screen().phase === 'night', null, { timeout: 30000 }).then(() => true, () => false);
      const row = { size: [w, h], lines, lineOfTheNightBefore: !!last, steps, clicks: { opened, faster, slower, shutFromTheEnd, reopened, shutAgain }, setting: { was, changed, back }, startAt, began };
      row.settingOk = !!was && !!changed && was !== changed && back === was && faster && slower;
      row.ok = steps.length === 6 && steps.every((q) => q.ok) && opened && shutFromTheEnd && reopened && shutAgain;
      record.shortShut.push(row);
    }
    record[free ? 'pageErrorsFree' : 'pageErrors'] = errors;
    await ctx.close();
  }
  const R = record.rows, bad = R.filter((r) => !r.ok);
  say(`every measured title (${SIZES.length} sizes, two sets of lines, with and without a line of the night before, the settings shut and open: ${R.length}) has all its lines, its list, its rows, its buttons and its foot line whole inside the view and ${EDGE} pixels or more from its sides, none over another, no words under ${SMALL} pixels and no button under ${HAND} pixels high`,
    R.length === SIZES.length * 8 && bad.length === 0,
    { bad: bad.map((r) => ({ at: `${r.size.join('x')}, lines ${r.lines}, ${r.lineOfTheNightBefore ? 'with a line' : 'no line'}, settings ${r.settings}`, outside: r.outside, over: r.over, small: r.small, flat: r.flat, things: r.things })) });
  if (SHORT.length) {
    const S = record.short, badS = S.filter((r) => !r.ok);
    say(`beside them, on views lower than the column with its short gaps (${SHORT.map((x) => x.join('x')).join(', ')}; the longest line of a night before, the settings open, two sets of lines: ${S.length}): the title is laid from its top and scrolled; at the top the name is whole in the view, at the end the line of the settings is; at both the sides are kept, no piece lies over another, no words are smaller and no button lower; the wheel does not start the night`,
      S.length === SHORT.length * 2 && badS.length === 0, { rows: S.map((r) => ({ at: r.size.join('x') + ', lines ' + r.lines, fit: r.fit, column: r.heightOfTheColumn, view: r.heightOfTheView, scrolledBy: r.scrolledBy, first: r.first, last: r.last, phaseAfterTheWheel: r.phaseAfterTheWheel, ok: r.ok, ...(r.ok ? {} : { atTheTop: r.atTheTop, atTheEnd: r.atTheEnd }) })) });
    say('on the last of those views, back at its top, a click on Start starts the night (both sets of lines)', record.startOnTheShortView.length === 2 && record.startOnTheShortView.every((r) => r.began), { rows: record.startOnTheShortView });
  }
  if (SHORT.length) {
    const S = record.shortShut, where = (r) => `${r.size.join('x')}, lines ${r.lines}, ${r.lineOfTheNightBefore ? 'with a line' : 'no line'}`;
    say(`on the same low views with the settings shut (${SHORT.map((x) => x.join('x')).join(', ')}; with and without a line of a night before, two sets of lines: ${S.length}), through six steps each (shut as first shown, opened by a click on the line at the foot, a setting changed and put back, shut from the scrolled end, opened again, shut again): as each step leaves the title, at its top and at its end the sides are kept, no piece lies over another (the line at the foot over none of the help lines), no words are smaller and no button lower; at the top the name is whole in the view, at the end the line of the settings is; the wheel never starts the night`,
      S.length === SHORT.length * 4 && S.every((r) => r.ok), { rows: S.map((r) => ({ at: where(r), ok: r.ok, clicks: r.clicks, steps: r.steps.map((q) => ({ step: q.step, fit: q.fit, column: q.column, view: q.view, scrolledBy: q.scrolledBy, ok: q.ok, ...(q.ok ? {} : { phase: q.phase, first: q.first, last: q.last, asLeft: q.asLeft, atTheTop: q.atTheTop, atTheEnd: q.atTheEnd }) })) })) });
    say('in each of them a setting changed by its button shows the change and, put back, what it showed before; back at the top a click on Start starts the night', S.length === SHORT.length * 4 && S.every((r) => r.settingOk && r.began), { rows: S.map((r) => ({ at: where(r), setting: r.setting, startAt: r.startAt, began: r.began })) });
  }
  say('the pages wrote no error', (record.pageErrors ?? []).length === 0 && (record.pageErrorsFree ?? []).length === 0, { pageErrors: record.pageErrors, pageErrorsFree: record.pageErrorsFree });
} catch (e) { say('the check ran to its end', false, { error: String(e?.stack ?? e) }); }

record.checks = checks; record.pass = pass;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/titlefit.json'), JSON.stringify(record, null, 1));
await browser.close(); await site.close();
console.log(`TITLE FIT ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, ${record.rows.filter((r) => r.ok).length} of ${record.rows.length} titles fit, sizes ${SIZES.map((s) => s.join('x')).join(', ')}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/titlefit.json. Pictures: out/work/titlefit/.`);
process.exit(pass ? 0 : 1);
