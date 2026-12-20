// A separate playable variation, never the control for the beam duration.
// Turn left with the mouse and keep sneaking by rotating W through D to S.
// The input layer uses whole pixels. Check the resulting drift, do NOT
// straighten the player or swap in another view after the fact.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest} from './locker-night.mjs';
import {model,simulate,schedules,hz,period} from './last-beam-plan.mjs';

const eq=assert.deepEqual;
export const start=574.5*hz,back=577.5*hz;
const sensitivity=.0022,unit=Math.round(Math.PI/4/sensitivity);
const down=k=>['keydown','Key'+k],up=k=>['keyup','Key'+k];
const forward=[down('D'),up('W'),down('S'),up('D')];
const returnToW=[down('D'),up('S'),down('W'),up('D')];

export function glance(prepared){
  const {off,commands}=schedules(prepared)[1],tape=new Map(commands);
  for(const [at,keys,direction] of [[start,forward,-1],[back,returnToW,1]]){
    for(const [i,key] of keys.entries()){
      const k=at+i*period,g=tape.get(k)??[];
      // All existing pitch and path corrections stay in the same update.
      assert(g.length===0||g.length===1&&g[0][0]==='mousemove'&&g[0][2]===0);
      tape.set(k,[key,['mousemove',direction*unit+(g[0]?.[1]??0),0]]);
    }
  }
  const all=[...tape].sort(([a],[b])=>a-b);
  eq(digest(all),'80ca4983725375852c18e08c5cd337d8122a61d8cc5178759fd1125387ad5f97');
  eq(all.filter(([k])=>k<start||k>back+3*period),commands.filter(([k])=>k<start||k>back+3*period));
  eq(all.filter(([k])=>k>=start&&k<start+period*4).map(v=>v[1][1][1]),[-476,-238,-476,-304]);
  eq(all.flatMap(([k,g])=>g.some(c=>c[1]==='KeyF')?[k]:[]),
    commands.flatMap(([k,g])=>g.some(c=>c[1]==='KeyF')?[k]:[]));
  return {off,commands:all};
}

export function deviation(late,turned){
  const a=late.traces,b=turned.traces;
  eq([a.length,b.length],[34636,34636]);eq(late.final.result,turned.final.result);
  eq(late.final.faults,turned.final.faults);
  eq(late.story,turned.story);
  eq(digest(a.slice(0,start)),digest(b.slice(0,start)));
  let max=0,at=-1,last;
  for(let i=start;i<a.length;i++){
    const u=a[i],v=b[i];
    eq([u[0],v[0],u[3],v[3]],[i+1,i+1,1.62,1.62]);
    eq([u[5],...u.slice(6)],[v[5],...v.slice(6)]);
    eq(v.slice(6),['free',false,false,-1]);
    const count=Math.min(4,1+Math.floor((i-start)/period));
    assert(Math.abs(v[4]-u[4]-count*unit*sensitivity)<1e-10);
    last=Math.hypot(u[1]-v[1],u[2]-v[2]);
    if(last>max){max=last;at=i+1;}
  }
  assert(max>0&&max<.01);
  const pick=s=>[s.seen,s.mode,s.flash,s.player[2],s.lamp];
  eq(turned.senses.map(pick),late.senses.map(pick));
  for(const t of turned.beats.filter(r=>r.t>=start/hz))eq(t.pose[6],'sneak');
  return {sameSteps:start,fullTurn:start+3*period+1,degrees:4*unit*sensitivity*180/Math.PI,
    changed:a.length-start,max,at,last};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,prepared]=process.argv.slice(2),m=await model(dir);
  const tape=glance(prepared),expected=simulate(m,schedules()[1]),turned=simulate(m,tape);
  console.log('Separate look back; forecast only',digest(tape.commands),tape.commands.length,
    turned.commands.length,turned.summary.result,turned.summary.metres);
  console.log('changed moves',JSON.stringify(tape.commands.filter(([k])=>k>=start&&k<back)));
  console.log(deviation(expected,turned));m.pkg.site.clean();
}
