// Lead QA 14. Verify physical motion, batched input, event ownership,
// winner at hearing range, memory and contact independently in that order.
// These fixtures are one early Listener wake, not the other two creatures.
import assert from 'node:assert/strict';
import {nav,rules,map,hz,per,dt,hash,program} from './listener-walk.mjs';
import {near,metres,beast,separation,hiddenReach,guardAt,cellAt} from './listener-geometry.mjs';

const ear=rules.listener,paceOrder=['still','sneak','walk','run'];
const radius={run:ear.hearRun,walk:ear.hearWalk,sneak:ear.hearSneak};
const who='listener',fall=rules.stage.catch;
const round=x=>+x.toFixed(2);
const filter=(a,k,v)=>a.filter(e=>e[k]===v);
const isPace=x=>Object.hasOwn(radius,x);

// No use of c.heardAt, c.heardHide or mode to *decide* which sound it
// heard. A missing cue is not a silent, harmless movement.
function signals(r,pace,wasHidden,lures){
  const {t,input:h,guard:[node],events,cues,told,hidden}=r;
  assert.equal(h.pace,pace,'accumulated pace');
  assert(h.sw<0 && h.fix<0 && h.node===undefined,'outside the fixture');
  const wet=r.flags[2].includes(nav.room[node]);
  const steps=filter(cues,'what','steps');
  const ev=events.filter(e=>isPace(e.what));
  assert.deepEqual(steps,isPace(pace)?[{what:'steps',pace,x:round(h.x),z:round(h.y),wet}]:[],'step cue');
  const loud=pace==='run';
  const reach=radius[pace]*(!loud && wet?rules.noise.water:1);
  assert.deepEqual(ev,isPace(pace)?[{node,r:reach,loud,byPlayer:true,hide:-1,what:pace,self:true}]:[],'step event');
  const knocks=filter(told,'type','bump'),landed=filter(told,'type','thrown');
  const ringing=filter(told,'type','lure'),entry=hidden>=0 && !wasHidden;
  const expected=(p,code)=>filter(cues,'what',p).map(e=>e.thing).every((v,i)=>v===code[i]);
  for(const [items,word,indices] of [[knocks,'knocked',h.bumps],[landed,'landed',h.throws.map(v=>v.i)],[ringing,'lure starts',h.lures]]){
    const codes=indices.map(i=>nav.noise[i].code);
    assert.deepEqual(items.map(o=>o.what),codes,'body vs rules: '+word);
    assert.equal(filter(cues,'what',word).length,codes.length,word);
    assert(expected(word,codes),'session vs rules: '+word);
  }
  for(const e of ringing){
    assert.equal(e.secs,rules.hand.lure[e.what]);lures.set(e.what,t+e.secs);
  }
  const on=nav.noise.filter(m=>lures.get(m.code)>t);
  assert.deepEqual(filter(cues,'what','lure'),on.map(m=>({what:'lure',x:nav.x[m.node],z:nav.y[m.node]})),'lure ticks');
  const distractors=filter(events,'what','lure');
  assert.equal(distractors.length,on.length);
  on.forEach((m,i)=>assert.deepEqual(distractors[i],{node:m.node,r:rules.noise[m.reach],loud:true,steady:rules.hand.lure[m.code]>dt,byPlayer:false,hide:-1,what:'lure'},'lure ownership'));
  const thrown=filter(events,'what','thrown');
  assert.equal(thrown.length,h.throws.length);
  h.throws.forEach(({i,x,y},j)=>{
    const m=nav.noise[i],e=thrown[j],place=filter(cues,'what','landed')[j];
    assert(m.throw && e.node>=0);
    assert.deepEqual([place.x,place.z,landed[j].x,landed[j].y],[round(x),round(y),round(x),round(y)]);
    assert.deepEqual(e,{node:cellAt(x,y),r:rules.noise[m.reach],loud:true,byPlayer:false,hide:-1,what:'thrown'},'throw ownership');
  });
  const bumped=events.filter(e=>!e.what && e.hide===-1);
  assert.deepEqual(bumped,h.bumps.map(i=>{
    const m=nav.noise[i];return {node:m.node,r:rules.noise[m.reach],loud:true,byPlayer:true,hide:-1};
  }),'knock ownership');
  const hider=nav.hides[hidden],noisy=hider?.entry==='noisy';
  assert.deepEqual(events.filter(e=>e.hide>=0),entry?[{node:hider.node,r:noisy?rules.noise.hideEntry:ear.hearSneak,loud:false,byPlayer:true,hide:hidden}]:[],'hide event');
  assert.deepEqual(filter(cues,'what','in hiding'),entry?[{what:'in hiding',spot:hider.code,noisy}]:[],'hide cue');
  assert.equal(events.length,ev.length+on.length+thrown.length+bumped.length+Number(entry),'unexpected sound');
}

function listen(row,prior) {
  const [mask,pa]=row.flags;
  const factor=(mask?rules.noise.maskHear:1)*(pa?rules.noise.paHear:1);
  const ready=row.awake && row.t>=row.grace;
  const sounds=row.events.map((v,i)=>{
    const d=v.self?separation(prior,row.guard).path:metres(prior[0],v.node);
    const limit=v.r*factor;
    return {i,kind:v.what??(v.hide>=0?'entry':'knock'),personal:v.byPlayer,node:v.node,hide:v.hide,
      d,limit,loud:v.loud,score:limit-d,reason:!ready?'waiting':d>limit?'outside':'audible'};
  });
  // A loud event outranks a faint one (maximum range < 100 m). Among
  // peers take the greatest remaining range, stable on exact ties.
  assert(sounds.every(x=>x.limit<100));
  const audible=sounds.filter(x=>x.reason==='audible');
  audible.sort((a,b)=>Number(b.loud)-Number(a.loud)||b.score-a.score||a.i-b.i);
  const best=audible[0];
  for(const x of audible)x.reason=x===best?'selected':'outscored';
  return {sounds,best};
}

// These are early routes without repairs. Derive hearing modifiers from
// the actual fault events, not the values reported by the night's ears.
function effects(told,broken){
  for(const e of told){
    assert.notEqual(e.type,'fixed','unexpected repair');
    if(e.type==='break')broken.add(e.job);
  }
  const wet=[];
  for(const job of broken){
    if(job==='J4')wet.push('storage','corridor');
    if(job==='J12')wet.push('rest','lobby');
  }
  return [broken.has('J2')||broken.has('J8'),broken.has('J9'),wet.map(id=>nav.rooms.findIndex(r=>r.id===id))];
}

export function audit({plan,commands,trace:{rows,feet}}){
  const seq=program(plan);
  assert.equal(commands,hash(seq),'command stream');
  assert.equal(rows.length,Math.ceil(feet.length/per),'rules count');
  assert.deepEqual(feet[0].slice(0,6),[0,map.start.x,map.start.y,'still','free',-1],'office');
  const total=rows.at(-1).result?rows.at(-1).step+1:plan.end;
  assert.equal(feet.length,total,'body count');
  const lures=new Map(),history=[],broken=new Set();
  let lastFoot=null,lastAny=null,lastEmitted=null,lastHeard=null,hide=-1,prev=null,prior=null;
  let lastPace='still',walked=0,seenWake=null,grace=-1,spot=-1;
  let start=null,entrance=null,pursuit=false,identified=false,count=0;
  const entryTicks=Math.ceil(rules.player.hideEnter/dt);
  for(const [k,b] of feet.entries()){
    const [index,x,z,pace,phase]=b;
    assert.equal(k,index,'body index');
    // body.step runs AFTER this step's rules and the input observer.
    const hiding=spot>=0 && k>start+entryTicks*per;
    assert.equal(phase,spot<0?'free':hiding?'hidden':'entering','body cover');
    if(k>0){
      const [yaw,pitch]=seq[k-1].turn;
      near(b[6],feet[k-1][6]+yaw,'turn');
      near(b[7],feet[k-1][7]+pitch,'tilt');
    }
    if(spot>=0){
      const progress=Math.min(1,(k-start)/(hz*rules.player.hideEnter)),h=nav.hides[spot];
      near(x,entrance[0]*(1-progress)+h.x*progress,'cupboard x');
      near(z,entrance[1]*(1-progress)+h.y*progress,'cupboard z');
      assert.equal(pace,'still','moving in cover');
    }else if(k>0){
      const move=plan.moves.find(([a,b])=>a<k&&k<=b);
      const v=move?rules.player[move[4]]/hz:0;
      near(x-feet[k-1][1],(move?.[2]??0)*v,'body x');
      near(z-feet[k-1][2],(move?.[3]??0)*v,'body z');
      assert.equal(pace,move?.[4]??'still','physical pace');
      walked+=Math.hypot(x-feet[k-1][1],z-feet[k-1][2]);
    }
    if(k===plan.arrive){near(x,plan.at[0],'arrival x');near(z,plan.at[1],'arrival z');}
    if(isPace(pace))lastFoot=k;
    if(paceOrder.indexOf(pace)>paceOrder.indexOf(lastPace))lastPace=pace;
    if(k%per)continue;
    const r=rows[k/per],{t,input:h,hidden,entering,mode,guard,cues,told,result}=r;
    assert.deepEqual([r.step,t],[k,k/hz],'rule clock');
    assert.equal(h.x,x);assert.equal(h.y,z);
    assert.deepEqual(r.flags,effects(told,broken),'fault effects');
    assert(!h.leave && !r.exit,'these fixtures stop before leaving cover');
    if(h.hide>=0){
      assert(spot<0 && seq.slice(k-per,k).some(v=>v.use),'entry action');
      spot=h.hide;start=k;entrance=[x,z];
      const hider=nav.hides[spot];
      assert(Math.hypot(hider.x-x,hider.y-z)<=rules.hand.reach,'entry out of reach');
    }
    const elapsed=spot<0?0:Math.min(entryTicks,(k-start)/per);
    near(entering,spot<0?0:rules.player.hideEnter-elapsed*dt,'entry clock');
    assert.equal(hidden,elapsed===entryTicks?spot:-1,'entry completion');
    assert.deepEqual(guard,guardAt(x,z,spot),'player cell and partial link');
    if(seenWake===null && t>=rules.wakes[0]){
      const delayed=rules.wakeClear>0 && history.at(-1).path<=rules.wakeClear;
      if(!delayed || t>=rules.wakes[0]+rules.wakeWait){
        seenWake=t;grace=delayed?t+rules.wakeTell:-1;
      }
    }
    assert.deepEqual([r.awake,r.grace],[seenWake!==null,grace],'wake clock');
    assert.deepEqual(filter(told,'type','wake'),seenWake===t?[{type:'wake',who}]:[],'wake');
    if(!r.awake)assert.equal(seenWake,null);
    signals(r,lastPace,prev?.hidden>=0,lures);
    lastPace='still';
    const current=beast(r);
    const {path,direct}=separation(current,guard);
    near(path,r.distance,'post-move path');near(direct,r.direct,'post-move direct');
    const {sounds,best}=listen(r,prior??current);
    if(sounds.length)lastAny=t;
    if(sounds.some(s=>s.personal))lastEmitted=t;
    if(best?.personal){lastHeard=t;hide=best.hide;}
    const first=best?.personal && !pursuit;
    if(best){
      pursuit=true;
      if(best.personal && !identified){identified=true;count++;}
    }
    if(told.some(e=>e.type==='giveup' && e.who===who)){
      assert(!best && pursuit,'unexpected end of search');
      pursuit=identified=false;
    }
    assert.equal(['hunt','search'].includes(mode),pursuit,'response to sound');
    assert.deepEqual([r.player,r.count],[identified,count],'pursuit accounting');
    assert.deepEqual(filter(told,'type','hunt'),first?[{type:'hunt',who}]:[],'hunt event');
    assert.deepEqual(filter(cues,'what','hunt starts'),first?[{what:'hunt starts',who}]:[],'hunt cue');
    if(best?.loud || best?.hide>=0)assert.equal(r.last,best.node,'heard target');
    assert.equal(r.heardAt,lastHeard??-1e9,'memory time');
    assert.equal(r.heardHide,hide,'memory place');
    const age=lastHeard===null?null:t-lastHeard;
    const state=hidden>=0?'hidden':entering>0?'entering':'open';
    const close=state==='open'?direct<=ear.touch && path<=ear.touch+hiddenReach
      :path<=(state==='hidden'?hiddenReach:ear.touch);
    const matching=state!=='hidden'||hide===hidden;
    const pursuing=seenWake!==null && t>=grace && pursuit;
    const eligible=close && matching && pursuing && age!==null && age<=ear.memory;
    const caught=!!result;
    const why=caught?(hidden>=0?'hidden':entering>0?'getting in':h.pace==='still'?'idle':'travel'):null;
    assert.deepEqual(result,caught?{who,at:t,while:why,reason:'caught',end:t}:null,'catch record');
    assert.deepEqual(filter(told,'type','caught'),caught?[{type:'caught',who}]:[],'catch event');
    assert.deepEqual(filter(cues,'what','scream'),caught?[{what:'scream',who}]:[],'scream');
    assert.deepEqual(filter(cues,'what','catch hit'),caught?[{what:'catch hit',who,after:+(fall.turn/2+fall.face*fall.lunge).toFixed(3)}]:[],'hit');
    if(caught)assert.equal(r,rows.at(-1),'night continued after catch');
    const gap=lastFoot===null?null:k-lastFoot;
    history.push({k,t,state,hidden,mode,close,path,direct,matching,pursuing,sounds,best,lastAny,lastEmitted,lastHeard,hide,age,lastFoot,gap,eligible,caught,why});
    prior=current;prev=r;
  }
  const end=history.at(-1),touch=history.find(x=>x.close && x.pursuing);
  const failures=history.filter(x=>x.eligible!==x.caught);
  return {walked,seenWake,grace,broken:[...broken],history,touch,end,failures};
}
