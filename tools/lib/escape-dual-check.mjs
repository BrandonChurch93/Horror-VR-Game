// R463 · Compare the same physical input on two *compiled* versions.
// A draw call is not proof of visible text. Use the timed eye readbacks
// for visibility and the canvas actually drawn for whole-letter tests.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Vector3} from 'three';
import {sha,digest} from './locker-night.mjs';
import {hands,local,receipt} from './inset-saved.mjs';
import {exitPair,stickReturn} from './comfort-release.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {gl} from './xr-edge-pair.mjs';
import {loadNight,near,wrap,distance} from './xr-shelter-stick.mjs';
import {angles} from './escape-look.mjs';
import {at,imageEye} from './escape-pair.mjs';
import {planDual,hold,delay,poses,photos} from './escape-dual.mjs';
import {count,lettering,marker,prompt,again} from './escape-lettering.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,mm=x=>Math.round(1000*x),prec=x=>+x.toFixed(6);
const same=(a,b,t=1e-6)=>{eq(a.length,b.length);near(distance(a,b),0,t);};
const matrix=a=>new Matrix4().fromArray(a);
const xyz=d=>d.matrix.slice(12,15);
const scale=d=>new Vector3().setFromMatrixScale(matrix(d.matrix)).toArray();
const pos=o=>[o.x,o.y,o.z];
const state=({render,...q})=>q;
const headless=({serial,texture,pairs,...r})=>({...r,pairs:pairs.map(({patch,...p})=>p)});
const levels=[0,60,80,100],leanPhotos=photos.slice(6,10);
const middle=q=>q.step>=hold&&q.step<=hold+delay;
const watch=q=>q.step>=hold&&q.step<hold+angles.length;
const posesOf=q=>poses[q.step-hold]??{turn:0,pitch:q.step===421?0:-20,mm:0};
const ordered=r=>r.draws.filter(d=>d.eye===0&&d.name!==marker).sort((a,b)=>a.name.localeCompare(b.name));

// Tie the new visits to the two original, independently checked VR 262
// recordings. A new visit cannot act as its own baseline. The earlier
// failed trial is not a path into the new game.
function baseline(straight,look,hand,witness,sweep){
  const a=read(join(straight,'escape-'+hand,'visit.json')),b=read(join(look,'look-'+hand,'visit.json'));
  const x=witness.records.find(t=>t.hand===hand),y=sweep.records.find(t=>t.hand===hand).control;
  eq([x.visit,y.straight,y.visit,y.game],[sha(a),sha(a),sha(b),stickReturn.game]);
  const push=JSON.parse(a),turn=JSON.parse(b);
  eq([push.served,turn.served,push.start],[stickReturn.js,stickReturn.js,turn.start]);
  eq([x.textures.length,x.frames.length,y.frames.length],[1,15,angles.length]);
  return {push,turn,pins:{straight:sha(a),turn:sha(b)},ink:x.textures[0]};
}

function movement(v,lab,plan,base){
  const {trace,views,start}=v,{m}=lab,{commands,test,query}=plan;
  const release=lab.identity.game===stickReturn.game?stickReturn:exitPair;
  eq([v.key,v.test,v.query,v.eye,v.plan,v.identity,v.served,v.iwer,v.margin,v.bad,v.errors],
     [plan.key,test,query,eye,digest(plan),lab.identity,release.js,sha(read('node_modules/iwer/build/iwer.min.js')),0,[],[]]);
  eq([start,v.offset,v.finish],[base.push.start,base.push.offset,base.push.finish]);
  eq([start.game.steps,start.first.seed,start.eyes,start.source,start.hand,start.first.player.room],
     [0,1,2,'VR sticks and hands',query.xrlight,'office']);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  eq(v.requests.filter(r=>r.key===release.asset).map(r=>r.hash),[release.js]);
  for(const r of v.requests){
    const f=m.pkg.files.get(r.key);assert(f);
    eq([r.method,r.rejected,r.status,r.hash,r.n,r.type],['GET',null,200,f.hash,f.b.length,f.type]);
  }
  const files=(o,src)=>o.requests.map(r=>r.key===src.asset?'entry':r.key).sort();
  eq(files(v,release),files(base.push,stickReturn));
  eq(trace.length,commands.length);eq(trace.filter(q=>q.render).map(q=>q.label),plan.watch);
  eq(views.map(f=>f.step),photos);eq(views.map(f=>f.label),plan.shots);
  // Earlier stops through 441 include the approach, missed movement,
  // release, regrip, 199/200 mm and each of the short pushes.
  eq(trace.filter(q=>q.step<=hold).map(state),base.push.trace.filter(q=>q.step<=hold).map(state));
  eq(trace.filter(watch).map(state),base.turn.trace.filter(watch).map(state));
  const parked=at(trace,hold),origin=at(trace,432);
  for(const [i,k] of commands.entries()){
    const q=trace[i];
    eq([q.label,q.step,q.phase,q.pace,q.grab,q.trigger,q.pulses,q.torch,q.rest,q.gloves,q.room],
      [k.label,k.step,k.phase,k.pace,k.grab,false,k.pulses,k.lit,0,'on','office']);
    eq(q.t,Math.floor((k.step-1)/m.period)*m.data.rules.dt);
    eq([q.entering,q.exiting],[k.phase==='entering',k.phase==='exiting']);
    same(q.raw,k.raw,1e-5);same(q.raw.map((x,j)=>x-q.pad[j]),v.offset,1e-5);
    same([q.x,q.z],[k.x,k.z],1e-5);near(wrap(q.look*rad-k.look),0,1e-5);
    if(middle(q)){
      eq([q.use,q.trigger,q.grab,q.edge.held,q.pulses,q.edge.spent],[false,false,true,true,1,false]);
      for(const key of ['x','z','eye','rig','pad','raw','world','edge','last','near'])eq(q[key],parked[key],key);
      same(q.world,q.edge.handle);
    }
    if(q.step>hold+delay){
      const old=state(at(base.push.trace,q.step-delay));
      old.step+=delay;old.last={...old.last,step:old.last.step+delay};
      old.t+=delay/m.period*m.data.rules.dt;
      eq(state(q),old,'changed exit after the extra hold');
    }
  }
  const use=trace.filter(q=>q.use).map(q=>[q.step,q.last.step,q.last.code,q.last.mode]);
  eq(use,[[307,306,'H22','in'],[502,501,'H22','out']]);
  eq(trace.filter((q,j)=>j&&q.phase!==trace[j-1].phase).map(q=>[q.step,q.phase]),
    [[316,'entering'],[391,'hidden'],[511,'exiting'],[556,'free']]);
  const transition=[441,501,502,505,506].map(step=>{
    const q=at(trace,step);return [step,mm(distance(q.raw,origin.raw)),mm(q.edge.d),q.grab,q.use];
  });
  eq(transition,[[441,149,149,true,false],[501,149,149,true,false],
    [502,152,150,true,true],[505,152,150,true,false],[506,152,144,false,false]]);
  eq([trace.at(-1).step,trace.at(-1).shell,trace.at(-1).cut],[586,false,0]);
  return {use,transition,route:digest(trace.map(state))};
}

function geometry(q,lab,hand,base,trial){
  const r=q.render,head=r.head,b=r.hide,p=r.words.at.prompt,h=posesOf(q),e=q.edge;
  const {words,hide,way}=lab.api.XR;
  const label=(hand==='left'?'Left':'Right')+' grip on the edge, pushed open: get out';
  const yaw=h.turn*rad*(hand==='left'?1:-1);
  eq([q.code,q.phase,q.torch,q.shell,q.cut,q.prompt,r.words.prompt,r.words.promptLines,r.words.screen],
     ['H22','hidden',false,true,0,label,label,[label],null]);
  eq([r.asked,r.move,r.turn,r.tablet,b.on,b.look,p.wall,p.small,p.fits,p.yaw],
    [q.step,[0,0],0,false,true,0,'front',1,true,0]);
  eq([q.drawn,e.mode,e.need,e.kind,e.code,e.open],[e,'out',way.inside.push,'shut','H22',true]);
  same(e.handle,e.rest.map((x,i)=>x+e.way[i]*e.d));
  same(b.place,[q.x,q.eye,q.z]);same(b.at,[q.x,q.eye,q.z-hide.far]);
  same(pos(head),[q.x,q.eye,q.z-h.mm/1000],2e-6);
  near(wrap(head.yaw*rad-yaw),0,1e-5);near(head.pitch,h.pitch,1e-4);
  near(head.roll,0,1e-4);near(head.eyesApart,.063,1e-6);
  eq([r.rows,r.rows.map(t=>t.text).join(' '),r.board],[base.ink.rows,label,
    [words.prompt.width,words.prompt.height,base.ink.w,base.ink.h,base.ink.version]]);
  near(p.z,b.at[2]);near(p.wide,words.prompt.width*hide.far/words.prompt.far);
  near(p.high,words.prompt.height*hide.far/words.prompt.far);
  const gap=b.at[1]-b.under-b.soft.under-p.y-p.high/2;
  assert(gap>0&&gap+1e-7>=words.inSpot.gap,'instruction inside the opening');
  if(!trial)eq(r.copy,false);
  eq([r.draws.length,r.pairs.length],r.copy?[6,6]:[4,4]);
  const mark=e.spent?0x58c070:e.held||q.near?0xe6a23c:0x8a8f96;
  for(const i of [0,1]){
    const [bar,...panels]=r.draws.filter(d=>d.eye===i);
    eq([bar.name,bar.color,bar.step,bar.order],[marker,mark,q.step,998]);
    same(xyz(bar),e.handle);same(scale(bar),[way.bar.thick,way.bar.long,way.bar.thick]);
    eq(panels.map(d=>d.name).sort(),r.copy?[prompt,again]:[prompt]);
    const cam=matrix(bar.view).invert(),side=(i-.5)*head.eyesApart;
    same(new Vector3().setFromMatrixPosition(cam).toArray(),
      [head.x+side*Math.cos(yaw),head.y,head.z-side*Math.sin(yaw)],2e-6);
    const front=new Vector3(0,0,-1).transformDirection(cam);
    near(wrap(Math.atan2(-front.x,-front.z)-yaw),0,1e-5);near(Math.asin(front.y),h.pitch*rad,1e-5);
    const reference=at(base.push.trace,hold).render.draws.find(d=>d.eye===i);
    eq(bar.projection,reference.projection);
    for(const d of panels){
      eq([d.step,d.color,d.order,d.projection,d.view],[q.step,0xffffff,1000,bar.projection,bar.view]);
      const [x,y,z]=xyz(d);same([y,z],[p.y,p.z]);
      if(d.name===prompt)near(x,p.x);
      assert(Math.abs(x-b.at[0])+p.wide/2<=b.room+1e-7);
      const sx=p.wide/r.board[0],sy=p.high/r.board[1];
      same(d.matrix,[sx,0,0,0,0,sy,0,0,0,0,1,0,x,y,z,1]);
      eq(d.matrix,r.draws.find(t=>t.name===d.name&&t.eye===1-i).matrix);
    }
  }
  const centres=ordered(r).map(d=>prec((xyz(d)[0]-q.x)*1000));
  if(r.copy)assert((centres[0]-centres[1])*(hand==='left'?1:-1)>p.wide*1000);
  if(!trial&&watch(q)){
    const {serial:priorSerial,...ref}=at(base.turn.trace,q.step).render;
    const {board,rows,copy,pairs,serial,...rest}=r;
    eq({...rest,size:board.slice(0,2)},ref,'different slow turn on the current game');
  }
  if(!trial&&(!middle(q)||q.step===hold)){
    const prior=at(base.push.trace,q.step>hold?q.step-delay:q.step).render;
    eq(r.rows,prior.rows);eq(r.board,prior.board);eq(r.words,prior.words);eq(r.hide,prior.hide);
    eq(r.draws,prior.draws.map(d=>({...d,step:q.step})));
    if(q.step<=hold)eq(r.pairs.map(({bounds,...p})=>p),prior.pairs);
  }
  return {step:q.step,...h,centres,gapMM:prec(gap*1000)};
}

function verify(v,lab,p,base,trial){
  const walk=movement(v,lab,p,base);
  const frames=[];let serial=-1;
  for(const q of v.trace.filter(t=>t.render)){
    assert(q.render.serial>serial);serial=q.render.serial;
    const frame=geometry(q,lab,p.test.hand,base,trial);
    if(photos.includes(q.step)){
      const f=at(v.views,q.step);
      eq([f.label,f.head,f.prompt,f.rig],[q.label,q.render.head,q.prompt,q.rig]);
      assert(f.frame>serial);eq(f.frame,f.render.serial);serial=f.frame;
      eq(headless(q.render),headless(f.render),'photograph and observed poses diverged');
      if(!trial&&q.step<=hold)eq(f.rgb,at(base.push.views,q.step).rgb);
      if(!trial&&watch(q))eq(f.rgb,at(base.turn.views,q.step).rgb);
    }
    frames.push(frame);
  }
  eq(frames.length,75);eq(at(frames,hold).centres,at(frames,hold+delay).centres);
  return {walk,frames};
}

async function photograph(dir,f){
  const b=read(join(dir,f.label+'.png'));eq(sha(b),f.stored);
  const {data,info}=await sharp(b,{limitInputPixels:2*eye*eye,failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(data)],[2*eye,eye,3,f.rgb]);
  eq(f.gl,[0,1].map(i=>gl(data,eye,i)));assert(f.gl.every(g=>g.lit>0)&&f.unlike>0);
  let diff=0;
  for(let j=0;j<eye;j++)for(let k=6*eye*j;k<6*eye*j+3*eye;k++)diff+=Math.abs(data[k]-data[k+3*eye]);
  eq(diff/(eye*eye)/3,f.unlike);
  return data;
}

function negatives(v,lab,p,base,trial,tex,images){
  const pose=x=>at(x.trace,482),capture=x=>at(x.views,441).render;
  const edits={
    served:x=>x.requests[0].hash='x',initial:x=>x.start.first.seed++,
    pad:x=>pose(x).pad[0]+=.01,early:x=>pose(x).use=true,twice:x=>at(x.trace,505).use=true,
    grip:x=>pose(x).grab=false,lean:x=>pose(x).render.head.z+=.01,
    eye:x=>pose(x).render.draws[0].view[13]+=.01,
    hand:x=>pose(x).render.rows[0].text='other',size:x=>pose(x).render.words.at.prompt.wide*=.9,
    second:x=>pose(x).render.draws.pop(),location:x=>capture(x).draws.at(-1).matrix[12]+=.02,
    sheet:x=>x.views.pop(),returned:x=>x.trace.at(-1).shell=true
  };
  for(const [key,edit] of Object.entries(edits)){
    const b=structuredClone(v);edit(b);
    assert.throws(()=>verify(b,lab,p,base,trial),assert.AssertionError,key);
  }
  const r=capture(v),photo=images.get(441),wrong=structuredClone(r);
  const patch=wrong.pairs.find((p,j)=>wrong.draws[j].eye===0&&p.patch);
  const buf=Buffer.from(patch.patch,'base64');buf[4]^=1;patch.patch=buf.toString('base64');
  assert.throws(()=>count(wrong,0,tex,photo),assert.AssertionError);
  const opening=structuredClone(r);opening.hide.under=opening.hide.at[1]-opening.words.at.prompt.y;
  assert.throws(()=>count(opening,1,tex,photo),/letters in the opening/);
  return [...Object.keys(edits),'pixel','opening'];
}

function sweep(frames){
  const list=frames.filter(watch),motion=[];
  eq(list.map(x=>x.turn),angles);
  for(let i=1;i<list.length;i++){
    const a=list[i-1],b=list[i];if(Math.abs(b.turn-a.turn)!==1)continue;
    eq(a.centres.length,b.centres.length);
    const mm=a.centres.map((x,j)=>prec(Math.abs(x-b.centres[j])));
    const px=a.eyes.flatMap((e,k)=>e.panels.map((p,j)=>prec(distance(p.center,b.eyes[k].panels[j].center))));
    motion.push({steps:[a.step,b.step],mm,px});
  }
  eq(motion.length,18);
  return {steps:motion.length,maxMM:Math.max(...motion.flatMap(t=>t.mm)),maxPixels:Math.max(...motion.flatMap(t=>t.px))};
}

async function saved(lab,root,hand,base,trial){
  const p=planDual(lab,hand),dir=join(root,p.key);
  eq(readdirSync(dir).sort(),['visit.json',...p.shots.map(k=>k+'.png')].sort());
  const bytes=read(join(dir,'visit.json')),v=JSON.parse(bytes);
  const {walk,frames}=verify(v,lab,p,base,trial),images=new Map(),bare=new Map();
  const textures=v.views.filter(f=>f.render.texture);eq(textures.map(f=>f.step),[421]);
  const tex=await lettering(textures[0].render);eq(tex.ink,base.ink);
  const ids=new Set(),shots=[];
  for(const f of frames){
    const q=at(v.trace,f.step);ids.add(q.render.device);
    const photo=photos.includes(f.step)?at(v.views,f.step):null;
    const data=photo?await photograph(dir,photo):null;
    if(photo){shots.push([f.step,photo.stored,photo.rgb]);images.set(f.step,data);}
    const results=[0,1].map(i=>count(photo?.render??q.render,i,tex,data));
    f.eyes=results.map(x=>x.eye);
    if(photo)bare.set(f.step,results.map((r,i)=>imageEye(r.bare,i)));
  }
  eq(ids.size,1);const [device]=ids;assert(device.includes('SwiftShader'));
  const guards=negatives(v,lab,p,base,trial,tex,images);
  const record={hand,game:lab.identity.game,plan:v.plan,visit:sha(bytes),device,ink:tex.ink.rgba,
    commands:v.trace.length,requests:v.requests.length,...walk,guards,sweep:sweep(frames),shots,frames};
  return {record,v,bare};
}

// Frame-by-frame before the text: bar, shell, viewpoints, text content,
// sizes, actual input and outcome. Also compare all saved nontext RGB
// values by undoing the draws, not by blacking out a region of interest.
function compare(a,b){
  const x=a.record,y=b.record;
  for(const k of ['plan','device','ink','commands','requests','route','transition','use','hand'])eq(x[k],y[k],k);
  eq(a.v.trace.map(state),b.v.trace.map(state));
  const strip=r=>({
    head:r.head,hide:r.hide,device:r.device,board:r.board,rows:r.rows,
    words:{...r.words,at:{...r.words.at,prompt:{...r.words.at.prompt,x:null}}},
    bars:r.draws.flatMap((d,i)=>d.name===marker?[[d,r.pairs[i]]]:[])
  });
  for(const [i,q] of a.v.trace.entries())if(q.render)eq(strip(q.render),strip(b.v.trace[i].render));
  const under=photos.map(step=>({step,eyes:[0,1].map(i=>{
    const old=a.bare.get(step)[i],now=b.bare.get(step)[i];
    assert(old.equals(now),'different image under the instructions');return sha(now);
  })}));
  return {hand:x.hand,under,control:x,trial:y};
}

const num=(a,fn)=>a.filter(fn).length;
function group(frames){
  const v=frames.flatMap(q=>q.eyes),panels=v.flatMap(e=>e.panels);
  const together=q=>q.eyes[0].panels.some(t=>t.whole&&q.eyes[1].panels.some(u=>u.name===t.name&&u.whole));
  // Every pose has before/after counts. Evidence of pale fill, as
  // opposed to an outline, requires the stored RGB and inverse patch.
  const stored=v.filter(e=>e.panels.every(t=>Number.isInteger(t.pale)));
  return {stereo:frames.length,eyes:v.length,oneCommon:num(frames,together),
    noWhole:num(v,e=>!e.whole),oneWhole:num(v,e=>e.whole===1),twoWhole:num(v,e=>e.whole===2),
    noVisible:num(v,e=>!e.visible),twoVisible:num(v,e=>e.visible===2),allCut:num(v,e=>e.cutAll),
    stored:stored.length,twoPale:num(stored,e=>e.panels.length===2&&e.panels.every(t=>t.pale>0)),
    minAxis:Math.min(...panels.map(t=>t.axisGap)),minOpeningMM:Math.min(...frames.map(t=>t.gapMM))};
}
function summary(recs){
  const frames=recs.flatMap(r=>r.frames),stored=frames.filter(q=>photos.includes(q.step));
  const recorded=stored.flatMap(q=>q.eyes);
  return {all:group(frames),straight:group(frames.filter(q=>!middle(q)||q.step===hold)),
    short:group(frames.filter(q=>q.step===hold)),slow:group(frames.filter(watch)),
    photos:group(stored),level:leanPhotos.map((step,i)=>{
      const rows=recs.map(r=>at(r.frames,step));
      for(const r of rows)eq([r.mm,r.pitch,r.turn],[levels[i],0,10]);
      return {step,mm:levels[i],...group(rows)};
    }),
    minInk:Math.min(...recorded.flatMap(e=>e.panels.filter(t=>t.n).map(t=>t.inkGap))),
    minOpeningPx:Math.min(...recorded.map(e=>e.opening)),
    maxMM:Math.max(...recs.map(t=>t.sweep.maxMM)),maxPixels:Math.max(...recs.map(t=>t.sweep.maxPixels))};
}

export async function inspect(control,trial,walk,push,turn,old,proposed,witness,sweepFile,only=null){
  local(control,trial,walk,push,turn,old,proposed,witness,sweepFile);
  assert(!only||hands.includes(only));
  const grips=only?[only]:hands;
  const w=read(witness),s=read(sweepFile);
  eq(sha(w),'f5fef372d14c20f5ecb648eca372483b6c1fec918fe28466eb3afbec86124dc1');
  eq(sha(s),'0bc7b84370a58d87f62aa3536ceb3a6b1a58f43ccd598d602c99b58a6cc79736');
  const earlier=grips.map(h=>baseline(push,turn,h,JSON.parse(w),JSON.parse(s)));
  const readBoth=async(dir,release,root)=>{
    const lab=await loadNight(dir,walk,release),out=[];
    try{
      for(const [i,h] of grips.entries())out.push(await saved(lab,root,h,earlier[i],release===exitPair));
      return out;
    }finally{await lab.close();}
  };
  const a=await readBoth(control,stickReturn,old),b=await readBoth(trial,exitPair,proposed);
  const records=a.map((x,i)=>compare(x,b[i]));
  const current=summary(records.map(row=>row.control)),candidate=summary(records.map(row=>row.trial));
  eq(current.all.eyes,150*grips.length);eq(candidate.all.eyes,150*grips.length);
  for(const r of [current,candidate]){
    eq([r.photos.eyes,r.photos.stored,r.all.stored],[24,24,24].map(n=>n*grips.length));
    eq(r.straight.eyes,30*grips.length);eq(r.slow.eyes,46*grips.length);
  }
  const widthMM=mm(at(a[0].v.trace,hold).render.words.at.prompt.wide);
  const pins=earlier.map(t=>t.pins);
  return {push:sha(w),turn:sha(s),pins,poses,photos,widthMM,current,candidate,records};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const argv=process.argv.slice(2),[mode,out,flag,...extra]=argv.slice(9);
  eq(extra,[]);assert(['read','write'].includes(mode));assert(!flag||flag==='--witness');local(out);
  const record=await inspect(...argv.slice(0,9)),t=record.candidate;
  console.log('H22 current',JSON.stringify(record.current));
  console.log('H22 isolated',JSON.stringify(t));
  const refused=t.all.oneCommon!==t.all.stereo||t.all.noWhole||t.all.noVisible||t.all.twoVisible||t.all.minAxis<=0||
    t.minInk<=0||t.minOpeningPx<=0||t.maxMM>record.widthMM;
  if(flag){
    assert(refused&&t.short.twoPale===4&&t.photos.allCut>0);
    assert(t.all.minAxis>0&&t.minInk>0&&t.maxMM<record.widthMM);
    receipt(mode,out,record,'R463 repeated or cut instructions, not a pass');
  }else if(refused){
    console.error('R463: repeated, clipped, missing, displaced or obstructed instructions. No pass written.');
    process.exitCode=2;
  }else receipt(mode,out,record,'R463 single clear instruction at these poses only');
}
