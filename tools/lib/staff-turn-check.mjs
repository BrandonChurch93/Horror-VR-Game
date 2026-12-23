// R622. Rebuild the night from the inputs that actually reached the
// simulator. Read the physical controls and both unscaled colour buffers;
// a wall projection by itself cannot tell whether a glove was visible.
// node tools/lib/staff-turn-check.mjs stock left carry out/work/DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hz,per,dt,rules,sim,nav,hash,sha} from './listener-walk.mjs';
import {readRule} from './staff-survey.mjs';
import {pixels} from './staff-listen-check.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {build} from './trolley-right-live.mjs';
import {candidate} from './staff-edge-trial.mjs';
import {visit,angles} from './staff-turn-live.mjs';

const eq=assert.deepStrictEqual,n=640,clean=v=>JSON.parse(JSON.stringify(v));
const both=f=>[0,1].map(f);
const near=(a,b,d=1e-4)=>assert(a.length===b.length&&Math.hypot(...a.map((q,i)=>q-b[i]))<d,
  'different vectors: '+JSON.stringify([a,b]));
const log=v=>v.visits[0].log;
const raw=(a,b,p)=>a[p]!==b[p]||a[p+1]!==b[p+1]||a[p+2]!==b[p+2];
export function replay(v){
  const {config:c,first,start,final}=v,r=structuredClone(rules);delete r._from;
  const night=sim.openNight(r,null,c.seed,{tell:true,wish:false});
  eq([c.seed,nav.hides[5].code,night.hideOpen[5],nav.noise[9].code,c.eye,c.contact,c.drop],
     [425,'H6',1,'N10',640,null,false]);
  eq([first.phase,first.seed,first.night,first.brain,first.player.room,first.step,first.faults,start.game.steps],
     ['night',425,1,null,'office',0,[],0]);
  eq([start.source,start.light],['VR sticks and hands',c.hand==='left'?'right':'left']);
  const inputs=[],creatures=[],sounds=[],story=[];
  eq(v.events.length,Math.ceil(c.end/per));
  for(const [i,q] of v.events.entries()){
    const {input}=q;eq([input.bumps,input.throws,input.lures,input.sw,input.fix,input.tablet],[[],[],[],-1,-1,false]);
    assert(night.tick(structuredClone(input)));
    eq(clean([i*per,i*dt,night.t,night.told,night.sounds,night.P.hidden,readRule(night)]),
      [q.step,q.t,q.t,q.ev,q.noise,q.hidden,q.actors],c.mode+' rule packet '+i);
    inputs.push(input);creatures.push(q.actors);sounds.push(q.sounds);
    for(const e of q.ev)if(['hunt','hide','unhide','giveup','caught','thrown'].includes(e.type))
      story.push([q.t,e.type,e.who??e.hide??e.what]);
  }
  eq([night.t,night.done,night.P.hidden,final.t,final.over,final.phase,final.brain,final.seed,final.night],
     [64.5,false,-1,64.5,false,'night',null,425,1]);
  eq(story.filter(q=>['hide','unhide'].includes(q[1])).map(q=>q.slice(0,2)),[[44.25,'hide'],[63.25,'unhide']]);
  assert(story.some(q=>q[0]===57.75&&q[1]==='giveup'&&q[2]==='listener'));
  // The flashlight has a direction, elevation and hand height. Preserve
  // the complete digest too: for a given hand all fields must match.
  const path=inputs.map(({fx,fy,fup,fh,...rest})=>rest);
  return {callbacks:v.events.length,inputs:hash(inputs),path:hash(path),actors:hash(creatures),story,
    sounds:sounds.reduce((a,x)=>a+x.length,0),sequence:hash(sounds)};
}
function controls(v){
  const rows=log(v),{config:c,start}=v,{carry,hand}=c,right=hand==='right';
  const at=k=>{const a=rows.filter(q=>q.step===k);eq(a.length,1,'action '+k);return a[0];};
  eq([...new Set(rows.map(q=>q.room))],['office','lobby','hall','corridor','staff']);
  eq(rows.length,c.rows.length);eq(v.shots.map(s=>s.step),[2791,3731,3735,3736]);
  eq([v.errors,v.blocked,v.failed,v.stop,v.requests.length,new Set(v.requests.map(x=>x.key)).size],
    [[],[],[],null,123,122]);
  const frames=new Map();let time=0,frame=v.feed[0][3]-1,extra=0;
  for(const [delta,clock,step,k,d] of v.feed){
    assert(delta>0&&delta<=hz);time+=delta;
    const s=v.shots.find(q=>q.step===step);
    eq([clock,step,k,d.omit,d.canvas>0,d.skipped>0,d.error],[start.clock+time,time,++frame,!s,!!s,!s,0]);
    frames.set(time,k);
    if(!s)continue;
    const a=[...s.frames,...s.study.rows.flatMap(r=>[...(r.angle?[r.first]:[]),...r.tests])];
    if(s.study.back)a.push(s.study.back);
    for(const [i,f] of a.entries()){
      eq([f.frame,f.draws.omit,f.draws.canvas>0,f.draws.skipped,f.draws.error,f.unlike>0],[k+i,false,true,0,0,true]);
    }
    frame+=a.length-1;extra+=a.length-1;
  }
  eq(time,c.end);
  for(const [i,q] of rows.entries()){
    const r=c.rows[i],k=r.step;
    eq([q.label,q.step,q.gameStep,q.n,q.frame,q.clock,q.pad,q.axes,q.steer,q.phase,q.holding,q.air,q.drawn],
      [r.label,k,k,r.n,frames.get(k),start.clock+k,[+r.grip,+!!r.trigger,+!!r.light],r.axes,r.steer,
       'night',carry&&k>=1008?9:-1,false,carry&&k>=1008?'in the hand':'standing'],'controls '+k);
    if(q.state==='free'){near(q.inRig,r.pose);eq(q.pace,r.pace);}
    if(q.state==='hidden'&&!q.cut){
      eq([q.spot,q.hidden,q.shell,q.torch,q.lit],['H6',5,true,false,false]);
      near([q.head.x,q.head.y,q.head.z,q.head.yaw,q.rig.yaw,q.head.pitch],[49.2,1.62,.55,-180,-180,r.pitch*180/Math.PI]);
    }
  }
  eq([at(1007).offered,at(1008).grab],[true,carry]);
  for(const [k,x,z] of [[1014,45.35,6.25],[c.depart,45.35,6.25],[c.marks.corner,49.15,6.25],[c.marks.stand,49.15,1.45]])
    near([at(k).x,at(k).z],[x,z]);
  const actions=[];
  for(const [key,close,take,arrive,clear] of [['in',2567,2581,2656,2673],['out',3731,3751,3796,3813]]){
    const inside=key==='out',base=+inside,target=inside?[right?49.05:49.35,1.32,.9]:[right?49.38:49.02,1.05,1];
    const travel=inside?.15:.20,pre=at(close-1);
    eq([pre.pad,pre.edge.held,pre.near,pre.pulses],[[+carry,0,0],false,true,base]);
    for(let i=0;i<=5;i++){
      const q=at(close+i),e=q.edge;
      eq([q.pad,e.code,e.open,e.mode,e.need,e.held,q.use,q.pulses],
        [[1,+carry,0],'H6',true,key,travel,true,i===5,base+Number(i===5)]);
      near(e.rest,target);near(e.way,[0,0,1]);
      near(q.hand,target.map((x,j)=>x+(travel+.002)*i/5*e.way[j]));
      near([e.d],[Math.min(travel,(travel+.002)*i/5)]);
    }
    const end=at(close+5),q=v.events.find(q=>q.step===take-1);
    eq([end.last.code,end.last.mode,end.last.step,q.input.hide,q.input.leave,at(take).state,at(take).cut],
       ['H6',key,close+4,inside?-1:5,inside,inside?'exiting':'entering',1]);
    eq([at(arrive).state,at(clear-1).cut>0,at(clear).cut,at(clear).shell],
       [inside?'free':'hidden',true,0,!inside]);
    actions.push({key,gesture:carry?'trigger':'grip',close,pulse:close+5,mm:Math.round(end.edge.d*1000),take,arrive,clear});
  }
  eq(rows.filter(q=>q.use).map(q=>q.step),actions.map(q=>q.pulse));
  return {labels:rows.length,feeds:v.feed.length,actions,live:v.shots.length,redraws:extra,probes:v.shots.length+extra};
}

// The word layer includes its translucent background. An overlap is
// not necessarily a fully lost pixel. Count either margin in eye pixels
// against the real raster (Chebyshev distance between pixel centres).
function measure(a,b,u,v,e){
  let ink=0,area=0,overlap=0;
  const d=new Uint16Array(n*n);d.fill(2*n);
  const box=[n,n,-1,-1];
  for(let y=0;y<n;y++)for(let x=0,p=(2*y+e)*3*n;x<n;x++,p+=3){
    if(!raw(a,b,p))continue;
    ++ink;d[y*n+x]=0;
    box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);
    box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
  }
  assert(ink>0);
  for(const sign of [1,-1]){
    for(let i=sign===1?0:n*n-1;i>=0&&i<n*n;i+=sign){
      const x=i%n,prev=i-sign*n;
      const l=x>0,r=x<n-1;
      if(sign===1?l:r)d[i]=Math.min(d[i],1+d[i-sign]);
      if(prev>=0&&prev<n*n)d[i]=Math.min(d[i],1+d[prev],1+d[prev-Number(l)],1+d[prev+Number(r)]);
    }
  }
  let gap=null;
  for(let y=0;y<n;y++)for(let x=0,p=(2*y+e)*3*n;x<n;x++,p+=3){
    if(!raw(u,v,p))continue;
    const k=d[y*n+x];area++;overlap+=Number(k===0);gap=Math.min(gap??n*2,k);
  }
  return {ink,box,area,overlap,gap};
}
function count(a,b){
  assert(a&&b);eq([a.length,b.length],[6*n*n,6*n*n]);
  return both(e=>{
    let k=0;for(let y=0;y<n;y++)for(let x=0,p=(2*y+e)*3*n;x<n;x++,p+=3)k+=+raw(a,b,p);
    return k;
  });
}
// The real glove is tested in pairs. Removing the jar by itself is
// NOT evidence that a formerly hidden pixel belonged to the glove.
function contact(normal,m,carry){
  const all='text+handle+locker'+(carry?'+jar':'');
  const delta=k=>count(k?m[k]:normal,m[(k?k+'+':'')+'glove']);
  const on=Object.fromEntries(['text','handle','locker','shell',...(carry?['jar']:[])].map(k=>[k,count(normal,m[k])]));
  return {on,glove:{live:delta(''),withoutShell:delta('shell'),...(carry?{withoutShellJar:delta('shell+jar')}:{}),
    shellOnly:delta(all),stripped:delta(all+'+shell')}};
}
// Read just one angle and its differentials. The live frames are already
// read by pixels(). A second read does not count a second copy on disk.
export async function layers(item,s,r,get){
  const file=f=>read(join(item.dir,f));
  get??=file;
  const {angle,first}=r,tag=s.label+'-a'+angle;
  const b=angle?get(tag+'.webp'):file(s.label+'.webp');
  const [normal]=await unpack({label:tag,frames:[first]},()=>b,n);
  const m={};let shell;
  for(const f of r.tests){
    const label=tag+'-'+f.key.replaceAll('+','-');
    assert(!(f.key in m));
    if(f.anchor==='self'){
      eq(f.key,'shell');assert(!shell);
      const bytes=get(label+'.webp');
      const [rgb]=await unpack({label,frames:[f]},()=>bytes,n);
      m.shell=rgb;shell={bytes,frame:f,rgb};continue;
    }
    const ref=shell&&f.key.split('+').includes('shell')?shell:{bytes:b,frame:first,rgb:normal};
    eq(f.anchor,ref===shell?'shell':undefined);
    const [base,layer]=await unpack({label,frames:[ref.frame,f]},name=>name===label+'.webp'?ref.bytes:get(name),n);
    assert(base.equals(ref.rgb));m[f.key]=layer;
  }
  assert(m.restore.equals(normal),'colour not restored');
  return {normal,m};
}

function checkPose(r,s,q,c){
  const {angle,first:f,tests}=r,{original}=s.study;
  const keys=s.step===2791?['text','restore']:s.step===3731?c.first:c.final;
  eq(tests.map(t=>t.key),keys);eq(tests.at(-1).image.rgb,f.image.rgb);
  const yaw=f.head.yaw-q.head.yaw-(c.hand==='right'?-1:1)*angle;
  near([f.head.x,f.head.y,f.head.z,f.head.pitch,f.head.roll,yaw-360*Math.round(yaw/360),f.head.eyesApart],
       [q.head.x,q.head.y,q.head.z,q.head.pitch,q.head.roll,0,q.head.eyesApart]);
  assert(f.board.length===16&&f.board.every(Number.isFinite));
  if(!angle){
    eq([f.image,f.head,f.bounds,f.board,f.frame],[s.frames[0].image,q.head,q.bounds,original[0][3],q.frame]);
  }else eq([f.key,f.angle,f.masks,f.buffers],['normal',angle,original.map(q=>q[2]),[false,0]]);
  for(const a of tests){
    const off=a.key.split('+');
    eq([a.angle,a.head,a.bounds,a.board],[angle,f.head,f.bounds,f.board]);
    eq(a.masks,['text','handle','glove','shell'].map((key,i)=>off.includes(key)?2**31:original[i][2]));
    eq([a.buffers[0],a.buffers[1]>0],[off.includes('locker'),off.includes('jar')]);
  }
}

export async function audit(item,which){
  const {v,dir,visit:id}=item,{config:c}=v;
  const night=replay(v),actions=controls(v);
  const prompt=(c.hand==='left'?'Left':'Right')+(c.carry?' trigger at':' grip on')+' the edge, pushed open: get out';
  const seen=await pixels(item,async (s,row,get,live)=>{
    const q=log(v).find(q=>q.step===s.step),{original,texture,rows,back,buffers}=s.study;
    eq([q.state,q.shell,q.hidden,q.cut,q.words,q.prompt],['hidden',true,5,0,[prompt],prompt]);
    eq(original.map(t=>t[0]),['xr words prompt','way edge inside','hand: left','xr hide']);
    eq([original[0][1],original[1][1],original[3][1]],[1000,998,997]);
    for(const [,,layer,m] of original)assert(layer>0&&m.length===16&&m.every(Number.isFinite));
    assert(texture.startsWith('data:image/png;base64,'));
    eq(rows.map(r=>r.angle),s.step===3736?angles:[0]);
    row.texture=sha(texture);row.pose=hash(original.slice(1));row.distance=q.edge.d;
    row.samples=[];
    for(const r of rows){
      checkPose(r,s,q,c);
      const {normal,m}=await layers(item,s,r,get);
      if(!r.angle)assert(normal.equals(live));
      const exposed=Object.entries(m).filter(([key])=>key.split('+').includes('text'));
      const sample={angle:r.angle,yaw:r.first.head.yaw,whole:r.first.bounds.map(x=>x.whole),
        board:r.first.board.slice(12,15),rgb:sha(normal),bare:sha(m.text),
        noText:hash(exposed.map(([key,rgb])=>[key,sha(rgb)]))};
      assert(normal!==m.text&&!normal.equals(m.text),'absent instruction');
      if(s.step===2791){
        const [,absent]=await unpack(s,f=>read(join(dir,f)),n);
        sample.actor=both(e=>measure(live,m.text,live,absent,e));
        const signal=Buffer.alloc(live.length);
        for(let i=0;i<live.length;i++)signal[i]=live[i]^absent[i];
        sample.figure=sha(signal);
        eq(sample.actor.map(t=>t.overlap),[0,0]);
        assert(row.eyes.every(e=>e.strong>0));
      }else if(s.step===3731){
        eq(buffers.locker.slice(0,2),[468,648]);assert(buffers.locker[2]>=648);
        assert(buffers.jar[0]>=0&&buffers.jar[0]<buffers.jar[1]);
        sample.contact=contact(normal,m,c.carry);
        console.log('Contact',which,c.mode,JSON.stringify(sample.contact));
      }else{
        for(const key of ['handle','glove']){
          sample[key]=both(e=>measure(normal,m.text,m.text,m['text+'+key],e));
        }
        sample.geometry=hash([sha(m['text+handle']),sha(m['text+glove'])]);
        const compact=k=>sample[k].map(f=>[f.area,f.overlap,f.gap]);
        console.log('Turn',which,c.mode,s.step,r.angle,JSON.stringify([sample.whole,compact('handle'),compact('glove')]));
      }
      row.samples.push(sample);
    }
    if(s.step===3736){
      assert(back);eq([back.key,back.angle,back.head,back.board,back.bounds],['back',0,q.head,original[0][3],q.bounds]);
      eq([back.image.raw,back.image.rgb,back.gl],[s.frames[0].image.raw,row.rgb,s.frames[0].gl]);
    }else eq(back,undefined);
  });
  eq(new Set(seen.map(s=>s.texture)).size,1);
  const final=seen.at(-1).samples;
  eq(new Set(final.map(q=>q.bare)).size,angles.length);
  const all=seen.flatMap(r=>r.samples),push=all.filter(q=>q.handle);
  const whole=all.every(q=>q.whole.every(Boolean));
  const clear=k=>push.every(q=>q[k].every(e=>e.area>0&&e.overlap===0));
  const report={id,which,mode:c.mode,manifest:v.summary.manifest,commands:hash(c.rows),events:hash(v.events),
    final:hash(v.final),timeline:hash(log(v).map(({frame,clock,bounds,...q})=>q)),prompt,actions,night,
    whole,handle:clear('handle'),glove:clear('glove'),seen};
  console.log('Verified',c.mode,which,hash(report),'whole',whole,'handle',report.handle,'glove on push',report.glove,
    'probes',actions.probes,'events',night.callbacks,'sounds',night.sounds);
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which,hand,loadout,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(['stock','aside'].includes(which));
  const a=await build(),b=which==='stock'?a:await candidate(a);
  try{
    const report=await audit(await visit('read',b,hand,loadout,dir),which);
    console.log('Report',JSON.stringify(report));
  }finally{b.site.clean();}
  process.exit(0);
}
