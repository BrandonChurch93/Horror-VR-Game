// R620. Replay the listener and light controls from the same fresh game.
// node tools/lib/staff-head-check.mjs out/work/h473 [early|one MODE]
// node tools/lib/staff-head-check.mjs PREFIX report|compare out/work/NAME.json
// Only a pair from the running night is a picture. Stopped redraws are
// controls for occlusion, not a camera or a substitute for the live view.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,realpathSync,lstatSync} from 'node:fs';
import {join,basename,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {game,manifest,build} from './trolley-right-live.mjs';
import {at,load,design,modes} from './staff-listen-live.mjs';
import {kinds,open} from './staff-head-live.mjs';
import {replay,controls,pixels,change} from './staff-listen-check.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepStrictEqual;
const clipNames=['quiet','throw','dash','scatter','slats','lit','late','cross'];
const event=(v,t)=>{const row=v.events[Math.round(t*hz/per)];eq(row.t,t);return row;};
const log=v=>v.visits[0].log;
const one=(v,k)=>{const row=log(v).find(s=>s.step===k);assert(row,'missing step '+k);return row;};
const shot=(v,k)=>v.shots.find(s=>s.step===k).frames[0].image.rgb;
const round=x=>Math.round(1000*x)/1000||0;
const three=arr=>arr.map(round);
const vector=(a,n)=>assert(Array.isArray(a)&&a.length===n&&a.every(Number.isFinite));
const loc=a=>three(a.slice(12,15));
const compact=eyes=>eyes.map(q=>q.strong);

// A reading owns its own XOR if there is one. The base is deliberately
// not duplicated. unpack() checks both the live and diagnostic frame
// against the colour-buffer probe taken in the same display callback.
function measure(item){
  const {v,dir}=item,{inspect=[],eye}=v.config;
  eq(v.shots.filter(s=>s.study).map(s=>s.step),inspect);
  return async (s,row,get,live)=>{
    if(!s.study)return;
    const h=one(v,s.step);
    eq([h.phase,h.state,h.hidden,h.spot,h.shell,h.torch,h.cut,h.holding,s.who],
       ['night','hidden',5,'H6',true,false,0,9,1]);
    const {normal:p,readings}=s.study;
    eq([p.matrices.length,p.masks.length],[12,12]);
    for(const a of p.matrices)vector(a,16);
    assert(p.masks.every(m=>Number.isSafeInteger(m)&&m>0&&m!==2**31));
    const [world,mask,on,candela,range,angle]=p.light;
    vector(world,16);assert(mask>0&&on&&[candela,range,angle].every(Number.isFinite));
    for(const a of [p.at,p.head,p.amber,p.torso])vector(a,3);
    eq(loc(world),three(p.amber));
    // Mesh order comes from the observer: bulb, head/lip/maw, two
    // neck segments and stalk, then the torso and four limbs.
    eq([loc(p.matrices[0]),loc(p.matrices[1])],[three(p.amber),three(p.head)]);
    assert(p.matrices.slice(7).some(m=>hash(loc(m))===hash(three(p.torso))));
    eq(readings.map(q=>q.key),[...kinds,'restore']);
    eq(readings.map(q=>q.count),[1,3,3,5,0]);
    row.pose={root:three(p.at),amber:three(p.amber),head:three(p.head),torso:three(p.torso),
      light:[mask,on,candela,range,angle],matrices:hash(p.matrices)};
    row.details={};
    for(const [i,f] of readings.entries()){
      eq([f.frame,f.draws.error,f.draws.omit,f.draws.skipped,f.draws.canvas>0,f.unlike>0],
        [h.frame+3+i,0,false,0,true,true]);
      const label=s.label+'-'+f.key,both={label,frames:[s.frames[0],f]};
      const [base,part]=await unpack(both,name=>name===label+'.webp'?read(join(dir,s.label+'.webp')):get(name),eye);
      assert(base.equals(live),'live base changed');
      if(f.key==='restore'){
        assert(part.equals(live),'layer restoration at '+row.step);
        row.restored=f.image.rgb;
      }else row.details[f.key]=change(live,part,eye,s.head);
    }
    eq(row.restored,row.rgb);
  };
}

// Check that no call which provides an extra camera or advances time
// slipped between the rows. Include the long waits at the Staff table.
export function displays(v){
  let first=v.feed[0][3]-1,frame=first,n=0,redraws=0;
  const shots=new Map(v.shots.map(s=>[s.step,s]));
  for(const [delta,clock,step,picture] of v.feed){
    n+=delta;eq([picture,clock],[++frame,v.start.clock+n]);
    const s=shots.get(n);
    if(!s)continue;
    eq([s.frames[0].frame,s.step],[picture,n]);
    const count=s.frames.length-1+(s.study?.readings.length??0);
    frame+=count;redraws+=count;
  }
  eq(frame-first,v.feed.length+redraws);
  const c=v.config;
  eq([v.errors,v.blocked,v.failed,v.stop,v.requests.length,new Set(v.requests.map(x=>x.key)).size],
    [[],[],[],null,123,122]);
  eq(v.shots.map(t=>t.step),c.photos.map(k=>+k.slice(1)));
  eq(v.shots.filter(t=>t.frames.length>1).map(t=>t.step),c.pairs);
  for(const r of v.events)eq([r.input.bumps,r.input.lures],[[],[]]);
  for(const q of log(v).filter(q=>q.state==='hidden'&&q.phase==='night'&&!q.cut)){
    eq([q.spot,q.hidden,q.shell,q.torch,q.lit,q.rig.yaw,q.head.yaw],['H6',5,true,false,false,-180,-180]);
    const pitch=c.rows.find(r=>r.step===q.step).pitch*180/Math.PI;
    assert(Math.abs(q.head.pitch-pitch)<1e-4,'unexpected head tilt');
    eq(three([q.head.x,q.head.y,q.head.z]),[49.2,1.62,.55]);
  }
  return {frames:v.shots.length,redraws,probes:v.shots.length+redraws,
    callbacks:v.events.length,events:hash(v.events),
    sounds:v.events.reduce((s,q)=>s+q.sounds.length,0),sequence:hash(v.events.map(q=>q.sounds))};
}

export async function audit(item){
  const {v,visit}=item,mode=v.config.mode;
  const result=replay(v),hands=controls(v),captured=displays(v);
  const eyes=await pixels(item,measure(item));
  console.log('Checked',mode,visit,'commands',hands.labels,'feeds',hands.feeds,'packets',result.packets,
    'views',captured.frames,'tests',captured.redraws,'end',JSON.stringify(result.end));
  console.log('Entry',mode,JSON.stringify([result.hide,result.story,hands.taken]));
  for(const r of eyes.filter(q=>q.mask)){
    const parts=r.details?Object.fromEntries(kinds.map(k=>[k,compact(r.details[k])])):{};
    console.log('Sight',mode,r.step,r.t,'projection',r.eyes.map(q=>q.rays).join('/'),
      'visible',compact(r.eyes).join('/'),'under',r.eyes.map(q=>q.under).join('/'),JSON.stringify(parts));
  }
  return {visit,result,hands,captured,eyes};
}

// Compare all shared rule packets. The button gesture required for
// holding a jar is different from grabbing an edge with an empty hand;
// both must send exactly the same hide request to the night.
export function compareInputs(a,b,field){
  const n=Math.min(a.events.length,b.events.length),changes=[];
  for(let i=0;i<n;i++){
    const x=a.events[i],y=b.events[i];eq([x.step,x.t],[y.step,y.t]);
    if(field&&hash(x.input[field])!==hash(y.input[field]))changes.push(x.t);
    const other={...x.input};
    if(field)other[field]=y.input[field];
    eq(other,y.input,'unexpected packet difference at '+x.t);
  }
  return {shared:n,field:field??null,changes:changes.length,first:changes[0]??null,last:changes.at(-1)??null};
}
function landing(v){
  const q=one(v,v.config.depart),hit=event(v,34.75);
  eq([q.throw.thing,q.holding,q.air,hit.holding,hit.input.throws.length],[9,-1,true,-1,1]);
  eq(three(q.throw.dir),[-4.8,1.2,0]);
  return {step:q.step,velocity:q.throw.dir,hand:q.hand,impact:hit.t,object:hit.object,packet:hit.input.throws};
}
export function listener({quiet:a,throw:b,dash:c,scatter:d,slats:s}){
  const thrown=compareInputs(a,b,'throws'),fast=compareInputs(c,d,'throws'),slats=compareInputs(a,s);
  for(const r of [thrown,fast])eq([r.changes,r.first,r.last],[1,34.75,34.75]);
  eq([thrown.shared,fast.shared,slats.shared],[188,152,259]);
  eq(a.events,s.events);eq(a.config.rows,s.config.rows);eq(a.final,s.final);
  const matched=[];
  for(const k of [2673,3813]){
    const rows=[k-1,k,k+1].map(t=>one(s,t));
    eq(rows.map(q=>q.cut>0),[true,false,false]);
    for(const r of rows)eq(r.frame,s.shots.find(t=>t.step===r.step).frames[0].frame);
    eq(shot(s,k+1),shot(a,k+1));
    matched.push({step:k,adjacent:k+1,before:rows[0].cut,t:rows[1].t,rgb:shot(s,k),next:shot(s,k+1)});
  }
  eq(landing(b),landing(d));
  eq(shot(c,2290),shot(d,2290));
  const ear=(v,t)=>event(v,t).actors[2];
  for(const [v,t] of [[a,44.25],[b,44.25],[c,37.75],[d,37.75]]){
    const e=event(v,t);eq([e.hidden,...ear(v,t).slice(4,6)],[5,5,t]);
  }
  eq([a.final.t,one(a,3813).holding,log(a).at(-1).holding,a.final.over],[64.5,9,9,false]);
  eq([ear(a,47.75)[0],ear(a,57.75)[0]],['search','patrol']);
  for(const [v,t] of [[b,46.75],[c,37.75],[d,37.75]]){
    const f=v.final;eq([f.t,f.result.caughtBy,event(v,t).hidden,one(v,at(t)).state],[t,'listener',5,'hidden']);
  }
  const last=[a,b].map(v=>ear(v,46.75));
  const memory=rules.listener.memory;
  eq(last.map(r=>46.75-r[5]),[memory,memory]);eq(memory,2.5);
  assert(last[0][10]>1.2&&last[1][10]<=1.2);
  return {thrown,fast,slats,matched,landing:landing(b),memory,atBoundary:last.map(r=>r[10]),
    atSprint:[c,d].map(v=>ear(v,37.75)[10]),sameSprintRGB:shot(c,2290)};
}
export function lamp({lit:a,late:b,cross:c},stats){
  const sprint=compareInputs(a,c,'flash');
  const before=b.events.filter(q=>q.t<=297.75);
  eq(c.events.slice(0,before.length),before);
  eq([a.final.t,a.final.result.caughtBy,event(a,304).hidden,one(a,at(304)).state],[304,'lamp',5,'hidden']);
  eq([b.final.t,b.final.result.caughtBy],[307.25,'lamp']);
  eq([c.final.t,c.final.over,log(c).at(-1).spot],[360.25,false,'H6']);
  eq(event(a,301.75).ev.find(e=>e.type==='found')?.how,'saw you get in');
  for(const v of [a,c]){
    const e=event(v,301.75);
    eq([e.hidden,e.input.flash,e.actors[1][3]],[5,v===a,v===a?5:-1]);
    eq([one(v,18123).torch,one(v,18123).cut],[false,0]);
  }
  const samples=stats.cross.eyes.filter(r=>r.details);
  const east=Array.from({length:12},(_,i)=>at(359)+6*i);
  eq(samples.map(q=>q.step),[303.5,303.75,304,311.25].map(at).concat(east));
  const windows={};
  for(const [id,rows] of [['early',samples.slice(0,4)],['later',samples.slice(4)]]){
    windows[id]={};
    for(const k of ['all',...kinds]){
      const pair=r=>k==='all'?r.eyes:r.details[k];
      const first=key=>[0,1].map(j=>rows.find(r=>pair(r)[j][key]>0)?.step??null);
      const atBoth=key=>rows.find(r=>pair(r).every(t=>t[key]>0))?.step??null;
      windows[id][k]={any:first('different'),strong:first('strong'),both:atBoth('strong')};
    }
  }
  return {sprint,sharedDark:before.length,late:stats.late.result.end[2],windows};
}
export async function verify(path,part,choice){
  assert(!part||part==='early'||part==='one'&&clipNames.includes(choice));
  const names=part==='one'?[choice]:part==='early'?clipNames.slice(0,5):clipNames;
  const b=await build(),stats={},visits={};
  try{
    for(const mode of names){
      const dir=path+'-'+mode;
      const item=modes.includes(mode)?load(dir,design(mode,basename(dir)),b):open(mode,dir,b);
      visits[mode]=item.v;
      stats[mode]=await audit(item);
    }
    const control=part==='one'?null:listener(visits);
    const study=part?null:lamp(visits,stats);
    const totals={};
    for(const {hands,captured:x} of Object.values(stats)){
      for(const [key,value] of Object.entries({labels:hands.labels,feeds:hands.feeds,...x})){
        if(typeof value==='number')totals[key]=(totals[key]??0)+value;
      }
    }
    return {game,manifest,stats,control,study,totals};
  }finally{b.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,part,choice,...extra]=process.argv.slice(2);eq(extra,[]);
  const full=part==='report'||part==='compare';
  if(full){
    // Save an entire checked run, never a scout or a partial result.
    const root=resolve('out/work');
    eq(dirname(resolve(choice)),root);eq(realpathSync(root),root);
    assert(/^[a-z][a-z0-9-]*\.json$/.test(basename(choice)));
    const s=lstatSync(choice,{throwIfNoEntry:false});
    if(part==='report')eq(s,undefined);
    else assert(s?.isFile()&&s.nlink===1);
  }else if(part!=='one')eq(choice,undefined);
  const a=await verify(prefix,full?undefined:part,full?undefined:choice);
  if(full){
    const bytes=Buffer.from(JSON.stringify(a)+'\n');
    if(part==='report'){
      space(bytes.length);
      writeFileSync(choice,bytes,{flag:'wx',flush:true});
    }
    assert(bytes.equals(read(choice)),'recorded checks no longer match the visits');
    console.log('Report',choice,sha(bytes),bytes.length);
  }
  console.log('Summary',JSON.stringify([a.totals,a.control,a.study]));
  console.log('Verified Staff visits',hash(a));
  process.exit(0);
}
