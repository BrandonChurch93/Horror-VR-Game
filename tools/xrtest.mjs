// npm run xrtest
// The game in an emulated Meta Quest 3, in the test browser, through a short night: the title, a trigger to start, the
// sticks, a turn, a crouch, the flashlight, the tablet, a light switch, a hiding spot, a throw, a fault fixed, out of VR
// and back in, a catch, the title again, and a dawn.
// The emulator is `iwer` (MIT, a test tool only): it is put into the page here, before the page's own scripts run, and is
// never part of the game's build.
// One line a check, PASS or FAIL, with the number measured, and how many headset pictures and game steps went by since
// the line before. Nothing here waits on seconds: every wait is a number of the game's own steps (1/60 s each), so a
// machine that needs seconds for one picture gets the same answers. The whole result is written to out/xrtest.json.
// The night is held for the check (the door `hold` in src/xr/index.js, which does nothing on a page without the check's
// emulated headset) from the line "the night steps in the headset" up to the line about the Statue: the clock on the wall
// steps nothing in the headset; a picture the check asks for is `--per` steps of the game (10: a headset that draws six
// pictures a second, steadily) and every other picture is none. After each part that went by the clock on the wall the
// held night is brought to one fixed step of its rules. So every held line takes the same steps on a fast machine and on a
// slow one.
// Not held, so that the night is also proven as a player gets it, by the clock on the wall: the lines up to and with "the
// night steps in the headset"; the flat game between leaving VR and coming back; the catch, the black and the title after
// it, and the short night to 6 AM (a night of its own); and the pages after the first (the pace, the probe), which count
// pictures. The first night is 36,000 s long for the check, so it cannot run out under a slow machine.
// A line that could not be judged says NOT JUDGED with the reason, and is counted apart: it is not a pass and not a fail.
// The last line is XRTEST PASS (all passed; exit 0), XRTEST FAIL (a line failed; exit 1) or XRTEST NOT JUDGED (none failed,
// some could not be judged; exit 2).
// This proves the path works. It does not prove comfort, scale or speed: nobody has worn a headset for this.
//   --shot file.jpg   also writes pictures as the headset is given them (both eyes side by side; .jpg at quality 88)
//   --width 1600 --height 800   the emulator's window (each eye half of it)
//   --per 10          steps of the game with each picture the check asks for while it holds the night (1 to 60)
//   --night 36000     the length of the check's first night in seconds (a short one shows what NOT JUDGED looks like)
//   --part 1 --of 3   one part of the check, for a machine that cannot run the whole of it in the time it has (R197).
//                     Part 1: the first night and the short night to 6 AM (the lines up to the catches measured).
//                     Part 2: the catches measured and the lines that stand on them. Part 3: the pace and the probe.
//                     The check is cut where it can start afresh, from a page at the title, and nowhere else: the first
//                     night is one night on one page, each line standing on what the line before left. What a part has
//                     to run of another part to get there (the session started, the title) is said as ON THE WAY when it
//                     passes and is counted in its own part; when it fails it is a FAIL of this part. "no page error" is
//                     said by every part that keeps a page of its own to its end (parts 1 and 2), so the three parts say
//                     one line more than the whole check. A part ends with its own count line, a closing line that
//                     names the part (XRTEST PASS  part 1 of 3) and its own exit code, and writes
//                     out/work/xrtest-part-1-of-3.json (a folder git leaves alone); out/xrtest.json is the whole
//                     check's alone. Without --part the check is the whole check, line for line as before.
//                     A part stands on what the whole run has at that point (xr-18): part 2 lets two nights of 12 s go
//                     by first, so that its catches are nights 3 to 5 as the whole check's are (a night's seed goes by
//                     its number), and puts the right hand where the first night leaves it; both the whole check and
//                     part 2 say what they begin the catches with in one line, AS THE CATCHES BEGIN, which is no check
//                     of the game and is counted nowhere.
//                     Part 3's pages are new pages with a headset of their own in the whole check too.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { installHand } from './xrfixdo.mjs';

const a = args({ width: 1280, height: 640, seed: 1, per: 10, night: 36000, part: 0, of: 0 });
// (R197) the part asked for: 0 is the whole check. The parts are these three and no others, so anything else is refused
// before a page is opened, with exit code 2 (nothing judged).
const PARTS = 3, ASKED = a.part !== 0 || a.of !== 0, PART = ASKED ? +a.part : 0;
if (ASKED && !(+a.of === PARTS && [1, 2, 3].includes(PART))) {
  console.log(`NOT JUDGED  --part ${a.part} --of ${a.of}: the check has ${PARTS} parts and can be cut nowhere else: --part 1 --of 3 (the first night and the short night to 6 AM), --part 2 --of 3 (the catches measured), --part 3 --of 3 (the pace and the probe). Nothing was run`);
  console.log('XRTEST NOT JUDGED');
  process.exit(2);
}
const PER = Math.min(60, Math.max(1, Math.round(+a.per) || 10));
const SYNC = 240;   // steps of the rules (60 s of the night) the held night is brought to after each part that went by the clock on the wall
const size = { width: +a.width, height: +a.height };
const emulator = path.join(ROOT, 'node_modules/iwer/build/iwer.min.js');
const emulatorVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/iwer/package.json'), 'utf8')).version;

const checks = [], shots = [];
let seen = { pictures: 0, step: 0 }, mark = { pictures: 0, step: 0 };      // the counts last read from the page, and at the line before
// `mustBe`: while the check works in its own night, the game must stay in it. If the game ever leaves the night by itself
// (the night ran out, or something ended it that the check did not ask for) the lines that needed that night cannot be
// judged: the check stops there, and every line of the page not yet reached says NOT JUDGED with that reason.
let mustBe = null;
class NotJudged extends Error {}
// The only seconds in the check are the longest it waits for something before it gives up. They are stretched by how slowly
// this machine draws (measured once, on the first pictures in the headset; 1 on a machine that draws one in 0.2 s or less),
// so that a slow machine is given as many pictures as a fast one before a wait is called a fail.
let SLOW = 1;
const T = (ms) => Math.round(ms * SLOW);
let nightPage = null;
const track = (st) => {
  if (st && st.counts) seen = { pictures: st.counts.pictures, step: st.step };
  if (mustBe && st && st.phase && st.phase !== mustBe) { const want = mustBe; mustBe = null; throw new NotJudged(`the game left the ${want} under the check: it is at: ${st.phase} at step ${st.step}, ${st.counts?.nightSteps ?? '?'} steps of the night gone. Nothing after this was measured`); }
  return st;
};
const onTheWay = [];
const RESULT = PART ? `out/work/xrtest-part-${PART}-of-${PARTS}.json` : 'out/xrtest.json';      // where the result is written
const check = (name, ok, measured, note = '') => {
  const went = { pictures: seen.pictures - mark.pictures, steps: seen.step - mark.step }; mark = seen;
  // (R197) a line of another part that this part had to run to get where it starts: said, not counted here, when it passes
  const other = PART ? Object.values(LINES).flat().find((line) => isLine(name, line) && !inPart(line)) : null;
  if (other && ok) {
    onTheWay.push({ check: name, pass: true, part: partsOf(other)[0], measured, ...went });
    console.log(`ON THE WAY  ${name}: passed; a line of part ${partsOf(other)[0]}, counted there and not here  [${went.pictures} pictures, ${went.steps} steps]`);
    return;
  }
  checks.push({ check: name, pass: !!ok, judged: true, measured, ...went, ...(note ? { note } : {}) });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${typeof measured === 'string' ? measured : JSON.stringify(measured)}${note ? '  (' + note + ')' : ''}  [${went.pictures} pictures, ${went.steps} steps]`);
};
// a line that could not be judged: not a pass and not a fail, counted apart, with the reason
const notJudged = (name, why) => {
  const shown = name.replace(/:$/, '');                       // a name the list ends with a colon is said without it
  checks.push({ check: shown, listed: name, pass: null, judged: false, why });
  console.log(`NOT JUDGED  ${shown}: ${why}`);
};
// Every line of the check, in the order it is run, by the page it is run on. A name that ends in a colon is finished by a
// number of the game when it is run ("walk: 1.9 m/s"). When a page stops before its end, the lines it did not reach are
// said by name as NOT JUDGED, so that every run names the same lines.
const LINES = {
  night: ['the page sees the emulated headset', 'an immersive session starts from the Enter VR button', 'two views are drawn', 'neither eye is empty', 'the two eyes differ',
    'the headset is drawn with the numbers of the Play setting quest, when they are written', 'the eyes stand apart', 'the head\'s place reaches the camera', 'the head\'s turn reaches the camera',
    'the picture changes when the head moves', 'the title is seen in the headset', 'a trigger at the title starts the night', 'the night steps in the headset', 'sneak:', 'walk:', 'run:',
    'the run ends when the stick is let go', 'the left stick pulled back walks backward:', 'the left stick to each side walks sideways:', 'the left stick at a slant walks at a slant:',
    'smooth turn:', 'smooth turn to the left:', 'the horizon stays level', 'snap turn (option):', 'crouch on a right-stick click', 'a real crouch crouches', 'a real step moves the game\'s body',
    'the sticks do not walk through a wall', 'real steps never take the body through a wall', 'the view is never pushed back by a wall', 'past a wall the picture is black', 'the flashlight is in the right hand',
    'the flashlight points where the hand points', 'the source gives the game the flashlight\'s aim (R27)', 'the right trigger turns the flashlight off and on',
    'the fingers of the drawn hands follow the trigger and the grip', 'the tablet is on the left hand: X raises it, Y shows the next camera', 'the tablet\'s Y goes through all nine cameras, one at a press', 'the whole tablet is inside both eyes\' pictures wherever the left hand is',
    'the left trigger at a light switch lights the room, only with the hand at it', 'a hiding spot: in and out by the left hand', 'in a hiding spot the eye is at the spot\'s own height, whatever the player\'s (R250)',
    'inside a hiding spot the opening stands still in the world, and the head looks out of it on getting in (R63)', 'inside a hiding spot the prompt lies on the dark shell, and no part of it in the opening', 'inside a hiding spot the prompt slides along the shell under the middle of the view, whole in both eyes', 'a creature outside a hiding spot is seen through the opening (R63)', 'in a hiding spot the flashlight goes off, and the right trigger puts it on again (R86)', 'in a hiding spot the flashlight put on again lights what stands 3 m outside (R99)', 'a hiding spot with a look point of its own opens toward it, and its way out is as it was (R141)',
    'the left grip takes a thing within reach, and letting go throws it', 'a thing let go with a still hand falls where the hand is', 'a hand that moved between two pictures far apart throws nothing (R83)', 'a fault is fixed by the left hand at it', 'the left trigger at a lure sets it going, only with the hand at it', 'the prompts are seen in the headset',
    'at a doorway nothing an eye would see is left out, in either eye', 'the body faces the way the head faces after every step, and the sound hears from there (R32, R34)',
    'the headset taken off: the sound is told to rest, and to go on when it is back (R33)', 'the headset\'s own menu up: the night holds and the sound rests, and both go on after it',
    'the tuning panel comes up on A and B held together, and its numbers are the game\'s', 'snap turn is chosen in the headset, on a row of the tuning board (R102)',
    'the size of a snap step is set in the headset, on a row of the tuning board', 'the speed of the smooth turn is set in the headset, on a row of the tuning board', 'the darkened edge is switched on and off in the headset, on a row of the tuning board',
    'the left controller buzzes once as the left hand comes within reach of a thing, and a row of the tuning board switches it off',
    'left alone, nothing moves the view', 'leaving VR gives the flat game back', 'back into VR in the middle of the night',
    'the Statue stands still while the hand\'s beam is on it, and comes when the hand points away (R27)', 'the catch: the creature is in the face wherever the player looks',
    'after the catch: black, then the title with the line on how the night ended', 'a night to 6 AM: the closing words, then the title with its line',
    'the catch, measured: how much of each eye the Statue\'s stand-in fills (R79)', 'the catch, measured: no part of the Statue\'s stand-in comes into the eyes at any step of the catch (R162)',
    'the catch, measured: how much of each eye the Lamplighter\'s stand-in fills (R79)', 'the catch, measured: no part of the Lamplighter\'s stand-in comes into the eyes at any step of the catch (R162)',
    'the catch, measured: how much of each eye the Listener\'s stand-in fills (R79)', 'the catch, measured: no part of the Listener\'s stand-in comes into the eyes at any step of the catch (R162)',
    'the check reads a figure that is one mesh on joints where its joints have moved it (R190)', 'no page error'],
  pace: ['in the headset the pace is told of every frame and each eye is asked for its share (R61)'],
  probe: ['the probe is run in the headset from fixed places, and its words are on a board (R62)', 'in the probe nothing moves the view while it can be seen, and a trigger starts it (R62)',
    'what a session builds that the screen did not, counted (R62)'],
};
const isLine = (name, line) => (line.endsWith(':') ? name.startsWith(line + ' ') : name === line);
// (R197) the parts a line belongs to: the first page's lines up to the catches measured are part 1, from there on part 2;
// "no page error" is said by each of the two; the pace and the probe are part 3
const MEASURED = LINES.night.findIndex((line) => line.startsWith('the catch, measured'));
const partsOf = (line) => (line === 'no page error' ? [1, 2] : LINES.night.includes(line) ? [LINES.night.indexOf(line) < MEASURED ? 1 : 2] : [3]);
const inPart = (line) => PART === 0 || partsOf(line).includes(PART);
// part 3 opens the first page only to measure how slowly this machine draws (its waits are stretched by that), and leaves
class Leave extends Error {}
const said = (line) => checks.some((c) => c.listed === line || isLine(c.check, line));
// a page stopped at `e` before its end: if it was not the game leaving the check's night, the stop itself is a fail; either
// way the lines of that page not yet reached are named, not judged
const stopped = (pageName, e) => {
  const why = String(e.stack ?? e.message ?? e).split('\n').slice(0, 3).join(' ');
  if (!(e instanceof NotJudged)) check(`the check ran to the end of its page (${pageName})`, false, why);
  const left = LINES[pageName].filter((line) => inPart(line) && !said(line));
  for (const line of left) notJudged(line, e instanceof NotJudged ? e.message : `the check stopped before this line (the fail above: ${why.slice(0, 160)})`);
};
const r = (v, n = 3) => Math.round(v * 10 ** n) / 10 ** n;
const turnApart = (p, q) => Math.abs(((((p - q + 540) % 360) + 360) % 360) - 180);      // right for turns wound any number of times round, either way
const rad = (d) => (d * Math.PI) / 180, degOf = (v) => (v * 180) / Math.PI;
// how far a point of the world is from the head, and how many degrees off the middle of the view
// Where the prompt's board lies against the opening of the dark shell (src/xr/words.js, hide.js), worked out from the numbers the
// page's state gives: nine points of the board (corners, middles of the edges, middle) in the shell's own space; how much black
// lies between the board and the opening with its soft edges, in the opening's plane; and how many straight lines from nine
// places of a head inside the shell (at rest; leaned `leanTo` to each side, forward and back; 0.3 m higher and lower; lower and
// leaned) through those points go on to the opening.
const boardAgainstOpening = (pr, hd, far, leanTo) => {
  if (!pr || !hd?.on || !hd.place || !hd.soft) return null;
  const L = (hd.look * Math.PI) / 180, R = [Math.cos(L), -Math.sin(L)], F = [-Math.sin(L), -Math.cos(L)], br = [Math.cos(pr.yaw), -Math.sin(pr.yaw)];
  const local = (p) => { const d = [p[0] - hd.place[0], p[1] - hd.place[1], p[2] - hd.place[2]]; return [d[0] * R[0] + d[2] * R[1], d[1], d[0] * F[0] + d[2] * F[1]]; };   // m to the right, up, out towards the opening
  const pts = []; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) pts.push(local([pr.x + (br[0] * i * pr.wide) / 2, pr.y + (j * pr.high) / 2, pr.z + (br[1] * i * pr.wide) / 2]));
  const box = { x: [-(hd.left + hd.soft.left), hd.right + hd.soft.right], y: [-(hd.under + hd.soft.under), hd.over + hd.soft.over] };
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), ds = pts.map((p) => p[2]);
  const gap = Math.max(box.x[0] - Math.max(...xs), Math.min(...xs) - box.x[1], box.y[0] - Math.max(...ys), Math.min(...ys) - box.y[1]);
  const heads = [[0, 0, 0], [leanTo, 0, 0], [-leanTo, 0, 0], [0, 0, leanTo], [0, 0, -leanTo], [0, 0.3, 0], [0, -0.3, 0], [leanTo * 0.7, -0.3, leanTo * 0.7], [-leanTo * 0.7, -0.3, leanTo * 0.7]];
  let through = 0;
  for (const h of heads) for (const p of pts) {
    const dz = p[2] - h[2]; if (dz <= 1e-9) continue;                     // a line that does not go towards the opening's wall
    const t = (far - h[2]) / dz, x = h[0] + (p[0] - h[0]) * t, y = h[1] + (p[1] - h[1]) * t;
    if (x > box.x[0] + 1e-6 && x < box.x[1] - 1e-6 && y > box.y[0] + 1e-6 && y < box.y[1] - 1e-6) through++;
  }
  return { wall: pr.wall, inPlane: ds.every((d) => Math.abs(d - far) < 1e-4), out: Math.min(...ds), gap, through, lines: heads.length * pts.length,
    top: Math.max(...ys), bottom: Math.min(...ys), left: Math.min(...xs), right: Math.max(...xs), wide: pr.wide, high: pr.high, at: [pr.x, pr.y, pr.z], box };
};
// how many degrees to the left (more than 0) or right of the middle of the view a point of the world lies, the head's lean up or down left out
const aside = (s, p) => ((degOf(Math.atan2(-(p[0] - s.head.x), -(p[2] - s.head.z))) - s.head.yaw + 540) % 360) - 180;
const inView = (s, p) => {
  const d = [p[0] - s.head.x, p[1] - s.head.y, p[2] - s.head.z], far = Math.hypot(...d), yw = rad(s.head.yaw), pt = rad(s.head.pitch);
  const f = [-Math.sin(yw) * Math.cos(pt), Math.sin(pt), -Math.cos(yw) * Math.cos(pt)];
  return { off: degOf(Math.acos(Math.max(-1, Math.min(1, (d[0] * f[0] + d[1] * f[1] + d[2] * f[2]) / far)))), far };
};
// the degrees between the ways from one point to two others
const between = (from, p, q) => {
  const u = [p[0] - from[0], p[1] - from[1], p[2] - from[2]], w = [q[0] - from[0], q[1] - from[1], q[2] - from[2]];
  return degOf(Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / (Math.hypot(...u) * Math.hypot(...w))))));
};

const site = await serve({ dist: !!a.dist });
const browser = await launch();
// the shared helper opens the page itself; this gives it a page that already has the headset in it
const withHeadset = {
  newPage: async (o) => {
    const page = await browser.newPage(o);
    await page.addInitScript({ path: emulator });
    await page.addInitScript(() => {
      const d = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: true });
      // the test browser has a WebXR of its own with no headset behind it: the emulator takes its place
      d.installRuntime({ forceInstall: true });
      window.__headset = d;
    });
    return page;
  },
};
const out = { when: new Date().toISOString(), emulator: `iwer ${emulatorVersion}, Meta Quest 3`, window: size, seed: +a.seed, checks };
try {
  const { page, info, errors } = await openGame(withHeadset, site.url, { mode: 'live', seed: a.seed }, size);
  nightPage = page; out.commit = info.commit; out.three = info.three;
  const xr = (f, arg) => page.evaluate(f, arg);
  // the page's warnings are kept with where they came from (the harness keeps only its errors)
  await xr(() => {
    const w = console.warn.bind(console); window.__warned = [];
    console.warn = (...t) => { const X = window.__gameXR, st = X ? X.state() : null; window.__warned.push({ text: t.map(String).join(' ').slice(0, 200), from: (new Error().stack ?? '').split('\n').slice(2, 7).map((l) => l.trim().replace(/^at /, '').replace(/https?:\/\/[^/]+\//, '').replace(/\?[^:)]*/, '')).join(' < '), step: st?.step ?? null, presenting: st?.presenting ?? null, phase: st?.phase ?? null }); w(...t); };
  });
  const state = async () => track(await xr(() => window.__gameXR.state()));
  // waits `steps` steps of the game and one picture more, and answers with the state then
  const after = async (steps) => track(await xr((n) => window.__gameXR.after(n), steps));
  // waits until `good(state)`, looking every `every` steps, for `most` steps of the game at the longest
  const until = async (good, most = 1200, every = 2) => { let st = await state(); const end = st.step + most; while (!good(st) && st.step < end) st = await after(every); return st; };
  const probe = () => xr(() => window.__gameXR.probe());
  // Brings the held night to one fixed step of its rules (4 a second), so that the lines after it start from the same step on every
  // machine: the part before went by the clock on the wall, and a slower machine is further into the night when it ends. One step a
  // picture until the rules have just stepped, then whole pictures of 60 steps and one of the rest. Answers what it did.
  const syncTo = async (rulesStep) => {
    const rulesNow = () => xr(() => window.__game.night().step);
    const first = await state(), r0 = await rulesNow(); let r = r0;
    await xr(() => window.__gameXR.hold(true, 1));
    for (let k = 0; r === r0 && k < 20; k++) { await after(1); r = await rulesNow(); }
    let aim = rulesStep; while (aim < r) aim += 40;                       // already past it: the next ten seconds of the night
    let go = 15 * (aim - r);
    if (go >= 60) { await xr(() => window.__gameXR.hold(true, 60)); await after(go - (go % 60)); go %= 60; }
    if (go > 0) { await xr((n) => window.__gameXR.hold(true, n), go); await after(go); }
    const last = track(await xr((p) => window.__gameXR.hold(true, p), PER)), got = await rulesNow();
    const did = { asked: rulesStep, from: r0, to: got, steps: last.step - first.step, fixed: aim === rulesStep && got === aim && r === r0 + 1 };
    (out.held ??= []).push(did);
    return did;
  };
  const synced = (d, where) => (d.fixed
    ? `the held night was then brought to step ${d.to} of its rules (${where}), the same on every machine, in ${d.steps} steps`
    : `the held night could not be brought to step ${d.asked} of its rules (it stood at ${d.from}; it is at ${d.to} now): on this machine the lines after this one may take a few steps more or less than on another`);
  const G = (f, arg) => page.evaluate(f, arg);
  // a picture as the headset is given it: read inside the page in the very frame that drew it (the test browser's own
  // screenshot takes seconds here, and the game goes on meanwhile). Answers the state of that frame.
  const shot = async (tag) => {
    if (!a.shot) return null;
    const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${tag}$1`)), jpg = /\.jpe?g$/i.test(file);
    const p = await xr(([type, q]) => (window.__gameXR.state().presenting ? window.__gameXR.picture(type, q) : null), [jpg ? 'image/jpeg' : 'image/png', 0.88]);
    if (!p) { await page.screenshot({ path: file, ...(jpg ? { type: 'jpeg', quality: 88 } : {}) }); return null; }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(p.url.split(',')[1], 'base64'));
    shots.push({ tag, file: path.relative(ROOT, file), step: p.state.step, phase: p.state.phase, catchStep: p.state.catch?.steps ?? null });
    return track(p.state);
  };

  // the emulated headset and controllers
  const headTo = (x, y, z, yawDeg = 0, pitchDeg = 0) => xr(([x, y, z, yw, pt]) => {
    const d = window.__headset, h = (yw * Math.PI) / 360, p = (pt * Math.PI) / 360;
    d.position.set(x, y, z);
    // yaw about the up axis, then pitch about the head's own side axis
    d.quaternion.set(Math.cos(h) * Math.sin(p), Math.sin(h) * Math.cos(p), -Math.sin(h) * Math.sin(p), Math.cos(h) * Math.cos(p));
  }, [x, y, z, yawDeg, pitchDeg]);
  const stick = (hand, x, y) => xr(([hand, x, y]) => window.__headset.controllers[hand].updateAxes('thumbstick', x, y), [hand, x, y]);
  // the emulator eases a trigger or a grip toward its value over some frames unless it is set at once
  const button = (hand, id, v) => xr(([hand, id, v]) => window.__headset.controllers[hand].setButtonValueImmediate(id, v), [hand, id, v]);
  const press = async (hand, id) => { await button(hand, id, 1); await after(1); await button(hand, id, 0); return after(1); };
  // (xr-18) Where the first night leaves the right hand, in the headset's own floor space: the place its last line that moves
  // that hand holds it at (the Statue's line, R27, which only turns it there). The whole run comes to the catches with the hand
  // there; part 2, which has no first night, puts it there itself where the catches begin.
  const RIGHT_REST = [0.2, 1.3, -0.25];
  const place = async (x, z, lookDeg) => track(await xr(([x, z, l]) => window.__gameXR.place(x, z, l), [x, z, lookDeg]));
  // a point of the map, in the headset's own floor space (where a controller must be put to be there)
  const local = (st, x, z) => { const ry = rad(st.rig.yaw), c = Math.cos(ry), s = Math.sin(ry), dx = x - st.rig.x, dz = z - st.rig.z; return [c * dx - s * dz, s * dx + c * dz]; };
  const leftAt = async (x, z, y = 1.0) => { const st = await state(), [lx, lz] = local(st, x, z); await xr(([x, y, z]) => window.__headset.controllers.left.position.set(x, y, z), [lx, y, lz]); };
  const lookAt = (x, z, tx, tz) => degOf(Math.atan2(-(tx - x), -(tz - z)));

  // 1 the page sees a headset
  const got = await xr(async () => ({ device: window.__headset.name, version: window.__headset.version, vr: await navigator.xr.isSessionSupported('immersive-vr') }));
  check('the page sees the emulated headset', got.vr === true && got.device === 'Meta Quest 3', `${got.device}, iwer ${got.version}, immersive-vr offered: ${got.vr}`);

  // 2 the session starts from the button on the page, at the title
  const flat = await xr(() => ({ ...window.__gameXR.state(), button: getComputedStyle(document.getElementById('enter-vr')).display, page: window.__game.screen() }));
  track(flat); mark = seen;
  await page.click('#enter-vr');
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: T(120000) }).catch(() => {});
  const first = await probe();
  { const t0 = Date.now(); for (let k = 0; k < 4; k++) await probe(); out.machine = { msAPicture: Math.round((Date.now() - t0) / 4) }; SLOW = Math.max(1, out.machine.msAPicture / 200); out.machine.waitsStretched = r(SLOW, 2); }
  if (PART === 3) throw new Leave();                        // (R197) part 3 wanted this number and nothing else of this page
  let st = await state();
  check('an immersive session starts from the Enter VR button', st.presenting === true && flat.button !== 'none', `presenting ${st.presenting}, setting ${flat.tier} -> ${st.tier}, the game is at: ${st.phase}`);

  // 3 both eyes are drawn
  const eyes = first.eyes;
  check('two views are drawn', st.views === 2 && eyes.length === 2, `${st.views} views; ${eyes.map((e) => `${e.eye} ${e.width}x${e.height} at ${e.x},${e.y}`).join('; ')}`);
  check('neither eye is empty', eyes.length === 2 && eyes.every((e) => e.lit > 0.02 && e.mean > 1), eyes.map((e) => `${e.eye}: ${r(e.lit * 100, 1)} % of pixels lit, mean level ${r(e.mean, 2)} of 255`).join('; '), 'lit = brighter than 8 of 255; passes above 2 % and mean 1');
  check('the two eyes differ', first.unlike > 0.05 && eyes[0]?.hash !== eyes[1]?.hash, `mean difference ${r(first.unlike, 3)} of 255 between the same pixel of each eye`, 'passes above 0.05');
  // the headset's own drawing numbers: from the Play setting `quest` when it has them (tiers.quest.draw.xr), else three.js's own
  const hs = st.headset, hsAsked = hs.asked;
  const unseen = await xr(() => window.__play?.unseen?.last?.() ?? null), sayAsked = (a) => ['foveation', 'framebufferScale', 'rate'].filter((k) => a[k] !== undefined).map((k) => `${k} ${a[k]}`).join(', ');
  out.headset = { ...hs, unseen };
  check('the headset is drawn with the numbers of the Play setting quest, when they are written', hsAsked ? (!Number.isFinite(hsAsked.foveation) || hs.foveation === hsAsked.foveation) : hs.foveation === 1,
    `from: ${hs.from}; ${hsAsked ? `asked: ${sayAsked(hsAsked)}; ` : ''}in force: foveation ${hs.foveation}, picture rate ${hs.rate ?? 'the headset\'s own (not told)'}, each eye's picture ${eyes[0]?.width}x${eyes[0]?.height} in this window; what stands behind walls: ${unseen ? `${unseen.hidden} parts left out of the last picture drawn (from cell ${unseen.cell.join(', ')} of the Play settings' table)` : 'all drawn (the Play settings\' table was not asked in a picture yet, or is not in this build)'}`,
    'the eye picture\'s size here is the emulator window\'s, not a Quest 3\'s');

  // 4 the head's place and turn reach the camera
  const moves = [{ x: 0, y: 1.7, z: 0, yaw: 0, pitch: 0 }, { x: 0.3, y: 1.1, z: -0.25, yaw: 40, pitch: 0 }, { x: -0.2, y: 1.55, z: 0.1, yaw: -75, pitch: -20 }];
  let worstM = 0, worstDeg = 0; const marks = [];
  for (const m of moves) {
    await headTo(m.x, m.y, m.z, m.yaw, m.pitch);
    await probe();                                         // one picture for the new pose to arrive
    const pr = await probe();
    st = await state();
    const ry = rad(st.rig.yaw), c = Math.cos(ry), s = Math.sin(ry);
    const want = { x: st.rig.x + c * m.x + s * m.z, y: st.rig.y + m.y, z: st.rig.z - s * m.x + c * m.z, yaw: st.rig.yaw + m.yaw, pitch: m.pitch };
    worstM = Math.max(worstM, Math.hypot(st.head.x - want.x, st.head.y - want.y, st.head.z - want.z));
    worstDeg = Math.max(worstDeg, turnApart(st.head.yaw, want.yaw), Math.abs(st.head.pitch - want.pitch), Math.abs(st.head.roll));
    marks.push(pr.eyes.map((e) => e.hash).join('/'));
    m.got = { x: r(st.head.x), y: r(st.head.y), z: r(st.head.z), yaw: r(st.head.yaw, 2), pitch: r(st.head.pitch, 2), roll: r(st.head.roll, 2) };
  }
  out.headMoves = moves;
  check('the eyes stand apart', Math.abs(st.head.eyesApart - 0.063) < 0.012, `${r(st.head.eyesApart * 1000, 2)} mm between the two eye cameras`, 'the emulated headset is set to 63 mm; passes within 12 mm of it');
  check("the head's place reaches the camera", worstM < 0.001, `worst error ${r(worstM * 1000, 3)} mm over ${moves.length} head places (eye height ${moves.map((m) => m.got.y).join(', ')} m, asked ${moves.map((m) => m.y).join(', ')})`, 'read half way between the two eye cameras; passes under 1 mm');
  check("the head's turn reaches the camera", worstDeg < 0.05, `worst error ${r(worstDeg, 4)} degrees over ${moves.length} head turns (yaw, pitch; roll stays 0)`, 'passes under 0.05 degrees');
  check('the picture changes when the head moves', new Set(marks).size === moves.length, `${new Set(marks).size} different pictures from ${moves.length} head places`);

  // ---- the title in the headset, and the way to start ----
  const N = await xr(() => JSON.parse(JSON.stringify(window.__gameXR.numbers)));
  await installHand(page, 1.7);               // window.__fx: the emulated hand that does a fix or takes the edge of a hiding spot (tools/xrfixdo.mjs)
  // hiding by hand (src/xr/way.js, from xr-38 on): the left hand takes the edge in play and does what the spot asks, getting in
  // or out; with ?xrway=0, or in a build before it, the left trigger as before
  const byEdge = async (o = {}) => {
    if (N.way?.on) { const g = await xr((o) => window.__fx.hide(o), o); track(g.st); return g; }
    await button('left', 'trigger', 1); const st = await after(1); if (o.release !== false) { await button('left', 'trigger', 0); await after(1); }
    return { did: true, st, byTrigger: true };
  };
  const letEdge = async () => { await button('left', N.way?.on ? 'squeeze' : 'trigger', 0); if (N.way?.on) track(await xr(() => window.__fx.handBack())); };
  const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
  // how far off the middle of the view a point of the world is, in degrees, and how far away
  await headTo(0, 1.7, 0); st = await after(2);
  st = await until(s => s.counts.titleSteps >= 60 * N.words.startAfter, 600);
  const pageNow = await G(() => window.__game.screen());
  const tb = st.words.at.screen, tv = tb ? inView(st, [tb.x, tb.y, tb.z]) : { off: 999, far: 0 };
  const titlePic = await probe();
  await shot('title');
  const WORDS = (await import('../src/game/input.js')).WORDS.headset;      // the game's own words for a headset's buttons (R23)
  const KEYS = (await import('../src/game/input.js')).WORDS.keys;          // and for the keyboard's keys, which a headset must not be shown (R143)
  // One settings row, using the current controller mapping.
  const ownLine = st.words.screenLines.find((l) => /: settings \(/.test(l)) ?? '';
  const titleSame = JSON.stringify(st.words.screenLines) === JSON.stringify([pageNow.name, pageNow.last, pageNow.start, ...pageNow.help].filter((l) => l)) && ownLine.startsWith('Y: settings') && st.words.screenLines.filter((l) => /: settings \(/.test(l)).length === 1;
  check('the title is seen in the headset', pageNow.title === true && st.words.screen === 'title' && st.words.screenLines[0] === info.name && st.words.screenLines.length >= 3 && st.words.at.screen.fits && tv.off < 10 && Math.abs(tv.far - N.words.screen.far) < 0.2
    && titleSame && pageNow.start === WORDS.start && st.words.screenLines.includes(WORDS.start),
    `a board ${N.words.screen.width} m wide, ${r(tv.far, 2)} m in front of the head, ${r(tv.off, 1)} degrees off the middle of the view; its lines, as the page has them: ${st.words.screenLines.slice(0, 3).map((l) => `"${l}"`).join(', ')} and ${pageNow.help.length} lines of help, one of them the way to the settings board, on the board once: \"${ownLine}\"; mean level of the picture ${r(Math.max(...titlePic.eyes.map((e) => e.mean)), 2)} of 255`,
    `every line is the game's own, as the page has it now: ${titleSame}; with the headset on, the game's words name the headset's buttons (src/game/input.js, WORDS.headset): the way to start reads "${pageNow.start}"`);
  // the check's night: nothing wakes until the check asks, and the first fault comes 2 s in. These are the numbers in force
  // (the ones the tuning panel changes), set for this page only; config/rules.json is not touched.
  // The Statue walks 0.8 m/s in the check's night, not its own 3.2: the check takes the hand's beam off it and puts it back, and it
  // can only do that from one picture to the next (PER steps of the night with the night held).
  // The check's night is 10 hours long, not the game's 12 minutes (--night): the check holds the night in the headset and uses
  // about 7,000 steps of it, but the flat game between leaving VR and coming back goes by the clock on the wall, 60 steps a
  // second whatever the pictures take, and the long night leaves room for that on any machine. If the night ends under the
  // check all the same, the lines that needed it say NOT JUDGED. The second night further down is short and ends by itself.
  const STATUE_SLOW = 0.8, NIGHT_LONG = +a.night;
  const nightWas = await xr(([slow, long]) => { const R = window.__gameXR.rules, was = R.night; R.wakes = [100000, 100000, 100000]; R.jobs.times = [2, 100000, 100000]; R.jobs.jitter = 0; R.statue.chase = slow; R.night = long; return was; }, [STATUE_SLOW, NIGHT_LONG]);
  out.night = { wakes: 'none until the check asks', firstFault: '2 s into the night', statueChase: STATUE_SLOW, seconds: NIGHT_LONG, secondsInTheGame: nightWas, note: 'the numbers in force for this page only; config/rules.json is not touched' };
  // (R197) what both the first night and the catches measured need: the map, read here as the game reads it, and the
  // rules' own numbers of a catch. They stand here, before the first night, so that the catches can be run without it.
  const free = fs.readFileSync(path.join(ROOT, 'data/free.u8')), sight = fs.readFileSync(path.join(ROOT, 'data/sight.u8'));
  const NX = 600, NY = 400, RES = 0.1, R = RULES.hand.body;
  const isFree = (x, z) => { const i = Math.floor(x / RES), j = Math.floor(z / RES); return i >= 0 && j >= 0 && i < NX && j < NY && free[j * NX + i] === 1; };
  const ok = (x, z) => isFree(x - R, z - R) && isFree(x + R, z - R) && isFree(x - R, z + R) && isFree(x + R, z + R);
  const C = RULES.stage.catch;
  // (R197) The first night and the short night after it, down to the catches measured: part 1 of 3. Left out by part 2,
  // which starts its nights from the title this page is at here. The lines in this block are not set in further.
  if (PART !== 2) {
  st = await until((s) => s.counts.titleSteps >= 60 * N.words.startAfter + 2, 600);
  await button('right', 'trigger', 1); st = await until((s) => s.phase === 'night', 600, 1); await button('right', 'trigger', 0);
  // the state and the rules' own count, read at the same instant (the page does not stand still between two questions)
  const both = async (steps) => { const b = await xr(async (n) => { const s = await window.__gameXR.after(n); return { s, night: window.__game.night() }; }, steps); track(b.s); return b; };
  const { s: n0, night: rules0 } = await both(1);
  if (n0.phase === 'night') mustBe = 'night';
  const headOn = Math.hypot(n0.head.x - n0.game.shownX, n0.head.z - n0.game.shownZ);
  check('a trigger at the title starts the night', n0.phase === 'night' && n0.source === 'VR sticks and hands' && headOn < 0.001 && turnApart(n0.head.yaw, n0.game.yaw) < 0.01 && n0.game.torch === true && n0.words.screen === null,
    `the game is at: ${n0.phase}; the body is driven by: ${n0.source}; the head stands ${r(headOn * 1000, 3)} mm from over the game's body and looks ${r(turnApart(n0.head.yaw, n0.game.yaw), 3)} degrees from the way the body faces; flashlight on: ${n0.game.torch}; the title board is ${n0.words.screen === null ? 'gone' : 'still up'}`,
    `the check's night is ${NIGHT_LONG} s long for this page only (the game's is ${nightWas} s); this machine draws a picture in ${out.machine.msAPicture} ms here`);
  const { s: n1, night: rules1 } = await both(60);
  const dSteps = n1.step - n0.step, dNight = n1.counts.nightSteps - n0.counts.nightSteps, dAsked = n1.asked - n0.asked, dRules = rules1.step - rules0.step;
  // From here the night is held for the check: no step by the clock on the wall. A picture the check asks for is PER steps of
  // the game and every other picture is none, so each line below takes the same steps however slowly the machine draws.
  const heldAt = await xr((p) => window.__gameXR.hold(true, p), PER);
  out.hold = { per: PER, fromStep: heldAt.step, note: `from this step on, in the headset, a picture the check asks for is ${PER} ${PER === 1 ? 'step' : 'steps'} of the game and any other picture is none` };
  const sync1 = await syncTo(SYNC);
  check('the night steps in the headset', dNight === dSteps && dAsked === dSteps && dRules >= Math.floor(dSteps / 15) - 1 && dRules <= Math.ceil(dSteps / 15) + 1 && rules1.t > rules0.t,
    `${dSteps} steps of the clock: the night stepped ${dNight} times, the VR source was asked for the player's wish ${dAsked} times, the rules stepped ${dRules} times (4 a second), the night's clock went from ${r(rules0.t, 2)} s to ${r(rules1.t, 2)} s`,
    `up to here the night went by the clock on the wall, as it does for a player; from here on the check holds it; ${synced(sync1, `${sync1.to / 4} s into the night`)}`);

  // ---- the body, the sticks ----
  // the map, read as the game reads it (above, before the first night): a long free run to walk along, and a wall to lean into
  const solid = (x, z) => { const i = Math.floor(x / RES), j = Math.floor(z / RES); return !(i >= 0 && j >= 0 && i < NX && j < NY) || sight[j * NX + i] !== 0; };
  let run = { len: 0 };
  for (let j = 5; j < NY - 5; j++) for (let i = 0, from = -1; i <= NX; i++) {
    const z = (j + 0.5) * RES, good = i < NX && ok((i + 0.5) * RES, z) && ok((i + 0.5) * RES, z - 0.3) && ok((i + 0.5) * RES, z + 0.3);
    if (good && from < 0) from = i;
    if (!good && from >= 0) { if (i - from > run.len) run = { len: i - from, x0: (from + 0.5) * RES, x1: (i - 0.5) * RES, z }; from = -1; }
  }
  out.walkRun = { from: [r(run.x0, 2), r(run.z, 2)], to: [r(run.x1, 2), r(run.z, 2)], metres: r(run.len * RES, 1) };
  // a place to stand as near a wall on its +x side as the body can get
  let wall = null;
  for (let j = 10; j < NY - 10 && !wall; j++) for (let i = 10; i < NX - 10 && !wall; i++) {
    const x = (i + 0.5) * RES, z = (j + 0.5) * RES;
    if (!(ok(x, z) && !ok(x + 0.1, z) && ok(x - 0.5, z) && ok(x - 1, z))) continue;
    let k = 1; while (k <= 8 && !solid(x + k * RES, z)) k++;
    if (k <= 8 && solid(x + k * RES, z - 0.1) && solid(x + k * RES, z + 0.1) && solid(x + (k + 1) * RES, z)) wall = { x, z, away: (k - 0.5) * RES };
  }
  out.wallPlace = wall;

  // the three paces, measured on the game's own body against the game's own time (steps of 1/60 s)
  const speedOf = async (label, tilt, click) => {
    await place(run.x0 + 0.5, run.z, 270);                      // looking along +x
    await stick('left', 0, -tilt);                              // the stick pushed away from the player
    if (click) await button('left', 'thumbstick', 1);
    const p = await after(2); if (click) await button('left', 'thumbstick', 0);
    const q = await after(30);
    await stick('left', 0, 0); await after(1);
    const secs = (q.step - p.step) / 60, far = Math.hypot(q.game.x - p.game.x, q.game.z - p.game.z), v = far / secs;
    const side = Math.abs(q.game.z - p.game.z), headWith = Math.hypot(q.head.x - q.game.shownX, q.head.z - q.game.shownZ);
    check(`${label}: ${RULES.player[label]} m/s`, Math.abs(v - RULES.player[label]) < 0.02 && q.game.pace === label && side < 0.001 && headWith < 0.001,
      `${r(v, 3)} m/s: the game's body went ${r(far, 3)} m in ${q.step - p.step} steps (${r(secs, 2)} s of game time); the game reads the pace as ${q.game.pace}; drift to the side ${r(side * 1000, 2)} mm; the head stayed over the body within ${r(headWith * 1000, 2)} mm`,
      `left stick tilted ${tilt}${click ? ' and clicked' : ''}; the speed is the rules' own (config/rules.json)`);
    return v;
  };
  await headTo(0, 1.7, 0); await after(1);
  out.speeds = { sneak: await speedOf('sneak', 0.4, false), walk: await speedOf('walk', 1, false), run: await speedOf('run', 1, true) };
  // letting the stick go ends the run
  await place(run.x0 + 0.5, run.z, 270);
  await stick('left', 0, -1); const again = await after(2);
  await stick('left', 0, 0); const stopped = await after(2);
  check('the run ends when the stick is let go', again.game.pace === 'walk' && stopped.game.pace === 'still' && stopped.game.speed === 0, `pushed again without a click: ${again.game.pace}; let go: ${stopped.game.pace}, ${stopped.game.speed} m/s`);

  // (xr-19) the left stick the other ways: pulled back, to each side, at a slant. Walked from the middle of an open square of
  // floor (the long run above is only known to be free 0.3 m to each side), with no thing that can be knocked near it. The
  // body looks along +x, so a stick pushed away goes +x and a stick to the right goes +z; the view must not turn.
  let sq = null;
  { const mk = (await G(() => window.__game.things())).makers;
    for (let j = 20; j < NY - 20 && !sq; j += 5) for (let i = 20; i < NX - 20 && !sq; i += 5) {
      const x = (i + 0.5) * RES, z = (j + 0.5) * RES; let free = true;
      for (let a = -6; a <= 6 && free; a++) for (let b = -6; b <= 6 && free; b++) free = ok(x + a * 0.25, z + b * 0.25);
      if (free && mk.every((m) => Math.hypot(m.x - x, m.z - z) > 2.5)) sq = { x, z };
    } }
  out.openSquare = sq;
  const wayOf = async (sx, sy) => {
    if (!sq) return null;
    await headTo(0, 1.7, 0);
    await place(sq.x, sq.z, 270);                               // looking along +x
    await stick('left', sx, sy);
    const p = await after(2), q = await after(30);
    await stick('left', 0, 0); await after(1);
    const len = Math.hypot(sx, sy), want = [-sy / len, sx / len], dx = q.game.x - p.game.x, dz = q.game.z - p.game.z, far = Math.hypot(dx, dz), secs = (q.step - p.step) / 60;
    return { stick: [sx, sy], v: far / secs, far, steps: q.step - p.step, pace: q.game.pace, went: [dx, dz],
      off: far > 0 ? degOf(Math.acos(Math.max(-1, Math.min(1, (dx * want[0] + dz * want[1]) / far)))) : 180,
      turned: Math.max(turnApart(q.head.yaw, p.head.yaw), turnApart(q.body.look, p.body.look), turnApart(q.game.yaw, p.game.yaw)),
      headWith: Math.hypot(q.head.x - q.game.shownX, q.head.z - q.game.shownZ) };
  };
  const wayOk = (w) => !!w && Math.abs(w.v - RULES.player.walk) < 0.02 && w.pace === 'walk' && w.off < 0.1 && w.turned < 0.01 && w.headWith < 0.001;
  const sayWay = (what, w) => (w ? `${what} (left stick ${w.stick.map((v) => r(v, 4)).join(', ')}): ${r(w.v, 3)} m/s, the game's body went ${r(w.went[0], 3)} m along the way it faces and ${r(w.went[1], 3)} m to its right in ${w.steps} steps, ${r(w.off, 3)} degrees off the way the stick points; the game reads the pace as ${w.pace}; the view turned ${r(w.turned, 3)} degrees; the head stayed over the body within ${r(w.headWith * 1000, 2)} mm` : `${what}: no open square of floor to walk in`);
  const wayNote = `walked from ${sq ? `${r(sq.x, 2)}, ${r(sq.z, 2)}` : 'nowhere'}, the middle of a square of free floor 3 m wide with nothing that can be knocked within 2.5 m, the body facing along +x; passes at the rules' walk within 0.02 m/s, under 0.1 degrees off the stick's way, and with the view not turned`;
  const S45 = Math.SQRT1_2;
  const wBack = await wayOf(0, 1), wLeft = await wayOf(-1, 0), wRight = await wayOf(1, 0), wSlantA = await wayOf(S45, -S45), wSlantB = await wayOf(-S45, S45);
  out.ways = { back: wBack, left: wLeft, right: wRight, forwardRight: wSlantA, backLeft: wSlantB };
  check(`the left stick pulled back walks backward: ${RULES.player.walk} m/s`, wayOk(wBack), sayWay('pulled back', wBack), wayNote);
  check(`the left stick to each side walks sideways: ${RULES.player.walk} m/s`, wayOk(wLeft) && wayOk(wRight), `${sayWay('to the left', wLeft)}; ${sayWay('to the right', wRight)}`, wayNote);
  check(`the left stick at a slant walks at a slant: ${RULES.player.walk} m/s`, wayOk(wSlantA) && wayOk(wSlantB), `${sayWay('away and to the right', wSlantA)}; ${sayWay('back and to the left', wSlantB)}`, `${wayNote}; a stick pushed to its rim at a slant is a walk and no faster than a walk straight ahead`);

  // smooth turn, with the head off the middle of the play space: the head must stay where it is, and the body must face with it
  await headTo(0.3, 1.7, 0.2); await after(1);
  await place(run.x0 + 2, run.z, 270);
  await stick('right', 1, 0);
  const t0s = await after(2), t1s = await after(30);
  await stick('right', 0, 0); await after(1);
  const tsecs = (t1s.step - t0s.step) / 60, rate = (t0s.body.turned - t1s.body.turned) / tsecs, slid = Math.hypot(t1s.head.x - t0s.head.x, t1s.head.z - t0s.head.z);
  check(`smooth turn: ${N.turn.smooth} degrees a second`, Math.abs(rate - N.turn.smooth) < 0.5 && slid < 0.002 && turnApart(t1s.body.look, t1s.game.yaw) < 0.01 && turnApart(t1s.head.yaw, t1s.game.yaw) <= N.turn.smooth / 60 + 0.01,
    `${r(rate, 2)} degrees a second to the right over ${t1s.step - t0s.step} steps (${r(tsecs, 2)} s of game time); the head slid ${r(slid * 1000, 3)} mm while turning (it was 0.36 m off the middle of the play space); at the last step the game's body faced ${r(turnApart(t1s.body.look, t1s.game.yaw), 3)} degrees from the head; the picture, drawn between two steps as the flat game's is, was ${r(turnApart(t1s.head.yaw, t1s.game.yaw), 3)} degrees behind it`, `right stick full right; passes if the head slides under 2 mm and the picture is no more than one step of turn (${r(N.turn.smooth / 60, 2)} degrees) behind`);
  out.turn = { smooth: rate };
  // (xr-19) and to the left, from where the turn to the right ended
  await stick('right', -1, 0);
  const l0s = await after(2), l1s = await after(30);
  await stick('right', 0, 0); await after(1);
  const lsecs = (l1s.step - l0s.step) / 60, rateL = (l1s.body.turned - l0s.body.turned) / lsecs, slidL = Math.hypot(l1s.head.x - l0s.head.x, l1s.head.z - l0s.head.z);
  check(`smooth turn to the left: ${N.turn.smooth} degrees a second`, Math.abs(rateL - N.turn.smooth) < 0.5 && slidL < 0.002 && turnApart(l1s.body.look, l1s.game.yaw) < 0.01 && turnApart(l1s.head.yaw, l1s.game.yaw) <= N.turn.smooth / 60 + 0.01 && Math.abs(l1s.head.roll) < 0.01 && Math.abs(l1s.head.pitch) < 0.01,
    `${r(rateL, 2)} degrees a second to the left over ${l1s.step - l0s.step} steps (${r(lsecs, 2)} s of game time); the head slid ${r(slidL * 1000, 3)} mm while turning; at the last step the game's body faced ${r(turnApart(l1s.body.look, l1s.game.yaw), 3)} degrees from the head; the picture was ${r(turnApart(l1s.head.yaw, l1s.game.yaw), 3)} degrees behind it; roll ${r(l1s.head.roll, 3)} degrees, pitch ${r(l1s.head.pitch, 3)} degrees`,
    `right stick full left; the same bars as the turn to the right, and the horizon level within 0.01 degrees`);
  out.turn.left = rateL;
  check('the horizon stays level', Math.abs(t1s.head.roll) < 0.01 && Math.abs(t1s.head.pitch) < 0.01, `roll ${r(t1s.head.roll, 3)} degrees, pitch ${r(t1s.head.pitch, 3)} degrees after sneaking, walking, running and turning with a level head`);

  // snap turn, the option
  await xr(() => { window.__gameXR.numbers.turn.mode = 'snap'; });
  const s0 = await after(1);
  await stick('right', -1, 0); const s1 = await after(20);       // held: one snap only
  await stick('right', 0, 0); await after(1);
  await stick('right', -1, 0); const s2 = await after(2);
  await stick('right', 0, 0); await after(1);
  await xr(() => { window.__gameXR.numbers.turn.mode = 'smooth'; });
  const snap1 = s1.body.turned - s0.body.turned, snap2 = s2.body.turned - s1.body.turned;
  check(`snap turn (option): ${N.turn.snap} degrees a snap`, Math.abs(snap1 - N.turn.snap) < 0.01 && Math.abs(snap2 - N.turn.snap) < 0.01, `stick held left for ${s1.step - s0.step} steps: ${r(snap1, 3)} degrees (one snap); let go and pushed again: ${r(snap2, 3)} degrees more`);
  out.turn.snap = snap1;

  // crouch: the stick click, and a real crouch
  await headTo(0, 1.7, 0); await after(1);
  await place(run.x0 + 2, run.z, 270);
  const up = await after(1);
  await press('right', 'thumbstick'); const down = await after(20);
  await stick('left', 0, -1); await after(2); const creep = await after(10); await stick('left', 0, 0); await after(1);
  await press('right', 'thumbstick'); const upAgain = await after(20);
  const share = RULES.hand.crouch / RULES.hand.eye;
  check('crouch on a right-stick click', !up.game.crouch && down.game.crouch && !upAgain.game.crouch && Math.abs(down.head.y - share * 1.7) < 0.002 && Math.abs(upAgain.head.y - 1.7) < 0.002 && creep.game.pace === 'sneak' && Math.abs(creep.game.speed - RULES.player.sneak) < 0.01,
    `eye height standing ${r(up.head.y, 3)} m, after a click ${r(down.head.y, 3)} m (the game's body crouched: ${down.game.crouch}), after a second click ${r(upAgain.head.y, 3)} m; crouched with the stick pushed all the way: ${creep.game.pace}, ${r(creep.game.speed, 3)} m/s`,
    `the click lowers the view to the rules' share, crouched eye over standing eye: ${RULES.hand.crouch} / ${RULES.hand.eye} of the player's own height`);
  await headTo(0, 1.2, 0); const real = await after(4);
  await headTo(0, 1.4, 0); const half = await after(4);
  await headTo(0, 1.7, 0); const stood = await after(4);
  check('a real crouch crouches', real.game.crouch && !half.game.crouch && !stood.game.crouch && Math.abs(real.head.y - 1.2) < 0.001,
    `head lowered to ${r(real.head.y, 3)} m: the game's body crouched ${real.game.crouch}; to ${r(half.head.y, 3)} m: ${half.game.crouch}; back at ${r(stood.head.y, 3)} m: ${stood.game.crouch}`, `crouched under ${N.crouch.share} of the standing eye height 1.7 m = ${r(N.crouch.share * 1.7, 3)} m`);
  out.eye = { standing: up.head.y, crouchedByStick: down.head.y, crouchedForReal: real.head.y };

  // real steps: the game's body walks after the head, the play space does not move
  await headTo(0, 1.7, 0); await after(1);
  await place(run.x0 + 2, run.z, 0); const b0 = await after(1);
  await headTo(0.4, 1.7, -0.3);
  let b1 = await after(1);
  for (let i = 0; i < 60 && (b1.body.following || Math.hypot(b1.game.x - b1.head.x, b1.game.z - b1.head.z) > N.follow.from); i++) b1 = await after(1);
  const paces = ['sneak', 'walk', 'run'].map((k) => [k, b1.body.followed[k] - b0.body.followed[k]]).filter((p) => p[1] > 0);
  const gap = Math.hypot(b1.game.x - b1.head.x, b1.game.z - b1.head.z), went = Math.hypot(b1.game.x - b0.game.x, b1.game.z - b0.game.z), rigMoved = Math.hypot(b1.rig.x - b0.rig.x, b1.rig.z - b0.rig.z);
  check('a real step moves the game\'s body', gap <= N.follow.to + 1e-6 && went > 0.5 - N.follow.to - 1e-6 && rigMoved < 1e-6,
    `the head stepped 0.5 m; the game's body walked ${r(went, 4)} m after it and stands ${r(gap * 1000, 2)} mm from under the head; the play space moved ${r(rigMoved * 1000, 3)} mm; the rules were asked for: ${paces.map((p) => `${p[0]} for ${p[1]} steps`).join(', then ') || 'no pace'}`,
    `the body follows from ${N.follow.from} m and stops within ${N.follow.to} m`);

  // the wall: walking into it, stepping into it, leaning through it
  if (!wall) check('a wall to test against was found on the map', false, 'none found');
  else {
    await headTo(0, 1.7, 0); await after(1);
    await place(wall.x - 1, wall.z, 270);
    const wFrom = seen.step;
    await stick('left', 0, -1); const w1 = await after(90);
    await stick('left', 0, 0); await after(1);
    const faceX = wall.x + wall.away;
    check('the sticks do not walk through a wall', ok(w1.game.x, w1.game.z) && w1.game.x <= wall.x + 0.1 + 1e-6 && w1.game.x > wall.x - 0.2 && w1.body.dark === 0 && Math.abs(w1.head.x - w1.game.shownX) < 0.001,
      `walked at the wall for ${w1.step - wFrom} steps (${r((w1.step - wFrom) / 60, 1)} s of game time) from 1 m away: the game's body stopped at x ${r(w1.game.x, 3)} (wall face at x ${r(faceX, 2)}, ${r(faceX - w1.game.x, 2)} m from the body's middle), on free ground: ${ok(w1.game.x, w1.game.z)}; the view stopped with it (${r(Math.abs(w1.head.x - w1.game.shownX) * 1000, 2)} mm apart); darkness ${w1.body.dark}`);
    await place(wall.x, wall.z, 0);                               // play space square to the map: the head's x is the map's x
    await after(1);
    const leans = [], D = wall.away;
    for (const d of [0.1, r(D - 0.11, 3), r(D + 0.05, 3), r(D + 0.3, 3), r(D + 0.8, 3)]) {
      await headTo(d, 1.7, 0); const st2 = await after(30); const pr = await probe();
      leans.push({ lean: d, bodyX: st2.game.x, bodyZ: st2.game.z, free: ok(st2.game.x, st2.game.z), dark: st2.veil.dark, headX: st2.head.x, mean: Math.max(...pr.eyes.map((e) => e.mean)), viewMoved: Math.abs(st2.head.x - (wall.x + d)) });
    }
    await shot('wall');
    await headTo(0, 1.7, 0); const back = await after(30); const prBack = await probe();
    out.leans = leans;
    const never = leans.every((l) => l.free && l.bodyX <= wall.x + 0.1 + 1e-6), unpushed = Math.max(...leans.map((l) => l.viewMoved));
    const through = leans.slice(2);
    check('real steps never take the body through a wall', never, `head moved ${leans.map((l) => l.lean).join(', ')} m toward and through a wall ${r(D, 2)} m away: the game's body stood at x ${leans.map((l) => r(l.bodyX - wall.x, 2)).join(', ')} m from where it began, on free ground every time`);
    check('the view is never pushed back by a wall', unpushed < 0.001, `the head in the game was where the real head was within ${r(unpushed * 1000, 3)} mm at every lean`);
    check('past a wall the picture is black', through.every((l) => l.dark === 1 && l.mean < 0.5) && leans[0].dark === 0 && leans[1].dark > 0 && leans[1].dark < 1 && back.veil.dark === 0 && Math.max(...prBack.eyes.map((e) => e.mean)) > 1,
      `darkness at each lean: ${leans.map((l) => `${l.lean} m ${r(l.dark, 2)}`).join(', ')}; brightest eye's mean level there: ${leans.map((l) => r(l.mean, 2)).join(', ')} of 255; stepping back: darkness ${back.veil.dark}, mean level ${r(Math.max(...prBack.eyes.map((e) => e.mean)), 2)}`);
  }

  // ---- the right hand: the flashlight ----
  await headTo(0, 1.7, 0); await after(1);
  await place(run.x0 + 3, run.z, 270);
  const hands = [{ p: [0.25, 1.2, -0.3], yaw: 0, pitch: 0 }, { p: [0.1, 1.5, -0.45], yaw: 35, pitch: -25 }, { p: [0.3, 0.9, -0.2], yaw: -60, pitch: 20 },
    // wider than a hand held in front: out to the right, behind the right shoulder, across the body to the left, straight behind
    { p: [0.4, 1.2, -0.05], yaw: -90, pitch: 0 }, { p: [0.35, 1.25, 0.1], yaw: -120, pitch: 0 }, { p: [0.05, 1.25, -0.35], yaw: 90, pitch: 0 }, { p: [-0.1, 1.3, -0.3], yaw: 120, pitch: 0 }, { p: [0.3, 1.2, 0.15], yaw: 180, pitch: -10 }];
  let worstHand = 0, worstAim = 0, worstGiven = 0, worstFrom = 0, given = 0;
  for (const h of hands) {
    await xr((h) => {
      const c = window.__headset.controllers.right, y = (h.yaw * Math.PI) / 360, p = (h.pitch * Math.PI) / 360;
      c.position.set(...h.p); c.quaternion.set(Math.cos(y) * Math.sin(p), Math.sin(y) * Math.cos(p), -Math.sin(y) * Math.sin(p), Math.cos(y) * Math.cos(p));
    }, h);
    const stf = await after(2);
    const ry = rad(stf.rig.yaw), c = Math.cos(ry), sn = Math.sin(ry);
    const toMap = ([x, y, z]) => [stf.rig.x + c * x + sn * z, stf.rig.y + y, stf.rig.z - sn * x + c * z];
    const yw = rad(h.yaw), pt = rad(h.pitch);
    const aimLocal = [-Math.sin(yw) * Math.cos(pt), Math.sin(pt), -Math.cos(yw) * Math.cos(pt)];
    const wantPos = toMap(h.p), wantAim = toMap(aimLocal).map((v, i) => v - toMap([0, 0, 0])[i]);
    const gotAim = stf.torch.aim.map((v, i) => v - stf.torch.pos[i]), gl = Math.hypot(...gotAim);
    const dot = Math.min(1, gotAim.reduce((t, v, i) => t + (v / gl) * wantAim[i], 0));
    h.gotPos = stf.torch.pos.map((v) => r(v, 4)); h.aimOff = degOf(Math.acos(dot));
    worstHand = Math.max(worstHand, Math.hypot(...stf.torch.pos.map((v, i) => v - wantPos[i])));
    worstAim = Math.max(worstAim, h.aimOff);
    // what the source gives the game for the rules (R27): the same aim and place, in the intent, in the world
    const fa = stf.intent?.beam;
    if (fa?.dir && fa?.from) {
      given++;
      const dl = Math.hypot(...fa.dir);
      worstGiven = Math.max(worstGiven, degOf(Math.acos(Math.min(1, fa.dir.reduce((t, v, i) => t + (v / dl) * wantAim[i], 0)))));
      worstFrom = Math.max(worstFrom, Math.hypot(...fa.from.map((v, i) => v - wantPos[i])));
    }
    if (stf.intent && 'flashlightAim' in stf.intent) given = -99;      // the old shape is gone
  }
  // the right hand back in front, pointing ahead. (Until xr-06 it was left pointing straight behind for the rest of the
  // check, so the flashlight lit what was behind the head in every picture and number after this.)
  const rightAhead = () => xr((p) => { const c = window.__headset.controllers.right; c.position.set(...p); c.quaternion.set(0, 0, 0, 1); }, hands[0].p);
  await rightAhead(); await after(2);
  out.flashlight = hands;
  check('the flashlight is in the right hand', worstHand < 0.08, `worst distance from the right controller to the game's flashlight ${r(worstHand * 1000, 2)} mm over ${hands.length} hand places`, 'passes under 80 mm: the light sits on the controller\'s pointing ray, which may start a little off the grip');
  check('the flashlight points where the hand points', worstAim < 0.5, `worst error ${r(worstAim, 3)} degrees over ${hands.length} aims`, 'passes under 0.5 degrees');
  check('the source gives the game the flashlight\'s aim (R27)', given === hands.length && worstGiven < 0.5 && worstFrom < 0.08, `\`beam: { dir, from }\` was in the intent at ${given} of ${hands.length} hand places, in the world (map metres, y up): its way ${r(worstGiven, 3)} degrees at worst from the way the right controller points, its place ${r(worstFrom * 1000, 2)} mm at worst from the controller; the hand pointed ${hands.map((h) => r(degOf(Math.acos(Math.cos(rad(h.yaw)) * Math.cos(rad(h.pitch)))), 0)).join(', ')} degrees from the way the head looked`,
    'the one shape for it, as the lead decided; the rules test the Statue against it (the line on the Statue below)');
  const on0 = await after(1); await press('right', 'trigger'); const off1 = await after(1);
  // the rules step four times a second (every 15 steps of the game): 30 steps, so that they have been told whatever a picture of the
  // check is worth (--per), and so that the lines after this one start on the same step of the rules as before
  await after(30); const rOff = await G(() => window.__game.night().player.flashlight);
  await press('right', 'trigger'); const on2 = await after(16); const rOn = await G(() => window.__game.night().player.flashlight);
  check('the right trigger turns the flashlight off and on', on0.torch.on === true && off1.torch.on === false && off1.game.torch === false && on2.torch.on === true && on2.game.torch === true && rOff === false && rOn === true,
    `the light: ${on0.torch.on} -> ${off1.torch.on} -> ${on2.torch.on}; the game's body: ${on0.game.torch} -> ${off1.game.torch} -> ${on2.game.torch}; the rules, as last told (read 30 steps after the light went off and 16 after it came on; they step every 15): ${rOff} then ${rOn}`);

  // ---- the hands as they are drawn: the fingers follow the trigger and the grip ----
  const padWas = await xr(() => ['left', 'right'].map((h) => { const c = window.__headset.controllers[h]; return { h, p: [c.position.x, c.position.y, c.position.z], q: [c.quaternion.x, c.quaternion.y, c.quaternion.z, c.quaternion.w] }; }));
  await headTo(0, 1.7, 0, 0, -22);
  await xr(() => { const C = window.__headset.controllers; C.left.position.set(-0.13, 1.38, -0.42); C.left.quaternion.set(0, 0, 0, 1); C.right.position.set(0.13, 1.42, -0.42); C.right.quaternion.set(0, 0, 0, 1); });
  const f0 = await after(2); await shot('hands');
  await button('left', 'trigger', 1); const f1 = await after(1); await button('left', 'trigger', 0);
  await button('left', 'squeeze', 1); const f2 = await after(1); await shot('hands-closed'); await button('left', 'squeeze', 0);
  await button('right', 'trigger', 1); const f3 = await after(1); await button('right', 'trigger', 0); await after(1);
  await press('right', 'trigger'); const f4 = await after(2);       // the flashlight on again
  await xr((was) => { for (const w of was) { const c = window.__headset.controllers[w.h]; c.position.set(...w.p); c.quaternion.set(...w.q); } }, padWas);
  await headTo(0, 1.7, 0); await after(1);
  // how far closed each hand is drawn, 0 open to 1 a fist: the first finger and the three under it (hands.js, curls). The gloves
  // (R336) close on the flashlight as far as its grip lets them (`torch.fist`), the first finger lifted (`torch.finger`) until the
  // trigger is pulled; the stand-in's blocks, drawn where the gloves have not come, close fully, the first finger from 0.45
  const cl = (st) => st.hands.curls, near0 = (v, w) => Math.abs(v - w) < 0.01, gloved = f0.hands.drawn === 'gloves';
  const FIST = gloved ? N.torch.fist : 1, LIFTED = gloved ? N.torch.finger : 0.45;
  out.fingers = { drawn: f0.hands.drawn, open: cl(f0), leftTrigger: cl(f1), leftGrip: cl(f2), rightTrigger: cl(f3) };
  check('the fingers of the drawn hands follow the trigger and the grip', f0.hands.leftShown && f0.hands.rightShown && near0(cl(f0).left[0], 0) && near0(cl(f0).left[1], 0) && near0(cl(f1).left[0], 1) && near0(cl(f1).left[1], 0) && near0(cl(f2).left[0], 0) && near0(cl(f2).left[1], 1)
    && near0(cl(f0).right[1], FIST) && near0(cl(f0).right[0], LIFTED) && near0(cl(f3).right[0], FIST) && f4.game.torch === true,
    `drawn as ${f0.hands.drawn}; how far closed, 0 open to 1 a fist, the first finger and the three under it: left hand at rest ${cl(f0).left.join(' and ')}; left trigger pulled ${cl(f1).left.join(' and ')}; left grip pulled ${cl(f2).left.join(' and ')}; `
      + `right hand, closed on the flashlight's grip, ${cl(f0).right.join(' and ')}; right trigger pulled ${cl(f3).right.join(' and ')}`,
    gloved ? `the gloves (R336; src/world/hands.js): on the flashlight they close as far as its grip lets them (${FIST}), the first finger lifted (${LIFTED}) and down on the trigger; tools/xrglove.mjs measures them against the grip. How they sit against a real hand on a real controller is UNKNOWN`
      : 'plain shapes, the stand-in drawn where the gloves have not come: a palm, four fingers of two blocks, a thumb, a wrist; the fingers point the way the controller points. How they sit against a real hand on a real controller is UNKNOWN');

  // ---- the left hand: the tablet, a switch, a hiding spot, a throw, a fault ----
  const things = await G(() => window.__game.things());
  const prompts = [];                                           // what the page said and what the board in the headset said, each time
  const sayPrompt = async (what) => { const s = await state(), pg = await G(() => window.__game.screen()); prompts.push({ what, light: s.settings?.light ?? null, page: pg.prompt, headset: s.words.promptLines.at(-1) ?? '', said: pg.said, board: s.words.at.prompt, off: s.words.at.prompt ? inView(s, [s.words.at.prompt.x, s.words.at.prompt.y, s.words.at.prompt.z]) : null }); return s; };
  // stand where the game takes a thing as the one in front: the thing's own standing point first, then a ring about it
  const standFor = async (kind, i, node, x, z) => {
    const tries = [node, ...[0.6, 0.9, 1.2].flatMap((d) => [...Array(8)].map((_, k) => [x + Math.cos((k * Math.PI) / 4) * d, z + Math.sin((k * Math.PI) / 4) * d]))];
    for (const [px, pz] of tries) {
      if (!ok(px, pz)) continue;
      await headTo(0, 1.7, 0);
      if (!(await place(px, pz, lookAt(px, pz, x, z)))) continue;
      const s = await after(2);
      if (s.game.focus && s.game.focus.kind === kind && s.game.focus.i === i) return s;
    }
    return null;
  };
  // the far side of a thing from the body, and the near side: a hand out of reach and a hand within it
  const handOut = (s, x, z) => { const d = Math.hypot(s.game.x - x, s.game.z - z) || 1, u = [(s.game.x - x) / d, (s.game.z - z) / d]; return leftAt(x + u[0] * (N.hand.reach + 0.3), z + u[1] * (N.hand.reach + 0.3)); };
  const handOn = (s, x, z) => { const d = Math.hypot(s.game.x - x, s.game.z - z) || 1, u = [(s.game.x - x) / d, (s.game.z - z) / d]; return leftAt(x + u[0] * 0.1, z + u[1] * 0.1); };

  // the tablet: on the left hand, X raises it, Y shows the next camera.
  // The hand is held up in front as a player holds a phone to read it, with the head straight and level.
  const HOLD = [-0.05, 1.44, -0.42], HEAD_Y = 1.7;
  const leftTo = (p, q = [0, 0, 0, 1]) => xr(([p, q]) => { const c = window.__headset.controllers.left; c.position.set(...p); c.quaternion.set(...q); }, [p, q]);
  const leftWas = await xr(() => { const c = window.__headset.controllers.left; return { p: [c.position.x, c.position.y, c.position.z], q: [c.quaternion.x, c.quaternion.y, c.quaternion.z, c.quaternion.w] }; });
  await headTo(0, HEAD_Y, 0);
  const shapes = await after(1);
  await leftTo(HOLD);
  await press('left', 'x-button'); const tabUp = await after(60);
  const eyesOf = (st) => st.tablet.eyes ?? [], inAll = (st) => eyesOf(st).length === 2 && eyesOf(st).every((e) => e.front && e.worst < 1);
  const sayEyes = (st) => (eyesOf(st).length === 2 ? `all four corners inside both eyes' pictures: ${inAll(st)} (the corner furthest out is at ${eyesOf(st).map((e) => r(e.worst, 2)).join(' and ')} of the way from the middle to the edge of the left and the right eye's picture), its face ${r(Math.max(...eyesOf(st).map((e) => e.turned)), 1)} degrees from straight on` : 'not drawn');
  // the hand rolled over by 50 degrees: the tablet stays upright and faces the head
  await leftTo(HOLD, [0, 0, Math.sin(rad(25)), Math.cos(rad(25))]); const tabRolled = await after(2);
  // the hand hanging at the side, the hand behind the back, and the head turned away from the hand and tipped down:
  // the tablet is drawn in toward the middle of the view, as far as it takes for the whole of it to be seen
  await leftTo([-0.25, 1.0, -0.1]); const tabLow = await after(2);
  await leftTo([-0.2, 1.0, 0.3]); const tabBehind = await after(2);
  await leftTo([-0.25, 1.0, -0.1]); await headTo(0, HEAD_Y, 0, -60, -20); const tabAway = await after(2);
  await headTo(0, HEAD_Y, 0); await leftTo(HOLD); await after(2);
  await press('left', 'y-button'); const tabCam = await after(8);
  const tabFar = tabUp.hands.left ? Math.hypot(...tabUp.hands.tabletAt.map((v, i) => v - tabUp.hands.left[i])) : 99;
  const tabPic = await probe(); await shot('tablet');
  // (xr-19) Y nine times more: every camera once and back to the one the picture above was taken at
  const CAMS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')).cams.length, camRound = [];
  for (let k = 0; k < CAMS; k++) { await press('left', 'y-button'); const q = await after(8); camRound.push({ cam: q.game.cam, shown: q.tablet.shown, up: q.game.tablet && q.hands.tabletShown }); }
  out.tablet9 = camRound;
  await press('left', 'x-button'); const tabDown = await after(30);
  await leftTo(leftWas.p, leftWas.q); await after(1);
  const drawnIn = (st) => `drawn ${r(st.hands.tabletDrawnIn * 100, 1)} cm in from its place over the hand`;
  out.tablet = { held: HOLD, up: eyesOf(tabUp), rolled: eyesOf(tabRolled), low: eyesOf(tabLow), behind: eyesOf(tabBehind), away: eyesOf(tabAway), drawnIn: [tabUp, tabRolled, tabLow, tabBehind, tabAway].map((t) => t.hands.tabletDrawnIn) };
  check('the tablet is on the left hand: X raises it, Y shows the next camera', shapes.hands.leftShown && shapes.hands.rightShown && tabUp.game.tablet && tabUp.hands.tabletShown && tabUp.hands.tabletOnHand && tabFar < 0.3 && tabUp.game.cam === 0 && tabCam.game.cam === 1 && tabCam.tablet.shown === 1 && !tabDown.game.tablet && !tabDown.hands.tabletShown,
    `hand shapes drawn: left ${shapes.hands.leftShown}, flashlight ${shapes.hands.rightShown}; after X the game's tablet is up: ${tabUp.game.tablet}, drawn: ${tabUp.hands.tabletShown}, held by the left hand: ${tabUp.hands.tabletOnHand}, ${r(tabFar * 100, 1)} cm from the controller; camera ${tabUp.game.cam + 1} of 9, after Y camera ${tabCam.game.cam + 1}, its picture drawn: camera ${tabCam.tablet.shown + 1}; after X again up: ${tabDown.game.tablet}, drawn: ${tabDown.hands.tabletShown}; mean level with it up ${r(Math.max(...tabPic.eyes.map((e) => e.mean)), 2)}`,
    'plain shapes for now; the tablet is the game\'s own');
  check('the tablet\'s Y goes through all nine cameras, one at a press', CAMS === 9 && camRound.length === CAMS && camRound.every((q, k) => q.cam === (tabCam.game.cam + 1 + k) % CAMS && q.shown === q.cam && q.up) && new Set(camRound.map((q) => q.cam)).size === CAMS && camRound.at(-1).cam === tabCam.game.cam,
    `the map has ${CAMS} cameras; from camera ${tabCam.game.cam + 1}, Y pressed ${CAMS} times with the tablet up: the game's camera was ${camRound.map((q) => q.cam + 1).join(', ')}; the picture drawn on the tablet was camera ${camRound.map((q) => q.shown + 1).join(', ')}; ${new Set(camRound.map((q) => q.cam)).size} different cameras, and the last press came back to camera ${camRound.at(-1).cam + 1}; the tablet stayed up: ${camRound.every((q) => q.up)}`,
    `each press is read once the game has stepped 8 times or more after it (a picture the check asks for is ${PER} ${PER === 1 ? 'step' : 'steps'} of the game); the cameras and their order are the game's own (data/map.json)`);
  check('the whole tablet is inside both eyes\' pictures wherever the left hand is', [tabUp, tabRolled, tabLow, tabBehind, tabAway].every(inAll) && tabUp.hands.tabletDrawnIn === 0 && tabRolled.hands.tabletDrawnIn === 0 && Math.max(...[tabUp, tabRolled, tabLow, tabBehind, tabAway].flatMap((t) => eyesOf(t).map((e) => e.turned))) < 15,
    `head level at ${HEAD_Y} m, left hand held up ${r(-HOLD[2], 2)} m in front of it, ${r(HEAD_Y - HOLD[1], 2)} m under the eyes, ${r(-HOLD[0], 2)} m to the left: ${sayEyes(tabUp)}, ${drawnIn(tabUp)}; that hand rolled over by 50 degrees: ${sayEyes(tabRolled)}, ${drawnIn(tabRolled)}; `
      + `the hand hanging at the side (${r(HEAD_Y - 1.0, 2)} m under the eyes): ${sayEyes(tabLow)}, ${drawnIn(tabLow)}; the hand behind the back: ${sayEyes(tabBehind)}, ${drawnIn(tabBehind)}; the hand at the side and the head turned 60 degrees to the right and tipped 20 down: ${sayEyes(tabAway)}, ${drawnIn(tabAway)}`,
    `held up in front the tablet is over the hand; elsewhere it is drawn in until every corner is within ${N.tablet.inside} degrees of straight ahead for both eyes. The emulated headset's eye sees 45 degrees each way; what a real Quest 3 shows at its edges is UNKNOWN until it is tried`);

  // a light switch
  let done = null;
  for (const sw of things.switches.slice(0, 6)) {
    const s = await standFor('switch', sw.i, sw.node, sw.x, sw.z); if (!s) continue;
    await handOut(s, sw.x, sw.z); const far = await after(1);
    await press('left', 'trigger'); await after(20); const litFar = (await G(() => window.__game.night())).lit.includes(sw.room);
    await handOn(s, sw.x, sw.z); const near = await after(1); const pr = await sayPrompt('at a light switch');
    await shot('switch');
    await press('left', 'trigger');
    let lit = false; for (let k = 0; k < 20 && !lit; k++) { await after(8); lit = (await G(() => window.__game.night())).lit.includes(sw.room); }
    done = { room: sw.room, farNear: !!far.hands.near, litFar, near: near.hands.near, lit, prompt: pr.words.promptLines.at(-1) };
    break;
  }
  out.switch = done;
  check('the left trigger at a light switch lights the room, only with the hand at it', !!done && !done.farNear && !done.litFar && done.near?.kind === 'switch' && done.lit,
    done ? `${done.room}: the hand ${r(N.hand.reach + 0.3, 2)} m from the switch, trigger: lit ${done.litFar}; the hand ${r(done.near?.far ?? -1, 2)} m from it, trigger: the rules light the room: ${done.lit}; the board said "${done.prompt}"` : 'no switch could be stood at',
    `the game picks the thing in front of the body; the hand must be within ${N.hand.reach} m of it on the map`);

  // a hiding spot: in by the hand on its edge, the dark shell with its opening, out by the hand on the edge inside
  // the left eye of the next picture, kept in the page under a name; how two of them differ; how much of one is lit
  const keep = async (name) => track(await xr(async (name) => { const p = await window.__gameXR.picture('image/png'); const im = new Image(); im.src = p.url; await im.decode(); const c = document.createElement('canvas'); c.width = im.width / 2; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); (window.__kept ??= {})[name] = g.getImageData(0, 0, c.width, c.height); return p.state; }, name));
  // the pixels that differ by more than 3 of 255 (mean of the three colours): how many, and their mean level in each picture
  const apart = (p, q) => xr(([p, q]) => { const A = window.__kept[p].data, B = window.__kept[q].data; let n = 0, la = 0, lb = 0; for (let i = 0; i < A.length; i += 4) { const x = A[i] + A[i + 1] + A[i + 2], y = B[i] + B[i + 1] + B[i + 2]; if (Math.abs(x - y) > 9) { n++; la += x; lb += y; } } return { n, of: A.length / 4, a: n ? la / n / 3 : null, b: n ? lb / n / 3 : null }; }, [p, q]);
  const level = (p) => xr((p) => { const A = window.__kept[p].data; let n = 0, s = 0; for (let i = 0; i < A.length; i += 4) { const v = (A[i] + A[i + 1] + A[i + 2]) / 3; if (v > 3) { n++; s += v; } } return { lit: n / (A.length / 4), mean: n ? s / n : 0 }; }, p);
  const MAPH = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')).hides;
  // the way out of a spot, and whether the floor is free for 6.5 m along it (a creature's stand-in is stood out there)
  const wayOut = (code) => { const m = MAPH.find((q) => q.code === code), d = Math.hypot(m.ex - m.x, m.ey - m.y) || 1, u = [(m.ex - m.x) / d, (m.ey - m.y) / d]; return { m, u, clear: [2, 3, 4, 5, 6, 6.5].every((k) => ok(m.x + u[0] * k, m.y + u[1] * k)) }; };
  // where the eye looks from inside a spot (R116, R141): the spot's own look point where the map gives one (`look`: [x, y]), else
  // its way out. `out` is the way out, which stays where the body goes on getting out.
  const aimOf = (code) => {
    const W = wayOut(code), m = W.m, L = Array.isArray(m.look) && m.look.length === 2 && m.look.every(Number.isFinite) && Math.hypot(m.look[0] - m.x, m.look[1] - m.y) > 1e-6 && Math.hypot(m.look[0] - m.ex, m.look[1] - m.ey) > 1e-6 ? m.look : null;
    if (!L) return { ...W, aimed: false, out: W.u };
    const d = Math.hypot(L[0] - m.x, L[1] - m.y), u = [(L[0] - m.x) / d, (L[1] - m.y) / d];
    return { m, u, clear: [2, 3, 4, 5, 6, 6.5].every((k) => ok(m.x + u[0] * k, m.y + u[1] * k)), aimed: true, out: W.u };
  };
  const open = (await G(() => window.__game.night())).hides.open; let hid = null;
  const openHides = things.hides.filter((q) => open.includes(q.code));
  for (const h of [...openHides.filter((q) => aimOf(q.code).clear), ...openHides.filter((q) => !aimOf(q.code).clear)].slice(0, 6)) {
    const s = await standFor('hide', h.i, h.node, h.x, h.z); if (!s) continue;
    await handOut(s, h.x, h.z); await after(1); await press('left', 'trigger'); const notIn = await after(30);
    await handOn(s, h.x, h.z); await after(1); const pr = await sayPrompt('at a hiding spot');
    // (from xr-38 on) the trigger with the hand at the spot: nothing. Then the hand on the spot's edge
    let trigAt = null; if (N.way?.on) { await press('left', 'trigger'); trigAt = (await after(30)).game.phase; }
    const wentIn = await byEdge();
    let sawBlack = 0;
    let lightGettingIn = true;                  // R86: the flashlight stays on all through the getting-in
    const inside = await until((q) => { if (q.game.phase === 'entering') { sawBlack = Math.max(sawBlack, q.veil.dark); if (!q.game.torch) lightGettingIn = false; } return q.game.phase === 'hidden'; }, 900, 1);
    // and goes off once the body is in: the steps from the first step the body is seen hidden to the step the game's flashlight is off
    const lightGone = inside.game.torch ? await until((q) => !q.game.torch, 10, 1) : inside;
    const in2 = await after(30), rIn = (await G(() => window.__game.night())).player.hidden, prIn = await sayPrompt('in a hiding spot'), pic = await probe();
    await shot('hidden');
    // inside (R63): the opening stands in the world. The head looks out of it on getting in; turned away there is black;
    // a head a little off the body is not black (most spots are inside something that cannot be seen over); leaned far it is
    const W = aimOf(h.code), inn = { way: W.u, aimed: W.aimed, clear: W.clear, mapKind: W.m.kind, room: W.m.room, dimIn: await xr(() => Number.isFinite(window.__gameXR.rules.stage?.hide?.dim)), shell: in2.hide, to: in2.hide.at ? inView(in2, in2.hide.at) : null, wayOff: turnApart(in2.head.yaw, degOf(Math.atan2(-W.u[0], -W.u[1]))), solid: solid(W.m.x, W.m.y), torch: in2.game.torch, lit: (await G(() => window.__game.night())).lit };
    await keep('toward'); inn.toward = await level('toward');
    await headTo(0, 1.7, 0, 90, 0); const tn = await after(3); await keep('turned'); inn.turned = { ...(await level('turned')), off: tn.hide.at ? inView(tn, tn.hide.at).off : null, same: JSON.stringify(tn.hide.at) === JSON.stringify(in2.hide.at) };
    await shot('hidden-turned');
    // the prompt's board against the opening: as the game leaves the head, then with the head turned to each other wall of the shell, then back
    inn.boards = [{ turn: 0, ...boardAgainstOpening(in2.words.at.prompt, in2.hide, N.hide.far, N.hide.leanTo) }, { turn: 90, ...boardAgainstOpening(tn.words.at.prompt, tn.hide, N.hide.far, N.hide.leanTo) }];
    for (const yw of [180, 270, 0]) { await headTo(0, 1.7, 0, yw, 0); const bq = await after(3); inn.boards.push({ turn: yw, ...boardAgainstOpening(bq.words.at.prompt, bq.hide, N.hide.far, N.hide.leanTo) }); if (yw === 180) await shot('hidden-turned-back'); }
    // (xr-32) the board slides along its wall under the middle of the view: the head turned 30, 45 and 60 degrees to each side, and
    // back to 40 by way of 90 (the turn in which a board that stayed on a side wall would be cut). More than 0 is to the left
    inn.slides = [];
    for (const [yw, via] of [[30], [45], [60], [40, 90], [-30], [-45], [-60], [-40, -90]]) {
      if (via !== undefined) { await headTo(0, 1.7, 0, via, 0); await after(3); }
      await headTo(0, 1.7, 0, yw, 0); const bq = await after(3), pr = bq.words.at.prompt;
      inn.slides.push({ turn: yw, via: via ?? null, ...boardAgainstOpening(pr, bq.hide, N.hide.far, N.hide.leanTo), aside: pr ? aside(bq, [pr.x, pr.y, pr.z]) : null, eyes: await xr(() => window.__gameXR.promptIn()) });
    }
    await headTo(0, 1.7, 0, 0, 0); await after(3);
    await headTo(0.05, 1.7, 0); const l1 = await after(40); await headTo(0.4, 1.7, 0); const l2 = await after(40); await headTo(0, 1.7, 0); const l3 = await after(40);
    inn.leans = [l1, l2, l3].map((q) => ({ lean: q.body.lean, dark: q.veil.dark, phase: q.game.phase }));
    // a creature's stand-in (the Statue's) stood 3 m and 6 m out along the way out: the picture with it against the picture without
    // with the flashlight put on again inside by a press of the right trigger (where the right hand points: here out of the opening),
    // and off again by a second press, which is how the game leaves it in a hide (R86)
    inn.figs = [];
    if (W.clear) for (const light of [true, false]) {
      await press('right', 'trigger');
      const lt = await after(2);
      for (const far of [3, 6]) {
        await xr(([x, z, yw]) => window.__gameXR.stand(0, x, z, yw), [W.m.x + W.u[0] * far, W.m.y + W.u[1] * far, degOf(Math.atan2(-W.u[0], -W.u[1]))]);
        await after(2); await keep('fig'); await shot(`hidden-statue-${far}m${light ? '' : '-flashlight-off'}`);
        if (far === 3) await xr((n) => { window.__kept[n] = window.__kept.fig; }, light ? 'lit3' : 'unlit3');   // for R99: the same picture, kept under its own name
        await xr(() => window.__gameXR.stand()); await after(2); await keep('none'); await after(2); await keep('none2');
        inn.figs.push({ far, light: lt.game.torch, aimOff: inView(lt, lt.torch.aim).off, fig: await apart('fig', 'none'), noise: await apart('none2', 'none') });
      }
    }
    // R99: what the flashlight, put on again inside, lights outside the spot: the picture with it on against the picture with it off,
    // the stand-in 3 m out in both
    if (inn.figs.length === 4) inn.reach = await apart('lit3', 'unlit3');
    let trigIn = null; if (N.way?.on) { await press('left', 'trigger'); trigIn = (await after(30)).game.phase; }      // (from xr-38 on) the trigger inside: nothing
    const wentOut = await byEdge();
    const outSt = await until((q) => q.game.phase === 'free', 900, 1), out2 = await after(30), rOut = (await G(() => window.__game.night())).player.hidden;
    // out again: the flashlight is as it was left inside (off), and the right trigger puts it on for the rest of the check
    const lightBack = async () => { let q = await state(); if (!q.game.torch) { await press('right', 'trigger'); q = await after(2); } return q.game.torch; };
    inn.light = { gettingIn: lightGettingIn, wasOn: inside.game.torch, goneAfter: lightGone.step - inside.step, in: in2.game.torch, wish: in2.wish.flashlight, out: out2.game.torch, back: await lightBack() };
    hid = { code: h.code, name: h.name, byEdge: !!N.way?.on, trigAt, trigIn, wentIn: { did: wentIn.did, kind: wentIn.kind ?? null, far: wentIn.far ?? null }, wentOut: { did: wentOut.did, kind: wentOut.kind ?? null, far: wentOut.far ?? null }, notIn: notIn.game.phase, inside: inside.game.phase, rIn, inn, shellOut: out2.hide.on, slit: in2.hide.on ? 1 : 0, eye: in2.head.y, headOn: Math.hypot(in2.head.x - in2.game.x, in2.head.z - in2.game.z), sawBlack,
      prompt: pr.words.promptLines.at(-1), promptIn: prIn.words.promptLines.at(-1), mean: Math.max(...pic.eyes.map((e) => e.mean)), outPhase: outSt.game.phase, rOut, headOut: Math.hypot(out2.head.x - out2.game.x, out2.head.z - out2.game.z), darkOut: out2.veil.dark };
    // getting out turns nothing back. And once more with the switch off: the head is not turned on getting in
    inn.backTurn = turnApart(out2.head.yaw, in2.head.yaw);
    // The head is first turned a quarter away from the way out: after the first time in it still looks out of the opening (nothing
    // turns it back), and a head that already looks that way would say nothing about a switch. (Until xr-08 it was not turned
    // away, so this part of the line could not tell the switch off from the switch on.)
    const inOff = async (set) => {
      const was = await xr(set, false);
      await headTo(0, 1.7, 0, 90, 0);
      const b4 = await after(2); await handOn(b4, h.x, h.z); await after(1); await byEdge();
      const inB = await until((q) => q.game.phase === 'hidden', 900, 1), inB2 = await after(10);
      await byEdge(); const outB = await until((q) => q.game.phase === 'free', 900, 1); await after(30);
      await lightBack();
      const back = await xr(set, true);
      await headTo(0, 1.7, 0); await after(2);
      return { field: was, back, light: inB2.game.torch, awayBefore: turnApart(b4.head.yaw, degOf(Math.atan2(-W.u[0], -W.u[1]))), phase: inB.game.phase, out: outB.game.phase, turned: turnApart(inB2.head.yaw, b4.head.yaw), wayOff: turnApart(inB2.head.yaw, degOf(Math.atan2(-W.u[0], -W.u[1]))) };
    };
    // the game's own switch (R66, R73): `stage.hide.turn`, set as the row of the tuning panel sets it; then the address's (?xrhideturn=0)
    inn.offField = await inOff((on) => { window.__game.hideTurn(on); return window.__gameXR.rules.stage?.hide?.turn; });
    inn.off = await inOff((on) => { window.__gameXR.numbers.hide.turn = on; return on; });
    // the game's switch for the flashlight (R86): `stage.hide.lightOff`, set as the row of the tuning panel sets it
    inn.offLight = await inOff((on) => { window.__game.hideLightOff(on); return window.__gameXR.rules.stage?.hide?.lightOff; });
    // and in once more with the switch on, one step of the game with each picture: the step the flashlight goes off in
    {
      const f0 = await after(2); await handOn(f0, h.x, h.z); await after(1);
      await xr(() => window.__gameXR.hold(true, 1));
      const seq = []; let let_go = false;
      { const g = await byEdge({ release: false }); seq.push({ step: g.st.step, phase: g.st.game.phase, torch: g.st.game.torch }); }
      for (let k = 0; k < 900 && !(seq.length && seq.at(-1).phase === 'hidden' && !seq.at(-1).torch); k++) {
        const fq = await after(1); seq.push({ step: fq.step, phase: fq.game.phase, torch: fq.game.torch });
        if (!let_go) { await letEdge(); let_go = true; }
      }
      await xr((p) => window.__gameXR.hold(true, p), PER);
      const ent = seq.filter((e) => e.phase === 'entering'), sH = seq.find((e) => e.phase === 'hidden'), sT = seq.find((e) => e.phase !== 'free' && !e.torch);
      await after(10); await byEdge(); const outF = await until((q) => q.game.phase === 'free', 900, 1); await after(30);
      inn.light.fine = { entering: ent.length, enteringOn: ent.every((e) => e.torch), onAtHidden: sH?.torch ?? null, hiddenAt: sH?.step ?? -1, offAt: sT?.step ?? -1, offPhase: sT?.phase ?? null, out: outF.game.phase, back: await lightBack() };
    }
    // R250: the eye in a hiding spot is at the spot's own height, whatever the player's. In and out once more at five heights of the
    // head, one step of the game with each picture: the rig's height may change only in a picture that is wholly black. Inside, the
    // head's own 10 cm must move the eye 10 cm with the picture clear, and far over and far under the spot's height it must be black.
    {
      const dataEye = Number.isFinite(W.m.eye) ? W.m.eye : W.m.posture === 'stand' ? RULES.hand.eye : RULES.hand.crouch, rows = [];
      for (const hy of [1.2, 1.44, 1.62, 1.7, 1.84]) {
        await headTo(0, hy, 0); const f0 = await after(2); await handOn(f0, h.x, h.z); await after(1);
        await xr(() => window.__gameXR.hold(true, 1));
        let prev = await state(), st = prev, moved = 0, movedSeen = 0; const c0 = prev.counts;
        const one = async () => { st = await after(1); if (Math.abs(st.rig.y - prev.rig.y) > 1e-9) { moved++; if (!(st.veil.dark >= 1)) movedSeen++; } prev = st; return st; };
        const some = async (k) => { for (let i = 0; i < k; i++) await one(); return { eye: st.body.eye, drawn: st.head.y, dark: st.veil.dark, rig: st.rig.y }; };
        // (the pictures in which the hand takes the edge are counted as the others are: the rig does not move in them)
        const seeIt = (q) => { st = q; if (Math.abs(st.rig.y - prev.rig.y) > 1e-9) { moved++; if (!(st.veil.dark >= 1)) movedSeen++; } prev = st; };
        seeIt((await byEdge({ release: false })).st); await letEdge(); await one();
        for (let k = 0; k < 900 && st.game.phase !== 'hidden'; k++) await one();
        const row = { head: hy, ...(await some(30)), phase: st.game.phase, spotEye: st.body.hideEye, shellAt: st.hide.place?.[1] ?? null };
        await headTo(0, hy + 0.1, 0); row.up = await some(3);
        await headTo(0, hy - 0.1, 0); row.down = await some(3);
        await headTo(0, hy + N.hide.riseTo + 0.02, 0); row.over = await some(1);
        await headTo(0, hy - N.hide.riseTo - 0.02, 0); row.under = await some(1);
        await headTo(0, hy, 0); row.back = await some(12);
        seeIt((await byEdge({ release: false })).st); await letEdge(); await one();
        for (let k = 0; k < 900 && st.game.phase !== 'free'; k++) await one();
        row.out = { ...(await some(30)), phase: st.game.phase };
        row.moved = moved; row.movedSeen = movedSeen; row.lifts = st.counts.lifts - c0.lifts; row.liftsSeen = st.counts.liftsSeen - c0.liftsSeen;
        await xr((p) => window.__gameXR.hold(true, p), PER);
        await lightBack(); rows.push(row);
      }
      await headTo(0, 1.7, 0); await after(2);
      inn.eyes = { dataEye, own: Number.isFinite(W.m.eye), posture: W.m.posture, on: N.hide.eye !== false, rows };
    }
    break;
  }
  out.hide = hid;
  check('a hiding spot: in and out by the left hand', !!hid && hid.notIn === 'free' && hid.inside === 'hidden' && hid.rIn === hid.code && hid.slit === 1 && hid.headOn < 0.002 && hid.outPhase === 'free' && hid.rOut === null && hid.headOut < 0.002 && hid.darkOut === 0
    && (!hid.byEdge || (hid.trigAt === 'free' && hid.trigIn === 'hidden' && hid.wentIn.did && hid.wentOut.did)),
    hid ? `${hid.name} (${hid.code}): trigger with the hand out of reach: ${hid.notIn}; ${hid.byEdge ? `trigger with the hand at the spot: ${hid.trigAt}; the left grip closed on its edge (${r((hid.wentIn.far ?? 0) * 100, 1)} cm from it) and ${{ shut: 'pulled toward the body', soft: 'drawn aside', take: 'no more' }[hid.wentIn.kind] ?? hid.wentIn.kind}` : 'with the hand at it'}: ${hid.inside}, the rules say hidden in ${hid.rIn}; the dark shell with its opening is up (${hid.slit}), eye height ${r(hid.eye, 3)} m, the head ${r(hid.headOn * 1000, 2)} mm from over the body, mean level ${r(hid.mean, 2)}; black while getting in: ${hid.sawBlack ? r(hid.sawBlack, 2) : 'no picture fell in that time'}; the board said "${hid.prompt}" then "${hid.promptIn}"; ${hid.byEdge ? `trigger inside: ${hid.trigIn}; the left grip on the edge inside and ${{ shut: 'pushed away', soft: 'drawn aside', take: 'no more' }[hid.wentOut.kind] ?? hid.wentOut.kind}` : 'trigger again'}: ${hid.outPhase}, the rules say hidden in ${hid.rOut}, the head ${r(hid.headOut * 1000, 2)} mm from over the body, darkness ${hid.darkOut}` : 'no open hiding spot could be stood at',
    'the game moves the body in and out; the picture is black while it does (a cut, not a glide)');
  {
    const E = hid?.inn?.eyes, mm = (v) => r(v * 1000, 1), near = (v, w) => Math.abs(v - w) < 0.001, R = E?.rows ?? [];
    const good = (q) => q.phase === 'hidden' && near(q.eye, E.dataEye) && near(q.drawn, E.dataEye) && q.spotEye === E.dataEye && near(q.shellAt ?? -1, E.dataEye) && q.dark === 0
      && near(q.up.eye, E.dataEye + 0.1) && near(q.up.drawn, E.dataEye + 0.1) && q.up.dark === 0 && q.up.rig === q.rig && near(q.down.eye, E.dataEye - 0.1) && q.down.dark === 0 && q.down.rig === q.rig
      && q.over.dark === 1 && q.under.dark === 1 && q.over.rig === q.rig && q.under.rig === q.rig && q.back.dark === 0 && near(q.back.eye, E.dataEye)
      && q.out.phase === 'free' && near(q.out.eye, q.head) && near(q.out.drawn, q.head) && q.out.rig === 0 && q.out.dark === 0
      && q.movedSeen === 0 && q.liftsSeen === 0 && (near(q.head, E.dataEye) || (q.moved >= 2 && q.lifts >= 2)) && near(q.rig, E.dataEye - q.head);
    check('in a hiding spot the eye is at the spot\'s own height, whatever the player\'s (R250)', !!E && E.on && R.length === 5 && R.every(good),
      E ? `${hid.name} (${hid.code}), a spot to ${E.posture} in: the spot's eye height ${E.dataEye} m (${E.own ? 'its own, from data/map.json' : `the rules' ${E.posture === 'stand' ? 'standing' : 'crouching'} eye, config/rules.json \`hand\`: the map gives this spot none of its own`}). `
        + R.map((q) => `Head ${q.head} m over the play space's floor: in, the eye ${r(q.eye, 4)} m over the game's floor (${mm(q.eye - E.dataEye)} mm from the spot's; the eyes' cameras ${r(q.drawn, 4)} m, the shell's opening about ${r(q.shellAt ?? -1, 4)} m), the rig ${q.rig < 0 ? 'lowered' : 'raised'} by ${r(Math.abs(q.rig), 4)} m, darkness ${q.dark}; `
          + `the head 0.1 m up: eye ${r(q.up.eye, 4)} m, darkness ${q.up.dark}; 0.1 m down: ${r(q.down.eye, 4)} m, darkness ${q.down.dark}; ${r(N.hide.riseTo + 0.02, 2)} m up: darkness ${q.over.dark}; ${r(N.hide.riseTo + 0.02, 2)} m down: darkness ${q.under.dark}; back: ${r(q.back.eye, 4)} m, darkness ${q.back.dark}; `
          + `out: the eye ${r(q.out.eye, 4)} m (${mm(q.out.eye - q.head)} mm from the head's own), the rig at ${r(q.out.rig, 4)} m, darkness ${q.out.dark}; pictures in which the rig's height changed: ${q.moved} by the check's count, ${q.lifts} by the game's, of them not wholly black: ${q.movedSeen} and ${q.liftsSeen}`).join('. ')
        : 'no open hiding spot could be stood at',
      `(the lead, Dec 13, 12:31 PM MT) at getting in, under the black of that cut, the rig is raised or lowered once by the spot's eye height less the head's height at the last step of getting in; inside the head moves the eye one to one; at getting out, under that black, the rig goes back. A step of the game with each picture, so every picture was looked at. The picture darkens from ${N.hide.riseFrom} m over or under the spot's height and is black at ${N.hide.riseTo} m (src/xr/numbers.js \`hide\`). How it feels is UNKNOWN: nobody on the build has a headset`);
  }
  {
    const q = hid?.inn, pc = (v) => `${r(v * 100, 2)} %`, sh = q?.shell;
    const wideDeg = sh ? 2 * degOf(Math.atan(sh.wide / 2 / N.hide.far)) : 0, upDeg = sh ? degOf(Math.atan((sh.over ?? sh.tall / 2) / N.hide.far)) : 0, downDeg = sh ? degOf(Math.atan((sh.under ?? sh.tall / 2) / N.hide.far)) : 0, tallDeg = upDeg + downDeg, leanDeg = sh ? degOf(Math.atan((sh.wide / 2 + N.hide.leanFrom) / N.hide.far)) : 0;
    check('inside a hiding spot the opening stands still in the world, and the head looks out of it on getting in (R63)',
      !!q && sh.on && q.to && q.to.off < 1 && Math.abs(q.to.far - N.hide.far) < 0.01 && q.wayOff < 1 && q.toward.lit > 0.03 && q.turned.same && q.turned.lit < q.toward.lit / 4 && q.leans[0].dark === 0 && q.leans[1].dark === 1 && q.leans[2].dark === 0 && hid.shellOut === false && q.backTurn < 1 && q.off?.phase === 'hidden' && q.off.out === 'free' && q.off.turned < 1 && q.off.awayBefore > 80 && q.off.wayOff > 80
        && q.offField?.field === false && q.offField.back === true && q.offField.phase === 'hidden' && q.offField.out === 'free' && q.offField.turned < 1 && q.offField.awayBefore > 80 && q.offField.wayOff > 80,
      q ? `${hid.name} (${hid.code}, the map calls it "${q.mapKind}"): on getting in the head looks ${r(q.wayOff, 2)} degrees from ${q.aimed ? "the spot's look point (data/map.json \`hides\`: \`look\`; R141)" : "the spot's way out (from its place to its way in, data/map.json \`hides\`: x, y to ex, ey)"}; the opening is ${r(q.to?.far ?? -1, 2)} m in front of it, ${r(q.to?.off ?? -1, 2)} degrees off the middle of the view, ${r(sh.wide, 2)} m wide and ${r(sh.tall, 2)} m high: ${r(wideDeg, 0)} degrees across and ${r(tallDeg, 0)} up and down from the resting head${sh.byBand ? ` (${r(upDeg, 1)} above the height of the eyes and ${r(downDeg, 1)} below it: the band the page shows from a hiding spot, \`stage.hide.band\` in config/rules.json)` : ''}, and to ${r(leanDeg, 0)} degrees either side with the head leaned ${N.hide.leanFrom} m; `
        + `lit pixels of the left eye looking out: ${pc(q.toward.lit)} (mean level ${r(q.toward.mean, 1)} of 255); with the head turned 90 degrees: ${pc(q.turned.lit)}, the opening ${r(q.turned.off ?? -1, 1)} degrees off the view and at the same place on the map: ${q.turned.same}; the spot's place cannot be seen over on the map: ${q.solid}; the head ${r(q.leans[0].lean, 2)} m off the body: darkness ${q.leans[0].dark}; ${r(q.leans[1].lean, 2)} m off: darkness ${q.leans[1].dark}; back: ${q.leans[2].dark}; after getting out the shell is up: ${hid.shellOut}, and the head looks ${r(q.backTurn, 2)} degrees from where it looked inside (no turn back); with the game's switch off (\`stage.hide.turn\` in config/rules.json, set as the tuning panel's row \"Turn to the way out on hiding\" sets it: ${q.offField?.field}), the head first turned ${r(q.offField?.awayBefore ?? -1, 0)} degrees from ${q.aimed ? 'the look point' : 'the way out'}, and in again: ${q.offField?.phase}, the head ${r(q.offField?.turned ?? -1, 2)} degrees from where it looked before getting in, ${r(q.offField?.wayOff ?? -1, 0)} degrees from the way out; out again: ${q.offField?.out}, the switch back on: ${q.offField?.back}; with the address's switch off (\`hide.turn\` in src/xr/numbers.js, ?xrhideturn=0), the head first turned ${r(q.off?.awayBefore ?? -1, 0)} degrees from ${q.aimed ? 'the look point' : 'the way out'}, and in again: ${q.off?.phase}, the head ${r(q.off?.turned ?? -1, 2)} degrees from where it looked before getting in, ${r(q.off?.wayOff ?? -1, 0)} degrees from the way out; out again: ${q.off?.out}` : 'no hiding spot was entered',
      'what is left lit with the head turned away is the board with the prompt. Before this the dark was a band fixed to the head; and a head not exactly over the body would have been black in every spot that is inside something (20 of the 23): the emulator\'s head is exactly over it, a real one never is');
    {
      const B = q?.boards ?? [], b0 = B[0], bEnd = B.at(-1), cm = (v) => r(v, 3), dg = (v) => r(degOf(Math.atan(v / N.hide.far)), 1), sidesOf = B.length === 5 ? [B[1].wall, B[3].wall].sort().join(' and ') : '';
      check('inside a hiding spot the prompt lies on the dark shell, and no part of it in the opening',
        B.length === 5 && B.every((b) => !!b.wall && b.through === 0) && b0.wall === 'front' && b0.inPlane && b0.top < -sh.under && b0.gap >= N.words.inSpot.gap - 1e-6 && B[2].wall === 'back' && sidesOf === 'left and right' && bEnd.wall === 'front' && bEnd.inPlane && JSON.stringify(bEnd.at) === JSON.stringify(b0.at),
        b0?.wall ? `${hid.name} (${hid.code}): as the game leaves the head the board "${hid.promptIn}" lies on the ${b0.wall} wall of the shell (the one with the opening), in the opening's own plane: ${b0.inPlane} (${cm(b0.out)} m out), ${cm(b0.wide)} m wide and ${cm(b0.high)} m high, from ${cm(-b0.top)} to ${cm(-b0.bottom)} m under the level of the eyes (${dg(-b0.top)} to ${dg(-b0.bottom)} degrees under it from the resting head); the opening is clear down to ${cm(sh.under)} m under the eyes (${dg(sh.under)} degrees) and black from ${cm(-b0.box.y[0])} m (${dg(-b0.box.y[0])} degrees): ${cm(b0.gap)} m of black lie between the two; `
          + `with the head turned ${B.slice(1).map((b) => `${b.turn} degrees: on the ${b.wall ?? 'NO'} wall${b.wall && b.wall !== 'front' ? `, ${cm(-b.top)} to ${cm(-b.bottom)} m under the eyes` : ''}`).join('; ')}; back at the same place: ${JSON.stringify(bEnd.at) === JSON.stringify(b0.at)}; straight lines from 9 places of a head in the shell through 9 points of the board that go on to the opening: ${B.map((b) => `${b.through ?? '?'} of ${b.lines ?? '?'}`).join(', ')}` : 'no board with a prompt was up inside the spot',
        `on the wall with the opening the board is under the opening, always (the lead, Dec 13, 11:18 AM MT: as the page has it; until xr-27 it took the nearer of under and over). The board is on the wall the middle of the view falls on (until xr-32 it moved to another wall only when the head had turned 55 degrees from the wall it was on). The 9 places of the head: at rest; ${N.hide.leanTo} m to each side, forward and back; 0.3 m higher and lower; lower and leaned. Worked out from the places the page gives, not from the picture. Until xr-23 the board stood 1.2 m in front of the head, 0.38 m under the eyes, which is inside the opening since the opening follows the page's band. Whether words 0.5 m from the eyes and that low read well in a headset is UNKNOWN: nobody on the build has one`);
    }
    {
      const S = q?.slides ?? [], cm = (v) => r(v, 3), front = S.filter((b) => Math.abs(b.turn) <= 45), side = S.filter((b) => Math.abs(b.turn) === 60), whole = (b) => b.eyes?.length === 2 && b.eyes.every((e) => e.whole);
      check('inside a hiding spot the prompt slides along the shell under the middle of the view, whole in both eyes',
        S.length === 8 && S.every((b) => !!b.wall && b.through === 0 && whole(b)) && front.length === 6 && front.every((b) => b.wall === 'front' && b.inPlane && b.top < -sh.under && b.gap >= N.words.inSpot.gap - 1e-6 && Math.abs(b.aside) < 0.5)
          && side.length === 2 && side.every((b) => b.wall === (b.turn > 0 ? 'left' : 'right')),
        S.length ? `${hid.name} (${hid.code}), the head turned (more than 0 is to the left): ${S.map((b) => `${b.turn} degrees${b.via === null ? '' : ` by way of ${b.via}`}: on the ${b.wall ?? 'NO'} wall, its middle ${r(b.aside ?? -1, 1)} degrees off the middle of the view, ${whole(b) ? 'whole in both eyes' : 'NOT whole'} (${(b.eyes ?? []).map((e) => (e.across ? e.across.map((v) => r(v, 2)).join(' to ') : 'behind the eye')).join(' | ')} across each eye's picture)${b.wall === 'front' ? `, ${cm(b.gap)} m of black between it and the opening` : ''}, lines through it that go on to the opening: ${b.through ?? '?'} of ${b.lines ?? '?'}`).join('; ')}` : 'no board with a prompt was up inside the spot',
        `the lead, Dec 13, 8:12 PM MT: the board slides along the black under the opening with the turn of the head, stays under the middle of the view and never lies in the opening. It stops at the ends of its wall, so from about 47 degrees of turn its middle is no longer under the middle of the view; the wall changes at the shell's corner (55.7 degrees with the band's opening), ${N.words.inSpot.edge} m past it. "Whole" is worked out from where the board lies and from each eye's own lens (the page's door promptIn), not from the picture: the emulator's eye sees 45 degrees to each side. What a real Quest 3 shows is UNKNOWN: nobody on the build has one`);
    }
    const figs = q?.figs ?? [], seenAll = figs.length === 4 && figs[0].light && !figs[2].light && figs.every((f) => f.fig.n >= 50 && f.noise.n < f.fig.n / 10);
    check('a creature outside a hiding spot is seen through the opening (R63)', seenAll,
      figs.length ? `${hid.name} (${hid.code}) in the ${q.room}, room light on there: ${q.lit.includes(q.room)}; room lights on in the building: ${q.lit.length ? q.lit.join(', ') : 'none'}; the pane ${q.shell.dim} black (${q.dimIn ? '`stage.hide.dim` in config/rules.json, the page\'s own number' : 'config/rules.json has no `stage.hide.dim` yet: the 0.25 in src/xr/numbers.js stands in for it'}); the Statue's stand-in stood ${q.aimed ? 'toward the look point' : 'on the way out'}, the picture with it against the picture without (left eye, ${figs[0].fig.of} pixels): `
        + [true, false].map((on) => `flashlight ${on ? `on, the right hand pointing out of the opening (${r(figs[0].aimOff, 0)} degrees off the middle of the view)` : 'off'}: ` + figs.filter((f) => f.light === on).map((f) => `${f.far} m out: ${f.fig.n} pixels differ by more than 3 of 255, mean level ${r(f.fig.a, 1)} with the figure against ${r(f.fig.b, 1)} without it (two pictures without it differ in ${f.noise.n} pixels)`).join('; ')).join('. ') : `no hiding spot with 6.5 m of free floor on its way out could be entered${q ? ` (${hid.name})` : ''}: NOT MEASURED`,
      'passes when the figure changes at least 50 pixels at both distances, with the flashlight on and off, and the picture without it stands still. Whether an eye in a headset makes it out is UNKNOWN; the number that dims the view is not changed here');
    const L = q?.light;
    check('in a hiding spot the flashlight goes off, and the right trigger puts it on again (R86)',
      !!L && L.gettingIn && L.goneAfter <= PER && L.in === false && L.wish === false && figs.length === 4 && figs[0].light === true && figs[2].light === false && L.out === false && L.back === true
        && q.offField?.light === false && q.off?.light === false && q.offLight?.field === false && q.offLight.back === true && q.offLight.phase === 'hidden' && q.offLight.light === true
        && !!L.fine && L.fine.entering > 0 && L.fine.enteringOn && L.fine.onAtHidden === true && L.fine.offPhase === 'hidden' && L.fine.offAt - L.fine.hiddenAt === 1 && L.fine.out === 'free' && L.fine.back === true,
      L ? `${hid.name} (${hid.code}): the flashlight on all through the getting-in: ${L.gettingIn}; in the first picture in which the check sees the body hidden it is ${L.wasOn ? 'on' : 'off'}, and it is off ${L.goneAfter} steps after that one (a picture of the check is ${PER} steps); inside: the game's flashlight ${L.in ? 'on' : 'off'}, the right trigger's switch ${L.wish ? 'on' : 'off'}; a press of the right trigger inside: ${figs[0]?.light ? 'on' : 'off'}; a second press: ${figs[2]?.light ? 'on' : 'off'}; after getting out: ${L.out ? 'on' : 'off'}, and a press: ${L.back ? 'on' : 'off'}; `
        + `in again twice more with the switch on: ${q.offField?.light ? 'on' : 'off'} and ${q.off?.light ? 'on' : 'off'} inside; with the game's switch off (\`stage.hide.lightOff\` in config/rules.json, set as the tuning panel's row \"Flashlight off once hidden\" sets it: ${q.offLight?.field}): ${q.offLight?.light ? 'on' : 'off'} inside; the switch put back: ${q.offLight?.back}; in once more with the switch on and one step of the game with each picture: the flashlight on at all ${L.fine?.entering} steps of the getting-in: ${L.fine?.enteringOn}; in the first step the body is hidden (step ${L.fine?.hiddenAt}) it is ${L.fine?.onAtHidden ? 'on' : 'off'}; it is off at step ${L.fine?.offAt}, ${(L.fine?.offAt ?? 0) - (L.fine?.hiddenAt ?? 0)} after` : 'no hiding spot was entered',
      'as the keys do (src/game/input.js): the flashlight goes off in the step in which the source first finds the body hidden (passes when, seen a step at a time, it is on in the step the body is first hidden and off in the next: the source reads the body before each step), never while it gets in, so the rules judge who saw the getting-in with the flashlight as the player had it. The rest of the check goes on with the flashlight on');
    // R99: Brandon may put the flashlight on again inside a hiding spot at his own risk, and must then see what it shows him out there.
    // Before the cure the hiding spot's own furniture stood in the flashlight's way and it lit nothing outside.
    const rc = q?.reach ?? null, REACH = 0.01;
    check('in a hiding spot the flashlight put on again lights what stands 3 m outside (R99)', !!rc && rc.n / rc.of >= REACH && rc.a > rc.b,
      rc ? `${hid.name} (${hid.code}): the Statue's stand-in 3 m out ${q.aimed ? 'toward the look point' : 'along the way out'}, the right hand pointing out of the opening; the left eye's picture with the flashlight on against the same with it off: ${rc.n} of ${rc.of} pixels differ by more than 3 of 255 (${pc(rc.n / rc.of)}); their mean level ${r(rc.a ?? 0, 1)} of 255 with the flashlight and ${r(rc.b ?? 0, 1)} without`
        : 'no hiding spot with a clear way out was entered',
      `passes when at least ${pc(REACH)} of the eye's pixels change and are brighter with the flashlight. Whether an eye in a headset makes the creature out is UNKNOWN: nobody on the build has a headset`);
  }

  // R141: a hiding spot may carry a look point of its own (R116: `look` in data/map.json; on the body's hides `lx`, `lz`). From inside,
  // the opening and the head face it; the way out stays the spot's way in. First every spot of the map, by the turn the shell and
  // the head rig are given (the very functions they use, src/xr/hide.js); then one with a look point is got into, if this night has one open.
  {
    const yawOf = (u) => degOf(Math.atan2(-u[0], -u[1]));
    const turns = await xr(() => window.__game.things().hides.map((h) => ({ code: h.code, ...(window.__gameXR.hideAim?.(h.i) ?? {}) })));
    const rows = MAPH.map((m) => { const A = aimOf(m.code), t = turns.find((q) => q.code === m.code); return { code: m.code, aimed: A.aimed, said: t?.aimed ?? null, off: t && Number.isFinite(t.look) ? turnApart(t.look, yawOf(A.u)) : null, outOff: t && Number.isFinite(t.wayOut) ? turnApart(t.wayOut, yawOf(A.out)) : null, apart: turnApart(yawOf(A.u), yawOf(A.out)) }; });
    const turnsOk = rows.length > 0 && rows.every((q) => q.said === q.aimed && q.off !== null && q.off < 0.01 && q.outOff !== null && q.outOff < 0.01), withLook = rows.filter((q) => q.aimed);
    let lk = null;
    for (const h of openHides.filter((q) => aimOf(q.code).aimed).slice(0, 3)) {
      const s0 = await standFor('hide', h.i, h.node, h.x, h.z); if (!s0) continue;
      await handOn(s0, h.x, h.z); await after(1); await byEdge();
      const ins = await until((q) => q.game.phase === 'hidden', 900, 1), in2 = await after(30), W = aimOf(h.code);
      await shot('hidden-look-point');
      lk = { code: h.code, name: h.name, phase: ins.game.phase, shell: in2.hide, to: in2.hide.at ? inView(in2, in2.hide.at) : null, lookOff: turnApart(in2.head.yaw, yawOf(W.u)), outOff: turnApart(in2.head.yaw, yawOf(W.out)), apart: turnApart(yawOf(W.u), yawOf(W.out)) };
      await byEdge();
      const outSt = await until((q) => q.game.phase === 'free', 900, 1), out2 = await after(30);
      lk.outPhase = outSt.game.phase; lk.shellOut = out2.hide.on;
      lk.outAt = Math.hypot(out2.game.x - W.m.ex, out2.game.z - W.m.ey); lk.outNode = Array.isArray(h.node) ? Math.hypot(out2.game.x - h.node[0], out2.game.z - h.node[1]) : null;
      let b = await state(); if (!b.game.torch) { await press('right', 'trigger'); b = await after(2); }       // the flashlight on again for the rest of the check (R86)
      lk.light = b.game.torch;
      await headTo(0, 1.7, 0); await after(2);
      if (lk.phase === 'hidden') break;
    }
    out.hideLook = { rows, lk };
    const inOk = !lk || (lk.phase === 'hidden' && lk.shell.on && lk.shell.aimed === true && !!lk.to && lk.to.off < 1 && Math.abs(lk.to.far - N.hide.far) < 0.01 && lk.lookOff < 1 && lk.outPhase === 'free' && lk.shellOut === false && Math.min(lk.outAt, lk.outNode ?? 99) < 0.01);
    check('a hiding spot with a look point of its own opens toward it, and its way out is as it was (R141)', turnsOk && inOk,
      `the map has ${rows.length} hiding spots, ${withLook.length} with a look point${withLook.length ? ` (${withLook.map((q) => `${q.code}: the look point is ${r(q.apart, 1)} degrees from its way out`).join('; ')})` : ''}; the turn the shell and the head are given is the look point's for those and the way out's for all others: ${turnsOk} (worst ${r(Math.max(-1, ...rows.map((q) => q.off ?? 999)), 3)} degrees off; the way out worst ${r(Math.max(-1, ...rows.map((q) => q.outOff ?? 999)), 3)} degrees off the map's); `
        + (lk ? `got into ${lk.name} (${lk.code}): ${lk.phase}; the head looks ${r(lk.lookOff, 2)} degrees from its look point and ${r(lk.outOff, 1)} degrees from its way out; the opening is ${r(lk.to?.far ?? -1, 2)} m in front of the head, ${r(lk.to?.off ?? -1, 2)} degrees off the middle of the view, and says it faces a look point: ${lk.shell.aimed}; out again: ${lk.outPhase}, the body ${r(Math.min(lk.outAt, lk.outNode ?? 99) * 1000, 1)} mm from where the game puts it on the way out (the spot's way in, or the walking net's place there), the shell up: ${lk.shellOut}`
          : withLook.length ? `none of them is open in this night (${withLook.map((q) => q.code).join(', ')} shut by the rules' draw): not got into, judged by the turn alone` : 'so no spot was got into for this line'),
      'passes when every spot is given the turn the map asks for (within 0.01 degrees), and, if one with a look point is open this night, the head and the opening are within 1 degree of the look point on getting in and the body comes out where the game puts it (within 10 mm). The way out is the game\'s own (src/game/body.js); only where the eye looks from inside is the headset\'s');
  }

  // a thing taken and thrown: the throw is the left hand's own swing
  let thr = null, drop = null, late = null;
  // The hand's speed is read from pictures near each other (R83): the swing and the still hand are given pictures of FINE steps
  // (3: 0.05 s) and not of PER; the late picture is one of LATE steps (12: 0.2 s). Each move of the hand reaches the page in the
  // same call that asks for the next picture, so no picture the check did not ask for comes between the two.
  const FINE = Math.min(PER, 3), LATE = 12;
  const holdAt = async (per) => track(await xr((p) => window.__gameXR.hold(true, p), per));
  const handThen = async (p, open, steps) => track(await xr(([p, open, n]) => { const c = window.__headset.controllers.left; c.position.set(...p); if (open) c.setButtonValueImmediate('squeeze', 0); return window.__gameXR.after(n); }, [p, open, steps]));
  const G0 = RULES.hand.gravity, DT = 1 / 60;
  // where a thing lands that leaves `from` at `v`, by the game's own fixed steps with nothing in its way
  const landing = (from, v) => { let [x, y, z] = from, vy = v[1], n = 0; while (y > 0 && n < 6000) { vy -= G0 * DT; x += v[0] * DT; z += v[2] * DT; y += vy * DT; n++; } return [x, z, n]; };
  const handFarFrom = (a, b) => (a?.hands?.left && b?.hands?.left ? Math.hypot(...a.hands.left.map((v, k) => v - b.hands.left[k])) : null);
  // ---- (R492) where a thing that was let go is, and when it has landed ----
  // Before R492 a thing counted as landed when two readings 15 steps apart had the same x and z. A thing that falls straight
  // down has that in the air (the lead's R490, R491: read 0.144 m over the floor), and so has one stopped by a wall. And the
  // throw was foretold from the controller, though the game lets a thing go from its FOOT, its own height under the hand
  // (R413: src/xr/hands.js footAt, src/game/body.js anchor): 0.30 m lower, four steps less in the air.
  // One reading of thing i, in one answer of the page: the body's own count of its steps (it moves a thing in the air once
  // in each), what the body holds, the body's own place for the thing and whether it has it in the air. No step is asked for.
  const readThing = (i) => xr((i) => { const s = window.__gameXR.state(), m = window.__game.things().makers[i]; return { step: s.game?.steps, holding: s.game?.holding, m: m ? { i: m.i, x: m.x, y: m.y, z: m.z, air: m.air, tall: m.tall } : null }; }, i);
  const num3 = (p) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
  const apart3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  // a reading that can be used: of this thing, at a step of the body, numbers, the air said as true or false, the hold as a number
  const goodRead = (q, i) => !!q && Number.isInteger(q.step) && Number.isInteger(q.holding) && !!q.m && q.m.i === i && [q.m.x, q.m.y, q.m.z].every(Number.isFinite) && typeof q.m.air === 'boolean';
  // How fast the game sends off a thing thrown as T, [x, y, z] in m/s: the way told, at the speed told or the rules' most
  // (src/game/body.js: a way shorter than 1e-6 is no way to it, and it throws as the view looks). null: T tells no way of
  // three numbers that long, or no speed that is a number and not under 0. Nothing here throws an error for what T is.
  const velOf = (T) => { if (!T || !num3(T.dir) || !Number.isFinite(T.speed) || T.speed < 0) return null; const l = Math.hypot(...T.dir); return l > 1e-6 ? T.dir.map((d) => (d / l) * Math.min(RULES.hand.throwMax, T.speed)) : null; };
  // Was the thing let go as the source told the game (T)? Not by the source's own word, and not by foretelling twice from
  // the same place. `hung` is a reading of the thing while it was still held, at the picture `then`: the body's own place for
  // it, the body holding it, out of the air, no step of the body since. `now` is the picture of the letting go. Asked:
  //   T is of this thing, with a foot and a hand of three numbers each, and a way and a speed the game can use (velOf);
  //   at `then` the body holds the thing, at `now` it holds nothing, `now` is later, and both pictures have the hand;
  //   the hand told (T.from) is where the page has the controller at `now` (hands.left), to a thousandth of a millimetre;
  //   the thing hung clear of the floor, and so does the foot told;
  //   the foot told (T.foot) is the place the thing hung, moved as the hand moved from `then` to `now`, as near.
  const FOOT_NEAR = 1e-6;
  const letGoOf = (T, i, hung, then, now) => {
    const bad = (why, more = {}) => ({ ok: false, why, off: null, handOff: null, at: null, held: null, ...more });
    if (!T || T.thing !== i || !num3(T.foot) || !num3(T.from)) return bad('the source told no foot, no hand or another thing');
    if (!velOf(T)) return bad('the source told no way and speed the game can use');
    if (!goodRead(hung, i) || hung.holding !== i || hung.m.air !== false) return bad('no reading of the thing while it was held');
    if (!then?.game || !now?.game || then.game.holding !== i || now.game.holding !== -1 || hung.step !== then.game.steps || !Number.isInteger(now.game.steps) || !(then.game.steps < now.game.steps) || !num3(then.hands?.left) || !num3(now.hands?.left))
      return bad('the picture before the letting go is not the one of the held reading with the thing held, the picture of the letting go has a thing held or is not later, or a hand is missing');
    const handOff = apart3(T.from, now.hands.left);
    if (!(handOff < FOOT_NEAR)) return bad('the hand told is not where the controller is', { handOff });
    if (!(hung.m.y > 0 && T.foot[1] > 0)) return bad('the thing did not hang clear of the floor', { handOff });
    const at = [hung.m.x, hung.m.y, hung.m.z].map((v, k) => v + now.hands.left[k] - then.hands.left[k]), off = apart3(T.foot, at);
    if (!(off < FOOT_NEAR)) return bad('the foot told is not where the thing hung', { handOff, off, at });
    return { ok: true, why: '', off, handOff, at, held: hung.step, under: T.from[1] - T.foot[1], tall: hung.m.tall };
  };
  // Has thing i landed, by the readings `seen`, taken one after another from the step `from` of the picture it was let go in?
  //   Landed: it was read in the air (air === true, y > 0); then a reading has it out of the air and on the floor
  //   (air === false, y === 0); and the next reading, at a later step, has it there still: out of the air, y === 0, the same
  //   x and z. In every one of them the body holds nothing (holding === -1).
  //   Not landed, and no later reading mends it (done): a reading that is missing, not numbers or of another thing; one at a
  //   step not later than the one before it, or older than the letting go; one in which the body holds a thing; one in the
  //   air at the floor or under it; one out of the air and not on the floor; one on the floor with none in the air before
  //   it; one that has it moved after it touched the floor.
  //   And, of a thing thrown along the floor (`fly`: the step `held` at which it was last held, the `foot` it was let go
  //   at, how far it `go`es in a step [x, z], and after how many steps it is foretold to `fall` to the floor): one that is
  //   not where its steps in the air take it from the reading before (the first: from the foot), by half a step's way or
  //   more. The steps in the air are the body's steps since it was held, and never more than the foretold fall: a step on
  //   the floor is no step of the way. That holds for a reading in the air and for the one on the floor alike, so a thing
  //   a wall stopped, even for its last step alone, has not landed, however near the foretold place it lies.
  // `at`: where it was first read on the floor, whether that counts as a landing or not (null: nowhere).
  const landedOf = (seen, i, from, fly) => {
    let touch = null, was = null, air = 0, n0 = 0, p0 = fly ? [fly.foot[0], fly.foot[2]] : null;
    const at = () => (touch ? { ...touch.m, step: touch.step } : null), no = (why) => ({ land: null, at: at(), why, done: true });
    for (const q of seen) {
      if (!goodRead(q, i)) return no('a reading was missing, not numbers or of another thing');
      if (!Number.isInteger(from) || q.step < from || (was && q.step <= was.step)) return no('a reading was not later than the one before it, or older than the letting go');
      if (q.holding !== -1) return no('the body held a thing');
      const down = q.m.air === false && q.m.y === 0;
      if (q.m.air ? !(q.m.y > 0) : !down) return no(q.m.air ? 'in the air at the floor or under it' : 'out of the air and not on the floor');
      if (touch) return down && q.m.x === touch.m.x && q.m.z === touch.m.z ? { land: { ...touch.m, step: touch.step, stillAt: q.step }, at: at(), why: '', done: true } : no('it moved after it touched the floor');
      if (down) touch = q;
      if (down && !air) return no('it was not read in the air before it was on the floor');
      if (fly) {
        const n = Math.min(q.step - fly.held, fly.fall);
        if (Math.hypot(q.m.x - p0[0] - fly.go[0] * (n - n0), q.m.z - p0[1] - fly.go[1] * (n - n0)) >= 0.5 * Math.hypot(...fly.go)) return no('it is not where its steps in the air take it, by half a step\'s way or more, as when a wall is in its way');
        n0 = n; p0 = [q.m.x, q.m.z];
      }
      if (!down) air++;
      was = q;
    }
    return { land: null, at: at(), why: touch ? 'on the floor in the last reading only' : 'not on the floor in any reading', done: false };
  };
  // the readings of thing i, after(15) apart (15 steps or more, by --per), until it has landed or cannot have: no more than
  // 40, as before
  const restOf = async (i, from, fly) => {
    const seen = []; let got = { land: null, at: null, why: 'not read', done: false };
    for (let k = 0; k < 40 && !got.done; k++) { seen.push(await readThing(i)); got = landedOf(seen, i, from, fly); await after(15); }
    return { ok: !!got.land, land: got.land, at: got.at, why: got.why, from, fly, seen: seen.map((q) => (q?.m ? [q.step, q.m.x, q.m.y, q.m.z, q.m.air, q.holding] : [q?.step ?? null])) };
  };
  for (const m of things.makers.filter((q) => q.canThrow)) {
    if (thr && drop && late) break;
    let s = null;
    for (let k = 0; k < 8 && !s; k++) {
      const px = m.x + Math.cos((k * Math.PI) / 4) * 0.7, pz = m.z + Math.sin((k * Math.PI) / 4) * 0.7;
      if (!ok(px, pz)) continue;
      await headTo(0, 1.7, 0);
      if (!(await place(px, pz, lookAt(px, pz, m.x, m.z)))) continue;
      const q = await after(2); if (q.game.prompt.startsWith(`${WORDS.grab}: pick up`) && q.game.prompt.includes(m.name)) s = q;
    }
    if (!s) continue;
    await handOut(s, m.x, m.z); const far = await after(1);
    await press('left', 'squeeze'); const notHeld = await after(2);
    await handOn(s, m.x, m.z); const near = await after(1); const pr = thr ? null : await sayPrompt('at a thing that can be thrown');
    await button('left', 'squeeze', 1); const held = await after(4); const prHeld = thr ? null : await sayPrompt('holding a thing');
    const handFar = held.hands.heldAt && held.hands.left ? Math.hypot(...held.hands.heldAt.map((v, i) => v - held.hands.left[i])) : 99;
    if (held.game.holding !== m.i) continue;
    if (!thr) {
      // the picture of a thing held: turned to the open floor behind, the hand held out, the head tipped down to it
      await headTo(0, 1.7, 0, 180, -42); await xr((p) => window.__headset.controllers.left.position.set(...p), [-0.12, 1.2, 0.45]); await after(4);
      await shot('holding');
      // hold the hand out in front, and let go at the end of a swing forward and up
      await headTo(0, 1.7, 0, 180, 0); await after(2);
      const A = [-0.15, 1.25, 0.3], SW = [0, 0.18, 0.52];                // the head looks along +z of the headset's floor now
      await holdAt(FINE); const aim = await handThen(A, false, 8), hung = await readThing(m.i);
      // the swing and the opening of the hand reach the page between the same two pictures
      const let1 = await handThen([A[0] + SW[0], A[1] + SW[1], A[2] + SW[2]], true, 2), T = let1.thrown; await holdAt(PER);
      // (R492) foretold from the foot, where the game lets the thing go, once the letting go is found as the source told it
      // (letGoOf). From the controller (wantHand, missHand), as it was foretold before: kept beside it to be read, and
      // judged by nothing. `land`: where it was first read on the floor; whether that counts as a landing: `counted`.
      const F = letGoOf(T, m.i, hung, aim, let1), vel = velOf(T), want = F.ok ? landing(T.foot, vel) : null, wantHand = num3(T?.from) && vel ? landing(T.from, vel) : null;
      const L = await restOf(m.i, let1.game.steps, want && Math.hypot(vel[0], vel[2]) > 0 ? { held: F.held, foot: T.foot, go: [vel[0] * DT, vel[2] * DT], fall: want[2] } : null), land = L.at;
      const ry = rad(aim.rig.yaw), c = Math.cos(ry), sn = Math.sin(ry), wantDir = [c * SW[0] + sn * SW[2], SW[1], -sn * SW[0] + c * SW[2]], wl = Math.hypot(...SW);
      const dirOff = num3(T?.dir) && T.speed > 0 ? degOf(Math.acos(Math.max(-1, Math.min(1, T.dir.reduce((t, v, i) => t + v * wantDir[i], 0) / (Math.hypot(...T.dir) * wl))))) : 999;
      const cut = Math.min(RULES.hand.throwMax, T?.speed ?? 0);
      thr = { name: m.name, i: m.i, farCan: far.hands.canTake, notHeld: notHeld.game.holding, nearCan: near.hands.canTake, held: held.game.holding, handFar, prompt: pr.words.promptLines.at(-1), promptHeld: prHeld.words.promptLines.at(-1),
        after: let1.game.holding, swung: wl, thrown: T, dirOff, cut, landed: land, want, miss: land && want ? Math.hypot(land.x - want[0], land.z - want[1]) : 999,
        wantHand, missHand: land && wantHand ? Math.hypot(land.x - wantHand[0], land.z - wantHand[1]) : null, foot: F, landing: L, counted: F.ok && L.ok,
        flew: land && T?.from ? Math.hypot(land.x - T.from[0], land.z - T.from[2]) : 0 };
    } else {
      // a second thing: the hand is held out and opens without moving
      await headTo(0, 1.7, 0, 180, 0); await after(2);
      const A = [-0.15, 1.25, 0.3];
      if (!drop) {
        await holdAt(FINE); const st0 = await handThen(A, false, 8), hung = await readThing(m.i);
        const let1 = await handThen(A, true, 2), T = let1.thrown; await holdAt(PER); const F = letGoOf(T, m.i, hung, st0, let1), L = await restOf(m.i, let1.game.steps, null), land = L.at;
        drop = { name: m.name, i: m.i, held: held.game.holding, after: let1.game.holding, thrown: T, hand: st0.hands.left, moved: handFarFrom(held, st0), swing: st0.swing, landed: land, off: land && st0.hands.left ? Math.hypot(land.x - st0.hands.left[0], land.z - st0.hands.left[2]) : 999, foot: F, landing: L, counted: F.ok && L.ok };
      } else {
        // a third thing (R83): the hand is at rest for one picture, then one late picture finds it somewhere else, and open
        const SW = [0, 0.18, 0.52];
        await holdAt(LATE); const st0 = await handThen(A, false, 1), hung = await readThing(m.i);
        const let1 = await handThen([A[0] + SW[0], A[1] + SW[1], A[2] + SW[2]], true, 1), T = let1.thrown; await holdAt(PER); const F = letGoOf(T, m.i, hung, st0, let1), L = await restOf(m.i, let1.game.steps, null), land = L.at;
        late = { name: m.name, i: m.i, held: held.game.holding, after: let1.game.holding, thrown: T, hand: let1.hands.left, moved: handFarFrom(st0, let1), apart: (let1.step - st0.step) / 60, landed: land, off: land && let1.hands.left ? Math.hypot(land.x - let1.hands.left[0], land.z - let1.hands.left[2]) : 999, foot: F, landing: L, counted: F.ok && L.ok };
      }
    }
  }
  out.throw = thr; out.drop = drop; out.late = late;
  // (R492) Each of the three asks one thing more, `counted`: the thing was let go as the source told (letGoOf) and its
  // readings are a landing (landedOf). The distances are measured to where it was first read on the floor, counted or not,
  // and their limits are as they were: a thing a wall stopped one step short fails by `counted`, not by a nearer limit.
  const landWords = (o) => (o.counted ? ` (read in the air, then on the floor at step ${o.landing.land.step} of the body and there still at step ${o.landing.land.stillAt}, held last at step ${o.foot.held}; its foot was let go ${r(o.foot.under, 3)} m under the hand, ${r(o.foot.off * 1e6, 3)} thousandths of a millimetre from where the thing hung, and the hand told is ${r(o.foot.handOff * 1e6, 3)} thousandths of a millimetre from the controller)`
    : ` (NOT counted as a landing: ${o.foot.ok ? o.landing.why : o.foot.why}; it is this that fails the check${o.landed ? ', whatever the distance' : ''})`);
  check('the left grip takes a thing within reach, and letting go throws it', !!thr && !thr.farCan && thr.notHeld === -1 && thr.nearCan && thr.held === thr.i && thr.handFar < 0.01 && thr.after === -1
    && !!thr.thrown && thr.thrown.thing === thr.i && Math.abs(thr.thrown.far - thr.swung) < 0.002 && thr.thrown.over > 0 && Math.abs(thr.thrown.speed - (thr.swung / thr.thrown.over) * N.swing.gain) < 0.01 && thr.dirOff < 0.5 && thr.miss < 0.15 && thr.flew > 0.1 && thr.counted,
    thr ? `${thr.name}: grip with the hand ${r(N.hand.reach + 0.3, 2)} m from it: holds ${thr.notHeld === -1 ? 'nothing' : 'it'}; with the hand at it: holds ${thr.held === thr.i ? 'it' : 'nothing'}, its foot drawn ${r(thr.handFar * 1000, 1)} mm from the left controller; the board said "${thr.prompt}" then "${thr.promptHeld}"; `
      + (thr.thrown ? `the hand swung ${r(thr.swung, 3)} m forward and up and opened: the source read a swing of ${r(thr.thrown.far, 3)} m in ${r(thr.thrown.over, 3)} s of the game's clock, ${r(thr.thrown.speed, 2)} m/s, ${r(thr.dirOff, 2)} degrees from the way the hand moved, and gave the game that as the throw${thr.thrown.speed > RULES.hand.throwMax ? ` (the game cuts it to ${RULES.hand.throwMax} m/s)` : ''}; it landed ${r(thr.flew, 2)} m from the hand, ${r(thr.miss * 100, 1)} cm from where a thing let go at its foot that way at ${r(thr.cut, 2)} m/s comes down${thr.want ? ` after ${thr.want[2]} steps` : ''}${landWords(thr)}${thr.wantHand ? `; let go at the controller it would come down after ${thr.wantHand[2]} steps, ${thr.missHand === null ? '?' : r(thr.missHand * 100, 1)} cm from where it is (read only, judged by nothing)` : ''}` : 'no throw reached the game') : 'no thing that can be thrown could be stood at',
    `the throw is the hand's own swing (R26): its speed is taken over the last ${N.swing.over} s before the hand opens, from the last picture that is at least that old (here pictures of ${FINE} ${FINE === 1 ? 'step' : 'steps'}: ${r(FINE / 60, 3)} s each); the most it may be is the rules' own (hand.throwMax ${RULES.hand.throwMax} m/s). How a real swing feels is UNKNOWN`);
  check('a thing let go with a still hand falls where the hand is', !!drop && drop.held === drop.i && drop.after === -1 && !!drop.thrown && drop.thrown.speed === 0 && drop.off < 0.05 && drop.counted,
    drop ? `${drop.name}: held, the hand still for ${drop.thrown ? r(drop.thrown.over, 3) : '?'} s, then opened: the throw given to the game had a speed of ${drop.thrown ? r(drop.thrown.speed, 3) : '?'} m/s; it came down ${r(drop.off * 100, 1)} cm from under the hand${landWords(drop)}` : 'no second thing that can be thrown could be stood at',
    'on keys a click throws the way the view looks; in a headset an open hand that does not move throws nothing');
  check('a hand that moved between two pictures far apart throws nothing (R83)', !!late && late.held === late.i && late.after === -1 && !!late.thrown && late.thrown.thing === late.i && late.thrown.speed === 0 && late.off < 0.05 && late.apart > (N.swing.late ?? 99) && late.counted,
    late ? `${late.name}: held, the hand at rest for one picture; the next picture came ${r(late.apart, 3)} s of the game's clock later and found the hand ${r(late.moved, 3)} m away and open: the throw given to the game had a speed of ${late.thrown ? r(late.thrown.speed, 3) : '?'} m/s; it came down ${r(late.off * 100, 1)} cm from under the hand${landWords(late)}` : 'no third thing that can be thrown could be stood at',
    `a picture that comes more than ${N.swing.late ?? '(no number)'} s after the one before says where the hand is and not how fast it moves (it may have moved and be at rest again), so a thing let go at it falls (swing.late in src/xr/numbers.js). For that the throw and the still hand above are given pictures of ${FINE} ${FINE === 1 ? 'step' : 'steps'} each, and this one a picture of ${LATE} steps, whatever --per is. A headset that draws fewer than ${N.swing.late ? r(1 / N.swing.late, 0) : '?'} pictures a second cannot throw`);

  // a fault: fixed by the left hand at it, with still feet. One the hand does itself (the table `fix.jobs` of src/xr/numbers.js,
  // from xr-34 on; with batch 2a the first fault of this night is one of them, and the whole check of xr-35 found none left for
  // the trigger): the trigger held at it does nothing, and then the hand does what the map's words say, as a player has to
  // (tools/xrfixdo.mjs is that hand; tools/xrfix.mjs tries each such fault in full: the seconds, and that it stops when the hand
  // lets go). One that is not in the table: the left trigger held at it until it is fixed, as before.
  let job = null;
  const fault = (await G(() => window.__game.night())).faults.find((f) => f.fixedAt < 0);
  const ownHand = !!fault && !!N.fix?.jobs?.[fault.code];
  if (fault) {
    const at = things.faults.find((f) => f.code === fault.code), i = (await G(() => window.__game.night())).faults.findIndex((f) => f.code === fault.code);
    let s = null;
    {
      const tries = [at.node, ...[0.6, 0.9, 1.2].flatMap((d) => [...Array(8)].map((_, k) => [at.x + Math.cos((k * Math.PI) / 4) * d, at.z + Math.sin((k * Math.PI) / 4) * d]))];
      for (const [px, pz] of tries) {
        if (s || !ok(px, pz)) continue;
        await headTo(0, 1.7, 0);
        if (!(await place(px, pz, lookAt(px, pz, at.x, at.z)))) continue;
        const q = await after(2); if (q.game.focus?.kind === 'job') s = q;
      }
    }
    if (s) {
      const worked = async () => (await G(() => window.__game.night())).faults.find((f) => f.code === fault.code);
      await handOut(s, at.x, at.z); await after(1); await button('left', 'trigger', 1); await after(45); const farW = (await worked()).worked; await button('left', 'trigger', 0); await after(1);
      await handOn(s, at.x, at.z); await after(1); const pr = await sayPrompt('at a fault');
      if (ownHand) {
        // the trigger held with the hand at it: nothing. Then the hand itself, until the rules have it fixed
        await button('left', 'trigger', 1); await after(45); const trigW = (await worked()).worked; await button('left', 'trigger', 0); await after(1);
        await shot('fixing');
        const got = await xr(async ([code, spare, per]) => { const X = window.__gameXR, c = window.__headset.controllers.left, p0 = [c.position.x, c.position.y, c.position.z], q0 = [c.quaternion.x, c.quaternion.y, c.quaternion.z, c.quaternion.w]; X.hold(true, 3); const g = await window.__fx.doFix(code, spare); c.position.set(...p0); c.quaternion.set(...q0); return { ...g, end: X.hold(true, per) }; }, [fault.code, 20, PER]);
        track(got.end);
        const f1 = await worked(), j2 = await after(1);
        job = { code: fault.code, what: at.what, secs: fault.secs, byHand: N.fix.jobs[fault.code].kind, farW, trigW, fixed: f1.fixedAt >= 0, took: got.took, prompt: pr.words.promptLines.at(-1), moved: Math.hypot(j2.game.x - s.game.x, j2.game.z - s.game.z), holding: j2.game.holding, idx: i };
      } else {
      await button('left', 'trigger', 1); const j0 = await after(1); const w0 = (await worked()).worked;
      await shot('fixing');
      const j1 = await after(60); const w1 = (await worked()).worked;
      let fixed = (await worked()).fixedAt >= 0; const most = j1.step + (fault.secs + 20) * 60;
      while (!fixed && seen.step < most) { await after(30); fixed = (await worked()).fixedAt >= 0; }
      await button('left', 'trigger', 0); const j2 = await after(1);
      job = { code: fault.code, what: at.what, secs: fault.secs, farW, w0, w1, held: (j1.step - j0.step) / 60, fixed, prompt: pr.words.promptLines.at(-1), moved: Math.hypot(j2.game.x - s.game.x, j2.game.z - s.game.z), idx: i };
      }
    }
  }
  out.job = job;
  check('a fault is fixed by the left hand at it', !!job && job.farW === 0 && job.fixed && job.moved < 1e-6
    && (job.byHand ? job.trigW === 0 && job.took !== null && job.took >= job.secs - 1e-6 && job.took <= job.secs + 1 && job.holding < 0 : job.w1 - job.w0 > job.held - 0.6),
    job?.byHand ? `${job.what} (${job.code}, ${job.secs} s of work, one the hand does itself: ${job.byHand}): trigger held with the hand out of reach: ${job.farW} s worked; trigger held with the hand at it: ${job.trigW} s worked; then the hand at the piece, doing what the words say: fixed ${job.fixed}, ${job.took === null ? '?' : r(job.took, 2)} s of the night from the first touch to fixed; the body moved ${r(job.moved * 1000, 2)} mm; the board said \"${job.prompt}\"`
    : job ? `${job.what} (${job.code}, ${job.secs} s of work): trigger held with the hand out of reach: ${job.farW} s worked; with the hand at it, held ${r(job.held, 2)} s of game time: ${r(job.w1 - job.w0, 2)} s worked; held on: fixed ${job.fixed}; the body moved ${r(job.moved * 1000, 2)} mm; the board said "${job.prompt}"` : fault ? 'the fault could not be stood at' : 'no fault had broken',
    'the rules count the work, four times a second');

  // (xr-19) a lure (the bell on the ticket desk, the radio on the bench): the left trigger sets it going, only with the hand at it.
  // The shortest one first: a lure is a noise, as a thing that lands is.
  let lure = null;
  { // what the rules tell of a step, by the game's own door for a test (window.__game.onSounds, src/game/SOUNDS.md): every lure set going
    await G(() => { if (!window.__lures) { window.__lures = []; window.__game.onSounds((sounds, told, session) => { for (const e of told) if (e.type === 'lure') window.__lures.push({ t: session.night.t, what: e.what, secs: e.secs }); }); } });
    const story = () => G(() => window.__lures.slice());
    const lures = things.makers.filter((m) => m.kind === 'lure').sort((a, b) => (RULES.hand.lure[a.code] ?? 99) - (RULES.hand.lure[b.code] ?? 99));
    for (const m of lures) {
      const s = await standFor('lure', m.i, [m.x, m.z], m.x, m.z); if (!s) continue;
      const before = (await story()).length;
      await handOut(s, m.x, m.z); const far = await after(1);
      await press('left', 'trigger'); await after(20); const farGone = (await story()).length - before;
      await handOn(s, m.x, m.z); const near = await after(1);
      const board = near.words.promptLines.at(-1) ?? '', page = (await G(() => window.__game.screen())).prompt;
      await press('left', 'trigger');
      let got = null; for (let k = 0; k < 20 && !got; k++) { await after(8); got = (await story())[before + farGone] ?? null; }
      lure = { code: m.code, name: m.name, bodyFar: Math.hypot(s.game.x - m.x, s.game.z - m.z), farNear: !!far.hands.near, farGone, near: near.hands.near, got, board, page, all: (await story()).length - before };
      break;
    } }
  out.lure = lure;
  check('the left trigger at a lure sets it going, only with the hand at it', !!lure && !lure.farNear && lure.farGone === 0 && lure.near?.kind === 'lure' && !!lure.got && lure.got.what === lure.code && lure.got.secs === RULES.hand.lure[lure.code] && lure.all === 1 && lure.board === lure.page && lure.board.startsWith(WORDS.use + ':'),
    lure ? `${lure.name} (${lure.code}), the body ${r(lure.bodyFar, 2)} m from it: the hand ${r(N.hand.reach + 0.3, 2)} m from it, trigger: set going ${lure.farGone} times; the hand ${r(lure.near?.far ?? -1, 2)} m from it, trigger: ${lure.got ? `the rules set it going at ${r(lure.got.t, 2)} s of the night, for ${lure.got.secs} s` : 'the rules did not set it going'}; set going ${lure.all} ${lure.all === 1 ? 'time' : 'times'} in all; the board said "${lure.board}"${lure.board === lure.page ? '' : ` (the page said "${lure.page}")`}` : 'the game has a lure for the left trigger, but none could be stood at',
    `the game has this action in a headset: it is the game's own use of the thing in front of the body, and the hand must be within ${N.hand.reach} m of it on the map; the rules take a lure from a body within ${RULES.hand.reach} m of it and let it rest ${RULES.hand.lureRest} s before it can be set going again (config/rules.json)`);

  // what the page said in words was on the board in the headset, each time
  out.prompts = prompts;
  const same = prompts.every((p) => p.page !== '' && p.headset === p.page && p.off && p.off.off < 40 && p.board.fits);
  // Every line says who does it, in the headset's words and never in a key's (the lead's mail 332: "no prompt in the headset may
  // name the wrong hand or the wrong way to hide"). There are three ways a line does:
  //   a button   the night's own word and a colon (WORDS.use, WORDS.hold, WORDS.grab)
  //   an edge    at a hiding spot and inside one, with the hand's way in on (numbers `way.on`): the hand at the edge and what it
  //              does there (the night's own line since night-43, R333: the source says which spots with `atEdge`)
  //   by hand    at a fault the hand fixes itself: the map's own fix words and the seconds left, no button's name (R301, R326).
  //              (R483) At J1, the Plant room's breaker, not the map's words but the night's own line for a headset, which names
  //              the hand that lifts: the one that does not hold the flashlight, as the page said it was at that prompt
  //              (`settings.light` of window.__gameXR.state()). Exactly that sentence: the map's old words do not pass there.
  const EDGE = /^Left (grip|trigger): (pull|push|slide left|slide right|squeeze) to (hide \(|get out$)/;
  const fixWords = fault ? JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')).jobs.find((j) => j.code === fault.code)?.fix ?? null : null;
  const LIFT = { right: 'Lift the lever with your left hand', left: 'Lift the lever with your right hand' };      // by the flashlight's hand
  // (R524, the lead's mail of Dec 21, 2026) At J5, the Loading dock's hoist button, the night's own line since R523, for every
  // input: the sentence below, written here and not read off the game or the map (the map's line still ends "until the door
  // is down"): the map's words do not pass at J5.
  const HOIST = 'Hold the hoist button until the alarm stops';
  // (R526, the lead's mail of Dec 21, 2026) At J11, the Security office's recorder: the sentence below, written here and not
  // read off the game or the map (the map's line says "Restart the recorder and wait for it to boot"): the map's words do not
  // pass at J11.
  const RECORDER = 'Hold the recorder button until the timer ends';
  const handWords = (p) => (fault?.code === 'J1' ? LIFT[p.light] ?? null : fault?.code === 'J5' ? HOIST : fault?.code === 'J11' ? RECORDER : fixWords);
  const how = (p) => (N.way?.on && /hiding spot/.test(p.what) ? (EDGE.test(p.headset) ? 'an edge' : null)
    : [WORDS.use, WORDS.hold, WORDS.grab].some((w) => p.headset.startsWith(w + ':')) ? 'a button'
    : ownHand && p.what === 'at a fault' && handWords(p) && p.headset.startsWith(`${handWords(p)} (`) && /^\(\d+\.\d s\)$/.test(p.headset.slice(handWords(p).length + 1)) ? 'by hand' : null);
  const named = prompts.filter(how).length, keyed = prompts.filter((p) => [KEYS.use, KEYS.hold, KEYS.grab].some((w) => p.headset.startsWith(w + ':'))).length;
  check('the prompts are seen in the headset', prompts.length >= 5 && same && named === prompts.length && keyed === 0, prompts.map((p) => `${p.what} (${how(p) ?? 'NO HAND OR BUTTON NAMED'}): "${p.headset}"${p.headset === p.page ? '' : ` (the page said "${p.page}")`}, ${p.off ? r(p.off.far, 2) + ' m away, ' + r(p.off.off, 0) + ' degrees off the middle of the view' + (p.board.fits ? (p.board.small < 1 ? `, written at ${r(p.board.small, 2)} of its size to fit` : '') : ', CUT OFF at the board\'s edge') : 'not drawn'}`).join('; '),
    `the words are the game's own, and with the headset on they name the headset's buttons: "${WORDS.use}", "${WORDS.hold}", "${WORDS.grab}" (src/game/input.js); at a hiding spot the line names the hand at its edge (the night's line, R333; the source says atEdge), and at a fault the hand fixes itself it is the map's fix words and the seconds left (R326), but at the Plant room's breaker (J1) "${LIFT.right} (3.0 s)" with the flashlight in the right hand and "${LIFT.left} (3.0 s)" with it in the left, the seconds counting down (R483)`);


  // ---- at a doorway (play-04): what the Play setting leaves out is never a thing an eye would have seen ----
  // The Play settings leave out what cannot be seen from the 0.5 m cell the head stands in, and both eyes share that cell.
  // At three doorways, with the head 0.5 and 0.1 m before the door line and 0.1 and 0.5 m past it and the tablet up, the
  // first picture after arriving is read as the game draws it, then one with everything drawn, then one as the game draws
  // it again: each eye of the first is laid over the same eye of the others, pixel by pixel.
  {
    const MAPJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
    const unseenHas = await xr(() => !!window.__play?.unseen?.test);
    const eyesApart = () => xr(async () => {
      const X = window.__gameXR, U = window.__play?.unseen;
      const A = await X.picture('image/png'); const leftOut = U?.last?.() ?? null;
      U?.test?.(false); const B = await X.picture('image/png'); U?.test?.(true);
      const C = await X.picture('image/png');
      const load = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
      const px = async (u) => { const i = await load(u), c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return { d: g.getImageData(0, 0, i.width, i.height).data, w: i.width, h: i.height }; };
      const a = await px(A.url), b = await px(B.url), c = await px(C.url);
      const apart = (p, q) => {
        const o = [{ n: 0, max: 0 }, { n: 0, max: 0 }];
        for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
          const i = (y * p.w + x) * 4, d = Math.max(Math.abs(p.d[i] - q.d[i]), Math.abs(p.d[i + 1] - q.d[i + 1]), Math.abs(p.d[i + 2] - q.d[i + 2])), e = o[x < p.w / 2 ? 0 : 1];
          if (d > 8) e.n++; if (d > e.max) e.max = d;
        }
        return o.map((e) => ({ share: e.n / ((p.w * p.h) / 2), max: e.max }));
      };
      return { state: C.state, first: A.state, leftOut, all: apart(a, b), again: apart(a, c) };
    });
    const OFF = [-0.5, -0.1, 0.1, 0.5], spots = [], used = [];
    await headTo(0, HEAD_Y, 0); await leftTo(HOLD);
    await press('left', 'x-button'); await after(30);
    for (const code of ['D1', 'D6', 'D11', 'D2', 'D7', 'D21', 'D10', 'D12']) {
      if (used.length >= 3) break;
      const d = MAPJ.doors.find((q) => q.code === code); if (!d) continue;
      const at = (o) => (d.wall === 'h' ? [d.x, d.y + o] : [d.x + o, d.y]);
      if (!OFF.every((o) => ok(...at(o)))) continue;
      used.push(`${d.code} (${d.a} to ${d.b})`);
      await press('left', 'y-button');                              // another camera on the tablet at each doorway
      for (const o of OFF) {
        const [px, pz] = at(o), [tx, tz] = at(4);
        await headTo(0, HEAD_Y, 0);
        const put = await place(px, pz, lookAt(px, pz, tx, tz));
        if (!put) { spots.push({ door: d.code, off: o, put: false }); continue; }
        const q = await eyesApart(); track(q.first); track(q.state);
        spots.push({ door: d.code, off: o, put: true, cam: q.state.game.cam, tablet: q.state.game.tablet && inAll(q.state), leftOut: q.leftOut?.hidden ?? null, cell: q.leftOut?.cell ?? null, all: q.all, again: q.again });
        if (Math.abs(o) < 0.2) await shot(`door-${d.code}-${o < 0 ? 'before' : 'past'}`);
      }
    }
    await press('left', 'x-button'); await after(30);
    await leftTo(leftWas.p, leftWas.q); await after(1);
    out.doorways = { doors: used, spots };
    const got = spots.filter((q) => q.put), pc = (v) => `${r(v * 100, 3)} %`;
    const worst = (k, e) => got.reduce((m, q) => (q[k][e].share > m.share ? { share: q[k][e].share, max: q[k][e].max, where: `${q.door} at ${q.off} m` } : m), { share: -1, max: 0, where: '' });
    const wl = worst('all', 0), wr = worst('all', 1), nl = worst('again', 0), nr = worst('again', 1);
    const TOL = 0.0005;                                              // 0.05 % of an eye's pixels over what two pictures of the same view differ by
    const same = got.every((q) => [0, 1].every((e) => q.all[e].share <= q.again[e].share + TOL));
    const outs = got.map((q) => q.leftOut).filter((v) => v !== null);
    check('at a doorway nothing an eye would see is left out, in either eye', got.length === used.length * OFF.length && used.length === 3 && same && got.every((q) => q.tablet),
      `${used.length} doorways: ${used.join(', ')}; the head ${OFF.filter((o) => o < 0).map((o) => -o).join(' and ')} m before the door line and ${OFF.filter((o) => o > 0).join(' and ')} m past it, looking through, the tablet up and whole in both eyes: ${got.every((q) => q.tablet)} (a new camera at each doorway): ${got.length} places, ${got.length * 3} pictures; `
        + (unseenHas ? `the Play setting left out ${outs.length ? `${Math.min(...outs)} to ${Math.max(...outs)}` : 'an unknown count of'} parts at these places; the first picture after arriving, as the game draws it, against the next with everything drawn: at worst ${pc(wl.share)} of the left eye's pixels (${wl.where}) and ${pc(wr.share)} of the right eye's (${wr.where}) differ by more than 8 of 255; `
          + `against the next drawn the game's way again: at worst ${pc(nl.share)} and ${pc(nr.share)}` : 'this build has no switch to draw everything (window.__play.unseen): NOT MEASURED'),
      `passes when no eye differs by more than ${pc(TOL)} of its pixels over what two pictures of the same view differ by. The night goes on between the pictures (the tablet's clock, a creature walking), which is what the second number shows`);
  }

  // ---- the sound in a headset (R32, R34): the body faces the way the head faces after every body step, and the sound hears from the body ----
  // the sound's own facts are read in the same moment as the headset's state
  const sndNow = async () => { const q = await xr(() => { const f = window.__sound?.facts?.() ?? null, st = window.__gameXR.state(); return { st, at: performance.now(), f: f ? { on: f.on, why: f.why ?? null, context: f.context ?? null, steps: f.steps ?? null, earMoves: f.earMoves ?? null, earSteps: f.earSteps ?? null, ear: f.ear ?? null, letGo: f.letGo ?? null } : null }; }); track(q.st); return q; };
  await headTo(0, 1.7, 0); await place(run.x0 + 2, run.z, 270); await after(4);
  const earLooks = [];
  for (const yw of [0, 50, -70, 20]) { await headTo(0, 1.7, 0, yw, 0); await after(30); const q = await sndNow(); earLooks.push({ ...q, how: `head turned to ${yw}` }); }
  await stick('right', 1, 0); await after(20); { const q = await sndNow(); earLooks.push({ ...q, how: 'right stick turning' }); } await stick('right', 0, 0); await after(4);
  await headTo(0, 1.7, 0); await after(2);
  const earBodyOff = Math.max(...earLooks.map((e) => turnApart(e.st.game.yaw, e.st.body.look))), earDrawnOff = Math.max(...earLooks.slice(0, 4).map((e) => turnApart(e.st.game.yaw, e.st.head.yaw)));
  const sf0 = earLooks[0].f, sf1 = earLooks.at(-1).f, earHeard = earLooks.filter((e) => e.f?.ear && Number.isFinite(e.f.ear.yaw));
  const earOffOf = (e) => turnApart(degOf(e.f.ear.yaw), e.st.game.yaw), earStill = earHeard.filter((e) => e.how !== 'right stick turning'), earTurn = earHeard.find((e) => e.how === 'right stick turning');
  const earYawOff = earStill.length ? Math.max(...earStill.map(earOffOf)) : null;
  const earWent = { steps: earLooks.at(-1).st.step - earLooks[0].st.step, pictures: earLooks.at(-1).st.counts.pictures - earLooks[0].st.counts.pictures };
  const earSecs = (earLooks.at(-1).at - earLooks[0].at) / 1000;
  const earMovesUp = sf0 && sf1 && Number.isFinite(sf0.earMoves) && Number.isFinite(sf1.earMoves) ? sf1.earMoves - sf0.earMoves : null;
  // the ear's moves made by a step of the game itself (the sound builder: 4 a second in a night), beside those made between steps
  const earStepsUp = sf0 && sf1 && Number.isFinite(sf0.earSteps) && Number.isFinite(sf1.earSteps) ? sf1.earSteps - sf0.earSteps : null;
  const earLetGo = sf1?.letGo ?? null, earLetGoZero = earLetGo == null ? null : JSON.stringify(earLetGo).replace(/[^0-9.]/g, ' ').trim().split(/\s+/).every((v) => Number(v) === 0);
  out.sound = { seconds: earSecs, earMovesUp, earStepsUp, ears: earLooks.map((e) => ({ how: e.how, step: e.st.step, head: e.st.head.yaw, body: e.st.game.yaw, look: e.st.body.look, facts: e.f })) };
  check('the body faces the way the head faces after every step, and the sound hears from there (R32, R34)', earBodyOff < 0.01 && (earYawOff === null || earYawOff < 0.1) && earLetGoZero !== false,
    `${earLooks.length} looks over ${earWent.steps} steps and ${earWent.pictures} pictures (head turned to 0, 50, -70 and 20 degrees, then the right stick turning): the game's body yaw was ${r(earBodyOff, 4)} degrees at worst from the head's facing on the map, and ${r(earDrawnOff, 4)} degrees at worst from the head as drawn with the head still; `
      + (sf1 ? `the sound: on ${sf1.on}${sf1.why ? ' (' + sf1.why + ')' : ''}, context ${sf1.context}, ${sf1.steps} steps heard; `
        + (earYawOff === null ? 'ear: not given by this sound (it is not running here, or its facts have no `ear`): NOT MEASURED; ' : `ear.yaw ${r(earYawOff, 3)} degrees at worst from the body's yaw at the ${earStill.length} looks with the head still${earTurn ? `, and ${r(earOffOf(earTurn), 2)} degrees behind it while the right stick turned the view at ${N.turn.smooth} degrees a second (one step turns ${r(N.turn.smooth / 60, 2)} degrees; not judged)` : ''}; `)
        + (earMovesUp === null ? 'earMoves: not in this build\'s sound facts: NOT MEASURED here; ' : `earMoves rose by ${earMovesUp} in ${earWent.steps} steps of the game, ${earWent.pictures} pictures and ${r(earSecs, 1)} s by the clock on the wall (${r(earMovesUp / earSecs, 1)} a second, ${r(earMovesUp / Math.max(1, earWent.pictures), 2)} a picture; this machine draws ${r(earWent.pictures / earSecs, 1)} pictures a second and the page does nothing else while it draws one); `)
        + (earStepsUp === null ? 'earSteps: not in this build\'s sound facts: NOT MEASURED here; ' : `earSteps rose by ${earStepsUp} in the same ${earWent.steps} steps (${r(earStepsUp / (earWent.steps / 60), 2)} for each second of the night; the sound builder states 4; not judged); `)
        + (earLetGo === null ? 'letGo: not in this build\'s sound facts: NOT MEASURED here' : `letGo ${JSON.stringify(earLetGo)}`)
        : 'the page has no window.__sound: the sound\'s part is NOT MEASURED'),
    'the body is turned through the intent at every body step, 60 a second, never written from outside; a picture that comes between two steps (a headset drawing more than 60 a second) finds the yaw of the last step');

  // ---- the headset taken off and put back on (R33): the session says hidden, then visible ----
  const restWas = await xr(() => {
    window.__rests = [];
    const own = typeof window.__sound?.rest === 'function';
    const snd = window.__sound ?? (window.__sound = { standIn: true }), orig = snd.rest;
    snd.rest = function (v) { window.__rests.push(v); return orig ? orig.call(this, v) : undefined; };     // the check listens in; the sound's own rest still runs
    return { own, standIn: !!snd.standIn };
  });
  const offA = await state();
  await xr(() => window.__headset.updateVisibilityState('hidden'));
  await page.waitForFunction(() => window.__gameXR.state().seen.now === 'hidden', null, { timeout: T(120000) }).catch(() => {});
  const offB = await xr(() => window.__gameXR.state());
  await page.waitForFunction((n) => window.__gameXR.state().counts.pictures >= n, offB.counts.pictures + 4, { timeout: T(120000) }).catch(() => {});
  const offC = await xr(() => ({ st: window.__gameXR.state(), rests: [...window.__rests] }));
  await xr(() => window.__headset.updateVisibilityState('visible'));
  await page.waitForFunction(() => window.__gameXR.state().seen.now === 'visible', null, { timeout: T(120000) }).catch(() => {});
  const onA = await after(4), restsAll = await xr(() => [...window.__rests]);
  check('the headset taken off: the sound is told to rest, and to go on when it is back (R33)', offB.seen.now === 'hidden' && JSON.stringify(offC.rests) === '[true]' && JSON.stringify(restsAll) === '[true,false]' && offC.st.step === offB.step && onA.step > offC.st.step && onA.phase === offA.phase,
    `the session said hidden: window.__sound.rest was called with ${JSON.stringify(offC.rests)}; ${offC.st.counts.pictures - offB.counts.pictures} pictures went by hidden and the night went on ${offC.st.step - offB.step} steps; the session said visible: rest was called with ${JSON.stringify(restsAll.slice(offC.rests.length))}, and the night went on (step ${offC.st.step} -> ${onA.step}, the game is at: ${onA.phase}); `
      + (restWas.own ? 'the rest called was the sound\'s own' : 'this build\'s sound has no rest() yet (it comes with sound-02): the check put a stand-in there to hear the call'),
    'the emulated headset goes on asking for pictures while hidden and a real one does not (STATED, from the WebXR rules); the night is not stepped while hidden either way');

  // ---- the headset's own menu up: the session says visible-blurred (decided by the lead: the night holds, the sound rests) ----
  await xr(() => { window.__rests.length = 0; });
  const blA = await state();
  await xr(() => window.__headset.updateVisibilityState('visible-blurred'));
  await page.waitForFunction(() => window.__gameXR.state().seen.now === 'visible-blurred', null, { timeout: T(120000) }).catch(() => {});
  const blB = await xr(() => window.__gameXR.state());
  await button('left', 'x-button', 1);                           // a button pulled while the menu is up is the menu's, not the game's
  await page.waitForFunction((n) => window.__gameXR.state().counts.pictures >= n, blB.counts.pictures + 4, { timeout: T(120000) }).catch(() => {});
  const blC = await xr(() => ({ st: window.__gameXR.state(), rests: [...window.__rests] }));
  const blPic = await probe();
  await button('left', 'x-button', 0);
  await page.waitForFunction((n) => window.__gameXR.state().counts.pictures >= n, blC.st.counts.pictures + 2, { timeout: T(120000) }).catch(() => {});
  await xr(() => window.__headset.updateVisibilityState('visible'));
  await page.waitForFunction(() => window.__gameXR.state().seen.now === 'visible', null, { timeout: T(120000) }).catch(() => {});
  const blD = await after(4), blRests = await xr(() => [...window.__rests]);
  check('the headset\'s own menu up: the night holds and the sound rests, and both go on after it', blB.seen.now === 'visible-blurred' && JSON.stringify(blC.rests) === '[true]' && JSON.stringify(blRests) === '[true,false]' && blC.st.step === blB.step && blC.st.counts.pictures > blB.counts.pictures
    && blC.st.game.tablet === blA.game.tablet && blD.game.tablet === blA.game.tablet && blD.step > blC.st.step && blD.phase === blA.phase && Math.max(...blPic.eyes.map((e) => e.mean)) > 1,
    `the session said visible-blurred: window.__sound.rest was called with ${JSON.stringify(blC.rests)}; ${blC.st.counts.pictures - blB.counts.pictures} pictures were drawn behind the menu (mean level ${r(Math.max(...blPic.eyes.map((e) => e.mean)), 2)} of 255) and the night went on ${blC.st.step - blB.step} steps; X pressed meanwhile: the tablet is up: ${blC.st.game.tablet}; the session said visible: rest was called with ${JSON.stringify(blRests.slice(blC.rests.length))}, the night went on (step ${blC.st.step} -> ${blD.step}, the game is at: ${blD.phase}), the tablet is up: ${blD.game.tablet}`,
    'a player who cannot act is not to be caught: the same hold as with the headset off. What Meta\'s browser really does with the session while its menu is up is STATED by the WebXR rules, not tried on a headset');

  // ---- the tuning panel: the page's own panel on a board, on A and B held together ----
  await headTo(0, 1.7, 0); await place(run.x0 + 2, run.z, 270);
  const tn0 = await after(2);
  const pagePanel = await G(() => { const p = document.getElementById('tuning'); return p ? { shown: p.style.display !== 'none', labels: [...p.querySelectorAll('label span')].map((e) => e.textContent), checks: [...p.querySelectorAll('input[type=checkbox]')].map((e) => e.closest('label')?.textContent.trim() ?? ''), buttons: [...p.querySelectorAll('button')].map((e) => e.textContent) } : null; });
  const both2 = async (v) => { await button('right', 'a-button', v); await button('right', 'b-button', v); };
  await button('right', 'a-button', 1); const oneOnly = await after(40);         // one button alone brings nothing up
  await button('right', 'a-button', 0); await after(2);
  // the left trigger is already held when the panel comes up: that is not a press of the row it comes up on
  await button('left', 'trigger', 1); await after(2);
  await both2(1); const tn1 = await until((s) => s.tune.open, 1800, 1); await both2(0);
  const heldOpen = await after(4); await button('left', 'trigger', 0);
  const tn2 = await after(2), tnV = tn2.tune.at ? inView(tn2, [tn2.tune.at.x, tn2.tune.at.y, tn2.tune.at.z]) : { off: 999, far: 0 };
  const allThere = !!pagePanel && pagePanel.labels.every((l) => tn2.tune.labels.includes(l)) && pagePanel.buttons.every((l) => tn2.tune.labels.includes(l)) && pagePanel.checks.every((l) => tn2.tune.labels.includes(l));
  const flick = async (x, y) => { await stick('left', x, y); await after(1); await stick('left', 0, 0); return after(1); };
  const rowTo = async (label) => { let t = await state(); for (let i = 0; i < 40 && t.tune.row?.label !== label; i++) t = await flick(0, 1); return t; };
  // the first-night switch, pressed with the left trigger and pressed back
  const sw0 = await rowTo(pagePanel?.labels.length ? tn2.tune.labels[3] : '');
  const sw1 = await press('left', 'trigger'), sw2 = await press('left', 'trigger');
  // the switch under it (R66, R73): "Turn to the way out on hiding", pressed and pressed back; the game's field follows
  const fieldNow = () => xr(() => window.__gameXR.rules.stage?.hide?.turn);
  const hs0 = await rowTo(tn2.tune.labels[4] ?? ''), hs1 = await press('left', 'trigger'), hsF1 = await fieldNow(), hs2 = await press('left', 'trigger'), hsF2 = await fieldNow();
  // a number: the player's walking speed, up two steps
  const walkRow = await rowTo('Walk');
  const up1 = await flick(1, 0), up2 = await flick(1, 0);
  const inForce = await xr(() => ({ rules: window.__gameXR.rules.player.walk, field: [...document.querySelectorAll('#tuning label')].find((l) => l.querySelector('span')?.textContent === 'Walk')?.querySelector('input').value, log: (window.__gameXR.log()?.changes ?? []).filter((c) => c.path === 'player.walk').map((c) => c.value) }));
  await shot('tuning');
  // the stick held to the right goes on by itself: one step at the push, then more without letting go
  const STEP = up2.tune.row.value - up1.tune.row.value;
  await stick('left', 1, 0); const heldUp = await until((s) => s.tune.row?.value >= up2.tune.row.value + 3 * STEP - 1e-9, 3000, 1); await stick('left', 0, 0);
  // the stick is let go a picture later than the check saw the third step, and one more step may have come by then: the count is
  // read after it has been let go
  const letGo = await after(3), heldBy = Math.round((letGo.tune.row.value - up2.tune.row.value) / STEP);
  let heldBack = letGo; for (let i = 0; i < heldBy; i++) heldBack = await flick(-1, 0);
  // while the panel is up the stick does not walk the body, and the trigger uses nothing
  const stoodStill = Math.hypot(up2.game.x - tn0.game.x, up2.game.z - tn0.game.z);
  // away with it, and walk: the new speed is the game's
  await both2(1); const tn3 = await until((s) => !s.tune.open, 1800, 1); await both2(0); await after(2);
  await stick('left', 0, -1); const wk0 = await after(20), wk1 = await after(30); await stick('left', 0, 0); await after(2);
  const newSpeed = Math.hypot(wk1.game.x - wk0.game.x, wk1.game.z - wk0.game.z) / ((wk1.step - wk0.step) / 60), overBody = Math.hypot(wk1.head.x - wk1.game.shownX, wk1.head.z - wk1.game.shownZ);
  // and back to what it was
  await both2(1); await until((s) => s.tune.open, 1800, 1); await both2(0); await after(2);
  await rowTo('Walk'); await flick(-1, 0); const dn2 = await flick(-1, 0);
  await both2(1); const tn4 = await until((s) => !s.tune.open, 1800, 1); await both2(0); await after(2);
  const backTo = await xr(() => window.__gameXR.rules.player.walk);
  check('the tuning panel comes up on A and B held together, and its numbers are the game\'s',
    !!pagePanel && tn0.tune.has && !tn0.tune.open && !oneOnly.tune.open && tn1.tune.open && tn2.tune.open && tn2.tune.shown && allThere && tnV.off < 20 && Math.abs(tnV.far - N.tune.far) < 0.25
      && sw0.tune.row?.kind === 'check' && sw0.tune.row.value === false && sw1.tune.row.value === true && sw2.tune.row.value === false
      && hs0.tune.row?.kind === 'check' && hs0.tune.row.label === pagePanel.checks[1] && hs0.tune.row.value === true && hs1.tune.row.value === false && hsF1 === false && hs2.tune.row.value === true && hsF2 === true
      && walkRow.tune.row?.label === 'Walk' && walkRow.tune.row.value === RULES.player.walk && up2.tune.row.value === RULES.player.walk + 0.5 && inForce.rules === RULES.player.walk + 0.5 && Number(inForce.field) === inForce.rules && inForce.log.at(-1) === inForce.rules
      && heldOpen.tune.open && heldOpen.tune.presses === 0 && heldBy >= 3 && heldBack.tune.row.value === up2.tune.row.value
      && stoodStill < 0.001 && !tn3.tune.open && Math.abs(newSpeed - (RULES.player.walk + 0.5)) < 0.01 && overBody < 0.001 && dn2.tune.row.value === RULES.player.walk && backTo === RULES.player.walk && !tn4.tune.open && !tn4.tune.shown,
    pagePanel ? `A alone, held ${oneOnly.step - tn0.step} steps: nothing; A and B held: the board came up, \"${tn2.tune.title}\", ${r(tnV.far, 2)} m away, ${r(tnV.off, 0)} degrees off the middle of the view; it has every row of the page's panel: ${allThere} (${pagePanel.labels.length} numbers, ${pagePanel.buttons.length} buttons, ${pagePanel.checks.length} switches); the page's own panel is still hidden: ${!pagePanel.shown}; it came up on the row \"${String(heldOpen.tune.row?.label).slice(0, 24)}\" with the left trigger already held: ${heldOpen.tune.presses} presses; `
      + `left stick down to \"${String(sw0.tune.row?.label).slice(0, 12)}...\": left trigger: ${sw0.tune.row?.value} -> ${sw1.tune.row?.value} -> ${sw2.tune.row?.value}; down to \"${hs0.tune.row?.label}\": left trigger: ${hs0.tune.row?.value} -> ${hs1.tune.row?.value} -> ${hs2.tune.row?.value}, \`stage.hide.turn\` in the numbers in force: ${hsF1} then ${hsF2}; down to \"${walkRow.tune.row?.label}\": ${walkRow.tune.row?.value}, stick right twice: ${up1.tune.row?.value}, ${up2.tune.row?.value}; the numbers in force: ${inForce.rules}; the stick then held to the right: ${heldBy} steps more without letting go (to ${letGo.tune.row?.value}, in ${heldUp.step - up2.step} steps of the game), and ${heldBy} flicks back: ${heldBack.tune.row?.value}; the page's field: ${inForce.field}; the night's log: ${JSON.stringify(inForce.log)}; `
      + `the body moved ${r(stoodStill * 1000, 2)} mm while the stick worked the panel; A and B held again: the board went; walking then: ${r(newSpeed, 3)} m/s, the head ${r(overBody * 1000, 2)} mm from over the body; set back: ${backTo} m/s`
      : 'the page has no tuning panel',
    'the presets are on the board but the check does not press them: a preset would put the wake times back and wake the creatures in the middle of the check.');
  out.tuning = { rows: tn2.tune.rows, labels: tn2.tune.labels };

  // ---- snap turn chosen in the headset (R102): the one row of the board that is the headset's own ----
  // A player in a headset cannot write ?xrturn=snap into the page's address. The row sets the same number the address sets.
  {
    const wasAt = await state();
    const snapLabel = tn2.tune.labels.find((l) => l.startsWith('Snap turn')) ?? '';
    const modeNow = () => xr(() => window.__gameXR.numbers.turn.mode);
    const logLines = () => xr(() => (window.__gameXR.log()?.changes ?? []).length);
    const rowUpTo = async (label) => { let t = await state(); for (let i = 0; i < 40 && t.tune.row?.label !== label; i++) t = await flick(0, -1); return t; };
    const onPage = await G(() => !!document.getElementById('tuning')?.textContent.includes('Snap turn'));
    const md0 = await modeNow(), log0 = await logLines();
    await both2(1); await until((s) => s.tune.open, 1800, 1); await both2(0); await after(2);
    const sr0 = await rowUpTo(snapLabel);
    // the right stick is already pushed when the switch is pressed: that push makes no snap of its own
    await stick('right', -1, 0); await after(1);
    const sr1 = await press('left', 'trigger'), md1 = await modeNow();
    const pu0 = await after(1), pu1 = await after(20);
    await stick('right', 0, 0); await after(1);
    await both2(1); await until((s) => !s.tune.open, 1800, 1); await both2(0); await after(2);
    const c0 = await after(1);
    await stick('right', -1, 0); const c1 = await after(20);       // held to the left: one step only
    await stick('right', 0, 0); await after(1);
    await stick('right', 1, 0); const c2 = await after(2);         // and one back to the right
    await stick('right', 0, 0); await after(1);
    // the board again: it comes up on the same row; pressed again, the turn is smooth again
    await both2(1); await until((s) => s.tune.open, 1800, 1); await both2(0);
    const sr2 = await after(2);
    await shot('snap-row');                                        // the board, put down anew in front of the head, with the row on
    const sr3 = await press('left', 'trigger'), md2 = await modeNow();
    await both2(1); const sr4 = await until((s) => !s.tune.open, 1800, 1); await both2(0); await after(2);
    await stick('right', 1, 0); const m0 = await after(2), m1 = await after(30);
    await stick('right', 0, 0); await after(1);
    const log1 = await logLines();
    const held = pu1.body.turned - pu0.body.turned, left1 = c1.body.turned - c0.body.turned, right1 = c2.body.turned - c1.body.turned;
    const rate2 = (m0.body.turned - m1.body.turned) / ((m1.step - m0.step) / 60);
    check('snap turn is chosen in the headset, on a row of the tuning board (R102)',
      !!snapLabel && md0 === 'smooth' && sr0.tune.row?.kind === 'check' && sr0.tune.row.label === snapLabel && sr0.tune.row.value === false && sr1.tune.row?.value === true && md1 === 'snap'
        && Math.abs(held) < 0.01 && Math.abs(left1 - N.turn.snap) < 0.01 && Math.abs(right1 + N.turn.snap) < 0.01
        && sr2.tune.row?.label === snapLabel && sr2.tune.row.value === true && sr3.tune.row?.value === false && md2 === 'smooth' && !sr4.tune.open && Math.abs(rate2 - N.turn.smooth) < 0.5
        && !onPage && log1 === log0,
      `the visit started with: ${md0}; the board has the row \"${snapLabel}\", ${sr0.tune.row?.value ? 'on' : 'off'}; left trigger: ${sr1.tune.row?.value ? 'on' : 'off'}, the way of turning in force: ${md1}; `
        + `the right stick was held to the left through that press: ${r(held, 3)} degrees more in ${pu1.step - pu0.step} steps (a push that was there before the switch makes no step); `
        + `board away, stick let go and held left for ${c1.step - c0.step} steps: ${r(left1, 3)} degrees (one step); let go and pushed right: ${r(right1, 3)} degrees; `
        + `the board again, on the same row: ${sr2.tune.row?.label === snapLabel}; left trigger: ${sr3.tune.row?.value ? 'on' : 'off'}, in force: ${md2}; stick full right: ${r(rate2, 2)} degrees a second over ${m1.step - m0.step} steps; `
        + `the row is on the page's own panel: ${onPage}; lines in the night's log for it: ${log1 - log0}`,
      'the row is the headset\'s own and no rule of the game. It holds until the page is loaded again: a visit starts with smooth turn unless the address says ?xrturn=snap. How a snap of 30 degrees feels is UNKNOWN: nobody on the build has a headset.');
    out.turn.chosen = { label: snapLabel, snap: left1, smoothAgain: rate2 };
    await place(wasAt.game.x, wasAt.game.z, wasAt.body.look);
  }

  // ---- the rough comfort options chosen in the headset: three more rows of the board that are the headset's own ----
  // The size of a snap, the speed of the smooth turn and the darkened edge could be set in the page's address alone
  // (?xrsnap= ?xrturnspeed= ?xredge=1), which a player in a headset cannot write. The rows set the same numbers.
  {
    const wasAt = await state();
    const L = { snapStep: 'Snap step, degrees', smooth: 'Smooth turn, degrees a second', edge: 'Darkened edge while a stick moves the view' };
    const snapLabel = () => state().then((s) => s.tune.labels.find((l) => l.startsWith('Snap turn')) ?? '');
    const num = () => xr(() => { const n = window.__gameXR.numbers; return { mode: n.turn.mode, snap: n.turn.snap, smooth: n.turn.smooth, edge: n.edge.on }; });
    const logLines = () => xr(() => (window.__gameXR.log()?.changes ?? []).length);
    // to a row by its words: up or down the board, whichever way it lies
    const toRow = async (label) => {
      let t = await state(); const want = t.tune.labels.indexOf(label), at = t.tune.labels.indexOf(t.tune.row?.label), dir = want < at ? -1 : 1;
      for (let i = 0; i < 80 && want >= 0 && t.tune.row?.label !== label; i++) t = await flick(0, dir);
      return t;
    };
    const boardUp = async () => { await both2(1); await until((s) => s.tune.open, 1800, 1); await both2(0); return after(2); };
    const boardAway = async () => { await both2(1); const t = await until((s) => !s.tune.open, 1800, 1); await both2(0); await after(2); return t; };
    const onPage = await G((ls) => ls.filter((l) => document.getElementById('tuning')?.textContent.includes(l)).length, Object.values(L));
    const n0 = await num(), log0 = await logLines();

    // the board: the smooth turn one step faster, the edge on
    const b0 = await boardUp(), has = Object.values(L).filter((l) => b0.tune.labels.includes(l)).length;
    const sm0 = await toRow(L.smooth), sm1 = await flick(1, 0), n1 = await num();
    const ed0 = await toRow(L.edge), ed1 = await press('left', 'trigger'), n2 = await num();
    await boardAway();
    const q0 = await after(1);                                     // at rest: the edge is clear
    await stick('right', 1, 0); const t0 = await after(2), t1 = await after(30);
    await shot('edge-on');                                         // the right stick held: the edge is dark, the middle clear
    await stick('right', 0, 0); const q1 = await after(20);        // let go: clear again
    await stick('left', 0, -1); const w1 = await after(20);        // walking darkens it as well
    await stick('left', 0, 0); const q2 = await after(20);
    const rateUp = (t0.body.turned - t1.body.turned) / ((t1.step - t0.step) / 60);

    // the board again: the edge off, the smooth turn back; snap turn on, one snap a step larger
    await boardUp();
    await toRow(L.edge); const ed2 = await press('left', 'trigger');
    await toRow(L.smooth); const sm2 = await flick(-1, 0);
    await toRow(await snapLabel()); const sn0 = await press('left', 'trigger');
    const ss0 = await toRow(L.snapStep), ss1 = await flick(1, 0), n3 = await num();
    await shot('comfort-rows');                                    // the board with the headset's own rows on it
    await boardAway();
    const c0 = await after(1);
    await stick('right', 1, 0); const c1 = await after(20);        // held to the right: one step, of the new size; the edge stays clear (it is off)
    await stick('right', 0, 0); await after(1);
    await stick('right', -1, 0); const c2 = await after(2);        // and one back to the left
    await stick('right', 0, 0); await after(1);
    const stepRight = c0.body.turned - c1.body.turned, stepLeft = c2.body.turned - c1.body.turned;

    // the board a third time: the snap's size down to the least the board sets and back to what the visit began with; smooth turn again
    await boardUp();
    await toRow(L.snapStep); const lo = []; for (let i = 0; i < 4; i++) lo.push((await flick(-1, 0)).tune.row?.value);
    const ss2 = await flick(1, 0);
    await toRow(await snapLabel()); const sn1 = await press('left', 'trigger');
    const end = await boardAway(), n4 = await num(), log1 = await logLines();
    await stick('right', 1, 0); const m0 = await after(2), m1 = await after(30);
    await stick('right', 0, 0); await after(1);
    const rateBack = (m0.body.turned - m1.body.turned) / ((m1.step - m0.step) / 60);
    const least = Math.min(...lo.filter(Number.isFinite));

    check('the size of a snap step is set in the headset, on a row of the tuning board',
      has === 3 && n0.snap === N.turn.snap && ss0.tune.row?.kind === 'number' && ss0.tune.row.label === L.snapStep && ss0.tune.row.value === n0.snap && ss1.tune.row?.value === n0.snap + 15 && n3.snap === n0.snap + 15 && n3.mode === 'snap'
        && Math.abs(stepRight - (n0.snap + 15)) < 0.01 && Math.abs(stepLeft - (n0.snap + 15)) < 0.01
        && lo.length === 4 && least === 15 && lo.at(-1) === 15 && ss2.tune.row?.value === n0.snap && n4.snap === n0.snap && n4.mode === n0.mode && !end.tune.open,
      `the board has the row \"${L.snapStep}\": ${ss0.tune.row?.value}; left stick to the right once: ${ss1.tune.row?.value}, in force: ${n3.snap} (the same number ?xrsnap= sets); snap turn on, board away, the right stick held right for ${c1.step - c0.step} steps: ${r(stepRight, 3)} degrees (one step); let go and pushed left: ${r(stepLeft, 3)} degrees back; `
        + `the board again, left stick to the left four times: ${lo.join(', ')} (15 is the least the board sets); to the right once: ${ss2.tune.row?.value}; at the end in force: ${n4.snap} degrees, ${n4.mode} turn`,
      'the row is the headset\'s own and no rule of the game: it is not on the page\'s panel and not in the night\'s log, and it holds until the page is loaded again. The board sets 15 to 90 degrees in steps of 15. Which size is comfortable is UNKNOWN: nobody on the build has a headset.');
    check('the speed of the smooth turn is set in the headset, on a row of the tuning board',
      n0.smooth === N.turn.smooth && sm0.tune.row?.kind === 'number' && sm0.tune.row.label === L.smooth && sm0.tune.row.value === n0.smooth && sm1.tune.row?.value === n0.smooth + 15 && n1.smooth === n0.smooth + 15
        && Math.abs(rateUp - (n0.smooth + 15)) < 0.5 && sm2.tune.row?.value === n0.smooth && n4.smooth === n0.smooth && Math.abs(rateBack - n0.smooth) < 0.5,
      `the board has the row \"${L.smooth}\": ${sm0.tune.row?.value}; left stick to the right once: ${sm1.tune.row?.value}, in force: ${n1.smooth} (the same number ?xrturnspeed= sets); board away, the right stick full right: ${r(rateUp, 2)} degrees a second over ${t1.step - t0.step} steps; `
        + `the board again, left stick to the left once: ${sm2.tune.row?.value}; at the end in force: ${n4.smooth}, the right stick full right: ${r(rateBack, 2)} degrees a second over ${m1.step - m0.step} steps`,
      'the headset\'s own row, as the one above. The board sets 30 to 180 degrees a second in steps of 15. Which speed is comfortable is UNKNOWN.');
    check('the darkened edge is switched on and off in the headset, on a row of the tuning board',
      n0.edge === false && ed0.tune.row?.kind === 'check' && ed0.tune.row.label === L.edge && ed0.tune.row.value === false && ed1.tune.row?.value === true && n2.edge === true
        && q0.veil.edge === 0 && t1.veil.edge === 1 && q1.veil.edge === 0 && w1.veil.edge === 1 && q2.veil.edge === 0
        && ed2.tune.row?.value === false && c1.veil.edge === 0 && n4.edge === false && onPage === 0 && log1 === log0,
      `the visit started with the edge ${n0.edge ? 'on' : 'off'}; the board has the row \"${L.edge}\", ${ed0.tune.row?.value ? 'on' : 'off'}; left trigger: ${ed1.tune.row?.value ? 'on' : 'off'}, in force: ${n2.edge} (the same switch ?xredge=1 sets); board away, the sticks at rest: the edge is ${r(q0.veil.edge, 2)} dark (0 clear, 1 black); `
        + `the right stick held for ${t1.step - t0.step + 2} steps: ${r(t1.veil.edge, 2)}; let go, ${q1.step - t1.step} steps on: ${r(q1.veil.edge, 2)}; the left stick held forward for ${w1.step - q1.step} steps: ${r(w1.veil.edge, 2)}; let go: ${r(q2.veil.edge, 2)}; `
        + `the board again, left trigger: ${ed2.tune.row?.value ? 'on' : 'off'}; a snap turn after that: ${r(c1.veil.edge, 2)}; at the end in force: ${n4.edge}; of the three rows on the page's own panel: ${onPage}; lines in the night's log for the three: ${log1 - log0}`,
      `the headset's own row, as the two above. The edge leaves the middle ${Math.round(N.edge.open * 100)} of 100 of the view (up and down) clear and takes ${N.edge.time} s to darken and to clear. A visit starts with it off. Whether it helps is UNKNOWN: nobody on the build has a headset.`);
    out.comfort = { snap: stepRight, smooth: rateUp, edge: t1.veil.edge };

    // ---- one short buzz in the left controller as the left hand comes within reach of a thing; a row of the board switches it off ----
    // The hand lights a little when it can take or use something; a hand that is being looked away from does not show that.
    // The buzz says it to the hand itself. It is asked of the controller's own gamepad and decides nothing.
    {
      const BZ = 'Buzz in the left hand when it reaches a thing';
      const bz = async () => { const t = await after(2); return { ...t.hands.buzz, near: t.hands.near?.kind ?? null, step: t.step }; };
      let z = null;
      for (const sw of things.switches.slice(0, 6)) {
        const s = await standFor('switch', sw.i, sw.node, sw.x, sw.z); if (!s) continue;
        await handOut(s, sw.x, sw.z); const a0 = await bz();              // out of reach
        await handOn(s, sw.x, sw.z); const a1 = await bz();               // it comes within reach: one buzz
        await after(60); const a2 = await bz();                           // it stays there: no more
        await handOut(s, sw.x, sw.z); const a3 = await bz();
        await handOn(s, sw.x, sw.z); const a4 = await bz();               // it comes back: one more
        await handOut(s, sw.x, sw.z); await after(2);
        const up = await boardUp(), has = up.tune.labels.includes(BZ), r0 = await toRow(BZ), r1 = await press('left', 'trigger');
        await boardAway();
        const off = await xr(() => window.__gameXR.numbers.buzz.on);
        await handOn(s, sw.x, sw.z); const a5 = await bz();               // switched off: none, and the hand is still in reach
        await handOut(s, sw.x, sw.z); await after(2);
        await boardUp(); await toRow(BZ); const r2 = await press('left', 'trigger'); await boardAway();
        const on = await xr(() => window.__gameXR.numbers.buzz.on);
        z = { room: sw.room, a0, a1, a2, a3, a4, a5, has, r0: r0.tune.row, r1: r1.tune.row, r2: r2.tune.row, off, on };
        break;
      }
      out.buzz = z;
      const d = (p, q) => q.asked - p.asked, can = z ? z.a4.can : 0;
      check('the left controller buzzes once as the left hand comes within reach of a thing, and a row of the tuning board switches it off',
        !!z && z.has && z.a0.near === null && z.a1.near === 'switch' && d(z.a0, z.a1) === 1 && d(z.a1, z.a2) === 0 && z.a3.near === null && d(z.a2, z.a3) === 0 && z.a4.near === 'switch' && d(z.a3, z.a4) === 1
          && z.r0?.kind === 'check' && z.r0.label === BZ && z.r0.value === true && z.r1?.value === false && z.off === false && z.a5.near === 'switch' && d(z.a4, z.a5) === 0 && z.r2?.value === true && z.on === true
          && z.a5.refused === z.a0.refused && (can > 0 ? z.a5.given - z.a0.given === 2 && z.a5.none === z.a0.none : z.a5.none - z.a0.none === 2 && z.a5.given === z.a0.given),
        z ? `at the light switch of ${z.room}, the left hand ${r(N.hand.reach + 0.3, 2)} m from it: not in reach; brought to it: in reach, ${d(z.a0, z.a1)} buzz asked of the left controller; held there ${z.a2.step - z.a1.step} steps more: ${d(z.a1, z.a2)} more; taken away and brought back: ${d(z.a3, z.a4)} more; `
          + `the board has the row \"${BZ}\": ${z.has}, ${z.r0?.value ? 'on' : 'off'}; left trigger: ${z.r1?.value ? 'on' : 'off'}, in force: ${z.off}; the hand brought to the switch again: in reach, ${d(z.a4, z.a5)} asked; the row pressed again: ${z.r2?.value ? 'on' : 'off'}, in force: ${z.on}; `
          + `the left controller has ${can} ${can === 1 ? 'thing' : 'things'} to buzz with; of the 2 asked it took ${z.a5.given - z.a0.given}, had nothing to buzz with for ${z.a5.none - z.a0.none} and said no to ${z.a5.refused - z.a0.refused}`
          : 'no light switch could be stood at',
        `one buzz of ${N.buzz.time} ms at ${N.buzz.strength} of the controller's most, at the picture the hand comes within reach (the same picture at which the drawn hand lights); none while it stays. `
          + `A controller with nothing to buzz with is asked nothing and this line holds all the same. The row is the headset's own, as the three above: a visit starts with the buzz on (?xrbuzz=0 starts it off). `
          + `The emulated controller only says that it was asked: whether the buzz is felt in a Quest 3's controller, and whether it is too weak or too much, is UNKNOWN: nobody on the build has a headset.`);
    }
    await place(wasAt.game.x, wasAt.game.z, wasAt.body.look);
  }

  // no teleport: nothing but the sticks, the head and the catch moves the view. Left alone, it does not move.
  await headTo(0, 1.7, 0); await after(2);
  const rest0 = await after(1), rest1 = await after(60);
  const restM = Math.hypot(rest1.head.x - rest0.head.x, rest1.head.y - rest0.head.y, rest1.head.z - rest0.head.z);
  check('left alone, nothing moves the view', restM < 1e-6 && rest1.head.yaw === rest0.head.yaw && rest1.head.pitch === rest0.head.pitch && rest1.head.roll === 0, `the head moved ${r(restM * 1000, 4)} mm and turned ${r(rest1.head.yaw - rest0.head.yaw, 4)} degrees in ${rest1.step - rest0.step} steps with the sticks at rest; roll ${rest1.head.roll}`);

  // ---- out of VR in the middle of the night, and back in ----
  const before = await state(), rulesBefore = await xr(() => window.__game.night().step);
  await xr(() => window.__gameXR.leave());
  await page.waitForFunction(() => !window.__gameXR.state().presenting, null, { timeout: T(120000) }).catch(() => {});
  const after0 = await state();
  const waited = await page.evaluate(async () => {
    const first = __game.clock();
    for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame);
    return { first, last: __game.clock(), dialog: document.querySelector('#shift-pause')?.open, sound: __gameXR.state().seen.resting };
  });
  check('after a VR exit the night waits for the player', waited.dialog && waited.sound && after0.paused &&
    waited.last.paused && waited.first.steps === waited.last.steps && waited.last.pictures > waited.first.pictures,
    `step ${waited.first.steps} -> ${waited.last.steps} across ${waited.last.pictures - waited.first.pictures} browser frames`);
  await page.click('#resume-desktop', { timeout: T(120000) });
  const later = await after(30), pg = await G(() => window.__game.screen());
  const carried = Math.hypot(later.game.x - before.game.x, later.game.z - before.game.z);
  check('choosing desktop gives the flat game back', !pg.pause && pg.start !== WORDS.start && after0.presenting === false && later.step > after0.step && later.phase === 'night' && later.source === 'keyboard and mouse' && later.tier === flat.tier && later.canvas.width === flat.canvas.width && later.canvas.height === flat.canvas.height && carried < 0.001 && pg.phase === 'night' && !later.hands.tabletOnHand,
    `presenting ${after0.presenting}; the night goes on flat (step ${after0.step} -> ${later.step}, the game is at: ${later.phase}); the body is driven by: ${later.source}; setting ${before.tier} -> ${later.tier}; canvas ${before.canvas.width}x${before.canvas.height} -> ${later.canvas.width}x${later.canvas.height} (was ${flat.canvas.width}x${flat.canvas.height}); the body stands ${r(carried * 1000, 2)} mm from where it stood in VR; the tablet is back before the eyes: ${!later.hands.tabletOnHand}`);
  // the flat night holds the mouse, as it does in any flat night (src/game/input.js): Esc lets it go, and so does the check
  const held = await xr(() => { const h = !!document.pointerLockElement; document.exitPointerLock?.(); return h; });
  await page.waitForFunction(() => !document.pointerLockElement, null, { timeout: T(120000) }).catch(() => {});
  await page.click('#enter-vr', { timeout: T(120000) }).catch(() => {});
  await page.waitForFunction(() => window.__gameXR.state().presenting, null, { timeout: T(120000) }).catch(() => {});
  const back = await after(30), backOn = Math.hypot(back.head.x - back.game.shownX, back.head.z - back.game.shownZ);
  const sync2 = await syncTo(rulesBefore + SYNC);
  check('back into VR in the middle of the night', back.presenting && back.phase === 'night' && back.source === 'VR sticks and hands' && backOn < 0.001 && turnApart(back.head.yaw, back.game.yaw) < 0.01 && Math.hypot(back.game.x - before.game.x, back.game.z - before.game.z) < 0.001,
    `presenting ${back.presenting}; the game is at: ${back.phase}; the body is driven by: ${back.source}; the head stands ${r(backOn * 1000, 3)} mm from over the body and looks ${r(turnApart(back.head.yaw, back.game.yaw), 3)} degrees from the way the body faces (head ${r(back.head.yaw, 2)}, body ${r(back.game.yaw, 2)}, rig ${r(back.rig.yaw, 2)}; before leaving: head ${r(before.head.yaw, 2)}, body ${r(before.game.yaw, 2)}); the body has not moved (${r(Math.hypot(back.game.x - before.game.x, back.game.z - before.game.z) * 1000, 2)} mm)`, `${held ? 'the flat night held the mouse, as any flat night does; the check let it go as Esc does, then clicked Enter VR' : 'by a click on Enter VR'}; the flat night went by the clock on the wall; ${synced(sync2, `${(sync2.to - rulesBefore) / 4} s of the night after it left VR`)}`);

  // ---- the Statue and the beam in the hand (R27, end to end) ----
  // The check wakes the Statue only, stands the body a few metres from it with a clear line and the head looking at it, and
  // moves nothing but the right hand: on it, away from it, on it again. The rules answer.
  const statueOf = async () => (await G(() => window.__game.night())).creatures[0];
  const clear = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.05); for (let k = 0; k <= n; k++) if (solid(x0 + ((x1 - x0) * k) / n, z0 + ((z1 - z0) * k) / n)) return false; return true; };
  const RP = RIGHT_REST;
  // point the right hand at a place of the map (at chest height), or `by` degrees to the side of it
  const rightAt = async (tx, tz, by = 0) => {
    const st = await state(), [lx, lz] = local(st, tx, tz), d = [lx - RP[0], 1.2 - st.rig.y - RP[1], lz - RP[2]], l = Math.hypot(...d);
    const y = rad(degOf(Math.atan2(-d[0], -d[2])) + by) / 2, p = Math.asin(d[1] / l) / 2;
    await xr(([P, y, p]) => { const c = window.__headset.controllers.right; c.position.set(...P); c.quaternion.set(Math.cos(y) * Math.sin(p), Math.sin(y) * Math.cos(p), -Math.sin(y) * Math.sin(p), Math.cos(y) * Math.cos(p)); }, [RP, y, p]);
  };
  let sta = null;
  const rulesStatue = RULES.statue.chase;
  {
    const S0 = await statueOf(), tried = [];
    let stood = null;
    for (const d of [12, 11, 9, 7]) for (let k = 0; k < 16 && !stood; k++) {
      const px = S0.x + Math.cos((k * Math.PI) / 8) * d, pz = S0.z + Math.sin((k * Math.PI) / 8) * d;
      if (!ok(px, pz) || !clear(px, pz, S0.x, S0.z)) continue;
      await headTo(0, 1.7, 0);
      if (await place(px, pz, lookAt(px, pz, S0.x, S0.z))) stood = { x: px, z: pz, far: d }; else tried.push([r(px, 1), r(pz, 1)]);
    }
    if (stood) {
      const far = (c, st) => Math.hypot(c.x - st.game.x, c.z - st.game.z);
      // how far the beam the game is given points from a place of the map, in degrees
      const aimOff = (st, tx, tz) => { const b = st.intent.beam; if (!b) return 999; const d = [tx - b.from[0], 1.2 - b.from[1], tz - b.from[2]], l = Math.hypot(...d); return degOf(Math.acos(Math.max(-1, Math.min(1, (b.dir[0] * d[0] + b.dir[1] * d[1] + b.dir[2] * d[2]) / l)))); };
      // the body is placed and the pictures have caught up before the hand is pointed: the hand is pointed from where the rig really is
      await after(3);
      let aim0 = 999; for (let k = 0; k < 3 && aim0 > 1; k++) { await rightAt(S0.x, S0.z); aim0 = aimOff(await after(3), S0.x, S0.z); }
      const torchOn = (await state()).game.torch;
      await xr(() => window.__gameXR.wake(0));
      // it wakes, takes its few seconds over it (the rules' `wakeTell`), and then its own step says whether a light is on it
      let c = await statueOf(), waited = 0; for (let k = 0; k < 120 && !(c.awake && (c.lit || c.mode !== 'patrol')); k++) { waited = (await after(10)).step; c = await statueOf(); }
      // on it: three looks, a second of the night apart
      const on = []; for (let k = 0; k < 3; k++) { const st = await after(60); c = await statueOf(); on.push({ lit: c.lit, mode: c.mode, x: c.x, z: c.z, far: far(c, st), step: st.step, phase: st.phase }); }
      const nightNow = await G(() => window.__game.night());
      // the head turned away from it, the hand still on it: the beam is the hand's, not the view's
      const turned = [];
      for (const by of [60, 90, 120]) {
        await headTo(0, 1.7, 0, by); const t0 = await after(3), c0 = await statueOf(), t1 = await after(60); c = await statueOf();
        const hy = rad(t1.head.yaw), hp = rad(t1.head.pitch), fw = [-Math.sin(hy) * Math.cos(hp), Math.sin(hp), -Math.cos(hy) * Math.cos(hp)], b = t1.intent.beam;
        turned.push({ by, lit: c0.lit && c.lit, moved: Math.hypot(c.x - c0.x, c.z - c0.z), steps: t1.step - t0.step, phase: t1.phase, aim: aimOff(t1, c.x, c.z),
          fromView: b ? degOf(Math.acos(Math.max(-1, Math.min(1, b.dir[0] * fw[0] + b.dir[1] * fw[1] + b.dir[2] * fw[2])))) : 999, bodyFrom: turnApart(t1.game.yaw, lookAt(stood.x, stood.z, c.x, c.z)) });
      }
      await headTo(0, 1.7, 0); await after(3);
      // away from it, then on it again. The whole of this is done in the page, a step at a time, so that the hand is back on the Statue
      // at the next picture after it has come a metre. The emulator's pictures can be two seconds of the night apart here, which is why
      // the Statue walks 0.8 m/s in the check's night and the body stands 12 m from it if the hall lets it.
      const run = await xr(async ([RP, tall]) => {
        const X = window.__gameXR, hand = window.__headset.controllers.right, rad = Math.PI / 180;
        const statue = () => window.__game.night().creatures[0];
        const point = (st, tx, tz, by) => {
          const ry = st.rig.yaw * rad, cs = Math.cos(ry), sn = Math.sin(ry), dx = tx - st.rig.x, dz = tz - st.rig.z, lx = cs * dx - sn * dz, lz = sn * dx + cs * dz;
          const d = [lx - RP[0], tall - st.rig.y - RP[1], lz - RP[2]], l = Math.hypot(...d), y = (Math.atan2(-d[0], -d[2]) + by * rad) / 2, p = Math.asin(d[1] / l) / 2;
          hand.position.set(...RP); hand.quaternion.set(Math.cos(y) * Math.sin(p), Math.sin(y) * Math.cos(p), -Math.sin(y) * Math.sin(p), Math.cos(y) * Math.cos(p));
        };
        const look = (st, c) => ({ step: st.step, phase: st.phase, lit: c.lit, mode: c.mode, x: c.x, z: c.z, far: Math.hypot(c.x - st.game.x, c.z - st.game.z), head: st.head.yaw });
        let st = X.state(), c = statue(); const from = look(st, c), off = [], again = [];
        point(st, c.x, c.z, 180);
        for (let k = 0; k < 1500; k++) { st = await X.after(1); c = statue(); off.push(look(st, c)); if (from.far - off.at(-1).far >= 1 || off.at(-1).far < 3.5 || st.phase !== 'night') break; }
        point(st, c.x, c.z, 0);
        let litAt = -1;
        for (let k = 0; k < 600; k++) { st = await X.after(1); c = statue(); again.push(look(st, c)); if (litAt < 0 && c.lit) litAt = again.length - 1; if (st.phase !== 'night' || (litAt >= 0 && again.at(-1).step - again[litAt].step >= 120)) break; if (litAt < 0) point(st, c.x, c.z, 0); }
        return { from, off, again, litAt };
      }, [RP, 1.2]);
      const offLast = run.off.at(-1), stoodAt = run.litAt >= 0 ? run.again[run.litAt] : null, last = run.again.at(-1);
      sta = { stood, torchOn, aim0, waited, turned, room: S0.room, roomLit: nightNow.lit.includes(S0.room), flashlight: nightNow.player.flashlight, on, from: run.from, offLast, stoodAt, last,
        offLooks: run.off.length, offDark: run.off.filter((q) => !q.lit).length, againLooks: run.again.length, phases: [...new Set([...run.off, ...run.again].map((q) => q.phase))],
        stillOn: Math.hypot(on.at(-1).x - on[0].x, on.at(-1).z - on[0].z), came: run.from.far - offLast.far, headStill: Math.max(...[...run.off, ...run.again].map((q) => turnApart(q.head, run.from.head))),
        stopIn: stoodAt ? stoodAt.step - offLast.step : -1, ranOn: stoodAt ? Math.hypot(stoodAt.x - offLast.x, stoodAt.z - offLast.z) : -1, stillAgain: stoodAt ? Math.hypot(last.x - stoodAt.x, last.z - stoodAt.z) : -1, stoodFor: stoodAt ? last.step - stoodAt.step : 0 };
    } else sta = { stood: null, tried, statue: S0 };
  }
  out.statue = sta;
  check('the Statue stands still while the hand\'s beam is on it, and comes when the hand points away (R27)', !!sta?.stood && sta.torchOn && sta.flashlight && !sta.roomLit && sta.aim0 < 1 && sta.on.every((q) => q.lit && q.phase === 'night') && sta.stillOn < 0.01 && sta.turned.every((q) => q.lit && q.moved < 0.01 && q.aim < 1 && q.phase === 'night' && Math.abs(q.bodyFrom - q.by) < 1)
    && sta.offDark >= 1 && sta.came >= 1 && !!sta.stoodAt && sta.stillAgain < 0.01 && sta.stoodFor >= 120 && sta.last.lit && sta.last.far > 1 && sta.phases.length === 1 && sta.phases[0] === 'night' && sta.headStill < 0.01,
    sta?.stood ? `the body stood ${r(sta.on[0]?.far, 2)} m from the Statue (${sta.room}, room light on: ${sta.roomLit}), the head looking at it, the flashlight on; the right hand pointed at it (the beam the game was given ${r(sta.aim0, 2)} degrees off it): the rules said lit ${sta.on.map((q) => q.lit).join(', ')} over ${sta.on.at(-1).step - sta.on[0].step + 60} steps and it moved ${r(sta.stillOn, 3)} m; the head, and the body with it, turned ${sta.turned.map((q) => q.by).join(', ')} degrees away from it with the hand still on it (the beam ${sta.turned.map((q) => r(q.fromView, 1)).join(', ')} degrees from the way the head looked): lit ${sta.turned.map((q) => q.lit).join(', ')}, it moved ${sta.turned.map((q) => r(q.moved, 3)).join(', ')} m in ${sta.turned.map((q) => q.steps).join(', ')} steps; the head back on it; `
      + `the hand pointed behind the player: lit ${sta.offLast.lit}, the Statue \"${sta.offLast.mode}\", and it came ${r(sta.came, 2)} m nearer in ${sta.offLast.step - sta.from.step} steps (to ${r(sta.offLast.far, 2)} m); the hand on it again: `
      + (sta.stoodAt ? `lit after ${sta.stopIn} steps (it ran on ${r(sta.ranOn, 2)} m in them), then it stood ${r(sta.last.far, 2)} m away and moved ${r(sta.stillAgain, 3)} m in ${sta.stoodFor} steps; ` : 'the rules never said lit; ')
      + `the head turned ${r(sta.headStill, 3)} degrees through all of it; the game was at: ${sta.phases.join(', ')}`
      : `no place with a clear line to the Statue could be stood at (it was at ${sta?.statue ? r(sta.statue.x, 1) + ', ' + r(sta.statue.z, 1) : '?'})`,
    `only the right hand moved between the three: before night-06 the rules tested the way the body faces, which here is the way the head looks, and the Statue would have stood still throughout. While the hand was away and back the looks were taken in the page, one each picture, so that the hand was back on it at the next picture after it had come a metre. For the check's night the Statue walks ${STATUE_SLOW} m/s, not its own ${rulesStatue} m/s (this page only; config/rules.json is not touched): a picture of the check is ${PER} ${PER === 1 ? 'step' : 'steps'} of the night, and at its own speed it comes too far between two of them`);

  // ---- the catch ----
  // The check wakes the creatures and stands the body by one with the flashlight off and the head turned well away.
  // From here to the end of this page the night is not held: the catch, the black after it, the title and the short night to 6 AM go
  // by the clock on the wall, as they do for a player, with the pictures drawn between two steps as a player sees them. The long
  // night cannot run out under them, and the last of them is a night of its own.
  // The creature is held in the face for as long as the check needs, at any picture rate: it comes over 40 s instead of
  // 1.2 s (the rules' own way of coming, slower), and once it has come the check pushes the end of the catch out ahead of
  // itself at every look, until it has read a picture of it with the head turned three ways. Then it lets the catch end.
  const FACE = 40, WANT = 3;
  mustBe = null;                                                 // from here the night ends because the check asks it to
  const freed = track(await xr(() => window.__gameXR.hold(false)));
  out.hold.untilStep = freed.step; out.hold.after = 'the catch, the black and title after it and the night to 6 AM go by the clock on the wall';
  await xr((f) => { window.__gameXR.rules.stage.catch.face = f; return window.__gameXR.wake(); }, FACE);
  await press('right', 'trigger');                               // flashlight off
  await headTo(0, 1.6, 0, 100, -15);
  let cst = await after(30), tries = 0;
  while (cst.phase === 'night' && tries < 60) {
    const cs = (await G(() => window.__game.night())).creatures.filter((c) => c.awake);
    if (cs.length) {
      const c = cs.sort((p, q) => Math.hypot(p.x - cst.game.x, p.z - cst.game.z) - Math.hypot(q.x - cst.game.x, q.z - cst.game.z))[0];
      if (Math.hypot(c.x - cst.game.x, c.z - cst.game.z) > 1.5) {
        let stoodBy = false;
        for (const d of [0.9, 1.2, 1.5]) for (let k = 0; k < 8 && !stoodBy; k++) { const px = c.x + Math.cos((k * Math.PI) / 4) * d, pz = c.z + Math.sin((k * Math.PI) / 4) * d; if (ok(px, pz)) stoodBy = !!(await place(px, pz, lookAt(px, pz, c.x, c.z) + 100)); }
      }
    }
    cst = await after(20); tries++;
  }
  const slowest = Math.max(C.lunge, C.gutter), comeSteps = Math.round((C.turn / 2 + FACE * slowest) * 60) + 6;
  // it has come when the catch is `comeSteps` old. From then on the end is kept ahead: the creature stays where it is
  // as long as the time it took to come is no more than the catch is old, so `face` may grow with the catch's age.
  const holdOn = () => xr(([slow, turn]) => { const c = window.__gameXR.rules.stage.catch, k = window.__gameXR.state().catch; if (k) c.face = Math.max(c.face, (0.95 * (k.steps / 60 - turn / 2)) / slow); return c.face; }, [slowest, C.turn]);
  while (cst.phase === 'caught' && cst.catch && cst.catch.steps < comeSteps) cst = await after(4);
  const faces = [], poses = [[0, 1.6, 0, 100, -15], [0, 1.7, 0, 170, 0], [0.1, 1.5, 0.1, -40, 20]];
  for (let k = 0; k < WANT && cst.phase === 'caught'; k++) {
    await holdOn();
    await headTo(...poses[k % poses.length]); cst = await after(1);
    if (cst.phase !== 'caught' || !cst.catch?.shown) break;
    const v = inView(cst, cst.catch.head);
    faces.push({ steps: cst.catch.steps, off: v.off, far: v.far, headYaw: cst.head.yaw, headPitch: cst.head.pitch, dark: cst.veil.dark });
    if (faces.length === 1) { await holdOn(); const ps = await shot('catch'); if (ps) cst = ps; }
  }
  const who = (await G(() => window.__game.nights()))?.at(-1);
  out.catch = { by: who?.caughtBy, faces };
  const facesOk = faces.length >= WANT && faces.every((f) => f.off < 12 && Math.abs(f.far - C.reach) < 0.12 && f.dark === 0);
  check('the catch: the creature is in the face wherever the player looks', !!who && who.reason === 'caught' && facesOk,
    who ? `caught by: ${who.caughtBy}; ${faces.length} pictures of it in the face were read (${WANT} wanted): ${faces.map((f) => `step ${f.steps} of the catch, head turned ${r(f.headYaw, 0)} and tipped ${r(f.headPitch, 0)} degrees: its head ${r(f.far, 2)} m from the eyes, ${r(f.off, 1)} degrees off the middle of the view`).join('; ')}` : `no catch came in ${tries} tries`,
    `the rules end it ${C.reach} m from the eyes; for the check it comes over ${FACE} s and stays until ${WANT} pictures are read, not ${C.face} s; the night is not held here or after: it goes by the clock on the wall, as it does for a player`);
  // now the catch may end: the face is over in a third of a second, and the black after it stays until a picture of it is read
  await xr(([turn]) => { const c = window.__gameXR.rules.stage.catch, k = window.__gameXR.state().catch; if (k) c.face = k.steps / 60 - turn + 0.3; c.black = 3600; }, [C.turn]);
  // black, then the title with the one line on how the night ended
  // Every picture from here on is read in the frame that drew it, with the state of that frame, until one is black
  // or the catch is over. (Reading the picture after the one whose state said "black" read a picture already coming up.)
  let blackPic = null;
  for (let k = 0; k < 600; k++) { const p = await probe(); track(p.state); if (p.state.phase !== 'caught') break; if (p.state.veil.dark >= 1) { blackPic = p; break; } }
  await xr((b) => { window.__gameXR.rules.stage.catch.black = b; }, C.black);                    // the black has been read: on to the title
  const title2 = await until((s) => s.phase === 'title' && s.words.screen === 'title' && s.veil.dark < 0.01, 900, 2);
  const pg2 = await G(() => window.__game.screen());
  await shot('ended');
  const offOf = (t) => (t.words.at.screen ? inView(t, [t.words.at.screen.x, t.words.at.screen.y, t.words.at.screen.z]) : { off: 999, far: 0 });
  const tvTipped = offOf(title2);
  // the head is still tipped up as it was in the catch; the board stands level in the world, so it is that much under the middle. Level the head.
  await headTo(0.1, 1.5, 0.1, -40, 0);
  const tv2 = offOf(await after(2));
  check('after the catch: black, then the title with the line on how the night ended', !!blackPic && Math.max(...blackPic.eyes.map((e) => e.mean)) < 0.5 && title2.phase === 'title' && title2.words.at.screen?.fits && pg2.last.startsWith('Night 1:') && title2.words.screenLines.includes(pg2.last) && tv2.off < 12,
    `${blackPic ? `black: darkness ${blackPic.state.veil.dark}, mean level ${r(Math.max(...blackPic.eyes.map((e) => e.mean)), 2)} of 255 in the picture drawn with it` : 'no black picture was read'}; then the title board, ${r(tvTipped.off, 1)} degrees off the middle of the view with the head still tipped 20 degrees up, ${r(tv2.off, 1)} degrees with the head level, with the line "${title2.words.screenLines.find((l) => l.startsWith('Night')) ?? ''}"`);

  // ---- a second night, short, to 6 AM: the closing words ----
  await xr(() => { const R = window.__gameXR.rules; R.night = 12; R.stage.catch.face = 1.2; });
  await headTo(0, 1.7, 0);
  await until((s) => s.counts.titleSteps >= 60 * N.words.startAfter + 2, 600);
  await button('left', 'trigger', 1); const night2 = await until((s) => s.phase === 'night', 600, 1); await button('left', 'trigger', 0);
  const dawn = await until((s) => s.phase === 'dawn' && s.words.screen === 'words', 12 * 60 + 1200, 4);
  const pg3 = await G(() => window.__game.screen());
  await shot('dawn');
  const dawnOn = dawn.view ? Math.hypot(dawn.head.x - dawn.view.x, dawn.head.z - dawn.view.z) : 99;
  const title3 = await until((s) => s.phase === 'title' && s.words.screen === 'title', 1200, 4), pg4 = await G(() => window.__game.screen());
  check('a night to 6 AM: the closing words, then the title with its line', night2.phase === 'night' && dawn.phase === 'dawn' && pg3.words.startsWith('6 AM') && dawn.words.screenLines[0] === pg3.words && dawnOn < 0.001 && title3.phase === 'title' && pg4.last.startsWith('Night 2:') && title3.words.screenLines.includes(pg4.last),
    `a night of 12 s for the check, started with the left trigger; at its end the game is at: ${dawn.phase}; the board said "${dawn.words.screenLines[0] ?? ''}"; the head stood ${r(dawnOn * 1000, 2)} mm from the place the game looks at the front doors from; then the title with the line "${title3.words.screenLines.find((l) => l.startsWith('Night')) ?? ''}"`,
    'the length of the night is changed for this page only');

  }   // (R197) the end of part 1's block

  // (R197) The catches measured and the lines that stand on them: part 2 of 3. Left out by part 1.
  if (PART !== 1) {
  // ---- the catch, measured (R79): how much of each eye each creature's stand-in fills ----
  // Three nights of their own, one for each creature, at the rules' own speed of a catch (not the slow one of the line above).
  // These are held, so that each instant can be drawn three times: with the stand-in, with the game's flashlight left out (the door
  // lightOut; what the flashlight lights on its head), and with the stand-in left out of the picture (the game's
  // own parts put on a layer no eye draws, the door leaveOut of src/xr/index.js; its lights stay). The measure is the hand-play checker's (tools/play-lib.mjs differ): the picture in squares of 4
  // pixels a side, and a square counts when its mean brightness differs by more than 8 of 255 between the two. Each eye apart.
  // The share itself is said, not judged (the bar of R79 is not this check's). Judged (the lead, Dec 12, 2:25 AM MT): that the head ends
  // at most 0.5 m from the eyes and within 5 degrees of the middle of the view, and that the light is on the head.
  // One instant of the catch, the whole of it inside the page so that no picture goes by between its parts: a picture with the
  // stand-in, one with the flashlight left out, one without the stand-in (two when the noise is asked for), the two compared eye by eye, the stand-in put back, then `more` steps.
  const instant = async (i, more, noise) => {
    const got = await xr(async ([i, more, noise]) => {
      const X = window.__gameXR, CELL = 4;
      const grid = async () => {
        const p = await X.picture('image/png'); const im = new Image(); im.src = p.url; await im.decode();
        const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
        const w = Math.floor(im.width / 2), h = im.height, W = Math.floor(w / CELL), H = Math.floor(h / CELL);
        return { state: p.state, eyes: [0, 1].map((e) => {
          const d = g.getImageData(e * w, 0, w, h).data, v = new Float64Array(W * H);
          for (let y = 0; y < H * CELL; y++) for (let x = 0; x < W * CELL; x++) { const k = (y * w + x) * 4; v[Math.floor(y / CELL) * W + Math.floor(x / CELL)] += (0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]) / (CELL * CELL); }
          return { v, w, h };
        }) };
      };
      // for each eye: the share of the squares that differ by more than 8 of 255 (the hand-play checker's measure) and their mean brightness
      // in the first picture; and the share that differ at all (by more than 1 of 255), which is nearer to the stand-in's outline where it is dark
      const apart = (P, Q) => P.map((A, e) => { const B = Q[e]; let n = 0, s = 0, any = 0; for (let k = 0; k < A.v.length; k++) { const d = Math.abs(A.v[k] - B.v[k]); if (d > 1) any++; if (d > 8) { n++; s += A.v[k]; } } return { share: n / A.v.length, any: any / A.v.length, mean: n ? s / n : null, w: A.w, h: A.h }; });
      const withIt = await grid(), W = Math.floor(withIt.eyes[0].w / CELL), H = Math.floor(withIt.eyes[0].h / CELL), squares = X.headIn(i, W, H);
      const pnAt = X.partsNear?.(i) ?? null;
      X.lightOut(true); const dark = await grid(); X.lightOut(false);
      const parts = X.leaveOut(i, true), without = await grid(), again = noise ? await grid() : null;
      X.leaveOut(i, false);
      // The light on the head, the hand-play checker's way kept to the head: the squares that show its head (the door headIn of
      // src/xr/index.js: the line from the eye through the square's middle meets the head), their mean brightness with the game's
      // flashlight and without it, and the share of them the flashlight makes brighter by more than 8 of 255.
      const headOf = withIt.eyes.map((A, e) => {
        const list = squares?.[e] ?? []; let sum = 0, sumDark = 0, lit = 0;
        for (const k of list) { sum += A.v[k]; sumDark += dark.eyes[e].v[k]; if (A.v[k] - dark.eyes[e].v[k] > 8) lit++; }
        const n = list.length; return { n, mean: n ? sum / n : null, lit: n ? lit / n : null, meanDark: n ? sumDark / n : null };
      });
      // then `more` steps, a picture for each (the hold is one step a picture through a catch), so that where its head is can be read at every step
      const brief = (q) => ({ steps: q.catch?.steps ?? -1, shown: !!q.catch?.shown, dark: q.veil.dark, head: q.head, to: q.catch?.head ?? null, pn: X.partsNear?.(i) ?? null });
      const was = { ...brief(withIt.state), pn: pnAt }, walk = []; let next = more > 0 ? null : await X.state();
      for (let k = 0; k < more; k++) { next = await X.after(1); walk.push(brief(next)); }
      return { walk, was, s1: withIt.state, stepWithout: without.state.step, stepDark: dark.state.step, lightOutThere: dark.state.torch?.on === false, headOf, parts, e: apart(withIt.eyes, without.eyes), noise: again ? Math.max(...apart(without.eyes, again.eyes).map((x) => x.share)) : null, noiseAny: again ? Math.max(...apart(without.eyes, again.eyes).map((x) => x.any)) : null, next };
    }, [i, more, noise]);
    track(got.next); return got;
  };
  // `n` steps of a catch, a picture for each, and where the two heads are at each
  const walkOn = async (n, i) => {
    const got = await xr(async ([n, i]) => {
      const X = window.__gameXR, walk = []; let next = null;
      for (let k = 0; k < n; k++) { next = await X.after(1); walk.push({ steps: next.catch?.steps ?? -1, shown: !!next.catch?.shown, dark: next.veil.dark, head: next.head, to: next.catch?.head ?? null, pn: X.partsNear?.(i) ?? null }); }
      return { walk, next };
    }, [n, i]);
    track(got.next); return got;
  };
  const WHO = ['statue', 'lamp', 'listener'], CALLED = ['Statue', 'Lamplighter', 'Listener'], fills = [];
  // where on the map a catch was (said, not judged; R96): the room, the nearest doorway and the nearest furniture of data/map.json
  const MAPC = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
  const whereIs = (x, z) => {
    const room = MAPC.rooms.find((q) => q.rects.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && z >= y0 && z <= y1));
    const door = MAPC.doors.map((d) => ({ d, far: Math.hypot(d.x - x, d.y - z) })).sort((a, b) => a.far - b.far)[0];
    const farOf = (q) => (q.shape === 'rect' ? Math.hypot(Math.max(q.x0 - x, 0, x - q.x1), Math.max(q.y0 - z, 0, z - q.y1)) : Math.max(0, Math.hypot(q.cx - x, q.cy - z) - q.r));
    const furn = MAPC.furn.map((q) => ({ q, far: farOf(q) })).sort((a, b) => a.far - b.far)[0];
    return { x, z, room: room?.name ?? null, door: door ? `${door.d.code} (${door.d.kind}, ${door.d.a} to ${door.d.b}, ${door.d.w} m wide)` : null, doorFar: door?.far ?? -1, furn: furn?.q.name ?? null, furnFar: furn?.far ?? -1 };
  };
  // (xr-18) A part stands on what the whole run has at that point (the lead, Dec 12, 9:10 PM MT). What the whole run has here
  // was read once in a whole run and in part 2, everything the emulator and the page hold, and set side by side (Dec 12): the
  // emulator differed in the right hand alone, which the first night leaves at RIGHT_REST, pointed at where the Statue stood
  // (a degree or two from straight ahead, and not the same in every run), and which part 2 had at the emulator's own place,
  // 0.25, 1.5, -0.4 m, where both eyes' pictures of a catch show it. So part 2 puts it at RIGHT_REST, straight ahead. The head,
  // the left hand and every button were the emulator's own again in the whole run, the body stood, the tablet was down, the
  // flashlight on and the tuning panel shut, as in part 2.
  // The nights before. The game numbers its nights and a night's seed goes by its number (src/game/game.js), so the catches,
  // nights 3 to 5 of the whole run, were nights 1 to 3 of part 2, and the Lamplighter and the Listener, which walk before
  // they catch, caught in other places: the Listener in the Workshop where the whole run has it in the Service corridor, and
  // filled 72 % of each eye there where the whole run reads 80 to 83 % (MEASURED Dec 12; part 2 run on a page whose seed was
  // two more caught where the whole run does, to the picture). So part 2 lets two nights go by first, each the 12 s night to
  // 6 AM that is the whole run's second night, and its catches are nights 3 to 5 with the whole run's seeds. Nothing is read
  // in those two nights; if one does not come to its title the line below says so and the catches are measured as they are.
  // What part 2 still cannot have: what happened in the whole run's first night (a catch by the Statue after some minutes;
  // part 2's is a night of 12 s), the counts of steps and pictures, and what the page keeps of things not shown (the
  // tablet's last place, the hiding shell's last size, the tuning panel's rows).
  // Both the whole run and part 2 read here what they begin with and say it in one line that is no check of the game and is
  // counted nowhere; the whole run says there if it has come to differ from what part 2 sets.
  const NIGHTS_BEFORE = 2, went0 = seen;
  if (PART === 2) {
    for (let k = 0; k < NIGHTS_BEFORE; k++) {
      await xr(() => { window.__gameXR.rules.night = 12; });
      await headTo(0, 1.7, 0);
      await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 2400, 10);
      await button('left', 'trigger', 1); const begun = await until((s) => s.phase === 'night', 600, 1); await button('left', 'trigger', 0);
      if (begun.phase !== 'night') break;
      await until((s) => s.phase === 'dawn' && s.words.screen === 'words', 12 * 60 + 1200, 4);
      const back = await until((s) => s.phase === 'title' && s.words.screen === 'title', 1200, 4);
      if (back.phase !== 'title') break;
    }
    await xr((P) => { const c = window.__headset.controllers.right; c.position.set(...P); c.quaternion.set(0, 0, 0, 1); }, RIGHT_REST); await after(2);
  }
  {
    const b = await xr(() => {
      const d = window.__headset, X = window.__gameXR, st = X.state(), v = (p) => [p.x, p.y, p.z], off = (q) => (2 * Math.acos(Math.min(1, Math.abs(q.w))) * 180) / Math.PI;
      const held = []; for (const h of ['left', 'right']) { const c = d.controllers[h];
        for (const id of ['trigger', 'squeeze', 'thumbstick', 'a-button', 'b-button', 'x-button', 'y-button', 'thumbrest']) { try { if (c.getButtonValue(id) > 0) held.push(`${h} ${id}`); } catch (e) { /* this hand has no such button */ } }
        try { const ax = c.getAxes('thumbstick'); if (ax && (ax.x || ax.y)) held.push(`${h} stick pushed`); } catch (e) { /* no stick */ } }
      return { head: v(d.position), headTurned: off(d.quaternion), left: v(d.controllers.left.position), leftTurned: off(d.controllers.left.quaternion), right: v(d.controllers.right.position), rightTurned: off(d.controllers.right.quaternion), held,
        crouched: !!st.body?.crouched || !!st.game?.crouch, eye: st.body?.eye ?? null, tablet: !!st.game?.tablet || !!st.hands?.tabletShown, flashlight: !!st.game?.torch, panel: !!st.tune?.open, hidden: !!st.hide?.on, phase: st.phase, night: window.__game.screen().night };
    });
    const WANT = { head: [0, 1.7, 0], left: [-0.25, 1.5, -0.4], right: RIGHT_REST }, far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), at = (p) => p.map((x) => r(x, 3)).join(', ');
    const differs = [];
    for (const k of ['head', 'left', 'right']) if (far(b[k], WANT[k]) > 0.001) differs.push(`the ${k === 'head' ? 'head' : k + ' hand'} is at ${at(b[k])} m and part 2 has it at ${at(WANT[k])} m`);
    if (b.headTurned > 0.01) differs.push(`the head is turned ${r(b.headTurned, 2)} degrees and part 2 has it straight`);
    if (b.leftTurned > 0.01) differs.push(`the left hand is turned ${r(b.leftTurned, 2)} degrees and part 2 has it straight`);
    if (b.held.length) differs.push(`held: ${b.held.join(', ')}, and part 2 holds nothing`);
    if (b.crouched) differs.push('the body is crouched and part 2 has it standing');
    if (b.tablet) differs.push('the tablet is up and part 2 has it down');
    if (!b.flashlight) differs.push('the flashlight is off and part 2 has it on');
    if (b.panel) differs.push('the tuning panel is open and part 2 has it shut');
    if (b.hidden) differs.push('the body is in a hiding spot and part 2 has it out');
    if (b.night !== NIGHTS_BEFORE) differs.push(`${b.night} ${b.night === 1 ? 'night has' : 'nights have'} gone before these and part 2 lets ${NIGHTS_BEFORE} go by`);
    if (b.phase !== 'title') differs.push(`the game is at: ${b.phase}, and part 2 begins at the title`);
    const wentBy = { pictures: seen.pictures - went0.pictures, steps: seen.step - went0.step }; if (PART === 2) mark = seen;      // part 2's two nights are counted here, not in its first line
    out.catchesBegin = { by: PART === 2 ? 'part 2' : 'the first night', ...b, differs, ...(PART === 2 ? { nightsLetGoBy: wentBy } : {}), note: 'not a check of the game: what the emulator and the page hold where the catches begin. Part 2 lets two nights of 12 s go by, so that its catches are nights 3 to 5 as the whole run\'s are, and puts the right hand where the first night leaves it; the turn of that hand is the first night\'s last aim at the Statue in the whole run and straight ahead in part 2' };
    console.log(`AS THE CATCHES BEGIN  ${PART === 2 ? `set by part 2 as the first night leaves it (${NIGHTS_BEFORE} nights of 12 s let go by to 6 AM, so that the catches are nights 3 to 5 as in the whole check; the right hand moved from the emulator\'s own 0.25, 1.5, -0.4 m; the rest is the emulator\'s own)` : 'left so by the first night'}: `
      + `the head at ${at(b.head)} m, turned ${r(b.headTurned, 2)} degrees; the left hand at ${at(b.left)} m; the right hand at ${at(b.right)} m, turned ${r(b.rightTurned, 2)} degrees from straight ahead; ${b.held.length ? 'held: ' + b.held.join(', ') : 'no button held'}; `
      + `${b.crouched ? 'crouched' : 'standing'} (the eyes ${r(b.eye, 2)} m up); the tablet ${b.tablet ? 'up' : 'down'}; the flashlight ${b.flashlight ? 'on' : 'off'}; the tuning panel ${b.panel ? 'open' : 'shut'}; ${b.night} ${b.night === 1 ? 'night has' : 'nights have'} gone before these`
      + (differs.length ? `. NOT as part 2 is meant to have it: ${differs.join('; ')}` : PART === 2 ? '' : '. As part 2 has it, but for the right hand\'s turn (straight ahead there)')
      + `  (not a check of the game, and counted nowhere)${PART === 2 ? `  [${wentBy.pictures} pictures, ${wentBy.steps} steps]` : ''}`);
  }
  await xr(([long, c, chase]) => { const R = window.__gameXR.rules; R.night = long; Object.assign(R.stage.catch, c); R.statue.chase = chase; }, [NIGHT_LONG, C, RULES.statue.chase]);
  for (const i of [0, 1, 2]) {
    const f = { who: WHO[i], tries: 0, series: [], walk: [], noise: null, by: null }; fills.push(f);
    await headTo(0, 1.7, 0);
    track(await xr(() => window.__gameXR.hold(true, 10)));
    await until((s) => s.phase === 'title' && s.counts.titleSteps >= 60 * N.words.startAfter + 2, 2400, 10);
    await button('left', 'trigger', 1); let cst = await until((s) => s.phase === 'night', 600, 10); await button('left', 'trigger', 0);
    if (cst.phase === 'night') {
      cst = await after(60);
      await xr((i) => window.__gameXR.wake(i), i);
      cst = await after(10);
      if (cst.game.torch !== (i !== 0)) cst = await press('right', 'trigger');        // off for the Statue, which does not come in the light; on for the other two
      f.torch = cst.game.torch;
      // it wakes when the rules let it: with the player within `wakeClear` metres it waits until the night is `wakeWait` seconds old,
      // and then takes `wakeTell` seconds over it. The check waits for that; it does not change those numbers.
      const creature = async () => (await G(() => window.__game.night())).creatures[i];
      let c = await creature(); const w0 = cst.step;
      // While it waits a picture is a second of the night (60 steps), so that the wait costs few pictures.
      track(await xr(() => window.__gameXR.hold(true, 60)));
      while (cst.phase === 'night' && !c?.awake && cst.step - w0 < 60 * (RULES.wakeWait + 10)) { cst = await after(60); c = await creature(); }
      if (c?.awake && cst.phase === 'night') cst = await after(60 * (RULES.wakeTell + 1));
      track(await xr(() => window.__gameXR.hold(true, 10)));
      f.awake = !!c?.awake; f.wokeAfter = cst.step - w0;
      // stand by it, looking at it; then a picture is two steps, until the catch has begun
      while (cst.phase === 'night' && f.awake && f.tries < 16) {
        c = await creature(); f.tries++;
        let stoodBy = Math.hypot(c.x - cst.game.x, c.z - cst.game.z) <= 1.0;
        for (const d of [0.9, 1.2, 1.5]) for (let k = 0; k < 8 && !stoodBy; k++) { const px = c.x + Math.cos((k * Math.PI) / 4) * d, pz = c.z + Math.sin((k * Math.PI) / 4) * d; if (ok(px, pz)) stoodBy = !!(await place(px, pz, lookAt(px, pz, c.x, c.z))); }
        track(await xr(() => window.__gameXR.hold(true, 2)));
        if (i === 2) {                                           // the Listener only finds what it has just heard: the body runs to and fro beside it
          for (let k = 0; k < 12 && cst.phase === 'night'; k++) {
            await stick('left', 0, k % 2 ? 1 : -1); await button('left', 'thumbstick', 1); cst = await after(2); await button('left', 'thumbstick', 0);
            if (cst.phase === 'night') cst = await until((s) => s.phase !== 'night', 14, 2);
          }
          await stick('left', 0, 0);
        } else cst = await until((s) => s.phase !== 'night', 180, 2);
        if (cst.phase === 'night') track(await xr(() => window.__gameXR.hold(true, 10)));
      }
      // the catch: every fourth step of it drawn three times; between them a picture for each step, so that its head is read at every step
      const EVERY = 4;
      track(await xr(() => window.__gameXR.hold(true, 1)));
      const lungeEnd = Math.round((C.turn / 2 + C.face * (i === 0 ? C.gutter : C.lunge)) * 60) + 2;
      while (cst.phase === 'caught' && cst.catch && cst.veil.dark < 1 && f.series.length < 60) {
        const first = f.noise === null && (cst.catch.steps ?? 0) >= lungeEnd;             // the first instant after its lunge has ended: the noise, and the picture
        const g = await instant(i, first ? 0 : EVERY, first), s1 = g.s1, v = s1.catch ? inView(s1, s1.catch.head) : { far: -1, off: -1 };
        f.series.push({ steps: s1.catch?.steps ?? -1, shown: !!s1.catch?.shown, leftOut: g.parts > 0, oneStep: g.stepWithout === s1.step && g.stepDark === s1.step, lightOn: s1.torch?.on === true, lightOut: g.lightOutThere, head: g.headOf, aimOff: s1.torch && s1.catch ? between(s1.torch.pos, s1.torch.aim, s1.catch.head) : null, lightFrom: s1.torch ? Math.hypot(s1.torch.pos[0] - s1.head.x, s1.torch.pos[1] - s1.head.y, s1.torch.pos[2] - s1.head.z) : null, left: g.e[0].share, right: g.e[1].share, anyLeft: g.e[0].any, anyRight: g.e[1].any, meanLeft: g.e[0].mean, meanRight: g.e[1].mean, far: v.far, off: v.off, dark: s1.veil.dark, at: [s1.head.x, s1.head.z], look: s1.head.yaw });
        f.eye = [g.e[0].w, g.e[0].h]; cst = g.next; if (!f.walk.length) f.walk.push(g.was); f.walk.push(...g.walk);
        if (first) { f.noise = g.noise; f.noiseAny = g.noiseAny; f.shotAt = s1.catch?.steps ?? -1; await shot(`catch-${WHO[i]}`); const w = await walkOn(EVERY, i); f.walk.push(...w.walk); cst = w.next; }
      }
      track(await xr(() => window.__gameXR.hold(true, 10)));
      await until((s) => s.phase === 'title' && s.words.screen === 'title', 2400, 10);
      f.by = (await G(() => window.__game.nights()))?.at(-1)?.caughtBy ?? null;
    }
    const lit = f.series.filter((q) => q.shown && q.dark === 0), most = (k) => lit.reduce((m, q) => (q[k] > (m?.[k] ?? -1) ? q : m), null), mL = most('left'), mR = most('right');
    const lungeEnd = Math.round((C.turn / 2 + C.face * (i === 0 ? C.gutter : C.lunge)) * 60) + 2, come = lit.filter((q) => q.steps >= lungeEnd), end = come[0] ?? null;
    const pc = (v) => `${r(v * 100, 1)} %`, lv = (v) => (v === null ? 'none' : r(v, 1));
    // Over the whole lunge (the lead, Dec 12, 9:12 AM MT; said, not judged): the angle between where the head looks and the creature's
    // head at the start, the middle and the end of its lunge, read at those very steps of the catch (the game's own seconds:
    // the lunge begins half the turn in and lasts `face` times `lunge`, for the Statue `face` times `gutter`), and the most from there on.
    const L0 = Math.round((C.turn / 2) * 60), L1 = Math.ceil((C.turn / 2 + C.face * (i === 0 ? C.gutter : C.lunge)) * 60 - 1e-6), LM = Math.round((L0 + L1) / 2);
    const nears = f.walk.filter((w) => w.shown && w.dark === 0 && w.pn && w.steps >= 0).map((w) => ({ step: w.steps, eyes: w.pn }));
    const offs = f.walk.filter((w) => w.shown && w.dark === 0 && w.to && w.steps >= 0).map((w) => { const d = [w.to[0] - w.head.x, w.to[1] - w.head.y, w.to[2] - w.head.z];
      return { step: w.steps, ...inView({ head: w.head }, w.to), side: turnApart(w.head.yaw, degOf(Math.atan2(-d[0], -d[2]))), up: degOf(Math.atan2(d[1], Math.hypot(d[0], d[2]))) - w.head.pitch }; });
    const offAt = (n) => offs.find((q) => q.step === n) ?? null, mostOf = (list) => list.reduce((m, q) => (q.off > (m?.off ?? -1) ? q : m), null), leastOf = (list) => list.reduce((m, q) => (q.off < (m?.off ?? 999) ? q : m), null);
    const inLunge = offs.filter((q) => q.step >= L0 && q.step <= L1), stays = offs.filter((q) => q.step >= L1);
    f.lungeOff = { start: offAt(L0), middle: offAt(LM), end: offAt(L1), mostInLunge: mostOf(inLunge), mostAfter: mostOf(stays), leastAfter: leastOf(stays), read: offs.length, from: offs[0]?.step ?? -1, to: offs.at(-1)?.step ?? -1, over5After: stays.filter((q) => q.off > 5).length, after: stays.length };
    f.walk = offs.map((q) => [q.step, r(q.off, 2), r(q.far, 3), r(q.side, 2), r(q.up, 2)]);   // kept small in the report: step, degrees off, metres, degrees round from straight ahead, degrees up
    const og = (q) => (q ? `${r(q.off, 1)} degrees (${r(q.side, 1)} round from straight ahead and ${r(Math.abs(q.up), 1)} ${q.up >= 0 ? 'up' : 'down'}; step ${q.step}, its head ${r(q.far, 2)} m from the eyes)` : 'not read');
    // the light on the head: the first instant after the lunge has ended at which the game has its flashlight on
    const endLit = come.find((q) => q.lightOn && q.lightOut) ?? null, hd = (q, e) => (q?.head?.[e]?.n ? `${q.head[e].n} squares show its head, at a mean of ${lv(q.head[e].mean)} of 255 with the flashlight and ${lv(q.head[e].meanDark)} without, ${pc(q.head[e].lit)} of them brighter by more than 8` : 'no square shows its head');
    f.lightOnHead = endLit ? { step: endLit.steps, head: endLit.head, aimOff: endLit.aimOff, lightFrom: endLit.lightFrom } : null; f.lightOnAt = lit.filter((q) => q.lightOn).length;
    const aL = most('anyLeft'), aR = most('anyRight');
    f.most = mL ? { left: mL.left, leftAtStep: mL.steps, right: mR.right, rightAtStep: mR.steps, anyLeft: aL.anyLeft, anyLeftAtStep: aL.steps, anyRight: aR.anyRight, anyRightAtStep: aR.steps } : null; f.atLungeEnd = end; f.where = end?.at ? whereIs(end.at[0], end.at[1]) : null;
    check(`the catch, measured: how much of each eye the ${CALLED[i]}'s stand-in fills (R79)`,
      f.by === WHO[i] && lit.length >= 10 && f.series.every((q) => q.oneStep && q.leftOut) && f.noise !== null && f.noise < 0.01 && !!end && end.far <= 0.5 && end.off <= 5
        && !!endLit && endLit.aimOff !== null && endLit.aimOff <= 2 && endLit.head.every((h) => h.n >= 20 && h.mean - h.meanDark > 8),
      f.series.length ? `a night of its own, the flashlight ${f.torch ? 'on' : 'off'}, the head level; caught by: ${f.by}; the catch at the rules' own speed (${C.turn} s to turn, ${C.face} s in the face), ${f.series.length} instants of it each drawn three times at one step of the game, with the stand-in, with the game's flashlight left out and with the stand-in left out: ${f.series.every((q) => q.oneStep && q.leftOut)} (each eye ${f.eye[0]} by ${f.eye[1]} pixels, in squares of 4 pixels a side; a square counts when its mean brightness differs by more than 8 of 255); `
        + `at its most the stand-in fills ${mL ? pc(mL.left) : '?'} of the left eye (step ${mL?.steps} of the catch, those squares at a mean of ${lv(mL?.meanLeft ?? null)} of 255) and ${mR ? pc(mR.right) : '?'} of the right eye (step ${mR?.steps}, mean ${lv(mR?.meanRight ?? null)}); `
        + (end ? `when its lunge has ended (step ${end.steps}): ${pc(end.left)} and ${pc(end.right)}, its head ${r(end.far, 2)} m from the eyes, ${r(end.off, 1)} degrees off the middle of the view; to the end of the catch never under ${pc(Math.min(...come.map((q) => q.left)))} and ${pc(Math.min(...come.map((q) => q.right)))}; ` : 'no instant after the end of its lunge was drawn; ')
        + (offs.length ? `over its whole lunge, a picture for each step of the catch (steps ${f.lungeOff.from} to ${f.lungeOff.to}, ${offs.length} read; said, not judged): the head looks off the middle of its head by ${og(f.lungeOff.start)} at the start of the lunge, ${og(f.lungeOff.middle)} at the middle, ${og(f.lungeOff.end)} at the end; at its most in the lunge ${og(f.lungeOff.mostInLunge)}; from the end of the lunge to the last lit step between ${f.lungeOff.leastAfter ? r(f.lungeOff.leastAfter.off, 1) : '?'} and ${og(f.lungeOff.mostAfter)}, over 5 degrees at ${f.lungeOff.over5After} of those ${f.lungeOff.after} steps; ` : 'no step of its lunge was read; ')
        + (endLit ? `the light on its head when its lunge has ended (step ${endLit.steps}; the same instant drawn a third time with the game's flashlight left out): the flashlight shines from ${r(endLit.lightFrom, 2)} m from the middle of the eyes and points ${r(endLit.aimOff, 1)} degrees off its head; in the left eye ${hd(endLit, 0)}; in the right eye ${hd(endLit, 1)}; the game had the flashlight on at ${f.lightOnAt} of the ${lit.length} instants; ` : 'no instant after its lunge with the flashlight on was drawn; ')
        + (aL ? `counting every square that differs at all (by more than 1 of 255), which is nearer to its outline where it is dark: at its most ${pc(aL.anyLeft)} (step ${aL.steps}) and ${pc(aR.anyRight)} (step ${aR.steps})${end ? `, when its lunge has ended ${pc(end.anyLeft)} and ${pc(end.anyRight)}` : ''}; ` : '')
        + `two pictures without it at one step differ in ${f.noise === null ? '?' : pc(f.noise)} of the squares by more than 8 and in ${f.noiseAny == null ? '?' : pc(f.noiseAny)} by more than 1; `
        + (f.where ? `where it was, at the instant of the picture (the head at ${r(f.where.x, 2)}, ${r(f.where.z, 2)} on the map, looking ${r(end.look, 0)} degrees): ${f.where.room ?? 'in no room of the map'}, ${r(f.where.doorFar, 2)} m from the middle of the doorway ${f.where.door}, ${r(f.where.furnFar, 2)} m from the nearest furniture of the map (${f.where.furn})` : 'where it was: not read')
        : `no catch by it was drawn: awake ${f.awake ?? false} after ${f.wokeAfter ?? 0} steps, ${f.tries} tries of standing by it (the game was at: ${(await state()).phase})`,
      'the share is said, not judged: the bar of R79 (half the frame) is for the flat game and is with the night builder. Judged (the lead, Dec 12, 2:25 AM MT, a working bar for the stand-ins): when its lunge has ended its head is at most 0.5 m from the eyes and within 5 degrees of the middle of the view, and the light is on its head. That is one instant; the angle over the whole lunge (its start, middle and end, and every step after) is said, not judged, until its numbers on a tree with night-10 have been seen (the lead, Dec 12, 9:12 AM MT). At the start of its lunge the creature still stands where it caught the player and nothing turns the head to it, so the first angles say where the check\'s head was looking then; the lunge brings it in front of the head. '
      + 'The light is measured the hand-play checker\'s way (squares of 4 pixels, mean brightness, more than 8 of 255), kept to the squares that show the head. What counts as the light being on the head is this check\'s own bar: the flashlight points no more than 2 degrees off the head, and in each eye the head\'s squares are brighter by more than 8 of 255 on the mean with the flashlight than without (at least 20 squares). The share of them that is brighter is said, not judged. PASS also needs the measure taken: the right creature caught, every instant drawn three times at one step, the picture without it standing still. '
      + 'The headset\'s catch is the game\'s own lunge (creatures.lunge, the same seconds and the same distance), moved from in front of the flat view to in front of the head (catchOnHead in src/xr/index.js). The emulated eye is 90 by 90 degrees; what share a Quest 3\'s eye gets is UNKNOWN');
    // R162 (the lead, Dec 12, 2:22 PM MT): no part of a creature passes through the player's eyes at any step of a catch; every part
    // stays as far from both eyes as the eye draws from (0.05 m), from the first step of the catch to the last lit one. Read at every
    // lit step of the catch by the door partsNear of src/xr/index.js, with no picture of its own: the steps are the ones drawn above.
    {
      const PART = { head: 'head', jaw: 'jaw', neck: 'neck', n2: 'neck', n3: 'neck', stalk: "lamp's rod", glow: 'lamp', body: 'body', arms: 'arm', legs: 'leg', ears: 'ear' };
      const pw = (s) => { if (!s) return 'no part'; const m = /^(.*) (\S+ x \S+ x \S+)$/.exec(s), key = m ? m[1] : s, size = m ? m[2].split(' x ').join(' by ') : '?'; return `its ${PART[key] ?? key} (a part ${size} m at its true size)`; };
      const runs = (list) => { const o = []; for (const n of list) { const l = o.at(-1); if (l && n === l[1] + 1) l[1] = n; else o.push([n, n]); } return o.map(([a, b]) => (a === b ? `${a}` : `${a} to ${b}`)).join(', '); };
      const jt = nears[0]?.eyes[0]?.joints ?? null;               // only a figure that is one mesh on joints has this (R190)
      const near0 = nears[0]?.eyes[0]?.near ?? null, fromTo = nears.length ? [nears[0].step, nears.at(-1).step] : [-1, -1];
      const gaps = nears.length ? fromTo[1] - fromTo[0] + 1 - new Set(nears.map((q) => q.step)).size : 0;
      const ins = nears.filter((q) => q.eyes.some((e) => e.inside.length)), close = nears.filter((q) => q.eyes.some((e) => e.nearest !== null && e.nearest < e.near)), cuts = nears.filter((q) => q.eyes.some((e) => e.cut > 0));
      const least = nears.reduce((m, q) => { for (const e of q.eyes) if (e.nearest !== null && e.nearest < (m?.d ?? 99)) m = { d: e.nearest, step: q.step, part: e.part }; return m; }, null);
      const mostCut = cuts.reduce((m, q) => { for (const e of q.eyes) if (e.cut > (m?.n ?? 0)) m = { n: e.cut, of: e.lines, step: q.step, part: e.cutPart }; return m; }, null);
      const names = (list, k) => [...new Set(list.flatMap((q) => q.eyes.flatMap((e) => (k === 'inside' ? e.inside : (e.nearest !== null && e.nearest < e.near ? [e.part] : [])))))].map(pw).join(' and ');
      f.near = { read: nears.length, from: fromTo[0], to: fromTo[1], gaps, inside: ins.map((q) => q.step), close: close.map((q) => q.step), cut: cuts.map((q) => q.step), least, mostCut,
        steps: nears.map((q) => [q.step, ...q.eyes.map((e) => (e.nearest === null ? null : r(e.nearest, 3))), ...q.eyes.map((e) => e.cut), q.eyes.map((e) => e.inside.join('+')).join('|')]) };   // step, metres left and right, lines cut left and right, inside of
      check(`the catch, measured: no part of the ${CALLED[i]}'s stand-in comes into the eyes at any step of the catch (R162)`,
        f.by === WHO[i] && nears.length >= 40 && gaps === 0 && ins.length === 0 && close.length === 0 && cuts.length === 0 && jt?.inside !== 'none',
        nears.length ? `caught by: ${f.by}; ${nears.length} lit steps of the catch read (steps ${fromTo[0]} to ${fromTo[1]}, ${gaps} left out), ${nears[0].eyes[0].parts} parts, both eyes, at the steps drawn for the line above; the eye draws from ${near0} m; `
          + `an eye is inside a part at ${ins.length} steps${ins.length ? ` (steps ${runs(ins.map((q) => q.step))}: ${names(ins, 'inside')})` : ''}; `
          + `a part's skin is nearer to an eye than the eye draws from at ${close.length} steps${close.length ? ` (steps ${runs(close.map((q) => q.step))}: ${names(close, 'close')})` : ''}; `
          + `on ${nears[0].eyes[0].lines} lines through each eye's picture a part is met nearer than the eye draws, so that its face is cut open in the picture, at ${cuts.length} steps${cuts.length ? ` (steps ${runs(cuts.map((q) => q.step))}; at the most ${mostCut.n} of ${mostCut.of} lines of one eye, step ${mostCut.step}, ${pw(mostCut.part)})` : ''}; `
          + (least ? `the nearest any part comes to an eye in the whole catch: ${r(least.d, 3)} m at step ${least.step}, ${pw(least.part)}` : 'no part was near')
          + (jt ? `; the figure is one mesh on joints (${jt.triangles} triangles, ${jt.corners} corners): its corners are read where its joints have moved them (R190), and whether an eye is inside it is read from ${jt.inside === 'skin' ? 'its skin, which is closed' : jt.inside === 'shapes' ? 'its listed shapes, since its mesh is not closed' : 'nothing, since its mesh is not closed and it lists no box or ball that could be read: this line cannot pass so'}` : '')
          : `no step of a catch by it was read (caught by: ${f.by})`,
        'passes when the right creature caught, 40 or more lit steps were read with none left out between the first and the last, and at none of them an eye is inside a part, a part is nearer to an eye than the eye draws from (all round the eye, seen or not), or a line through the picture meets a part nearer than that. Read from where the parts are, not from the picture: what a player sees at such a step is not judged here. The emulated eyes stand 63 mm apart and the head is level; a real head, and a player who leans, are UNKNOWN');
    }
  }
  out.catchFills = fills;

  // ---- (R190) a figure that is one mesh on joints is read where its joints have moved it: proved on a small figure of the check's own ----
  {
    const jt = await xr(() => window.__gameXR.jointsTest?.() ?? null);
    out.joints = jt;
    const cm = (v) => (v === null || v === undefined ? 'nothing' : `${r(v, 3)} m`), nameIn = (s) => (s ?? '').replace(/ \S+ x \S+ x \S+$/, '');
    const forms = [['closed', 'skin', 'with the mesh closed'], ['open', 'shapes', 'with the hinge end of the flap left open']];
    const bad = [];
    if (jt) for (const p of jt.poses) for (const [k, from] of forms) {
      const got = p[k];
      if (!got || got.length !== p.want.length) { bad.push(`${p.how}, ${k}: nothing read`); continue; }
      got.forEach((e, n) => {
        const w = p.want[n], eye = n === 0 ? 'left' : 'right';
        if (!(Math.abs(e.nearest - w.nearest) < 0.0005)) bad.push(`${p.how}, ${k}, ${eye} eye: nearest ${cm(e.nearest)}, by hand ${cm(w.nearest)}`);
        if (nameIn(e.part) !== w.part) bad.push(`${p.how}, ${k}, ${eye} eye: the nearest part is called ${nameIn(e.part)}, by hand ${w.part}`);
        if (e.inside.map(nameIn).sort().join('+') !== [...w.inside].sort().join('+')) bad.push(`${p.how}, ${k}, ${eye} eye: inside ${e.inside.map(nameIn).join('+') || 'no part'}, by hand ${w.inside.join('+') || 'no part'}`);
        if (e.joints?.inside !== from) bad.push(`${p.how}, ${k}: inside read from ${e.joints?.inside}, meant ${from}`);
      });
    }
    const rest = jt?.poses[0], thru = jt?.poses[1], short = jt?.poses[2];
    const moved = !!jt && [thru, short].every((p) => p.closed?.every((e, n) => Math.abs(e.nearest - rest.closed[n].nearest) > 0.1));
    const restClear = !!rest && forms.every(([k]) => rest[k]?.every((e) => e.cut === 0 && e.inside.length === 0 && e.nearest > e.near));
    const thruIn = !!thru && forms.every(([k]) => thru[k]?.every((e) => e.inside.map(nameIn).includes('flap')));
    const shortNear = !!short && forms.every(([k]) => short[k]?.every((e) => e.inside.length === 0 && e.nearest < e.near));
    const say = (p) => forms.map(([k, , words]) => `${words}: nearest ${p[k].map((e) => cm(e.nearest)).join(' and ')} (${[...new Set(p[k].map((e) => `its ${nameIn(e.part)}`))].join(', ')}), an eye inside ${[...new Set(p[k].flatMap((e) => e.inside.map(nameIn)))].join(' and ') || 'no part'}, ${p[k].map((e) => e.cut).join(' and ')} of ${p[k][0].lines} lines through the picture cut`).join('; ');
    check('the check reads a figure that is one mesh on joints where its joints have moved it (R190)', !!jt && bad.length === 0 && moved && restClear && thruIn && shortNear,
      jt ? `a figure of the check's own, never put into the scene and never drawn: one mesh of ${rest.closed[0].joints.triangles} triangles and ${rest.closed[0].joints.corners} corners on two joints, a trunk and a flap, set before the eyes; read by the same door as the catches, for the left and the right eye. `
        + jt.poses.map((p) => `${p.how} (the flap's joint turned ${r(p.deg, 1)} degrees): by hand, from the joint's turn and place alone, nearest ${p.want.map((w) => cm(w.nearest)).join(' and ')} (its ${p.want[0].part}), an eye inside ${[...new Set(p.want.flatMap((w) => w.inside))].join(' and ') || 'no part'}; ${say(p)}`).join('. ')
        + `. The reading and the hand's number differ by at most ${r(Math.max(...jt.poses.flatMap((p) => forms.flatMap(([k]) => (p[k] ?? []).map((e, n) => Math.abs(e.nearest - p.want[n].nearest))))) * 1000, 3)} mm; the corners as they lie at rest would read ${rest.closed.map((e) => cm(e.nearest)).join(' and ')} at every turn`
        + (bad.length ? `. NOT AS BY HAND: ${bad.join('; ')}` : '')
        : 'the door jointsTest gave nothing: the session was not presenting, or this build has no such door',
      'passes when, at each of the three turns, for both eyes, with the mesh closed and with it open: the nearest skin is within 0.5 mm of the hand\'s number and named as by hand, the parts an eye is inside of are the hand\'s, the closed mesh is read from its skin and the open one from its listed shapes; and at rest nothing is near, turned through the eyes both eyes are inside the flap, 4 degrees short no eye is inside and the skin is nearer than the eye draws from. The lines through the picture are said, and judged at rest only. The figure is two boxes each carried whole by one joint: corners shared between joints, as a soft skin has, are read by the library\'s own blend and are not proved here');
  }
  track(await xr(() => window.__gameXR.hold(false)));
  }   // (R197) the end of part 2's block

  // nothing went wrong on the page
  const warned = await xr(() => window.__warned ?? []);
  out.warnings = warned;
  const kinds = [...new Set(warned.map((w) => w.text))];
  check('no page error', errors.length === 0, `${errors.length ? errors.join(' | ') : '0 errors'}; ${warned.length} warnings${kinds.length ? `: ${kinds.map((k) => `"${k}" ${warned.filter((w) => w.text === k).length} times (at step ${warned.filter((w) => w.text === k).map((w) => `${w.step}${w.presenting ? ' in VR' : ' flat'}`).join(', ')})`).join('; ')}` : ''}`, `a warning does not fail the check; where each came from is in ${RESULT}`);
  await page.close();
  mustBe = null;
} catch (e) { mustBe = null; if (!(e instanceof Leave)) stopped('night', e); await nightPage?.close().catch(() => {}); }

// ---- other pages, one for each thing that needs a page started another way ---- (R197: part 3 of 3)
if (PART === 0 || PART === 3) {
  const SHOWCFG = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/showcase.json'), 'utf8'));
  const fresh = (st) => { seen = { pictures: st?.counts?.pictures ?? 0, step: st?.step ?? 0 }; };   // a new page counts from nothing
  const lost = (n) => (n === 1 ? '1 program' : `${n} programs`);

  // holding the pace in the headset (R61). A page driven by a test tool holds no pace unless asked: ?pace=1
  try {
    mark = { pictures: 0, step: 0 }; seen = mark;
    const o = await openGame(withHeadset, site.url, { mode: 'live', seed: a.seed, pace: 1 }, size), pg = o.page;
    const P = async () => { const q = await pg.evaluate(() => ({ play: window.__play.pace(), st: window.__gameXR.state() })); fresh(q.st); return { play: q.play, xr: q.st.pace, pictures: q.st.counts.pictures, presenting: q.st.presenting }; };
    const pics = async (n) => { await pg.waitForFunction((n) => window.__gameXR.state().counts.pictures >= n, n, { timeout: T(600000), polling: 50 }); return P(); };
    const p0 = await P();
    await pg.evaluate(() => window.__gameXR.enter());
    const p1 = await pics(5), win = SHOWCFG.tiers.quest.draw.pace.window;
    const p2 = await pics(win + 6);                                    // one window of the headset's own frames has gone by
    const fed = await pg.evaluate(([ms, n]) => window.__play.paceFeed(ms, n), [p2.play.paceMs * 3, win]);   // one window of slow pictures, as if the headset had handed them out
    const p3 = await pics(p2.pictures + 3);
    const reads = [p1, p2, p3], last = SHOWCFG.tiers.quest.draw.pace.steps.at(-1);
    const follows = reads.every((q) => q.xr.can === true && q.xr.asked === q.play.share && q.xr.ticks === q.pictures);
    const moved = p3.xr.asked < 1 && p3.xr.asks > p1.xr.asks;
    const same = JSON.stringify(p3.xr.eyes) === JSON.stringify(p1.xr.eyes);
    out.pace = { p0, p1, p2, fed, p3 };
    check('in the headset the pace is told of every frame and each eye is asked for its share (R61)', p0.play.on && follows && moved && o.errors.length === 0,
      `a page with ?pace=1; holding the pace on: ${p0.play.on}, the pace ${r(p0.play.paceMs, 1)} ms a picture, steps ${JSON.stringify(p0.play.steps)}; in the headset after ${p1.pictures} pictures: the pace told ${p1.xr.ticks} times, share ${p1.play.share}, asked of each eye: ${p1.xr.asked}; after ${p2.pictures} pictures (one window is ${win}): told ${p2.xr.ticks} times, share ${p2.play.share}, asked: ${p2.xr.asked} (${p2.play.changes > p1.play.changes ? 'the headset\'s own frame times stepped it down: this machine draws slower than the pace' : `the headset\'s own frame times had not stepped it down: this machine held the pace, or fewer than ${win} of its pictures came within the ${SHOWCFG.tiers.quest.draw.pace.pause} ms the pace counts (a longer one is taken as a pause, not a slow picture)`}); `
      + `then ${win} slow pictures fed in by the check: share ${fed.share}; ${p3.pictures - p2.pictures} pictures later asked of each eye: ${p3.xr.asked}, ${p3.xr.asks} different shares asked so far; view.requestViewportScale is there: ${p3.xr.can}; each eye was drawn at ${p1.xr.eyes.map((e) => e.join('x')).join(' and ')} before and ${p3.xr.eyes.map((e) => e.join('x')).join(' and ')} after: ${same ? 'the emulator takes the number and draws the same size' : 'the emulator changed the size'}; page errors: ${o.errors.length}`,
      `passes when the pace was told once for every picture, the share asked of each eye was the share the pace answered at every reading, and it moved when the pace did. The last step is ${last}. What the emulator does with the number is counted, not judged; whether Meta's browser sizes the eye by it through three.js is UNKNOWN`);
    await pg.close();
  } catch (e) { stopped('pace', e); }

  // the probe in the headset (R62): two probe pages with a short walk, loaded as a person's page is (?warm=1),
  // one started on the headset's setting and one started on desktop
  try {
    // the shared helper gives a page 90 s to be ready; a loading step drawn in software can take longer, so these pages are waited for as long as they take
    const openLong = async (q) => {
      const pg = await withHeadset.newPage({ viewport: size, deviceScaleFactor: 1 }), errors = [];
      pg.on('pageerror', (e) => errors.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      await pg.goto(site.url + '?' + new URLSearchParams(q).toString(), { waitUntil: 'load' });
      await pg.waitForFunction(() => window.__game, null, { timeout: T(120000) });
      await pg.evaluate(() => window.__game.ready);
      return { page: pg, errors };
    };
    // a short probe: 12 pictures a lap, three places a lap held 4 pictures each, the first of the four black and the second coming up
    const SHORT = { frames: 12, xrprobehold: 4, xrprobeblack: 1, xrproberise: 1, xrprobetrail: 1 };
    const pic = (pg, tag) => pg.evaluate(() => window.__gameXR.picture('image/jpeg', 0.88)).then((p) => {
      if (a.shot && tag) { const file = path.resolve(ROOT, String(a.shot).replace(/(\.\w+)$/, `-${tag}$1`)); fs.writeFileSync(file, Buffer.from(p.url.split(',')[1], 'base64')); shots.push(path.relative(ROOT, file)); }
      return p.state;
    });
    const walk = async (tier, q, tag) => {
      mark = { pictures: 0, step: 0 }; seen = mark;
      const o = await openLong({ mode: 'live', seed: a.seed, probe: 1, tier, ...q }), pg = o.page;
      await pg.waitForFunction(() => window.__play?.probe?.()?.done, null, { timeout: T(900000), polling: 100 });
      const flat = await pg.evaluate(() => window.__play.probe());
      await pg.evaluate(() => window.__gameXR.enter());
      // the words before it: up, and nothing starts by itself. Looked at in the page, one look a picture
      const wait = await pg.evaluate(async () => {
        const X = window.__gameXR; let p = null, pictures = 0;
        for (let k = 0; k < 400; k++) { p = await X.probe(); pictures++; if (p.state.probe.armed && pictures >= 8) break; }
        return { pictures, eyes: p.eyes.map((e) => e.lit), state: p.state };
      });
      const stStart = await pic(pg, null);
      const startBoard = stStart.words.at.screen ? inView(stStart, [stStart.words.at.screen.x, stStart.words.at.screen.y, stStart.words.at.screen.z]) : { off: 999, far: 0 };
      // a trigger, then every picture to the end is looked at: how black it is and what of the left eye is lit
      const run = await pg.evaluate(async () => {
        const X = window.__gameXR, C = window.__headset.controllers.right, seenPictures = []; let p = null;
        C.setButtonValueImmediate('trigger', 1);
        for (let k = 0; k < 4000; k++) {
          p = await X.probe();
          if (k === 2) C.setButtonValueImmediate('trigger', 0);
          const pr = p.state.probe;
          if (pr.phase === 'walk' || pr.done) seenPictures.push([pr.n, pr.dark, +p.eyes[0].lit.toFixed(4), +p.eyes[0].mean.toFixed(2)]);
          if (pr.done) break;
        }
        return { seen: seenPictures, done: p.state.probe.done };
      });
      await pg.waitForFunction(() => window.__gameXR.state().probe.done && window.__gameXR.state().words.screen === 'probe', null, { timeout: T(900000), polling: 100 });
      const st = await pic(pg, tag);
      const vr = await pg.evaluate(() => window.__play.probe());
      const board = st.words.at.screen ? inView(st, [st.words.at.screen.x, st.words.at.screen.y, st.words.at.screen.z]) : { off: 999, far: 0 };
      await pg.evaluate(() => window.__gameXR.leave());
      await pg.waitForFunction(() => !window.__gameXR.state().presenting, null, { timeout: T(60000) });
      const onPage = await pg.evaluate(() => document.getElementById('probe')?.textContent ?? null);
      seen = { pictures: wait.pictures + run.seen.length, step: st.step };
      await pg.close();
      // from the trail the page kept (where the view stood in the world at every picture drawn, read from the eye cameras):
      // every change of place or facing, and whether the picture at it and the one before it were black
      const trail = st.probe.trail, moves = [];
      for (let i = 1; i < trail.length; i++) {
        const [, d0, x0, y0, z0, w0] = trail[i - 1], [n, d1, x1, y1, z1, w1] = trail[i];
        let dw = Math.abs(w1 - w0) % 360; if (dw > 180) dw = 360 - dw;
        const m = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
        if (m > 0.0005 || dw > 0.01) moves.push({ at: n, metres: m, degrees: dw, black: d1 >= 1, seen: d0 < 1 && d1 < 1 });
      }
      return { tier, flat, vr, st, stStart, wait, startBoard, run, board, onPage, trail, moves, errors: o.errors };
    };
    const A = await walk('quest', { warm: 1, ...SHORT }, 'probe');
    const text = A.st.probe.text, words = text.split('\n').map((l) => l.trim().replace(/\s+/g, ' ')).filter(Boolean), own = words.filter((l) => l.startsWith('PLACES'));
    const P = A.st.probe, heavy = [A.flat.second.atPicture, A.flat.second.callsAtPicture];
    const heavyIn = heavy.every((m) => P.places.includes(m));
    out.probe = { quest: { flat: A.flat, vr: A.vr, probe: A.st.probe, board: A.board, moves: A.moves, seen: A.run.seen, errors: A.errors } };
    check('the probe is run in the headset from fixed places, and its words are on a board (R62)',
      A.vr.done && P.n === P.total && A.st.tier === 'quest' && JSON.stringify(A.st.words.screenLines) === JSON.stringify(words) && text.startsWith(A.vr.text + '\n') && own.length === 1 && words.length === A.vr.text.split('\n').filter((l) => l.trim()).length + 1
        && A.st.words.at.screen?.fits && A.board.off < 15 && A.vr.budget?.eyes === 2 && A.vr.text.includes('a frame for two eyes') && A.onPage === text && heavyIn && A.errors.length === 0,
      `a probe page (?probe=1&warm=1&tier=quest, a short one: ${SHORT.frames} pictures a lap, ${SHORT.xrprobehold} from each place): the screen's walk done, Enter VR, a trigger: ${P.n} of ${P.total} pictures drawn in the headset, setting ${A.st.tier}, from the walk's pictures ${P.places.join(', ')} each lap (the screen's walk found its heaviest picture at ${heavy[0]} and its busiest at ${heavy[1]}: both among them: ${heavyIn}); `
      + `the probe's ${words.length - 1} lines are on the board word for word, and one line under them that is this file's own (\"${own[0]}\"): ${JSON.stringify(A.st.words.screenLines) === JSON.stringify(words)}, every line inside it: ${A.st.words.at.screen?.fits}, written at ${r(A.st.words.at.screen?.small ?? 0, 2)} of its size, ${r(A.board.far, 2)} m away, ${r(A.board.off, 1)} degrees off the middle of the view; `
      + `its first line: \"${words[0]}\"; the second lap: the headset's whole frame at most ${A.vr.second.mostTriangles} triangles (picture ${A.vr.second.atPicture} of the lap) and at most ${A.vr.second.mostCalls} draw calls (picture ${A.vr.second.callsAtPicture}), \"${A.vr.budget?.text.replace(/\s+/g, ' ')}\"; the screen's walk on the same setting counted one view at ${A.flat.second.mostTriangles} and ${A.flat.second.mostCalls} at most and reckoned a frame for two eyes at ${A.flat.budget?.triangles} and ${A.flat.budget?.calls} (the headset's own count against the screen's reckoning: ${A.vr.second.mostTriangles - (A.flat.budget?.triangles ?? 0)} triangles, ${A.vr.second.mostCalls - (A.flat.budget?.calls ?? 0)} draw calls); after leaving VR the same words are on the page: ${A.onPage === text}; page errors: ${A.errors.length}`,
      'the sums and the words are the probe\'s own (src/core/probe.js makeProbe). The times in them are this machine\'s, drawing in software: they say nothing of a headset. The black of a cut is drawn after the count is read and is in none. Where the headset\'s count of draw calls is under the screen\'s reckoning for two eyes, the screen\'s picture is wider than the emulated eye\'s (90 by 90 degrees), so things at the edge of the screen\'s picture are not drawn for the eye: stated by the Play settings builder, who measured it (kit/mail/court-finisher-25.md and 26), not measured by this check. A person\'s probe is 1,800 pictures a lap, 200 from each of 9 places');

    // nothing moves the view while it can be seen; it does not start by itself
    const blackOnes = A.run.seen.filter((s) => s[1] >= 1), clearOnes = A.run.seen.filter((s) => s[1] === 0);
    const seenMoves = A.moves.filter((m) => m.seen), inBlack = A.moves.filter((m) => m.black), boardMoves = A.moves.filter((m) => m.at < 0);
    const blackLit = Math.max(0, ...blackOnes.map((s) => s[2])), clearLit = Math.min(1, ...clearOnes.map((s) => s[2]));
    const startWords = A.stStart.words.screenLines ?? [];
    // the glide, behind its word: every picture from its own place, nothing black (a page that is not loaded first, to be quick)
    const Gl = await walk('quest', { frames: 6, xrprobeglide: 1, xrprobetrail: 1 }, null);
    out.probe.glide = { probe: Gl.st.probe, moves: Gl.moves, errors: Gl.errors };
    // the board as a person gets it: a page with the probe's own numbers (1,800 pictures a lap). Only the board is looked at: nothing is pulled
    mark = { pictures: 0, step: 0 }; seen = mark;
    const full = await openLong({ mode: 'live', seed: a.seed, probe: 1, tier: 'quest' });
    await full.page.evaluate(() => window.__gameXR.enter());
    const fullWait = await full.page.evaluate(async () => { const X = window.__gameXR; let p = null, pictures = 0; for (let k = 0; k < 400; k++) { p = await X.probe(); pictures++; if (p.state.probe.armed && pictures >= 8) break; } return { pictures, probe: { ...p.state.probe, trail: undefined } }; });
    const fullSt = await pic(full.page, 'probe-start'), fullWords = fullSt.words.screenLines ?? [];
    await full.page.evaluate(() => window.__gameXR.leave());
    await full.page.close();
    seen = { pictures: A.wait.pictures + A.run.seen.length + Gl.wait.pictures + Gl.run.seen.length + fullWait.pictures, step: 0 };
    out.probe.person = { probe: fullWait.probe, words: fullWords, errors: full.errors };
    check('in the probe nothing moves the view while it can be seen, and a trigger starts it (R62)',
      A.wait.state.probe.phase === 'board' && A.wait.state.probe.n === 0 && A.stStart.words.screen === 'probe-start' && A.stStart.words.at.screen?.fits && A.startBoard.off < 15 && startWords.length === 5
        && A.run.done && A.trail.length >= A.wait.pictures + P.total && A.moves.length > 0 && seenMoves.length === 0 && inBlack.length === A.moves.length && boardMoves.length === 0 && A.moves.length === P.cuts
        && blackOnes.length === P.cuts + 1 && blackLit === 0 && clearLit > 0.02
        && fullWait.probe.phase === 'board' && fullWait.probe.n === 0 && fullWait.probe.total === 3600 && fullWait.probe.hold >= 144 && fullWait.probe.hold - fullWait.probe.black - fullWait.probe.rise >= 144 && fullWords.length === 5 && fullSt.words.at.screen?.fits && full.errors.length === 0
        && Gl.st.probe.done && Gl.st.probe.glide && Gl.moves.length >= Gl.st.probe.total - 2 && Gl.run.seen.every((s) => s[1] === 0) && !Gl.st.probe.text.includes('PLACES') && Gl.errors.length === 0,
      `a page with the probe's own numbers (${fullWait.probe.total} pictures, ${fullWait.probe.places.length} places a lap, ${fullWait.probe.hold} pictures from each, of them ${fullWait.probe.black} black and ${fullWait.probe.rise} coming up: ${fullWait.probe.hold - fullWait.probe.black - fullWait.probe.rise} clear, ${r((fullWait.probe.hold - fullWait.probe.black - fullWait.probe.rise) / 72, 2)} s at 72 a second): after Enter VR a board is up (${fullWords.length} lines, every line inside it: ${fullSt.words.at.screen?.fits}): ${fullWords.map((l) => `\"${l}\"`).join(' ')}; over ${fullWait.pictures} pictures with no trigger pulled it drew ${fullWait.probe.n} of the probe's pictures. `
      + `The short page: the same board (${startWords.length} lines, ${r(A.startBoard.far, 2)} m away, ${r(A.startBoard.off, 1)} degrees off the middle of the view); over ${A.wait.pictures} pictures with no trigger pulled it drew ${A.wait.state.probe.n} and the view did not change place (${boardMoves.length} changes); `
      + `after a trigger: ${P.total} pictures; where the view stood in the world at each of the ${A.trail.length} pictures drawn, read from the eye cameras: its place or facing changed ${A.moves.length} times (the page says ${P.cuts}), by ${r(Math.min(...A.moves.map((m) => m.metres)), 2)} to ${r(Math.max(...A.moves.map((m) => m.metres)), 2)} m and up to ${r(Math.max(...A.moves.map((m) => m.degrees)), 0)} degrees; ${inBlack.length} of the ${A.moves.length} at a picture that was black; changes between two pictures that were not black: ${seenMoves.length}; `
      + `the ${blackOnes.length} black pictures: at most ${r(blackLit * 100, 2)} % of the left eye lit; the ${clearOnes.length} clear ones: at least ${r(clearLit * 100, 1)} % lit. `
      + `With ?xrprobeglide=1 (${Gl.st.probe.total} pictures): the view changed place ${Gl.moves.length} times, every picture clear: ${Gl.run.seen.every((s) => s[1] === 0)}, its board before the trigger says \"${(Gl.stStart.words.screenLines ?? [])[2]}\"`,
      'the emulator\'s head is held still, so every change of the view is the probe\'s. Under the black the building is drawn all the same and counted. How a cut every few seconds feels is UNKNOWN. The glide is named on no board but its own and is not for a person in a headset');

    const B = await walk('desktop', { warm: 1, ...SHORT }, null);
    out.probe.desktop = { flat: B.flat, vr: B.vr, probe: B.st.probe, errors: B.errors };
    const four = (w) => `${w.st.probe.entered} when the headset went on, ${w.vr.programs[0]} at the trigger, ${w.vr.programs[1]} after lap 1, ${w.vr.programs[2]} at the end`;
    const built = (w) => w.vr.programs[2] - w.st.probe.entered;
    check('what a session builds that the screen did not, counted (R62)',
      A.vr.done && B.vr.done && A.vr.programs?.length === 3 && B.vr.programs?.length === 3 && A.st.probe.loadedFor === 'quest' && B.st.probe.loadedFor === 'desktop' && A.vr.text.includes('LOADING') && !B.vr.text.includes('LOADING') && B.errors.length === 0,
      `programs on the graphics card (renderer.info.programs). A page started and loaded on quest (${A.flat.loaded?.programs} after its loading step): the screen's walk ${A.flat.programs.join(', ')} (at the start, after lap 1, at the end); in the headset ${four(A)}: ${lost(built(A))} more than when the headset went on (${lost(A.vr.programs[0] - A.st.probe.entered)} while the board before the trigger was up, ${lost(A.vr.programs[2] - A.vr.programs[0])} after the trigger). `
      + `A page started and loaded on desktop (${B.flat.loaded?.programs} after its loading step): the screen's walk on desktop ${B.flat.programs.join(', ')}; in the headset, which is drawn on quest, ${four(B)}: ${lost(built(B))} more (${lost(B.vr.programs[0] - B.st.probe.entered)} while the board was up, ${lost(B.vr.programs[2] - B.vr.programs[0])} after the trigger). Its board has no LOADING line (${!B.vr.text.includes('LOADING')}): the page was loaded for ${B.st.probe.loadedFor}, not for the setting the headset is drawn with`,
      'counted, not judged: it passes when both ended and the numbers were read. The board before the trigger and the black are drawn in the headset only, and may be among what is built while the board is up. A short probe here (a person\'s is 1,800 pictures a lap); on a Quest 3 both numbers are UNKNOWN. The loading step is the Play settings builder\'s (src/core/start.js): it loads the setting the page starts on');
  } catch (e) { stopped('probe', e); }
}
await browser.close(); await site.close();

// a line of the list that was never said (the list is out of date, or a line is said only on some runs) is not judged either
for (const pageName of Object.keys(LINES)) for (const line of LINES[pageName]) if (inPart(line) && !said(line)) notJudged(line, 'this line was not reached and no reason was given: the list of lines in tools/xrtest.mjs and the check itself do not agree');
out.passed = checks.filter((c) => c.pass === true).length; out.failed = checks.filter((c) => c.pass === false).length; out.notJudged = checks.filter((c) => c.pass === null).length;
out.pass = out.failed === 0 && out.notJudged === 0; out.verdict = out.failed ? 'FAIL' : out.notJudged ? 'NOT JUDGED' : 'PASS';
if (shots.length) out.pictures = shots;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
if (PART) {
  // (R197) a part says what it was, and how the parts add up, in its count line and in its closing line
  const all = Object.values(LINES).flat(), mine = all.filter(inPart).length, sum = [1, 2, 3].reduce((t, k) => t + all.filter((line) => partsOf(line).includes(k)).length, 0);
  const WHAT = ['', 'the first night and the short night to 6 AM', 'the catches measured', 'the pace and the probe'];
  out.part = { part: PART, of: PARTS, what: WHAT[PART], lines: mine, linesOfTheWholeCheck: all.length, linesOfAllParts: sum, onTheWay };
  fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, RESULT), JSON.stringify(out, null, 2) + '\n');
  console.log(`${out.passed} of ${checks.length} checks passed, ${out.failed} failed, ${out.notJudged} not judged  (part ${PART} of ${PARTS}, ${WHAT[PART]}: ${mine} of the check's lines are this part's; ${onTheWay.length} ${onTheWay.length === 1 ? 'line' : 'lines'} of another part ${onTheWay.length === 1 ? 'was' : 'were'} run on the way, passed, and ${onTheWay.length === 1 ? 'is' : 'are'} counted there. The ${PARTS} parts say ${sum} lines where the whole check says ${all.length}: "no page error" is said by part 1 and by part 2)`);
  console.log(`XRTEST ${out.verdict}  part ${PART} of ${PARTS}`);
} else {
  fs.writeFileSync(path.join(ROOT, RESULT), JSON.stringify(out, null, 2) + '\n');
  console.log(`${out.passed} of ${checks.length} checks passed, ${out.failed} failed, ${out.notJudged} not judged`);
  console.log(`XRTEST ${out.verdict}`);
}
process.exit(out.failed ? 1 : out.notJudged ? 2 : 0);
