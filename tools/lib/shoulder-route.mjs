// R756. An uninterrupted player turn after pushing out of H5.
// Use the game's normal session, stick reader, head rig and moving parts.
// No changes to the camera, patrol, clocks, hearing or hand states.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,hz,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {run} from './tins-route.mjs';
import {museum,windowAt} from './strips-route.mjs';
import {play} from './strips-check.mjs';
import {finish,take,turns} from './shoulder-input.mjs';
import {trolley,when} from './castor-object.mjs';
import {fittings,envelope,clearance} from './castor-clearance.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180;
const close=(a,b,t=1e-8)=>assert(Math.abs(a-b)<t,a+' vs '+b);
const mm=x=>+(x*1000).toFixed(6);
const deg=x=>+(x/rad).toFixed(6);
const angle=(x,y)=>Math.atan2(Math.sin(x-y),Math.cos(x-y));
const clean=o=>JSON.parse(JSON.stringify(o));
const full={
  run:['66caa443254ad0c2726f4f7c53d676fe74797ccbd31405adaf936c2ff8d08884',
    'd596d5b22c3f8d74f5715b739a73bd5b0ec07e2c59ac444f5009cfac0d8421b8'],
  before:['9c4864c4b00469332ee16bfa1affa4bc72828ddbe49a4436f215a14d0d1cbe1a',
    'cc29f41d167be57ae8effc353628376f26f7270f4d1bff048ebef93a60efa0b4'],
  after:['51514be36e35b827cb3e13ea956357c39108e61fb405aaa9e6de491b4d6c67f9',
    '4b9c9ee045d42b0cc30dc32b3a6264d353891b194f48636194017e8c28dbbdc5']
};
const expected={
  run:[4411,4440,[4425],4470,null],
  before:[4621,4650,[4650],4725,null],
  after:[4636,4665,[],null,5940]
};

// Use the same four rooms and the same ownership setup as strips-route,
// but accept a precomputed input stream. Replay a fresh game for each.
export async function visit(pool,p,hand,observe,each,{second,tablet,seed}={}){
  const {api,own,room}=pool;
  let things,hide,fix;
  const homes=()=>{
    for(const line of own.by.values())for(const {name} of line.move??[]){
      const part=api.propBody(name);
      eq([...part.position.toArray(),...part.quaternion.toArray()],part.userData.home,name);
    }
  };
  homes();
  const bound={...api,
    buildThings:o=>(things=api.buildThings({...o,own,finished:room.ids})),
    makeFix:o=>(fix=api.makeFix(o)),
    makeHide:o=>(hide=api.makeHide({...o,view(kind){
      const h=rules.stage.hide,v=(h.byKind&&h.views?.[kind])||h;
      return {dim:v.dim??XR.hide.dim,band:v.band??null,upright:!!v.upright,fov:rules.hand.fov};
    }})),
    makeWay(o){
      const w=api.makeWay({...o,opening:hide.state});
      return {...w,frame(a){
        w.frame(a);
        const spot=a.b.phase==='hidden'?o.game.body.hides[a.b.hidden]:null;
        hide.frame({spot,eye:spot?.eye??a.b.eye});
      }};
    }};
  try{
    return await run({...pool,api:bound},p.rows,{hand,each,second,tablet,seed,observe:q=>observe({...q,hide,fix},p)});
  }finally{things?.leaveTo(null);homes();}
}

function diary(){
  const events=[],actor=[],work=[],moves=[],eyes=[];
  function see(q,p){
    const {b,session:s,rig,row}=q,k=b.steps,m=p.marks,j=k-m.free;
    if(j<0)return;
    eq([b.phase,q.hide.state.on,q.way.state().inner],['free',false,null]);
    if(j<=finish+1){
      const head=new T.Quaternion(...row.head.slice(3)),camera=head.clone().premultiply(rig.quaternion);
      const e=new T.Euler().setFromQuaternion(camera,'YXZ');
      eyes.push([k,rig.rotation.y,...rig.position.toArray(),...head.toArray(),...camera.toArray(),e.y,e.x]);
      const a=s.creature(2,0);
      actor.push([k,a.x,a.z,a.mode,s.night.C[2].heardAt]);
    }
    if(m.aligned&&k>=m.aligned){
      const {parts,signal,prompt,worked,fixed}=windowAt(q);
      work.push([k,worked,fixed,signal.set,prompt,parts.map(row=>row.map(v=>typeof v==='number'?+v.toFixed(5):v))]);
    }
    while(events.length<s.story.length)events.push(s.story[events.length]);
  }
  return {events,actor,work,moves,eyes,see};
}
const ids=(r,type)=>r.beats.flatMap(b=>b.told.filter(e=>e.type===type).map(e=>[b.step,e]));
const same=(a,b)=>eq(hash(a),hash(b));
export async function compare(pool,key,hand,observe,validate=false,style='low'){
  const {p,normal,cache,input}=take(key,hand,style),m=p.marks;
  const [free,bump,hunt,caught,fixed]=expected[key];
  const a=diary(),b=diary(),fit=fittings(pool);
  const {info,moves,marks,rows}=await play(pool,key,hand,false,(q,plan)=>{
    a.see(q,plan);observe?.(q,plan,false,fit);
  });
  eq([info.full,hash(rows),marks],[full[key][+(hand==='right')],normal,m]);
  eq([info.free,info.cues.knock,info.chased,info.caught,info.cues.fixed],
    [free,[bump],hunt,caught===null?null:caught/hz,fixed]);
  if(validate){
    const control=await visit(pool,{...p,rows},hand,()=>{});
    eq(hash(control),info.full);
  }
  const r=await visit(pool,p,hand,(q,plan)=>{
    b.see(q,plan);
    const k=q.b.steps,j=k-free;
    if(j>0&&j<=finish){
      const v=cache[j-1];
      eq([v.step,q.row.n,q.b.pace],[k,1,'run']);
      close(q.b.x,v.x);close(q.b.z,v.z);close(q.b.pitch,v.pitch);
      close(angle(q.b.yaw,v.rig+v.yaw),0);close(angle(q.rig.rotation.y,v.prior),0);
      close(q.rig.position.x,q.b.px);close(q.rig.position.z,q.b.pz);
      eq(when(q),k<=bump?null:k-1-bump);
    }
    observe?.(q,plan,true,fit);
  },({b:s})=>b.moves.push([s.steps,s.x,s.z,s.yaw,s.pitch,s.phase,s.pace,s.torch]));
  eq([r.seed,r.hand,r.steps,r.frames,r.changes,r.grabs,r.holding,r.throws.map(o=>o.step),r.landings.map(x=>x[0])],
    [1,hand,info.steps,info.frames,info.phases,[1021],-1,[3580],[3614]]);
  eq(r.uses.filter(k=>k<m.window),[4206,m.push]);
  eq(ids(r,'hunt').filter(([k,e])=>k>m.hidden&&e.who==='listener').map(([k])=>k),hunt);
  eq(ids(r,'bump').filter(([,e])=>e.what==='N6').map(([k])=>k),[bump]);
  eq(ids(r,'fixed'),fixed?[[fixed,{type:'fixed',job:'J8'}]]:[]);
  const heard=r.beats.flatMap(b=>b.sounds.filter(o=>o.thing==='N6').map(o=>[b.step,o.what,o.x,o.z,o.kind]));
  eq(heard,[[bump,'knocked',33.2,7.1,'clang']]);
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.steps],['caught','listener',caught/hz,caught+1]);
  }else eq([r.result,r.steps,m.window,m.turned,m.end],[null,6512,5624,5941,6512]);
  eq(a.events,b.events);same(a.work,b.work);
  const at=k=>b.work.find(x=>x[0]===k);
  if(fixed){
    eq(at(m.close).at(-1),[[false,0,null],[true,-75,0]]);
    eq(at(m.turned).at(-1),[[false,0,null],[true,0,-75]]);
    eq(at(m.end).slice(1,5),[3,99,'#30d060','']);
    eq(at(m.release).at(-1)[1][0],false);
  }else eq(b.work,[]);
  const legs=[],drift=[],rotations=[],track=[],changes=[];
  let last=0,turn=0,body=0;
  eq(b.moves.length,moves.length);eq(b.eyes.length,a.eyes.length);
  eq(b.actor.length,a.actor.length);
  for(const [i,[k,x,z,yaw,pitch,phase,pace,on]] of b.moves.entries()){
    const ref=moves[i],j=k-free;
    eq([k,phase,pace,on],[ref[0],...ref.slice(5)]);
    if(j<=0)eq(b.moves[i],ref);
    if(j<0)continue;
    const d=Math.hypot(x-ref[1],z-ref[2]);
    drift.push([mm(d),k]);if(d>1e-8)last=k;
    if(j>=finish){
      close(angle(yaw,ref[3]),0);close(pitch,ref[4]);assert(d<1e-8);
    }
    if(j&&j<=finish+1){
      const dist=Math.hypot(x-b.moves[i-1][1],z-b.moves[i-1][2]);
      close(dist,rules.player.run/hz);body+=dist;
      const e=b.eyes[j],old=b.eyes[j-1],dRig=e[1]-old[1];
      const head=a=>new T.Quaternion(...a.slice(5,9)),camera=a=>new T.Quaternion(...a.slice(9,13));
      const step=camera(e).angleTo(camera(old));
      turn+=dRig;rotations.push([k,deg(dRig),deg(head(e).angleTo(head(old))),deg(step)]);
      assert(Math.abs(dRig)<=1.500001*rad&&step<5*rad);
    }
    const door=map.doors.find(o=>o.code===['D3','D12','D17'][legs.length]);
    if(door&&z>=door.y-1e-6){
      assert(door.wall==='h'&&Math.abs(x-door.x)<door.w/2);
      legs.push([door.code,k,pace]);
    }
  }
  eq(legs,info.passes.map(([id,k,,,pace])=>[id,k,pace]));
  for(const [j,u] of a.actor.entries()){
    const v=b.actor[j];eq([u[0],...u.slice(3)],[v[0],...v.slice(3)]);
    track.push([mm(Math.hypot(v[1]-u[1],v[2]-u[2])),v[0]]);
    if(Math.abs(angle(b.eyes[j][13],a.eyes[j][13]))>1e-8||
        Math.abs(b.eyes[j][14]-a.eyes[j][14])>1e-8)changes.push(u[0]);
    if(j===finish+1){
      close(angle(b.eyes[j][1],a.eyes[j][1]),0);
      assert(!changes.includes(u[0]));
    }
  }
  const peak=a=>a.reduce((l,p)=>p[0]>l[0]?p:l);
  const max=i=>Math.max(...rotations.map(v=>Math.abs(v[i])));
  const {bounds}=envelope(trolley(),fit.home),walk=clearance(b.moves,bounds);
  const window=fixed?{at:m.window,close:m.close,turned:m.turned,release:m.release,
    end:m.end,samples:b.work.length,signature:hash(b.work),last:at(m.end).slice(1,5)}:null;
  const result={hand,key,forward:info.full,look:hash(r),input,poses:hash(b.eyes),events:hash(b.events),
    free,knock:heard[0],hunt,caught,fixed,window,doors:legs,steps:r.steps,frames:r.frames,
    changed:changes.length,compared:drift.length,peak:peak(drift),last,end:drift.at(-1),
    knockDrift:drift[bump-free],actorPeak:peak(track),gaps:walk.gap,metres:+body.toFixed(5),
    maxRig:max(1),maxHead:max(2),maxView:max(3),turn:deg(turn),samples:rotations.length,
    motion:hash(rotations),drift:hash(drift),path:hash(track)};
  assert(result.peak[0]<6&&walk.gap>40);eq(result.end[1],r.steps);
  if(fixed){close(turn,0);assert(result.end[0]<.00001);}
  return clean(result);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,key,style,...extra]=process.argv.slice(2);eq(extra,[]);
  const pool=await museum(),answers=[];
  for(const side of hand==='both'?['left','right']:[hand]){
    for(const name of key&&key!=='all'?[key]:turns){
      const v=await compare(pool,name,side,null,true,style);
      answers.push(v);console.log('Route',side,name,hash(v),JSON.stringify(v));
    }
  }
  console.log('Routes',hash(answers),'assets',hash(pool.assets));
}
