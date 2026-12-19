// Lead 956, R452. Extend the exact QA 7 continuous walk with a return
// to the window. The H20 and flashlight-off walks are separate visits.
import assert from 'node:assert/strict';
import {museum,walker} from './shelter-route.mjs';
import {run,visits} from './fault-route.mjs';
import {digest} from './locker-night.mjs';
import {pins} from './comfort-release.mjs';

const eq=assert.deepEqual;
export const originalTrace='13970f27e14ddc61e327fd3efa0cc1cf96aa8475c43ff25b1251d07307323ae7';
const originalRoute='0de9babc894f72d5beef2f46ab6e636eb5e39de1657a5d0172b55086dbe2a985';
export const names=['statue','lamp','listener'];
export const surfaces=['desktop','quest','stereo'];

export async function route(dir,id){
  const release=pins(id),m=await museum(dir,release),seed=83;
  m.xr=(await m.pkg.site.load('src/xr/numbers.js')).XR;
  const spec=visits.find(v=>v.code==='J3');
  eq([spec.seed,m.hz,m.period],[seed,60,15]);
  const p=run(m,spec),{shots}=p.row;
  eq([digest(p.row),p.row.trace,digest(p.commands)],[originalRoute,originalTrace,p.row.stats.commands]);
  const replay=k=>{
    const w=walker(m,seed);
    for(const {tablet:screen,...input} of p.commands.slice(0,k))w.step({...input,screen});
    return w;
  };
  const w=replay(shots.end);
  eq(w.stats(),p.row.stats);
  const j=m.data.map.jobs.find(x=>x.code==='J8');
  w.go(m.g.cell(j.x,j.y));
  w.step({turn:[Math.atan2(w.b.x-46,w.b.z-34)-w.b.yaw,Math.atan2(.35-w.b.eye,w.away(46,34))-w.b.pitch]});
  w.wait(60);
  const at=shots.before;
  eq([w.b.steps,w.n.jobs.length,w.n.F.haze,w.n.jobs[0].fixedAt,w.stats().maxGap],[4578,1,false,58.75,0]);
  const window=replay(at);
  for(const k of ['x','z','yaw','pitch','eye'])assert(Math.abs(window.b[k]-w.b[k])<1e-9,k);
  const main={commands:w.commands,stats:w.stats(),shots:{before:at,break:shots.break,one:shots.break+m.hz,
    three:shots.floor-m.hz,floor:shots.floor,alarm:shots.alarm,ready:shots.ready,half:shots.half,
    last:shots.fixed-1,fixed:shots.fixed,green:shots.green,clear:shots.clear,end:shots.end,return:w.b.steps}};
  function figure(kind){
    const s=kind==='hide'?walker(m,seed):replay(at);
    let h=null;
    if(kind==='hide'){
      h=s.aim('H20',true);
      assert(s.n.hideOpen[h.i]);
      s.step({use:true});s.wait(180);
      const yaw=Math.atan2(h.x-h.lx,h.z-h.lz);
      s.step({turn:[yaw-s.b.yaw,-s.b.pitch]});
      eq([s.b.phase,s.b.hidden],['hidden',h.i]);
    }
    s.wait(shots.floor-s.b.steps,{flashlight:false});
    eq([s.b.torch,s.b.tablet,s.n.F.haze,s.n.jobs[0].code,s.n.t],[false,false,true,'J3',37.5]);
    const {x,z,yaw,pitch}=s.b;
    // The middle of the H20 view hits a partition. The existing
    // play-hidestood.placesFor search gives +25 degrees from the way out.
    const azimuth=yaw-(h?25:0)*Math.PI/180;
    const place=[x-3*Math.sin(azimuth),z-3*Math.cos(azimuth)];
    assert(s.body.ok(...place),'stand-in on blocked floor '+kind+' '+place);
    const start=h?[h.ex,h.ez]:[x,z];
    assert(s.body.clearLine(...start,...place),'blocked ray '+kind);
    return {commands:s.commands,stats:s.stats(),at:shots.floor,pose:[x,z,yaw,pitch],
      which:kind,hide:h?.code??null,place,changes:s.changes};
  }
  const open=figure('open'),hide=figure('hide');
  const facts={seed,row:p.row,main:main.stats,open:open.stats,hide:hide.stats,changes:hide.changes,
    openMark:open.place,hideMark:hide.place};
  return {m,release,facts,main,open,hide,reference:p.trace};
}
