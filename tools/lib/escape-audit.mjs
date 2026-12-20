// R463 · One H22 visit with each working hand. A reproduced fault is
// never a pass: the default check fails on even one confirmed overlap.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Vector3} from 'three';
import {pins,stickReturn} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {hands,local,receipt} from './inset-saved.mjs';
import {gl} from './xr-edge-pair.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {loadNight,near,distance,wrap} from './xr-shelter-stick.mjs';
import {sequence} from './hinge-path.mjs';
import {planExit,inside,exposures} from './escape-live.mjs';
import {measure,readTexture,undoPrompt} from './escape-ink.mjs';

const eq=assert.deepEqual,mm=v=>Math.round(1000*v);
const same=(a,b,t=1e-6)=>{eq(a.length,b.length);near(distance(a,b),0,t);};
const at=(a,step)=>{const q=a.filter(p=>p.step===step);eq(q.length,1);return q[0];};
const label=(a,name)=>{const q=a.filter(p=>p.label===name);eq(q.length,1);return q[0];};
const size=d=>new Vector3().setFromMatrixScale(new Matrix4().fromArray(d.matrix)).toArray();
const xyz=d=>d.matrix.slice(12,15);
const pos=p=>[p.x,p.y,p.z];
const toWorld=({rig:{x,y,z,yaw},raw:[u,v,w]})=>{
  const a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  return [x+u*c+w*s,y+v,z+w*c-u*s];
};
function checkFrame(f,q,lab,route,hand){
  const r=f.render,t=q.render,e=q.edge,sh=r.hide,{prompt}=r.words.at;
  const {way:W,words,hide}=lab.api.XR;
  const actual=(hand==='left'?'Left':'Right')+' grip on the edge, pushed open: get out';
  eq([q.phase,q.code,q.shell,q.cut,q.torch,q.prompt,f.prompt],['hidden','H22',true,0,false,actual,actual]);
  eq([r.words.screen,r.words.at.screen,r.words.prompt,r.words.promptLines],[null,null,actual,[actual]]);
  eq(r.rows.map(v=>v.text).join(' '),actual);
  eq([r.rows.length,sh.on,prompt.wall,prompt.fits],[2,true,'front',true]);
  eq([r.edge,q.drawn],[e,e]);eq([e.mode,e.need,e.kind,e.code,e.open],['out',W.inside.push,'shut','H22',true]);
  same(e.rest,route.push.rest);same(e.way,route.push.direction);
  same(e.handle,e.rest.map((x,j)=>x+e.way[j]*e.d));
  same(toWorld(q),q.world);same(sh.place,[q.x,q.eye,q.z]);
  const yaw=sh.look*Math.PI/180;
  same(sh.at,[sh.place[0]-hide.far*Math.sin(yaw),sh.place[1],sh.place[2]-hide.far*Math.cos(yaw)]);
  eq([r.draws.length,r.pairs.length,r.serial],[4,4,f.frame]);assert(r.serial>t.serial);
  const lean=({serial,texture,pairs,...x})=>({...x,pairs:pairs.map(({patch,...v})=>v)});
  eq(lean(t),lean(r),'the held picture and the previous drawing disagree');
  assert(r.device.length>0);
  const mark=e.spent?0x58c070:e.held||q.near?0xe6a23c:0x8a8f96;
  const views=[];
  for(const i of [0,1]){
    const pair=r.draws.filter(d=>d.eye===i);eq(pair.length,2);
    const [bar,board]=pair;
    eq([bar.name,board.name,bar.step,board.step,bar.color,board.color],
      ['way edge inside','xr words prompt',q.step,q.step,mark,0xffffff]);
    same(xyz(bar),e.handle);same(size(bar),[W.bar.thick,W.bar.long,W.bar.thick]);
    same(xyz(board),pos(prompt));eq(r.board.slice(0,2),[words.prompt.width,words.prompt.height]);
    const [sx,sy]=size(board);
    same([r.board[0]*sx,r.board[1]*sy],[prompt.wide,prompt.high]);
    near(prompt.yaw,yaw);
    same(board.matrix.slice(0,3),[sx*Math.cos(yaw),0,-sx*Math.sin(yaw)]);
    same(board.matrix.slice(4,7),[0,sy,0]);
    const depth=-(prompt.x-sh.place[0])*Math.sin(prompt.yaw)-(prompt.z-sh.place[2])*Math.cos(prompt.yaw);
    near(depth,hide.far);
    views.push(new Vector3().setFromMatrixPosition(new Matrix4().fromArray(bar.view).invert()).toArray());
  }
  assert(distance(...views)>0);
  const gap=sh.place[1]-sh.under-sh.soft.under-(prompt.y+prompt.high/2);
  assert(gap+1e-7>=words.inSpot.gap&&gap>0,'board meets the soft edge of the opening');
  return {gap:mm(gap),colour:mark.toString(16),scale:prompt.small};
}

function verify(v,lab,plan,route){
  const {trace,views,start,finish}=v,{test,query,commands}=plan;
  const {hand}=test,release=pins(lab.identity.game),m=lab.m;
  eq([v.key,v.test,v.plan,v.query,v.eye,v.served,v.identity,v.bad,v.errors,v.margin],
    [plan.key,test,digest(plan),query,eye,release.js,lab.identity,[],[],0]);
  eq(v.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq([start.game.steps,start.first.player.room,start.first.seed,start.eyes,start.source,start.hand],
    [0,'office',1,2,'VR sticks and hands',query.xrlight]);
  assert(start.first.hides.open.includes('H22'));
  eq(start.first.hides.shut,lab.flat.nights.find(x=>x.seed===1).shut);
  const o=m.data.map.start;same([start.game.x,start.game.z],[o.x,o.y]);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  eq(v.requests.filter(r=>r.key===release.asset).map(r=>r.hash),[release.js]);
  for(const r of v.requests){
    const f=m.pkg.files.get(r.key);assert(f);
    eq([r.method,r.rejected,r.status,r.hash,r.n,r.type],['GET',null,200,f.hash,f.b.length,f.type]);
  }
  eq(trace.length,commands.length);eq(plan.expected,route.raw);
  eq(views.map(f=>f.step),exposures);eq(views.map(f=>f.label),plan.shots);
  eq(trace.filter(q=>q.render).map(q=>q.step),inside);eq(views.filter(q=>q.render).map(q=>q.step),inside);
  let latest=-1;
  const frames=[];
  for(const [i,k] of commands.entries()){
    const q=trace[i];
    eq([q.label,q.step,q.phase,q.pace,q.grab,q.trigger,q.pulses,q.torch,q.rest,q.gloves,q.room],
      [k.label,k.step,k.phase,k.pace,k.grab,false,k.pulses,k.lit,0,'on','office']);
    eq(q.t,Math.floor((k.step-1)/m.period)*m.data.rules.dt);
    eq([q.code,q.entering,q.exiting],[k.hidden===-1?null:'H22',k.phase==='entering',k.phase==='exiting']);
    same(q.raw,k.raw,1e-5);same(q.raw.map((x,j)=>x-q.pad[j]),v.offset,1e-5);
    same([q.x,q.z],[k.x,k.z],1e-5);near(wrap(q.look*Math.PI/180-k.look),0,1e-5);
    if(q.entering||q.exiting)eq(q.cut,1);
    if(!exposures.includes(k.step))continue;
    const f=at(views,k.step);
    eq([f.label,f.rig,f.prompt],[q.label,q.rig,q.prompt]);
    assert(f.frame>latest&&f.unlike>0&&f.gl.length===2&&f.gl.every(g=>g.mean>0));
    if(inside.includes(k.step)){
      assert(q.render.serial>latest);eq(q.edge.held,k.held);near(q.edge.d,k.d,1e-6);
      const stats=checkFrame(f,q,lab,route,hand);
      frames.push({step:k.step,...stats,held:q.edge.held,spent:q.edge.spent,
        handMM:mm(distance(q.raw,at(trace,432).raw)),edgeMM:mm(q.edge.d),signal:q.use});
    }
    latest=f.frame;
  }
  const use=trace.filter(q=>q.use).map(q=>[q.step,q.last.step,q.last.code,q.last.mode]);
  eq(use,[[307,306,'H22','in'],[442,441,'H22','out']]);
  eq(trace.filter((q,i)=>i&&q.phase!==trace[i-1].phase).map(q=>[q.step,q.phase]),
    [[316,'entering'],[391,'hidden'],[451,'exiting'],[496,'free']]);
  eq([finish.room,finish.hidden,finish.gettingIn,finish.gettingOut,finish.flashlight,finish.holding],
    ['office',null,false,false,false,null]);
  const again=label(trace,'recatch');
  assert(again.edge.held&&again.grab);near(distance(again.world,label(trace,'fall').edge.handle),.12,1e-6);
  eq([306,307].map(step=>{const a=at(trace,step);return [mm(a.edge.d),a.use];}),[[199,false],[200,true]]);
  const end=at(trace,526);eq([end.phase,end.shell,end.cut,end.edge.mode,end.edge.held],['free',false,0,'in',false]);
  eq(end.prompt,(hand==='left'?'Left':'Right')+' grip on the edge, pulled open: hide in here (Office locker)');
  eq(frames.filter(q=>q.step>=432).map(q=>[q.step,q.handMM,q.edgeMM,q.held,q.spent,q.signal]),[
    [432,0,0,true,false,false],[434,30,30,true,false,false],[436,60,60,true,false,false],
    [438,90,90,true,false,false],[440,120,120,true,false,false],[441,149,149,true,false,false],
    [442,152,150,true,true,true],[445,152,150,true,true,false],[446,152,144,false,false,false]]);
  return frames;
}

function controls(v,lab,p,r,rgb,textures){
  const pose=x=>at(x.trace,441),photo=x=>at(x.views,441).render;
  const cases={
    start:x=>x.start.game.x+=.1,walk:x=>x.trace[1].x+=.05,regrip:x=>label(x.trace,'recatch').edge.held=false,
    pad:x=>pose(x).raw[2]+=.01,early:x=>pose(x).use=true,repeat:x=>at(x.trace,445).use=true,
    hand:x=>photo(x).rows[0].text='Other grip',eye:x=>photo(x).draws.pop(),moved:x=>photo(x).draws[0].matrix[12]+=.01,
    marker:x=>pose(x).edge.d=.15,blocked:x=>photo(x).words.at.prompt.y+=.05,asset:x=>x.requests[0].hash='wrong',
    missing:x=>x.views.splice(3,1),returned:x=>at(x.trace,526).shell=true
  };
  for(const [k,edit] of Object.entries(cases)){
    const copy=structuredClone(v);edit(copy);assert.throws(()=>verify(copy,lab,p,r),assert.AssertionError,k);
  }
  const m=photo(v),a=m.pairs[m.draws.findIndex(d=>d.eye===0&&d.name==='xr words prompt')];
  const b=Buffer.from(a.patch,'base64');b[5]^=1;
  assert.throws(()=>undoPrompt(rgb,0,{...a,patch:b.toString('base64')}),assert.AssertionError);
  assert.throws(()=>undoPrompt(rgb,1,a),assert.AssertionError);
  // Move only the test opening down to the centre of the text. This
  // bypasses the state check and must also fail in the pixel reader.
  const tex=textures.find(t=>t.version===m.board[4]);assert(tex);
  const wrong={...m,hide:{...m.hide,under:m.hide.place[1]-m.words.at.prompt.y-m.hide.soft.under}};
  assert.throws(()=>measure(rgb,wrong,0,tex),/touches the view through the opening/);
  return [...Object.keys(cases),'patch','other eye','opening'];
}

export async function audit(lab,root,hand,negative=true){
  const p=planExit(lab,hand),r=sequence(lab,p.test),dir=join(root,p.key);
  eq(readdirSync(dir).sort(),['visit.json',...p.shots.map(k=>k+'.png')].sort());
  const bytes=read(join(dir,'visit.json')),v=JSON.parse(bytes),frames=verify(v,lab,p,r);
  const textures=[],photos=[],images=new Map();
  for(const f of v.views){
    const png=read(join(dir,f.label+'.png'));eq(sha(png),f.stored);
    const {data,info}=await sharp(png,{limitInputPixels:eye*eye*2,failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[eye*2,eye,3,f.rgb]);
    eq([gl(data,eye,0),gl(data,eye,1)],f.gl);
    let delta=0;
    for(let y=0;y<eye;y++)for(let x=0;x<3*eye;x++){
      const j=6*eye*y+x;delta+=Math.abs(data[j]-data[j+3*eye]);
    }
    eq(delta/(eye*eye)/3,f.unlike);
    photos.push([f.step,f.stored,f.rgb]);images.set(f.step,data);
    const m=f.render;if(!m)continue;
    if(m.texture){assert(!textures.some(t=>t.version===m.board[4]));textures.push(await readTexture(m));}
    const tex=textures.at(-1);assert(tex);eq([tex.rows,tex.version],[m.rows,m.board[4]]);
    const q=at(frames,f.step);q.eyes=[0,1].map(i=>measure(data,m,i,tex));
  }
  const devices=[...new Set(v.views.filter(f=>f.render).map(f=>f.render.device))];eq(devices.length,1);
  return {v,images,record:{hand,light:p.query.xrlight,device:devices[0],visit:sha(bytes),inputs:r.raw,commands:v.trace.length,
    requests:v.requests.length,steps:v.trace.at(-1).step,uses:v.trace.filter(q=>q.use).map(q=>q.step),
    plan:v.plan,frames,textures,photos,negative:negative?controls(v,lab,p,r,images.get(441),textures):[]}};
}

export function result(g,records){
  eq(records.map(r=>r.hand),hands);eq(records[0].device,records[1].device);
  const samples=records.flatMap(r=>r.frames.flatMap(f=>f.eyes));
  const count=s=>({views:s.length,touch:s.filter(e=>e.changed).length,letters:s.filter(e=>e.pale).length,
    both:s.filter(e=>e.bands.every(b=>b.pale>0)).length});
  const groups={all:count(samples)};
  for(const step of inside)groups[step]=count(records.flatMap(r=>at(r.frames,step).eyes));
  return {game:g,groups,records};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,walk,root,mode,out,flag,...extra]=process.argv.slice(2);
  local(root,out);eq(extra,[]);assert(!flag||flag==='--witness');assert(['write','read'].includes(mode));
  const lab=await loadNight(dir,walk,pins(id));
  try{
    const entries=[];
    for(const hand of hands){
      const {record}=await audit(lab,root,hand);entries.push(record);
      console.log(hand,record.visit,record.device,record.commands,record.requests,record.negative.length);
      for(const f of record.frames)console.log(f.step,f.edgeMM,f.colour,...f.eyes.map(e=>e.bands.map(b=>b.changed+'/'+b.pale).join(' ')));
    }
    const log=result(id,entries);
    console.log('MEASURED',JSON.stringify(log.groups));
    if(flag){
      eq(id,stickReturn.game);eq(log.groups[441].both,4);
      receipt(mode,out,log,'H22 overlap witness only');
    }else if(log.groups.all.touch){
      console.error('R463: lettering or its outline crosses the handle; no pass written.');process.exitCode=2;
    }else receipt(mode,out,log,'No measured interior overlap on this H22 route');
  }finally{await lab.close();}
}
