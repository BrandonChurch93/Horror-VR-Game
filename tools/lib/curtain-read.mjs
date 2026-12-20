// R425 (request without a pull) and R463 (text across the bar).
// Report separately; neither can be inferred from the other's result.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4} from 'three';
import {original,stickReturn} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {gl} from './xr-edge-pair.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {loadNight,near,wrap} from './xr-shelter-stick.mjs';
import {imageEye} from './escape-pair.mjs';
import {measure} from './escape-ink.mjs';
import {count,lettering,marker,prompt} from './escape-lettering.mjs';
import {routes,history,planCurtain,once} from './curtain-exit.mjs';
import {actions,mm,same,round,right} from './curtain-actions.mjs';

const eq=assert.deepEqual,rad=Math.PI/180;
const label='Right grip on the edge, drawn aside: get out';
const xyz=o=>[o.x,o.y,o.z];
const comparable=({serial,texture,pairs,...q})=>({...q,pairs:pairs.map(({patch,...t})=>t)});
const photo=(v,tag)=>once(v.views,tag);
const flat=(x,y,z,p)=>new Matrix4().makeScale(x,y,z).setPosition(...p).toArray();

function geometry(lab,q){
  const r=q.render,{head:h,hide:s,board,words:w,draws}=r,p=w.at.prompt,e=q.edge;
  const {way,hide,words}=lab.api.XR,{inside,bar}=way;
  eq([q.code,q.phase,q.cut,q.torch,q.shell,q.prompt,w.prompt,w.promptLines,w.screen,w.at.screen],
    ['H19','hidden',0,false,true,label,label,[label],null,null]);
  eq([r.asked,r.tablet,r.copy,s.on,s.look,s.i,p.wall,p.fits,p.small,p.yaw],
    [q.step,false,false,true,0,lab.m.data.map.hides.findIndex(x=>x.code===q.code),'front',true,1,0]);
  eq([r.rows.map(a=>a.text).join(' '),r.rows.length],[label,2]);
  eq(board.slice(0,2),[words.prompt.width,words.prompt.height]);
  eq([q.drawn,e.kind,e.mode,e.open,e.need],[e,'soft','out',true,inside.push]);
  same(e.way,[1,0,0]);same(e.rest,[q.x+inside.aside,q.eye-inside.under,q.z-inside.far]);
  same(e.handle,[e.rest[0]+e.d,e.rest[1],e.rest[2]]);
  same(s.place,[q.x,q.eye,q.z]);same(s.at,[q.x,q.eye,q.z-hide.far]);
  same(xyz(h),s.place);near(h.eyesApart,.063,1e-6);near(h.roll,0,1e-5);near(h.pitch,-20,1e-4);
  near(wrap((h.yaw-q.rig.yaw)*rad),0,1e-5);
  const scale=hide.far/words.prompt.far;
  near(p.wide,scale*board[0]);near(p.high,scale*board[1]);near(p.z,s.at[2]);
  // The wall target follows the current facing; the actual cameras
  // use the interpolated rig. Check both, including on the last turn.
  const limit=s.room-p.wide/2;
  near(p.x-q.x,Math.max(-limit,Math.min(limit,-hide.far*Math.tan(q.look*rad))),1e-6);
  const gap=s.at[1]-s.under-s.soft.under-p.y-p.high/2;
  near(gap,words.inSpot.gap);assert(gap>0);
  eq([draws.length,r.pairs.length],[4,4]);
  const colour=e.spent?0x58c070:e.held||q.near?0xe6a23c:0x8a8f96;
  // The two square IWER views have tan(half FOV) = 1. Check the
  // near/far planes used by the compiled game's camera, not the JPG.
  const projection=new Matrix4().makePerspective(-.05,.05,.05,-.05,.05,140).toArray();
  for(const i of [0,1]){
    const list=draws.filter(d=>d.eye===i);
    eq(list.map(d=>[d.name,d.order,d.color]),[[marker,998,colour],[prompt,1000,0xffffff]]);
    const [edge,text]=list,a=h.yaw*rad,side=(i-.5)*h.eyesApart;
    const camera=new Matrix4().makeRotationY(a).multiply(new Matrix4().makeRotationX(h.pitch*rad));
    camera.setPosition(h.x+side*Math.cos(a),h.y,h.z-side*Math.sin(a));
    same(new Matrix4().fromArray(edge.view).invert().toArray(),camera.toArray(),2e-6);
    same(edge.projection,projection,1e-6);
    eq([edge.view,edge.projection],[text.view,text.projection]);
    for(const d of list)eq([d.step,d.viewport],[q.step,[i*eye,0,eye,eye]]);
    same(edge.matrix,flat(bar.thick,bar.long,bar.thick,e.handle));
    same(text.matrix,flat(scale,scale,1,xyz(p)));
  }
  return {step:q.step,label:q.label,signal:q.use,grip:q.grab,bar:colour.toString(16),edgeMM:mm(e.d),
    inputRight:right(0,q.look),shownRight:right(0,h.yaw),centreMM:mm(p.x-q.x),gapMM:mm(gap)};
}

function verify(lab,v,p,old){
  const route=actions(lab,v,p,old),frames=[];
  let serial=-1;
  for(const f of v.views){
    const q=once(v.trace,f.label);
    eq([f.step,f.prompt,f.rig],[q.step,q.prompt,q.rig]);
    near(f.head.eyesApart,.063,1e-6);near(wrap((f.head.yaw-q.rig.yaw)*rad),0,1e-5);
    assert(f.frame>serial);
    if(q.render){
      const t=q.render,r=f.render;
      assert(r&&t.serial>serial&&f.frame>t.serial);
      assert(!t.texture&&t.pairs.every(p=>!('patch' in p)));
      eq([f.frame,f.head],[r.serial,r.head]);
      eq(comparable(t),comparable(r),'eye changed between observation and photograph');
      frames.push(geometry(lab,q));
    }
    serial=f.frame;
  }
  eq(frames.map(t=>t.label),p.watch);
  eq(frames.filter(t=>t.signal).map(t=>t.step),[route.actions[1].request]);
  return {...route,frames};
}

async function pixels(dir,f){
  const png=read(join(dir,f.label+'.png'));eq(sha(png),f.stored);
  const {data,info}=await sharp(png,{limitInputPixels:eye*eye*2,failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(data)],[eye*2,eye,3,f.rgb]);
  eq([0,1].map(i=>gl(data,eye,i)),f.gl);assert(f.gl.every(t=>t.lit>0));
  const [a,b]=[0,1].map(i=>imageEye(data,i));
  let diff=0;for(let i=0;i<a.length;i++)diff+=Math.abs(a[i]-b[i]);
  eq(diff/(eye*eye)/3,f.unlike);assert(diff>0);
  return data;
}

function negatives(lab,v,p,old,rgb,tex){
  const turn=p.test.method==='turn';
  const hit=x=>once(x.trace,'out-cross'),short=x=>once(x.trace,turn?'out-before':'out-short-by-mm');
  const pair=(x,edit)=>{
    for(const r of [hit(x).render,photo(x,'out-cross').render])edit(r);
  };
  const cases={
    release:x=>x.served=original.js,asset:x=>x.requests[0].hash='bad',desk:x=>x.start.game.z+=.02,
    offset:x=>x.offset[0]+=.01,hand:x=>short(x).pad[0]+=.01,
    world:x=>hit(x).world[2]+=.03,travel:x=>short(x).edge.d+=.001,
    early:x=>short(x).use=true,lost:x=>hit(x).use=false,twice:x=>once(x.trace,'out-accept').use=true,
    releaseStep:x=>once(x.trace,turn?'in-release':'in-let-go').step--,
    accepted:x=>once(x.trace,'out-accept').step++,free:x=>once(x.trace,'out-end').phase='exiting',
    veil:x=>once(x.trace,'out-end').cut=0,inside:x=>x.finish.hidden='H19',
    eye:x=>pair(x,r=>r.draws.pop()),wrongGrip:x=>pair(x,r=>r.rows[0].text='Left grip on the edge,'),
    board:x=>pair(x,r=>r.words.at.prompt.x+=.02),size:x=>pair(x,r=>r.board[0]*=.9),
    camera:x=>pair(x,r=>r.draws.filter(d=>d.eye===0).forEach(d=>d.view[12]+=.03)),
    depth:x=>pair(x,r=>r.draws.forEach(d=>d.projection[10]+=.01)),
    order:x=>pair(x,r=>r.draws.reverse()),paint:x=>pair(x,r=>r.draws[0].color=0xe6a23c),
    missing:x=>x.views.pop(),mismatch:x=>photo(x,'out-cross').render.pairs.at(-1).before++
  };
  if(turn)Object.assign(cases,{
    head:x=>short(x).head[0]+=.01,walk:x=>short(x).move[0]+=.2,stick:x=>hit(x).turn=0,
    wrist:x=>hit(x).padRotation[0]+=.02,rig:x=>hit(x).rig.yaw=hit(x).look,
    prior:x=>hit(x).world=short(x).world
  });
  for(const [key,edit] of Object.entries(cases)){
    const x=structuredClone(v);edit(x);
    assert.throws(()=>verify(lab,x,p,old),assert.AssertionError,key);
  }
  const r=photo(v,'out-cross').render,wrong=structuredClone(r);
  const index=i=>r.draws.findIndex(d=>d.eye===i&&d.name===prompt);
  const patch=wrong.pairs[index(0)],buf=Buffer.from(patch.patch,'base64');
  buf[4]^=1;patch.patch=buf.toString('base64');
  assert.throws(()=>measure(rgb,wrong,0,tex.ink),assert.AssertionError);
  wrong.pairs[index(0)]=r.pairs[index(1)];
  assert.throws(()=>count(wrong,0,tex,rgb),assert.AssertionError);
  const low=structuredClone(r);low.hide.under=low.hide.place[1]-low.words.at.prompt.y;
  assert.throws(()=>count(low,1,tex,rgb),/letters in the opening/);
  return [...Object.keys(cases),'changed pixel','wrong eye','opening'];
}

async function saved(lab,root,method,old){
  const p=planCurtain(lab,method),dir=join(root,p.key);
  eq(readdirSync(dir).sort(),['visit.json',...p.shots.map(k=>k+'.png')].sort());
  const b=read(join(dir,'visit.json')),v=JSON.parse(b),route=verify(lab,v,p,old);
  const sources=v.views.filter(f=>f.render?.texture);eq(sources.map(f=>f.label),['out-squeeze']);
  const tex=await lettering(sources[0].render),device=sources[0].render.device;
  assert(device.includes('SwiftShader'));
  const shots=[];let negative;
  for(const f of v.views){
    const data=await pixels(dir,f),r=f.render;
    const prior=old.s.views.find(a=>a.label===f.label);
    if(prior)eq([prior.step,prior.head,prior.rig],[f.step,f.head,f.rig]);
    shots.push({label:f.label,step:f.step,stored:f.stored,rgb:f.rgb,previous:prior?.rgb??null});
    if(!r)continue;
    eq(r.device,device);eq(r.board,sources[0].render.board);
    const frame=once(route.frames,f.label);
    frame.eyes=[0,1].map(i=>{
      const {bare,eye:e}=count(r,i,tex,data);
      const k=measure(data,r,i,tex.ink),[t]=e.panels;
      eq([e.index,e.visible,e.handle,k.bar,t.n],[i,1,k.painted,frame.bar,k.bands[0].prompt+k.bands[1].prompt]);
      eq(round(k.openingPx),e.opening);
      return {...k,before:sha(imageEye(bare,i)),inset:Math.min(...t.lines.map(l=>l.inset)),
        whole:t.whole,cut:t.cut,axisGap:t.axisGap,inkGap:t.inkGap};
    });
    if(f.label==='out-cross')negative=negatives(lab,v,p,old,data,tex);
  }
  assert(negative?.length);
  const matching=shots.filter(f=>f.previous);
  eq(matching.map(f=>f.label),method==='turn'?['in-cross','in-settle','out-cross','out-settle']:
    ['in-cross','in-settle','out-short-by-mm','out-settle']);
  return {method,visit:sha(b),previousVisit:old.result.receipt,plan:v.plan,device,...route,texture:tex.ink,
    negative,shots,matched:matching.filter(f=>f.rgb===f.previous).map(f=>f.label)};
}

function summarize(r){
  const frames=r.frames,eyes=frames.flatMap(f=>f.eyes),byTest=test=>eyes.filter(test).length;
  const steps=test=>frames.filter(t=>t.eyes.some(test)).map(t=>t.step);
  const signal=once(frames,'out-cross'),short=frames.find(f=>f.step===r.actions[1].short);
  const counts=f=>f.eyes.map(e=>e.bands.map(b=>[b.changed,b.pale]));
  return {method:r.method,photos:r.shots.length,eyes:eyes.length,contacts:byTest(e=>e.changed),
    letters:byTest(e=>e.pale),bothLines:byTest(e=>e.bands.every(b=>b.pale)),whole:byTest(e=>e.whole),
    overlapSteps:steps(e=>e.changed),paleSteps:steps(e=>e.pale),
    short:counts(short),request:counts(signal),inset:Math.min(...eyes.map(e=>e.inset)),
    opening:round(Math.min(...eyes.map(e=>e.openingPx))),gapMM:Math.min(...frames.map(t=>t.gapMM))};
}
export async function inspect(archive,dir,walk,older,root,only=null){
  local(archive,dir,walk,older,root);
  const past=await history(archive,walk,older),lab=await loadNight(dir,walk,stickReturn);
  try{
    const records=[];
    for(const method of only?[only]:routes)records.push(await saved(lab,root,method,past[method]));
    if(!only){
      const [a,b]=records;
      eq([a.device,a.texture,a.offset,a.finish],[b.device,b.texture,b.offset,b.finish]);
      // Equal pose before moving, but not the same request or end view.
      for(const tag of ['in-settle','out-squeeze'])eq(once(a.shots,tag).rgb,once(b.shots,tag).rgb);
      for(const tag of ['out-cross','out-settle'])assert.notEqual(once(a.shots,tag).rgb,once(b.shots,tag).rgb);
    }
    return {current:stickReturn.game,previous:original.game,walk:lab.identity.walk,
      summary:records.map(summarize),records};
  }finally{await lab.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [archive,dir,walk,older,root,mode,out,flag,...extra]=process.argv.slice(2);
  eq(extra,[]);local(out);assert(['read','write'].includes(mode));assert(!flag||flag==='--witness');
  const report=await inspect(archive,dir,walk,older,root),[pull,turn]=report.records;
  const unintended=turn.actions.filter(t=>t.handMM===0&&t.feetMM===0&&t.inputRight>0&&t.rule>t.accepted);
  const overlap=report.summary.some(t=>t.contacts||t.whole<t.eyes||t.opening<=0);
  for(const [i,r] of report.records.entries()){
    console.log('H19',r.method,r.visit,r.commands,r.requests,r.negative.length,'negative checks');
    console.log('H19 movements',JSON.stringify(r.actions));
    console.log('H19 pictures',JSON.stringify(report.summary[i]));
    console.log('H19 same decoded earlier pairs',r.matched.join(', '));
  }
  if(flag){
    eq(unintended.map(t=>t.mode),['in','out']);assert(overlap);
    assert(once(turn.frames,'out-cross').eyes.every(e=>e.pale>0));
    assert(once(pull.frames,'out-cross').eyes.every(e=>e.changed===0&&e.inkGap>0));
    receipt(mode,out,report,'H19 separate movement and lettering failures; not a pass');
  }else if(overlap||unintended.length){
    if(unintended.length)console.error('R425: a stick turn with a stationary grip changes hiding.');
    if(overlap)console.error('R463: the prompt meets the handle or loses letters.');
    console.error('No pass written.');process.exitCode=2;
  }else receipt(mode,out,report,'H19 sampled exits only');
}
