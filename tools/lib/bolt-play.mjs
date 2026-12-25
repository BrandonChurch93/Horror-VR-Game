// R693. Run the actual input, collision, grip, session and rules
// code independently of Chromium, from the title on each attempt.
// node tools/lib/bolt-play.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hz,per,rules,hash} from './listener-walk.mjs';
import {point,close} from './crossing-play.mjs';
import {observePhone} from './bellwire-play.mjs';
import {staff} from './trolley-pass-play.mjs';
import {play as previous,stand} from './switchback-play.mjs';
import {route as old,look} from './switchback-route.mjs';
import {route,order,from,door,cut,watch,depths,isolate} from './bolt-route.mjs';
const eq=assert.deepStrictEqual;
export const play=(api,p)=>observePhone(api,p,stand,from,staff);
export const control=api=>previous(api,old('strafe'));
const centre=[door.x,door.y];
const fixed=(from-1)/hz;
const view=a=>[a.k,a.t,a.held,a.angle,a.worked,a.signal,a.pose];

export function travel(ref,before){
  const {steps,frames,beats,summary:s,receiver,plan:p}=ref;
  const {labels:l,opts:{stand:stop,request,receive,inside}}=p;
  const late=p.mode==='tablet',start=l.leavePhone,end=l.atLocker,shared=late?look+hz:from;
  const n=Math.ceil(shared/per);
  eq([p.last,s.steps,steps.length,frames.length,s.t,s.calls,beats.length],
    [late?cut:watch,p.last,p.last,p.rows.length-2,(p.last-1)/hz,Math.ceil(p.last/per),s.calls]);
  eq([s.tape,s.body,s.rules],[hash(p.rows),hash(steps),hash(beats)]);
  eq([l.receiver16,p.opts.off,start,l.gripH6,request,receive,inside],
    [from,shared,shared+2,end+1,end+1+depths.length,1+per*Math.ceil(request/per),receive+75]);
  eq([hash(steps.slice(0,shared)),hash(beats.slice(0,n))],
    [hash(before.steps.slice(0,shared)),hash(before.beats.slice(0,n))]);
  const early=a=>a.receiver.filter(x=>x.k<=shared).map(view);
  eq(early(ref),early(before));
  eq(s.changes,[...before.summary.changes,[receive,(receive-1)/hz,'entering'],
    ...late?[]:[[inside,(inside-1)/hz,'hidden']]]);
  eq(s.uses,[...before.summary.uses,[request,'free']]);
  eq(beats.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]),[[4200,15],[7740,11],[receive-1,5]]);
  eq(beats.filter(b=>b.input.leave).map(b=>b.step),[5295,16365]);
  eq(beats.filter(b=>b.input.fix===1).map(b=>b.step),
    Array.from({length:16},(_,i)=>from-1-(15-i)*per));
  const events=ref.events.filter(e=>e.step>=from-1);
  eq(events.map(e=>[e.t,e.type,e.job??e.who??e.hide]),[[fixed,'fixed','J2'],
    ...late?[[298.5,'hunt','lamp'],[300.75,'caught','lamp']]:[[300,'hide','H6']]]);
  if(late)eq([s.result.caughtBy,s.result.catchWhile,s.result.reason,s.result.jobsFixed,s.result.faultsAtEnd],
    ['lamp','getting in','caught',2,[]]);
  else eq(s.result,null);

  // Length is measured along the actual path, not the chord between
  // the two markers. Check heading as well: a sideways step changes
  // the route even if it preserves speed or vanishes by the next tick.
  let metres=0,running=0;
  const origin=steps[from-1].slice(0,2),stride=rules.player.run/hz;
  for(let k=from+1;k<=p.last;k++){
    const b=steps[k-1],a=steps[k-2],moving=k>=start&&k<=end;
    const id=p.mode+' step '+k,phase=k<receive?'free':k<inside?'entering':'hidden';
    eq(b.slice(4),[moving?'run':'still',phase,k<receive?-1:5,false,
      late&&k>=look&&k<look+hz,k===request],id);
    const pos=b.slice(0,2),d=point(pos,a);
    if(k>=receive){
      const u=Math.min(1,(k-receive+1)/(rules.player.hideEnter*hz));
      close(point(pos,stop.map((x,i)=>x+(centre[i]-x)*u)),0,id+' entering',1e-6);
      continue;
    }
    const j=k-start;
    close(b[2],Math.PI/2*Math.max(0,Math.min(1,1-(j+1)/hz)),id+' heading',1e-6);
    if(!moving){eq(d,0,id+' stopped');continue;}
    const theta=j<hz?((j%per)-(per-1)/2)*Math.PI/(2*hz):
      Math.atan2(stop[1]-origin[1],stop[0]-steps[start+hz-2][0]);
    close(b[0]-a[0],stride*Math.cos(theta),id+' east',1e-7);
    close(b[1]-a[1],stride*Math.sin(theta),id+' south',1e-7);
    close(d,stride,id+' distance',1e-9);
    metres+=d;running++;
  }
  eq(running,97);
  const reached=steps[end-1].slice(0,2);
  close(point(reached,stop),0,'stand',1e-6);
  const walk=hash(steps.slice(start-1,request).map(([x,z,yaw,,...rest])=>[x,z,yaw,...rest]));
  return {steps:s.steps,t:s.t,calls:s.calls,shared,start,end,request,receive,inside:late?null:inside,
    origin,reached,straight:point(reached,origin),running,metres,events,walk,body:s.body,rules:s.rules};
}

// Negative control: two button edges only, no changes to sample
// times, hand poses, head, sticks, AI, light or repair. Continue the
// same tape to the original contact step, even if no contact occurs.
export async function waitOnly(api,late){
  const p=route('tablet'),removed=[];
  eq(p.rows,late.plan.rows);
  for(const {i,k} of p.timeline){
    if(k<=from||!p.rows[i].left.buttons[4])continue;
    p.rows[i].left.buttons[4]=0;
    removed.push(k);
  }
  eq(removed,[look,look+hz]);p.windows=p.windows.slice(0,2);
  p.commands=hash(p.rows);
  const q=await play(api,p),s=q.summary;
  eq([q.steps.length,q.beats.length],[cut,late.beats.length]);
  eq(hash(q.steps.slice(0,from)),hash(late.steps.slice(0,from)));
  for(let j=from;j<cut;j++){
    const b=late.steps[j].slice();
    b[8]=false;
    eq(q.steps[j],b,'delay control '+(j+1));
  }
  const after=q.beats.filter(b=>b.step>=from),screen=[],differences=[];
  for(const [i,a] of q.beats.entries()){
    const b=late.beats[i];
    if(a.step<from){eq(a,b,'before check '+a.step);continue;}
    // The tablet is an input to the rules. Compare without it, not
    // without the rest of the player state. Compare the hunter separately.
    eq([a.step,a.t,a.guard,a.guardNode,a.input],
       [b.step,b.t,b.guard,b.guardNode,{...b.input,tablet:false}],'wait input '+a.step);
    if(b.input.tablet)screen.push(a.step);
    if(hash(a.actors[1])!==hash(b.actors[1]))differences.push(a.step);
  }
  eq(screen,[17865,17880,17895,17910]);
  const sight=after.filter(b=>b.actors[1].sees).map(b=>b.t);
  const result={removed,screen,differences,commands:p.commands,body:s.body,rules:s.rules,steps:s.steps,t:s.t,
    events:q.events.filter(e=>e.step>=from),sight,phase:q.steps.at(-1)[5],
    end:s.result?.catchWhile??null,hunter:s.result?.caughtBy??null};
  // The later start alone was enough on this seed. A changed detection
  // tick, pursuit or capture must invalidate this comparison, even if
  // the player still loses the night on both routes.
  eq(differences,[],'Lamplighter changed with the tablet down');
  eq(sight,Array.from({length:10},(_,i)=>298.5+i*per/hz));
  eq(result.events,late.events.filter(e=>e.step>=from));
  eq(result.events,[{step:17910,t:298.5,type:'hunt',who:'lamp'},
                    {step:18045,t:300.75,type:'caught',who:'lamp'}]);
  eq([result.steps,result.t,result.phase,result.end,result.hunter],
    [cut,300.75,'entering','getting in','lamp']);
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),base=await control(api),records={};
  console.log('Controls',JSON.stringify(isolate()));
  for(const k of order){
    records[k]=await play(api,route(k));
    console.log('Travel',k,JSON.stringify(travel(records[k],base)));
  }
  console.log('Wait only',JSON.stringify(await waitOnly(api,records.tablet)));
}
