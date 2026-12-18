// R402a/J4. Run on the reviewed, compiled game, not an overlay or capture.
// node tools/lib/valve-key-live.mjs BUILT_GAME FRESH_TAG desktop|quest
// The latter is still a keyboard, NOT a Quest. Fixture positions the player
// once, after the alarm. Only real E events change the work. The other two
// faults are not removed and the clock is not replaced.
import assert from 'node:assert/strict';
import {fixture,hash} from './tablet-warning-fixture.mjs';
import {pack} from './valve-sight-live.mjs';
const [root,tag,tier,...etc]=process.argv.slice(2);
assert(['quest','desktop'].includes(tier)&&!etc.length);
const {open,report:r,load,read,json,save,close}=await fixture(root,tag,'jobs');
const {playing}=await load('tools/lib/play.mjs');
const {RULES_DT:dt}=await load('src/core/time.js');
const rules=json('config/rules.json'),map=json('data/map.json');
const code='J4',instruction='Turn the wheel valve shut',size=[1280,720];
const job=map.jobs.find(j=>j.code===code),total=job.secs;
const group=json('data/rooms.json').storage.own_things.find(j=>j.code===code);
const [part]=group.move,asset=json('data/props.json')[part.body],at=asset.place.find(x=>x.code===code);
const eq=assert.deepEqual,eps=1e-6;
eq([dt,job.loud,total,rules.jobs.count,job.fix,group.move.length,part.body,part.axis,part.from,part.to,at.rot],
  [.25,true,6,3,instruction+' with both hands',1,'valve_wheel','z',120,0,0]);
eq(hash(read('public/'+asset.file)),asset.sha256);
eq(asset.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
const first=12,half=total/2/dt,wait=1/dt;
const prompt=(w,held)=>(held?'Keep E held, stand still, look anywhere: ':'E, held: ')+instruction+
  ' ('+(total-w).toFixed(1)+' s)';
const change=[...rules.wakes.map((_,i)=>['wakes.'+i,rules.night+1]),['jobs.first',first],['jobs.jitter',0]];
Object.assign(r,{test:'valve keyboard',change,size,tier,dt,first,asset:asset.sha256,shots:{},rows:[]});
let ok=false;
try{
  const page=await open({tier},{width:size[0],height:size[1]});
  const {G,click}=await playing(page);
  const shot=async n=>{
    const a=await G(()=>window.__game.night().step);
    const image=await page.screenshot({type:'png',timeout:60000});
    eq(await G(()=>window.__game.night().step),a);
    r.shots[n]=await pack(tag,n,image,...size);save();
  };
  assert(await G(change=>{
    const g=window.__game;
    window.__keyJ4={keys:[],ticks:[],look:()=>{
      const n=g.night(),j=n.faults.find(x=>x.code==='J4'),a=g.things().grips.filter(x=>x.code==='J4');
      return {t:n.t,step:n.step,seed:n.seed,alarms:n.faults.length,awake:n.creatures.filter(x=>x.awake).length,
        room:n.player.room,pos:[n.player.x,n.player.z],light:n.player.flashlight,work:j?.worked,
        fixing:n.player.fixing,fixedAt:j?.fixedAt,prompt:g.screen().prompt,count:a.length,grip:a[0],
        owned:g.own().things.includes('J4'),shown:window.__play.props.list().find(x=>x.name==='valve_wheel@J4')?.shown};
    }};
    g.onSounds((sounds,told,session)=>{
      const j=session.night.jobs.find(x=>x.code==='J4');if(!j)return;
      window.__keyJ4.ticks.push({t:session.night.t,work:j.prog,fixedAt:j.fixedAt,
        sounds:sounds.filter(x=>x.job==='J4').map(x=>[x.what,x.loud??null]),
        events:told.filter(x=>x.job==='J4').map(x=>x.type)});
    });
    for(const type of ['keydown','keyup'])addEventListener(type,e=>{
      if(e.code==='KeyE'&&!e.repeat)window.__keyJ4.keys.push([e.type,e.isTrusted,window.__keyJ4.look().work]);
    },true);
    return change.every(([k,v])=>g.set(k,v));
  },change));
  assert(await click());
  const until=fn=>page.waitForFunction(fn,null,{timeout:120000});
  await until(()=>window.__game.screen().phase==='night'&&window.__game.night().step>=3);
  const jobs=await G(()=>window.__game.things().faults);
  eq(jobs.length,map.jobs.length);
  for(const j of map.jobs)eq(jobs.find(x=>x.code===j.code)?.fix,j.code===code?instruction:j.fix);
  const real=s=>s.shown&&s.owned&&s.count===1&&s.grip.kind==='turn'&&s.grip.body===part.body+'@'+code;
  r.start=await G(()=>window.__keyJ4.look());
  assert(real(r.start)&&r.start.room==='office'&&!r.start.alarms&&r.start.grip.value===part.to);
  await until(()=>{const s=window.__keyJ4.look();return s.fixedAt<0&&s.grip.progress===0;});
  r.node=jobs.find(j=>j.code===code).node;
  assert(await G(({node,m})=>window.__game.put(...node,m.x,m.z,m.y),{node:r.node,m:at}));
  await until(()=>window.__game.screen().prompt.startsWith('E, held: '));
  r.idle=await G(()=>{const s=window.__keyJ4.look();window.__game.holdAt(s.step);return s;});
  await shot('open');
  assert(real(r.idle));eq([r.idle.work,r.idle.grip.value,r.idle.prompt],[0,part.from,prompt(0,false)]);
  // Stop after every rules update, allowing a complete paint before reading.
  const advance=async count=>{
    const rows=await G(count=>new Promise((resolve,reject)=>{
      const g=window.__game,rows=[];let k=g.night().step;
      const advance=()=>{g.holdAt(++k);requestAnimationFrame(see);};
      function see(){
        const n=g.night().step;
        if(n>k)return reject(Error('skipped '+k));
        if(n<k)return requestAnimationFrame(see);
        rows.push(window.__keyJ4.look());if(rows.length===count)resolve(rows);else advance();
      }
      advance();
    }),count);
    r.rows.push(...rows);save();
    const s=rows.at(-1);console.log(s.t,s.work,s.grip.value,s.prompt||'clear',s.fixedAt);
  };
  await page.keyboard.down('KeyE');await advance(half);await shot('held');
  await page.keyboard.up('KeyE');await advance(wait);await shot('pause');
  await page.keyboard.down('KeyE');await advance(half);await shot('shut');
  await page.keyboard.up('KeyE');await advance(wait);await shot('after');
  Object.assign(r,await G(()=>({keys:window.__keyJ4.keys,ticks:window.__keyJ4.ticks})));
  eq(r.keys,[['keydown',true,0],['keyup',true,total/2],['keydown',true,total/2],['keyup',true,total]]);
  const last=2*half+wait,finish=r.idle.t+last*dt;
  const ticks=r.ticks.filter(x=>x.t>r.idle.t);
  eq(ticks.length,last+wait);eq(r.rows.length,ticks.length);
  const turn=w=>Math.min(1,w/(total-dt));
  let credited=0,largestError=0,angleError=0,previous=r.idle;
  for(const [index,s] of r.rows.entries()){
    const i=index+1,t=ticks[index],paid=i<=half||(i>half+wait&&i<=last);
    if(paid)credited+=dt;
    const done=i>=last,work=credited;
    eq([s.t,s.step,s.seed,s.room,s.pos,s.alarms,s.awake,real(s)],
      [r.idle.t+i*dt,r.idle.step+i,r.seed,'storage',r.node,1,0,true]);
    eq([s.work,s.fixedAt,s.fixing,s.prompt],[work,done?finish:-1,paid&&!done?code:null,done?'':prompt(work,paid)]);
    eq([t.t,t.work,t.fixedAt],[s.t,s.work,s.fixedAt]);
    eq(t.sounds.filter(x=>x[0]==='fixing'),paid?[['fixing',true]]:[]);
    eq(t.events.filter(x=>x==='fixed').length,Number(i===last));
    eq(t.sounds.filter(x=>x[0]==='fault fixed').length,Number(i===last));
    const g=s.grip,k=g.progress;
    assert(k>=turn(previous.work)-eps&&k<=turn(work)+eps&&k>=previous.grip.progress-eps);
    const a=(g.value-part.from)*Math.PI/180,[x,y,z]=part.grip;
    const p=[at.x+x*Math.cos(a)-y*Math.sin(a),at.y+x*Math.sin(a)+y*Math.cos(a),at.z+z];
    largestError=Math.max(largestError,Math.hypot(...p.map((v,i)=>v-g.at[i])));
    angleError=Math.max(angleError,Math.abs(g.value-(part.from+k*(part.to-part.from))));
    if(done)assert(!g.inTurn&&g.value===part.to);
    previous=s;
  }
  const angles=new Set(r.rows.slice(half,half+wait).map(s=>s.grip.value));
  eq(angles.size,1);eq(credited,total);assert(largestError<eps&&angleError<eps);
  eq(r.payload[asset.file],asset.sha256);
  console.log('Verified E',r.keys,'loud increments',credited/dt,'pause',wait*dt,'s at',...angles,
    'degrees, elapsed',finish-r.idle.t,'s, largest grip error (m)',largestError,'angle error',angleError);
  ok=true;
}finally{await close(ok);}
