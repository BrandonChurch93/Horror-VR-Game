// Lead 957. Reject a wrong walk, silently replaced hand action or stale
// distribution before doing any comparison between submitted games.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {museum} from './shelter-route.mjs';
import {visits,run} from './fault-route.mjs';
import {digest,sha} from './locker-night.mjs';
import {replies,timeline,samePose} from './mist-check.mjs';
import {decode} from './mist-save.mjs';
import {gl} from './xr-edge-pair.mjs';
import {misty} from './comfort-release.mjs';

const eq=assert.deepEqual;
export const modes=['quest','desktop','stereo'];
export async function plan(dir,release){
  const m=await museum(dir,release);
  m.xr=(await m.pkg.site.load('src/xr/numbers.js')).XR;
  const {commands,row,trace}=run(m,visits.find(t=>t.code==='J7'));
  eq(digest(row),'20b83dfa981a05d402c36a3b2373b87cf5846c56933dd7684d9b55fb394c9552');
  eq(digest(commands),row.stats.commands);
  eq(digest(trace),row.trace);
  const room=JSON.parse(m.pkg.site.read('data/rooms/antiq.json'));
  eq(room,JSON.parse(m.pkg.site.read('data/rooms.json')).antiq);
  const j=room.own_things.find(t=>t.code==='J7');
  eq([j.face,j.tell,j.lens],[[-1,0],[59.2,1.25,23.545],release===misty?undefined:[59.2,1.25,22.88]]);
  if(release!==misty){
    const {ownThings}=await m.pkg.site.load('src/game/own.js');
    const records=JSON.parse(m.pkg.site.read('data/rooms.json'));
    const {map,rules}=m.data,all=Object.keys(records);
    const take=(line,loaded=all)=>ownThings({...records,antiq:{...room,
      own_things:room.own_things.map(t=>t===j?line:t)}},loaded,map,rules.stage.switchAt);
    const batch=take(j);
    eq(batch.refused,[]);eq([...batch.by].filter(([,t])=>t.lens).map(([k])=>k),['J7']);
    eq(batch.by.get('J7').lens,j.lens);assert.notEqual(batch.by.get('J7').lens,j.lens);
    const waiting=take(j,all.filter(id=>id!=='antiq'));
    assert(!waiting.by.has('J7')&&waiting.waiting.some(t=>t.room==='antiq'&&t.code==='J7'));
    const {lens,...legacy}=j;
    eq(take(legacy).refused,[]);eq(take(legacy).by.get('J7').lens,undefined);
    for(const line of [{code:'J7',lens},{...j,face:undefined},{...j,tell:undefined},
      ...[null,[],[1,2],[59.2,1.25,22.88,0],[59.2,Infinity,0],[59.2,'1',0],[59.3,1.25,22.88]]
        .map(v=>({...j,lens:v}))]){
      const changed=take(line);
      eq(changed.refused.map(v=>[v.room,v.code]),[['antiq','J7']]);assert(!changed.by.has('J7'));
    }
  }
  eq(JSON.parse(m.pkg.site.read('config/showcase.json')).look.bake.level,3);
  return {m,release,row,trace,commands,room};
}

// Prove that the generated boxes are actually seated on the post,
// facing west, normal depth. Not the centre of the grab target.
function mounting(mark,z,w){
  eq(mark.glow,1);
  samePose(mark.matrix,[0,0,w,0,0,.05,0,0,-.012,0,0,0,59.194,1.25,z,1]);
}

// Check the gap between samples as well as at the captured instants. For
// this hinge the southward distance of each wood vertex is x cos(a) -
// z sin(a), for a in [0,50] degrees. With x positive and z negative that
// function is positive and concave: its minimum is at an endpoint. This
// bounds the whole triangle, but says nothing about the viewer's line of
// sight. The latter is a separate test against each recorded camera.
function sweepGap(a){
  const {door,lens}=a.frames[0].state.piece;
  const start=a.frames[0].state.piece.grips[0].value*Math.PI/180;
  assert(start<0&&start>-Math.PI/2);
  let nearest=Infinity,vertices=0;
  for(const {geom} of a.history.geometry){
    for(let j=0;j<geom.vertices.length;j+=3){
      const x=geom.vertices[j],z=geom.vertices[j+2];
      assert(x>0&&z<0);
      nearest=Math.min(nearest,x,x*Math.cos(start)+z*Math.sin(start));
      vertices++;
    }
  }
  assert(vertices>0);
  for(const {state:{piece:p}} of a.frames){
    const angle=p.grips[0].value*Math.PI/180;
    assert(angle>=start&&angle<=0);
    eq(p.wood.length,a.history.geometry.length);
    for(const wood of p.wood)eq(wood.world,p.door);
    samePose([p.door[2],p.door[6],p.door[10],p.door[14]],
             [Math.cos(angle),0,Math.sin(angle),door[14]]);
    eq(p.lens?.matrix,lens?.matrix);
  }
  const woodZ=door[14]+nearest;
  if(!lens)return {vertices,woodZ};
  const m=lens.matrix,southZ=m[14]+.5*(Math.abs(m[2])+Math.abs(m[6])+Math.abs(m[10]));
  const gap=woodZ-southZ;
  assert(gap>0,'lens enters the swept wood');
  return {vertices,woodZ,southZ,gap};
}
function hands(a){
  const {history:h,entry,travel}=a;
  eq([entry.from,entry.to],[2544,2564]);eq(h.moves,2544);eq(h.keys,[]);
  eq(travel.map(t=>t[0]),[.75,1.5,1.75,2.25,3]);
  assert(travel.every(t=>t[6]===0));
  const used=h.hand.filter(s=>s.use),held=[0,1].map(i=>h.hand.filter(s=>s.held[i]));
  assert(used.length&&held.every(q=>q.length));
  for(const [i,s] of h.hand.entries()){
    eq(s.k,2594+3*(i+1));assert(s.grip&&s.shown.length===2);
    if(i){
      const b=h.hand[i-1];
      assert(s.worked>=b.worked&&s.worked<=b.worked+.25);
    }
  }
  assert(held[0].at(-1).k<held[1][0].k);
  const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  const sweep=Math.max(...held[0].map(s=>distance(s.grip,held[0][0].grip)));
  const twist=Math.max(...held[1].map(s=>Math.abs(s.wrist)));
  assert(sweep>0&&twist>0);
  return {calls:h.hand.length,held:held.map(q=>q.length),used:used.length,sweep,twist,
    first:held.map(q=>q[0].k),last:held.map(q=>q.at(-1).k),digest:digest(h.hand)};
}
export async function visit(dir,plan,view){
  const bytes=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(bytes,{maxOutputLength:8e6}));
  const {history:h,frames,size,release}=a,{row}=plan,stereo=view==='stereo',old=plan.release===misty;
  const width=view==='quest'?640:1280,height=stereo?width/2:width*9/16;
  eq(size,{width,height});eq(a.row,row);eq(a.commands,row.stats.commands);
  eq([a.view,release,a.served,a.errors,a.title],[view,plan.release,plan.release.js,[],[true,'statue',true,0]]);
  eq(a.query,{mode:'live',tier:stereo?'quest':view,seed:97,sound:0});
  eq(a.device,stereo?sha(read('node_modules/iwer/build/iwer.min.js')):null);
  assert(a.card&&a.version);replies(a.requests,plan);
  if(!old){
    const idle={code:'J7',set:'#200000',colour:'#200000'};
    eq(a.idle.step,0);eq(a.idle.key,idle);eq(a.idle.lenses.length,1);
    const {code,set,colour}=a.idle.lenses[0];eq({code,set,colour},idle);
  }
  const {shots}=row;
  const tags=['red','dim','ready',...(stereo?['take']:[]),'swing','half',...(stereo?['retake']:[]),'key','fixed','green'];
  eq(frames.map(f=>f.tag),tags);
  const hand=stereo?hands(a):null;
  if(!stereo){
    eq(h.moves,shots.ready);
    eq(h.keys,[['keydown','KeyE',true,shots.ready],['keyup','KeyE',true,shots.fixed]]);
    eq([h.hand,h.poses],[[],[]]);
  }
  eq(h.steps.length,Math.ceil(frames.at(-1).state.k/plan.m.period));
  const common=stereo?Math.ceil(shots.ready/plan.m.period):h.steps.length;
  const units=timeline(h.steps.slice(0,common),plan.trace);
  const keys=Object.keys(a.files),cache=new Map(),pixels={},rows={};
  eq(readdirSync(dir).sort(),['session.json.gz',...keys.map(k=>a.files[k].path)].sort());
  for(const id of keys)await decode(dir,a.files,id,cache);
  let frame=0;
  for(const f of frames){
    const {tag,state:s,raw}=f,p=cache.get(raw),q=s.piece;
    assert(p&&/^[0-9a-f]{64}$/.test(f.png));
    eq([f.width,f.height,a.files[raw].width,a.files[raw].height],[width,height,width,height]);
    const rule=Math.ceil(s.k/plan.m.period),beat=h.steps[rule-1];
    eq([s.t,s.rule,s.lit,s.fx,[s.job]],[beat[1],rule,beat[9],beat[7],beat[6]],tag);
    eq([s.phase,s.hidden,s.room,s.tablet,s.torch,s.spot[0],s.views.length],
      ['free',-1,'antiq',false,true,true,stereo?2:1]);
    eq([s.job.code,s.job.brokeAt,s.job.secs],['J7',28.75,3]);
    const done=s.job.fixedAt>=0;
    eq(q.colour,done?'#30d060':(s.t*2%1<.5?'#ff2a1a':'#400000'));
    eq(done,['green','fixed'].includes(tag));
    if(tag in shots&&(!stereo||['red','dim','ready'].includes(tag)))eq(s.k,shots[tag]);
    const [door,key]=q.grips;
    eq([door.body,key.body],['case_door@J7','case_key@J7']);
    if(['red','dim','ready'].includes(tag)){
      eq([door.value,key.value,s.job.worked],[-50,0,0]);
      if(!stereo)eq(s.message,row.prompt);
    }
    if(tag==='swing')assert(door.value>-50&&door.value<0&&key.value===0);
    if(tag==='key')assert(key.value>0&&key.value<90&&door.value===0);
    if(tag==='green')eq([door.value,key.value,s.job.worked],[0,90,3]);
    mounting(q,23.545,.12);
    if(old)eq(q.lens,undefined);
    else {
      mounting(q.lens,22.88,.03);assert(q.index!==q.lens.index);
      eq(q.lens.posted,{code:'J7',set:q.colour,colour:q.colour,shown:true,at:[59.194,1.25,22.88],
        size:[.03,.05,.012],turn:-90,glow:1});
    }
    if(stereo){
      eq(f.gl,[gl(p,height,0),gl(p,height,1)]);
      eq([f.eyes.step,f.eyes.views,f.eyes.beam,s.xr.k],[s.k,2,true,s.k]);
      assert(f.eyes.frame>frame&&f.eyes.head.eyesApart>0);frame=f.eyes.frame;
      assert(f.gl.every(v=>v.lit>0&&v.mean>0));
      assert.notDeepEqual(s.views[0].world,s.views[1].world);
    }else eq([f.gl,f.eyes,s.xr],[undefined,undefined,null]);
    if(tag!=='red'){
      const first=frames[0].state;
      eq(s.views,first.views,'view moved: '+tag);
      eq(s.pose,first.pose,'guard moved: '+tag);
    }
    rows[tag]=f;pixels[tag]=p;
  }
  const metadata={dir,view,game:release.game,session:sha(bytes),size,rules:h.steps.length,
    common,trace:digest(h.steps),units,requests:a.requests.length,draws:frames.length,files:keys.length,
    images:Object.fromEntries(frames.map(f=>[f.tag,f.raw])),card:a.card,version:a.version,hand,
    clearance:sweepGap(a)};
  return {a,rows,pixels,metadata};
}
