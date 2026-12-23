// R605. Only the actual stereo display is a player picture. Read the
// unchanged clock, omit the Lamplighter, restore all its meshes, and
// keep the resulting comparison separate if the redraw is different.
// node tools/lib/trolley-stride-eyes.mjs OPEN [ONE [TWO]]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {schedules,saved} from './trolley-stride-live.mjs';
import {packets} from './trolley-stride-check.mjs';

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
    if(r.caught?.black||r.veil.cut===1)assert(black,id+' black cut');
    const diff=compare?score(a,b,restored,n,s.head,r.rays):null;
    const eyes=diff?.map(compact)??null,whole=eyes?.every(q=>q.passes)??false,heads=eyes?.every(q=>q.headStrong>0)??false;
    // Check alignment sensitivity on every pre-contact display where
    // the figure changes even one pixel. There are 16 possible origins.
    const origins=diff&&r.phase==='night'&&eyes.some(q=>q.changed)?sensitivity(a,b,n,diff.map(e=>e.grid)):null;
    const root=r.figures?.[1],g=r.game,actor=r.actors?.[1],angle=root?.at?
      Math.atan2(r.head.x-root.at[0],r.head.z-root.at[2])-r.head.yaw/deg:null;
    views.push({label:id,shown,index:s.index,step:s.step,clock:s.clock,t:r.t,phase:r.phase,age:r.catch?.steps,
      body:g.phase,room:r.player?.room,hidden:r.player?.hidden,torch:r.torch.on,cut:r.veil.cut,dark:r.veil.dark,black,
      words:r.prompt,glove:r.fit.leftShown,grip:r.breaker?.panel?.held,lever:r.breaker?.panel?.local,
      fixed:r.breaker?.panel?.broken===false,mode:actor?.mode,drawn:root?.shown,at:root?.at,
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
export function paired([open,one,two]){
  const match=(a,b,stop,count)=>{
    const select=r=>r.views.filter(q=>q.phase==='night'&&q.step<stop)
      .map(({clock,...q})=>q);
    const x=select(a),y=select(b);eq(x,y,'same eyes up to '+stop);eq(x.length,count);
    return {count,last:x.at(-1).step,hash:hash(x)};
  };
  // The body moves on 6712 but the rig still draws the previous pose
  // at alpha zero. 6740 is the next photograph, not the next step.
  const grip=match(open,one,5896,3),stop=match(one,two,6713,20);
  eq(stop.last,6712);
  const after=[one,two].map(r=>r.views.find(q=>q.step>stop.last));
  eq(after.map(q=>[q.step,q.mode]),[[6740,'patrol'],[6740,'chase']]);
  const split=after.map(q=>q.liveRGB);
  assert(split[0]!==split[1]);
  return {grip,stop,next:after[0].step,split};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);assert(dirs.length>0&&dirs.length<=3);
  const plans=await schedules(),out=[];
  for(const [i,dir] of dirs.entries()){
    const mode=['open','one','two'][i],item=saved(dir,plans[mode]);
    const r=await check(item,dir);out.push(r);
    for(const q of r.views)console.log('Player pair',mode,JSON.stringify(q));
    console.log('Eye counts',JSON.stringify(r.summary));
  }
  if(out.length===3)console.log('Shared eyes',JSON.stringify(paired(out)));
  console.log('Stereo proof',hash(out));
}
