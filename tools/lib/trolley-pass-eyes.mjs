// R603. Verify the displayed eye pair first. Only then compare frozen
// redraws with the stand-in omitted (lights left in place). Diagnostic
// omissions of the trolley, grip, text or shell are never player views.
// node tools/lib/trolley-pass-eyes.mjs PASS_DIRECTORY [CAUGHT_DIRECTORY]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,dt} from './listener-walk.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {apart,contrast,sensitivity} from './xr-booth-meter.mjs';
import {gl} from './xr-edge-pair.mjs';
import {layers,load} from './trolley-pass-live.mjs';
import {packets} from './trolley-pass-check.mjs';
const eq=assert.deepStrictEqual,which=[0,1],degrees=180/Math.PI;
const rel=a=>Math.atan2(Math.sin(a),Math.cos(a))*degrees;
const pair=(a,b,n,head)=>{
  const grid=contrast(a,b,n),change=apart(a,b,n);
  return which.map(j=>{
    const q=compareEye(a,b,n,j,head[j]);
    eq(q.strong,change[j].changed);
    return {...q,change:change[j],grid:grid[j]};
  });
};
const brief=eyes=>eyes&&eyes.map(q=>{
  const g=q.grid;
  eq(g.clears,g.changed>=12&&g.meanDifference>=16);
  return {blocks:g.changed,mean:g.meanDifference,passes:g.clears,pixels:q.strong,
    head:q.projected,headSignal:q.headStrong,bounds:q.change.bounds};
});
const signal=(b,k)=>b[k]+b[k+1]+b[k+2];
// All four combinations. A change after removing a surface might just
// be its background. Compare the figure's own differential with and
// without that surface, at the same pixels and with the same lights.
function interaction(a,b,c,d,n){
  return which.map(e=>{
    let gained=0,lost=0,changed=0,overlap=0,now=0,then=0,different=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x),A=signal(a,i),B=signal(b,i),C=signal(c,i),D=signal(d,i);
      const s=A-B,t=C-D,base=Math.abs(s)>9,removed=Math.abs(t)>9;
      then+=Number(base);now+=Number(removed);changed+=Number(Math.abs(A-C)>9);
      gained+=Number(removed&&!base);lost+=Number(base&&!removed);
      overlap+=Number(base&&removed);different+=Number(Math.abs(s-t)>9);
    }
    eq([overlap+gained,overlap+lost],[now,then]);
    return {foreground:changed,interaction:different,gained,lost,overlap,then,now};
  });
}

function sameFrame(f,r,id){
  eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
    [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],id+' frozen state');
}
function oneLayer(u,s,r,normal,removed,[a,b,restored],n,base){
  const id=u.label,part=u.part,obj=u.object;
  eq([obj.name,obj.prior,obj.visible,obj.matrix.length],[layers[part],1,true,16],id+' object');
  assert(obj.matrix.every(Number.isFinite));
  eq(u.frames.map(f=>[f.off,f.mask]),[[true,false],[true,true],[false,false]]);
  for(const f of u.frames)sameFrame(f,r,id);
  assert(restored.equals(normal),id+' failed restoration');
  const eyes=pair(a,b,n,s.head);
  const change=interaction(normal,removed,a,b,n);
  for(const e of which)eq([change[e].then,change[e].now],[base[e].strong,eyes[e].strong],id+' pixels');
  const foreground=contrast(normal,a,n).map(q=>q.changed);
  return {part,step:r.game.steps,t:r.t,name:obj.name,order:obj.order,eyes:brief(eyes),foreground,change,
    states:u.frames.map(f=>f.image.rgb)};
}

// Use a saved live image if the packet and first redraw differ. Where
// a frozen view is not equivalent, mark the comparison as diagnostic
// only. Do not substitute an easier-to-read redraw for a real cut.
export async function pictures(v,p,dir){
  const n=v.eye,files=new Set(['observations.json.gz','visit.json.gz']),views=[],extra=[];
  const get=name=>{
    assert(!files.has(name));files.add(name);
    const f=join(dir,name);eq(realpathSync(f),resolve(f));
    assert(lstatSync(f).isFile());return read(f);
  };
  const plan=packets(v,p),{shots}=v;
  let parts=0,readings=0,i=0;
  const getFrames=async s=>{readings+=s.frames.length;return unpack(s,get,n);};
  while(i<shots.length){
    const s=shots[i++],r=v.log[s.index],id=s.label;
    const compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq([s.part,s.clock,s.step,s.display.frame],[undefined,r.clock,r.game.steps,r.count]);
    eq(s.frames.map(a=>a.mask),compare?[false,true,false]:[false]);
    for(const f of s.frames)sameFrame(f,r,id);
    if(compare){
      parts||=s.parts;
      eq([s.parts,r.actors[1].id,r.figures[1].name,s.head.length],[parts,'lamp','lamp',2],id);
      assert(parts>0);
    }else eq([s.parts,s.head],[undefined,undefined]);
    const [a,b,restored]=await getFrames(s);
    let live=a,shown=id;
    if(!s.display.identical){
      const q=shots[i++];eq([q.part,q.step,q.clock,q.frames[0].mask],['live',s.step,s.clock,false]);
      sameFrame(q.frames[0],r,q.label);[live]=await getFrames(q);shown=q.label;
      assert(q.frames[0].image.raw!==s.frames[0].image.raw);
    }
    eq(which.map(j=>gl(live,n,j)),s.display.gl,id+' packet GL');
    const matches=live.equals(a),black=live.every(x=>x===0);
    if(r.caught?.black||r.veil.cut===1)assert(black,id+' black cut');
    const eyes=compare?score(a,b,restored,n,s.head,r.rays):null;
    const result=brief(eyes),both=!!result?.every(e=>e.passes),heads=!!result?.every(e=>e.headSignal>0);
    const actor=r.actors?.[1],root=r.figures?.[1],angle=root?.at?
      rel(Math.atan2(r.head.x-root.at[0],r.head.z-root.at[2])-r.head.yaw/degrees):null;
    const record={label:id,shown,index:s.index,step:s.step,clock:s.clock,t:r.t,phase:r.phase,body:r.game.phase,
      age:r.catch?.steps,lunge:r.caught?.k,torch:r.torch.on,mode:actor?.mode,drawn:root?.shown,at:root?.at,
      yaw:r.head.yaw,bearing:angle,hidden:r.player?.hidden,cut:r.veil.cut,dark:r.veil.dark,black,
      words:r.prompt,liveRGB:sha(live),matches,eyes:result,both,heads};
    if(p.payload.inspect.includes(s.step)){
      eq([matches,r.phase,r.player.hidden,r.torch.on,r.tabletState,r.hide.on,r.hide.byBand,r.veil.cut],
        [true,'night','H9',false,false,true,true,0],id);
      const c=v.beats[r.t/dt].track[1];eq(c.id,'lamp');
      record.distance=c.fromCover;record.route=c.path;
      record.origins=sensitivity(a,b,n,eyes.map(q=>q.grid));
      for(const part of Object.keys(p.payload.layers)){
        const u=shots[i++];eq(u.part,part);
        extra.push(oneLayer(u,s,r,a,b,await getFrames(u),n,eyes));
      }
    }
    views.push(record);
  }
  eq(views.length,plan.photos);
  eq(extra.length,p.payload.inspect.length*Object.keys(p.payload.layers).length);
  eq([...files].sort(),readdirSync(dir).sort());
  const player=views.filter(q=>q.matches&&q.both),night=player.filter(q=>q.phase==='night');
  const caught=player.filter(q=>q.phase==='caught');
  const summary={mode:v.mode,count:views.length,parts,readings,files:files.size,
    matched:views.filter(q=>q.matches).length,liveOnly:views.filter(q=>!q.matches).map(q=>q.label),
    layers:extra.length,black:views.filter(q=>q.black).map(q=>q.label),
    night:night.map(q=>[q.step,q.t]),lunge:caught.map(q=>q.age),
    nightHeads:night.filter(q=>q.heads).map(q=>q.step),lungeHeads:caught.filter(q=>q.heads).map(q=>q.age),
    records:hash(views),surfaces:hash(extra)};
  return {views,extra,summary};
}
export async function check(dir,mode){
  const {v,plan:p,visit}=load(dir,mode);
  const report=await pictures(v,p,dir);
  const bad={...v,shots:[...v.shots]},s=bad.shots[0];
  bad.shots[0]={...s,display:{...s.display,gl:s.display.gl.map(q=>({...q,lit:-1}))}};
  await assert.rejects(()=>pictures(bad,p,dir),/packet GL/);
  bad.shots[0]={...s,frames:s.frames.map((q,j)=>j===1?{...q,image:{...q.image,rgb:'bad'}}:q)};
  await assert.rejects(()=>pictures(bad,p,dir),/original RGB/);
  if(mode==='pass'){
    const j=bad.shots.findIndex(q=>q.part==='edge');assert(j>0);
    bad.shots[0]=s;const a=bad.shots[j];
    bad.shots[j]={...a,object:{...a.object,name:layers.hem}};
    assert.throws(()=>packets(bad,p),/layer/);
  }
  return {visit,...report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length===1||args.length===2);
  const all=[];
  for(const [i,dir] of args.entries()){
    const a=await check(dir,i?'caught':'pass');all.push(a);
    for(const q of a.views)console.log('Player display',JSON.stringify(q));
    for(const q of a.extra)console.log('Single removal',JSON.stringify(q));
    console.log('Stereo result',JSON.stringify(a.summary));
  }
  console.log('Trolley eyes',hash(all));
}
