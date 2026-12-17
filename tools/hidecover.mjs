// node tools/hidecover.mjs        R396, part A (lead mails 643 and 675 of Dec 16, 2026): whether the covering of a hiding spot is taken
//                                away on a night the spot is shut is said once, on the spot's own record of the body
//                                (src/game/body.js: `cover`, `coverGoneWhenShut`), and read there by what draws it (things.js).
//                                In Node: the real body made from the data; the fields against what this check reads in the map
//                                by itself, and against the two spots named here by hand; the map and the rules are build's.
//                                In the real game in the test browser: the fields as the page gives them
//                                (window.__game.things().hides), and the coverings as the mesh has them
//                                (window.__game.things().covers) on a night the spot is shut and on a night it is open.
//   --seeds 1,2,...              the nights looked at (else 1 to 12): the check needs each of the two spots shut on one of them and
//                                open on one of them, and says so if these seeds do not give that
//   --dist                       the built game in dist/ (else the dev server)
// Ends `HIDE COVER PASS` or `HIDE COVER FAIL`, exit 0 or 1. Record: out/hidecover.json.
//
// What a test may do that a player cannot: nothing. It starts nights and reads.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';
import { makeBody } from '../src/game/body.js';

const a = args({});
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const map = read('data/map.json'), nav = read('data/nav.json'), rules = read('config/rules.json');
const u8 = (f) => { const b = fs.readFileSync(path.join(ROOT, f)); return new Uint8Array(b.buffer, b.byteOffset, b.length); };
const T0 = Date.now();
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };

// ---- in Node
// named here by hand, not taken from the game: the two spots whose covering is the night's own
const BY_HAND = { H19: 'curtain', H21: 'coats' };
// read in the map by this check itself: the rectangular piece of furniture the spot is in, by its id
const OWN = { coats: 'coats', alcove: 'curtain' };
const wanted = Object.fromEntries(map.hides.map((h) => { const f = map.furn.find((q) => q.id === h.obj && q.shape === 'rect'); return [h.code, (f && Object.hasOwn(OWN, f.id) ? OWN[f.id] : null)]; }));
const body = makeBody({ nav, map, free: u8('data/free.u8'), sight: u8('data/sight.u8'), rules });
const rows = body.hides.map((h) => ({ code: h.code, cover: h.cover, coverGoneWhenShut: h.coverGoneWhenShut, wanted: wanted[h.code], wordsForShut: map.hides.find((q) => q.code === h.code)?.blocked ?? null }));
const record = { byHand: BY_HAND, hides: rows, nights: [] };
say('the body has 23 hiding spots and each carries `cover` (\'coats\', \'curtain\' or null) and `coverGoneWhenShut` (true or false, true exactly where there is a cover)',
  rows.length === 23 && rows.every((r) => (r.cover === null || r.cover === 'coats' || r.cover === 'curtain') && typeof r.coverGoneWhenShut === 'boolean' && r.coverGoneWhenShut === (r.cover !== null)), { rows: rows.map((r) => `${r.code} ${r.cover} ${r.coverGoneWhenShut}`) });
say('each is what this check reads in the map by itself (the rectangular piece the spot is in: `coats` gives coats, `alcove` gives a curtain, any other none)',
  rows.every((r) => r.cover === r.wanted), { differ: rows.filter((r) => r.cover !== r.wanted) });
say('and they are the two spots named in this check by hand, no more: H19 a curtain, H21 coats; the other 21 have none',
  rows.filter((r) => r.cover !== null).length === 2 && Object.entries(BY_HAND).every(([c, v]) => rows.find((r) => r.code === c)?.cover === v) && rows.filter((r) => r.cover === null && r.coverGoneWhenShut === false).length === 21,
  { withACover: rows.filter((r) => r.cover !== null).map((r) => `${r.code} ${r.cover}`) });
{
  // the spots the map gives words of a shut night that name a lock, boards or a seal: all that have such words but the two above
  const locked = rows.filter((r) => r.wordsForShut && !BY_HAND[r.code]);
  say('the spots whose words for a shut night are a lock, boards or a seal (13 in the map) are none of them: locked, and what the room built for them is not the night\'s to take away',
    locked.length === 13 && locked.every((r) => r.cover === null && r.coverGoneWhenShut === false), { locked: locked.map((r) => r.code) });
}
{
  // no rule, no word: the map and the rules are the files of build, and the spot's words are what the map says
  const git = (...q) => { try { return execFileSync('git', q, { cwd: ROOT, encoding: 'utf8' }).trim(); } catch (e) { return 'error: ' + String(e.message).split('\n')[0]; } };
  const files = ['data/map.json', 'config/rules.json', 'data/nav.json'].map((f) => ({ file: f, build: git('rev-parse', `origin/build:${f}`), here: git('hash-object', f) }));
  record.files = files;
  say('data/map.json, config/rules.json and data/nav.json are, byte for byte, the files of origin/build', files.every((f) => /^[0-9a-f]{40}$/.test(f.build) && f.build === f.here), { files });
  say('every spot\'s words for a shut night are the map\'s own (or the one word shut where the map gives none)', body.hides.every((h) => h.shut === (map.hides.find((q) => q.code === h.code)?.blocked ?? 'shut')));
}

// ---- in the game
const seeds = String(a.seeds ?? '1,2,3,4,5,6,7,8,9,10,11,12').split(',').map(Number);
const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  const need = () => Object.keys(BY_HAND).flatMap((c) => ['shut', 'open'].filter((s) => !record.nights.some((n) => n[s].includes(c))).map((s) => `${c} ${s}`));
  let fields = null; const errorsAll = [];
  for (const seed of seeds) {
    if (!need().length && record.nights.some((n) => n.shut.includes('H1'))) break;
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed }, { width: 960, height: 540 });
    const P = await playing(page), { G } = P;
    const before = await G(() => window.__game.things().covers);          // at the title, before any night
    await G(() => window.__game.start());
    if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error(`the night of seed ${seed} did not start`);
    await P.pass(0.2);
    const got = await G(() => { const t = window.__game.things(), n = window.__game.night(); return { shut: n.hides.shut, open: n.hides.open, covers: t.covers, hides: t.hides.map((h) => ({ code: h.code, cover: h.cover, coverGoneWhenShut: h.coverGoneWhenShut })) }; });
    fields ??= got.hides;
    record.nights.push({ seed, shut: got.shut, open: got.open, covers: got.covers, atTheTitle: before, sameFields: JSON.stringify(got.hides) === JSON.stringify(fields) });
    errorsAll.push(...errors);
    await page.close();
  }
  record.fieldsOfThePage = fields;
  say('the page gives the same two fields for each of the 23 spots as the body made in Node (window.__game.things().hides), on every night looked at',
    Array.isArray(fields) && fields.length === 23 && fields.every((f) => { const r = rows.find((q) => q.code === f.code); return r && r.cover === f.cover && r.coverGoneWhenShut === f.coverGoneWhenShut; }) && record.nights.every((n) => n.sameFields), { nights: record.nights.map((n) => n.seed) });
  say('the nights looked at hold each of the two spots shut on one of them and open on one of them, and H1 (nailed shut) shut on one', need().length === 0 && record.nights.some((n) => n.shut.includes('H1')),
    { missing: need(), nights: record.nights.map((n) => ({ seed: n.seed, H19: n.shut.includes('H19') ? 'shut' : 'open', H21: n.shut.includes('H21') ? 'shut' : 'open', H1: n.shut.includes('H1') ? 'shut' : 'open' })) });
  // as the mesh has it: on a night the spot is shut none of its covering's boxes is drawn; on a night it is open every one is,
  // and each is within the outline of the spot's piece of furniture (grown by 5 cm) and over the floor
  const piece = (c) => { const h = map.hides.find((q) => q.code === c); return map.furn.find((q) => q.id === h.obj && q.shape === 'rect'); };
  const inside = (c, p) => { const f = piece(c); return p[0] >= Math.min(f.x0, f.x1) - 0.05 && p[0] <= Math.max(f.x0, f.x1) + 0.05 && p[2] >= Math.min(f.y0, f.y1) - 0.05 && p[2] <= Math.max(f.y0, f.y1) + 0.05 && p[1] > 0 && p[1] < f.h; };
  const seen = record.nights.flatMap((n) => n.covers.map((c) => ({ seed: n.seed, code: c.code, cover: c.cover, shut: n.shut.includes(c.code), pieces: c.pieces, drawn: c.drawn.length, within: c.drawn.every((p) => inside(c.code, p)), at: c.drawn })));
  record.seen = seen;
  say('the mesh holds a covering for exactly the two spots, of two boxes each (two coats, the two halves of the curtain)', record.nights.every((n) => n.covers.length === 2 && n.covers.every((c) => BY_HAND[c.code] === c.cover && c.pieces === 2)), { covers: record.nights[0]?.covers.map((c) => `${c.code} ${c.cover} ${c.pieces}`) });
  say('on a night the spot is shut none of its covering is drawn (read from the mesh): the covering is gone, as the field says',
    seen.filter((s) => s.shut).length > 0 && seen.filter((s) => s.shut).every((s) => s.drawn === 0), { rows: seen.filter((s) => s.shut).map((s) => `seed ${s.seed} ${s.code} ${s.cover}: ${s.drawn} of ${s.pieces} drawn`) });
  say('on a night the spot is open all of it is drawn, each box within the outline of the spot\'s own piece of furniture and between the floor and its top',
    seen.filter((s) => !s.shut).length > 0 && seen.filter((s) => !s.shut).every((s) => s.drawn === s.pieces && s.within), { rows: seen.filter((s) => !s.shut).map((s) => ({ seed: s.seed, code: s.code, drawn: s.drawn, within: s.within, at: s.at })) });
  say('at the title, before any night, both coverings are drawn (a spot is open until a night says otherwise): as before this change', record.nights.every((n) => n.atTheTitle.every((c) => c.drawn.length === c.pieces)));
  say('a spot is the same place on every night it is open (the covering does not move from night to night)', Object.keys(BY_HAND).every((c) => new Set(seen.filter((s) => s.code === c && !s.shut).map((s) => JSON.stringify(s.at))).size === 1));
  say('the pages gave no error', errorsAll.length === 0, { errors: errorsAll.slice(0, 5) });
} catch (e) { say('the check ran to its end', false, { error: String(e.stack ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/hidecover.json'), JSON.stringify(record, null, 1));
console.log(`HIDE COVER ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, nights of seeds ${record.nights.map((n) => n.seed).join(', ')}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/hidecover.json.`);
process.exit(pass ? 0 : 1);
