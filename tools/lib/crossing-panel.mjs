// R688. Four measured button faces. Compare the real fingertip and
// the time on the repair, rather than treat a drawn hand as a press.
import assert from 'node:assert/strict';
import {hash,dt} from './listener-walk.mjs';
import {names,faces} from './trolley-keys.mjs';
import {XR} from '../../src/xr/numbers.js';
import {close,point,keySteps} from './crossing-play.mjs';
const eq=assert.deepStrictEqual;
const short=name=>name.slice('reset_key_'.length);
const labels=names.map(short);
eq(labels,['1','5','9','enter']);
const zero=Array(7).fill(0);
const gap=(a,b,id,e=2e-7)=>close(point(a,b),0,id,e);

export function keypad(v,p,ref){
  const panel=v.log.filter(r=>r.phase==='night'&&r.game.steps>=6381&&r.game.steps<=6710);
  eq(panel.map(r=>r.game.steps),ref.panel.map(q=>q.k));
  if(v.mode==='quiet'){eq(panel,[]);return null;}
  assert(panel.length>0);
  const fingers=[],changes=[],reach=[];
  for(const [i,r] of panel.entries()){
    const a=ref.panel[i],b=r.keys,tip=r.grasp.tip,id=v.mode+' panel '+a.k;
    const turns=keySteps.filter(k=>k<a.k).length,turn=turns===16?-1:Math.floor(turns/4);
    eq([r.t,r.game.pace,r.game.phase,r.game.torch,r.game.tablet,r.player.room],
       [a.t,'still','free',false,false,'armour'],id);
    eq([r.controls.left.buttons,r.controls.right.buttons,r.controls.left.axes.slice(2)],[zero,zero,[0,0]],id);
    eq([b.real,b.adopted,b.told,b.drawn,b.parts,b.parts.length,r.caps.length],
       [true,false,true,false,b.buttons,4,4],id+' real keys');
    eq([b.broken,b.use,b.pressed,b.turn,r.alerts[0].worked,r.strobe,r.tell.set,r.tell.colour],
       [a.broken,a.use,a.pressed,a.turn,a.work,a.strobe,a.signal,a.signal],id+' presentation');
    eq([a.turn,a.work,b.parts.map(q=>q.ring)],[turn,turns*dt,names.map((_,j)=>j===turn)],id+' order');
    gap(tip,a.tip,id+' tip');
    const previous=v.log[r.i-1].keys;
    for(const [j,q] of b.parts.entries()){
      const [x,y,z]=faces[j],g=r.caps[j],before=previous.parts[j];
      eq([q.body,q.kind,q.measured,q.back,q.to,g.body,g.kind,g.lo,g.hi,g.value],
        [names[j]+'@J6','button',true,true,(j+1)/4,q.body,'slide',j/4,(j+1)/4,q.value],id+' mesh '+j);
      close(q.value,a.values[j],id+' cap '+j,2e-7);
      close(q.value,-.002*q.local,id+' travel '+j,1e-9);
      gap(q.face,[x+q.value,y,z],id+' face '+j);
      gap(q.looks,[1,0,0],id+' normal',1e-12);
      gap(q.face,g.at.map((t,k)=>t+q.lift*q.looks[k]),id+' front',1e-12);
      if(previous.broken){
        const depth=before.face[0]-tip[0];
        close(q.side,Math.hypot(before.face[1]-tip[1],before.face[2]-tip[2]),id+' offset');
        close(q.depth,depth,id+' to cap');
        close(q.fromRest,depth-(previous.turn===j?before.value:0),id+' from rest');
      }
    }
    const expected=turn<0?null:'Hold the ringed key: '+(turn+1)+' of 4 ('+(4-a.work).toFixed(1)+' s)';
    eq(r.prompt,expected,id+' instruction');
    if(!changes.length||turn!==changes.at(-1)[1])changes.push([a.k,turn,b.pressed,a.work,r.prompt]);
    fingers.push([a.k,tip,b.pressed,b.use,b.parts.map(q=>q.value),r.tell.set,r.prompt]);
  }
  const at=k=>panel.find(r=>r.game.steps===k);
  for(const [j,name] of labels.entries()){
    const k=p.labels['touch'+name],miss=at(k-1),hit=at(k),n=keySteps[4*j+3],end=at(n+1);
    eq(k,p.labels['short'+name]+1);
    const test=[miss,hit].map((r,i)=>{
      const tip=r.grasp.tip,q=r.keys.parts[j],d=faces[j][0]-tip[0];
      close(d,i?.010:.005,name+' approach',2e-7);
      close(q.fromRest,d,name+' contact',2e-7);
      assert(q.side<2e-7);
      eq([q.fromRest>=XR.fix.in,r.keys.pressed,r.keys.use],[!!i,i?j:-1,!!i],name+' touch');
      return [r.game.steps,d,q.side,r.keys.pressed];
    });
    eq([end.keys.pressed,end.keys.turn,end.alerts[0].worked],[j,j===3?-1:j+1,j+1],name+' release');
    reach.push({name,test,paid:keySteps.slice(4*j,4*j+4),next:end.keys.turn});
  }
  eq(changes.map(q=>q[1]),[0,1,2,3,-1]);
  return {n:panel.length,trace:hash(fingers),changes,reach};
}
