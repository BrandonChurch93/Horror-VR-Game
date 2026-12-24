// R654. Re-run the browser's actual rules inputs from the title. The
// Listener tests a player step AFTER the guard moves but BEFORE it
// moves. Neither the final music distance nor the drawn pose is that
// test. Read both ends of each occupied navigation edge independently.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {world,sim,rules,hash,per} from './listener-walk.mjs';
import {original} from './rail-stride-fit.mjs';
const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const {IP,IX,WT}=world;
function endpoints(a){
  const {node,tgt,budget,hop}=a;
  const rest=[[node,0]];
  if(hop===null)return rest;
  if(hop===undefined&&(tgt===undefined||tgt===node||budget<=0))return rest;
  const to=hop?hop[0]:sim.nextHop(node,tgt);
  const k=IX.indexOf(to,IP[node]);
  assert(k>=IP[node]&&k<IP[node+1]);
  const length=WT[k],u=hop?hop[2]:Math.min(length,budget);
  if(hop)eq(length,hop[1]);
  assert(u>=0&&u<=length);
  return [[node,u],[to,length-u]];
}
function metric(listener,guard,air){
  // The first footfalls on these two paths are on disjoint edges.
  // The direct, same-edge branch in sync() is not exercised here.
  assert(listener.every(([u])=>guard.every(([v])=>u!==v)));
  const ways=listener.flatMap(([u,a])=>guard.map(([v,b])=>a+sim.dist(u,v)+b));
  return Math.max(air,Math.min(...ways));
}
export function testStep(visit){
  const cfg=structuredClone(rules);delete cfg._from;
  const {mode,query,beats}=visit,key=mode==='hurry'?3795:3810;
  eq([query.seed,query.sound],[1180,0]);assert(['escape','hurry'].includes(mode));
  const n=sim.openNight(cfg,null,query.seed,{tell:true,wish:false});
  const c=n.C[2];eq(c.id,'listener');
  const rows=[];
  for(const [i,b] of beats.entries()){
    const previous={mode:c.mode,at:n.posOf(c),heard:c.heardAt,edge:endpoints(c)};
    eq([n.done,b.step],[false,i*per]);
    n.tick(structuredClone(b.input));
    const a=b.witness;
    eq([n.t,n.step,n.told,n.sounds,c.mode,c.node,c.last,c.heardAt,c.dP,n.posOf(c),c.ep?.player??false],
       [a.t,b.rule,b.events,a.sound,a.mode,a.node,a.last,a.heard,a.dist,a.at,a.player],mode+' at '+b.step);
    if(b.step<key||!a.sound.some(s=>s.self))continue;
    const [s]=a.sound;
    eq([a.sound.length,s.what,s.self,s.byPlayer,s.r,n.F.mask,n.F.pa,n.P.hidden],
       [1,'walk',true,true,cfg.listener.hearWalk,false,false,-1]);
    eq([n.P.px,n.P.py],a.guard);
    const guard=endpoints(n.P),air=at=>Math.hypot(at[0]-a.guard[0],at[1]-a.guard[1]);
    const before=metric(previous.edge,guard,air(previous.at));
    const after=metric(endpoints(c),guard,air(a.at));
    assert(Math.abs(after-a.dist)<1e-8,'post-movement cross-check');
    const heard=a.heard===a.t;
    eq(heard,before<=s.r,mode+' hearing at '+b.step);
    if(!heard)eq(a.heard,previous.heard);
    rows.push({step:b.step,t:a.t,mode:previous.mode,guard:a.guard,listener:previous.at,
      straight:round(air(previous.at)),before:round(before),radius:s.r,heard,after:round(after),next:c.mode});
    // Reconstruct the first step and its position check only. Do not
    // treat other walking sounds as attempts with the same geometry.
    break;
  }
  eq(rows.length,1);const row=rows[0];
  eq([row.step,row.mode,row.heard,row.next],[key,'patrol',mode==='hurry',mode==='hurry'?'hunt':'patrol']);
  return row;
}
export function hearing(visits){
  const early=testStep(visits.hurry),late=testStep(visits.escape);
  eq([late.guard,late.radius,late.t-early.t],[early.guard,early.radius,rules.dt]);
  assert(early.before<=early.radius&&late.before>late.radius);
  return {early,late};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,op,...more]=process.argv.slice(2);eq([w,more],['out/work',[]]);assert(['software','cloud'].includes(op));
  const load=m=>op==='cloud'?original(w,'slip501',m):JSON.parse(gunzipSync(read(w+'/slip501-live/'+m+'-visit.json.gz')));
  const result=hearing({escape:load('escape'),hurry:load('hurry')});
  console.log('Hearing',JSON.stringify(result));console.log('Verified first steps',hash(result));
}
