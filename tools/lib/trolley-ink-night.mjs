// R627. The grip change must not change a beat or a step of either
// chase, the exit push, the three repairs, or the trip back to the title.
// Only the title clock offset is arbitrary. Compare rendered frame records,
// including both eye readbacks and digest(s), without borrowing old pixels.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {low} from './trolley-ink-build.mjs';
import {samePacket} from './trolley-ink-eyes.mjs';
import {load} from './after-cover-live.mjs';
import {readMorning} from './after-cover-morning.mjs';
import {clocks,fingers,report} from './after-cover-daycheck.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {reopen} from './service-build.mjs';
import {engine} from './dock-throw-replay.mjs';
import {audit} from './after-cover-audit.mjs';
import {unpack} from './van-xr-pixels.mjs';
const eq=assert.deepStrictEqual;
const keys=['glare','sprint','morning'];
const expected={glare:[421,1260,40,136],sprint:[461,1351,51,180],morning:[1038,2880,40,40]};
const rising={glare:[],sprint:[19867,19872,19877],morning:[20167,20172,20177]};
function relative(obj,origin){return {...obj,clock:obj.clock-origin};}
function remainder({summary,script,requests,log,beats,shots,interruption,...rest}){return rest;}
// Standing again at the mouth of the trolley is the opposite end
// of the same clamp. Only the last of those poses in sprint was drawn.
function geometry(s,origin){
  const {display:{gl,...display},frames,...rest}=relative(s,origin);
  return {...rest,display,frames:frames.map(({gl,image,...frame})=>frame)};
}
async function risen(s,dir,n,origin){
  eq([s.label,s.step,s.display.identical,s.frames.map(f=>f.mask)],['step-19877',19877,true,[0,1,2,0]]);
  const [all,lamp,listener,again]=await unpack(s,name=>{
    const f=join(dir,name);eq(realpathSync(f),resolve(f));return read(f);
  },n);
  assert(all.equals(again));eq(s.display.gl,s.frames[0].gl);
  return {all,lamp,listener,pose:geometry(s,origin)};
}
export async function rise(item,original,stockDir,trialDir){
  const a=original.v,b=item.v,n=b.eye;
  eq([n,a.eye,b.mode],[640,640,'sprint']);
  const get=(v,d)=>risen(v.shots.find(s=>s.step===19877),d,n,v.log[2].clock);
  const before=await get(a,stockDir),now=await get(b,trialDir);eq(before.pose,now.pose);
  const i=before.pose.index,old=a.log[i],r=b.log[i];eq([i,old.game.steps,r.game.steps],[415,19877,19877]);
  eq([r.game.phase,r.edge.code,r.edge.mode,r.hide.on,r.pulses,r.torch.on],['free','H9','in',false,2,false]);
  const eyes=[];
  for(const e of [0,1]){
    const stats={changed:0,first:n,last:-1,lamp:0,listener:0,overlap:0};
    const fits=(box,x,y)=>{
      const [l,h]=box.across,[t,u]=box.down;
      return x>=l*n-1&&x<h*n+1&&y>=t*n-1&&y<u*n+1;
    };
    assert(old.inside[e].whole&&r.inside[e].whole);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const o=3*((y*2+e)*n+x);
      const diff=(u,v)=>u[o]!==v[o]||u[o+1]!==v[o+1]||u[o+2]!==v[o+2];
      const changed=diff(before.all,now.all);
      if(changed){
        assert(fits(old.inside[e],x,y)||fits(r.inside[e],x,y),'change off either panel');
        stats.changed++;stats.first=Math.min(stats.first,y);stats.last=y;
      }
      for(const key of ['lamp','listener']){
        const seen=diff(before.all,before[key]);
        if(seen!==diff(now.all,now[key])||diff(before[key],now[key])!==changed)assert.fail('actor mask changed');
        if(!seen)continue;
        stats[key]++;if(changed)stats.overlap++;
        assert(!diff(before[key],now[key]),'changed colour behind actor');
      }
    }
    assert(stats.changed>0&&stats.lamp>0&&stats.listener>0);eq(stats.overlap,0);eyes.push(stats);
  }
  return {eyes,step:19877};
}
export function identical(item,original){
  const {v,p}=item,{v:q}=original;
  const mode=p.mode,start=v.log[2].clock,before=q.log[2].clock;
  const totals=r=>[r.log.length,r.beats.length,r.shots.length,r.shots.reduce((s,t)=>s+t.frames.length,0)];
  eq(totals(v),expected[mode]);eq(totals(q),totals(v));
  eq(remainder(v),remainder(q),'time of day, settings, title or outcome drift');
  eq(relative(v.interruption,start),relative(q.interruption,before),'contact or dawn changed');
  const changed=[];
  for(const [i,r] of v.log.entries()){
    if(samePacket(r,q.log[i],i,start,before))changed.push(r.game.steps);
  }
  eq(changed,[16829,16834,16839,16840,16841,16842,...rising[mode]]);
  eq(v.beats,q.beats,'rule callback, pose, sound or hearing change');
  const sums=[];
  for(const [i,s] of v.shots.entries()){
    assert(s.step>=16926&&s.clock===v.log[s.index].clock,'nonmatching display time');
    if(mode==='sprint'&&s.step===19877)eq(geometry(s,start),geometry(q.shots[i],before));
    else eq(relative(s,start),relative(q.shots[i],before),'later stereo image drift '+s.label);
    for(const f of s.frames){
      assert(/^[a-f0-9]{64}$/.test(f.image.rgb)&&f.gl.length===2);
      sums.push([s.label,f.mask,f.image.rgb,f.gl]);
    }
  }
  const c=v.interruption;
  return {mode,counts:totals(v),before,start,changed,gl:hash(sums),beats:hash(v.beats),
    contact:[c.step,c.t,c.result.caughtBy,c.phase],visit:item.visit,observations:item.observations,original:original.visit};
}
export function verifyDay({v,p},base){
  const timing=clocks(v,p),work=fingers(v,p),ending=report(v,p);
  const images=hash(v.shots.map(s=>[s.index,s.label,s.frames[0].image.webp,s.frames[0].image.rgb]));
  eq([images,work,ending,p.commands,v.program],[base.eyes.digest,base.work,base.ending,base.commands,base.program]);
  const shift=timing.origin-base.timing.origin;
  eq(timing,{...base.timing,origin:timing.origin,last:base.timing.last+shift});
  return {images,work:hash(work),timing,receipt:ending.receipt};
}
export function compareVisit(mode,stock,trial,pin,proof,day){
  assert(keys.includes(mode));
  const original=mode==='morning'?readMorning(stock):load(stock,mode);
  const item=low(trial,mode,pin),b=reopen(proof,pin);
  const net=network(item.v,b);eq(net,{requests:123,distinct:122});
  const result={...identical(item,original),net};
  if(mode==='morning'){
    eq([original.visit,original.observations],[day.visit,day.observations]);
    result.dawn=verifyDay(item,day);
  }
  return {result,item,b,original};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [pass,stock,trial,pinFile,log,dayFile,...modes]=process.argv.slice(2);
  assert(['compare','replay'].includes(pass)&&modes.length);
  const pin=JSON.parse(read(pinFile)),day=JSON.parse(read(dayFile));
  const rows=read(log,'utf8').split('\n').filter(s=>s.startsWith('Trial receipt '));eq(rows.length,1);
  const proof=JSON.parse(rows[0].slice('Trial receipt '.length)),list=[];
  const api=pass==='replay'?(await engine()).api:null;
  for(const mode of modes){
    const {result,item,b,original}=compareVisit(mode,stock+'-'+mode,trial+'-'+mode,pin,proof,day);
    if(mode==='sprint')result.rise=await rise(item,original,process.env.OLD_RISE??original.dir,item.dir);
    if(api&&mode!=='morning'){
      const r=await audit(item,api,b);
      const a=r.way.poses;
      const pushMM=Math.round((a[0][2][2]-a.at(-1)[2][2])*1000);
      eq(pushMM,180);
      result.audit={contact:r.contact,pushMM,events:r.way.events,hash:hash(r)};
    }
    console.log('Route',JSON.stringify(result));list.push(result);
  }
  console.log('Verified routes',hash(list));
}
