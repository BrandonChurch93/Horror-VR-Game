// R482. Check the page, the controller batches, the independent rules
// replay and the two colour buffers. Do not use a photo as a rules event.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspectBuild,introGame} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sim,nav,rules,hz,dt,per,map} from './listener-walk.mjs';
import {query,walk,eye} from './plant-xr-steps.mjs';

const eq=assert.deepEqual;
export function near(a,b,tol=1e-5){
  assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<tol,a+' vs '+b);
}
export function point(a,b,tol){
  eq(a.length,b.length);
  for(let i=0;i<b.length;i++)near(a[i],b[i],tol);
}
export const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
// The Quest tier loads its own statue models, not the desktop ones.
// The visibility grid can be fetched independently by two consumers.
// Check both responses, don't deduplicate before looking at the bytes.
export function network(v,files){
  eq([v.errors,v.failed,v.blocked],[[],[],[]]);
  const served=new Map();
  for(const r of v.requests){
    const f=files.get(r.key);
    assert(f,r.key);
    const path=r.key==='index.html'?'/?'+new URLSearchParams(query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.type,r.n,r.hash],[path,'GET',200,null,f.type,f.b.length,f.hash]);
    const count=(served.get(r.key)??0)+1;
    assert(count===1||(count===2&&/^assets\/sight-[-\w]+\.u8$/.test(r.key)),r.key);
    served.set(r.key,count);
  }
  const quest=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...served.keys()].sort(),[...files.keys()].filter(quest).sort());
  return {responses:v.requests.length,distinct:served.size,repeated:[...served.keys()].filter(k=>served.get(k)>1)};
}
export function loadVisit(game,dir){
  const {site,summary,files}=inspectBuild(game),plan=walk();
  const bytes=read(join(dir,'visit.json.gz')),v=JSON.parse(gunzipSync(bytes));
  eq(summary.game,introGame.game);eq(v.summary,summary);
  eq([v.script,v.query,v.eye,v.plan],[introGame.js,query,eye,digest(plan)]);
  for(const f of ['config/rules.json','data/nav.json','data/map.json','data/free.u8','data/sight.u8','data/rooms/plant.json','data/props.json',
    'src/sim/night.js','src/sim/paths.js','src/game/body.js','src/game/session.js','src/game/things.js','src/core/time.js',
    'src/xr/body.js','src/xr/input.js','src/xr/way.js','src/xr/fix.js','src/xr/numbers.js'])
    assert(site.read(f).equals(read(f)),f);
  assert(v.card&&v.version);
  eq(v.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  const served=network(v,files);
  site.clean();
  return {v,plan,visit:sha(bytes),dir,served};
}

// The session invokes onSounds immediately AFTER the rules have used
// input, but BEFORE movement 15*k+1. Check every tick, including travel
// with no photo, against a fresh night without a scripted player.
export function replay(v){
  const cfg=structuredClone(rules);delete cfg._from;
  const n=sim.openNight(cfg,null,query.seed,{tell:true,wish:false});
  const {beats,rows,first,final}=v,start=rows.findIndex(r=>r.label==='start');
  assert(start>0&&beats.length);
  const live=rows.slice(start),last=live.at(-1);
  eq([first.step,first.t,first.player.room,first.seed,first.brain,first.faults],[0,0,'office',query.seed,null,[]]);
  eq(n.order.map(i=>n.C[i].id),first.order);
  eq(nav.hides.filter((_,i)=>n.hideOpen[i]).map(h=>h.code),first.hides.open);
  eq(beats.length,Math.ceil(last.game.steps/per));
  let next=0,entry=null;
  const h=map.hides.find(h=>h.code==='H7');
  const events=[],rooms=[],visits=[];
  for(const [i,b] of beats.entries()){
    eq([b.rule,b.t,b.step],[i+1,i*dt,i*per],'clock at rules row '+i);
    point([b.input.x,b.input.y],[b.x,b.z]);
    while(live[next].game.steps<b.step)next++;
    const g=live[next].game,prev=live[next-1]?.game??g;
    // Body.human() remembers the fastest pace since the previous
    // rule, but only the last tablet state. A click or turn by itself
    // must not supply a step sound or an extra metre.
    const ran=live.some(r=>r.game.pace==='run'&&r.game.steps>b.step-per&&r.game.steps-r.n<b.step);
    eq([b.input.pace,b.input.tablet],[ran?'run':'still',g.tablet],'input at '+b.t);
    // A travel batch has a single axis and no turn, or turns in
    // place. During entry the rules move the guard instead.
    if(!entry){
      const f=g.steps===prev.steps?0:(b.step-prev.steps)/(g.steps-prev.steps);
      point([b.x,b.z],[prev.x+(g.x-prev.x)*f,prev.z+(g.z-prev.z)*f]);
      eq([b.prev,g.phase],['free','free']);
    }else{
      // The rule reads the body position before the next step, even
      // when that same rule will mark the player fully hidden.
      const f=Math.min(1,(b.step-entry.step)/(hz*rules.player.hideEnter));
      point([b.x,b.z],[entry.x+(h.x-entry.x)*f,entry.z+(h.y-entry.z)*f]);
      eq(b.prev,n.P.hidden>=0?'hidden':'entering');
    }
    // The automatic light switch happens one movement after the
    // 'hidden' transition. The rule which decides it still sees light.
    eq([b.input.flash,b.input.leave,b.input.sw,b.input.bumps,b.input.lures,b.input.throws],
      [b.prev!=='hidden',false,-1,[],[],[]]);
    assert(n.tick(structuredClone(b.input)),'unexpected end of night at '+i);
    const p=n.P;
    if(!entry&&p.entering>0)entry=b;
    eq([n.t,n.step,n.F.dark,n.jobs,n.told],[b.t,b.rule,b.dark,b.jobs,b.events],'rules '+i);
    eq([p.fixing,p.entering,p.hideIdx,p.hidden,p.exiting],[b.fixing,b.enter,b.hideIdx,b.hidden,b.exit]);
    eq(nav.rooms[nav.room[p.node]].id,b.room);
    if(rooms.at(-1)!==b.room)rooms.push(b.room);
    const actors=n.C.filter(c=>c.awake);
    eq(actors.length,b.awake.length);
    for(const [k,c] of actors.entries()){
      const s=b.awake[k];
      eq([c.id,c.mode],[s.id,s.mode]);
      point(n.posOf(c),s.pos);point([c.eP,c.dP],[s.direct,s.path]);
    }
    for(const e of n.told)events.push({step:b.step+1,t:b.t,...e});
    visits.push({x:b.x,z:b.z,step:b.step,prev:b.prev});
  }
  eq([n.done,final.over,final.result,final.step,final.t,final.seed,final.brain],
    [false,false,null,n.step,n.t,query.seed,null]);
  eq([final.player,final.faults,final.effects.dark],[last.player,[last.fault],last.dark]);
  eq(n.jobs.length,1);
  eq(final.faultsToCome,n.jobTimes.length-n.jobs.length);
  return {ticks:n.step,t:n.t,events,rooms,poses:digest(visits),input:digest(beats.map(b=>b.input))};
}

// PNG pixels were compared before archival. Check them again from the
// lossless WebP, and compute the bottom-up readPixels values separately
// for each eye. An average across the combined stereo image is not enough.
export async function verifyShot(dir,shot,bytes=read(join(dir,shot.label+'.webp'))){
  const {data,info}=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[2*eye,eye,3]);
  eq(sha(data),shot.image.rgb);
  eq([0,1].map(i=>gl(data,eye,i)),shot.gl);
  eq(sha(bytes),shot.image.webp);
  for(const f of shot.gl)assert(f.mean>0&&f.lit>0,shot.label);
  const eyes=[];
  for(let i=0;i<2;i++){
    const e=Buffer.alloc(3*eye*eye);
    for(let y=0;y<eye;y++){
      const x=(y*2+i)*3*eye;
      data.copy(e,y*3*eye,x,x+3*eye);
    }
    eyes.push(sha(e));
  }
  assert.notEqual(eyes[0],eyes[1],shot.label);
  return eyes;
}
export async function pairs(v,dir){
  const records=[];
  eq(readdirSync(dir).sort(),['visit.json.gz',...v.shots.map(s=>s.label+'.webp')].sort());
  for(const s of v.shots){
    const r=v.rows[s.index];
    assert(/^[a-z]+$/.test(s.label)&&s.index>(records.at(-1)?.index??-1));
    eq([s.label,s.step,s.rig,s.hide,s.veil,s.handle,s.edge],
      [r.label,r.game.steps,r.rig,r.hide,r.veil,r.piece.part.handle,r.drawn]);
    eq(s.frame,r.count+1);
    if(s.index+1<v.rows.length)eq(v.rows[s.index+1].count,s.frame+1);
    // The headset was centred over the rig; only its pitch changed.
    // Test against the displayed body, not the *next* fixed position.
    const pitch=2*Math.atan2(r.head[3],r.head[6])*180/Math.PI;
    point([s.head.x,s.head.y,s.head.z,s.head.yaw,s.head.pitch,s.head.roll,s.head.eyesApart],
      [r.rig.x,r.rig.y+r.head[1],r.rig.z,r.rig.yaw,pitch,0,.063]);
    point([s.head.x,s.head.z,r.head[4],r.head[5]],[r.game.shownX,r.game.shownZ,0,0]);
    const eyes=await verifyShot(dir,s);
    records.push({label:s.label,step:s.step,index:s.index,t:r.t,rgb:s.image.rgb,eyes,gl:s.gl});
  }
  eq(new Set(records.flatMap(r=>r.eyes)).size,2*records.length);
  return records;
}

// R482 had an early observer stop at the cabinet. If the outward
// photos are from a different visit, prove the prefix BEFORE using
// them. No continuation of one game's state in the other. The only
// excluded counters are absolute page time and number of draws: a
// stereo capture adds a draw with no steps. Elapsed clocks must agree.
export function common(v,earlier){
  const wall=v.rows.findIndex(r=>r.label==='at-wall'),end=earlier.rows.findIndex(r=>r.label==='at-wall');
  assert(wall>0);eq(end,wall);
  for(const k of ['summary','script','version','card','iwer','query','eye','plan','device','before','first'])
    eq(v[k],earlier[k],k);
  const relative=x=>x.rows.slice(0,wall+1).map(({count,clock,...rest})=>({...rest,clock:clock-x.rows[0].clock}));
  const rows=relative(earlier),n=rows.at(-1).rule;
  eq(rows,relative(v),'outbound controllers and state');
  const beats=earlier.beats.slice(0,n);
  eq(beats,v.beats.slice(0,n),'outbound rules');
  const last=rows.at(-1);
  eq([last.game.focus,last.piece.real,last.piece.drawn,last.piece.part.body,last.piece.part.takes],
    [{kind:'job',i:0},true,false,'breaker_lever@J1',0]);
  // The original recorder did not yet have a photo-subset flag. It
  // stopped before calibration; there is no offset property in its JSON.
  eq(earlier.stop,{reason:'no room handle',step:last.game.steps,phase:'night',t:last.t,result:null,player:last.player});
  eq([earlier.rows.length,earlier.beats.length,Object.hasOwn(earlier,'offset'),Object.hasOwn(earlier,'approach')],
    [wall+1,n,false,false]);
  return {batches:rows.length,steps:last.game.steps,ticks:beats.length,rows:digest(rows),rules:digest(beats)};
}
