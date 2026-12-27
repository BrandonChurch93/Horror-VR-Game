// R751. Paired controller replays from the title, with the R750 fixed
// grip on the first pass. No change to the body, inputs or rules.
// node tools/lib/drawbar-check.mjs left|right|controls
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare} from './caddy-route.mjs';
import {snapshot,summary} from './caddy-check.mjs';
import {cartSamples} from './caddy-contact.mjs';
import {centre} from './caddy-object.mjs';
import {handReach} from '../../src/xr/numbers.js';
import {hash,hz,rules} from './listener-walk.mjs';
import {play,paths as previous} from './setdown-input.mjs';
import {routes,trial} from './regrip-input.mjs';
import {paths,pull} from './unhook-input.mjs';
import {clatter} from './unhook-check.mjs';
import {copy as before} from './unhook-copy.mjs';
import {copy,stroke,rate,bore} from './drawbar-copy.mjs';
import {measure} from './drawbar-contact.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
export const mm=v=>+(v*1000).toFixed(3);
const near=(a,b,tag='')=>assert(Math.abs(a-b)<2e-6,tag+' '+a+' vs '+b);
const empty={hits:0,parts:{}};
const edge=(a,s,x)=>{if(!a.length||a.at(-1)[1]!==x)a.push([s,x]);};
const cases=[...routes.filter(k=>k!=='range'),'ceiling',...paths];
export function tape(key){
  if(paths.includes(key))return pull(key);
  if(key!=='ceiling')return trial(key);
  // A different physical input, not a change to the joint. Lift the
  // closed, empty hand another 32 mm while the bottles sit on the cart.
  const {rows,marks}=trial('wait');
  for(let j=marks.end.row;j>marks.end.row+1083-marks.end.step;j--){
    const r=rows[j],s=marks.end.step+j-marks.end.row;
    eq(r.n,1);
    r.left.pos=r.left.pos.slice();r.left.pos[1]+=.032*Math.min(1,(s-1083)/7);
  }
  return {rows,marks};
}

// Include both tracked spaces, all other actors, both hidden box
// slots, the unaltered finger angles and the actual launch point.
function read(q){
  const {b,o,i,body,state,trial:t}=q,g=q.pool.hands.left;
  const {scene,instances,skin}=snapshot(q);
  const wrist=g.group.getWorldPosition(V()),raw=V(...state.hand),x=t.mesh;
  const fixed=hash([scene,instances,t.state.mode,t.state.raw,q.hands.offered(),
    x.visible,x.matrixWorld.elements,g.group.quaternion.toArray(),{...g.state},b.holding,
    body.seat(),state.offer,state.canTake,raw,o.x,o.y,o.z,o.air,o.broken]);
  return {s:b.steps,wrist,raw,fixed,skin,mode:t.state.mode,held:b.holding===i,
    y:o.y,air:o.air,offered:state.offer===i,curl:g.state.rest,button:q.row[q.hand].buttons[1]};
}

export async function compare(pool,old,g,hand,{rows,first,last,join,extra=[],n=8,observe}){
  const tape=hash(rows),reference=[],draws=[],route=[],check=[],offers=[],modes=[],active=[],poses=[];
  const track=list=>({b,o,body})=>list.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.torch,
    b.hand,b.held,b.holding,b.offer,o.x,o.y,o.z,o.air,o.broken,body.seat()]);
  const a=await old.run(pool,rows,{hand,mount:old.mount,each:track(route),observe:q=>reference.push(read(q))});
  eq(tape,hash(rows));
  const cart=cartSamples(),seen=new Map(),fresh=new Set([first,join,...extra,last]);
  const count={drawn:0,between:0,full:0,contacts:0};
  let probe,prev,positive,travel=0,speed=0,peak=0,error=0,lowest=Infinity;
  const r=await g.run(pool,rows,{hand,mount:g.mount,each:track(check),observe(q){
    const {b,o,body,hands,trial:t,i,state}=q,s=b.steps,glove=pool.hands.left;
    const tag=hand+' at '+s,prior=reference[q.frames],now=read(q),d=t.state.riser?.d??0;
    eq(now.fixed,prior.fixed,tag+' other drawings and input');draws.push(now.fixed);
    if(!d)eq(now.skin,prior.skin,tag+' original skin');
    else{
      assert(s>=first&&s<=last,tag+' out of range');
      eq(t.state.riser.baseWrist,prior.wrist.toArray());
      near(now.wrist.distanceTo(prior.wrist.clone().add(V(0,d,0))),0,tag);
      near(d,t.state.riser.want,tag+' rate limited unexpectedly');
      assert.notEqual(prior.skin,now.skin);active.push(s);
      lowest=Math.min(lowest,t.state.riser.overlap);
      peak=Math.max(peak,now.wrist.distanceTo(now.raw));
    }
    if(s<first||s>last)return;
    eq([t.state.raw,t.mesh.visible,glove.group.parent.visible,glove.group.parent.scale.x],
      [state.hand,true,true,hand==='left'?1:-1]);
    const distance=Math.hypot(now.raw.x-o.x,now.raw.z-o.z),span=handReach(o.take,rules.hand.use);
    eq(span,.35);
    const ok=b.holding<0&&!o.air&&body.takeable()===i&&distance<=span;
    eq([hands.offered(),now.offered,state.canTake],[ok?i:-1,ok,ok],tag+' reach');
    edge(offers,s,ok);edge(modes,s,now.mode);
    probe??=measure(q);
    const cur=probe.draw(q,fresh.has(s));cart.observe(q);
    count.drawn++;count.full+=Number(fresh.has(s));
    eq(cur.contact,empty,tag+' skin');count.contacts+=cur.contact.hits;
    error=Math.max(error,Math.hypot(t.mesh.position.x-o.x,cur.deck-o.y,t.mesh.position.z-o.z));
    if(prev){
      const span=probe.between(q,prev,cur,n);
      eq(span.contacts,[],tag+' between');count.between+=span.count;
      eq(snapshot(q).skin,now.skin,tag+' restored curl');
      speed=Math.max(speed,Math.abs(prev.d-d));
      if(prev.d||d)travel=Math.max(travel,prev.pose.hand.p.distanceTo(cur.pose.hand.p));
    }
    if(t.state.guide?.joined){
      eq(body.seat(),[o.x,o.y,o.z]);
      const parent=glove.group.parent;
      const origin=V(0,centre+d,0).applyMatrix4(t.mesh.matrixWorld);
      const local=now.wrist.clone().sub(origin).applyQuaternion(parent.getWorldQuaternion(new T.Quaternion()).invert());
      near(local.distanceTo(V(-.029*parent.scale.x,0,.022)),0,tag+' around rubber');near(now.curl,.64);
    }
    if(s===join)positive=probe.witness(q);
    const gap=mm(now.raw.distanceTo(now.wrist)),vertical=mm(now.raw.y-now.wrist.y);
    const row={...now,gap,vertical,was:mm(prior.raw.distanceTo(prior.wrist)),d:mm(d),
      oldVertical:mm(prior.raw.y-prior.wrist.y),distance:mm(distance),base:t.mesh.position.clone()};
    seen.set(s,row);poses.push(row);prev=cur;
    observe?.(q,row);
  }});
  eq(hash(rows),tape);eq(r,a,hand+' physics, actions and hearing');eq(check,route);
  eq(draws.length,reference.length);eq([cart.item,cart.glove],[[],[]]);
  eq([count.drawn,count.between,count.full],[last-first+1,(last-first)*(n-1),fresh.size]);
  assert(error<2e-6&&positive&&active.length&&speed<=rate+1e-8&&travel<=rate+1e-8);
  assert(lowest>=bore.lap-1e-8);
  const high=seen.get(join);
  eq([high.mode,high.held,high.y],['carrying',true,1]);
  const physical=hash(r),noise=clatter(r);
  eq(r.landings.length,r.throws.length);
  const record={hand,tape,physical,run:summary(r),path:hash(route),scene:hash(draws),shown:hash(poses),
    offers,modes,noise,first,last,join,active:[active[0],active.at(-1),active.length],
    before:high.was,after:high.gap,vertical:[high.oldVertical,high.vertical],
    rise:high.d,lap:mm(lowest),peak:mm(peak),speed:mm(speed),travel:mm(travel),error,
    n,count,coverage:probe.coverage,positive};
  return {r,record,seen};
}

async function grip(pool,old,g,hand,key){
  const {rows,marks}=tape(key),take=marks.again.step,end=marks.end.step;
  const lateral=paths.includes(key),over=key==='ceiling';
  const join=key==='quick'?1099:key==='before'?1092:take;
  const start=lateral?1123:key==='before'?1084:1091;
  const extra=[1083,start,start+4,take,marks.second?.step,marks.peak?.step,1155].filter(s=>s&&s<=end);
  const {r,record:v,seen}=await compare(pool,old,g,hand,{rows,first:1071,last:end,join,extra});
  const at=s=>{assert(seen.has(s));return seen.get(s);};
  eq(r.grabs,[994,take]);eq(r.result,null);
  eq([r.throws[0].step,r.throws[0].speed,r.landings[0][0],r.landings[0][2]],[1072,0,1083,1]);
  eq(v.noise[0],[1095,'clatter',15.6,10.59]);
  eq([at(take-1).offered,at(take).held,at(take).button,v.active[0]],[true,true,1,start]);
  if(lateral){
    const miss=at(marks.miss.step);
    eq([miss.distance,miss.button,miss.offered,miss.held,miss.d],[351,1,false,false,0]);
    eq([at(1092).offered,at(1093).offered,at(1122).button,at(1122).held,at(1123).button],
      [false,true,1,false,0]);
    v.miss=[miss.s,miss.distance];
    v.withdrawal=Math.max(...Array.from({length:21},(_,k)=>at(1072+k).gap));
    if(key==='range')eq(v.withdrawal,hand==='left'?113.537:67.32);
  }else if(key!=='before'){
    for(let s=1083;s<=1090;s++){
      const p=at(s);eq([p.d,p.offered,p.held,p.button,p.mode],[0,true,false,1,'on deck']);assert(p.curl>.9);
    }
    eq([at(1091).button,at(1091).mode,at(1091).curl],[0,'reaching',0]);
  }
  for(let s=1083;s<=Math.max(take,Math.min(1120,marks.second?.step??end));s++)
    near(at(s).base.distanceTo(at(1083).base),0);
  eq([v.before,v.after,...v.vertical,v.rise,v.lap],over?
    [mm(Math.hypot(.236142184,.029,.022)),mm(Math.hypot(.236142184-stroke,.029,.022)),236.142,30.142,206,10]:
    [207.362,36.401,204.142,0,204.142,11.858]);
  if(key==='rise'||key==='quick'){
    for(let s=1121;s<=1162;s++)assert(at(s).y>at(s-1).y&&at(s).d<=at(s-1).d);
    eq([at(1155).d,at(1155).mode,at(1162).held],[0,'free',true]);
    near(at(1162).y,at(1162).raw.y-centre);
  }
  if(key==='reverse')assert(at(1204).y>1&&at(1204).y<at(1162).y);
  if(marks.second){
    eq(r.throws[1].step,marks.second.step);
    if(key==='swing')near(r.throws[1].speed,Math.hypot(.72,.816132167,.18));
    else eq(r.throws[1].speed,0);
    eq([at(end).held,at(end).d,at(end).gap],[false,0,0]);
    if(key==='brief')eq([r.landings[1][0],at(1109).d,at(1109).gap],[1101,0,0]);
  }
  console.log('Grip',hand,key,hash(v),JSON.stringify(v));return v;
}

async function controls(pool,old,g){
  const log=[];
  for(const hand of ['left','right'])for(const key of previous.filter(k=>k!=='early')){
    const {rows}=play(key),t=hash(rows);
    async function pass(game){
      const shown=[];
      const r=await game.run(pool,rows,{hand,mount:game.mount,observe(q){
        const layer=q.trial;
        assert(!layer.state.riser&&!layer.rod?.visible);
        shown.push([q.b.steps,layer.mesh.visible,layer.mesh.matrixWorld.toArray(),
          pool.hands.left.group.matrixWorld.toArray(),{...pool.hands.left.state},q.state.offer,layer.state.mode]);
      }});
      eq(hash(rows),t);clatter(r);return [hash(r),hash(shown)];
    }
    const a=await pass(old),b=await pass(g);eq(b,a,key);log.push([hand,key,t,...b]);
    console.log('Control',hand,key,...b);
  }
  console.log('Unchanged',log.length,hash(log));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare(),old=await before(),g=await copy(),hand=process.argv[2];
  eq([hz,mm(stroke),mm(rate)],[60,206,60]);
  console.log('Trial',hash(g.identity),JSON.stringify(g.identity));
  if(hand==='controls')await controls(pool,old,g);
  else{
    assert(['left','right'].includes(hand));
    const data={};
    for(const key of cases)data[key]=await grip(pool,old,g,hand,key);
    console.log('Verified',hand,cases.length,hash(data));
  }
}
