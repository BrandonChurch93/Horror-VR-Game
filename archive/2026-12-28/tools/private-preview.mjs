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
// An optional, separately identified controls rehearsal for a private QA copy.
// No changes to the checkout or dist. A stale scratch directory by itself must
// never influence a build. Only these three reviewed inputs can be substituted.
const proof = process.env.PREVIEW_CONTROLS_SHA256;
const overrides = new Map();
if (proof) {
  const list = ['game.js','input.js','screens.js'];
  const manifest = list.map(f=>{
    const code = read('out/work/preview-controls/'+f);
    overrides.set(resolve('src/game',f),code);
    return createHash('sha256').update(code).digest('hex')+'  '+f+'\n';
  }).join('');
  assert.equal(createHash('sha256').update(manifest).digest('hex'),proof,'Wrong controls candidate');
}
const used = new Set();
const controls = {name:'private-controls-rehearsal',enforce:'pre',load(id) {
  if (!overrides.has(id)) return null;
  used.add(id);
  return overrides.get(id);
},transform(code,id) {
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
await build({ logLevel:'warn', plugins:[controls], build:{ outDir:out, copyPublicDir:false, emptyOutDir:true },
  define:{ __HVG_PLAYTEST_TAB__:'true', 'globalThis.localStorage':'globalThis.__previewPreferences', 'window.localStorage':'globalThis.__previewPreferences' } });
assert.equal(used.size,overrides.size);
const entryText = read(entry(out));
assert(entryText.includes(rev) && entryText.includes('Drag with the left mouse button'));
for(const f of files(out).filter(name=>/\.(js|html)$/.test(name))){
  assert(!/localStorage|sessionStorage|indexedDB|pointerlock|fullscreen/i.test(read(join(out,f))), 'Unsupported host API: '+f);
}
const table = {};
let raw = 0, sent = 0;
mkdirSync(join(out,'packs'),{ recursive:true });
for (const name of production) {
  const ext = extname(name);
  if (name === 'index.html' || ['.js','.json'].includes(ext)) continue;
  const src = join('dist', name), dest = join(out, name);
  if (['.jpg','.png'].includes(ext)) {
    if (name.endsWith('_2k.jpg')) continue;
    mkdirSync(dirname(dest),{ recursive:true });
    copyFileSync(src,dest);
    continue;
  }
  assert(['.exr','.glb','.u8'].includes(ext), 'Unrecognised asset: '+name);
  const bytes = readFileSync(src);
  if (existsSync(dest)) {
    assert(readFileSync(dest).equals(bytes), 'Build mismatch: '+name);
    rmSync(dest); // generated duplicate in the preview directory only
  }
  const pack = JSON.stringify(gzipSync(bytes,{ level:4 }).toString('base64'));
  assert(gunzipSync(Buffer.from(JSON.parse(pack),'base64')).equals(bytes));
  const file = 'packs/'+hash(pack)+'.json';
  writeFileSync(join(out,file),pack);
  table[name] = [file,bytes.length];
  raw += bytes.length; sent += pack.length;
}
assert(Object.keys(table).some(k=>k.includes('rooms/sculpture.')) && Object.keys(table).some(k=>k.endsWith('.u8')));

// A real, credited in-game still on the host's loading layer. The live title,
// controls, renderer and all played frames stay in the game. Do not present
// an invented percentage: the two tiers load different subsets of the pack.
const cover = files('deliver').find(f=>f.startsWith('Horror VR Game - 435 - ') && f.endsWith('.jpg'));
assert(cover, 'Missing court loading still 435');
copyFileSync(join('deliver',cover),join(out,'court.jpg'));
const mount = `<style>
#opening{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;justify-content:flex-end;
padding:clamp(24px,6vw,100px);color:#eee8da;background:#050913 linear-gradient(0deg,rgba(2,4,11,.96),transparent 60%)}
#opening img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.86;z-index:-2}
#opening:before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#03060df5,transparent 57%);z-index:-1}
#opening h1{font:600 clamp(30px,4.2vw,68px)/1.1 Georgia,serif;letter-spacing:.035em;margin:0 0 .4em}
#opening p{font:400 clamp(15px,1.25vw,19px)/1.45 system-ui,sans-serif;margin:0;color:#c6beae}
/* The private embedded frame can be narrower than the game's desktop list. */
@media(max-width:460px){
  div:has(>#settings-line){padding-inline:15px;overflow-y:auto;justify-content:safe center!important}
  div:has(>#settings-line)>div:first-child{font-size:clamp(28px,8vw,38px)!important}
  #settings-list{box-sizing:border-box;min-width:0!important;width:100%;padding:10px!important}
  #settings-list>div{gap:6px!important;flex-wrap:wrap}
}
</style>
<div id="opening" role="status"><img src="./court.jpg" alt=""><h1>Horror VR Game</h1><p>Loading the museum…</p></div>`;

// This function runs in the page, before Vite's module. Match only exact local
// paths in the pack list. Image tags, scripts and ordinary JSON load normally.
function transport(manifest, rate) {
  // Report an actual startup failure rather than covering it with the still.
  let failed = false;
  const error = () => {
    failed = true;
    const text = document.querySelector('#opening p');
    if (text) text.textContent = 'The museum could not load. Refresh this tab in a WebGL 2 browser.';
  };
  addEventListener('error', error);
  addEventListener('DOMContentLoaded', () => {
    const reveal = () => {
      if (failed || document.getElementById('note')?.textContent?.startsWith('Could not start:')) {
        error();
        return;
      }
      if (!window.__game?.screen()?.title || window.__game.clock().pictures < 1) {
        requestAnimationFrame(reveal);
        return;
      }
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
  const assets = new Map(Object.entries(manifest).map(([name,meta])=>[here(name),meta]));
  const load = window.fetch.bind(window);
  window.fetch = async (input,init) => {
    const target = input instanceof Request ? input.url : here(input);
    const entry = assets.get(target);
    if (!entry) return load(input,init);
    const [name,length] = entry;
    const reply = await load(here(name),{ signal:init?.signal ?? input?.signal });
    if (!reply.ok) throw new Error('Museum file '+name+' failed to load ('+reply.status+').');
    const data = await reply.json();
    const zipped = Uint8Array.fromBase64 ? Uint8Array.fromBase64(data) : Uint8Array.from(atob(data), c=>c.charCodeAt(0));
    const decoded = new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(decoded,{headers:{'Content-Type':'application/octet-stream','Content-Length':String(length)}});
  };
  // Mirror the existing read-only player state for the browser QA client.
  window.render_game_to_text = () => {
    const g = window.__game, n = g?.night?.(), screen = g?.screen?.();
    return JSON.stringify({ phase:screen?.phase ?? 'loading', clock:n?.clock, step:n?.step,
      coordinates:'Metres, +x east, +z south. Camera indices start at 0.', player:n?.player,
      prompt:screen?.prompt, faults:n?.faults, result:n?.result });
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
    while (g.clock().steps < end) await frame();
  };
}
const js = '('+transport.toString()+')('+JSON.stringify(table)+','+BODY_HZ+');\n';
const wrapper = 'transport-'+hash(js)+'.js';
writeFileSync(join(out,wrapper),js);
const html = join(out,'index.html');
writeFileSync(html,read(html)
  .replace('<html lang="en">','<html lang="en" data-controls="'+(proof||'committed')+'">')
  .replace('<head>','<head>\n<script src="./'+wrapper+'"></script>')
  .replace('<body>', '<body>\n'+mount));
console.log(JSON.stringify({rev,out,controls:proof||'committed',input:'drag only',packedFiles:Object.keys(table).length,raw,encoded:sent,entries:files(out).length}));
