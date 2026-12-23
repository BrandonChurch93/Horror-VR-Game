// R628. Check original inputs, both catches, three full repairs, the win,
// and the unique J1 display at 20947. The latter is not a subject mask.
// node tools/lib/breaker-clear-night.mjs replay OLD-PREFIX NEW-PREFIX PIN BUILD-LOG glare sprint morning
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {load,stock} from './breaker-clear-build.mjs';
import {packet} from './breaker-clear-eyes.mjs';
import {reopen} from './service-build.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {audit} from './after-cover-audit.mjs';
import {clocks,fingers,report} from './after-cover-daycheck.mjs';
import {engine} from './dock-throw-replay.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepStrictEqual;
const checks={glare:[421,1260,40,136,314.75,'lamp','caught'],
  sprint:[461,1351,51,180,337.5,'listener','caught'],morning:[1038,2880,40,40,719.75,null,'dawn']};
const offset=(q,start)=>({...q,clock:q.clock-start});
const plain=({summary,script,requests,log,beats,shots,interruption,...rest})=>rest;
function pose(s){
  const {display:{gl,...display},frames,...rest}=s;
  return {...rest,display,frames:frames.map(({gl,image,...f})=>f)};
}
// The full night records three panels; the shorter visits record J1 only.
function project(r){return r.switches?{...r,breaker:{panel:r.switches.lever}}:r;}
export function packages(log,pin){
  const text=read(log,'utf8').split('\n');
  return ['Stock','Trial'].map((name,i)=>{
    const tag=name+' receipt ',rows=text.filter(s=>s.startsWith(tag));eq(rows.length,1);
    return reopen(JSON.parse(rows[0].slice(tag.length)),i?pin:stock);
  });
}
async function comparePicture(before,after,folder,now){
  const n=640,k=20947;
  async function frame({v},dir){
    const s=v.shots.find(t=>t.step===k),r=v.log[s.index];
    eq([s.label,s.display.frame,s.display.identical,s.frames.map(f=>f.mask),s.display.gl],
      ['step-'+k,r.count,null,[0],s.frames[0].gl]);
    assert(r.prompt.startsWith('Lift the lever')&&r.inside.every(f=>f.ahead&&f.whole));
    const [rgb]=await unpack(s,f=>{
      const p=join(dir,f);eq(realpathSync(p),resolve(p));return read(p);
    },n);
    return {rgb,r};
  }
  const a=await frame(before,folder),b=await frame(after,now);
  eq(a.r.prompt,b.r.prompt);
  const rows=[0,1].map(e=>{
    let pixels=0,from=n,to=-1;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x);
      if(a.rgb[i]===b.rgb[i]&&a.rgb[i+1]===b.rgb[i+1]&&a.rgb[i+2]===b.rgb[i+2])continue;
      const inside=({across:[l,r],down:[t,d]})=>x>=l*n-1&&x<=r*n+1&&y>=t*n-1&&y<=d*n+1;
      assert(inside(a.r.inside[e])||inside(b.r.inside[e]),'off-panel pixel '+e+' '+x+','+y);
      pixels++;from=Math.min(from,y);to=Math.max(to,y);
    }
    assert(pixels>0);return {pixels,from,to};
  });
  return {k,text:a.r.prompt,rows};
}
export async function verify(key,old,item,builds,basePicture,api){
  const {v,p}=item,{v:a}=old,c=v.interruption;
  const networkCounts={requests:123,distinct:122};
  eq(network(a,builds[0]),networkCounts);eq(network(v,builds[1]),networkCounts);
  const count=b=>[b.log.length,b.beats.length,b.shots.length,b.shots.reduce((n,s)=>n+s.frames.length,0),
    b.interruption.t,b.interruption.result.caughtBy,b.interruption.phase];
  eq(count(a),checks[key]);eq(count(v),checks[key]);
  const start=v.log[2].clock,before=a.log[2].clock;
  eq(plain(v),plain(a));eq(offset(c,start),offset(a.interruption,before));
  eq(v.beats,a.beats,'rule events, sounds, sight, AI or contacts changed');
  const changed=[],expected=[];
  for(const [i,r] of v.log.entries()){
    if(packet(project(r),project(a.log[i]),start,before))changed.push(r.game.steps);
    if(r.prompt?.startsWith('Lift the lever'))expected.push(r.game.steps);
  }
  eq(changed,expected);eq(changed.length,key==='morning'?54:0);
  const changedImages=[],all=[];
  for(const [i,s] of v.shots.entries()){
    const b=offset(s,start),q=offset(a.shots[i],before);
    eq(s.clock,v.log[s.index].clock);
    if(changed.includes(s.step)){
      eq(pose(b),pose(q));assert(b.frames[0].image.rgb!==q.frames[0].image.rgb);
      changedImages.push(s.step);
    }else eq(b,q,'stereo drift '+s.label);
    for(const f of s.frames){
      assert(/^[a-f0-9]{64}$/.test(f.image.rgb)&&f.gl.length===2);
      all.push([s.label,f.mask,f.image.rgb,f.gl]);
    }
  }
  eq(changedImages,key==='morning'?[20947]:[]);
  const out={key,counts:count(v),original:old.visit,now:item.visit,net:networkCounts,beats:hash(v.beats),
    gl:hash(all),moved:changed.length,changedImages};
  if(key==='morning'){
    const timing=clocks(v,p),work=fingers(v,p),ending=report(v,p);
    eq(work,fingers(a,old.p));eq(ending,report(a,old.p));
    const fixed=v.beats.flatMap((b,i)=>b.events.filter(e=>e.type==='fixed').map(e=>[e.job,i/4]));
    eq(fixed,[['J1',352.75],['J6',424.5],['J11',541.5]]);
    const fees=v.beats.filter(b=>b.input.fix!==-1).map(b=>b.input.fix);
    eq([0,1,2].map(i=>fees.filter(x=>x===i).length/4),[4,3,8]);eq(fees.length,60);
    out.win={fixed,fees:fees.length,receipt:ending.receipt,inputs:timing.controls,work:hash(work)};
    out.shift=await comparePicture(old,item,basePicture??old.dir,item.dir);
  }else if(api){
    const check=await audit(item,api,builds[1]),poses=check.way.poses;
    const mm=Math.round(1000*(poses[0][2][2]-poses.at(-1)[2][2]));eq(mm,180);
    out.replay={mm,events:check.way.events,contact:check.contact,digest:hash(check)};
  }
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,a,b,pinPath,log,...keys]=process.argv.slice(2);
  assert(['compare','replay'].includes(op)&&keys.length&&keys.every(k=>Object.hasOwn(checks,k)));
  const pin=JSON.parse(read(pinPath)),builds=packages(log,pin),all=[];
  const api=op==='replay'?(await engine()).api:null;
  for(const key of keys){
    const out=await verify(key,load(a+'-'+key,key),load(b+'-'+key,key,pin),builds,process.env.OLD_LEVER,api);
    console.log('Route',JSON.stringify(out));all.push(out);
  }
  console.log('Verified routes',hash(all));
}
