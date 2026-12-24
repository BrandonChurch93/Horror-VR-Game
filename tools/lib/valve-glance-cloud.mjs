// R645. Verify the one managed call against the sealed installation, the
// actual tracked inputs and the rules replay. Reconstruct every held draw
// from its lossless modulo residual, never from the exported JPEGs.
import assert from 'node:assert/strict';
import {readFileSync,realpathSync,readdirSync,statSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,delivery} from './topple-id.mjs';
import {manifest} from './valve-glance-stage.mjs';
import {plans,managed,driver,init} from './valve-glance-live.mjs';
import {plans as chasePlans,managed as chase} from './lobby-chase-live.mjs';
import {plans as stridePlans,managed as stride} from './rail-stride-live.mjs';
import {plans as coatPlans,managed as coat} from './coat-live.mjs';
import {plans as drapePlans,managed as drape} from './drape-live.mjs';
import {plans as impactPlans,managed as impact} from './impact-live.mjs';
import {plans as slipPlans,managed as slip} from './slip-live.mjs';
import {plans as veilPlans,managed as veil,extra} from './veil-live.mjs';
import {plans as floodPlans,managed as flood} from './flood-live.mjs';
import {plans as refugePlans,managed as refuge} from './refuge-live.mjs';
import {plans as shroudPlans,managed as shroud} from './shroud-live.mjs';
import {plans as relayPlans,managed as relay} from './relay-office-live.mjs';
import {plans as glassPlans,managed as glass} from './glass-live.mjs';
import {plans as porticoPlans,managed as portico} from './portico-live.mjs';
import {plans as daybreakPlans,managed as daybreak} from './daybreak-live.mjs';
import {plans as folioPlans,managed as folio} from './folio-live.mjs';
import {plans as parallaxPlans,managed as parallax} from './parallax-live.mjs';
import {plans as shrinePlans,managed as shrine} from './shrine-live.mjs';
import {plans as thresholdPlans,managed as threshold} from './threshold-live.mjs';
import {plans as jambPlans,managed as jamb} from './jamb-live.mjs';
import {plans as latticePlans,managed as lattice} from './lattice-live.mjs';
import {plans as fusePlans,managed as fuse} from './fuse-live.mjs';
import {plans as fluePlans,managed as flue} from './flue-live.mjs';
import {plans as chillerPlans,managed as chiller} from './chiller-live.mjs';
import {plans as spillPlans,managed as spill} from './spill-live.mjs';
import {replay} from './valve-glance-check.mjs';
import {engine} from './dock-throw-replay.mjs';
import {feeds} from './tablet-motion-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const routes={
  hunt496:[chasePlans,chase],stride497:[stridePlans,stride],coat498:[coatPlans,coat],
  drape499:[drapePlans,drape],impact500:[impactPlans,impact],slip501:[slipPlans,slip],veil502:[veilPlans,veil],
  flood503:[floodPlans,flood],refuge504:[refugePlans,refuge],shroud505:[shroudPlans,shroud],
  relay506:[relayPlans,relay],glass507:[glassPlans,glass],portico508:[porticoPlans,portico],
  daybreak509:[daybreakPlans,daybreak],folio510:[folioPlans,folio],parallax511:[parallaxPlans,parallax],
  stoop512:[parallaxPlans,parallax],shrine513:[shrinePlans,shrine],threshold514:[thresholdPlans,threshold],
  jamb515:[jambPlans,jamb],lattice516:[latticePlans,lattice],fuse517:[fusePlans,fuse],flue518:[fluePlans,flue],
  chiller519:[chillerPlans,chiller],spill520:[spillPlans,spill]
};
function file(root,key){
  assert(key&&!key.includes('..')&&!key.startsWith('/')&&/^[\w./-]+$/.test(key),key);
  const p=join(root,key);eq(realpathSync(p),resolve(p));assert(statSync(p).isFile());
  return readFileSync(p);
}
const list=root=>readdirSync(root,{recursive:true}).filter(k=>statSync(join(root,k)).isFile()).sort();

export function catalogue(stage,folder,trial=null,variant=trial?'ink493':'glance492',control=null){
  const volumes={glance492:'horror-vr-glance-492',ink493:'horror-vr-ink-493',rail494:'horror-vr-rail-494',
    focus495:'horror-vr-focus-495',hunt496:'horror-vr-hunt-496',stride497:'horror-vr-stride-497',
    coat498:'horror-vr-coat-498',drape499:'horror-vr-drape-499',impact500:'horror-vr-impact-500',
    slip501:'horror-vr-slip-501',veil502:'horror-vr-veil-502',flood503:'horror-vr-flood-503',
    refuge504:'horror-vr-refuge-504',shroud505:'horror-vr-shroud-505',relay506:'horror-vr-relay-506',
    glass507:'horror-vr-glass-507',portico508:'horror-vr-portico-508',daybreak509:'horror-vr-daybreak-509',
    folio510:'horror-vr-folio-510',parallax511:'horror-vr-parallax-511',stoop512:'horror-vr-stoop-512',
    shrine513:'horror-vr-shrine-513',threshold514:'horror-vr-threshold-514',jamb515:'horror-vr-jamb-515',
    lattice516:'horror-vr-lattice-516',fuse517:'horror-vr-fuse-517',flue518:'horror-vr-flue-518',
    chiller519:'horror-vr-chiller-519',spill520:'horror-vr-spill-520'};
  assert(Object.hasOwn(volumes,variant));
  eq(!!trial,variant!=='glance492');
  const seal=file(stage,'site.json'),site=JSON.parse(seal),code=file(stage,'tests.json');
  eq(!!control,['focus495','stride497','coat498','drape499','impact500','shroud505','glass507','folio510','threshold514','jamb515'].includes(variant));
  const spec=Object.hasOwn(routes,variant)?routes[variant][0]():plans(!!control);
  eq(sha(file(stage,'iwer.js')),driver);
  eq(sha(code),sha(JSON.stringify(spec)+'\n'));eq(Object.keys(site),control?['game','old']:['game']);
  const {rows,summary}=site.game;
  const expected=trial??{game,tree:delivery.expectedTree,manifest};
  if(trial){
    assert.notEqual(trial.game,game);assert.notEqual(trial.manifest,manifest);
    eq(summary,trial);
  }
  eq([summary.game,summary.tree,summary.manifest,hash(rows),rows.length],
    [expected.game,expected.tree,expected.manifest,expected.manifest,135]);
  const assets=new Map();
  for(const [key,n,h] of rows){
    const buf=file(join(stage,'site'),key);eq([buf.length,sha(buf)],[n,h],key);
    assets.set(key,h);
  }
  eq([assets.size,assets.get(summary.asset),assets.get('index.html')],[135,summary.js,summary.html]);
  const paths=[...assets.keys()],oldAssets=new Map();
  if(control){
    eq(site.old.summary,control);eq(hash(site.old.rows),control.manifest);
    if(variant==='jamb515'){
      eq(trial.game,'4fba1ddfbad12b6c7bd16346b87737934d281e48');
      eq(trial.manifest,'2dba7e3dc41871d9a7648fac8b0a0ac60cbe96c133d3fb5c406b1ad6b166377f');
      eq(control.game,'1863b3e33fb48ca0385e12bf7f40ece9888bad67');
      eq(control.manifest,'a99cdc19ae59589e0f4b1b14dda7f76df0d60118a28bdcedc53a9a4bf9fbcb63');
    }else if(variant==='threshold514'){
      eq(trial.game,'1863b3e33fb48ca0385e12bf7f40ece9888bad67');
      eq(trial.manifest,'a99cdc19ae59589e0f4b1b14dda7f76df0d60118a28bdcedc53a9a4bf9fbcb63');
      eq(control.game,'1e3f521ee0d002ef647d46b7a566087bfe79f9d5');
      eq(control.manifest,'e858a614af8b85a851d7ea00b49379b04dcb772956657e99b41b4a92a5f46ee3');
    }else if(variant==='folio510'){
      eq(trial.game,'d97697293451c16bdeada28d222782673ca4d8fb');
      eq(trial.manifest,'5c32dfb2b4ee450c700e95b31aac4d72c7849dd06f6d6d0bab9d5e7a4bb031e9');
      eq(control.game,'da3dbcd4b1168befa57a5d65c0e06099e1c55837');
      eq(control.manifest,'ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca');
    }else if(variant==='glass507'){
      eq(trial.game,'da3dbcd4b1168befa57a5d65c0e06099e1c55837');
      eq(trial.manifest,'ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca');
      eq(control.game,'a5f56aa1f0fb20e343b3d86032b6e30066597c2d');
      eq(control.manifest,'74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c');
    }else if(variant==='shroud505'){
      eq(trial.game,'a5f56aa1f0fb20e343b3d86032b6e30066597c2d');
      eq(trial.manifest,'74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c');
      eq(control.game,'9b1e0e6375258ff765344459ca96b6fbe2dfdfc0');
      eq(control.manifest,'cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f');
    }else if(variant==='impact500'){
      eq(trial.game,'9b1e0e6375258ff765344459ca96b6fbe2dfdfc0');
      eq(trial.manifest,'cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f');
      eq(control.game,'cd5c423d4b609d2d4312d95a6908b4c5e4896cde');
      eq(control.manifest,'3764bd788b74943dd36d445b3d0f74c175b4d7de7f760e143bd5716ab8afb5af');
    }else if(variant==='drape499'){
      eq(trial.game,'cd5c423d4b609d2d4312d95a6908b4c5e4896cde');
      eq(trial.manifest,'3764bd788b74943dd36d445b3d0f74c175b4d7de7f760e143bd5716ab8afb5af');
      eq(control.game,'532231b90a811ee03efe9712913ad5e2ee7f4452');
      eq(control.manifest,'39ee0fbc4b7d99a1f41d13cc63caab962173fe2494a7908a3ec718086a14d652');
    }else if(variant==='coat498'){
      eq(control.game,'fc787920007ec57d7235a2b499d0cb0d387a3215');
      eq(control.manifest,'6bfe033a6a8ec1c6bb41f56948ecfa8a9a36e934b5b186b94ed6b02fcde1f67a');
      eq(trial.game,'532231b90a811ee03efe9712913ad5e2ee7f4452');
    }else if(variant==='stride497'){
      eq(control.game,'82c96802666ec059e19caafeb5dc7e7aeef6cf25');
      eq(control.manifest,'b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9');
    }else{
      eq(control.game,'c7c96c94ca1783d2f42baba0d0c10afd3ac7ef72');
      eq(control.manifest,'e49e4156668df81a2ee8fa378d6fd98e47e11b598eb27a54e101cdc6a277f247');
    }
    for(const [key,n,h] of site.old.rows){
      if(key===control.asset||key==='index.html'){
        const path='old/'+key,buf=file(join(stage,'site'),path);
        eq([buf.length,sha(buf)],[n,h]);paths.push(path);
      }else eq(assets.get(key),h);
      oldAssets.set(key,h);
    }
    eq([oldAssets.size,paths.length,oldAssets.get(control.asset),oldAssets.get('index.html')],
      [135,137,control.js,control.html]);
  }
  eq(list(join(stage,'site')),paths.sort());
  const bytes=file(folder,'receipt.json'),receipt=sha(bytes),r=JSON.parse(bytes),t=r.test;
  console.log('Receipt',receipt,r.host,t?.name,r.active,r.line,r.error);
  eq([r.game,r.stage,r.programs,r.volume,r.receipt,r.errors,r.active,r.ok],
    [expected.game,sha(seal),sha(code),volumes[variant],
     '/'+expected.game+'/receipt.json',[],null,true]);
  assert(/T4/.test(r.host)&&/NVIDIA.*T4/.test(t.name)&&t.name.includes('Vulkan'));
  assert(!/swiftshader|llvmpipe|softpipe/i.test(t.name));
  const test=Buffer.from(Array.from({length:64},(_,i)=>i%8<4?[255,0,255,255]:[0,255,0,255]).flat());
  eq([t.valid,t.errors,t.readback],[true,[],sha(test)]);
  eq(r.passes.map(p=>p.label),Object.keys(spec.cases));eq(r.passes[0].label,'probe');
  eq(Object.keys(r.entries).sort(),r.returned);eq(list(folder),['receipt.json',...r.returned].sort());
  const files=new Set();
  function collect(key){
    const buf=file(folder,key);eq(r.entries[key],[buf.length,sha(buf)],key);
    assert(!files.has(key));files.add(key);return buf;
  }
  return {receipt,r,assets,summary,files,collect,oldAssets};
}

export async function decode(s,n,get){
  const b={},fetched=new Map();
  for(const f of s.frames){
    const {mode:m,copy,image,rgb}=f;
    assert(!Object.hasOwn(b,m)&&!Object.hasOwn(f,'url'));
    if(copy!==null){
      assert(!image&&fetched.has(copy),m);
      b[m]=fetched.get(copy);
    }else{
      const key='step-'+(s.step+(s.age??0))+'-'+m+'.webp',buf=get(key);
      const pair=s.audit&&extra.includes(m)&&m.endsWith('Enemy')?m.slice(0,-5):null;
      const full=m==='live'||!!s.audit&&['scenery','both','structure'].includes(m);
      eq(image,{file:key,webp:sha(buf),delta:!full,...pair?{base:pair}:{}});
      eq(buf.toString('ascii',8,16),'WEBPVP8L');
      const {info,data}=await sharp(buf).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels,data.length],[2*n,n,3,6*n*n]);
      if(image.delta){
        const base=b[pair??'live'];assert(base);
        for(let j=0;j<data.length;j++)data[j]=(data[j]+base[j])&255;
      }
      b[m]=data;fetched.set(m,data);
    }
    eq(sha(b[m]),rgb,s.label+' '+m+' RGB');
    eq(f.gl,[0,1].map(e=>gl(b[m],n,e)),s.label+' '+m+' GL');
  }
  if(b.held)assert(b.held.equals(b.again),s.label+' not restored');
  return b;
}

export async function verify(stage,folder,measure=null,trial=null,variant,control=null){
  const c=catalogue(stage,folder,trial,variant,control);
  const {receipt,r,files,collect}=c;
  const visits={},stats=[],e=await engine(),views=[];
  for(const row of r.passes){
    const mode=row.label,get=k=>collect(mode+'/'+k);
    const p=Object.hasOwn(routes,variant)?routes[variant][1](mode):managed(mode);
    const {summary,assets}=mode.startsWith('old')?{summary:control,assets:c.oldAssets}:c;
    const zip=get('visit.json.gz'),v=JSON.parse(gunzipSync(zip)),n=p.eye;
    eq(v.summary,summary);
    eq([v.init,v.card,v.version,row.gl],[sha(init),r.test.name,r.browser,
      {renderer:r.test.name,err:0,lost:false,losses:0}]);
    eq(row.load,{name:v.card,card:v.card,webgl2:true,commit:summary.game.slice(0,7),
      tier:'quest',seed:p.watchRail?p.query.seed:666,lost:false,losses:0,glError:0});
    for(const key of v.assets)assert(assets.has(key),key);
    for(const key of ['index.html',summary.asset,'props/rack.glb'])eq(v.assets.filter(x=>x===key).length,1,key);
    const check=variant==='spill520'?(await import('./spill-check.mjs')).replay:
      variant==='chiller519'?(await import('./chiller-check.mjs')).replay:
      variant==='flue518'?(await import('./flue-check.mjs')).replay:
      variant==='fuse517'?(await import('./fuse-check.mjs')).replay:
      variant==='lattice516'?(await import('./lattice-check.mjs')).replay:
      variant==='jamb515'?(await import('./jamb-check.mjs')).replay:
      variant==='threshold514'?(await import('./threshold-check.mjs')).replay:
      variant==='shrine513'?(await import('./shrine-check.mjs')).replay:
      variant==='stoop512'?(await import('./stoop-check.mjs')).replay:
      variant==='parallax511'?(await import('./parallax-check.mjs')).replay:
      variant==='folio510'?(await import('./folio-check.mjs')).replay:
      variant==='daybreak509'?(await import('./daybreak-check.mjs')).replay:
      variant==='portico508'?(await import('./portico-check.mjs')).replay:
      variant==='glass507'?(await import('./glass-check.mjs')).replay:
      variant==='relay506'?(await import('./relay-office-check.mjs')).replay:
      variant==='shroud505'?(await import('./shroud-check.mjs')).replay:
      variant==='refuge504'?(await import('./refuge-check.mjs')).replay:
      variant==='flood503'?(await import('./flood-check.mjs')).replay:
      !p.watchRail?replay:['slip501','veil502'].includes(variant)?(await import('./slip-check.mjs')).replay:
      variant==='impact500'?(await import('./impact-check.mjs')).replay:
      variant==='drape499'?(await import('./drape-check.mjs')).replay:(await import('./coat-check.mjs')).replay;
    const u=await check(v,p,e,summary);
    eq([row.shots,row.packets,row.ticks,row.step,row.rgb],
      [u.shots,u.packets,u.callbacks,p.marks[0],v.shots[0].frames[0].rgb]);
    assert(row.seconds>0&&row.span[1]-row.span[0]>30);
    if(mode==='probe'&&['refuge504','relay506','glass507','portico508','daybreak509','folio510','parallax511','stoop512','shrine513','threshold514','jamb515'].includes(variant))
      eq([row.step,u.shots,v.shots[0].draw.drawn,v.log.at(-1).tabletWords.lines[1]],
         [7637,1,true,'Nothing broken right now.']);
    else if(mode==='probe'&&['lattice516','fuse517','flue518','chiller519','spill520'].includes(variant))
      eq([row.step,u.shots,v.shots[0].draw.drawn,v.log.at(-1).game.focus,v.log.at(-1).cur.code],
         [4384,1,false,{kind:'hide',i:19},'H20']);
    else if(mode==='probe'&&variant==='flood503')
      eq([row.step,u.shots,v.shots[0].draw.drawn,v.log.at(-1).tabletWords.lines[1]],
         [4729,1,true,'Broken: Burst pipe (Storage)']);
    else if(mode==='probe')eq([row.step,u.shots,v.shots[0].draw.drawn,v.log.at(-1).prompt],
      [Object.hasOwn(routes,variant)?2640:440,1,false,'Cloakroom rail: rail empty']);
    // R659 has an actual outage and camera switch. Its independent shutter
    // check returns the times after checking each lens and readback.
    const cams=['relay506','glass507','portico508','daybreak509','folio510','parallax511','stoop512','shrine513','threshold514','jamb515','lattice516','fuse517','flue518','chiller519','spill520'].includes(variant)?u.shutter.times:feeds({...v,cams:v.cameras});
    let drift=0,copies=0;
    for(const s of v.shots){
      const b=await decode(s,n,get),q=v.log[s.index],d=s.draw;
      copies+=s.frames.filter(f=>f.copy!==null).length;
      if(b.held&&!b.live.equals(b.held))drift++;
      eq([d.feed,!!d.board,!!s.letters],[false,!!q.prompt,!!q.prompt]);
      if(d.camera>=0){
        // The security readbacks span the session. Night 2 resets the
        // body counter, not the exposure index of the last closed tablet.
        if(p.daybreak&&q.night===2)eq([d.camera,d.drawn,q.game.tablet],[cams.length-1,false,false]);
        else assert(cams[d.camera]<=s.step);
      }
      for(const [i,z] of d.eyes.entries())eq(z.vp,[i*n,0,n,n]);
      if(d.drawn)eq(d.tiles,Array.from({length:9},(_,j)=>String(j+1)));
      if(measure)views.push(await measure(p,s,q,b));
    }
    const item={mode,n,...u,feeds:cams.length,copies,drift,zip:sha(zip),assets:hash(v.assets)};
    console.log('Verified',JSON.stringify(item));
    visits[mode]=v;stats.push(item);
  }
  eq([...files].sort(),r.returned);
  const sum=k=>stats.reduce((a,b)=>a+b[k],0);
  const totals=Object.fromEntries(['packets','steps','callbacks','shots','frames','feeds','copies','drift'].map(k=>[k,sum(k)]));
  totals.files=files.size;totals.logs=stats.length;
  eq(totals.frames-totals.copies+totals.logs,files.size);
  console.log('Cloud verified',receipt,hash(stats),JSON.stringify(totals));
  return {visits,stats,receipt,totals,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [stage,folder]=process.argv.slice(2);
  await verify(stage,folder);
}
