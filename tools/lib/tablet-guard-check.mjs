// R507. Compare recorded evidence, never patch the older reader's game
// pin. Expect a new entry script and document, not a different museum.
import assert from 'node:assert/strict';
import {hash,sha} from './listener-walk.mjs';
import {assets} from './tablet-motion-read.mjs';
import {control} from './tablet-motion-stand.mjs';
import {plan} from './tablet-motion-live.mjs';
import {feeds,exposures,plane} from './tablet-motion-pixels.mjs';
import {runFor} from './tablet-guard-live.mjs';
import {pins,target} from './tablet-guard-target.mjs';

const eq=assert.deepEqual;
const sorted=a=>a.slice().sort((x,y)=>x.key.localeCompare(y.key));
export function sealed(a,mode){
  const p=pins[mode],v=a.v;
  eq([a.visit,a.obs],p.before,'prior visit '+mode);
  eq([v.commands,v.program],p.inputs);
  eq([v.log.length,v.shots.length,v.cams.length],p.counts);
  assets(v);
}
export function served(v,prior){
  eq(v.summary,target);
  assert.notEqual(v.script,prior.script);
  eq([v.script,v.errors,v.failed,v.blocked],[target.js,[],[],[]]);
  for(const k of ['version','device','iwer','init','query','card','eye','commands'])eq(v[k],prior[k],k);
  eq([v.query.sound,v.eye,v.version,v.device],[0,320,'159.0.8154.6','Meta Quest 3']);
  assert(v.card.includes('SwiftShader'));
  const requests=sorted(v.requests),seen=new Map();
  for(const r of requests){
    const path=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.rejected,r.status],[path,'GET',null,200]);
    assert(Number.isSafeInteger(r.n)&&r.n>0&&/^[a-f0-9]{64}$/.test(r.hash));
    if(seen.has(r.key)){assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(seen.get(r.key),r);}
    seen.set(r.key,r);
  }
  const entry=seen.get(target.asset),doc=seen.get('index.html');
  assert(entry&&doc);
  eq([seen.size,doc.hash,entry.hash],[120,target.html,target.js]);
  const was=prior.summary.asset;
  eq(requests,sorted(prior.requests.map(r=>{
    if(r.key===was)return {...r,url:'/'+target.asset,key:target.asset,hash:target.js,n:entry.n};
    if(r.key==='index.html')return {...r,hash:target.html};
    return r;
  })),'requested resources including repeats');
  seen.delete(target.asset);seen.delete('index.html');
  const other=hash([...seen].sort());
  eq(other,'f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02');
  return {requests:requests.length,other,entry:entry.n,document:doc.n,distinctOther:seen.size};
}
export function samePlan(v,b,mode){
  const {summary,script,requests,log,shots,cams,displays,...rest}=v;
  const {summary:old,script:entry,requests:urls,log:packets,shots:chosen,cams:pics,displays:gl,...fixed}=b;
  eq(rest,fixed,'replay, night, events or final state');
  const p=runFor(mode);
  eq([v.mode,v.query,v.commands,v.program],[mode,p.query,p.commands,sha(p.code)]);
  eq([v.commands,v.program],pins[mode].inputs);
  eq([log.length,shots.length,cams.length],pins[mode].counts);
  eq([displays?.length,v.stop],[gl?.length,null]);
  if(mode==='early'){
    const q=plan(mode);
    eq(log.map(r=>r.controls),q.payload.rows);
    eq(v.beats.length,497);eq(shots.map(s=>s.step),q.payload.marks);
    eq([v.interruption,log.at(-1).game.steps],[null,q.end]);
  }else eq(p.commands,control(mode).commands);
}
// A varying amount of title time is allowed at XR entry. Bind the whole
// visit (including its first title, both sides of the trigger, samples and
// unsampled GL reads) to the same origin. Never align individual frames.
export function origin(v){
  const early=v.mode==='early',r=v.log[early?2:0],base=r.clock-r.game.steps;
  assert(Number.isSafeInteger(base)&&base>=0);
  if(early)eq(v.log.slice(0,3).map(q=>[q.phase,q.controls.n,q.game.steps]),
    [['title',0,0],['title',60,0],['night',0,0]]);
  return base;
}
function at(row,base,k){
  const {clock,...content}=row;
  eq(clock,base+k,'absolute clock not anchored at '+k);return content;
}
export function packet(v,b,i,now,then){
  const r=v.log[i],s=b.log[i],early=v.mode==='early';
  const k=early&&!i?-b.log[1].controls.n:s.game.steps;
  const a=at(r,now,k),p=at(s,then,k);
  eq([r.i,r.game.steps,r.count],[i,s.game.steps,s.count]);
  // Only the very first title sample can precede the asynchronous glove
  // load. Do not permit this exception on a second title or in play.
  const loading=early&&!i&&a.gloves!==p.gloves;
  if(loading){
    eq([a.gloves,p.gloves].sort(),['blocks','gloves']);
    for(const t of [a,p]){
      delete t.gloves;t.fit=structuredClone(t.fit);
      delete t.fit.curls.right;delete t.fit.lowest.left;
    }
  }
  eq(a,p,'controller, gameplay or board packet '+i);
  if(!early)return false;
  const d=at(v.displays[i],now,k),old=at(b.displays[i],then,k);
  if(loading){
    eq(d.eyes.map(e=>[e.eye,e.width,e.height]),[['left',320,320],['right',320,320]]);
    for(const t of [d,old]){delete t.eyes;delete t.unlike;}
  }
  eq(d,old,'display '+i+' body '+k);
  return loading;
}
export function sameState(v,b){
  const now=origin(v),then=origin(b),loading=[];
  for(let i=0;i<v.log.length;i++)if(packet(v,b,i,now,then))loading.push(i);
  for(const [i,s] of b.shots.entries()){
    const {frames,...r}=v.shots[i],{frames:f,...p}=s;
    eq(at(r,now,s.step),at(p,then,s.step),'capture '+s.step);
    eq([r.clock,frames.length],[v.log[s.index].clock,f.length]);
  }
  return {origins:[then,now],loading,glChecks:(v.displays?.length??0)-loading.length};
}
// The hook in the old omission visit stored the incoming canvas and
// switched it off INSIDE onBeforeRender. The product must have switched
// it off BEFORE entry. Neither version can submit it to the security lens.
export function shutters(v,b,ref){
  const steps=feeds(v),removed=[],changed=[];
  eq(steps,ref.cams.map(c=>c.step));eq(steps,b.cams.map(c=>c.step));
  for(const [i,c] of v.cams.entries()){
    const old=b.cams[i],{removed:mesh,prompt,calls,...q}=ref.cams[i];
    eq(c,{...q,prompt:[],calls:[]},'unexpected camera image, prompt or call at '+old.step);
    if(old.calls.length)removed.push(old.step);
    const same=old.hash===c.hash;
    if(!same){assert(old.calls.length&&mesh&&v.mode==='rail');changed.push(c.step);}
    if(v.mode==='rail')eq(!!mesh,!!old.calls.length);
  }
  eq(changed,v.mode==='rail'?[39,112,254]:[]);
  return {steps,removed,changed};
}
export function stereo(run,ref,i,j){
  const s=run.v.shots[i],f=s.frames[j],g=ref.v.shots[i].frames[j];
  eq(f,g,'draw, prompt, paint, eye matrix, probe or image '+s.step+' '+j);
  const rgb=run.pixels[i][j];
  eq(sha(rgb),g.image.rgb);assert(rgb.equals(ref.pixels[i][j]),'raw pair '+s.step+' '+j);
}
function measure(rgb,old,n,d){
  assert(d.drawn&&!d.board,'direct prompt at changed sample');
  return d.eyes.map((e,side)=>{
    const surface=plane(e,d.faces.picture,n);
    let count=0,peak=0,x0=n,y0=n,x1=-1,y1=-1;
    for(let y=0;y<n;y++)for(let x=0,k=3*(2*y+side)*n;x<n;x++,k+=3){
      if(rgb[k]===old[k]&&rgb[k+1]===old[k+1]&&rgb[k+2]===old[k+2])continue;
      assert(surface.inside(x,y),'difference outside the tablet camera');
      for(let c=0;c<3;c++)peak=Math.max(peak,Math.abs(rgb[k+c]-old[k+c]));
      x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);count++;
    }
    assert(count>0&&peak>0);return {count,peak,box:[x0,y0,x1+1,y1+1]};
  });
}
export function pairs(run,base,ref,cam){
  const v=run.v,clock=exposures(v),changes=[],counts={},refreshed=[];
  for(const [i,s] of v.shots.entries()){
    const [a,b]=s.frames;
    if(a.draw.camera!==b.draw.camera)refreshed.push([s.step,v.cams[a.draw.camera]?.step,v.cams[b.draw.camera]?.step]);
    for(const [j,f] of s.frames.entries()){
      const d=f.draw,k=s.step;
      eq(d.camera,clock.get(f.frame));stereo(run,ref,i,j);
      eq([f.frame,d],[base.v.shots[i].frames[j].frame,base.v.shots[i].frames[j].draw]);
      counts[d.mode]=(counts[d.mode]??0)+1;
      const rgb=run.pixels[i][j],old=base.pixels[i][j];
      if(rgb.equals(old))continue;
      const shutter=v.cams[d.camera]?.step;
      assert(cam.changed.includes(shutter)&&['moving','held'].includes(d.mode));
      changes.push({step:k,mode:d.mode,at:shutter,eyes:measure(rgb,old,v.eye,d)});
    }
  }
  const brief=r=>[r.step,r.mode,r.at,...r.eyes.map(e=>e.count)];
  const list=x=>x.map(brief);
  const moving=changes.filter(r=>r.mode==='moving'),held=changes.filter(r=>r.mode==='held');
  return {all:Object.values(counts).reduce((a,b)=>a+b,0),counts,refreshed,changes,
    moving:list(moving),held:list(held)};
}
