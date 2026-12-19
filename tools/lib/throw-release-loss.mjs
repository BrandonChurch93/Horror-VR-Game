// R456. The owner's wide run deliberately counts but does not fail a
// lost landing. Compare the SAME requests, not the two totals. A fixed
// row cannot buy a different object the player can no longer retrieve.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {BODY_DT as dt} from '../../src/core/time.js';
import {sha,digest} from './locker-night.mjs';
import {near,distance} from './xr-shelter-stick.mjs';
import {codes} from './throw-line.mjs';

const eq=assert.deepEqual;
const rawBase='d4b2f427d750076b2e6444e35ba244d81635ce6f119f54e4b8ac5d063490a692';
const pin=(p,sum)=>{const b=read(p);eq(sha(b),sum);return b;};
const nav=JSON.parse(pin('data/nav.json','f1a612dab85adb10078aac5d5f38d7df44317f98f6a56b4f9a978b211647272c'));
const sight=pin('data/sight.u8','719260734e8aa1678fd744a488394114a893a7e68ddc971a97665e077fd85d8f');
const {hand}=JSON.parse(pin('config/rules.json','ef1cd7c7ca609cd4f27c4529f2c249f3de1597ba929a829024c837da94001ae5'));
const {NX,NY,res,nx,ny,cell,cellnode}=nav;
eq([sight.length,cellnode.length,dt],[NX*NY,nx*ny,1/60]);
const outside=([x,,z])=>x<0||x>=NX*res||z<0||z>=NY*res;
const blocked=p=>outside(p)||!!sight[Math.floor(p[2]/res)*NX+Math.floor(p[0]/res)];
const same=(x,y)=>near(distance(x,y),0,1e-8);
const event=(v)=>({what:v.code,x:+v.end[0].toFixed(2),y:+v.end[2].toFixed(2)});

// Independent existence check for the rule's nodeNear(x,z,-1). All cells
// in the square, including its clipped edges. No nearest-order tie break
// needed to tell whether *any* eligible sound location exists.
export function possible([x,,z]){
  const col=Math.max(0,Math.min(nx-1,Math.trunc(x/cell)));
  const row=Math.max(0,Math.min(ny-1,Math.trunc(z/cell)));
  let candidates=0;
  for(let b=Math.max(0,row-3);b<=Math.min(ny-1,row+3);b++)
    for(let a=Math.max(0,col-3);a<=Math.min(nx-1,col+3);a++){
      const k=cellnode[b*nx+a];if(k<0)continue;
      const dx=Math.fround(nav.x[k])-x,dz=Math.fround(nav.y[k])-z;
      const n=Math.max(2,Math.ceil(Math.hypot(dx,dz)/.1));let clear=true;
      candidates++;
      for(let j=1;j<n;j++){
        const i=Math.trunc((x+dx*(j/n))/res),l=Math.trunc((z+dz*(j/n))/res);
        if(sight[l*NX+i]){clear=false;break;}
      }
      if(clear)return {candidates,visible:k};
    }
  return {candidates,visible:null};
}

// The finite difference here also allows starts outside the museum. A
// normal clear throw must still use throw-line's stricter arc function.
export function predict(origin,yaw,pitch){
  const c=Math.cos(pitch);
  const vx=-Math.sin(yaw)*c*hand.throw,vz=-Math.cos(yaw)*c*hand.throw;
  const vy=Math.sin(pitch)*hand.throw+1.5;
  const path=[];let [x,y,z]=origin,stop=null;
  for(let k=1;y>0;k++){
    assert(k<600);
    const aim=[x+vx*dt,0,z+vz*dt];
    if(stop===null&&blocked(aim))stop=k;
    if(stop===null)[x,,z]=aim;
    y=Math.max(0,origin[1]+vy*k*dt-hand.gravity*k*(k+1)*dt*dt/2);
    path.push([x,y,z]);
  }
  return {path,stop,last:path.at(-1)};
}

export function wide(f,base){
  const raw=gunzipSync(read(f)),hash=sha(raw),r=JSON.parse(raw);
  if(base)eq(hash,rawBase);
  const {cases,all}=r;
  eq([cases.length,all.cases,all.noRoom,all.landed],[1368,1368,0,1368]);
  const missing=[],retake=[],beyond=[],start=[],dead=[],first=[];
  let whole=0,mouse=0,grips=0;
  for(const [i,v] of cases.entries()){
    assert(codes.includes(v.code));eq(v.end[1],0);
    const fragile=nav.noise.find(t=>t.code===v.code).kind==='shatter';
    eq(v.broken,fragile);eq(typeof v.takenAgain,fragile?'undefined':'boolean');
    if(!fragile)whole++;
    if(v.takenAgain===false)retake.push(i);
    const {visible}=possible(v.end);
    eq(v.told,visible===null?[]:[event(v)],'wrong landing or rule cue at '+i);
    if(!v.told.length)missing.push(i);
    if(outside(v.end))beyond.push(i);
    if(blocked(v.end))dead.push(i);
    if(!('oldLaunch' in v)){
      assert(i>=936&&v.name.startsWith('a hand'));grips++;continue;
    }
    assert(i<936);mouse++;
    if(i>=504)eq(v.name,'by a wall');
    near(distance(v.kept,v.oldLaunch),v.oldJump);
    const launch=base?v.oldLaunch:v.kept,arc=predict(launch,v.yaw,v.pitch);
    if(blocked(launch))start.push(i);
    if(arc.stop===1)first.push(i);
    same(v.afterOneStep,arc.path[0]);same(v.end,arc.last);
    eq(v.firstStep,base?'neither':arc.stop===1?'blocked: straight down':'out');
  }
  eq([mouse,grips,whole],[936,432,608]);
  eq([all.whole,all.untold,all.oneTold,all.toldThere,all.takenAgain,all.broke],
    [whole,missing.length,cases.length-missing.length,cases.length-missing.length,whole-retake.length,cases.length-whole]);
  return {cases,hash,stats:{mouse,grips,whole,missing,retake,beyond,start,dead,first}};
}

const contract=v=>[v.name,v.code,v.from,v.to,v.eye,v.yaw,v.pitch,v.moved,v.crouch,v.kept,v.oldLaunch,v.oldJump];
function compare(a,b){
  const affected=[];
  for(const [i,v] of a.cases.entries()){
    const next=b.cases[i];
    eq(contract(v),contract(next),'different action '+i);
    if(i>=936)eq(v,next,'changed hand '+i);
    const missing=v.told.length&&!next.told.length,retake=v.takenAgain&&!next.takenAgain;
    if(missing||retake)affected.push({i,code:v.code,name:v.name,from:v.from,to:v.to,
      before:v.end,after:next.end,missing:!!missing,retake:!!retake,first:next.firstStep,
      startsBlocked:blocked(next.kept),outside:outside(next.end),lookup:possible(next.end)});
  }
  const diff=(x,y,k)=>x.stats[k].filter(i=>!y.stats[k].includes(i));
  const tests=['missing','retake','beyond','dead','start','first'];
  const changes=Object.fromEntries(tests.map(k=>[k,{new:diff(b,a,k),restored:diff(a,b,k)}]));
  for(const k of ['missing','retake'])eq(changes[k].new,affected.filter(v=>v[k]).map(v=>v.i));
  return {base:a.hash,trial:b.hash,inputs:digest(a.cases.map(contract)),
    old:a.stats,current:b.stats,changes,affected};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [a,b,out,mode,...extra]=process.argv.slice(2);
  assert(out&&!extra.length&&['--make','--read','--strict'].includes(mode));
  const base=wide(a,true),trial=wide(b,false),report=compare(base,trial);
  // Refuse even an equal total if it trades one player's action for another.
  const bad=structuredClone(base),v=bad.cases;
  const lost=()=>v.flatMap((q,i)=>q.told.length?[]:[i]);
  const inaccessible=()=>v.flatMap((q,i)=>q.takenAgain===false?[i]:[]);
  v[185].told=[event(v[185])];v[0].told=[];
  bad.stats.missing=lost();eq(bad.stats.missing.length,base.stats.missing.length);
  eq(compare(base,bad).changes.missing,{new:[0],restored:[185]});
  v[437].takenAgain=true;
  const other=v.findIndex(r=>r.takenAgain&&r!==v[437]);assert(other>=0);
  v[other].takenAgain=false;
  bad.stats.retake=inaccessible();eq(bad.stats.retake.length,base.stats.retake.length);
  eq(compare(base,bad).changes.retake,{new:[other],restored:[437]});
  const swap=structuredClone(trial);[swap.cases[0],swap.cases[1]]=[swap.cases[1],swap.cases[0]];
  assert.throws(()=>compare(base,swap),{code:'ERR_ASSERTION'});
  const data=Buffer.from(JSON.stringify(report)+'\n');
  if(mode==='--make')write(out,data,{flag:'wx'});
  assert(read(out).equals(data));
  for(const k of Object.keys(report.changes))console.log(k,base.stats[k].length,'to',trial.stats[k].length,JSON.stringify(report.changes[k]));
  console.log('Lost outcomes SHA-256',sha(data));
  if(mode==='--strict'&&(report.affected.length||report.changes.beyond.new.length)){
    console.log('REFUSE lost outcomes',report.affected.length);process.exitCode=2;
  }
}
