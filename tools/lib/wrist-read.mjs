// R501. Read a closed browser visit, never a second rendering. Keep the
// sampling clock, the guard's steps, the rules and the drawn knob distinct.
// node tools/lib/wrist-read.mjs J8|J3|J12 BEFORE [AFTER]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,hash,hz,per,rules,map} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {original as unlabelled} from './van-entry-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {expanded} from './doorway-route.mjs';
import {record} from './egress-read.mjs';
import {changes} from './case-key-read.mjs';
import {plan} from './wrist-visit.mjs';
import {parts,first} from './wrist-route.mjs';
import {scriptFor,old,base,original} from './wrist-live.mjs';

const eq=assert.deepEqual,hex=s=>/^[0-9a-f]{64}$/.test(s);
const knob=r=>r.job.parts.at(-1),fault=(r,code)=>r.faults.find(q=>q.code===code);
const gap=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i]));
const close=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-5,x+' vs '+y);
const inputs={
  J12:['5e5364fcf097fb129c397fc62fb1470272d49490f6624fc1e565f524cf43febc',32,0,-90,377.75],
  J3:['af8ffaaca347c99ba14e5e9e1aac200d6d50e87302bc2480c7b3d3440018d20b',127,3,90,71.25],
  J8:['b333c97868ba89e250631c3b984509d90d34fa74671dd21e195ce18ddbe4e99f',61,2,75,52]
};
const firstFile='assets/index-CQOGiZ-P.js';
function packageCheck(v,p){
  const s=v.summary;
  eq([v.stop,v.interruption,v.failed,v.blocked,v.errors],[null,null,[],[],[]]);
  eq([v.script,v.iwer,v.query,v.eye,s.files],[s.js,driver,p.query,320,130]);
  assert(v.card.includes('SwiftShader')&&v.version&&hex(s.js)&&hex(s.html)&&hex(s.manifest));
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  if(v.mode==='before')eq([s.game,s.tree,s.manifest,s.asset,s.js,s.html],[old,base,original,firstFile,
    '46fc70f92f30f12b5419eaf3d5f155cfbea76ce43aa0eb97cc951fba89a83de2',
    '588b497665ab4d0118f297124745474231f4a0eb41dc87d39c12ecb7baa0a461']);
  else assert(s.game!==old&&s.tree!==base&&s.manifest!==original&&s.asset!==firstFile);
  const files=new Map();
  for(const r of v.requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected],[url,'GET',200,null]);
    assert(r.n>0&&hex(r.hash));
    if(files.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(files.get(r.key),r);
    }
    files.set(r.key,r);
  }
  eq([files.get(s.asset).hash,files.get('index.html').hash,files.size],[s.js,s.html,120]);
  assert(v.requests.length<=files.size+1);
  files.delete(s.asset);files.delete('index.html');
  const shared=hash([...files].sort());
  eq(shared,'f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02');
  return {responses:v.requests.length,static:files.size,shared};
}

// No catches on these particular tapes. Require live headset readings
// and compare the actual gamepad and head on every update since the title.
export function captureCheck(v,p){
  eq([hz,per,rules.dt],[60,15,.25]);
  const {query,commands,payload:{rows,marks},timeline,end}=p;
  eq([v.program,v.commands,p.seed],[sha(scriptFor(p)),...inputs[p.code].slice(0,2)]);
  eq([v.before,v.device,v.commands,v.query],[{phase:'title',night:0},'Meta Quest 3',commands,query]);
  const f=v.first;
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,p.seed,0,0,null,'office',[],null]);
  const {log,displays,shots,beats}=v;
  eq([log.length,displays.length,beats.length],[rows.length,rows.length,Math.ceil(end/per)]);
  const offset=log[2].clock;let count=log[0].count,photo=0;
  assert(Number.isSafeInteger(offset)&&offset>=hz&&Number.isSafeInteger(count)&&count>0);
  eq(shots.map(s=>s.step),marks);
  const dark=[];
  for(const [i,r] of log.entries()){
    const {k,sample}=timeline[i],active=i>=2,phase=active?'night':'title',body=Math.max(0,k),d=displays[i];
    eq(r.controls,rows[i],'controller packet '+i);
    eq([r.i,r.phase,r.clock,r.count,r.game.steps,r.asked,r.nightSteps,r.views,r.wish.hands,r.source,r.seen,r.present,r.light,r.tier],
      [i,phase,offset+k,count,body,body,body,2,2,'VR sticks and hands','visible',true,'right','quest'],'timing '+i);
    if(active){
      const ticks=Math.ceil(body/per);
      eq([r.rule,r.t,r.result,r.catch,r.reports],[ticks,Math.max(0,ticks-1)*rules.dt,null,null,[]]);
      eq(r.actors.map(q=>q.id),['statue','lamp','listener']);
      if(i>2)eq(r.lines.join(' | ')||null,r.prompt);
    }
    eq([d.n,d.count,d.clock,d.body,d.phase,d.aligned],[r.controls.n,count,r.clock,body,phase,true]);
    eq(d.eyes.length,2);assert(d.unlike>=0&&d.unlike<=255);
    for(const [j,e] of d.eyes.entries()){
      eq([e.eye,e.x,e.y,e.width,e.height],[j?'right':'left',320*j,0,320,320]);
      assert(e.mean>=0&&e.mean<=255&&e.lit>=0&&e.lit<=1&&/^[0-9a-f]{1,8}$/.test(e.hash));
    }
    if(d.eyes.some(e=>!e.mean))dark.push([i,k]);
    if(sample){
      const s=shots[photo++],frame=s.frames[0];
      eq([s.index,s.label,s.clock,s.step,s.frames.length,frame.mask,frame.frame],
        [i,'step-'+k,r.clock,body,1,false,++count]);
      eq([d.samePNG,d.original,d.eyes],[true,undefined,frame.gl]);
      for(const name of ['head','rig','torch','veil','catch','hide','edge'])eq(frame[name],r[name],name);
      eq(frame.words,r.lines);eq(r.veil.cut,0);
    }else eq([d.samePNG,d.original],[undefined,undefined]);
    count++;
  }
  eq(photo,marks.length);eq(hash(expanded(log.map(r=>r.controls))),p.held);
  for(const [i,b] of beats.entries()){
    eq([b.step,b.rule,b.witness.t,!!b.caught],[i*per,i+1,i*rules.dt,false]);
    assert(Array.isArray(b.events)&&Array.isArray(b.sounds));
  }
  const a=log.at(-1),z=v.final;
  eq([a.game.steps,z.phase,z.step,z.t,z.player,z.creatures,z.faults,z.result],
    [end,a.phase,a.rule,a.t,a.player,a.actors,a.faults,null]);
  return {packets:log.length,steps:end,checks:photo,rules:beats.length,dark,offset,
    commands,held:p.held,program:v.program,clock:hash(beats),readout:hash(displays)};
}

async function images(v,dir){
  const files=new Set(['observations.json.gz','visit.json.gz']),pixels=[];
  const get=f=>{
    const path=join(dir,f);eq(realpathSync(path),resolve(path));
    assert(lstatSync(path).isFile()&&!files.has(f));files.add(f);return read(path);
  };
  for(const s of v.shots){
    const [b]=await unpack(s,get,v.eye);
    assert(b.some(Boolean)&&s.frames[0].gl.every(e=>e.mean>0));pixels.push(b);
  }
  eq([...files].sort(),readdirSync(dir).sort());
  return pixels;
}

export function payment(v,p){
  const {code,turn,stopped,again,span}=p,prior=v.mode==='before';
  const {room,secs}=map.jobs.find(q=>q.code===code),[,seed,pre,sweep,early]=inputs[code];
  const counts=span/per,rest=sweep<0?0:-sweep,at=k=>v.log.find(r=>r.game.steps===k);
  eq([seed,pre+span/hz],[v.first.seed,secs]);
  const event=type=>v.beats.flatMap(b=>b.events.filter(e=>e.type===type&&e.job===code).map(()=>b.witness.t));
  const idx=v.final.faults.findIndex(q=>q.code===code);
  assert(idx>=0);
  const paid=v.beats.filter(b=>b.input.fix===idx);
  eq(paid.length,secs/rules.dt);
  for(const b of paid)eq([b.input.pace,b.input.flash,b.input.tablet],['still',true,false]);
  const t=paid.at(-1).witness.t,fixed=event('fixed'),start=at(turn),j=fault(start,code);
  eq(event('break'),[j.brokeAt]);
  eq(fixed,[t]);
  eq(v.beats.flatMap(b=>b.sounds.filter(q=>q.what==='fault fixed'&&q.job===code).map(()=>b.witness.t)),fixed);
  const arm=paid.filter(b=>b.step<turn),hand=paid.slice(arm.length);
  eq(arm.length,pre/rules.dt);eq(hand.length,counts);
  if(pre){
    const lead=arm.map(b=>b.step);
    eq(lead,Array.from({length:arm.length},(_,i)=>lead[0]+i*per));
    eq(lead[0],first(code).arrived+2*per);
    eq(lead.at(-1),turn-2*per);
  }
  eq([j.worked,j.fixedAt,knob(start).value,knob(start).held],[pre,-1,rest,false]);
  const still=hand.filter(b=>b.step<=stopped),free=hand.slice(still.length);
  if(prior){
    eq(still.length,counts);eq(t,early);
    for(const [i,b] of still.entries())eq(b.witness.t,t-(counts-i-1)*.5);
  }else{
    assert(still.length>0&&still.length<counts&&t>again/hz);
    assert(free.every(b=>b.step>=again&&b.step<again+1+span+2*per+1));
  }
  const changes=[],history=[],strokes=[],grips=[],autoDrop=[];
  let down=0;
  for(const r of v.log){
    const k=r.game.steps;
    if(k<turn)continue;
    const q=fault(r,code),piece=r.job,key=knob(r);
    const work=paid.filter(b=>b.step<k).length*rules.dt,done=work===secs;
    eq([q.room,q.secs,q.brokeAt,q.worked,q.fixedAt],[room,secs,j.brokeAt,work,done?t:-1]);
    eq([piece.real,piece.adopted,piece.told,piece.drawn,piece.turn,piece.broken],
      [true,true,true,false,done?-1:parts[code].length-1,!done]);
    eq(piece.parts.map(a=>a.body),parts[code]);eq(key.kind,'knob');
    eq([r.player.room,r.game.phase,r.game.hidden,r.game.x,r.game.z,r.game.pace,r.torch.on,r.game.tablet],
      [room,'free',-1,start.game.x,start.game.z,'still',true,false]);
    close(piece.target,work/secs);close(key.value,rest+sweep*key.local);
    if(changes.at(-1)?.[2]!==work)changes.push([k,r.t,work]);
    history.push([k,work,key.value,key.held,key.turned,piece.use,r.prompt]);
    if(k>turn&&k<=stopped){
      const grab=!!r.controls.left.buttons[1];
      // Finish can precede the open packet. The original tap finishes
      // on step 22666: by the next read the game has let go even though
      // the squeeze is still down. Check input and ownership separately.
      const takes=Math.ceil((k-turn)/(2*per)),held=grab&&!done;
      eq(grab,(k-turn-1)%(2*per)<per);
      eq([key.held,key.turned,key.takes,key.lets],[held,0,takes,takes-Number(held)]);
      if(grab&&!held)autoDrop.push(k);
      eq(r.grip,start.grip);eq(r.controls.left.rot,start.controls.left.rot);
      if(grab)down+=r.controls.n;
      grips.push([r.controls.n,grab,key.takes,key.lets]);
    }
    if(k>again&&k<=again+1+span){
      close(gap(r.grip,start.grip),0);
      if(key.held){
        assert(!prior);strokes.push([k,key.turned,key.value,work]);
        close(Math.abs(key.turned),Math.abs(sweep)*(k-again-1)/span);
      }
    }
  }
  eq([down,grips.at(-1).slice(-2)],[span,[counts,counts]]);
  eq(autoDrop,prior&&code==='J12'?[22670,22675]:[]);
  const inspect=at(stopped+2*per),q=fault(inspect,code),key=knob(inspect);
  const final=v.log.at(-1),g=knob(final);
  eq([q.worked,q.fixedAt,key.held],[pre+still.length*rules.dt,prior?t:-1,false]);
  close(key.value,rest+sweep*Math.min(1,still.length/(counts-1)));
  eq([g.takes,g.lets,g.held,fault(final,code).worked],[counts+Number(!prior),counts+Number(!prior),false,secs]);
  close(g.value,rest+sweep);
  assert(prior?strokes.length===0:strokes.some(r=>Math.abs(r[1])>0));
  const points=v.shots.map(({index})=>{
    const r=v.log[index],key=knob(r),q=fault(r,code);
    return [r.game.steps,r.t,q.worked,q.fixedAt,key.value,key.turned,key.held,r.prompt,r.inside?.map(e=>e.whole)??null];
  });
  return {code,mode:v.mode,opened:j.brokeAt,prior:arm.map(b=>b.witness.t),paid:hand.map(b=>b.witness.t),
    stationary:{counts:still.length,steps:down,grips:counts,work:q.worked-pre,angle:key.value,fixed:q.fixedAt,
      hold:hash(grips.map(([n,grab])=>[n,grab])),ownership:hash(grips),autoDrop},
    finished:t,changes,strokes,history:hash(history),points};
}

export async function inspect(dir,code,mode){
  const p=plan(code),{data:v,record:visit}=record(dir),early=record(dir,'observations');
  eq(v.mode,mode);eq(unlabelled(v),early.data);
  const network=packageCheck(v,p),timing=captureCheck(v,p);
  const pixels=await images(v,dir),result=payment(v,p);
  const info={code,mode,visit,observations:early.record,network,timing,version:v.version,summary:v.summary,
    inputs:hash(v.beats.map(b=>b.input)),photos:hash(pixels.map(sha))};
  return {v,info,result,pixels};
}
export async function review(code,first,second){
  const a=await inspect(first,code,'before');
  if(!second)return {runs:[a]};
  const b=await inspect(second,code,'after'),{v:u}=a,{v:v}=b;
  for(const k of ['card','version','query','commands','program','first','device','eye'])eq(u[k],v[k],k);
  eq(a.info.network.shared,b.info.network.shared);
  eq(a.result.stationary.hold,b.result.stationary.hold);
  const same=r=>[r.controls,r.game.steps,r.rig,r.head,r.grip,r.game.x,r.game.z,r.t];
  eq(u.log.map(same),v.log.map(same));
  const split=u.beats.findIndex((r,i)=>v.beats[i].input.fix!==r.input.fix);
  assert(split>0);eq(u.beats.slice(0,split),v.beats.slice(0,split));
  const contrast=u.shots.map(({step:k},i)=>[k,...changes(a.pixels[i],b.pixels[i],u.eye)]);
  for(const c of contrast.slice(0,2))eq(c.slice(1).map(x=>x.count),[0,0]);
  assert(contrast[3].slice(1).every(e=>e.count>0));
  return {runs:[a,b],pair:{code,matched:split,firstDifference:u.beats[split].witness.t,contrast}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert([2,3].includes(args.length));
  const {runs,pair}=await review(...args);
  for(const a of runs){console.log('Visit',JSON.stringify(a.info));console.log('Result',JSON.stringify(a.result));}
  if(pair)console.log('Pair',JSON.stringify(pair));
}
