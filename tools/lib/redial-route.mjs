// R741. Back to Security after outrunning the Lamplighter. Reuse only
// *inputs* from the earlier rehearsal, never the body, clock or patrol.
import assert from 'node:assert/strict';
import {route as sentry} from './postern-route.mjs';
import {itinerary as cross} from './return-xr-route.mjs';
import {itinerary as office} from './vigil-xr-route.mjs';
import {hash,hz,per,dt,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const box=map.hides[10],rack=map.jobs.find(j=>j.code==='J11'),W=XR.way.inside;
export const prefix='e9c79b7b9d05de9cf0e8a575836d8bd496f36634aaf7857fa87c7808c44d5526';
export const count=1301,from=32221,dawn=rules.night*hz-per+1;
eq([hz,per,dt,dawn,box.code,box.ex,box.ey,W.push,rack.room,rack.wx,rack.wy,rack.secs,XR.fix.in],
   [60,15,.25,43186,'H11',.9,15.05,.15,'office',25.4,36.2,8,.006]);
const pass=cross('rush'),wake=office('locker');
eq([pass.cut,pass.commands,wake.cut,wake.timeline[wake.cut-1].k],
  [914,'c4c70b17afe0fbf02356d15d72caf816337ad2bd0696db04a3f06a2326986694',1069,36388]);
export const routes={
  open:{open:true},edge:{edge:true},rush:{},walk:{walk:true},beam:{beam:true},early:{wait:29*hz},
  wait:{wait:41*hz},shallow:{shallow:true},stay:{stay:true},locker:{locker:true},unfixed:{locker:true,shallow:true}
};

export function route(path,options=routes[path]){
  const p=sentry('gaze'),{rows,timeline,labels}=p,home=rows.at(-1);
  eq([p.seed,p.commands,hash(rows),rows.length,timeline.at(-1).k],[19,prefix,prefix,count,from]);
  eq({...home,n:30},pass.rows[pass.cut-1]);
  const {open,edge,walk,beam,wait=0,shallow,stay,locker}=options;
  assert(Number.isInteger(wait)&&wait>=0&&wait%per===0);
  const back={};let k=from;
  function append(row,key='',n=row.n){
    assert(Number.isInteger(n)&&n>0&&(!key||!Object.hasOwn(back,key)),key);
    const id=key?'redial-'+key:'';
    do{
      const r=structuredClone(row);r.n=Math.min(hz,n);n-=r.n;k+=r.n;
      timeline.push({i:rows.length,k,label:n?'':id});rows.push(r);
    }while(n);
    if(key)back[key]=labels[id]=k;
  }
  if(wait)append(home,'wait',wait);
  const held=label=>pass.rows[pass.timeline.find(t=>t.label===label).i].left.pos;
  // An open hand after 149 mm, or another 2 mm before release.
  // An alternative walk covers the same floor with no sprint click.
  for(const {i,label} of pass.timeline.slice(pass.cut)){
    const row=structuredClone(pass.rows[i]),{left:l,right:r}=row;
    if(open)l.buttons[1]=0;
    if(edge&&['push-away','open-out','let-go-out'].includes(label))l.pos=held('hold-short');
    if(beam&&label==='side-box-start')r.buttons[0]=1;
    if(walk&&l.axes.slice(2).some(Boolean)){l.buttons[3]=0;row.n*=rules.player.run/rules.player.walk;}
    if(shallow&&label.startsWith('work-j11-'))l.pos=held('short-j11');
    append(row,label);
    if((edge||open)&&label==='outside-box')break;
  }
  if(locker){
    eq(rows.at(-1),wake.rows[wake.cut-1]);
    for(const {i,label} of wake.timeline.slice(wake.cut)){
      append(wake.rows[i],label);
      if(label==='look-out')break;
    }
  }
  if(stay||locker){
    append(home,'last',dawn-1-k);
    append(home,'six',1);
  }
  eq(hash(rows.slice(0,count)),prefix);
  const marks=Object.values(back);
  eq(timeline.slice(count).filter(t=>t.label).map(t=>t.k),marks);
  return {...p,path,options,back,rows,labels,timeline,commands:hash(rows),payload:{...p.payload,rows,marks}};
}
