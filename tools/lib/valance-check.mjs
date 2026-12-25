// R697. Full nights, not saves at the curtain. Compare both measured
// histories to R696, then replay the player + night rules independently.
// node tools/lib/valance-check.mjs before|after [recording] [game root]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {folder as reference} from './recess-run.mjs';
import {prior,replay} from './recess-check.mjs';
import {order,schedule,sealed,targets,steps} from './valance-live.mjs';
import {open,build,folder} from './valance-run.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(5);
const signatures={run:'7458bd4f1cc01d8128f933079d9bef9756e921d340491a03a452e1e54a5e8c9b',
  sneak:'e5721e65fb7e664c5f9eaa01730ab7c605dbb0bf26b96cc7d3a0882590aa5a4d'};
export function baseline(dir=reference){
  const {visits,records}=JSON.parse(gunzipSync(readFileSync(dir+'/room.json.gz')));
  eq(records,signatures);eq(visits.map(x=>x.mode),order);
  return Object.fromEntries(visits.map(v=>{
    eq(sha(Buffer.from(JSON.stringify(v)+'\n')),records[v.mode]);
    return [v.mode,v];
  }));
}
export function entry(r){
  return r.night===1&&r.phase==='night'&&r.game.phase==='free'&&
    r.game.focus?.kind==='hide'&&r.game.focus.i===18&&r.edge?.code==='H19'&&r.edge.mode==='in';
}
// The guard turns in 15 degree packets. With the usual 35 degree
// threshold a stationary sign is replaced on every third packet;
// the 22 degree local threshold makes that every other packet. The
// intermediate views matter too. Both must converge at the grip.
export const affected=mode=>steps(mode).slice(2,6);
export function anchors(v,side){
  const k=steps(v.mode),rows=v.log.filter(r=>entry(r)&&k.includes(r.game.steps));
  eq(rows.map(r=>r.game.steps),k);
  const turns=rows.map(r=>[round(r.game.yaw),round(r.board.yaw*180/Math.PI)]);
  eq(turns.map(a=>a[0]),[90,105,120,135,150,165,180]);
  eq(turns.map(a=>a[1]),side==='before'?[90,90,90,135,135,135,180]:[90,90,120,120,150,150,180]);
  return turns;
}
// Additional stopped exposures change display ordinals and draw counts,
// not a single button, body step, awareness tick, view pose or report.
export function compare(a,b,side){
  const mode=b.mode,id=mode+' '+side;
  eq([a.commands,b.commands,a.card,a.eye,a.log.length],[sealed[mode],sealed[mode],b.card,b.eye,b.log.length],id);
  const play=v=>hash(v.log.map(r=>[r.i,r.controls,r.night,r.seed,r.phase,r.game,r.asked,r.player,
    r.t,r.rule,r.actors,r.figures,r.intent,r.pulses,r.alerts,r.rig,r.head,r.fit,r.torch,r.hide,r.veil,
    r.cur,r.grasp,r.edge,r.bar,r.inner,r.windowGrip,r.windowSignal,r.windowPart,r.gloves,r.prompt,r.lines,
    r.tabletWords,r.catch,r.caught,r.result,r.reports,r.summaryLine,r.nightClock]));
  const cams=v=>hash(v.cameras.map(c=>[c.step,c.feed,c.size,c.view,c.proj,c.lit,c.hash]));
  const same=v=>({play:play(v),ai:hash(v.beats),next:hash(v.nextBeats),cameras:cams(v)});
  const history=same(b);eq(history,same(a),id+' different history');
  const packets=[],changed=[],moved=[],edges=[[],[]];
  for(const [i,r] of b.log.entries()){
    const u=a.log[i];eq(entry(u),entry(r));
    const was=[u.board,u.inside],now=[r.board,r.inside],move=hash(was)!==hash(now);
    if(move){assert(side==='after'&&entry(r),id+' placed outside open curtain '+i);moved.push(i);}
    if(!entry(r)||!r.board)continue;
    eq([r.board.fits,r.board.wall,r.board.wide,r.board.high,r.inside.length],
      [true,null,.9,.225,2]);
    const k=r.game.steps,turn=targets[mode].indexOf(k);
    if(turn!==-1){
      const yaw=[120,165][turn];
      eq([round(r.game.yaw),round(r.head.yaw),r.game.pace,r.controls.right.buttons.some(Boolean)],
        [yaw,yaw-1.5,'still',false]);
    }
    packets.push([k,round(r.game.yaw),round(r.head.yaw),move,r.inside.map(x=>x.across)]);
    for(const [e,eye] of r.inside.entries())if(!eye.whole)edges[e].push(k);
  }
  const shot=new Map(b.shots.map(x=>[x.index,x]));
  for(const s of a.shots){
    const x=shot.get(s.index);eq([x.step,x.age,x.draw.eyes],[s.step,s.age,s.draw.eyes],id);
    const layers=new Map(x.frames.map(f=>[f.mode,f.rgb]));
    for(const f of s.frames)if(f.rgb!==layers.get(f.mode)){
      assert(layers.has(f.mode)&&moved.includes(s.index)&&f.mode!=='bare',id+' layer '+f.mode+' '+s.index);
      changed.push([s.index,f.mode]);
    }
  }
  eq(b.shots.length,a.shots.length+5);
  eq(packets.filter(([k])=>targets[mode].includes(k)).length,2);
  eq(changed,[],'one of the original photographs changed');
  eq(moved.map(i=>b.log[i].game.steps),side==='before'?[]:affected(mode));
  eq(edges,side==='before'?[targets[mode],targets[mode]]:[[],[]]);
  return {history,moved,edges,packets,turns:anchors(b,side),changed,original:a.shots.length};
}
export async function check(side,dir=folder(side),root=process.cwd(),log=false){
  const {result,store}=await open(side,dir),earlier=baseline(),base=prior();
  const {api}=await engine(),{candidate}=await build(side),site=await candidate(root),checks={};
  try{
    for(const mode of order){
      const {v}=result[mode],p=schedule(mode,side);
      const motion=compare(earlier[mode],v,side);
      const q=await replay(v,p,api,site,base);
      eq(q.net,{requests:126,distinct:125});
      const layers=v.shots.reduce((n,s)=>n+s.frames.length,0);
      const f=checks[mode]={...q,motion,layers};
      if(log)console.log('Route',JSON.stringify(f));
    }
    eq(checks.run.shared,checks.sneak.shared);
    eq(checks.run.pull.map(a=>a.slice(1)),checks.sneak.pull.map(a=>a.slice(1)));
    eq(checks.run.journey.metres,checks.sneak.journey.metres);
  }finally{site.site.clean();}
  return {store,checks};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side,dir,root,...rest]=process.argv.slice(2);eq(rest,[]);
  sharp.cache(false);sharp.concurrency(1);
  const report=await check(side,dir,root,true);
  console.log('Replayed',side,hash(report),hash(report.store));
}
