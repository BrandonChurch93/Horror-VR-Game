// R502. Check a closed recording without the game running. Measure when
// the guard starts the pull, requests cover, gets inside and can see out.
// node tools/lib/tap-cover-read.mjs turn|retake DIR [EARLIER_TURN_DIR]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,hash,hz,per,rules,nav,dt} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {original} from './van-entry-read.mjs';
import {record} from './egress-read.mjs';
import {expanded} from './doorway-route.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {pictures as originals} from './early-xr-check.mjs';
import {sight} from './early-xr-replay.mjs';
import {route,poses,prefix,seam} from './tap-cover-route.mjs';
import {game,tree,pin,scriptFor} from './tap-cover-live.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-5,a+' vs '+b);
const code='J12',id=nav.hides.findIndex(h=>h.code==='H23');
const programs={
  turn:['9536e004c164c0bbf906eccb5ed1126537826fd7adde936c2f620409bfaec111','a5b26f6160bab57d2d655c4a7208a380decc9e1125d964e5d97f56c8bc905edd'],
  retake:['4c312fa81cee4c2e6a5bdba8a5d35ced838fb7755ac8de938dcd58bc4d2930a1','db687c59f139dbe06e052d507915cfb0bef830f3c028006d0042d18d12aea19a']
};
export function network(v,p){
  eq(v.mode,p.mode);eq([v.commands,v.program],programs[p.mode]);
  eq([v.commands,v.program],[p.commands,sha(scriptFor(p))]);
  eq([v.stop,v.failed,v.blocked,v.errors],[null,[],[],[]]);
  const s=v.summary;
  eq([s.game,s.tree,s.manifest,s.files,s.js],[game,tree,pin,130,v.script]);
  eq(v.script,'10e3418f5db7b27b37aba8023edca08b25aa6c395a9b2568669b2393f7460196');
  eq([v.iwer,v.query,v.eye,v.device],[driver,p.query,p.payload.eye,'Meta Quest 3']);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  assert(v.card.includes('SwiftShader')&&v.version);
  const files=new Map();
  for(const r of v.requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected],[url,'GET',200,null]);
    if(files.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(files.get(r.key),r);
    }
    files.set(r.key,r);
  }
  eq([files.size,files.get(s.asset).hash,files.get('index.html').hash],[120,s.js,s.html]);
  files.delete(s.asset);files.delete('index.html');
  const shared=hash([...files].sort());
  eq(shared,'f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02');
  assert(v.requests.length<=121);
  return {distinct:files.size+2,responses:v.requests.length,shared};
}

// Never turn an in-flight catch into a second's worth of extra movement.
// Display time can run beyond a catch, but the last body step is final.
export function clocks(v,p){
  const {log,displays,beats,shots,interruption:hit,first:f}=v;
  const {rows,after,marks}=p.payload;
  eq(v.before,{phase:'title',night:0});
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,p.seed,0,0,null,'office',[],null]);
  const last=hit?.i??rows.length-1,offset=log[2].clock,end=hit?.step??p.end,extra=[];
  assert(Number.isInteger(last)&&last>=3&&last<rows.length&&Number.isSafeInteger(offset)&&offset>=hz);
  if(hit){
    const z=log[last];let elapsed=hit.catch.steps;
    eq(hit,{i:last,clock:z.clock,step:z.game.steps,phase:z.phase,t:z.t,result:z.result,catch:z.catch});
    assert(Number.isInteger(elapsed)&&elapsed>=0&&elapsed<rows[last].n);
    eq([hit.phase,hit.clock,hit.step,hit.t],['caught',offset+p.timeline[last].k,p.timeline[last].k-elapsed,hit.result.endT]);
    eq(end,hit.t*hz+1);
    for(const k of after)if(k>elapsed){extra.push({k,n:k-elapsed});elapsed=k;}
  }
  eq([log.length,displays.length,beats.length],[last+1+extra.length,log.length,Math.ceil(end/per)]);
  const dark=[],checks=[],commands=log.slice(0,last+1).map(r=>r.controls);
  eq(hash(commands.slice(0,551)),prefix);
  if(!hit)eq(hash(expanded(commands)),p.held);
  let count=log[0].count;
  assert(Number.isSafeInteger(count)&&count>0);
  for(const [i,r] of log.entries()){
    const more=extra[i-last-1],elapsed=more?.k??(hit&&i===last?hit.catch.steps:null);
    const done=elapsed!==null,k=done?end+elapsed:p.timeline[i].k;
    const body=done?end:Math.max(k,0),n=Math.ceil(body/per);
    const phase=i<2||elapsed>=3*hz?'title':done?'caught':'night';
    eq(r.controls,more?{...rows[last],n:more.n}:rows[i],'controls '+i);
    eq([r.i,r.clock,r.count,r.phase,r.game.steps,r.asked,r.nightSteps,r.views,r.wish.hands,
      r.source,r.seen,r.present,r.tier,r.light],
      [more?null:i,offset+k,count,phase,body,body,body,2,2,'VR sticks and hands','visible',true,'quest','right'],'clock '+i);
    if(i>=2){
      eq([r.rule,r.t,r.result],[n-Number(done),Math.max(0,n-1)*dt,done?hit.result:null]);
      eq(r.actors.map(q=>q.id),['statue','lamp','listener']);
    }
    if(phase==='night'&&i>2)eq(r.lines.join(' | ')||null,r.prompt);
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.black],
        [elapsed,0,'statue',elapsed>Math.round(hz*(rules.stage.catch.turn+rules.stage.catch.face))]);
      eq(r.caught.since,+(elapsed/hz).toFixed(3));
    }else{eq(r.catch,null);assert(!r.caught);}
    if(done){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const report=r.reports[0];
      eq([report.seed,report.night,report.endT,report.reason,report.caughtBy,report.win],[p.seed,1,hit.t,'caught','statue',false]);
    }else eq(r.reports,[]);
    const d=displays[i];
    eq([d.aligned,d.n,d.clock,d.count,d.body,d.phase,d.eyes.length],[true,r.controls.n,r.clock,count,body,phase,2]);
    for(const [j,e] of d.eyes.entries()){
      eq([e.eye,e.x,e.y,e.width,e.height],[j?'right':'left',j*320,0,320,320]);
      assert(e.mean>=0&&e.mean<=255&&e.lit>=0&&e.lit<=1&&/^[0-9a-f]{1,8}$/.test(e.hash));
    }
    if(d.eyes.some(e=>!e.mean))dark.push([i,k,phase]);
    if(done||marks.includes(body)){
      const s=shots[checks.length],frame=s.frames[0];
      const label=more?'end-'+elapsed:done?'interrupted':'step-'+body;
      eq([s.index,s.label,s.step,s.clock,s.frames.length,frame.mask,frame.frame],
        [i,label,body,r.clock,1,false,++count]);
      eq([d.samePNG,d.original,d.eyes],[true,undefined,frame.gl]);
      for(const key of ['head','rig','torch','veil','hide','catch','edge'])eq(frame[key],r[key],key);
      eq(frame.words,r.lines);checks.push(label);
    }else eq([d.samePNG,d.original],[undefined,undefined]);
    count++;
  }
  eq(checks.length,shots.length);
  for(const [i,b] of beats.entries()){
    eq([b.step,b.rule,b.witness.t],[i*per,i+1-Number(!!hit&&i===beats.length-1),i*dt]);
    eq(b.actors.map(c=>c[0]),['statue','lamp','listener']);
  }
  const r=log.at(-1),z=v.final;
  eq([r.game.steps,z.phase,z.step,z.t,z.player,z.creatures,z.result],
    [end,r.phase,r.rule,r.t,r.player,r.actors,r.result]);
  return {packets:last+1,extra:extra.length,steps:end,rules:beats.length,offset,checks:checks.length,dark,
    program:v.program,sent:hash(commands),inputs:hash(beats.map(b=>b.input)),decisions:hash(beats.map(b=>b.actors)),
    catchStep:hit?.catch.steps??null,terminal:r.reports[0]?.line??null};
}

export function repair(v,p){
  const at=i=>v.log[p.idx(i)],fixed=at(573),contact=at(550);
  const events=type=>v.beats.flatMap(b=>b.events.filter(e=>e.job===code&&e.type===type).map(()=>b.witness.t));
  const paid=v.beats.filter(b=>b.input.fix===1),t=paid.at(-1).witness.t;
  eq([events('break'),events('fixed'),paid.length],[[288.25],[t],8]);
  eq(v.beats.flatMap(b=>b.sounds.filter(q=>q.what==='fault fixed'&&q.job===code).map(()=>b.witness.t)),[t]);
  eq([fixed.game.steps,t,fixed.t],[t*hz+1,376+p.delay/hz,t]);
  const times=paid.map(b=>b.witness.t);
  eq(times,Array.from({length:8},(_,i)=>374.25+i*dt+(p.extra&&i>=4?dt:0)));
  const wrist=[],reach=[],angle=[],radius=[];
  for(const r of v.log.slice(550,p.idx(574)+1)){
    const {job:j,game:g}=r,q=j.parts[0],f=r.faults[1],work=paid.filter(b=>b.step<g.steps).length*dt;
    const done=work===f.secs;
    eq([f.code,f.room,f.secs,f.worked,f.fixedAt,j.real,j.adopted,j.told,j.drawn,j.broken,
      q.kind,q.body,g.phase,g.x,g.z,g.pace,r.torch.on,g.crouch,g.tablet],
      [code,'rest',2,work,done?t:-1,true,true,true,false,!done,'knob','tap_handle@J12',
        'free',contact.game.x,contact.game.z,'still',true,true,false]);
    near(q.value,-90*q.local);near(j.target,work/f.secs);
    const grip=!!r.controls.left.buttons[1];
    if(r.i<=p.idx(573)){
      // The player's hand follows the rotating handle. The centre of
      // this arc is not the hand position on first contact. In the
      // stationary control the wrist turns in place instead.
      near(r.grip[1],contact.grip[1]);
      const distance=Math.hypot(r.grip[0]-contact.game.x,r.grip[2]-contact.grip[2]);
      near(distance,q.radius);radius.push(distance);
      const rot=r.controls.left.rot;
      eq([rot[0],rot[2]],[0,0]);
      angle.push(round(360/Math.PI*Math.atan2(rot[1],rot[3])));
      if(grip)reach.push(Math.hypot(...r.grip.map((x,i)=>x-r.head['xyz'[i]])));
    }
    // The grip is still closed on the finishing update; whether the
    // game lets go that step or on the next depends on the read phase.
    if(!done||!grip)eq(q.held,grip);
    else eq(r.i,p.idx(573));
    if(!done)assert(r.prompt?.includes('tap')&&r.inside.every(e=>e.whole));else eq(r.prompt,null);
    wrist.push([r.game.steps,r.t,work,q.held,q.takes,q.lets,round(q.turned),round(q.value),r.prompt]);
  }
  const mid=at(563).job.parts[0],end=at(574).job.parts[0],take=p.extra?2:1;
  eq(angle[0],0);near(angle[13],-45);near(angle.at(-1),-82.5);
  assert(angle.every((q,i)=>i===0||q<=angle[i-1]));
  eq([mid.held,mid.takes,mid.lets,end.takes,end.lets,end.held],[true,1,0,take,take,false]);
  near(Math.abs(mid.turned),45);near(end.value,-90);
  if(p.extra){
    const [open,regrip]=v.log.slice(seam,seam+2),a=open.job.parts[0],b=regrip.job.parts[0];
    eq([a.held,a.takes,a.lets,b.held,b.takes,b.lets],[false,1,1,true,2,1]);
    // The rotation of a quaternion relative to itself can leave a few
    // floating point units around zero. Keep the actual poses exact.
    assert(Number.isFinite(b.turned)&&Math.abs(b.turned)<1e-12);
    eq(b.value,a.value);
    eq([open.faults[1].worked,regrip.faults[1].worked],[1,1]);
    for(const r of [open,regrip])eq([r.grip,r.controls.left.rot],[at(563).grip,at(563).controls.left.rot]);
  }
  return {fixed:t,step:fixed.game.steps,paid:times,takes:take,reach:[round(Math.min(...reach)),round(Math.max(...reach))],
    radius:[round(Math.min(...radius)),round(Math.max(...radius))],lastWrist:angle.at(-1),lastHandle:end.value,
    wrist:hash(wrist),samples:wrist.filter((q,i)=>[0,1,13,...(p.extra?[14,15]:[]),wrist.length-3,wrist.length-2,wrist.length-1].includes(i))};
}

export function shelter(v,p){
  const at=i=>v.log[p.idx(i)],request=at(598),accept=at(600),inside=at(605),view=at(606);
  eq([at(575).torch.on,at(576).game.crouch,at(576).game.pace,at(577).game.pace,at(578).game.pace],
    [false,false,'sneak','walk','walk']);
  near(at(578).game.z-at(575).game.z,1.45);near(at(578).game.x-at(579).game.x,1.4);
  const turn=poses.map((n,i)=>{
    const r=at(n);
    near(r.game.yaw,-(i+1)*22.5);near(r.rig.yaw,r.game.yaw+1.5);
    eq([r.torch.on,r.game.phase,r.game.pace,r.player.room],[false,'free','still','rest']);
    return [r.game.steps,r.t,round(-r.rig.yaw),r.actors[0].far,r.prompt!==null,r.inside?.map(e=>e.whole)??null];
  });
  const offer=v.log.find(r=>r.prompt?.includes('Middle stall')&&r.game.steps>=at(575).game.steps);
  assert(offer&&offer.game.steps<request.game.steps);eq(offer.i,p.idx(584));
  const pull=v.log.slice(p.idx(591),p.idx(598)+1);
  eq(pull.map(r=>Math.round(1000*r.cur.d)),[0,0,40,80,120,160,199,200]);
  for(const [i,r] of pull.entries()){
    eq([r.cur.code,r.cur.mode,r.cur.held,r.controls.left.buttons[1],r.game.phase,r.pulses],
      ['H23','in',i>0,Number(i>0),'free',i===7?3:2]);
  }
  eq([at(599).game.phase,at(599).controls.left.buttons[1],at(599).pulses],['free',0,3]);
  eq(v.beats.filter(b=>b.input.hide===id).map(b=>b.step+1),[accept.game.steps]);
  eq([request.game.steps,accept.game.steps,inside.game.steps,view.game.steps],
    [22827,22831,22906,22936].map(n=>n+p.delay));
  const path=[];
  for(let n=600;n<=605;n++){
    const r=at(n);near(r.game.x,36.5);
    if(n<605)eq([r.game.phase,r.player.gettingIn,r.player.hidden,r.veil.cut],['entering',true,null,1]);
    if(n>600){const dz=r.game.z-at(n-1).game.z;assert(dz>0&&dz<.25);}
    path.push([r.game.steps,r.t,round(r.game.z),round(r.veil.cut)]);
  }
  eq([inside.player.hidden,inside.game.phase,view.game.phase,view.veil.cut,view.t-inside.t],['H23','hidden','hidden',0,.5]);
  near(inside.game.z,39.1);
  const entry=v.beats[inside.t/dt],prior=v.beats[inside.t/dt-1],c=prior.actors[0];
  eq(entry.events.filter(e=>e.type==='hide').map(e=>e.hide),['H23']);
  eq(entry.sounds.filter(e=>e.what==='in hiding').map(e=>e.spot),['H23']);
  // finishEnter looks before the patrol moves. Do not use the node
  // reported on the first subsequent display as the sight origin.
  const tick=b=>({time:b.witness.t,step:b.step+1,actors:b.actors,events:b.events});
  const result=sight({code:'H23',stall:nav.hides[id].node,at:inside.t,step:inside.game.steps,
    awake:c[1],mode:c[2],actor:c[3],lit:inside.player.lit},tick(prior),tick(entry));
  eq([result.seen,!!v.interruption],[!!p.extra,!!p.extra]);
  if(p.extra){
    const hit=v.log[v.interruption.i];
    eq([hit.t,hit.game.steps,hit.player.hidden,v.final.phase,hit.result.reason,hit.result.caughtBy],
      [384,23041,'H23','title','caught','statue']);
  }else{
    eq([v.final.phase,v.final.t,v.final.player.hidden,v.final.result],['night',389.5,'H23',null]);
    for(const b of v.beats.slice(inside.t/dt)){
      eq([b.witness.hidden,b.actors[0][2],b.actors[0][4]],[id,'patrol',-1]);
      assert(!b.events.some(e=>['found','hunt','caught'].includes(e.type)));
    }
  }
  return {turn,offer:[offer.game.steps,offer.t,offer.prompt],request:request.game.steps,accept:accept.game.steps,
    path,result,firstClearSample:view.t,events:entry.events,until:v.final.t};
}

export async function inspect(mode,dir){
  const p=route(mode),{data:v,record:visit}=record(dir),early=record(dir,'observations');
  eq(original(v),early.data,'pre-encoding observations');
  const proof={mode,visit,observations:early.record,version:v.version,network:network(v,p),timing:clocks(v,p)};
  const pixels=new Map(),names=new Set(['observations.json.gz','visit.json.gz']),projections=[];
  const get=name=>{
    const path=join(dir,name);eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    assert(!names.has(name));names.add(name);return read(path);
  };
  for(const s of v.shots){
    const r=v.log[s.index],[rgb]=await unpack(s,get,v.eye);
    pixels.set(s.index,rgb);
    if(s.head){
      eq(s.head.length,2);
      const counts=s.head.map((runs,i)=>{
        let end=-1,size=0,coarse=0,onBoard=0;
        for(const [a,len] of runs){
          assert(Number.isInteger(a)&&Number.isInteger(len)&&a>end&&len>0&&a+len<=v.eye*v.eye);
          size+=len;end=a+len;
          for(let j=a;j<end;j++){
            const x=j%v.eye,y=Math.floor(j/v.eye),b=r.inside?.[i];
            if(x%5===2&&y%5===2)coarse++;
            if(b?.ahead&&x+1>=b.across[0]*v.eye&&x<=b.across[1]*v.eye&&y+1>=b.down[0]*v.eye&&y<=b.down[1]*v.eye)onBoard++;
          }
        }
        eq(coarse,r.rays[i],'head projection vs coarse rays '+s.label);
        return [size,onBoard];
      });
      projections.push([s.label,...counts]);
    }
  }
  eq([...names].sort(),readdirSync(dir).sort());
  proof.photos=hash([...pixels.values()].map(sha));proof.projections=projections;
  proof.repair=repair(v,p);proof.cover=shelter(v,p);
  return {p,v,pixels,proof};
}

// The old turn has normal / omitted / restored buffers. Re-use its
// difference measurement ONLY when the current full image, eye pose,
// head region and body step are identical. Never re-render an absent
// enemy, or infer the player's recognition from a projected outline.
export async function previous(u,dir){
  const {p,v,pixels}=u;
  eq(p.mode,'turn');
  const {data:old,record:visit}=record(dir);
  eq(visit,'fa6d779b333fa7bc082b64a8f930fc28b68aff0589cd8d6ebc8be29bc1a2a712');
  const env=q=>[q.query,q.eye,q.device,q.version,q.card,q.iwer,q.first.seed,q.first.brain];
  eq(env(old),env(v));eq([old.mode,old.stop,old.errors,old.blocked,old.failed],['early',null,[],[],[]]);
  // The earlier observer stored the same inputs directly on each row.
  // Check the complete prefix, not just the sampled poses or a seed.
  const controls=old.rows.slice(0,v.log.length).map(({n,head,left,right})=>({n,head,left,right}));
  eq(hash(controls),v.commands);
  for(const [i,q] of controls.entries())eq(q,v.log[i].controls,'archived input '+i);
  const frames=await originals(old,dir),same=[],different=[];
  for(const s of v.shots){
    const q=old.shots.find(o=>o.index===s.index);if(!q)continue;
    const r=v.log[s.index],base=old.rows[q.index],file=q.frames[0];
    eq([s.step,r.rig,r.t,r.actors,r.torch.on,r.head],[q.step,base.rig,base.t,base.actors,base.torch.on,file.head]);
    if(sha(pixels.get(s.index))!==file.image.rgb){different.push(q.label);continue;}
    eq([s.head,file.image.rgb],[q.head,q.frames.at(-1).image.rgb]);
    const b=frames.photos.find(b=>b.label===q.label);
    assert(b.compare&&b.eyes.length===2);
    // Bounding rectangles only. A miss proves that no changed pixel
    // overlapped the instruction. A hit alone would not prove occlusion.
    const overlap=b.eyes.map(({box},i)=>{
      const rect=r.inside?.[i];
      if(!rect?.ahead||!box)return null;
      const [x,y,right,bottom]=box,n=v.eye;
      return right+1>=rect.across[0]*n&&x<=rect.across[1]*n&&
        bottom+1>=rect.down[0]*n&&y<=rect.down[1]*n;
    });
    same.push({label:q.label,step:s.step,t:r.t,untilPull:u.proof.cover.request-s.step,
      changed:b.eyes.map(e=>e.changed),head:b.eyes.map(e=>e.headStrong),
      bounds:b.eyes.map(e=>e.box),overlap,cells:b.grid.map(e=>e.count),
      mean:b.grid.map(e=>e.mean),pass:b.grid.every(e=>e.over)});
  }
  const turn=same.filter(row=>row.label.startsWith('turn-'));
  const both=turn.filter(row=>row.changed.every(Boolean));
  const warning=both.filter(row=>row.head.every(Boolean));
  return {visit,controls:hash(controls),bar:frames.bar,same,different,atTurn:{matched:turn.length,both:both.length,head:warning.length,
    over:turn.filter(row=>row.pass).length,first:both[0]?.step??null,last:both.at(-1)?.step??null,
    firstHead:warning[0]?.step??null,lastHead:warning.at(-1)?.step??null}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,early,...extra]=process.argv.slice(2);eq(extra,[]);
  const result=await inspect(mode,dir);console.log('Visit',JSON.stringify(result.proof));
  if(early)console.log('Original',JSON.stringify(await previous(result,early)));
}
