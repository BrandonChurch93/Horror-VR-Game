// R601. Separate a tracked turn inside H13 from moving its viewing slot.
// node tools/lib/scaffold-scan.mjs plan
// node tools/lib/scaffold-scan.mjs live NEW_FOLDER
// node tools/lib/scaffold-scan.mjs read FOLDER CONTROL_CROSS_FOLDER
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {args,look,check} from './scaffold-look.mjs';
import {candidate,load,observer,planFor} from './passage-live.mjs';
import {packets,tracking,replay,entry} from './passage-check.mjs';
import {capture,loadCopy,stockIntact,original} from './slat-live.mjs';
import {field,fixed} from './scaffold-field.mjs';
import {engine} from './dock-throw-replay.mjs';
import {run} from './court-crate.mjs';
import {sha,hash} from './listener-walk.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine} from './van-xr-pixels.mjs';

const eq=assert.deepStrictEqual,mid=(look.from+look.to)/2;
export function scan(){
  // The dry replay uses all 120 one-step changes. Sample that same
  // two-second turn every 10 body steps for the much slower stereo test.
  // This tests a pose and obstruction, not animation quality or speed.
  const [mode,p,marks,stop,patrol]=args(),rows=[],timeline=[];
  eq([p.rows.length,p.head.left,p.labels.leaves,patrol],[227,61,3435,3236]);
  for(const {i,k,label} of p.timeline){
    const turning=k>look.from&&k<=look.to;
    if(turning&&(k-look.from)%10)continue;
    const row=p.rows[i];
    timeline.push({i:rows.length,k,label:k===look.from+10?'turns':label});
    rows.push(turning?{...row,n:10}:row);
  }
  eq(rows.length,119);
  const labels={...p.labels,turns:look.from+10};
  const plan=planFor(mode,{...p,labels,timeline,rows,commands:hash(rows)},
    marks.filter(t=>t>=look.from),stop,patrol);
  eq([plan.payload.marks.length,plan.payload.marks.slice(0,4)],[14,[3236,3296,3356,3435]]);
  return plan;
}
export async function dry(){
  const ref=await check(),p=scan(),full=args()[1],{api}=await engine();
  const a=run(api,full),b=run(api,p);
  eq(b.beats,a.beats);eq(b.events,a.events);
  eq([b.steps.length,hash(b.beats),b.summary.result],[3975,ref.rules[0],null]);
  for(const [i,step] of b.steps.entries()){
    if(i>=look.from&&i<look.to&&(i+1-look.from)%10!==0){
      const copy=step.slice();copy[2]=a.steps[i][2];eq(copy,a.steps[i]);
    }else eq(step,a.steps[i]);
  }
  const report={reference:ref.tape,control:ref.cross,commands:p.commands,body:b.summary.body,
    beats:hash(b.beats),events:hash(b.events),rows:p.rows.length,program:sha(observer(p)),
    marks:p.payload.marks,look:p.head,driven:p.timeline.filter(t=>t.k>look.from&&t.k<=look.to).length};
  eq(report.driven,12);console.log('Tracked plan',JSON.stringify(report));
  return {p,report};
}

async function inspect(dir,control){
  const p=scan(),{v,visit,observations}=loadCopy(dir,p),base=load(control,'cross');
  eq(base.visit,'923d72c9ea9a4e90d741d4a0f73f1b31474bd5c50242db69874f10a92fc2179e');
  const a=base.v;
  eq([v.summary,v.script,v.downloaded,v.query,v.version,v.card,v.beats],
    [a.summary,a.script,original,a.query,a.version,a.card,a.beats]);
  const files=v=>v.requests.map(x=>JSON.stringify(x)).sort();eq(files(v),files(a));
  const timing=packets(v,p),sight=tracking(v,p),grips=rawGrips(v,p),pull=entry(v,p);
  eq(pull,entry(a,base.plan));
  const {api}=await engine(),path=replay(v,p,run(api,p));
  const shots=await examine(v,dir,'statue'),env=await fixed(v);
  let common=0;
  for(const q of a.log){
    const r=v.log.find(o=>o.game.steps===q.game.steps&&(q.game.steps>0||o.i===q.i));
    assert(r);
    if(q.game.steps<=look.from){eq(r.controls,q.controls);eq(r.game,q.game);}
    else{
      const {n,head,...nonHead}=r.controls;
      eq({...nonHead,n:q.controls.n,head:q.controls.head},q.controls);
      assert(n===q.controls.n||n===10&&q.game.steps<=look.to);
      const g=r.game;eq([g.x,g.z,g.steps,g.phase],[q.game.x,q.game.z,q.game.steps,q.game.phase]);
    }
    // The two title samples precede creation of the guard. Do not
    // silently excuse a missing player at any step of the night.
    eq([r.phase,!!r.player,!!q.player],[q.phase,q.phase==='night',q.phase==='night']);
    eq([r.player?.hidden,r.actors,r.torch.on,r.tabletState,r.t,r.pulses],
       [q.player?.hidden,q.actors,q.torch.on,q.tabletState,q.t,q.pulses]);
    common++;
  }
  eq(common,109);
  const yaw=k=>v.log.find(o=>o.game.steps===k).head.yaw;
  const baseline=yaw(look.from),turn=[look.from,mid,look.to,3975].map(k=>[k,yaw(k)-baseline]);
  for(const [j,angle] of [0,30.5,61,61].entries())assert(Math.abs(turn[j][1]-angle)<.0001);
  const rows=[];
  for(const s of v.shots.filter(o=>o.step>=p.labels.leaves)){
    const row=await field(v,dir,s,env);
    const prior=a.shots.find(x=>x.step===s.step);
    const now=v.log[s.index],then=a.log[prior.index];
    eq([now.t,now.figures[0].at,now.hide,now.rig],[then.t,then.figures[0].at,then.hide,then.rig]);
    const q=shots.find(f=>f.step===s.step);
    eq(row.eyes.map(f=>[f.projected,f.high.reduce((a,t)=>a+t),f.pass]),
      q.eyes.map(f=>[f.projected,f.headStrong,f.grid.clears]));
    rows.push(row);console.log('Turning',JSON.stringify(row));
  }
  eq(rows.length,11);
  const report={visit,observations,control:base.visit,commands:p.commands,program:v.program,
    manifest:v.summary.manifest,requests:v.requests.length,common,turn,pull,timing,sight,grips,path,
    both:rows.filter(r=>r.both).map(r=>r.t),result:hash(rows),drawings:hash(shots)};
  stockIntact();console.log('Tracked visit',JSON.stringify(report));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,control,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='live'){
    assert(dir&&!control);const p=scan(),stock=await candidate();
    await capture(p,dir,stock);
    console.log('Original responses',network(loadCopy(dir,p).v,stock));
  }else if(op==='read'){
    assert(dir&&control);await inspect(dir,control);
  }else{eq([op,dir,control],['plan',undefined,undefined]);await dry();}
}
