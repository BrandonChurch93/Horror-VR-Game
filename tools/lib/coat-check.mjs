// R651. Check the input tape twice: against the game modules for each
// build, then against the controller and rules trace in the actual page.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {observe} from './valve-glance-check.mjs';
import {engine} from './dock-throw-replay.mjs';
import {gl} from './xr-edge-pair.mjs';
import {hash,sha,map,per,hz,rules} from './listener-walk.mjs';
import {game} from './coat-id.mjs';
import {game as previous} from './rail-stride-id.mjs';
import {simulate} from './coat-replay.mjs';
import {route,points} from './coat-route.mjs';
import {base,order,schedule,controls,managed} from './coat-live.mjs';
const eq=assert.deepStrictEqual,clean=x=>JSON.parse(JSON.stringify(x));
const near=(x,y,bound,why)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=bound,why+': '+x+' / '+y);
const point=(a,b,d,why)=>{eq(a?.length,b?.length,why);a?.forEach((x,i)=>near(x,b[i],d,why+' '+i));};
const closures={
  621:[1,3,9,11,13,17,19],
  666:[1,3,11,13,17,19,21],
  1180:[1,3,5,11,13,17,19]
};
const wakes=[['listener',30],['statue',270],['lamp',510]];
function layout(seed){
  const shut=closures[seed].map(n=>'H'+n);
  const open=map.hides.map(h=>h.code).filter(s=>!shut.includes(s));
  eq(open.length,16);return {open,shut};
}
const anchor=id=>id===game?'coat':'gap';
const axis=(id,p)=>id===game||p.hand==='right'?1:-1;
const changes=a=>a.flatMap((q,i)=>i&&q.mode!==a[i-1].mode?[[q.step,q.t,q.mode]]:[]);
export function outcome(v,p,id){
  const {summary:s,frames,beats}=v,{seed}=p.query;
  const original=id===previous,empty=seed===666,patrol=seed===621,correct=p.target===anchor(id);
  const allowed=!empty&&correct,wrong=['retry','miss'].includes(p.attempt);
  const took=allowed&&!wrong,canSlide=allowed&&p.attempt!=='miss'&&p.sign===axis(id,p);
  const use=canSlide&&['retry','full'].includes(p.attempt);
  const last=frames.at(-1),f=k=>frames.find(a=>a.label===k),c=f('close'),end=last.k;
  const label=[id.slice(0,7),seed,p.hand,p.stand,p.target,p.sign,p.attempt,p.delay].join('/');
  eq([s.hides,s.wakes],[layout(seed),wakes],label);
  eq([c.focus,c.phase,c.pulses,c.cur?.held??false],['H21','free',0,took],label);
  point([c.x,c.z],p.stand==='entry'?[32.4,35+5/6]:[32+8/15,35+5/6-.2],1e-6,label);
  if(empty)eq([c.cur,c.bar,c.panel],[null,null,null],label);
  else{
    eq([c.cur.code,c.cur.open,c.cur.rest,c.cur.way,c.cur.need,c.cur.given],
      ['H21',true,points[anchor(id)],[0,0,axis(id,p)],.2,true],label);
    if(wrong)eq(f('recover3').cur.held,false,label);
    if(p.attempt==='retry')eq(f('fresh').cur.held,allowed,label);
    if(p.attempt!=='still'){
      const a=f('draw199');eq(a.pulses,0,label);
      near(a.cur.d,canSlide?.199:0,1e-6,label+' travel');
    }
  }
  const enter=use?Math.ceil(p.labels.draw205/per)*per+1:null;
  const expected=use?[[enter,(enter-1)/hz,'entering']]:[];
  if(use&&patrol&&end>=enter+75)expected.push([enter+75,(enter-1+75)/hz,'hidden']);
  eq(s.uses,use?[[p.labels.draw205,'free']]:[],label);
  eq([s.changes,last.pulses],[expected,+use],label);
  // Only the two R652 software release probes stop at the first
  // stationary frame. The full programs must still reach contact.
  const resetOnly=p.caught===false&&['releaseLeft','releaseRight'].includes(p.mode);
  if(resetOnly){
    const at=p.mode==='releaseLeft'?2702:2707;
    eq([seed,p.attempt,p.labels.draw199+24,p.last,p.timeline.at(-1).k],[1180,'short',at,at,at],label);
    eq([end,v.publicResult,last.phase],[at,null,'free'],label);
  }else eq([end,v.publicResult?.caughtBy??null],[patrol?p.timeline.at(-1).k:empty?2701:2716,patrol?null:'listener'],label);
  const modes=changes(beats);
  eq(modes,[[1800,30,'patrol'],...patrol?[]:[[2370,39.5,'hunt']],...seed===1180&&!resetOnly?[[2715,45.25,'search']]:[]],label);
  const fault=beats.find(b=>b.jobs.length);
  eq(fault?.jobs??[],empty?[['J4',-1]]:patrol?[['J2',-1]]:[],label);
  return {original,seed,hand:p.hand,stand:p.stand,target:p.target,sign:p.sign,attempt:p.attempt,
    delay:p.delay,first:took,pulses:last.pulses,use:s.uses[0]?.[0]??null,entered:enter,terminal:last.phase,
    end:s.t,fault:fault?[fault.t,...fault.jobs]:null,modes,body:s.body,rules:s.rules,events:hash(v.events)};
}

async function matrix(){
  const e=await engine(),rows=[],suite=[];
  for(const seed of [621,1180])for(const hand of ['left','right'])for(const stand of ['entry','near'])
    for(const target of ['gap','coat'])for(const sign of [-1,1]){
      const p=route({seed,hand,stand,target,sign,finish:2910});
      for(const id of [previous,game])rows.push(outcome(await simulate(e,p,id),p,id));
    }
  for(const hand of ['left','right'])for(const id of [previous,game]){
    for(const attempt of ['miss','short','retry','still','late']){
      const p=route({seed:1180,hand,stand:hand==='right'?'near':'entry',target:anchor(id),
        sign:axis(id,{hand}),attempt:attempt==='late'?'full':attempt,delay:attempt==='late'?30:0});
      // A near approach takes five steps more. Only test late entry if
      // the tracked hand has time to complete the motion before contact.
      if(p.labels.draw205>2716)continue;
      const v=await simulate(e,p,id);
      suite.push(outcome(v,p,id));
    }
    for(const target of ['gap','coat']){
      const p=route({seed:666,hand,target,sign:axis(id,{hand})});
      suite.push(outcome(await simulate(e,p,id),p,id));
    }
  }
  const programs=[];
  for(const m of order.filter(m=>!controls.includes(m))){
    const p=managed(m),id=base(m)===m?game:previous,v=await simulate(e,p,id);
    const a=outcome(v,p,id);programs.push([m,a]);
    eq([v.frames.length+2,v.summary.steps],[p.rows.length,p.last],m);
    console.log('Replayed',m,p.query.seed,a.first,a.use,a.entered,a.terminal,a.end,a.fault);
  }
  eq([rows.length,rows.filter(q=>q.pulses).length,rows.filter(q=>q.first).length],[64,16,32]);
  console.log('Matrix',rows.length,hash(rows),'extras',suite.length,hash(suite),'programs',programs.length,hash(programs));
}

export async function replay(v,p,e,expected){
  return trace(v,p,expected,await simulate(e,p,expected.game),expected.game);
}

// R652 keeps R651's grab point and slide sign on both builds. Check the
// real package identity separately from the grip model it implements.
export function trace(v,p,expected,ref,id){
  assert([game,previous].includes(id));
  const stats=observe(v,p,expected),seed=p.query.seed;
  const out=outcome(ref,p,id),last=v.log.at(-1);
  const awake=a=>a.creatures.map(c=>[c.id,c.wakeAt]).sort((a,b)=>a[1]-b[1]);
  eq([v.first.hides,v.final.hides,awake(v.first),awake(v.final)],[layout(seed),layout(seed),wakes,wakes]);
  eq([ref.publicResult,ref.summary.t,ref.summary.steps,ref.frames.length],
    [last.result,last.t,last.game.steps,p.rows.length-2]); // The night stops at contact. R653 measures the catch separately.
  eq([v.beats.length,ref.beats.length],[Math.ceil(last.game.steps/per),v.beats.length]);
  for(const [i,b] of v.beats.entries()){
    const {t,mode,at,guard,hidden,entering,dist,heard}=b.witness;
    const {step,rule,phase,input,sounds,events,jobs}=b;
    const name=p.mode+' callback '+i;
    eq([step,t,b.awake],[i*per,i*rules.dt,t>=30?['listener']:[]],name);
    const a=clean({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,events,sounds,input,jobs});
    const target=ref.beats[i];
    for(const k of ['fx','fy','fup']){
      if(Object.is(a.input[k],target.input[k]))continue;
      near(a.input[k],target.input[k],3e-11,name+' '+k);a.input[k]=target.input[k];
    }
    eq(a,target,name);
    eq(b.progress,jobs.map(([code])=>[code,0]),name);
  }
  for(const a of ref.frames){
    const r=v.log[a.i],g=r.game,name=p.mode+' pose '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],name);
    point([g.yaw,g.pitch],[a.yaw*180/Math.PI,a.pitch*180/Math.PI],3e-5,name);
    point([g.x,g.z],[a.x,a.z],1e-7,name);
    eq([r.grip,r.absent,r.pulses],[points[anchor(id)],seed===666,a.pulses],name);
    eq(r.alerts.map(j=>[j.code,j.fixedAt]),ref.beats.findLast(b=>b.step<a.k)?.jobs??[],name);
    if(a.k<2640||r.phase!=='night')continue;
    eq([r.coats.code,r.coats.cover],['H21','coats'],name);
    eq([r.last,r.near,g.prompt],[a.last,a.near,a.prompt],name);
    if(g.phase==='free'&&g.focus?.kind==='hide'&&g.focus.i===20){
      eq(r.coats.drawn.length,seed===666?0:r.coats.pieces,name);
      if(seed===666)eq([r.cur,r.bar,r.edge,r.panel],[null,null,null,null],name);
      else assert(r.coats.pieces>0);
    }
    if(!a.cur)eq(r.cur,null,name);
    else{
      const {d,handle,...actual}=r.cur,{d:value,handle:at,...wanted}=a.cur;
      eq(actual,wanted,name);near(d,value,1e-6,name);point(handle,at,1e-6,name);
    }
    point(r.bar,a.bar,1e-6,name);
  }
  const by=key=>v.log.find(r=>r.game.steps===p.labels[key]);
  const close=by('close'),on=p.aim,attempt=['miss','retry'].includes(p.attempt);
  const at=on.map((x,i)=>i===0&&attempt?x-.15:x);
  point(close.hand,at,1e-6,p.mode+' reach');
  if(attempt)point(by('recover3').hand,on,1e-6,p.mode+' recover');
  if(p.attempt==='retry')point(by('fresh').hand,on,1e-6,p.mode+' retry');
  const stop=by(p.attempt==='short'?'draw199':'draw205');
  const dz=stop.hand[2]-on[2];
  near(dz,p.sign*(p.attempt==='short'?.199:.205),1e-6,p.mode+' slide');
  eq(v.log.filter(q=>q.game.steps>=2640&&q.intent.use).map(q=>q.game.steps),out.use?[out.use]:[],p.mode);
  const distance=r=>Math.hypot(...r.hand.map((x,i)=>x-[r.head.x,r.head.y,r.head.z][i]));
  return {...stats,callbacks:v.beats.length,...out,travel:dz,eyeToGrip:distance(close),eyeToEnd:distance(stop)};
}

export async function software(roots,cases,plan=schedule,check=replay){
  const e=await engine(),all=[];
  for(const [dir,summary] of roots)for(const job of cases){
    const [m,...marks]=job.split(':'),p=plan(m,{marks:marks.map(Number)});
    const get=f=>read(join(dir,m+'-'+f)),zip=get('visit.json.gz'),v=JSON.parse(gunzipSync(zip));
    assert(v.card.includes('SwiftShader'));eq(v.summary,summary);
    const record=await check(v,p,e,summary);
    for(const s of v.shots){
      const buf=get((s.step+(s.age??0))+'.png'),f=s.frames[0],n=p.eye;eq(sha(buf),f.png);
      const {data,info}=await sharp(buf).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[n*2,n,3]);eq(f.gl,[0,1].map(j=>gl(data,n,j)));
    }
    all.push([m,sha(zip),record]);
    console.log('Software',m,summary.game,JSON.stringify(record));
  }
  console.log('Software checks',all.length,hash(all));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await matrix();
