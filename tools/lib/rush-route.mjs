// R729. Account for all new display numbers. Compare the two full visits
// on the same tape, and the installed version against its last recording.
// node tools/lib/rush-route.mjs [out/work/rush576]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {prefix} from './clasp-check.mjs';
import {before,first,ends} from './clasp-live.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {schedule as earlier} from './ledge-live.mjs';
import {current as recorded} from './ledge-build.mjs';
import {schedule,added} from './rush-live.mjs';
import {ages,contact,visit} from './rush-replay.mjs';
import {current,installed,candidate,baseline} from './rush-build.mjs';
import {folder,pair} from './rush-run.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,mode='run',context={seed:7,count:first,tape:before};
export const times=[...ages,...added].sort((a,b)=>a-b);
const local=r=>r.night===1&&r.phase==='caught'&&!r.caught.black;
export const samples=run=>new Map(run.observations.filter(({r})=>local(r)).map(q=>[q.s.age??0,q]));
function same(a,b,label){
  if(hash(a)===hash(b))return;
  const keys=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));
  assert.fail(label+' changed: '+keys.join(', '));
}
function shared(x,y,extra=[]){
  eq(Object.keys(x),Object.keys(y));
  const varied=['summary','script','requests','log','shots',...extra];
  for(const k of Object.keys(y))if(!varied.includes(k))eq(hash(y[k]),hash(x[k]),k);
  eq(prefix(x),prefix(y));
}
function restored({s,b,r}){
  eq([r.i,r.count,r.game.steps],[s.index,s.frames[0].frame,s.step]);
  eq(s.frames.map(f=>f.mode),Object.keys(b));
  for(const f of s.frames)eq(sha(b[f.mode]),f.rgb);
  if(b.held)assert(b.live.equals(b.held)&&b.live.equals(b.again));
  if(r.caught?.black)assert(!b.live.some(Boolean));
}

// Check the actual timestamps in the stationary grip history. Splitting
// a six-step idle packet changes the oldest sample retained by input.js.
// No hand movement, release velocity or throw is permitted in that window.
function stillGrip(log,i){
  const r=log[i];let j=i;
  while(j>0&&(r.clock-log[j].clock)/hz<XR.swing.over){
    const prev=log[j-1];
    assert((log[j].clock-prev.clock)/hz<=XR.swing.late+1e-6);
    eq(prev.controls.left,r.controls.left);
    j--;
  }
  const span=r.clock-log[j].clock;
  eq([r.swing,r.throw],[{v:[0,0,0],far:0,speed:0,over:r.swing.over},null]);
  assert(Math.abs(r.swing.over-span/hz)<1e-12);
  return span;
}

// The image and simulation must be exact. Check the rate of the fade
// independently: splitting the subtraction can affect the last bit.
function continuity(prev,stock,p){
  const a=prev.v,b=stock.v,old=earlier(mode);
  eq(sha(JSON.stringify(a)+'\n'),visit);
  shared(a,b,['program','commands']);
  const original=displays(a,old,recorded,context),now=displays(b,p,installed,context);
  const n=added.length,firstSplit=a.shots.find(s=>s.age===12).index;
  eq(now,{...original,packets:original.packets+n,shots:original.shots+n,frames:original.frames+4*n});
  const end=ending(b,p,{seed:7});
  eq({...end,panels:end.panels.filter(([age])=>!added.includes(age))},ending(a,old,{seed:7}));
  const positions=stock.observations.filter(({s})=>added.includes(s.age));
  eq(positions.map(t=>t.s.index),added.map((_,i)=>firstSplit+i));
  const gripTicks=[stillGrip(a.log,firstSplit),...Array.from({length:n+1},(_,i)=>stillGrip(b.log,firstSplit+i))];
  eq(gripTicks,[6,6,7,8,4,4,4]);
  const fade=XR.dark.cut*hz;eq(fade,18);
  let maxCutDelta=0;
  for(const r of a.log){
    const delta=r.i<firstSplit?0:n;
    const row={...r,i:r.i+delta,count:r.count+4*delta};
    if(r.i===firstSplit){
      eq([r.controls.n,r.catch.steps],[6,12]);row.controls={...r.controls,n:1};
      row.swing={...r.swing,over:b.log[row.i].swing.over};
    }
    const t=b.log[row.i];
    if(local(r)){
      for(const z of [r,t]){
        const d=Math.max(0,1-(z.catch.steps+1)/fade);
        assert(Math.abs(z.veil.cut-d)<1e-12);
        eq(z.veil,{dark:z.veil.cut,edge:0,cut:z.veil.cut});
      }
      maxCutDelta=Math.max(maxCutDelta,Math.abs(t.veil.cut-r.veil.cut));
      row.veil=t.veil;
    }
    same(row,t,'previous packet '+r.i);
  }
  let images=0;
  const all=new Map(stock.observations.map(t=>[t.s.index,t]));
  for(const {s,b:rgb} of prev.observations){
    const delta=s.index<firstSplit?0:n;
    const q=all.get(s.index+delta);assert(q);
    const expected={...s,index:s.index+delta,frames:s.frames.map(f=>({...f,frame:f.frame+4*delta}))};
    same(q.s,expected,'previous view '+s.index);
    for(const f of s.frames){
      assert(q.b[f.mode].equals(rgb[f.mode]),'previous pixels '+s.index+' '+f.mode);
      images++;
    }
  }
  eq(images,original.frames);
  return {original,now,images,maxCutDelta,gripTicks,end};
}

function swap(stock,open,p,control){
  const a=stock.v,b=open.v;
  shared(a,b);eq(displays(b,p,current,context),control.now);
  eq(ending(b,p,{seed:7}),control.end);
  // Includes every raw HMD and controller sample, both eyes, draw
  // counters, grip states, prompts, contacts, flashlight and head pose.
  for(const [i,r] of a.log.entries())same(r,b.log[i],'trial packet '+i);
  eq(hash(a.log),hash(b.log));
  let matched=0,outside=0,changed=0;
  const cuts=[],affected=[],fixed=[],changedAt=[];
  for(const [i,q] of stock.observations.entries()){
    const o=open.observations[i];restored(q);restored(o);
    const {frames,...fields}=q.s,{frames:newFrames,...newFields}=o.s;
    const at='view '+q.s.index;
    same(fields,newFields,at);
    const visible=local(q.r);
    if(!visible){
      same(o.s,q.s,at+' outside the catch');fixed.push(q.s.index);
      if(q.r.caught?.black)cuts.push(q.s.age);
    }else affected.push(q.r.catch.steps);
    for(const [j,f] of frames.entries()){
      const t=newFrames[j];
      eq([t.mode,t.frame,t.draws],[f.mode,f.frame,f.draws],at);
      const equal=q.b[f.mode].equals(o.b[f.mode]);
      if(!visible){assert(equal,at+' '+f.mode);outside++;}
      if(equal)matched++;else{assert(visible);changed++;if(!j)changedAt.push(q.r.catch.steps);}
    }
  }
  eq([matched+changed,affected,cuts],[control.now.frames,times,[85,145,179]]);
  const grip=b.log.filter(r=>r.cur?.code==='H17'&&r.cur.held&&r.intent.use);
  eq(grip.map(r=>[r.game.steps,r.light,r.controls.left.buttons[1]]),[[38438,'right',1]]);
  const offers=b.log.filter(r=>r.edge?.code==='H17'&&r.board);
  eq(offers[0].game.steps,ends.run.offer);
  eq([b.interruption.step,b.interruption.result.caughtBy,b.interruption.result.jobsFixed],[contact,'listener',3]);
  return {log:hash(b.log),beats:hash(b.beats),cameras:hash(b.cameras),prefix:hash(prefix(b)),
    requests:grip.map(r=>r.game.steps),offers:offers.length,matched,changed,outside,fixed,affected,cuts,changedAt};
}

export async function verify(data,rebuild=false){
  const {prev,stock,open}=data,p=schedule(mode);
  const control=continuity(prev,stock,p),scope=swap(stock,open,p,control);
  const evidence={control,scope,program:p.program,commands:p.commands,source:visit,renderer:stock.v.card,
    version:stock.v.version,pair:hash([stock.store,open.store]),stock:stock.store,open:open.store};
  if(rebuild){
    for(const [run,build] of [[stock,baseline],[open,candidate]]){
      const site=await build();
      try{console.log('Network',run.v.summary.manifest,JSON.stringify(network(run.v,site)));}
      finally{site.site.clean();}
    }
  }
  return evidence;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);assert(process.argv.length<=3);
  const proof=await verify(await pair(process.argv[2]??folder),true);
  console.log('Route',hash(proof),JSON.stringify(proof));
}
