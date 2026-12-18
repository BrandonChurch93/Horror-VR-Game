// QA 2. Make a prediction *before* inspecting a night's events.
// The game fixes times at midnight, not repair IDs. Rebuild the pool
// from the last player node when a break falls due. Never copy a job
// from the game's choice, a future callback or the final results screen.
import assert from 'node:assert/strict';
import {museum,walker} from './shelter-route.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual;
export const routes=['office','plant','court'];

// Independent graph search: queue relaxation with the lengths of the
// actual links, rounding to centimetres only at the end of a path.
function walks(nav){
  const rows=new Map(),{indptr,indices,x,y,N}=nav;
  return origin=>{
    if(!rows.has(origin)){
      const d=new Float64Array(N).fill(Infinity),inQueue=new Uint8Array(N),queue=[origin];
      d[origin]=0;
      for(let k=0;k<queue.length;k++){
        const u=queue[k];inQueue[u]=0;
        for(let j=indptr[u];j<indptr[u+1];j++){
          const v=indices[j],to=d[u]+Math.hypot(x[u]-x[v],y[u]-y[v]);
          if(d[v]<=to)continue;
          d[v]=to;
          if(!inQueue[v]){inQueue[v]=1;queue.push(v);}
        }
      }
      const row=Object.fromEntries(nav.jobs.map(j=>[j.code,Math.round(d[j.node]*100)]));
      assert(Object.values(row).every(Number.isSafeInteger));
      rows.set(origin,row);
    }
    return rows.get(origin);
  };
}

export async function setup(dir){
  const m=await museum(dir),{site}=m.pkg,{rules,nav,map}=m.data;
  const {seed}=JSON.parse(site.read('config/showcase.json'));
  const {rngOf}=await site.load('src/sim/night.js');
  eq([seed,rules.wakes,rules.wakeClear,rules.wakeWait,rules.wakeTell,
    rules.jobs.count,rules.jobs.jitter,rules.jobs.minWalk,rules.exit,rules.dt],
    [1912,[30,270,510],20,20,5,3,15,25,false,.25]);
  eq(nav.hides.map(h=>[h.code,h.group]),map.hides.map(h=>[h.code,h.group]));
  eq(nav.jobs.map(j=>[j.code,j.wing]),map.jobs.map(j=>[j.code,j.wing]));
  eq([nav.jobs.length,nav.hides.length,nav.creatures.map(x=>x.id)],
    [12,23,['statue','lamp','listener']]);
  return {...m,walks:walks(nav),rngOf,seeds:Array.from({length:10},(_,i)=>seed+i)};
}

export function draw(m,seed){
  const {nav,rules:r}=m.data,{jobs:j}=r;
  // Reuse only the pinned uniform random primitive. Consume the setup
  // stream in the specified order, independently of the night object.
  const uniform=m.rngOf(Math.imul(seed+1,2654435761));
  const take=list=>list[Math.floor(uniform()*list.length)];
  const groups=[...new Set(nav.hides.map(h=>h.group))].sort();
  const group=g=>nav.hides.filter(h=>h.group===g).map(h=>h.code);
  eq(groups.map(g=>group(g).length),[8,3,2,2,2,2,2,2]);
  const closed=groups.filter(g=>g!=='keep').map(g=>take(group(g)));
  const spots=nav.hides.map(h=>h.code),shut=spots.filter(c=>closed.includes(c));
  const open=spots.filter(c=>!closed.includes(c));
  eq([open.length,shut.length],[16,7]);
  const order=nav.creatures.map(c=>c.id);
  for(let n=order.length;n>1;n--){
    const ix=Math.floor(uniform()*n),v=order[ix];order[ix]=order[n-1];order[n-1]=v;
  }
  const wakes=order.map((who,i)=>({who,due:r.wakes[i]}));
  const slots=Array.from({length:j.count},(_,i)=>{
    const target=j.first+i*(r.night-j.first-j.tail)/(j.count-1);
    const due=target+(uniform()*2-1)*j.jitter;
    return {due,tick:Math.ceil(due/r.dt)*r.dt};
  });
  const draws=slots.map(()=>uniform()),used=new Set();
  function assign(index,node){
    const distances=m.walks(node);
    const wing=nav.jobs.filter(x=>!used.has(x.wing));
    assert(wing.length>0&&index===used.size);
    const pool=wing.filter(x=>distances[x.code]>=j.minWalk*100);
    const fallback=!pool.length;
    if(fallback)pool.push(wing.find(x=>distances[x.code]===Math.max(...wing.map(y=>distances[y.code]))));
    const pick=pool[Math.floor(draws[index]*pool.length)];
    used.add(pick.wing);
    return {node,distances,eligible:pool.map(x=>x.code),fallback,
      code:pick.code,wing:pick.wing,cm:distances[pick.code],at:slots[index].tick};
  }
  return {plan:{open,shut,wakes,slots,draws},assign};
}

// Each route is recorded once, before knowing anything about the other
// seeds. Every seed gets exactly the same commands, even when the
// scaffold is boarded up or somebody catches the player early.
export function tape(m,name){
  assert(routes.includes(name));
  const w=walker(m,m.seeds[0]),{b,step,hold,wait,aim,go}=w;
  const {period,hz}=m,marks={};
  const mark=key=>{hold();marks[key]=b.steps;};
  const spot={office:'H22',plant:'H7',court:'H13'}[name];
  if(name!=='office'){aim(spot);mark('approach');}
  const h=aim(spot,true);mark('offer');
  if(name==='court'){
    // Walk out into the open in front of the bronze. Do not touch the
    // hide, shine a light at it, move a creature or force an encounter.
    go(m.g.cell(13.55,35.85));mark('floor');
    const statue=m.data.map.creatures.find(c=>c.id==='statue').wake;
    const angle=Math.atan2(b.x-statue.x,b.z-statue.y);
    const turn=[Math.atan2(Math.sin(angle-b.yaw),Math.cos(angle-b.yaw))/hz,-b.pitch/hz];
    wait(hz,{turn,flashlight:false});mark('watch');
  }else{
    eq(m.faces[spot].group,'keep');
    step({use:true,flashlight:false});wait(period);
    eq(b.phase,'entering');
    const yaw=Math.atan2(h.x-h.lx,h.z-h.lz),n=m.entry-period;
    wait(n,{turn:[Math.atan2(Math.sin(yaw-b.yaw),Math.cos(yaw-b.yaw))/n,-b.pitch/n]});
    wait(period);mark('inside');eq([b.phase,b.hidden],['hidden',h.i]);
  }
  assert(!w.n.jobs.length&&!w.n.C.some(c=>c.awake));
  assert(b.steps/hz<Math.min(m.data.rules.jobs.first-m.data.rules.jobs.jitter,m.data.rules.wakes[0]));
  const idle={...w.commands.at(-1),move:[0,0],turn:[0,0],pace:'walk',use:false,flashlight:false,
    cam:-1,tablet:false,keep:false};
  const {rules}=m.data;
  const last=rules.night*hz;
  const firstOver=Math.ceil(rules.jobs.first+rules.jobs.jitter);
  const up=(firstOver+1)*hz,down=up+2*hz;
  if(name!=='court')marks.tablet=up+hz+1;
  const commands=w.commands.slice();
  while(commands.length<last){
    const k=commands.length;
    commands.push(name!=='court'&&k>=up&&k<down?{...idle,tablet:true,cam:k===up?3:-1}:idle);
  }
  const {metres,doors,maxGap}=w.stats();
  return {commands,head:{name,spot,marks,metres,doors,maxGap,
    rest:[b.x,b.z,b.eye,b.yaw,b.pitch],hash:digest(commands)}};
}

// The same small observation runs on Node and on the unedited compiled
// page. Each callback is AFTER the rules and BEFORE its own body step.
export function observe(sounds,events,s){
  const n=s.night,b=s.body.state;
  const round=v=>+v.toFixed(6);
  return [s.seed,b.steps,n.step,n.t,n.done,n.P.node,n.P.hidden,n.P.flash,n.P.tablet,
    round(b.x),round(b.z),round(b.yaw),round(b.pitch),b.phase,b.cam,
    n.C.map(c=>[c.id,c.awake,c.mode,c.node,round(c.dP),c.graceUntil]),
    n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt]),events,
    sounds.filter(a=>a.what==='fault starts'||a.what==='wake').map(a=>[a.what,a.job??a.who])];
}
