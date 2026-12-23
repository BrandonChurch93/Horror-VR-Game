// R643: offline verification of the managed batch. The NVIDIA and software
// browsers need not choose the same fonts or return the same RGB values.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,realpathSync,statSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver} from './van-xr-live.mjs';
import {scene,measureRoom,rejectedA} from './pass-room.mjs';
import {compareBrowsers,contrasts} from './pass-controls.mjs';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './pass-id.mjs';
import {stock} from './pass-build.mjs';
import {rack} from './rack-build.mjs';
import {verifyVisit,observeScene,points} from './pass-live.mjs';
import {routes,tests,schedule,returned,init} from './pass-stage.mjs';
import {verifyPair,readEyes,local} from './pass-pair.mjs';
const eq=assert.deepStrictEqual;
function file(root,name){
  assert(/^[\w./-]+$/.test(name)&&!name.includes('..')&&!name.startsWith('/'));
  const p=join(root,name);eq(resolve(p),realpathSync(p));assert(statSync(p).isFile());
  return readFileSync(p);
}
function list(root){
  return readdirSync(root,{recursive:true}).filter(k=>statSync(join(root,k)).isFile()).sort();
}
export async function verify(stage,folder,diagnosis=false){
  const seal=file(stage,'site.json'),pkg=JSON.parse(seal);
  const script=file(stage,'tests.json'),rows=new Map(),names=new Set();
  eq(sha(file(stage,'iwer.js')),driver);
  eq(sha(script),sha(JSON.stringify(await tests())+'\n'));
  eq(pkg.base.summary,stock);
  eq([pkg.trial.summary.game,pkg.trial.summary.tree],[game,delivery.expectedTree]);
  for(const [side,q] of Object.entries(pkg)){
    const count=135;
    eq([q.rows.length,hash(q.rows)],[count,q.summary.manifest]);
    const catalog=new Map();
    for(const [key,n,h] of q.rows){
      const path=(side==='trial'&&[q.summary.asset,'index.html'].includes(key)?'trial/':'')+key;
      const b=file(join(stage,'site'),path);eq([b.length,sha(b)],[n,h],path);
      names.add(path);catalog.set(key,h);
    }
    eq([catalog.size,catalog.get(q.summary.asset),catalog.get('index.html')],[count,q.summary.js,q.summary.html]);
    eq(catalog.get('props/rack.glb'),rack);rows.set(side,catalog);
  }
  const common=[...rows.get('base')].filter(([key,h])=>rows.get('trial').get(key)===h);
  eq(common.length,133);
  eq(names.size,137);eq(list(join(stage,'site')),[...names].sort());
  const raw=file(folder,'receipt.json'),r=JSON.parse(raw),t=r.test;
  console.log('Receipt',sha(raw),r.host,t?.name,r.active,r.error);
  const prefix=r.prefix,root='/'+game+(prefix?'-remaining':'');
  eq([r.game,r.stage,r.programs,r.volume,r.receipt,r.errors,r.active,r.ok],
    [game,sha(seal),sha(script),'horror-vr-pass-490',root+'/receipt.json',[],null,true]);
  assert(/T4/.test(r.host)&&/NVIDIA.*T4/.test(t.name)&&t.name.includes('Vulkan'));
  assert(!/SwiftShader|softpipe|llvmpipe/i.test(t.name));
  const bytes=Buffer.from(Array.from({length:64},(_,i)=>i%8<4?[255,0,255,255]:[0,255,0,255]).flat());
  eq([t.valid,t.errors,t.readback],[true,[],sha(bytes)]);
  const expected=['trial-probe',...routes.slice(1).flatMap(k=>['base-'+k,'trial-'+k])];
  eq(r.passes.map(p=>p.label),expected);
  // A continuation retains the byte-exact original receipt and uses a
  // different root. An allocation check is not a new gameplay outcome.
  if(prefix){
    eq(sha(Buffer.from(prefix.raw)),prefix.sha256);
    const prev=JSON.parse(prefix.raw);
    const end=prev.passes.length;assert(end>0&&end<expected.length);
    eq([prev.receipt,prev.active,prev.ok,prev.errors,prev.error],
      ['/'+game+'/receipt.json',expected[end-1],false,[],undefined]);
    for(const k of ['game','stage','programs','volume','host','browser','flags','test'])eq(prev[k],r[k],k);
    eq(prev.passes,r.passes.slice(0,end));
    const earlier=name=>expected.slice(0,end).includes(name.split('/')[0]);
    eq(prev.entries,Object.fromEntries(Object.entries(r.entries).filter(([k])=>earlier(k))));
    eq(prev.returned,r.returned.filter(earlier));
    assert(prefix.resumed>=end&&prefix.resumed<=expected.length&&prefix.probes.length>0);
    const {seconds,...gate}=prev.passes[0];
    for(const p of prefix.probes){
      const {seconds,...result}=p;assert(seconds>0);
      eq(result,gate,'fresh stereo gate');
    }
    console.log('Checkpoint',prefix.sha256,prev.passes.length,Object.keys(prev.entries).length,
      prefix.resumed,prefix.probes.length);
  }
  eq(list(folder),['receipt.json',...r.returned].sort());
  const kept=new Set(),shipped=new Set(),visits={};
  for(const name of r.returned){
    const b=file(folder,name);eq([b.length,sha(b)],r.entries[name],name);
  }
  for(const row of r.passes){
    const [side,mode]=row.label.split('-'),p=schedule(mode),dir=join(folder,row.label);
    const bytes=file(dir,'visit.json.gz'),v=JSON.parse(gunzipSync(bytes)),visit=sha(bytes),summary=pkg[side].summary;
    const record=visits[row.label]={dir,v,visit,p};
    eq([v.summary,v.script,v.program,v.iwer,v.init,v.commands,v.query,v.mode,v.eye],
      [summary,summary.js,sha(p.code),driver,sha(init),p.commands,p.query,mode,640]);
    eq([v.failed,v.errors,v.blocked,v.stop,!!v.interruption,v.device],[[],[],[],null,p.caught,'Meta Quest 3']);
    eq([v.log.map(x=>x.controls),v.log.map(x=>x.k),v.shots.map(s=>s.step)],[p.rows,p.payload.steps,p.marks]);
    eq(v.sceneReader,sha(observeScene));
    const {ticks:tick}=verifyVisit(v,p);
    eq(v.assets.filter(k=>k==='props/rack.glb').length,1);
    const files=rows.get(side);
    assert(v.assets.every(k=>files.has(k)));
    for(const name of ['index.html',summary.asset,'props/shield.glb','props/gauntlet.glb','rooms/armour.glb'])eq(v.assets.filter(s=>s===name).length,1);
    eq([v.card,v.version,row.gl],[t.name,r.browser,{renderer:t.name,err:0,lost:false,losses:0}]);
    eq(row.load,{name:t.name,card:t.name,commit:summary.game.slice(0,7),tier:'quest',seed:p.query.seed,
      lost:false,losses:0,glError:0,webgl2:true});
    eq([v.log.length,v.ticks.length,v.shots.length],[row.packets,row.ticks,row.shots]);
    eq([row.packets,row.ticks,row.shots],[p.rows.length,p.last,p.marks.length]);
    const key=v.shots.filter(s=>s.step===2442);eq(key.length,1);const f=key[0].frames[0];
    eq([row.step,row.rgb],[2442,f.rgb]);assert(row.span[1]-row.span[0]>30&&row.seconds>0);
    const doc=row.label+'/visit.json.gz';shipped.add(doc);kept.add(doc);
    for(const s of v.shots){
      const a=s.frames[0],k=s.step,rec=v.log[s.index],study=p.inspect.includes(k);
      eq([s.label,s.clock,k,a.frame,a.mask,a.draws],['step-'+k,rec.clock,rec.k,rec.frame,0,rec.draws]);
      eq(s.frames.map(q=>q.mask),study?[0,2]:[0]);
      if(study)eq([s.impact.length,s.restore.gl,s.restore.identical],[2,a.gl,true]);
      for(const [i,view] of s.frames.entries()){
        eq([view.image.file,view.image.rgb],[s.label+(i?'-off':'')+'.webp',view.rgb]);
        const name=row.label+'/'+view.image.file;
        assert(!kept.has(name));kept.add(name);eq(r.entries[name][1],view.image.webp);
        assert(r.entries[name][0]>0);
        for(const digest of [view.rgb,...view.eyes,view.image.webp])assert(/^[0-9a-f]{64}$/.test(digest));
        eq(view.eyes.length,2);
        eq(view.gl.map(q=>[q.eye,q.width,q.height]),[['left',640,640],['right',640,640]]);
        eq([view.draws.error,view.draws.omit,view.draws.skipped],[0,false,0]);
        assert(view.draws.canvas>0);
        if(returned(side,mode,k))shipped.add(name);
      }
      // Every other returned exposure is decoded in verifyPair, including
      // all retained omissions. The stereo gate is intentionally unpaired.
      if(mode==='probe')await readEyes(dir,s,true);
    }
    console.log('Visit',row.label,visit,tick,v.log.length,v.ticks.length,v.shots.length,row.rgb);
  }
  eq([...kept].sort(),Object.keys(r.entries).sort());
  eq([...shipped].sort(),r.returned);
  const stop=visits['trial-probe'].v,live=visits['trial-level'].v;
  eq(stop.ticks,live.ticks.slice(0,stop.ticks.length));
  eq(stop.beats,live.beats.slice(0,stop.beats.length));
  const at=live.shots.find(s=>s.step===2442);
  // The gate must reproduce the first running state on the long visit.
  const probe=stop.shots[0].frames[0],same=at.frames[0];
  eq([probe.eyes,probe.rgb,probe.head,probe.rig],[same.eyes,same.rgb,same.head,same.rig]);
  eq(stop.log.at(-1).now,live.log[at.index].now);
  const pairs={};
  for(const mode of routes.slice(1)){
    const a=visits['base-'+mode],b=visits['trial-'+mode];
    const {result,data}=await verifyPair(a,b,mode,true,diagnosis);
    if(['level','down','aisle'].includes(mode))eq(Object.keys(data).map(Number),points);
    pairs[mode]=result;
  }
  const ids=['base','trial'],level=ids.map(k=>visits[k+'-level']);
  const env=await scene(join(stage,'..','trial490'));
  if(diagnosis)eq(game,'8fb738ea5fd38402982d7fc6139b54b7a8dbdc3d');
  const space=(diagnosis?rejectedA:measureRoom)(env,level,true);
  // The turn is an input, not a second location. Compare only body, event
  // and posed-world data across head directions, never cross-renderer RGB.
  const reference=local(join(stage,'..')),engines=[];
  for(const [i,side] of ids.entries()){
    const level=visits[side+'-level'].v,turned=visits[side+'-aisle'].v;
    const byStep=new Map(level.log.map(row=>[row.k,row]));
    for(const kind of ['aisle','down']){
      const q=visits[side+'-'+kind].v;
      eq(q.beats,level.beats);
      for(const row of q.log){
        if(!row.now?.figure?.space)continue;
        const other=byStep.get(row.k).now;
        eq([row.now.at,row.now.eye,row.now.phase],[other.at,other.eye,other.phase]);
        const posed=({views,...fixed})=>fixed;
        eq(posed(row.now.figure.space),posed(other.figure.space),'different world pose '+row.k);
      }
    }
    const control=reference[i].v;
    eq([control.commands,control.program,control.sceneReader],[turned.commands,turned.program,turned.sceneReader]);
    eq(control.log.map(q=>q.controls),turned.log.map(q=>q.controls));
    eq(control.beats,turned.beats);engines.push(compareBrowsers(control.ticks,turned.ticks));
  }
  eq(pairs.back.last,50.25);eq(pairs.hide.last,69.5);eq(pairs.safeBack.last,69.5);
  eq(engines[0],engines[1]);
  const outcomes=contrasts(visits,'base');eq(outcomes,contrasts(visits,'trial'));
  console.log('Browser checks',JSON.stringify(engines[0]));
  console.log('Controller checks',JSON.stringify(outcomes));
  return {decision:diagnosis?'REJECT A':'geometry checked',room:hash(space),controls:hash(outcomes),engines:hash(engines[0]),receipt:sha(raw),total:kept.size,
    retrieved:shipped.size,card:t.name,labels:expected,pairs:hash(pairs)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [stage,folder,...extra]=process.argv.slice(2);assert(!extra.length||extra.length===1&&extra[0]==='diagnose-A');
  console.log('Verified hardware',JSON.stringify(await verify(stage,folder,!!extra.length)));
}
