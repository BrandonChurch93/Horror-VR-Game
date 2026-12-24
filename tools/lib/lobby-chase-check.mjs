// R649. Check a fresh game from title, not a sequence of posed pictures.
// Software and managed runs are checked against their own render buffers.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha,map} from './listener-walk.mjs';
import {control} from './valve-glance-check.mjs';
import {verify} from './valve-glance-cloud.mjs';
import {schedule as tree} from './valve-glance-live.mjs';
import {original} from './lobby-chase-route.mjs';
import {schedule,input,modes,delay} from './lobby-chase-live.mjs';
import {packageOf} from './lobby-chase-run.mjs';

const w='out/work',eq=assert.deepStrictEqual,clean=a=>JSON.parse(JSON.stringify(a));
const meet=(v,k)=>{
  const a=v.log.filter(r=>r.game.steps===k);eq(a.length,1,v.mode+' step '+k);return a[0];
};
const near=(a,b,label)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-5,label+': '+a+' / '+b);
const point=(a,b,name)=>{eq(a.length,b.length);a.forEach((x,i)=>near(x,b[i],name+' '+i));};
const rail=map.hides[20],locker=map.hides[21],title=rail.name+': '+rail.blocked;
eq([rail.code,title,locker.code,XR.hand.reach,XR.way.pull],['H21','Cloakroom rail: rail empty','H22',.35,.2]);
const warn=title+'.',none=['','',-1],switchOn='Left trigger: light on';
function distance(r){
  const [x,,z]=r.intent.hand;
  point(r.hand,r.intent.hand,'hand at rest');
  const dx=rail.x-rail.ex,dz=rail.y-rail.ey;
  const f=Math.max(0,Math.min(1,((x-rail.ex)*dx+(z-rail.ey)*dz)/(dx*dx+dz*dz)));
  return Math.hypot(x-rail.ex-dx*f,z-rail.ey-dz*f);
}
function run(v){
  const m=v.mode,slow=m==='quiet'||m==='expiry',extended=m==='warn'||m==='expiry';
  const press=slow?3304:2641,arch=slow?2907:2541,door=slow?3761:2756;
  const targets=m==='probe'?[arch]:[arch,door],a=k=>meet(v,k);
  const changes=v.beats.flatMap(({witness:t,step},i)=>i&&t.mode!==v.beats[i-1].witness.mode?[[step,t.t,t.mode]]:[]);
  eq(changes,[[1800,30,'patrol'],...slow?[]:[[2370,39.5,'hunt']]],m+' transitions');
  const tape=input(m);
  eq(v.log.map(r=>r.controls),clean(tape.rows.slice(0,v.log.length)),m+' pads');
  if(!slow){
    eq(v.log.slice(0,56).map(r=>r.controls),clean(tree('catch').rows.slice(0,56)));
    eq([v.log[55].game.steps,v.beats[159].step],[2387,2385]);
    eq(a(2386).actors[2].mode,'hunt');
  }else{
    eq(a(2291).game.pace,'walk');eq(a(2531).game.pace,'sneak');
    assert(!v.log.some(r=>r.game.steps>2291&&r.game.pace==='run'));
  }
  const D=map.doors.find(q=>q.code==='D16'),e=a(arch),g=e.game;
  assert(g.z>D.y&&Math.abs(g.x-D.x)<D.w/2&&v.log[e.i-1].game.z<D.y);
  eq(g.pace,slow?'sneak':'run');point([g.x,g.z],[30.6,30+38/60],'arch');
  const t=a(press-1);
  eq([t.game.focus,t.lines,t.prompt,t.message,t.actors[2].mode],
    [{kind:'hide',i:20},[title],title,none,slow?'patrol':'hunt']);
  point([t.game.x,t.game.z],[32,35+50/60],'rail');
  if(m==='probe')return {m,targets,changes};
  const r=a(press),d=distance(r);
  eq([r.wish.use,a(press+1).wish.use,r.intent.use,d<=XR.hand.reach],[true,false,extended,extended],m+' trigger');
  eq([r.game.focus,r.prompt,r.said,r.lines,r.game.phase,r.game.hidden,r.pulses],
    [{kind:'hide',i:20},title,'',[title],'free',-1,0],m+' no duplicate or entry');
  eq(r.message,extended?[warn,'shut spot',press+150]:none,m+' clock');
  point(r.intent.hand,[32+(extended?.26:-.2),1.21,35+50/60-(extended?.18:.24)],'rail press');
  eq(v.log.filter(q=>q.game.steps>=press&&q.intent.use).map(q=>q.game.steps),
    [...extended?[press]:[],...m==='quiet'?[4283]:[]],m+' accepted uses');
  const z=a(door),D21=map.doors.find(q=>q.code==='D21');
  near(z.game.x,D21.x,'office doorway');near(z.game.z,37+26/60,'office doorway z');
  assert(Math.abs(z.game.z-D21.y)<D21.w/2);
  eq([z.game.focus,z.game.prompt,z.lines],[{kind:'switch',i:12},switchOn,
    extended&&!slow?[warn,switchOn]:[switchOn]],m+' office doorway words');
  const result={m,targets,changes,press,d,at:r.intent.hand,accepted:r.intent.use,until:r.message[2],
    door:z.lines,clock:z.t,attempts:v.log.filter(r=>r.wish.use).map(r=>r.game.steps)};
  if(!slow){
    const last=a(2761);
    eq([last.phase,last.t,last.result.caughtBy,last.result.hides,last.catch.steps,last.game.phase,
        last.catch.shown,last.lines,last.pulses],['caught',46,'listener',0,delay[m],'free',true,[],0]);
    eq([a(2660).prompt,a(2663).game.focus,a(2663).prompt],[title,null,extended?warn:null]);
    eq([z.game.pace,last.said],['run','']);
    eq(a(2663).lines,extended?[warn]:[]);
    if(extended)eq([a(2663).said,a(2760).said,a(2760).message[2]],[warn,warn,2791]);
    if(m!=='control'){
      eq(a(2760).lines,z.lines);
      const back=m!=='straight';
      for(const k of [2693,2696,2711,2726,2741,2756,2760]){
        const h=a(k).game;point([h.yaw,h.pitch],[back?-90:0,back?-18:0],'look '+k);eq(h.pace,'run');
      }
    }else{
      eq(tape.commands,original);
      eq(v.log.slice(-2).map(r=>r.game.steps),[2756,2761]);
    }
    result.end=[last.t,last.phase,last.result.hides,last.catch.steps];result.clear=a(2663).lines;
  }else{
    eq([a(3453).prompt,a(3454).prompt,a(3454).said],[extended?warn:null,null,''],m+' expiry');
    eq(v.interruption,null);
    if(m==='quiet'){
      const take=a(4267),almost=a(4282),past=a(4283);
      eq([a(4116).game.focus,a(4117).game.focus],[null,{kind:'hide',i:21}]);
      point(take.hand,[21.38,1.02,39.15],'world grip');
      eq([take.cur.held,take.pulses,almost.cur.held,almost.pulses,almost.intent.use,
        past.intent.use,past.pulses],[true,0,true,0,false,true,1]);
      near(almost.cur.d,.199,'short pull');near(past.hand[2],take.hand[2]-.205,'full pull');
      for(const [step,phase] of [[4290,'free'],[4291,'entering'],[4365,'entering'],[4366,'hidden'],[4518,'hidden']]){
        const x=a(step);eq([x.game.phase,x.phase,x.pulses],[phase,'night',1]);
        if(phase!=='free')eq(x.game.hidden,21);
      }
      eq([a(4518).t,a(4518).hide.on,a(4518).hide.i],[75.25,true,21]);
      result.grip=[take.hand,almost.cur.d,take.hand[2]-past.hand[2],past.pulses];
      result.end=[a(4518).t,a(4518).game.phase,a(4518).hide.i];
    }else result.end=[a(3453).lines,a(3454).lines];
  }
  return result;
}
function matched(visits){
  const {control:c,look:l,straight:s,warn:a,quiet:q,expiry:b,reach:r}=visits;
  eq(hash(c.beats.slice(0,160)),hash(l.beats.slice(0,160)));
  for(const v of [s,l,r,a]){
    eq(v.log.slice(0,56).map(x=>x.controls),c.log.slice(0,56).map(x=>x.controls));
    eq(v.beats.slice(0,160),c.beats.slice(0,160));eq(v.log.at(-1).result,c.log.at(-1).result);
  }
  for(const [plain,other] of [[l,a],[q,b],[l,r]]){
    // No extra hunt, time, light or player position from moving the glove.
    eq(other.beats,plain.beats.slice(0,other.beats.length),other.mode+' rules');
    for(const [i,row] of other.log.entries()){
      const prev=plain.log[i];
      eq([row.game,row.actors,row.t],[prev.game,prev.actors,prev.t],other.mode+' identical path '+i);
    }
  }
  let largest=0;
  for(const [i,t] of s.log.entries()){
    const u=l.log[i];eq([t.game.steps,t.game.pace],[u.game.steps,u.game.pace]);
    if(t.i<2)continue;
    const d=Math.hypot(t.game.x-u.game.x,t.game.z-u.game.z);
    largest=Math.max(largest,d);assert(d<1e-5);
  }
  console.log('Matched controls',hash(c.beats.slice(0,160)),'max path separation',largest);
  return largest;
}
export function inspect(visits){
  const results=[];
  for(const m of Object.keys(visits)){
    const z=run(visits[m]);results.push(z);console.log('Replayed',JSON.stringify(z));
  }
  const drift=modes.every(k=>visits[k])?matched(visits):null;
  return {results,drift};
}
export async function software(inputs){
  const roots=inputs.map(x=>{const [dir,...keys]=x.split(':');assert(keys.length);return [join(w,dir),keys];});
  const entries=await control(roots,packageOf().summary,schedule);
  const visits={};
  for(const [dir,keys] of roots)for(const m of keys){
    assert(!visits[m]&&modes.includes(m));
    visits[m]=JSON.parse(gunzipSync(fs.readFileSync(join(dir,m+'-visit.json.gz'))));
  }
  const proof=inspect(visits);
  console.log('Software outcomes',entries.length,hash(proof));
}
async function cloud(){
  const {measure,report}=await import('./lobby-chase-pixels.mjs');
  const stage=join(w,'hunt496-stage'),folder=join(w,'hunt496-cloud');
  const {visits,receipt,stats,totals,views}=await verify(stage,folder,measure,packageOf().summary,'hunt496');
  eq(Object.keys(visits),modes);
  const proof=inspect(visits);
  const data={receipt,stats,totals,proof,views,notes:report(views)};
  const b=Buffer.from(JSON.stringify(data)+'\n'),dest=join(w,'pixels496.json');
  if(fs.existsSync(dest))eq(fs.readFileSync(dest),b);
  else fs.writeFileSync(dest,b,{flag:'wx',flush:true});
  eq(sha(fs.readFileSync(dest)),sha(b));console.log('Measured file',sha(b));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,...rest]=process.argv.slice(2);
  if(op==='software'){assert(rest.length);await software(rest);}
  else{eq([op,rest],['cloud',[]]);await cloud();}
}
