// Re-run the game's own rules from the compiled visit's recorded player
// inputs. Do not confuse an actor's position at sensing with its position
// at contact. Rays through the map are not rendered eye visibility.
import assert from 'node:assert/strict';
import {digest} from './locker-night.mjs';
const eq=assert.deepEqual,plain=o=>JSON.parse(JSON.stringify(o));
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);

// Match the grid sampling of night.js, retaining the obstructions as well
// as the verdict. Use the same floating-point node centres as makeWorld.
function inspect({nav,sight,map}){
  const racks=map.furn.filter(o=>o.room==='storage'&&o.kind==='rack');
  const node=k=>[Math.fround(nav.x[k]),Math.fround(nav.y[k])];
  const ray=(a,b)=>{
    const hits=[],count=Math.max(2,Math.ceil(distance(a,b)/.1));
    for(let i=1;i<count;i++){
      const f=i/count,x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;
      const index=(z/nav.res|0)*nav.NX+(x/nav.res|0);
      assert(index>=0&&index<sight.length);
      if(!sight[index])continue;
      const obj=racks.find(r=>x>=r.x0&&x<r.x1&&z>=r.y0&&z<r.y1);
      hits.push([index,obj?.id??null,x,z]);
    }
    return {clear:!hits.length,samples:count-1,blocked:hits.length,
      by:[...new Set(hits.map(h=>h[1]))],first:hits[0]??null,last:hits.at(-1)??null};
  };
  return {ray,node};
}

export function replay(v,data){
  const {rules,sim}=data,{who,name,seed,period}=v.plan;
  const n=sim.openNight(structuredClone(rules),null,seed,{tell:true});
  const {ray,node}=inspect(data);
  const tape=[],light=[],ears=[],valve=[],flee=[];
  let final=null;
  for(const [i,q] of v.history.rules.entries()){
    const c=n.C[who],from=c.node,a=n.posOf(c);
    eq(q.step,i*period);assert(!n.done);
    assert(q.input&&!(q.input.node>=0));
    n.tick(structuredClone(q.input));
    const j=n.jobs[0];
    const actual=plain([n.t,n.step,n.P.hidden,n.P.entering,n.C.filter(e=>e.awake).map(e=>e.id),
      c.id,c.mode,n.posOf(c),c.node,c.sees,c.heardAt,c.heardHide,c.knowsHide,c.ep?.player??false,
      c.dP,c.eP,n.told,n.sounds,j?[j.code,j.prog,j.fixedAt]:null,n.done?n.result.caughtBy:null]);
    const stated=[q.t,q.rule,q.hidden,q.entering,q.awake,q.actor,q.mode,q.at,q.node,q.sees,q.heard,
      q.heardHide,q.knows,q.player,q.path,q.gap,q.events,q.noise,q.job,q.end];
    eq(actual,stated,name+' at '+q.t);
    tape.push([q.input,actual]);
    const t=q.t,heard=q.heard===t,target=n.P.node,guard=[n.P.px,n.P.py];
    const paid=q.noise.filter(e=>e.what==='loud job'&&e.byPlayer);
    if(paid.length){
      eq([paid.length,paid[0].loud,paid[0].steady,paid[0].r],[1,true,true,rules.noise.fixLoud]);
      valve.push([t,heard]);
    }
    if(q.step<v.depart)continue;
    eq([q.input.flash,q.input.tablet],[false,false]);
    const sounds=q.noise.filter(e=>e.byPlayer);
    if(heard)ears.push([t,sounds.map(e=>e.what??e.hide)]);
    const pace=v.pace==='ease'?q.input.pace:v.pace;
    const step=sounds.find(e=>e.self&&e.what===pace);
    if(step){
      eq(step.r,{run:rules.listener.hearRun,walk:rules.listener.hearWalk,sneak:rules.listener.hearSneak}[pace]);
      flee.push([t,step.r,heard]);
    }
    const before=distance(a,guard);
    if(name==='lamp'&&v.pace==='run'&&t>=107.75&&t<=109.25){
      eq(q.pos,guard);eq(q.body,'free');
      const graph=ray(node(from),node(target)),direct=ray(a,guard),after=ray(q.at,guard);
      eq(sim.los(from,target),graph.clear);
      eq(q.sees,graph.clear&&before<=rules.lamp.lampR);
      light.push({t,from,target,a,guard,b:q.at,before,straight:q.gap,path:q.path,
        sensed:q.sees,graph,direct,after});
    }
    if(q.end){
      const limit=name==='lamp'?rules.catchR:rules.listener.touch;
      assert(q.gap<=limit&&q.path<=limit+1.2);
      if(name==='lamp')assert(q.sees);
      else assert(t-q.heard<=rules.listener.memory&&q.mode==='hunt');
      final={t,before,straight:q.gap,path:q.path,limit};
    }
  }
  eq(!!n.done,!!v.interruption);assert(valve.length&&flee.length);
  if(light.length){
    const start=light.find(q=>q.t===108),lost=light.find(q=>q.t===108.75);
    eq([start.from,start.target,start.sensed,start.graph.clear,start.direct.by],
      [725,74,true,true,['rack_n2']]);
    eq([lost.from,lost.target,lost.sensed,lost.graph.by,lost.direct.by,lost.after.clear],
      [301,80,false,['rack_n3'],['rack_n3'],true]);
    assert(lost.straight>rules.catchR&&lost.before-rules.dt*rules.lamp.chase>rules.catchR);
    eq(light.filter(q=>q.graph.clear!==q.direct.clear).map(q=>q.t),[108]);
  }
  if(name==='listener'){
    assert(valve.at(-1)[1]);
    if(v.pace==='run')assert(flee.every(a=>a[2]));
    else if(v.pace==='ease'){
      eq(ears,[[129.5,['walk']],[129.75,['walk']]]);
      assert(flee.some(a=>a[1]===rules.listener.hearSneak));
      assert(flee.filter(a=>a[1]===rules.listener.hearSneak).every(a=>!a[2]));
    }
    else eq(ears,[]);
  }else eq(ears,[]);
  return {rules:tape.length,played:digest(tape),valve,light,ears,flee,final};
}
