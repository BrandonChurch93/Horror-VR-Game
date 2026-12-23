// R607. Only the actual stereo display is a player picture. Read the
// unchanged clock, omit the Lamplighter, restore all its meshes, and
// keep the resulting comparison separate if the redraw is different.
// node tools/lib/trolley-outage-eyes.mjs NOW [LATER [NOW_OFF [LATER_OFF]]]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {schedules,saved} from './trolley-outage-live.mjs';
import {packets,order} from './trolley-outage-check.mjs';
import sharp from 'sharp';

const eq=assert.deepStrictEqual,deg=180/Math.PI;
const state=(f,r,id)=>eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
  [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],id+' frozen state');
function compact(q){
  const {changed,strong,projected,inside,headStrong,box,grid:g,change}=q;
  eq(g.clears,g.changed>=12&&g.meanDifference>=16);
  assert(strong<=changed&&headStrong<=inside&&inside<=projected&&inside<=changed);
  return {changed,strong,projected,inside,headStrong,box,bounds:change.bounds,blocks:g.changed,
    delta:g.meanDifference,passes:g.clears};
}
export async function pictures(v,p,dir){
  const n=v.eye,{shots}=v,plan=packets(v,p),views=[];
  const files=new Set(['observations.json.gz','visit.json.gz']);
  const get=name=>{
    assert(!files.has(name));files.add(name);
    const path=join(dir,name);eq(realpathSync(path),resolve(path));
    assert(lstatSync(path).isFile());return read(path);
  };
  let readings=0,parts=0,i=0;
  while(i<shots.length){
    const s=shots[i++],r=v.log[s.index],id=s.label;
    const compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq([s.part,s.clock,s.step,s.display.frame],[undefined,r.clock,r.game.steps,r.count]);
    eq(s.frames.map(q=>q.mask),compare?[false,true,false]:[false]);
    for(const f of s.frames)state(f,r,id);
    if(compare){
      parts||=s.parts;
      eq([s.parts,r.actors[1].id,r.figures[1].name,s.head.length],[parts,'lamp','lamp',2],id);
      assert(parts>0);
    }else eq([s.parts,s.head],[undefined,undefined]);
    const [a,b,restored]=await unpack(s,get,n);
    readings+=s.frames.length;
    let live=a,shown=id;
    if(!s.display.identical){
      const q=shots[i++];eq([q.part,q.step,q.clock,q.frames[0].mask],['live',s.step,s.clock,false]);
      state(q.frames[0],r,q.label);[live]=await unpack(q,get,n);shown=q.label;readings++;
      assert(q.frames[0].image.raw!==s.frames[0].image.raw);
    }
    eq([0,1].map(j=>gl(live,n,j)),s.display.gl,id+' packet GL');
    const matches=live.equals(a),black=live.every(x=>x===0);
    if(r.caught?.black||(r.phase!=='title'&&r.veil.cut===1))assert(black,id+' black cut');
    // At the boundary the room stays black under the title board.
    // Require that board in both eyes instead of counting another
    // black catch sample or ignoring the transition altogether.
    if(r.phase==='title'){
      eq([id,black,r.veil.cut,r.veil.dark],id==='end-180'?[id,false,1,1]:['end-240',false,0,0]);
      if(id==='end-180')for(const e of [0,1]){
        const left=197-10*e;
        let inside=0,ink=0,outside=0;
        for(let y=0;y<n;y++)for(let x=0;x<n;x++){
          const j=3*((2*y+e)*n+x),level=Math.max(live[j],live[j+1],live[j+2]);
          if(x>=left&&x<left+256&&y>=256&&y<400){
            inside+=+(level>0);ink+=+(level>=150);
          }else outside+=+(level>0);
        }
        eq([inside,outside],[256*144,0],id+' title bounds');assert(ink>0);
      }
    }
    const diff=compare?score(a,b,restored,n,s.head,r.rays):null;
    const eyes=diff?.map(compact)??null,whole=eyes?.every(q=>q.passes)??false,heads=eyes?.every(q=>q.headStrong>0)??false;
    // Check alignment sensitivity on every pre-contact display where
    // the figure changes even one pixel. There are 16 possible origins.
    const origins=diff&&r.phase==='night'&&eyes.some(q=>q.changed)?sensitivity(a,b,n,diff.map(e=>e.grid)):null;
    const root=r.figures?.[1],g=r.game,actor=r.actors?.[1],angle=root?.at?
      Math.atan2(r.head.x-root.at[0],r.head.z-root.at[2])-r.head.yaw/deg:null;
    views.push({label:id,shown,index:s.index,step:s.step,clock:s.clock,t:r.t,phase:r.phase,age:r.catch?.steps,
      body:g.phase,room:r.player?.room,hidden:r.player?.hidden,torch:r.torch.on,cut:r.veil.cut,dark:r.veil.dark,black,
      words:r.prompt,glove:r.fit.leftShown,grip:r.cur?.held,travel:r.cur?.d,pulses:r.pulses,
      out:r.camerasOut,tablet:g.tablet,physical:r.tabletState,page:r.page?.words,whole:r.boardState.eyes?.map(e=>e.worst<=1),mode:actor?.mode,drawn:root?.shown,at:root?.at,
      yaw:r.head.yaw,bearing:angle===null?null:Math.atan2(Math.sin(angle),Math.cos(angle))*deg,
      liveRGB:sha(live),matches,eyes,origins,both:matches&&whole,heads:matches&&heads});
  }
  eq(views.length,plan.photos);eq([...files].sort(),readdirSync(dir).sort());
  const nights=views.filter(q=>q.phase==='night'&&q.matches);
  const tail=views.filter(q=>q.phase==='caught'&&q.matches);
  const change=q=>q.eyes?.some(e=>e.changed),mark=q=>q.eyes?.some(e=>e.projected);
  const summary={mode:p.mode,count:views.length,parts,readings,files:files.size,
    matched:views.filter(q=>q.matches).length,liveOnly:views.filter(q=>!q.matches).map(q=>q.label),
    black:views.filter(q=>q.black).map(q=>q.label),
    nightAny:nights.filter(change).map(q=>q.step),nightProjected:nights.filter(mark).map(q=>q.step),
    nightBoth:nights.filter(q=>q.both).map(q=>q.step),nightHeads:nights.filter(q=>q.heads).map(q=>q.step),
    lungeAny:tail.filter(change).map(q=>q.age),lungeBoth:tail.filter(q=>q.both).map(q=>q.age),
    lungeHeads:tail.filter(q=>q.heads).map(q=>q.age),records:hash(views)};
  return {views,summary};
}
export async function check(item,dir){
  const {v,plan:p,visit}=item,report=await pictures(v,p,dir);
  const shots=[...v.shots],s=shots[0];
  shots[0]={...s,display:{...s.display,gl:s.display.gl.map(q=>({...q,lit:-1}))}};
  await assert.rejects(()=>pictures({...v,shots},p,dir),/packet GL/);
  shots[0]={...s,frames:s.frames.map((q,j)=>j===1?{...q,image:{...q.image,rgb:'bad'}}:q)};
  await assert.rejects(()=>pictures({...v,shots},p,dir),/original RGB/);
  shots[0]={...s,frames:s.frames.map((q,j)=>j===2?{...q,head:null}:q)};
  await assert.rejects(()=>pictures({...v,shots},p,dir),/frozen state/);
  return {visit,...report};
}

// Test the actual two images, not the engine's text metadata or titles.
// The two visits use the same schedule including release of X. At the
// first lift the tablet may not yet be level or readable.
async function pixels(item,step){
  const {v,dir,views}=item,q=views.find(q=>q.step===step&&q.phase==='night');
  assert(q);
  const frame=v.shots.find(t=>t.label===q.shown).frames[0];
  const bytes=read(join(dir,q.shown+'.webp'));
  eq(sha(bytes),frame.image.webp);
  const rgb=await sharp(bytes,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(sha(rgb),q.liveRGB);eq(rgb.length,6*v.eye*v.eye);
  return {image:rgb,live:q.liveRGB,display:v.log[q.index]};
}

function measure(a,b,e,n){
  const band=()=>({count:0,bounds:[n,n,-1,-1],rows:[]});
  const all=band(),amber=band(),green=band();
  function mark(obj,x,y){
    const q=obj.bounds;
    q[0]=Math.min(q[0],x);q[1]=Math.min(q[1],y);q[2]=Math.max(q[2],x);q[3]=Math.max(q[3],y);
    const r=obj.rows.at(-1);
    if(r&&y<=r[1]+1){r[1]=y;r[2]++;}else obj.rows.push([y,y,1]);
    obj.count++;
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const j=3*((2*y+e)*n+x),r=a[j],g=a[j+1],l=a[j+2];
    if(r===b[j]&&g===b[j+1]&&l===b[j+2])continue;
    mark(all,x,y);
    // Same amber range as recorder-pixels. The green range excludes
    // the warm card and the near-black body. These are pixel counts,
    // not OCR and not a claim of legibility on hardware.
    if(r>150&&r<236&&g>85&&g<187&&l>25&&l<140&&r>1.17*g)mark(amber,x,y);
    if(g>135&&g>r+10&&g>l+5)mark(green,x,y);
  }
  for(const q of [amber,green,all])if(!q.count)q.bounds=null;
  return {all,amber,green};
}
export async function matched(on,off){
  const now=on.v.mode==='now';
  eq([on.v.mode,off.v.mode],now?['now','nowOff']:['later','laterOff']);
  const common=on.views.filter(q=>q.phase==='night'&&off.views.some(p=>q.step===p.step)).map(q=>q.step);
  eq(common,now?[8369,15929,15960,15961]:[8369,15989,19770,19771,19831,19890,19891,19920,19955,19980,20030,20170]);
  const result=[];
  for(const k of common){
    const [a,b]=await Promise.all([pixels(on,k),pixels(off,k)]);
    for(const key of ['head','rig','figures','actors','camerasOut','t','rule'])eq(a.display[key],b.display[key],key+' '+k);
    const eyes=[0,1].map(e=>measure(a.image,b.image,e,on.v.eye));
    if(!a.display.tabletState)eq(a.live,b.live,'same view after tablet '+k);
    eq(eyes.every(q=>!q.all.count),a.live===b.live);
    if(k===19831||k===19890){
      assert(eyes.every(q=>q.all.count>0),'missing raised picture');
      const broken=structuredClone(eyes);
      const bad=Buffer.from(a.image);bad[3*10]^=1;
      assert.notDeepEqual(measure(bad,b.image,0,on.v.eye),broken[0]);
      eq(measure(bad,b.image,1,on.v.eye),broken[1]);
    }
    result.push({step:k,live:a.live,control:b.live,physical:a.display.tabletState,eyes});
  }
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);assert(dirs.length>0&&dirs.length<=4);
  const plans=await schedules(),out=[],items={};
  for(const [i,dir] of dirs.entries()){
    const mode=order[i],item=saved(dir,plans[mode]);
    const r=await check(item,dir);out.push(r);
    items[mode]={...item,dir,views:r.views};
    for(const q of r.views)console.log('Player pair',mode,JSON.stringify(q));
    console.log('Eye counts',JSON.stringify(r.summary));
  }
  for(const mode of ['now','later'])if(items[mode+'Off']){
    const pair=await matched(items[mode],items[mode+'Off']);
    for(const r of pair)console.log('Tablet difference',mode,JSON.stringify(r));
    out.push(pair);
  }
  console.log('Stereo proof',hash(out));
}
