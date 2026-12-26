// R713. Two additional tapes. A wrist follows the stand during the
// existing look back. Only the trigger differs between them. No feedback
// from a running night; no movement, actor, camera or light override.
// node --import ./tools/lib/terracotta-hook.mjs tools/lib/terracotta-beam.mjs write|read ROOT FILE
import ok from 'node:assert/strict';
import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Quaternion,Vector3,Euler,Matrix4} from 'three';
import {setup} from './splinter-hook.mjs';
const eq=ok.deepStrictEqual,clamp=x=>Math.max(0,Math.min(1,x));
const unit=new Vector3(1,1,1),up=new Vector3(0,1,0),point=p=>new Vector3(...p);
const on=-8,off=64,release=108;
export function height(t){
  const a=clamp((t-8)/30);
  return .9-.8*a*a*(3-2*a);
}

export async function tapes(){
  const {schedule,contact}=await import('./glaze-live.mjs');
  const {packet}=await import('./sarcophagus-route.mjs');
  const {hash,sha,hz,rules}=await import('./listener-walk.mjs');
  const p=schedule('turn'),{rows,timeline}=p;
  eq([contact,hz,rules.player.walk,p.original,p.eye],[11528,60,2,
    '594f4045395148ebeb80b070b2904d604fb8961c370d9a0c0747b3b3f15ab5a6',640]);
  const neutral=new Quaternion(...packet(0,0).head.slice(3)).normalize();
  const inverseYaw=new Euler().setFromQuaternion(neutral,'YXZ').y;
  // The measured approach starts the contact step at x 44.526, z
  // 19.014 - 2/60. The second leg at +28 drifts about 0.53 mm / step in X.
  // Use that fixed bearing here, NOT the live feet. The normal movement-
  // stick dead zone still applies in both runs.
  const grip=new Vector3(.135,1.37,-.141);
  const local=grip.clone().applyAxisAngle(up,inverseYaw);
  const encode=q=>q.toArray().map(Math.fround);
  function aimed(t){
    const drift=.00053*Math.max(t-28,0);
    const v=new Vector3(44.2-44.526-drift,height(t),19.3-19.014-(t-1)*rules.player.walk/hz).sub(grip);
    const pitch=Math.atan2(v.y,Math.hypot(v.x,v.z)),yaw=Math.atan2(-v.x,-v.z);
    return new Quaternion().setFromEuler(new Euler(pitch,yaw+inverseYaw,0,'YXZ'));
  }
  // Repeated packets in the original refer to a shared pad. Make
  // independent copies so one trigger edge can't leak across a hold.
  const poses=rows.map(row=>structuredClone(row));
  const changed=[],pulls=[];
  for(const [i,row] of rows.entries()){
    const t=timeline[i].k-contact;
    if(t<on-1||t>=release)continue;
    if(t>=on)eq(row.n,1);
    const u=clamp((t-off)/(release-off)),s=u*u*(3-2*u),r=poses[i].right;
    eq(r.buttons[0],0);
    r.pos=encode(local.clone().lerp(point(row.right.pos),s));
    r.rot=encode(aimed(Math.min(t,off)).slerp(new Quaternion(...row.right.rot).normalize(),s));
    eq({...poses[i],right:{...r,pos:row.right.pos,rot:row.right.rot}},row);
    changed.push(t);
  }
  eq(changed,Array.from({length:release-on+1},(_,i)=>on-1+i));
  const lit=poses.map(row=>structuredClone(row));
  for(const [i,r] of lit.entries()){
    const t=timeline[i].k-contact;
    if(t===on||t===off){r.right.buttons[0]=1;pulls.push(t);}
  }
  eq(pulls,[on,off]);
  const diff=lit.flatMap((v,i)=>hash(v)===hash(poses[i])?[]:[timeline[i].k-contact]);
  eq(diff,pulls);
  // Retain the R712 browser recorder, including the last title press.
  // A compiled program is a replay INPUT, not a browser test result.
  function plan(a){
    const block=JSON.stringify(rows);eq(p.code.split(block).length,2);
    const code=p.code.replace(block,()=>JSON.stringify(a));
    new Function('return '+code);
    eq(hash(rows.slice(0,p.prefix)),p.original);
    for(const [i,row] of a.entries()){
      const b=rows[i];eq([row.n,row.head,row.left,row.right.axes,row.right.buttons.slice(1)],
        [b.n,b.head,b.left,b.right.axes,b.right.buttons.slice(1)]);
    }
    return {...p,rows:a,code,program:sha(code),commands:hash([...a,...p.extra])};
  }
  const trials=[plan(poses),plan(lit)];
  eq(new Set([p,...trials].map(x=>x.commands)).size,3);
  return {p,trials,changed,pulls};
}

export async function paired(root){
  await setup(root);
  const {p,trials,changed,pulls}=await tapes();
  const {fixture}=await import('./vessel-load.mjs'),{follow}=await import('./dock-handoff.mjs');
  const {hash,hz,world,nav,rules,map}=await import('./listener-walk.mjs');
  const {createSim}=await import('../../src/sim/night.js');
  const {openSession}=await import('../../src/game/session.js');
  const {contact,dawn}=await import('./glaze-live.mjs');
  const {instrument}=await fixture(root,true);
  function visit(plan,beam){
    let rig,session,show,last=null,worst=0,axis=0,index=0;
    const playing=[],views=[],positions=[],reset=[];
    const env=instrument((body,g,slots,api)=>{
      const b=body.state,k=b.steps,t=k-contact,maker=body.makers[21];
      if(session.seed===2){
        const snapshot=[k,maker.crackStep,g.drawn(21),g.pieces(21),api.copyAt('N22').shown,
          api.copyAt('N22/broken').shown];
        eq(snapshot,[k,-1,'standing',null,true,false]);reset.push(snapshot);return;
      }
      while(plan.timeline[index]?.k<k)index++;
      eq(plan.timeline[index].k,k,'tape step');
      const row=plan.rows[index];
      const split=t>=0;
      eq([maker.code,maker.moved,maker.broken,maker.crackStep,g.drawn(21)],
        ['N22',false,split,split?contact:-1,split?'broken':'standing']);
      positions.push([k,b.x,b.z,b.eye,b.yaw,b.pitch,b.pace,b.phase,b.hidden,g.drawn(21)]);
      if(t<on-1||t>release)return;
      const active=beam&&t>=on&&t<off;
      eq([b.phase,b.torch,b.holding],['free',active,-1]);
      const q=new Quaternion(...row.right.rot).normalize();
      if(last)axis=Math.max(axis,last.angleTo(q)*180/Math.PI);
      last=q;if(active)playing.push(k);
      if(t<on||t>=off)return;
      const from=point(b.beamFrom),dir=point(b.beam);
      const target=new Vector3(44.2,height(t),19.3),v=target.clone().sub(from);
      ok(dir.dot(v)>0);const miss=1000*v.cross(dir).length();
      worst=Math.max(worst,miss);
      const h=row.head,H=new Matrix4().compose(point(h.slice(0,3)),
        new Quaternion(...h.slice(3)).normalize(),unit).premultiply(rig.matrixWorld);
      const copy=api.copyAt(split?'N22/broken':'N22');
      const kind=api.copyKinds().find(k=>k.kind===copy.kind);
      eq([kind.copies,kind.shown,copy.shown],[1,1,true]);
      const middle=kind.bound.slice(0,3);
      ok(middle.every(Number.isFinite));
      views.push({t,head:H.toArray(),from:from.toArray(),dir:dir.toArray(),middle,miss});
    });
    const {makeHands,buildThings}=env.api;
    env.api.makeHands=o=>{rig=o.rig;return makeHands(o);};
    env.api.buildThings=o=>{
      const things=buildThings(o);
      show=(...args)=>{session=args[0];things.show(...args);};
      return {...things,show};
    };
    const s=follow(env,plan.rows);
    eq(s.commands,hash(plan.rows));
    eq([s.end[0],s.end[1],s.end[2],s.result.reason,s.result.win,session.seed],
       [dawn,rules.night-rules.dt,'hidden','jobs left broken',false,1]);
    eq(playing,beam?Array.from({length:off-on},(_,i)=>contact+on+i):[]);
    eq(views.map(q=>q.t),Array.from({length:off-on},(_,i)=>on+i));
    const events=s.beats.filter(r=>r.step>=contact&&r.step<=13186)
      .flatMap(r=>r.events.map(e=>[r.step,e.type,e.who??e.what??null]));
    eq(events.map(a=>a.slice(0,2)),[[11535,'bump'],[11535,'hunt'],[11760,'aware'],
      [11985,'hide'],[12780,'giveup']]);
    const meet=s.beats.map(r=>[r.step,r.phase,r.witness,r.events,r.sounds]);
    const stats={commands:plan.commands,program:plan.program,tape:s.commands,
      pose:hash(positions),events,encounter:hash(meet),states:hash(s.state),track:s.track,
      phases:s.phases,end:s.end,beamSteps:playing.length,axis,worst,frames:positions.length};
    console.log('Wrist',beam?'on':'off',JSON.stringify(stats));
    ok(worst<15,'beam misses stand by '+worst+' mm');
    // Same source, night objects, render buffers and body; not an XR
    // title/menu test. Keep that boundary separate from a session reset.
    const {source,body}=session;
    const next=openSession({sim:createSim(world),nav,map,rules,seed:2,source,body});
    show(next,0,0,[],0,0);
    for(let k=1;k<=15;k++){next.step();show(next,next.night.t,0,[],1/hz,0);}
    source.stop?.();
    eq(reset.map(a=>a[0]),Array.from({length:16},(_,i)=>i));
    return {stats,views,reset};
  }
  const a=visit(trials[0],false),b=visit(trials[1],true);
  eq(a.views,b.views);eq(a.reset,b.reset);
  for(const key of ['pose','encounter','events','phases','end','axis','worst','frames'])eq(a.stats[key],b.stats[key],key);
  ok(a.stats.track!==b.stats.track);
  const report={base:p.commands,changed:changed.length,pulls,passes:[a.stats,b.stats],reset:a.reset,views:a.views};
  console.log('Matched rays',a.views.length,'reset',a.reset.length,'report',hash(report));return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [action,root,file,...extra]=process.argv.slice(2);
  eq(extra,[]);ok(file&&['write','read'].includes(action));
  const text=JSON.stringify(await paired(root))+'\n';
  if(action==='write')fs.writeFileSync(file,text,{flag:'wx',flush:true});
  eq(fs.realpathSync(file),resolve(file));eq(fs.lstatSync(file).nlink,1);
  eq(fs.readFileSync(file,'utf8'),text);
}
