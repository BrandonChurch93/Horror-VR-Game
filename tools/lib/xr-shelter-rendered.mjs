// Re-open the saved stereo pairs. Verify the released package, the actual
// controller travel, the use event and both clocks independently of a JPG.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {entry} from './static-night-package.mjs';
import {sha,digest,js,game} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {eye,plan} from './xr-shelter-screen.mjs';
import {loadNight,near,distance,wrap} from './xr-shelter-stick.mjs';

const eq=assert.deepEqual;
const pose=(a,b,d=0)=>{eq(a.length,b.length);near(distance(a,b),d,.0001);};
const feet=v=>[v.x,v.z];
const mm=d=>Math.round(1e3*d);
const hand=v=>v.raw,where=v=>v.world;
const deg=x=>x*Math.PI/180;
const vec=(a,b)=>a.map((x,i)=>x-b[i]);
const keys=['locker-picture','locker-stick','curtain-picture','curtain-stick'];
const origin=v=>[v.rig.x,v.rig.y,v.rig.z];
// During a walk, input uses the previous position. A smooth turn, however,
// runs before the hand is read. At the test clock's alpha=0 the displayed
// rig still has the previous yaw. Verify both clocks instead of equating them.
function reproject(q,inputYaw=q.rig.yaw){
  const [x,y,z]=q.raw,t=deg(inputYaw),u=Math.sin(t),v=Math.cos(t);
  return [x*v+z*u+q.rig.x,y+q.rig.y,z*v-x*u+q.rig.z];
}

export function saved(xr,booth){
  const a=read(xr),b=read(booth);
  eq(sha(a),'1bdbc595a51caa16da1d9c3e7d1b5d59f70b03310894dd804503c87b50b57992');
  eq(sha(b),'508ab9214df30d2625b3cf2a6a89158e09b5b1f24bbbbbd09935d86aecffc48b');
  const {hide:h,hideLook:l,commit,seed}=JSON.parse(a),old=JSON.parse(b);
  eq([commit,seed,h.code,h.byEdge,h.trigAt,h.trigIn,h.wentIn.did,h.wentOut.did,h.rIn,h.outPhase,h.rOut],
    [game.slice(0,7),1,'H5',true,'free','hidden',true,true,'H5','free',null]);
  eq(l.rows.map(v=>v.code),Array.from({length:23},(_,i)=>'H'+(i+1)));
  assert(l.rows.every(v=>v.said===v.aimed&&v.off<.01&&v.outOff<.01));
  eq([l.lk.code,l.lk.phase,l.lk.shell.on,l.lk.outPhase,l.lk.shellOut],['H2','hidden',true,'free',false]);
  eq([old.game,old.served,old.office.game.steps,old.office.start.room,old.route.positions.length,
    old.entry.action.code,old.entry.last.step,old.entry.player.hidden,old.exit.last.step,old.exit.player.hidden],
    [game,js,0,'office',15,'H5',1013,'H5',1265,null]);
  return {aims:l.rows.length,afterStandFor:[h.code,l.lk.code],fromOffice:[old.entry.action.code]};
}

function compare(s,a,lab){
  eq([s.plan,s.key,s.test,s.query,s.identity,s.eye,s.served,s.iwer,s.errors,s.bad],
    [digest(a),a.key,a.test,a.query,lab.identity,eye,js,sha(read('node_modules/iwer/build/iwer.min.js')),[],[]]);
  const {start,trace:rows,margin}=s,{code,method,seed,hand:side}=a.test;
  const still=method==='stick',turning=method==='turn';
  assert(margin===0||still&&margin===2);
  const map=lab.m.data.map;
  eq([start.game.steps,start.source,start.game.phase,start.first.player.room,start.first.player.hidden,
    start.first.seed,start.first.hides.open.includes(code),start.eyes,start.hand],
    [0,'VR sticks and hands','free','office',null,seed,true,2,a.query.xrlight]);
  pose([start.game.x,start.game.z],[map.start.x,map.start.y]);
  eq(start.first.hides.shut,lab.flat.nights.find(r=>r.seed===seed).shut);
  const regular=rows.filter(v=>!v.label.startsWith('margin-'));
  eq(regular.length,a.commands.length);eq(rows.length,regular.length+margin);
  eq(rows.filter(v=>v.label.startsWith('margin-')).map(v=>v.label),margin?['margin-walk','margin-stop']:[]);
  eq(s.requests.filter(q=>q.dest==='document').map(q=>q.key),['index.html']);
  for(const req of s.requests){
    const file=lab.m.pkg.files.get(req.key);
    assert(file);eq([req.method,req.rejected,req.status,req.hash,req.n,req.type],['GET',null,200,file.hash,file.b.length,file.type]);
  }
  eq(s.requests.filter(q=>q.key===entry).map(q=>q.hash),[js]);
  const hit=l=>{
    const part=rows.filter(v=>v.label===l);eq(part.length,1,l);return part[0];
  };
  for(const [j,k] of a.commands.entries()){
    const v=regular[j],extra=margin&&k.label==='fixed-release'?margin:0;
    eq([v.label,v.step,v.phase,v.pace,v.grab,v.trigger,v.torch],
      [k.label,k.step+extra,k.phase,k.pace,k.grab,k.trigger,k.lit],k.label);
    eq(v.t,Math.floor((v.step-1)/lab.m.period)*lab.m.data.rules.dt);
    eq([v.code,v.entering,v.exiting],[k.hidden===-1?null:code,k.phase==='entering',k.phase==='exiting']);
    eq(v.pulses,k.pulses-Number(!!margin&&k.label==='fixed-stop'));
    if(!margin||v.step<=hit('fixed-stop').step||v.phase==='hidden')pose(feet(v),feet(k));
    near(wrap(deg(v.look)-k.look),0,.0001);
    pose(v.raw,k.raw);pose(vec(v.raw,v.pad),s.offset);
    eq([v.rest,v.gloves],[0,'on']);
  }
  const offer=hit('offer');
  eq([offer.focus.kind,offer.focus.i,offer.edge.code,offer.edge.open,offer.phase,offer.code,offer.room],
    ['hide',map.hides.findIndex(h=>h.code===code),code,true,'free',null,lab.m.faces[code].room]);
  for(const v of rows){
    assert(!v.trigger);
    if(v.phase==='entering'||v.phase==='exiting')eq(v.cut,1);
  }
  const yes=hit('in-settle');
  eq([yes.shell,yes.code,yes.torch,yes.cut,yes.phase],[true,code,false,0,'hidden']);
  assert(yes.prompt.includes('get out')&&offer.prompt.includes('hide in here'));
  const signals=rows.filter(q=>q.use),actions=[];
  eq(signals.length,still?1:2);
  for(const [i,v] of signals.entries()){
    const mode=i?'out':'in',need=i?.15:.2;
    const begin=hit(still?'fixed-grip':mode+'-squeeze'),end=hit(mode+'-end');
    const held=rows.filter(q=>q.step>=begin.step&&q.step<=v.step);
    const label=still?(margin?'margin-stop':'fixed-stop'):mode+'-cross';
    eq([v.label,v.pulses,v.last.code,v.last.mode,v.last.step,v.last.open],
      [label,i+1,code,mode,v.step-1,true]);
    for(const [j,q] of held.entries()){
      eq([q.grab,q.edge.held,q.edge.code,q.edge.mode,q.edge.need],[true,true,code,mode,need]);
      const yaw=turning?-j*lab.api.XR.turn.smooth/lab.m.hz:0;
      near(wrap(deg(q.look-begin.look-yaw)),0,.0001);
      eq(q.drawn,q.edge);eq(q.edge.spent,q===v);
      if(turning){
        const previous=held[Math.max(0,j-1)];
        near(wrap(deg(q.rig.yaw-previous.look)),0,.0001);
        pose(q.world,reproject(q,begin.rig.yaw+yaw));
      }else{
        near(wrap(deg(q.rig.yaw-begin.rig.yaw)),0,.0001);
        pose(q.world,reproject(q));
      }
      near(q.eye,begin.eye,.0001);
      const delta=vec(q.world,q.edge.rest);
      const along=delta.reduce((sum,v,k)=>sum+v*q.edge.way[k],0);
      near(q.edge.d,Math.max(0,Math.min(need,along)),.000001);
      pose(q.edge.handle,q.edge.rest.map((x,k)=>x+q.edge.way[k]*q.edge.d));
      if(still){
        const prev=held[Math.max(0,j-1)];
        pose(origin(q),[prev.x,begin.rig.y,prev.z]);
      }else pose(origin(q),origin(begin));
      if(still||turning)eq([q.raw,q.pad],[begin.raw,begin.pad]);
      if(!still)pose(feet(q),feet(begin));
      if(turning){
        eq([q.turn,q.move,q.step,q.padRotation,q.head,q.edge.kind,q.pace],
          [Number(j>0),[0,0],begin.step+j,begin.padRotation,begin.head,'soft','still']);
        const [x,,z]=begin.raw;
        near(distance(q.world,begin.world),2*Math.hypot(x,z)*Math.sin(-deg(yaw)/2),.0001);
      }
      if(q!==v){eq(q.pulses,i);assert(!q.use);}
    }
    near(begin.edge.d,0,.0001);near(v.edge.d,need,.0001);
    const raw=distance(hand(begin),hand(v)),walk=distance(feet(begin),feet(v)),
      world=distance(where(begin),where(v));
    near(raw,still||turning?0:need+.002,.0001);near(walk,still?(12+Number(!!margin))/60:0,.0001);
    if(!turning)near(world,raw+walk,.0001);
    if(still){
      eq(held.length,14+margin);
      for(const [j,q] of held.entries()){
        if(j)eq(q.step,held[j-1].step+1);
        if(j>0)pose(vec(q.world,begin.world),[held[j-1].x-begin.x,0,held[j-1].z-begin.z]);
      }
    }else if(turning){
      const prev=hit(mode+'-before');
      eq([prev.step+1,held.length,v.step],[v.step,i?21:17,i?729:595]);
      assert(prev.edge.d<need&&prev.edge.d>0&&!prev.use);
      near(begin.look-v.look,i?30:24,.0001);
    }else{
      const short=hit(mode+'-short-by-mm');
      near(short.edge.d,need-.001,.0001);eq(short.step+1,v.step);
    }
    const at=1+Math.ceil(v.step/lab.m.period)*lab.m.period;
    const transition=rows.find(w=>w.phase===(i?'exiting':'entering'));
    eq([transition.step,transition.cut],[at,1]);
    eq(end.step,at+(i?lab.m.exit:lab.m.entry));
    eq(hit(mode+'-before-end').phase,i?'exiting':'entering');
    eq([end.phase,end.code],[i?'free':'hidden',i?null:code]);
    const carried=distance(origin(begin),origin(v));
    near(carried,walk,.0001);
    actions.push({mode,from:begin.step,request:v.step,accepted:at,rule:end.step,
      observations:held.length,handMm:mm(raw),walkMm:mm(walk),rigMm:mm(carried),worldMm:mm(world),edgeMm:mm(v.edge.d)});
    if(turning)Object.assign(actions.at(-1),{rightDegrees:Math.round(begin.look-v.look),
      previousMm:+(1000*held.at(-2).edge.d).toFixed(3)});
  }
  const end=rows.at(-1);
  eq([s.finish.hidden,end.code,end.phase,end.shell],[still?code:null,still?code:null,still?'hidden':'free',still]);
  eq([s.finish.room,s.finish.gettingIn,s.finish.gettingOut,s.finish.flashlight],[end.room,false,false,false]);
  pose(feet(s.finish),feet(end));
  eq(s.views.map(v=>v.label),a.shots.flatMap(l=>l==='fixed-stop'&&margin?[l,'margin-stop']:[l]));
  let previous=-1;
  for(const f of s.views){
    const v=hit(f.label);
    eq([f.step,f.prompt,f.rig],[v.step,v.prompt,v.rig]);
    near(f.head.eyesApart,.063,.0001);
    assert(f.frame>previous);previous=f.frame;
  }
  return {key:s.key,seed,code,side,method,requests:s.requests.length,offer:offer.step,
    finish:end.step,frames:s.views.length,margin,actions,settled:yes.step,script:s.served};
}

// Reject edited timing, signal or pose even if the headers and PNGs are
// unchanged. Each mutation gets a fresh copy of an already valid visit.
function altered(lab,s,p){
  const change=(label,key,index=0)=>d=>{
    const rows=d.trace.filter(q=>q.label===label);
    rows[Math.floor(rows.length/2)][key][index]+=.03;
  };
  const still=s.test.method==='stick',pivot=s.test.method==='turn';
  const label=still?'fixed-walk':pivot?'in-pivot':'in-travel-2';
  const edits={
    transient:change(label,'raw',1),pad:change(label,'pad'),world:change(label,'world',2),
    changedRig:change(label,'rig','x'),
    falseMove:d=>d.trace.find(q=>q.label===label).edge.d+=.01,
    wrongPhase:d=>d.trace.find(q=>q.label==='in-settle').shell=false,
    early:d=>d.trace.find(q=>q.use).last.step--,
    noUse:d=>d.trace.find(q=>q.use).use=false,
    late:d=>d.trace.find(q=>q.phase==='entering').step++,
    place:d=>d.start.game.x+=.3,
    oneEye:d=>d.views[1].head.eyesApart=0,
    mixedPicture:d=>d.views[1].step=d.views[0].step,
    wrongPackage:d=>d.requests.find(r=>r.key===entry).hash='0'.repeat(64),
    extra:d=>d.trace.splice(5,0,d.trace[4]),
    finish:d=>d.finish.x+=.25
  };
  if(pivot)Object.assign(edits,{
    head:change('out-pivot','head',1),wrist:change(label,'padRotation',1),
    walk:change('out-pivot','move'),yaw:change('out-pivot','rig','yaw'),
    noStick:d=>d.trace.find(q=>q.label===label).turn=0,
    previousGrip:d=>{const t=d.trace.find(q=>q.label==='in-pivot');t.world=reproject(t);},
    currentImage:d=>{const t=d.trace.find(q=>q.label==='out-pivot');t.rig.yaw=t.look;}
  });
  for(const [key,tweak] of Object.entries(edits)){
    const clone=structuredClone(s);tweak(clone);
    assert.throws(()=>compare(clone,p,lab),assert.AssertionError,key);
  }
  return Object.keys(edits);
}

export async function recorded(lab,base,key,mutate=false){
  assert(keys.includes(key)||key==='curtain-turn');const dir=join(base,key),data=read(join(dir,'visit.json'));
  const s=JSON.parse(data),p=plan(lab,key),result=compare(s,p,lab),pixels=new Map();
  for(const f of s.views){
    const buf=read(join(dir,f.label+'.png'));eq(sha(buf),f.stored);
    const im=sharp(buf,{limitInputPixels:2*eye*eye}),m=await im.metadata();
    eq([m.format,m.width,m.height,m.channels],['png',eye*2,eye,3]);
    const b=await im.raw().toBuffer();
    eq(sha(b),f.rgb);eq([0,1].map(e=>gl(b,eye,e)),f.gl);
    let total=0;
    for(let y=0;y<eye;y++)for(let i=0;i<3*eye;i++){
      const off=6*y*eye+i;
      total+=Math.abs(b[off]-b[off+3*eye]);
    }
    eq(total/(eye*eye)/3,f.unlike);assert(f.unlike>0);
    pixels.set(f.label,b);
  }
  result.receipt=sha(data);
  if(mutate)console.log('rejected',key,altered(lab,s,p).join(', '));
  return {result,pixels,s};
}

export async function verify(lab,base,mutate=false){
  const tests=[];
  let normal;
  for(const k of keys){
    const {result,s}=await recorded(lab,base,k,mutate);
    if(s.test.method==='picture')normal=s;
    else{
      // The two runs must be the same approach, not merely the same spot.
      const approach=t=>t.trace.slice(0,t.trace.findIndex(v=>v.label==='offer')+1);
      eq(approach(s),approach(normal));
      const inGrip=normal.trace.find(v=>v.label==='in-squeeze'),held=s.trace.find(v=>v.label==='fixed-grip');
      for(const key of ['raw','pad','rig','world','edge','drawn','eye','x','z','look','pulses'])eq(held[key],inGrip[key]);
    }
    tests.push(result);
  }
  for(const i of [0,2]){
    const [a,b]=tests.slice(i,i+2);
    eq([a.code,a.side,a.seed,a.offer],[b.code,b.side,b.seed,b.offer]);
    eq([a.actions[0].handMm,a.actions[0].walkMm,a.actions[1].handMm,b.actions[0].handMm],
      [202,0,152,0]);
  }
  return tests;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,base,...args]=process.argv.slice(2),lab=await loadNight(dir,walk);
  try{
    if(args[0]==='--save'){
      const tests=await verify(lab,base,true);
      const old=saved(args[2],args[3]);
      writeFileSync(args[1],JSON.stringify({tests,old})+'\n',{flag:'wx'});
      console.log('prior visits',old);
      for(const t of tests)console.log(JSON.stringify(t));
    }else if(args[0]==='--read'){
      const tests=await verify(lab,base,true);
      const old=saved(args[2],args[3]);
      const bytes=read(args[1]);eq(JSON.parse(bytes),{tests,old});
      console.log('Stereo report SHA-256',sha(bytes));
    }else for(const k of args)console.log(JSON.stringify((await recorded(lab,base,k,true)).result));
  }finally{await lab.close();}
}
