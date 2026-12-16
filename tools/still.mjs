// npm run still -- --take court-sweep --frame 180 --tier film --w 1600 --h 900 --out out/still.png
// One frame of a take, drawn alone in capture mode, saved as PNG (or JPG when --out ends in .jpg).
// A look at one spot under a work light: --take spot --eye x,y,z --aim x,y,z --fov 70 --lift 0.8 --torch 0 --frame 0
// --rooms 0 draws the plain grey-box everywhere.
// --props 0 leaves the loose props out.
// --mirror 0 leaves the rooms' reflection pictures out.
// --creatures 0 leaves every creature stand-in out. --stand statue@12,36.5[,degrees] stands the named stand-in at that map point and
// leaves the others out (several, split by ;  kinds statue, lamplighter, listener). Both are words of src/main.js (kit/REQUESTS.md R2).
// --shapes storage/crate=0 leaves a room's piece out that the game can show and leave out (request R272; src/world/rooms.js,
// showShape), =1 shows it; several, split by a comma. A piece is shown until it is left out.
// --things fuse_lever@J3=1 shows a loose body by its name, <prop>@<code> (request R286; src/world/props.js), =0 leaves it out,
// =at:x:y:z:turn[:tip:roll] sets its foot point at a map point, turned about the upright, tipped forward and rolled (degrees),
// =room:lobby changes its room; several, split by a comma, done in the order written. A thing of the night starts left out.
// --copies all shows every copy where its record has it (request R286; src/world/copies.js: the kinds of noise maker, the
// leaves of the fire doors), --copies N7=1,D2=swing:90,N9=at:x:y:z:turn[:tip:roll] one by its code; the list is written there.
// --hands left=x:y:z:ry:rx:rz:index:rest[:thumb],right=… stands a hand of the VR player in the scene with no headset
// (request R303 c; src/world/hands.js, pose): metres, degrees in the order YXZ, the fingers 0 open to 1 closed.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, serve, launch, openGame, ROOT } from './lib/harness.mjs';

const a = args({ take: 'court-sweep', frame: 180, tier: 'film', w: 1600, h: 900, out: 'out/still.png', samples: 0 });
const T0 = Date.now();
const site = await serve({ dist: !!a.dist });
const tServe = Date.now() - T0;
const browser = await launch();
try {
  const q = { mode: 'capture', tier: a.tier, take: a.take, w: a.w, h: a.h };
  if (Number(a.samples) > 0) q.samples = a.samples;
  for (const k of Object.keys(a)) if (k.startsWith('look.') || ['air', 'eye', 'aim', 'fov', 'torch', 'lift', 'rooms', 'surfaces', 'baked', 'props', 'copies', 'copycull', 'mirror', 'creatures', 'stand'].includes(k)) q[k] = a[k];
  const { page, info, errors } = await openGame(browser, site.url, q);
  const tOpen = Date.now() - T0;
  const t0 = Date.now();
  if (a.shapes) {
    const set = await page.evaluate((list) => list.map(([room, shape, on]) => [room, shape, on, window.__play.shapes.show(room, shape, on)]), String(a.shapes).split(',').map((s) => { const [k, v] = s.split('='), [room, shape] = k.split('/'); return [room, shape, v !== '0']; }));
    for (const [room, shape, on, there] of set) if (!there) throw new Error(`--shapes: the room ${room} is not loaded on this setting, so its piece ${shape} is neither shown nor left out`);
  }
  if (a.hands) {      // --hands left=x:y:z:ry:rx:rz:index:rest:thumb,right=…   a hand stood in the scene (world/hands.js, pose; degrees)
    const said = await page.evaluate((list) => Promise.all(list.map(([side, n]) => window.__play.hands.pose(side, ...n))), String(a.hands).split(',').map((s) => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1).split(':').map(Number)]; }));
    if (said.some((ok) => !ok)) throw new Error('--hands: this setting holds no props, so a hand has nowhere to stand');
  }
  if (a.things) {
    const said = await page.evaluate((list) => list.map(([name, what]) => {
      const p = window.__play.props, w = what.split(':');
      return [name, what, w[0] === 'at' ? p.pose(name, ...w.slice(1).map(Number)) : w[0] === 'room' ? p.room(name, w[1]) : p.show(name, what !== '0')];
    }), String(a.things).split(',').map((s) => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)]; }));
    for (const [name, what, there] of said) if (!there) throw new Error(`--things: this setting holds no body ${name}, so ${what} did nothing`);
  }
  const drawn = await page.evaluate((n) => window.__game.renderFrame(n), Number(a.frame));
  const b64 = await page.evaluate(() => window.__game.png());
  const out = path.resolve(ROOT, a.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const png = out.replace(/\.jpe?g$/i, '.png');
  fs.writeFileSync(png, Buffer.from(b64, 'base64'));
  if (png !== out) { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '2', out]); fs.unlinkSync(png); }
  console.log(JSON.stringify({ out: path.relative(ROOT, out), frame: drawn.frame, tier: info.tier, size: `${a.w}x${a.h}`, calls: drawn.calls, triangles: drawn.triangles, ms: Date.now() - t0, startMs: [tServe, tOpen], card: info.gl.card, mirror: info.mirror ?? null, errors }));
} finally { await browser.close(); await site.close(); }
process.exit(0);
