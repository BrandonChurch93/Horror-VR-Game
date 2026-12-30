// Private delivery only. Run from the repo root, after npm run build at the
// same commit: node tools/lib/private-preview.mjs. Never stage the repo root.
// The hosted frame has no durable settings and may not fetch raw binary data.
// Keep the full dist untouched, and package the two Play tiers, not Film textures.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { gzipSync, gunzipSync } from 'node:zlib';
import { build } from 'vite';
import { BODY_HZ } from '../../src/core/time.js';
import { firstShift } from '../../src/game/screens.js';

const out = 'out/work/play-preview';
const hash = data => createHash('sha256').update(data).digest('hex').slice(0,20);
const read = path => readFileSync(path,'utf8');
const rev = execFileSync('git',['rev-parse','--short','HEAD'],{ encoding:'utf8' }).trim();
function files(dir) {
  return readdirSync(dir,{ recursive:true, withFileTypes:true }).filter(f=>f.isFile())
    .map(f=>join(f.parentPath ?? f.path, f.name).slice(dir.length+1)).sort();
}
const production = files('dist');
const entry = dir => join(dir,read(join(dir,'index.html')).match(/src="(\.\/assets\/index-[^"]+\.js)"/)[1]);
assert(read(entry('dist')).includes(rev),'Run npm run build on this commit first');
assert.equal(execFileSync('git',['status','--porcelain','-uno','--','src','public','config','data','index.html','vite.config.js'],
  {encoding:'utf8'}).trim(),'', 'Use committed source, not an unrecorded local change');
// Use the playable game's inputs, not a separate copy of the controls.
const preview = {name:'private-play-context',enforce:'pre',transform(code,id) {
  // The sandbox gives even the game-only tab an opaque origin. A URL on
  // the host cannot start a worker there, and a module blob can fail too.
  // Let Vite bundle the same makers into one self-contained classic worker.
  // Only the constructor changes; inWorker still owns fallback and shutdown.
  if (id===resolve('src/audio/bank.js')) {
    const start = "const start = (Worker) => new Worker(new URL('./bank-worker.js', import.meta.url), { type: 'module' });";
    assert(code.includes(start),'Check the sound bank worker constructor');
    return {code:code.replace(start, "import BankWorker from './bank-worker.js?worker&inline';\nconst start = () => new BankWorker();"),map:null};
  }
  // Compile only the owner's drag branch for this host. Unlike the normal
  // production game it must not request, listen for or exit mouse capture.
  if (id!==resolve('src/game/input.js') && id!==resolve('src/game/tune.js')) return null;
  if (id===resolve('src/game/input.js')) {
    assert(code.includes('keys, drag'),'The hosted preview requires drag-capable input');
    code=code.replaceAll("typeof canvas.requestPointerLock === 'function'",'false')
      .replaceAll('canvas.requestPointerLock()','undefined');
  }
  return {code:code.replaceAll('document.pointerLockElement','null')
    .replaceAll('document.exitPointerLock?.()','void 0'),map:null};
}};
// The normal game can remember control preferences in a normal browser. In a
// private preview those same settings last until the tab is reloaded, only.
await build({ logLevel:'warn', plugins:[preview], worker:{format:'iife'}, build:{ outDir:out, copyPublicDir:false, emptyOutDir:true },
  define:{ __HVG_PLAYTEST_TAB__:'true', 'globalThis.localStorage':'globalThis.__previewPreferences', 'window.localStorage':'globalThis.__previewPreferences' } });
const entryText = read(entry(out));
assert(entryText.includes(rev) && entryText.includes('Drag with the left mouse button'));
assert(!files(out).some(name=>name.startsWith('assets/bank-worker-')),'The private worker must be self-contained');
for(const f of files(out).filter(name=>/\.(js|html)$/.test(name))){
  assert(!/localStorage|sessionStorage|indexedDB|pointerlock|fullscreen/i.test(read(join(out,f))), 'Unsupported host API: '+f);
}
const table = {}, batches = new Map();
let raw = 0, sent = 0;
mkdirSync(join(out,'packs'),{ recursive:true });
// Batch files used together, not every tier's assets. Keep the large scans
// and lightmaps independent. Every member is compressed on its own, so the
// browser need not decode a second model to get at the one it asked for.
function batchFor(name) {
  if (/\.(jpg|png)$/.test(name)) return 'textures';
  if (name.endsWith('.u8')) return 'grids';
  if (name.startsWith('props/')) return 'props';
  if (name.startsWith('hands/')) return 'hands';
  if (name.startsWith('light/statues/')) return 'light casts';
  if (/^rooms\/.*\.glb$/.test(name)) return 'rooms';
  if (/_air\d*\.exr$/.test(name)) return 'air';
  return name;
}
function flush(batch) {
  const pack = JSON.stringify(batch.members.map(m=>m.data));
  const file = 'packs/'+hash(pack)+'.json';
  writeFileSync(join(out,file),pack);
  batch.members.forEach(({name,length},i)=>{ table[name] = [file,length,i]; });
  sent += pack.length;
}
for (const name of production) {
  const ext = extname(name);
  if (name === 'index.html' || ['.js','.json','.css'].includes(ext)) continue;
  const src = join('dist', name), dest = join(out, name);
  if (name.endsWith('_2k.jpg')) continue;
  // Only the loading and title still is an ordinary HTML image. WebGL
  // pictures need a readable origin even in a sandboxed game-only tab.
  if (name === 'court.jpg') {
    mkdirSync(dirname(dest),{ recursive:true });
    copyFileSync(src,dest);
    continue;
  }
  assert(['.exr','.glb','.u8','.png','.jpg'].includes(ext), 'Unrecognised asset: '+name);
  const bytes = readFileSync(src);
  if (existsSync(dest)) {
    assert(readFileSync(dest).equals(bytes), 'Build mismatch: '+name);
    rmSync(dest); // generated duplicate in the preview directory only
  }
  const data = gzipSync(bytes,{ level:4 }).toString('base64');
  assert(gunzipSync(Buffer.from(data,'base64')).equals(bytes));
  const key = batchFor(name);
  let batch = batches.get(key);
  if (batch && batch.size + data.length > 1536*1024) {
    flush(batch);
    batch = null;
  }
  if (!batch) batches.set(key, batch = { members:[], size:0 });
  batch.members.push({name,length:bytes.length,data});
  batch.size += data.length;
  raw += bytes.length;
}
for (const batch of batches.values()) flush(batch);
assert(Object.keys(table).some(k=>k.includes('rooms/sculpture.')) && Object.keys(table).some(k=>k.endsWith('.u8')));

// A real, credited in-game still on the host's loading layer. The live title,
// controls, renderer and all played frames stay in the game. Do not present
// an invented percentage: the two tiers load different subsets of the pack.
assert(existsSync(join(out,'court.jpg')), 'Missing court loading still');
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const title = escape(JSON.parse(read('config/showcase.json')).project.name);
const [main, ...rest] = title.split(' ');
const mount = `<div id="opening" class="shift-shell">
  <img class="museum-still" src="./court.jpg" fetchpriority="high" alt="">
  <header class="shift-header"><div class="museum-mark">Museum Security</div><div class="shift-time">Midnight – 6 AM</div></header>
  <div class="shift-menu">
    <h1 class="shift-name" aria-label="${title}"><span class="main-name">${main}</span><span class="sub-name">${rest.join(' ')}</span></h1>
    <div class="shift-goal">${escape(firstShift.objective)}</div>
    <div class="shift-brief">${escape(firstShift.briefing)}</div>
    <div class="shift-actions"><p role="status" aria-atomic="true">Loading the museum…</p></div>
    <div class="shift-hint">The night won’t start until you’re ready.</div>
    <div class="shift-options" aria-hidden="true"></div>
  </div>
</div>`;

// This function runs in the page, before Vite's module. Match only exact local
// paths in the pack list. Image tags, scripts and ordinary JSON load normally.
function transport(manifest, rate) {
  const packs = new Map();
  const roomFiles = Object.keys(manifest).filter(n=>/^rooms\/.*\.glb$/.test(n));
  const received = new Set();
  let opening = true;
  const release = () => { opening = false; packs.clear(); };
  // Report an actual startup failure rather than covering it with the still.
  let failed = false;
  const error = () => {
    failed = true;
    release();
    const text = document.querySelector('#opening p');
    if (text) {
      document.getElementById('opening').dataset.error = '';
      text.textContent = 'The museum could not load. Refresh this tab in a WebGL 2 browser.';
    }
  };
  addEventListener('error', error);
  addEventListener('DOMContentLoaded', () => {
    const reveal = () => {
      if (failed || document.getElementById('note')?.textContent?.startsWith('Could not start:')) {
        error();
        return;
      }
      if (!window.__game?.screen()?.phase || window.__game.clock().pictures < 1) {
        requestAnimationFrame(reveal);
        return;
      }
      release();
      document.getElementById('opening')?.remove();
      removeEventListener('error', error);
    };
    requestAnimationFrame(reveal);
  },{once:true});
  const prefs = new Map();
  window.__previewPreferences = {
    getItem: key=>prefs.get(key) ?? null,
    setItem: (key,value)=>prefs.set(key,String(value))
  };
  const here = path => new URL(path,document.baseURI).href;
  const assets = new Map(Object.entries(manifest).map(([name,meta])=>[here(name),[...meta,name]]));
  const load = window.fetch.bind(window);
  async function loadPack(name, retry = true) {
    // One retry per shared request, including a connection lost after headers.
    try {
      const reply = await load(here(name));
      if (retry && [502, 503, 504].includes(reply.status)) return loadPack(name, false);
      if (!reply.ok) throw new Error('Museum file '+name+' failed to load ('+reply.status+').');
      return await reply.json();
    } catch (error) {
      if (retry && error.name === 'TypeError') return loadPack(name, false);
      throw error;
    }
  }
  // A loader can abandon its own request, but not a sibling in the same pack.
  function member(name, signal) {
    signal?.throwIfAborted();
    let job = packs.get(name);
    if (!job) {
      job = loadPack(name);
      packs.set(name,job);
      const forget = () => { if (packs.get(name) === job) packs.delete(name); };
      job.then(()=>{ if (!opening) forget(); },forget);
    }
    if (!signal) return job;
    return new Promise((resolve,reject)=>{
      const cancel = () => reject(signal.reason);
      signal.addEventListener('abort',cancel,{once:true});
      job.then(resolve,reject).finally(()=>signal.removeEventListener('abort',cancel));
    });
  }
  window.fetch = async (input,init) => {
    const target = input instanceof Request ? input.url : here(input);
    const entry = assets.get(target);
    if (!entry) return load(input,init);
    const [name,length,index,asset] = entry;
    const data = (await member(name,init?.signal ?? input?.signal))[index];
    const zipped = Uint8Array.fromBase64 ? Uint8Array.fromBase64(data) : Uint8Array.from(atob(data), c=>c.charCodeAt(0));
    if (opening && roomFiles.includes(asset)) {
      received.add(asset);
      const status = document.querySelector('#opening p');
      if (status) status.textContent = received.size === roomFiles.length
        ? 'Loading models and lighting…' : 'Loading rooms · '+received.size+' of '+roomFiles.length;
    }
    const decoded = new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'));
    const type = asset.endsWith('.jpg') ? 'image/jpeg' : asset.endsWith('.png') ? 'image/png' : 'application/octet-stream';
    return new Response(decoded,{headers:{'Content-Type':type,'Content-Length':String(length)}});
  };
  // Mirror the existing read-only player state for the browser QA client.
  window.render_game_to_text = () => {
    const g = window.__game, n = g?.night?.(), screen = g?.screen?.();
    const shop = n?.player?.room === 'workshop' ? g.things() : null;
    const passage = n?.player?.room === 'corridor' ? g.things() : null;
    const plant = n?.player?.room === 'plant' ? g.things() : null;
    const staff = n?.player?.room === 'staff' ? g.things() : null;
    const antiq = n?.player?.room === 'antiq' ? g.things() : null;
    const paintings = n?.player?.room === 'paintings' ? g.things() : null;
    const storage = n?.player?.room === 'storage' ? g.things() : null;
    const dock = n?.player?.room === 'dock' ? g.things() : null;
    return JSON.stringify({ phase:screen?.phase ?? 'loading', night:screen?.night, clock:n?.clock, step:n?.step,
      pause:screen?.pause ?? null,
      menu:screen?.title ? { report:screen.last, tip:screen.tip, start:screen.start, retry:screen.retry, vr:screen.vrEntry,
        controls:screen.helpOpen ? screen.help : undefined } : null,
      coordinates:'Metres, +x east, +z south. Camera indices start at 0.', player:n?.player,
      restrooms:n?.player?.room === 'rest' ? g.things().restrooms : undefined,
      plant:plant ? { grate:plant.looseGrate, gap:plant.coverDoors.H7 } : undefined,
      staff:staff ? { chair:staff.staffChair, mugs:staff.makers.find(m => m.code === 'N10'), locker:staff.coverDoors.H6 } : undefined,
      antiquities:antiq ? { pottery:antiq.pottery, lid:antiq.coverDoors.H17, shrine:antiq.coverDoors.H18 } : undefined,
      storage:storage ? { displays:storage.storage, wardrobe:storage.coverDoors.H3, sheets:storage.coverDoors.H4 } : undefined,
      dock:dock ? { freight:dock.dock, bottles:dock.makers.find(m => m.code === 'N3') } : undefined,
      paintings:paintings ? { displays:paintings.gallery, curtain:paintings.coverDoors.H19,
        glasses:paintings.makers.find(m => m.code === 'N26'), confessional:paintings.coverDoors.H20 } : undefined,
      workshop:shop ? { trolley:shop.toolTrolley, tins:shop.makers.find(m => m.code === 'N7') } : undefined,
      corridor:passage ? { cart:passage.cleaningCart, sprays:passage.makers.find(m => m.code === 'N12'), cupboard:passage.coverDoors.H8,
        chairs:passage.stackedChairs, trolley:passage.sheetedTrolley,
        bucket:passage.dripBucket, riser:passage.coverDoors.H10 } : undefined,
      prompt:screen?.prompt, said:screen?.said, route:screen?.route, desk:screen?.desk,
      tabletWords:screen?.tablet ? screen.tabletWords : null, faults:n?.faults, result:n?.result });
  };
  // Wait on the game's fixed steps rather than asking the browser to sleep.
  // Do not alter the simulation clock or the renderer for an interactive tab.
  window.advanceTime = async ms => {
    const frame = () => new Promise(requestAnimationFrame);
    while (!window.__game) await frame();
    const g = window.__game;
    await g.ready;
    if (g.info().mode !== 'live') return;
    const end = g.clock().steps + Math.ceil(Math.max(0,ms)*rate/1000);
    while (!g.clock().paused && g.clock().steps < end) await frame();
  };
}
const js = '('+transport.toString()+')('+JSON.stringify(table)+','+BODY_HZ+');\n';
const wrapper = 'transport-'+hash(js)+'.js';
writeFileSync(join(out,wrapper),js);
const html = join(out,'index.html');
writeFileSync(html,read(html)
  .replace('<html lang="en">','<html lang="en" data-controls="committed">')
  .replace('<title>', '<script src="./'+wrapper+'"></script>\n<title>')
  .replace('<body>', '<body>\n'+mount));
console.log(JSON.stringify({rev,out,controls:'committed',input:'drag only',packedFiles:Object.keys(table).length,
  packs:files(join(out,'packs')).length,raw,encoded:sent,entries:files(out).length}));
