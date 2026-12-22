// Require the same measured inputs, gameplay and landing. A positive
// result here verifies the COMPARISON. Reject the drawing change when it
// leaves a different physical position or makes release less continuous.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {load,original} from './carry-loss-live.mjs';
import {hash} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
const eq=assert.deepEqual;
function report(path,kind){
  const lines=read(path,'utf8').trimEnd().split('\n');
  const data=lines.filter(l=>l.startsWith('{'));eq(data.length,1);
  const d=JSON.parse(data[0]),id=hash(d);
  if(kind==='matrix')assert(lines.includes('Carry matrix '+id+' '+d.history+' 72 7'));
  else assert(lines.includes('Verified carry '+id+' '+kind+' 16'));
  return d;
}
const range=v=>[Math.min(...v),Math.max(...v)];
export function decision(a,b,x,y){
  eq([a.mode,b.mode,a.summary.game,x.trial,y.trial],['original','trial',original,false,true]);
  eq([a.card,a.version,a.program,a.commands,a.independent,a.simulation,a.requests,a.negative],
    [b.card,b.version,b.program,b.commands,b.independent,b.simulation,b.requests,b.negative]);
  assert.notEqual(a.summary.js,b.summary.js);eq(a.negative,16);
  eq([x.histories.length,x.history,x.histories[0][3]],[80,hash(x.histories),a.simulation]);
  eq(x.histories,y.histories);eq(x.history,y.history);
  eq([x.rows.length,x.resets.length,y.rows.length,y.resets.length],[72,7,72,7]);
  eq(x.resets.slice(0,6),y.resets.slice(0,6));
  const label=r=>[r.side,r.height,r.loss,r.kind].join('/');
  eq(new Set(x.rows.map(label)).size,72);
  const ranges=[],releases=[],swings=[],interpolation=[];
  for(const [i,r] of x.rows.entries()){
    const s=y.rows[i],before=r.drop,after=s.drop;
    eq([label(r),r.swing],[label(s),s.swing]);
    const {jump,...rest}=before;eq({...after,jump},before);assert(rest.contact>=rest.step);
    if(r.kind==='closed'){
      eq([r.points.length,s.points.length],[6,6]);
      eq([s.jump,s.glance,s.recovery],[0,0,0]);
      eq([r.turn,r.walk,r.drop],[s.turn,s.walk,s.drop]);
      assert(r.jump>0&&r.recovery>0);
      for(const [k,q] of r.points.entries()){
        const z=s.points[k];eq([z.offset,q.predicted,z.predicted,q.step],[0,z.split,z.split,z.step]);
        if(r.loss==='grip'&&k===4){
          // On the last moving picture the original uses one step
          // less yaw than the input, not the remembered grip.
          assert(q.split>0);interpolation.push(q.split);
        }else eq([q.split,q.offset],[0,z.split]);
        assert(z.split>0);ranges.push(z.split);
      }
    }else{
      releases.push([label(r),jump,after.jump]);
      if(r.loss==='grip'){
        assert(before.speed>0&&r.swing>0);swings.push([label(r),before.speed]);
      }else eq(before.speed,0);
    }
  }
  const old=x.resets.at(-1),fresh=y.resets.at(-1);
  eq(old.mode,'tins');eq(old.takes,fresh.takes);eq([old.split,fresh.fromNew],[0,0]);assert(fresh.split>0);
  eq([a.checkpoints.length,b.checkpoints.length],[11,11]);
  for(const [i,q] of a.checkpoints.entries()){
    const z=b.checkpoints[i];eq([q.label,q.k,q.split,z.offset,z.split],[z.label,z.k,0,0,q.offset]);
  }
  const A=a.details,B=b.details;
  eq([A.walk,A.turn,A.firstFall,A.landed,A.contactStep,A.gripSpeed],
    [B.walk,B.turn,B.firstFall,B.landed,B.contactStep,B.gripSpeed]);
  eq([B.atLoss,B.glance,B.farLoss,B.recovery],[0,0,0,0]);
  for(const d of [A,B])eq([d.walk,d.turn,d.shownWalk,d.shownTurn,d.firstFall],[200,-18,166.666667,-16.5,2.725]);
  assert(A.atLoss>0&&A.glance>0&&A.recovery>0&&A.farLoss>0&&A.gripSpeed>0);
  const split=b.checkpoints.some(p=>p.split!==0),worse=B.release>A.release;
  const unchanged=swings.length;
  eq([ranges.length,releases.length,unchanged,interpolation.length],[144,48,12,6]);
  return {eligible:!split&&!worse&&!unchanged,split,worse,unchanged,
    closed:ranges.length,splitMM:range(ranges),controlTurnMM:range(interpolation),releases:releases.length,
    increased:releases.filter(([,u,v])=>v>u).length,
    decreased:releases.filter(([,u,v])=>v<u).length,
    speed:range(swings.map(r=>r[1])),history:x.history,normal:A,trial:B};
}
function count(A,B,n,eye){
  let changed=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const j=3*(y*2*n+x+eye*n);
    if(A[j]!==B[j]||A[j+1]!==B[j+1]||A[j+2]!==B[j+2])changed++;
  }
  return changed;
}
export async function pixels(a,b,base,trial){
  const first=load(base,a.summary.game),second=load(trial,b.summary.game);
  eq([first.visit,second.visit,first.observations,second.observations],
    [a.visit,b.visit,a.observations,b.observations]);
  const shots=first.v.shots,n=first.v.eye,table=[];
  eq([shots.length,second.v.shots.length],[10,10]);
  for(const [i,s] of shots.entries()){
    const t=second.v.shots[i];
    eq([s.label,s.index,s.step,s.clock,s.frames[0].rig],[t.label,t.index,t.step,t.clock,t.frames[0].rig]);
    const get=async (q,dir,r)=>{
      const f=q.frames[0];eq(r.images[i],[q.label,f.image.rgb,...f.gl.map(g=>g.hash)]);
      return (await unpack(q,file=>read(join(dir,file)),n))[0];
    };
    const A=await get(s,base,a),B=await get(t,trial,b);
    const changed=[0,1].map(e=>count(A,B,n,e));
    const altered=!!first.v.log[s.index].loss;
    eq(changed.map(v=>v>0),[altered,altered],s.label);
    table.push([s.label,...changed]);
  }
  return table;
}
const changed=[
  q=>q[1].commands='',q=>q[1].program='',q=>q[1].version='',q=>q[0].independent='',
  q=>q[1].simulation='',q=>q[1].checkpoints[0].split=0,
  q=>q[0].details.landed[2]+=.001,q=>q[1].details.contactStep++,q=>q[2].histories.pop(),
  q=>q[3].rows[0].drop.speed++,q=>q[2].rows[1].drop.contact++,q=>q[2].rows[0].points[0].step++,
  q=>q[3].resets[0].holding=-1,q=>q[3].resets.at(-1).fromNew++,q=>q[3].rows[0].recovery++
];
if(pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,trial,before,after,oldCases,newCases,...extra]=process.argv.slice(2);eq(extra,[]);
  const q=[report(before,'original'),report(after,'trial'),report(oldCases,'matrix'),report(newCases,'matrix')];
  const out=decision(...q);out.pixels=await pixels(q[0],q[1],base,trial);
  for(const edit of changed){const r=structuredClone(q);edit(r);assert.throws(()=>decision(...r));}
  out.negative=changed.length;out.reports=q.map(hash);
  console.log(JSON.stringify(out));
  console.log('Carry verdict',hash(out),out.eligible?'ACCEPT':'REJECT');
}
