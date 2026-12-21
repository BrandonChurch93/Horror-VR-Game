// R498. Read one completed visit in place. No site, renderer or game
// required. node tools/lib/egress-read.mjs MODE DIRECTORY R497_CLEAR
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {eye} from './van-xr-route.mjs';
import {get,original} from './van-entry-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {gl} from './xr-edge-pair.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {clearPlan} from './doorway-peek.mjs';
import {expanded,interval,fade} from './doorway-route.mjs';
import {transport,sight,darkAt,step,active} from './doorway-observe.mjs';
import {scriptFor} from './egress-live.mjs';
import {route,opening,reach,press,push,begin,free,gripAt} from './egress-route.mjs';

const eq=assert.deepEqual,blank=Buffer.alloc(6*eye*eye),zero=[0,1].map(i=>gl(blank,eye,i));
const gap=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i]));
const xy=r=>[r.game.x,r.game.z];
const rounded=x=>+x.toFixed(6);
export function pick(v,k){
  const r=step(v,k);assert(r,'missing body step '+k);return r;
}
// The extra readings include the door path and two controller views.
// Retain a finite length limit even for those larger observations.
export function record(dir,name='visit'){
  assert(['visit','observations'].includes(name));
  const path=join(dir,name+'.json.gz');
  eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
  const b=read(path),bytes=gunzipSync(b,{maxOutputLength:32e6});
  return {record:sha(b),data:JSON.parse(bytes),length:bytes.length};
}
export function origin(dir){
  const {data:v,record}=get(dir,'visit');
  eq(record,'71c2a2afd67bec1c9dc955a466f7281d2c7fc0edb31fbc692db181aac3227f61');
  const p=clearPlan(2048,2280);
  transport(v);packets(v,p);
  eq([v.beats.length,hash(v.beats)],[opening/per,'c38d388ec7edf7946186e769fce8207abb143857485e8f32b81b1d4ef6a76eda']);
  return {v,record,held:expanded(p.payload.rows)};
}
export function prefix(v,base){
  const before=v.beats.slice(0,opening/per);
  eq(before,base.v.beats,'changed opening rules');
  const repeated=expanded(v.log.filter(q=>q.i!==null).map(q=>q.controls)).slice(0,opening);
  eq(repeated,base.held,'changed input on the way to the cupboard');
  const a=pick(v,opening),b=pick(base.v,opening);
  for(const k of ['game','player','actors','t','rule','rig','head','cur','pulses','last','hand','jar'])
    eq(a[k],b[k],'different '+k+' at the end of the previous check');
  eq([a.game.hidden,a.game.phase,a.t,a.actors[2].mode,a.game.torch,a.game.tablet],[7,'hidden',43.75,'search',false,false]);
  const giveup=v.beats.filter(b=>b.events.some(e=>e.type==='giveup'&&e.who==='listener'));
  eq(giveup[0]?.witness.t,46.75);
  eq(v.beats.flatMap(q=>q.events.filter(e=>e.type==='break').map(e=>[e.job,q.witness.t]))[0],['J7',35.75]);
  return {from:base.record,held:hash(repeated),movement:repeated.length,
    rules:hash(before),ticks:before.length,through:a.t,giveup:giveup[0].witness.t};
}

// Check each GL readout against the step that consumed the input. For
// EVERY retained checkpoint, independently compare the actual moving
// PNG with its first stationary read. Check later reads separately.
export function aligned(v,p){
  eq([v.program,v.commands],[sha(scriptFor(p.payload)),p.commands]);
  eq(v.log.length,v.displays.length);
  const marks=new Map(v.shots.map(s=>[s.index,s])),black=[];
  eq(marks.size,v.shots.length);
  for(const [i,d] of v.displays.entries()){
    const r=v.log[i],s=marks.get(i);
    eq([d.n,d.count,d.clock,d.body,d.phase,d.aligned],
      [r.controls.n,r.count,r.clock,r.game.steps,r.phase,true],'stale frame '+i);
    assert(Number.isFinite(d.unlike)&&d.unlike>=0&&d.unlike<=255);
    eq(d.eyes.length,2);
    for(const [j,e] of d.eyes.entries()){
      eq([e.eye,e.x,e.y,e.width,e.height],[j?'right':'left',j*eye,0,eye,eye]);
      assert(e.mean>=0&&e.mean<=255&&e.lit>=0&&e.lit<=1&&/^[0-9a-f]{1,8}$/.test(e.hash));
    }
    if(s){
      eq([d.samePNG,d.original,d.count+1],[true,undefined,s.frames[0].frame],s.label);
      eq(d.eyes,s.frames[0].gl,'different moving pixels '+s.label);
    }else eq([d.samePNG,d.original],[undefined,undefined]);
    if(d.eyes.some(e=>e.mean===0)){
      eq(d.eyes,zero);eq(d.unlike,0);black.push([i,d.body,d.phase]);
    }
  }
  return {aligned:v.displays.length,equal:marks.size,readout:hash(v.displays),black};
}
export function pushOut(v,p){
  const guard=p.mode==='stay',window=interval(reach+1,reach+37).map(k=>pick(v,k));
  const grips=window.map(r=>r.controls.left.buttons[1]);
  eq(grips,window.map(r=>+(!guard&&r.game.steps>=press&&r.game.steps<=push)));
  assert(window.every(r=>r.controls.n===1&&r.controls.left.axes.slice(2).every(q=>q===0)));
  const a=pick(v,press),b=pick(v,push-1),c=pick(v,push);
  eq([a.cur.code,a.cur.mode,a.cur.need,a.cur.rest],['H8','out',.15,gripAt]);
  const residual=[];
  for(let j=0;j<=push-press;j++){
    const q=pick(v,press+j),on=gripAt.map((x,i)=>x+a.cur.way[i]*.151*j/(push-press));
    residual.push(gap(q.hand,on));
    eq([q.game.phase,q.pulses],['hidden',1+Number(!guard&&j===push-press)]);
    if(j<push-press)eq(q.cur.held,!guard);
  }
  assert(Math.max(...residual)<1e-5);
  const before=gap(b.hand,gripAt),after=gap(c.hand,gripAt);
  assert(before<a.cur.need&&after>a.cur.need);
  const trace={reach:reach+1,squeeze:guard?null:press,need:a.cur.need,
    at:c.game.steps,lastShort:before,travel:after,errors:Math.max(...residual),
    edge:c.cur.d,pulses:c.pulses,hand:hash(window.map(r=>r.hand))};
  const post=active(v).filter(r=>r.game.steps>=opening);
  if(guard){
    assert(post.every(r=>r.game.phase==='hidden'&&r.player.hidden==='H8'&&r.pulses===1&&
      !r.cur?.held&&gap(xy(r),[10.45,10.5])<1e-8));
    assert(!v.beats.some(b=>b.input.leave||b.events.some(e=>e.type==='unhide')));
    return {...trace,leaving:null,free:null};
  }
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step+1),[begin]);
  eq(v.beats.filter(b=>b.events.some(e=>e.type==='unhide')).map(b=>b.step+1),[free]);
  const black=interval(begin,free-1).map(k=>pick(v,k)),first=pick(v,free);
  for(const r of black){
    eq([r.game.phase,r.controls.n,r.pulses,darkAt(v,r.i)],['exiting',1,2,true]);
  }
  eq([first.game.phase,first.game.hidden,first.t,first.game.pace,first.torch.on],
    ['free',-1,53.25,'still',false]);
  assert(gap(xy(first),[10.45,11.4])<1e-6);
  const xyz=r=>[r.rig.x,r.rig.y,r.rig.z];
  const jump=gap(xyz(first),xyz(black.at(-1)));
  const samples=interval(free,free+fade).map(k=>pick(v,k));
  const vanish=samples.find(r=>r.veil.cut===0);
  for(const r of samples){
    eq([r.controls.n,darkAt(v,r.i)],[1,false]);
    assert(Math.abs(r.veil.cut-Math.max(0,1-(r.game.steps-free+1)/fade))<1e-10);
  }
  const opened=vanish.game.steps;
  return {...trace,leaving:begin,free,atExit:xy(first),covered:black.length,
    lastCovered:xyz(black.at(-1)),jump,opened,byOpen:gap(xy(first),xy(vanish)),
    fade:hash(samples.map(r=>[r.game.steps,r.veil.cut,...v.displays[r.i].eyes.map(e=>e.mean)]))};
}
// Keep the R493 decoder and contrast thresholds. At the final tablet
// sample the second and third draws agree with one another but not the
// moving view. Never use that sample as evidence for or against sight.
export function tabletChange(v,s,[normal,omitted,restored]){
  const r=v.log[s.index],d=v.displays[s.index];
  eq([v.mode,s.label,s.step,v.eye,r.phase,r.game.tablet,r.tablet,r.attached],
     ['sneak','step-7203',7203,320,'night',true,true,true]);
  eq([r.words.jobs,r.words.sheet,r.t,r.rays],[[],'Nothing broken right now.',120,[0,0]]);
  eq([d.samePNG,d.eyes],[true,s.frames[0].gl]);
  assert(!normal.equals(restored)&&omitted.equals(restored));
  eq(s.frames[1].gl,s.frames[2].gl);eq(s.frames[1].image,s.frames[2].image);
  const delta=[0,1].map(i=>{
    const {changed,box,coarse}=compareEye(normal,restored,v.eye,i,s.head[i]);
    eq(coarse,r.rays[i]);return {changed,box};
  });
  eq(delta,[{changed:16,box:[100,126,105,128]},{changed:16,box:[73,126,78,128]}]);
  return {label:s.label,delta,original:sha(normal),repeat:sha(restored)};
}

async function examine(v,dir){
  const files=new Set(['observations.json.gz','visit.json.gz']),photos=[],drift=[];
  const get=f=>{
    assert(!files.has(f));files.add(f);
    const path=join(dir,f);eq(realpathSync(path),resolve(path));
    assert(lstatSync(path).isFile());return read(path);
  };
  let last=-1,parts;
  eq(v.eye,eye);
  for(const s of v.shots){
    assert(Number.isSafeInteger(s.index)&&s.index>last);last=s.index;
    const r=v.log[s.index],a=r.actors?.[2],p=r.figures?.[2];
    eq([s.clock,s.step],[r.clock,r.game.steps]);
    const compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq(s.frames.map(f=>f.mask),compare?[false,true,false]:[false]);
    if(compare){
      parts??=s.parts;assert(parts>0);eq(s.parts,parts);eq(a.id,'listener');
    }else eq([s.parts,s.head],[undefined,undefined]);
    for(const [i,f] of s.frames.entries()){
      eq(f.frame,r.count+1+i,s.label);
      eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
        [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],s.label);
    }
    const images=await unpack(s,get,eye),[rgb,removed,repeat]=images;
    const black=rgb.every(x=>x===0);
    if(r.caught?.black)assert(black,'a lit frame after the catch cut');
    let eyes=null;
    if(compare){
      if(rgb.equals(repeat))eyes=score(rgb,removed,repeat,eye,s.head,r.rays);
      else drift.push(tabletChange(v,s,images));
    }
    let sum=0;
    for(let k=0;k<rgb.length;k+=6*eye)
      for(let x=k;x<k+3*eye;x++)sum+=Math.abs(rgb[x]-rgb[x+3*eye]);
    eq(sum/(eye*eye)/3,v.displays[s.index].unlike);
    photos.push({label:s.label,phase:r.phase,body:r.game.phase,clock:r.clock,step:r.game.steps,
      catchStep:r.catch?.steps,t:r.t,offered:r.cur?.code,words:r.lines,hidden:r.player?.hidden,
      actor:a?.mode,drawn:p?.shown,at:p?.at,cut:r.veil.cut,black,eyes,rgb:s.frames[0].image.rgb});
  }
  eq([...files].sort(),readdirSync(dir).sort());
  return {photos,drift};
}
export async function inspect(mode,dir,base){
  const {data:v,record:visit,length}=record(dir),obs=record(dir,'observations');
  eq(original(v),obs.data);eq(hash(original(v)),hash(obs.data));eq(v.mode,mode);
  const p=route(mode),net=transport(v),timing=packets(v,p),changes=events(v);
  const display=aligned(v,p),fixed=prefix(v,base),hand=pushOut(v,p);
  const {photos,drift}=await examine(v,dir);
  const view=sight(v,photos);
  const {black,...screen}=display;
  const proof={mode,visit,observations:obs.record,length,net,timing,commands:v.commands,program:v.program,
    card:v.card,version:v.version,rules:hash(v.beats),ticks:v.beats.length,
    screen:{...screen,black:black.length,drift,restored:photos.filter(p=>p.eyes).length},
    fixed,hand,eyes:view.hash,counts:view.counts};
  return {proof,v,p,view,photos,changes,dir};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,prior,...extra]=process.argv.slice(2);eq(extra,[]);
  const {proof,view}=await inspect(mode,dir,origin(prior));
  console.log('Visit',JSON.stringify(proof));console.log('Eyes',JSON.stringify(view.rows));
}
