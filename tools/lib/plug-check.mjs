// Lead 960, R454. Never use the game's internal estimate of a pull to
// award progress in this reader. Reconstruct position from the measured
// grip and the cupboard dimensions; predict all rules callbacks separately.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {sha,digest} from './locker-night.mjs';
import {walker} from './shelter-route.mjs';
import {reading} from './fault-route.mjs';
import {sequence} from './plug-path.mjs';
import {swing} from './arc-path.mjs';
import {arcWork,arcContact} from './arc-check.mjs';
import {signalled,pulled} from './comfort-release.mjs';
import {replies,timeline,samePose} from './mist-check.mjs';
import {decode} from './mist-save.mjs';
import {courtSHA,verifyWood,support} from './pa-wood.mjs';
import {gl} from './xr-edge-pair.mjs';
import {project} from './case-meter.mjs';

const eq=assert.deepEqual,near=(a,b,t=1e-6)=>assert(Number.isFinite(a)&&Math.abs(a-b)<t,a+' vs '+b);
const same=(a,b)=>{eq(a.length,3);eq(b.length,3);a.forEach((x,i)=>near(x,b[i]));};
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const arc=f=>[.48+.25*Math.sin(f*Math.PI/2),1.55,37.05-.25*Math.cos(f*Math.PI/2)];
const socket=mm=>[.43+mm/1000,1.55,36.95];
const opening=[2745,2760,2775,2790];  // steps completed BEFORE the rules callback
const pay={
  late:{old:[2820,2835,2850,2865],now:[2955,2970,2985,3000]},
  // Once the first 30 mm are paid, returning to them adds nothing.
  // Out2, out3 and out4 reach 60, 90, 120 mm. The last callback
  // consumes the out4 input on the very next body step (3076).
  snap:{old:[2805,2880,2895,2910],now:[2805,3045,3060,3075]}
};

// Replay the exact run from the desk with the expected use signal at
// every rule tick. The body, AI, sounds and light don't have to be
// inferred from the photos. The observer is not allowed to supply "use".
export function reference(plan,test){
  const {m,row,commands}=plan,{s,b,step}=walker(m,row.seed),trace=[];
  const hinge=test==='arc',before=plan.release===(hinge?pulled:signalled);
  const counts=hinge?arcWork(before):[...opening,...pay[test][before?'old':'now']];
  const end=hinge?3299:test==='late'?3063:3135;
  s.onStep(()=>trace.push(reading(s)));
  for(const c of commands.slice(0,row.shots.ready))step({...c,screen:c.tablet});
  eq(b.steps,2714);eq(b.focus.o.code,'J9');
  timeline(trace,plan.trace);
  // session.step consumes the LAST completed input at a rules tick
  // before reading the next input. Use only the one input just before
  // each predicted callback, and prove what the rules actually paid.
  while(b.steps<end)step({use:counts.includes(b.steps+1)});
  let prior=0;
  const observed=trace.flatMap(([k,,,,,,[j]])=>{
    if(!j||j.worked===prior)return [];
    eq(j.worked-prior,.25);prior=j.worked;
    return [k];
  });
  eq(observed,counts);
  eq(s.story.filter(x=>x.job).map(x=>[x.type,x.job]),[['break','J9'],['fixed','J9']]);
  eq(trace.at(-1)[6][0].worked,2);
  return {trace,end,counts,before,rate:m.xr.fix.lead/m.hz};
}

export function controller(a,ref,{sampleBlink=false}={}){
  const {history:h,hand,path,test,entry}=a,{end,trace,before}=ref;
  const snap=test==='snap',light=hand==='left'?'right':'left';
  eq([h.moves,h.keys,entry.device,entry.from,entry.to],[2664,[],'Meta Quest 3',2664,2684]);
  // Only the additional dim frame of the visibility run splits the
  // 30-step interval. Both paths end before the first hand input.
  if(sampleBlink)eq(test,'arc');
  eq(h.poses.map(q=>q.slice(0,2)),[[2664,0],[2684,20],
    ...sampleBlink?[[2699,15],[2714,15]]:[[2714,30]]]);
  for(const pose of h.poses)eq(pose.slice(2),[entry.pose.x,entry.pose.z,entry.pose.yaw,entry.pose.pitch,true]);
  eq(digest(path),'9a959d281ffe43654dea4655b36d9b9eafd07fe4460e1dbaee8ce96e26b2dfb5');
  eq(path.map(x=>[x.kind,x.points.length]),[['leaf',17],['slide',17]]);
  near(path[0].length,Math.PI/8);near(path[1].length,.12);
  for(let i=0;i<=16;i++){
    same(path[0].points[i],arc(i/16));same(path[1].points[i],socket(i*7.5));
  }
  const hinge=test==='arc';
  eq(a.inputs,hinge?swing():sequence(test));
  const all=h.hand,observed={};
  eq(all.slice(0,3).map(s=>[s.tag,s.k,s.n,s.asked]),[
    ['calibrate',2715,1,null],['calibrate',2716,1,null],['align',2731,15,null]]);
  eq(all.length,3+a.inputs.length);
  let k=2714,error=0,drawn=0;
  for(const [i,x] of all.entries()){
    const {tag,worked:w}=x;
    const u=a.inputs[i-3];
    k+=x.n;eq(x.k,k);
    eq([x.hand,x.light,x.real,x.adopted,x.drawn,x.kinds,x.shown],
      [hand,light,false,false,true,['leaf','slide'],[]]);
    samePose(x.body,[.95,36.85]);eq(x.body,[entry.pose.x,entry.pose.z]);
    eq(x.lightAt,all[0].lightAt);
    for(const v of [x.xyz,x.grip,x.lightAt])assert(v.length===3&&v.every(Number.isFinite));
    const beat=trace[Math.ceil(k/15)-1],job=beat[6][0],done=w===2;
    eq([x.t,w,x.fixed,x.turn],[beat[1],job.worked,job.fixedAt,done?-1:w<1?0:1],tag);
    // Work advances in quarters; geometry follows after a short delay.
    // In particular the first five-step snap should not jump 30 mm.
    drawn=Math.min(w,drawn+x.n*ref.rate);
    const turn=Math.min(1,drawn),length=Math.max(0,drawn-1);
    samePose(x.travel,[turn,length]);
    same(x.at[0],arc(turn));same(x.at[1],socket(120*length));
    if(!u){eq([x.grab,x.held,x.use],[false,[false,false],false]);continue;}
    eq([tag,x.n,x.grab],[u.tag,u.steps,u.down]);
    const leaf=u.part==='leaf',at=leaf?arc(u.mm):socket(u.mm);
    if(u.rise)at[1]+=u.rise/1000;
    same(x.asked,at);same(x.grip,at);error=Math.max(error,1000*dist(x.grip,at));
    const miss=hinge&&(['miss','pass'].includes(tag)||(before&&tag==='swing4'));
    eq(x.held,[u.down&&leaf&&!miss,u.down&&!leaf&&!done],tag+' held');
    if(!u.down||done)eq(x.use,false,tag);
    assert(!Object.hasOwn(observed,tag));observed[tag]=x;
  }
  eq(k,end);
  if(hinge)return arcContact(observed,ref,all.length,error);
  const q=observed,start=snap?q.again:q.grip;
  eq([q.door.worked,q.swing4.worked,q.open.worked,q.open.held],[0,1,1,[false,false]]);
  if(snap){
    eq([q.quick3.k-q.grip.k,q.free.k-q.quick3.k,q.pause.k-q.free.k],[15,1,60]);
    eq([q.quick3.worked,q.free.worked,q.pause.worked,q.again.worked],Array(4).fill(1.25));
    eq([q.free.grip,q.pause.grip,q.again.grip],[q.quick3.grip,q.quick3.grip,q.quick3.grip]);
    eq(q.back.worked,q.park.worked);
  }else{
    eq(q.grip.grip,q.reach.grip);eq(q.grip.worked,1);
    eq(q.again.grip,q.back.grip);
  }
  for(const [i,x] of [q.second,q.park].entries()){
    eq([x.k-start.k,x.xyz,x.grip,x.grab],[60*(i+1),start.xyz,start.grip,true]);
    eq(x.worked,before?2:start.worked);
    if(!before)eq([x.use,x.held],[false,[false,true]]);
  }
  if(snap&&!before)eq([q.out1.worked,q.out2.worked,q.out3.worked],[1.25,1.25,1.5]);
  eq([q.out4.worked,q.end.worked,q.release.worked],[snap&&!before?1.75:2,2,2]);
  return {observed,stats:{samples:all.length,errorMM:error,still:[start.k,q.park.k],
    mm:snap?120:100,heldAt:start.worked,parked:q.park.worked,unearned:q.park.worked-start.worked,
    paid:ref.counts,finished:q.release.fixed,release:q.release.k,realCupboardParts:false}};
}

export function rules(a,ref){
  const rows=a.history.steps;
  eq(rows.length,Math.ceil(ref.end/15));
  const units=timeline(rows,ref.trace);
  const events=rows.flatMap(([k,t,,,,,,,,,,sounds])=>sounds.filter(
    s=>['fixing','fault fixed'].includes(s.what)).map(s=>[k,t,s.job,s.what]));
  eq(events,ref.counts.map((k,i)=>[k,k/60,'J9',i===7?'fault fixed':'fixing']));
  return {units,trace:digest(rows),rules:rows.length,events};
}

export async function visit(dir,plan,hand,test,ref){
  const bytes=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(bytes,{maxOutputLength:8e6}));
  const {history:h,frames,release}=a;
  eq([a.hand,a.test,a.row,a.commands,a.size],[hand,test,plan.row,plan.row.stats.commands,{width:1280,height:640}]);
  eq([release,a.served,a.errors,a.title],[plan.release,plan.release.js,[],[true,'statue',true,0]]);
  eq(a.query,{mode:'live',tier:'quest',seed:54,sound:0,...(hand==='right'?{xrlight:'left'}:{})});
  eq(a.device,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(a.version&&a.card);replies(a.requests,plan);
  eq(a.requests.filter(v=>v.key==='rooms/sculpture.glb').map(v=>v.hash),[courtSHA]);
  const {observed,stats}=controller(a,ref),work=rules(a,ref);
  const wood=verifyWood(a,plan.wood),first=frames[0].state;
  const backing=support(first.piece.matrix,plan.wood.triangles);
  eq(frames.map(f=>f.tag),a.inputs.filter(x=>x.photo).map(x=>x.tag));
  const keys=Object.keys(a.files),cache=new Map(),pixels={},rows={},signals={};
  eq(readdirSync(dir).sort(),['session.json.gz',...keys.map(k=>a.files[k].path)].sort());
  eq([...new Set(frames.map(f=>f.raw))].sort(),keys.sort());
  samePose(first.pose,[.95,36.85,1.63321513679,-.08710860577,1.62]);
  let lastFrame=0;
  for(const f of frames){
    const {tag,state:s,raw,eyes}=f,q=s.piece;
    const {n,xyz,asked,lightAt,body,fixed,tag:name,...xr}=observed[tag];
    eq(s.xr,xr,tag+' controller');
    const p=await decode(dir,a.files,raw,cache);
    eq([f.width,f.height,a.files[raw].width,a.files[raw].height],[1280,640,1280,640]);
    assert(/^[0-9a-f]{64}$/.test(f.png));
    const rule=Math.ceil(s.k/15),beat=h.steps[rule-1];
    eq([s.k,s.t,s.rule,s.lit,s.fx,[s.job]],[xr.k,beat[1],rule,beat[9],beat[7],beat[6]],tag);
    eq([s.room,s.tablet,s.torch,s.beam[0],s.views.length],['sculpture',false,true,true,2]);
    eq([s.job.code,s.job.brokeAt,s.job.secs],['J9',29,2]);
    const done=s.job.fixedAt>=0,colour=done?'#30d060':s.t*2%1<.5?'#ff2a1a':'#400000';
    eq(q.colour,colour);eq(s.fx.pa,!done);
    const msg=plan.row.prompt.replace('E, held: ','').replace('2.0 s',(2-s.job.worked).toFixed(1)+' s');
    eq(s.message,done?'':msg,tag);
    eq([q.grips,q.actual,q.glow,q.lamp],[[],[null,null,null],1,[null,[0,-50,0],0,null]]);
    eq(q.marks,[{index:q.index,matrix:q.matrix,glow:q.glow}]);eq(q.marks,first.piece.marks);
    samePose(q.matrix,[0,0,-.12,0,0,.05,0,0,.012,0,0,0,.427,1.83,36.742,1]);
    eq(f.gl,[gl(p,640,0),gl(p,640,1)]);
    eq([eyes.step,eyes.views,eyes.beam,eyes.settings,eyes.head],[s.k,2,true,xr.light,a.entry.pose]);
    assert(eyes.frame>lastFrame&&eyes.head.eyesApart>0);lastFrame=eyes.frame;
    assert(f.gl.every(v=>v.lit>0&&v.mean>0)&&s.calls<195);
    eq(s.views.map(v=>v.viewport),[[0,0,640,640],[640,0,640,640]]);
    assert.notDeepEqual(s.views[0].world,s.views[1].world);
    eq(s.views,first.views);eq(s.pose,first.pose);
    if(['open','park','end','release'].includes(tag)){
      signals[tag]=[0,1].map(e=>{
        const {clear,strongRed,strongGreen,redLed}=project(f,e,h.geometry,q,p);
        const count=done?strongGreen:redLed;
        assert(count>0,tag+' not visible in eye '+e);
        return {sample:clear.size??clear.length,strongRed,strongGreen,redLed};
      });
    }
    rows[tag]=f;pixels[tag]=p;
  }
  const metadata={dir,hand,test,game:release.game,session:sha(bytes),...work,requests:a.requests.length,
    draws:frames.length,files:keys.length,images:Object.fromEntries(frames.map(f=>[f.tag,f.raw])),
    card:a.card,version:a.version,controller:stats,wood,backing,signals};
  return {a,observed,rows,pixels,metadata};
}
