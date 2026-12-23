// R602. A fixed push, then walk. The player, not the recording script,
// has to leave cover. Verify the common path and the new tail against
// independent body/rules replay before comparing the two sets of pixels.
// node tools/lib/lintel-departure.mjs STANDING_PREFIX AFTER [BEFORE]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {run} from './court-crate.mjs';
import {hash,per,hz,dt,rules} from './listener-walk.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {itinerary} from './passage-live.mjs';
import {entry,packets,replay,tracking} from './passage-check.mjs';
import {loadCopy,stockIntact,changed} from './slat-live.mjs';
import {copies} from './lintel-live.mjs';
import {aligned} from './lintel-check.mjs';
import {compareRegions} from './lintel-grip.mjs';
import {leave,rehearse} from './lintel-exit.mjs';
import {over} from './lintel-source.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,degree=180/Math.PI;
const near=(x,y,epsilon,key)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&
  Math.abs(x-y)<=epsilon,key+' '+x+' vs '+y);
const plain=x=>JSON.parse(JSON.stringify(x));
const headroom=.2301980963936881;
const firstFreeCut=1-1/(hz*XR.dark.cut);
eq(firstFreeCut,17/18);
export function split(api,p,ref){
  const n=p.prefix,rows=p.rows.slice(0,n),timeline=p.timeline.slice(0,n);
  const first={...p,rows,timeline,commands:hash(rows)};
  const core=run(api,first),stand=itinerary('crate');
  eq([p.commands,n,rows,p.labels.pass,core.summary.steps,core.beats.length],
    ['f1453cabc2b7442bb244a9342f7d9d1cc05e2ee0e2e736ac3ed72582ced58f3a',
     211,stand.rows.slice(0,n),10815,10815,721]);
  for(const key of ['steps','frames','beats','events'])eq(ref[key].slice(0,core[key].length),core[key],key);
  return {first,core,stand};
}
export function continued(v,p,ref,prefix){
  const L=p.labels,c=prefix.core,cut=c.beats.length,states=v.log.slice(p.prefix);
  const tail=v.beats.slice(cut),events=[];
  eq([v.log.length,v.beats.length,states.length,tail.length,ref.beats.length,ref.frames.length],
     [242,747,31,26,747,240]);
  for(const [index,b] of tail.entries()){
    const i=cut+index,id='exit rule '+i;
    const {step,rule,phase,input,events:told,sounds,jobs,bucket,open,direct,guardNode}=b;
    const {t,guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide}=b.witness;
    eq([step,t,b.holding,open[1],b.caught],[i*per,i*dt,-1,1,null],id);
    const x=plain({step,rule,phase,input,events:told,sounds,jobs,bucket,open,direct,guardNode,
      t,guard,hidden,entering,mode,at,dist,heard,noise,goal,node,by,hide}),a=ref.beats[i];
    const same=(obj,other,k,eps=2**-37)=>{
      near(obj[k],other[k],eps,id+' '+k);obj[k]=other[k];
    };
    for(const k of ['fx','fy','fup'])same(x.input,a.input,k,2**-49);
    for(const k of ['x','y'])same(x.input,a.input,k);
    for(const k of [0,1])same(x.guard,a.guard,k);
    for(const k of ['direct','dist'])same(x,a,k);
    eq(x,a,id);
    for(const e of told)events.push({step,t,...e});
  }
  eq([...c.events,...events],ref.events);
  const hidden=[],fades=[],clipped=[];
  for(const r of states){
    const a=ref.frames[r.i-2],g=r.game,id='exit packet '+r.i,k=a.k;
    eq([r.i,g.steps,r.t,g.phase,g.pace,g.torch,g.tablet,r.game.prompt??''],
       [a.i,k,a.t,a.phase,a.pace,false,false,a.prompt??''],id);
    for(const d of ['x','z'])near(g[d],a[d],2**-37,id+' '+d);
    for(const d of ['yaw','pitch'])near(g[d],a[d]*degree,2**-42,id+' '+d);
    for(const d of ['pulses','last','near','bar','inner','panel'])eq(r[d],a[d],id+' '+d);
    if(a.cur?.mode==='out'){
      for(const d of [0,1,2])near(r.cur.way[d],a.cur.way[d],2**-49,id+' axis');
      eq({...r.cur,way:a.cur.way},a.cur,id+' inside grip');
    }else eq(r.cur,a.cur,id+' grip');
    eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside.length===2,id);
      if(!r.inside.every(e=>e.whole))clipped.push([k,r.inside.map(e=>e.whole),r.prompt]);
    }
    const closed=k<L.moving;
    eq([r.pulses,r.hide.on,r.torch.on,r.tabletState],[k<L.push?1:2,closed,false,false],id);
    if(closed){
      eq([g.phase,r.hide.place,r.hide.i,r.veil.cut,r.player.hidden],
         ['hidden',[16.2,1.48,39],13,0,'H14']);
      hidden.push(k);
    }else{
      eq([r.hide.i,r.hide.at,r.hide.place,r.inner],[-1,null,null,null]);
      // The rig rises under black when the exit starts. When the
      // body is free the fade has already advanced by one step.
      const cut=k<L.free?1:k===L.free?firstFreeCut:0;
      eq([g.phase,r.veil.cut,r.veil.dark],[k<L.free?'exiting':'free',cut,cut],id+' fade');
      near(r.head.y,Math.fround(rules.hand.eye),3e-7,id+' outside height');
      fades.push([k,r.veil.cut,r.head.y]);
    }
  }
  const pick=label=>v.log[p.timeline.find(o=>o.label===label).i];
  const take=pick('takeOut'),still=pick('still'),short=pick('short'),push=pick('push');
  eq([pick('reachOut').controls.left.buttons[1],take.controls.left.buttons[1],
    still.hand,still.cur.d,pick('release').controls.left.buttons[1]],[0,1,take.hand,0,0]);
  const grip=[take,still,short,push].map((r,i)=>{
    const actual=1000*(take.hand[2]-r.hand[2]),mm=[0,0,149,151][i];
    near(actual,mm,.01,'physical push');
    eq([r.cur.held,r.cur.spent,r.cur.mode,r.cur.rest,r.cur.need,r.inner,r.fit.leftShown,
        r.controls.left.buttons[1],Math.round(1000*r.cur.d),r.pulses],
       [true,i===3,'out',[16.05,1.18,38.65],.15,r.cur.handle,true,1,Math.min(mm,150),i===3?2:1]);
    return [r.game.steps,actual,r.cur.d,r.pulses];
  });
  eq(push.last,{code:'H14',mode:'out',kind:'shut',open:true,step:L.push-1});
  const exit=tail.filter(x=>x.input.leave).map(x=>x.step);eq(exit,[L.moving-1]);
  const walk=['free','settled','firstStride','away','stopWalk'].map((label,i)=>{
    const r=pick(label),{game:g}=r;
    const moved=[0,0,1,30,30][i];
    near(g.x,16.2,1e-7,label);near(g.z,37.65-moved*rules.player.walk/hz,1e-7,label);
    eq(r.controls.left.axes.slice(2),[0,i===2||i===3?-1:0]);
    return [g.steps,g.x,g.z,g.pace,r.head.y,r.veil.cut];
  });
  return {rules:hash(tail),input:exit,grip,walk,hidden,fades,clipped,events,frames:hash(states)};
}
export async function departure(dir,p,build,ref,prefix,standPath){
  const rec=loadCopy(dir,p),{v}=rec;
  eq([v.summary,v.downloaded,v.program],[build.summary,changed,
     '0fc4ec0a9583a593047208a5663ddeb0c80565fd4f20bb44f71b55c5f93a679b']);
  const net=network(v,build),timing=packets(v,p),grips=rawGrips(v,p),eyes=tracking(v,p);
  const {first,core,stand}=prefix;
  const start={...v,log:v.log.slice(0,p.prefix),beats:v.beats.slice(0,core.beats.length)};
  const path=replay(start,first,core),pull=entry(start,first);
  const tail=continued(v,p,ref,prefix);
  eq([timing.step,timing.photos,timing.packets,grips.raw,eyes.count],[11196,7,242,242,242]);
  const photos=await examine(v,dir,'statue');
  eq(photos.map(r=>r.step),p.payload.marks);
  eq(photos.map(r=>r.cut),[0,0,0,0,firstFreeCut,0,0]);
  const data=photos.map((o,i)=>{
    const r=v.log[v.shots[i].index];
    if(i!==4)eq(o.black,false,'missing view outside the fade');
    if(i<4)eq([r.hide.on,r.hide.over,r.hide.dim],[true,build.summary.shell?over:headroom,.25]);
    const row={step:o.step,t:o.t,body:o.body,actor:o.actor,pitch:r.head.pitch,cut:o.cut,
      black:o.black,eyes:o.eyes.map(e=>[e.grid.changed,e.grid.meanDifference,e.headStrong,e.grid.clears]),words:o.words};
    console.log('Departure view',JSON.stringify(row));return row;
  });
  let standing=null;
  if(standPath){
    const other=loadCopy(standPath,stand),a=other.v;
    eq([a.summary,a.log.slice(0,p.prefix).map(r=>r.controls),a.beats.slice(0,start.beats.length)],
      [v.summary,first.rows,start.beats]);
    const old=a.shots.find(o=>o.step===p.labels.pass),now=v.shots[0];
    eq(now.frames.map(f=>f.image.rgb),old.frames.map(f=>f.image.rgb),'same 180 s picture before the reach');
    standing=other.visit;
  }
  // Replace observations in memory, never game inputs. Each changed
  // reading must fail the same check which passed the unedited tape.
  const rejected=[];
  for(const [id,why,edit] of [
    ['short','early use',r=>r.pulses++],['push','wrong hand position',r=>r.hand[2]+=.002],
    ['moving','no cut',r=>r.veil.cut=0],['away','short walk',r=>r.game.z+=.001]
  ]){
    const i=p.timeline.find(t=>t.label===id).i,log=v.log.slice();
    log[i]=plain(log[i]);edit(log[i]);assert.throws(()=>continued({...v,log},p,ref,prefix),assert.AssertionError);
    rejected.push(why);
  }
  const result={record:rec.visit,standing,version:v.version,net,timing,grips,eyes,entry:pull,first:path.body,rejected,
    tail,rows:hash(data),pictures:hash(photos),body:ref.summary.body,rules:hash(v.beats),callbacks:ref.summary.rules};
  console.log('Departure checked',JSON.stringify(result));
  return {...rec,result};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [standing,after,before,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(standing&&after&&after!==before);
  const {api}=await engine(),p=leave(),ref=rehearse(api,p),prefix=split(api,p,ref);
  const {base,trial}=await copies();
  try{
    const b=await departure(after,p,trial,ref,prefix,standing+'-crate');
    if(before){
      const a=await departure(before,p,base,ref,prefix,null);
      const states=aligned(a.v,b.v);
      const {report}=await compareRegions(a.v,b.v,before,after);
      eq(report.frames,4);
      for(const k of ['word','handle']){assert(report[k][0]>0);eq(report[k].slice(1),[0,0]);}
      console.log('Departure pair',JSON.stringify({states,report}));
    }
  }finally{trial.site.clean();stockIntact();}
}
