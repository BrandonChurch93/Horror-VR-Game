// R692. Replay the three visits with independent controller, body,
// rule and prop instances. Compare strides by distance, not wall time.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hz,per,rules,hash} from './listener-walk.mjs';
import {close,point} from './crossing-play.mjs';
import {route as before,from as tent} from './bellwire-route.mjs';
import {replayPhone,passage,play as previous,travel as earlier} from './bellwire-play.mjs';
import {route,order,from,look,green,windows,last,saved,isolate} from './switchback-route.mjs';
const eq=assert.deepStrictEqual;
export const take=17567,stand=17512;
export const play=(api,p)=>replayPhone(api,p,stand,green);
export async function original(api){
  const old=await previous(api,before('now')),walk=earlier(old);
  eq([walk.moving,walk.running,walk.t,old.summary.result.faultsAtEnd],[951,919,299,['J2']]);
  return old;
}
export function travel(ref,old){
  const {steps,plan:p,summary:s,receiver}=ref;
  const walk=passage(ref,'now',['lamp','idle',333],[take,green],windows.at(-1));
  const {labels:l,opts:{route:legs}}=p;
  eq([p.opts.depart,p.last,l.atPhone,l.takePhone,l.readyPhone,l.showResult,l.lowerResult],
    [tent,last,stand,take,take-1,look,look+hz]);
  eq([s.result.jobs,s.result.jobsFixed,s.result.faultsAtEnd,s.result.reason],[['J6','J2'],2,[],'caught']);
  eq([hash(steps.slice(0,from)),hash(ref.beats.filter(b=>b.step<from))],
    [hash(old.steps.slice(0,from)),hash(old.beats.filter(b=>b.step<from))]);
  eq([walk.moving,walk.running,legs.length],[951,919,10]);
  const shifts=[];
  let worst=0;
  for(const [j,g] of legs.entries()){
    const {start:a,last:b,...meta}=g,{start:c,last:d,...prior}=old.plan.opts.route[j];
    eq(meta,prior);eq(d-c,b-a);shifts.push(c-a);
    for(let k=a;k<=b;k++){
      const x=steps[k-1],y=old.steps[c+(k-a)-1];
      const gap=point(x.slice(0,2),y);
      close(gap,0,'route mismatch '+k,1e-9);worst=Math.max(worst,gap);
      eq(x.slice(4),y.slice(4),'stride '+k);
    }
  }
  eq(shifts,[0,1,2,2,2,3,4,4,4,4].map(turns=>turns*hz));
  eq([l.atPhone+saved,l.takePhone+saved],[old.plan.labels.atPhone,old.plan.labels.takePhone]);
  const inputs=p.timeline.filter(x=>x.k>from&&x.k<=stand).map(({i,k})=>{
    const {left,right,n}=p.rows[i];
    return [k,n,left.axes[2],left.axes[3],left.buttons[3],right.axes[2]];
  });
  const ticks=f=>inputs.reduce((a,row)=>a+(f(row)?row[1]:0),0);
  const clicks=ticks(r=>r[4]),turn=ticks(r=>r[5]),strafe=ticks(r=>r[2]);
  eq([clicks,turn,inputs[0].slice(2),inputs.at(-1)[0]],[1,hz,[0,-1,1,0],stand]);
  eq(strafe,legs.filter(g=>!g.axis&&g.speed===rules.player.run).reduce((a,g)=>a+1+g.last-g.start,0));
  eq(receiver.map(q=>q.k),p.timeline.filter(t=>t.k>=stand).map(t=>t.k));
  const facing=p.mode==='look'?Math.PI:Math.PI/2;
  for(let k=stand;k<=last;k++){
    const t=p.mode==='look'?Math.min(1,Math.max(0,(k-look+1)/hz)):0;
    close(steps[k-1][2],(1+t)*Math.PI/2,'heading '+k,1e-6);
  }
  close(steps.at(-1)[2],facing,'last heading',1e-6);
  eq(ref.beats.filter(b=>b.input.fix===1).map(b=>b.step),
    Array.from({length:16},(_,i)=>green-1-(15-i)*per));
  return {...walk,worst,shifts,clicks,turn,strafe,facing,grip:take,green};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),old=await original(api);
  console.log('Controls',JSON.stringify(isolate()));
  for(const k of order)console.log('Walk',k,JSON.stringify(travel(await play(api,route(k)),old)));
}
