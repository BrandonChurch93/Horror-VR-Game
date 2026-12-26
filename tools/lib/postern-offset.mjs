// R740. Can the guard keep sight of the Lamplighter by changing
// only the physical position of the left controller after the pull?
// node tools/lib/postern-offset.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {route} from './postern-route.mjs';
import {stage} from './postern-room.mjs';
import {inspectInput} from './postern-depth.mjs';
import {hash,hz} from './listener-walk.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,off=shift('left');
const samples=['slit','light',...Array.from({length:8},(_,j)=>'light-'+(j+1)),'dark','search-1','search-2',0,18];
const grip=a=>a.left.pos.map((x,i)=>x+off[i]);
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// Start after release, not in the middle of an active grip. Lift near
// the face. The next controller sample is a quarter second later; only
// the two endpoints are measured, not a continuous path between them.
function reach(tape,lift,target){
  const {move:m,rows,timeline}=tape;
  const locate=k=>grip(rows[timeline.find(e=>e.k===k).i]);
  const from=locate(m.entry),rest=locate(m.rest);
  eq([m.rest-m.entry,m['light-1']-m.light,m['search-2']-m.dark,hz],[30,15,30,60]);
  const changed=[];
  for(const {i,k} of timeline){
    if(k<=m.entry||k>=m['search-2'])continue;
    const v=k<m.rest?mix(from,lift,(k-m.entry)/30):k<=m.light?lift:
      k>m.dark?mix(target,rest,(k-m.dark)/30):target;
    const a=rows[i];eq(a.left.buttons[1],0);
    a.left.pos=v.map((x,j)=>Math.fround(x-off[j]));
    changed.push(k);
  }
  eq(tape.payload.rows,rows);
  for(const [k,pos] of [[m.light,lift],[m['light-1'],target],[m.dark,target]])
    assert(Math.hypot(...locate(k).map((v,i)=>v-pos[i]))<1e-6);
  tape.commands=hash(rows);
  return changed;
}
const visibility=e=>[e.projected,e.visible,e.count.head??0,e.count.bulb??0,
  e.blocked,e.tablet.feed??0,e.count.feed??0,e.tablet.tiles??0,e.count.tiles??0];
export async function offset(){
  const f=await stage(),a=route('check'),b=route('check');
  const lift=[.06,1.46,-.31],target=[.16,1.46,-.48];
  eq([XR.tablet.up,XR.tablet.near,XR.tablet.inside],[.16,.30,38]);
  eq(a.commands,b.commands);const changed=reach(b,lift,target);
  const delta=[];
  for(const [i,row] of a.rows.entries()){
    const other=b.rows[i];
    eq({...row,left:{...row.left,pos:other.left.pos}},other);
    if(hash(row)!==hash(other))delta.push(a.timeline[i].k);
  }
  eq(delta,changed);eq(a.timeline,b.timeline);
  const base=await inspectInput(f,a,samples),side=await inspectInput(f,b,samples);
  eq({...side.proof,commands:a.commands},base.proof);
  eq(side.proof.patrol.discover.map(e=>e[0]),[333.75]);
  eq(side.proof.result,336.25);
  for(const key of ['starts','screens','result','steps','rules','body','events','seal','calls','draws','ages','leaves','flickers','cut','second'])
    eq(side.vr[key],base.vr[key],key);
  eq(side.vr.pages.map(({corners,...p})=>p),base.vr.pages.map(({corners,...p})=>p));
  const compare=[];
  for(const [i,x] of base.depth.rows.entries()){
    const y=side.depth.rows[i];
    eq({...x,eyes:y.eyes},y);
    const plain=x.eyes.map(visibility),moved=y.eyes.map(visibility);
    // Count local geometry only. This is not a brightness or comfort test.
    // Omit the moving tablet's first and last partial frames from the test
    // for full feed and button coverage. They remain in the report.
    if(/^light-[1-8]$/.test(x.t)){
      for(const [e,eye] of y.eyes.entries()){
        const other=x.eyes[e];
        eq(eye.projected,other.projected);eq(other.visible,0);
        assert(eye.visible>0&&eye.count.head>0&&eye.count.bulb>0);
        for(const id of ['feed','tiles']){
          assert(eye.tablet[id]>0);eq(eye.tablet[id],eye.count[id]);
        }
        assert(Object.keys(eye.blocked).every(id=>['armour_wood','armour_floor'].includes(id)));
      }
    }
    if(x.t==='light-1'){
      eq(plain.map(e=>e.slice(0,2)),[[781,0],[790,0]]);
      eq(moved.map(e=>e.slice(0,2)),[[781,773],[790,783]]);
    }
    if(['slit','search-2',0,18].includes(x.t))eq(plain,moved);
    console.log('Wrist',x.t,x.k,JSON.stringify([plain,moved]));
    compare.push([x.t,x.k,plain,moved]);
  }
  const report={lift,target,changed,commands:b.commands,control:base.depth.vr,offset:side.depth.vr,
    events:side.vr.events,proof:hash(side.proof),base:hash(base.depth),side:hash(side.depth),
    result:side.proof.result,pages:side.vr.pages.filter(p=>p.k>=b.move.light).map(p=>[p.k,p.corners]),compare:hash(compare)};
  console.log('Offset',hash(report),JSON.stringify(report));
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await offset();
