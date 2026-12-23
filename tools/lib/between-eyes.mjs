// R624. Grade the original displays only when the frozen normal draw
// matches them. Take one mesh group out at a time. A projection can be
// behind a wall; RGB within its outline can include other body parts.
// node tools/lib/between-eyes.mjs out/work/PREFIX west late
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {unpack,score} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {load,visits,enemy} from './between-live.mjs';
import {packets} from './between-audit.mjs';
import sharp from 'sharp';
sharp.concurrency(1);sharp.cache(false);

const eq=assert.deepStrictEqual,deg=180/Math.PI;
const state=(f,r,id)=>eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
  [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],id+' frozen state');
function bearing(head,root){
  const a=Math.atan2(head.x-root.at[0],head.z-root.at[2])-head.yaw/deg;
  return Math.atan2(Math.sin(a),Math.cos(a))*deg;
}
function compact(q){
  const {changed,strong,projected,inside,headStrong,box,grid:g,change}=q;
  eq(g.clears,g.changed>=12&&g.meanDifference>=16);
  assert(strong<=changed&&headStrong<=inside&&inside<=projected&&inside<=changed);
  return {changed,strong,projected,inside,headStrong,box,bounds:change.bounds,blocks:g.changed,
    delta:g.meanDifference,passes:g.clears};
}

// Geometry alone can include an occluded head. Conversely the grid can
// clear on the torso with the face outside the picture. Track the outline
// of the projected head AND the effect inside it from dropping the whole
// actor, per eye. Neither certifies that a player can read the face.
export function framing(a,b,n,eye,runs){
  eq([a.length,b.length],[6*n*n,6*n*n]);
  assert(eye===0||eye===1);
  const edge=[0,0,0,0],signal=[0,0,0,0]; // left, top, right, bottom
  let last=-1,area=0,visible=0,l=n,t=n,r=-1,d=-1;
  for(const [start,len] of runs){
    assert(Number.isInteger(start)&&Number.isInteger(len)&&len>0);
    assert(start>last&&start+len<=n*n);
    last=start+len-1;
    for(let i=start;i<=last;i++){
      // A run can cross the seam between rows, but never between eyes.
      const y=Math.floor(i/n),x=i-y*n,p=3*(n*(2*y+eye)+x);
      l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);d=Math.max(d,y);
      const on=+(Math.abs((a[p]+a[p+1]+a[p+2])-(b[p]+b[p+1]+b[p+2]))>9);
      area++;visible+=on;
      if(!x){edge[0]++;signal[0]+=on;}
      if(!y){edge[1]++;signal[1]+=on;}
      if(x===n-1){edge[2]++;signal[2]+=on;}
      if(y===n-1){edge[3]++;signal[3]+=on;}
    }
  }
  const inset=area?Math.min(l,t,n-1-r,n-1-d):null;
  eq(inset===0,edge.some(Boolean));
  return {area,visible,box:area?[l,t,r,d]:null,edge,signal,inset};
}

const rivals=enemy.slice(1);
function actor(a,b,restored,n,heads,r,k,matches){
  const name=enemy[k],root=r.figures[k];
  eq([r.actors[k].id,root.name,heads.length],[name,name,2]);
  const diff=score(a,b,restored,n,heads),eyes=diff.map(compact);
  for(const [i,q] of eyes.entries()){
    q.frame=framing(a,b,n,i,heads[i]);
    eq([q.frame.area,q.frame.visible],[q.projected,q.headStrong]);
  }
  const has=key=>matches&&eyes.every(q=>q[key]>0);
  const both=matches&&eyes.every(q=>q.passes),atHead=has('headStrong');
  const origins=eyes.some(q=>q.changed)?sensitivity(a,b,n,diff.map(q=>q.grid)):null;
  return {name,mode:r.actors[k].mode,drawn:root.shown,at:root.at,
    bearing:r.phase==='night'?bearing(r.head,root):null,eyes,origins,
    both,atHead,clearHead:both&&atHead,changes:has('changed'),strong:has('strong'),
    insetHead:both&&atHead&&eyes.every(q=>q.frame.inset>0),
    projects:eyes.every(q=>q.projected>0),robust:both&&origins.every(q=>q.originsClearing===16)};
}

// 'First' always means first recorded sample. The first twelve steps
// after contact are consecutive. Elsewhere give the preceding sample too.
function moments(views,name){
  const night=views.filter(r=>r.phase==='night'),end=views.filter(r=>r.phase==='caught'&&!r.black);
  const marks=list=>{
    const first={};
    for(const key of ['projects','changes','strong','both','atHead','clearHead','insetHead','robust']){
      const at=list.findIndex(v=>v[name]?.[key]);
      const stamp=v=>v.phase==='night'?v.step:v.age;
      first[key]=at<0?null:{at:stamp(list[at]),previous:at?stamp(list[at-1]):null};
    }
    const clock=v=>v.phase==='night'?v.step:v.age;
    return {first,clear:list.filter(v=>v[name]?.both).map(clock),
      head:list.filter(v=>v[name]?.clearHead).map(clock),
      inset:list.filter(v=>v[name]?.insetHead).map(clock)};
  };
  return {night:marks(night),caught:marks(end)};
}
export async function pictures({v,p,dir,visit}){
  const n=v.eye,{shots}=v,plan=packets(v,p),views=[];
  const files=new Set(['visit.json.gz']);
  const get=name=>{
    assert(!files.has(name));files.add(name);
    const path=join(dir,name);eq(realpathSync(path),resolve(path));
    assert(lstatSync(path).isFile());return read(path);
  };
  let readings=0,i=0,parts;
  while(i<shots.length){
    const s=shots[i++],r=v.log[s.index],id=s.label;
    const liveTablet=s.display.liveTablet===true;
    eq(liveTablet,r.tabletState,id+' live screen');
    const compare=r.phase==='night'&&!liveTablet||(r.phase==='caught'&&!r.caught.black);
    eq([s.part,s.clock,s.step,s.display.frame],[undefined,r.clock,r.game.steps,r.count]);
    eq(s.frames.map(q=>q.mask),compare?[0,1,2,0]:[0]);
    for(const f of s.frames)state(f,r,id);
    if(compare){
      parts??=s.parts;assert(parts.length===2&&parts.every(x=>Number.isSafeInteger(x)&&x>0));
      eq([s.parts,s.head.length],[parts,2],id+' subjects');
      eq(s.frames[0].image.raw,s.frames.at(-1).image.raw,id+' restored PNG');
    }else eq([s.parts,s.head],[undefined,undefined]);
    const [a,u,w,restored]=await unpack(s,get,n);
    if(compare)assert(a.equals(restored),id+' restored RGB');
    readings+=s.frames.length;
    let live=a,shown=id;
    if(s.display.identical===false){
      const q=shots[i++];eq([q.part,q.step,q.clock,q.frames[0].mask],['live',s.step,s.clock,false]);
      state(q.frames[0],r,q.label);[live]=await unpack(q,get,n);shown=q.label;readings++;
      assert(q.frames[0].image.raw!==s.frames[0].image.raw);
    }
    eq([0,1].map(j=>gl(live,n,j)),s.display.gl,id+' packet GL');
    // Do not count an unmodified live CCTV read as a successful restore.
    const matches=liveTablet?null:live.equals(a),black=live.every(x=>x===0);
    if(r.caught?.black||(r.phase!=='title'&&r.veil.cut===1))assert(black,id+' black cut');
    if(r.phase==='title'){
      const age=r.clock-v.interruption.step-v.log[2].clock,last=age===240;
      const fade=last?0:1-(1/hz)/XR.dark.cut;
      eq([id,black,r.veil.cut,r.veil.dark,r.controls.n],['end-'+age,false,fade,fade,last?hz:1]);
    }
    const view={label:id,shown,index:s.index,step:s.step,clock:s.clock,t:r.t,phase:r.phase,
      age:r.phase==='night'?null:r.clock-v.log[2].clock-v.interruption.step,
      body:r.game.phase,room:r.player?.room,hidden:r.player?.hidden,torch:r.torch.on,cut:r.veil.cut,
      dark:r.veil.dark,black,words:r.prompt,whole:r.inside?.map(q=>q.whole),yaw:r.head.yaw,
      grip:r.controls.left.buttons[1],pulses:r.pulses,liveRGB:sha(live),matches};
    if(liveTablet)view.liveTablet=true;
    if(compare){
      view.lamp=actor(a,u,restored,n,s.head[0],r,1,matches);
      view.listener=actor(a,w,restored,n,s.head[1],r,2,matches);
    }
    views.push(view);
  }
  eq(views.length,plan.photos);eq([...files].sort(),readdirSync(dir).sort());
  const phases=Object.fromEntries(rivals.map(k=>[k,moments(views,k)]));
  const summary={mode:v.mode,visit,parts,files:files.size,readings,redraws:plan.redraws,displays:views.length,
    matched:views.filter(q=>q.matches).length,liveOnly:views.filter(q=>!q.matches).map(q=>q.label),
    black:views.filter(q=>q.black).map(q=>q.label),simultaneous:views.filter(q=>q.lamp?.both&&q.listener?.both).map(q=>q.label),
    phases,who:p.who,records:hash(views)};
  return {summary,views};
}
export async function controls({v,p,dir}){
  const s=v.shots[0],f=s.frames[0],get=name=>read(join(dir,name));
  const bad={...f,image:{...f.image,rgb:'wrong'}};
  await assert.rejects(()=>unpack({...s,frames:[bad]},get,v.eye),/original RGB/);
  const [a]=await unpack({...s,frames:[f]},get,v.eye),other=Buffer.from(a);other[0]^=1;
  assert.throws(()=>score(a,a,other,v.eye,s.head[0]),/restoration/);
  const normal=score(a,a,a,v.eye,s.head[0]).map(compact);
  assert(normal.every(q=>!q.passes&&q.changed===0&&q.headStrong===0));
  assert.throws(()=>packets({...v,shots:v.shots.slice(1)}, p));
  const x=Buffer.alloc(96),y=Buffer.alloc(96);
  // Only the right eye changes. Its first row ends at x=3. Check a
  // crossing run, a corner, an interior, an empty head and invalid spans.
  x[21]=10;x[36]=9;x[93]=10;
  const spans=[[3,2],[15,1]];
  eq(framing(x,y,4,1,spans),{area:3,visible:2,box:[0,0,3,3],
    edge:[1,1,2,1],signal:[0,1,2,1],inset:0});
  eq(framing(x,y,4,0,spans).visible,0);
  eq(framing(x,y,4,1,[[5,2]]).inset,1);
  eq(framing(x,y,4,1,[]).inset,null);
  for(const bad of [[[0,2],[1,1]],[[15,2]],[[-1,1]]])assert.throws(()=>framing(x,y,4,1,bad));
  return {corruptRGB:true,changedRestore:true,emptyEffect:true,missingPicture:true,eyeEdges:true};
}
export async function inspect(prefix,selected){
  assert(selected.length);const all=[];
  for(const mode of selected){
    const item=load(prefix+'-'+mode,mode),test=await controls(item);
    const {summary,views}=await pictures(item);
    console.log('Eyes',JSON.stringify({summary,views,test}));all.push(summary);
  }
  console.log('Eyes verified',selected,hash(all));
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,...modes]=process.argv.slice(2);assert(prefix);
  await inspect(prefix,modes.length?modes:visits);
}
