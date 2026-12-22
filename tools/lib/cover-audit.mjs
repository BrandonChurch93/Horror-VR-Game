// R593. Independent reader of the raw WebXR probes, pad levels, and
// night callbacks. An edge flash alone isn't proof of entry or exit.
// node tools/lib/cover-audit.mjs OLD_LEFT OLD_RIGHT [NEW_LEFT NEW_RIGHT]
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync,realpathSync,lstatSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {plan,game,tree,opposite} from './cover-plan.mjs';
import {pages,scope} from './cover-live.mjs';
import {play} from './cover-page.mjs';
import {meter,program} from './cover-sample.mjs';
import {driver} from './van-xr-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual,near=(a,b)=>assert(Math.abs(a-b)<2e-5,a+' != '+b);
const angle=(a,b)=>near(((a-b)%360+540)%360-180,0);
const same=(a,b)=>{eq(a.length,b.length);a.forEach((x,i)=>near(x,b[i]));};
const version='159.0.8154.6',original='71f1327f99bf81211ec4210900600e9edd112ca625dfe1ca8bbc05be9db3bed1';
const oldScript='1a3e53482885d7a38c701d361098b0245ba72271ea672f4daf3789eb477ae7f6';
export function load(dir){
  dir=resolve(dir);eq(realpathSync(dir),dir);
  const used=[];
  function part(f){
    assert(/^[a-z0-9.-]+$/.test(f)&&!f.startsWith('.'));
    const p=join(dir,f);eq(realpathSync(p),p);assert(lstatSync(p).isFile());
    used.push(f);return read(p);
  }
  const buf=part('visit.json.gz'),v=JSON.parse(gunzipSync(buf));
  return {v,visit:sha(buf),part,complete:()=>eq(readdirSync(dir).sort(),used.sort())};
}
export async function audit(capture,config,old){
  const {v,part,visit}=capture,{rows,hand,photos,times:t,eye}=config;
  // The config crosses the browser boundary as JSON, including -0 yaw.
  eq(v.config,JSON.parse(JSON.stringify(config)));eq([config.suite,config.seed,config.eye],['loss',1,640]);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.scope,v.version,v.iwer,sha(play.toString())],[scope,version,driver,original]);
  assert(v.card.includes('SwiftShader'));
  eq([v.first.seed,v.first.player.room,v.begin.light,v.begin.source,v.begin.canvas],
    [1,'office',opposite(hand),'VR sticks and hands',{width:2*eye,height:eye}]);
  if(old)eq([v.summary.game,v.summary.tree,v.script],[game,tree,oldScript]);
  else assert(v.summary.game!==game&&v.summary.tree!==tree&&v.script!==oldScript);
  eq([v.script,v.summary.files],[v.summary.js,130]);
  const allFrames=v.program===original;
  if(allFrames)assert(old&&hand==='left');
  else eq([v.program,v.original,v.meter],[sha(program(config)),original,sha(meter.toString())]);
  for(const r of v.requests)eq([r.rejected,r.method,r.status],[null,'GET',200]);
  eq(v.requests.filter(r=>r.key===v.summary.asset).map(r=>r.hash),[v.script]);
  eq(v.requests.filter(r=>r.key==='index.html').map(r=>r.hash),[v.summary.html]);
  eq(v.visits.map(r=>r.id),rows.map(r=>r.id));eq(v.shots.map(s=>s.label),photos);
  const frames=new Map(),events=[],requests=[],attempts=[];
  let step=0,count=v.begin.frame,pulses=0;
  for(const [i,r] of rows.entries()){
    const a=v.visits[i],{log}=a;
    eq([a.code,a.hand,a.open,a.absent,a.auto],[r.code,hand,true,false,true]);
    assert(v.first.hides.open.includes(r.code));angle(a.aim.look,r.out);
    for(const f of log){
      const label=a.id+'-'+f.key;
      assert(!frames.has(label));frames.set(label,f);
      step+=f.n;
      eq([f.step,f.asked,f.frame,f.trigger,f.steer],[step,step,++count,0,0]);
      assert(f.n>=0&&f.t<t.wake);eq([f.trace.grip.length,f.trace.ray.length],[1,1]);
      const absent=f.missing==='both',lost=!!f.missing;
      eq([f.trace.grip[0]===null,f.trace.ray[0]===null,f.hands],[lost,absent,absent?1:2]);
      if(!absent)same(f.trace.ray[0],f.pos);
      if(!lost)same(f.trace.grip[0],f.pos.map((x,i)=>x+v.begin.offset[i]));
      if(!allFrames){
        const d=f.draws,save=photos.includes(label);
        eq([d.omit,d.error,d.canvas>0,d.skipped>0],[!save,0,save,!save]);
      }
    }
    const by=Object.fromEntries(log.map(f=>[f.key,f]));
    eq(by.offer.focus,{kind:'hide',i:r.i});same([by.offer.x,by.offer.z],r.stand);
    for(const mode of ['in','out']){
      const enter=mode==='in',at=k=>by[mode+'-'+k],trial=enter?a.entry:a.exit;
      const kind=enter?r.kindIn:r.kindOut,d=enter?r.need:r.push;
      const ready=at('ready'),gap=at('lost'),back=at('returned'),closed=at('closed');
      const falsePress=old&&kind!=='both',dest=enter?'hidden':'free',phase=enter?'entering':'exiting';
      const before=enter?'free':'hidden',prior=enter?r.look:r.out;
      eq([trial.base,trial.kind,trial.falsePress],[pulses,kind,falsePress]);
      same(ready.hand,enter?r.rest:r.inner);eq([ready.edge.mode,ready.edge.need,ready.edge.held],[mode,d,false]);
      if(d){assert(at('half').edge.held);near(at('half').edge.d,d/2);}
      eq([gap.n,gap.missing,back.missing,closed.missing],[kind==='between'?0:1,kind==='both'?'both':'grip',null,null]);
      for(const f of [gap,back,closed]){
        // The held sample can coincide with the first rule read after
        // an unintended request. A later zero-step photograph can too.
        const expected=falsePress&&f.step>=trial.acceptance?phase:before;
        eq([f.squeeze,f.button,f.phase,f.trigger,f.edge.mode],[1,true,expected,0,mode]);
        angle(f.look,prior);
      }
      eq([back.edge.held,closed.edge.held,closed.pulses],[falsePress,falsePress,pulses+Number(falsePress)]);
      if(!falsePress){
        const release=at('cancel'),take=at('fresh');
        eq([release.squeeze,release.pulses,release.phase,release.edge.held],[0,pulses,before,false]);
        near(release.edge.d,0);eq([take.squeeze,take.edge.held],[1,true]);
      }
      const sent=falsePress?(!d&&kind==='grip'?gap:back):at(d?'finish':'fresh');
      const n=sent.step-1;
      eq([sent.edge.spent,sent.use,sent.pulses],[true,true,++pulses]);near(sent.edge.d,d);
      eq(sent.last,{code:r.code,kind:ready.edge.kind,mode,step:n,open:true});eq(trial.request,sent.last);
      // First body read after the rule that consumes the press.
      const accept=1+Math.ceil(sent.step/t.period)*t.period,end=accept+t[mode];
      eq([trial.acceptance,trial.finish],[accept,end]);
      const begin=at('accepted'),last=at('last'),arrive=at('arrive'),next=at('next'),clear=at('clear');
      eq([begin.step,last.step,arrive.step,next.step,clear.step],[accept,end-1,end,end+1,end+t.fade+1]);
      for(const f of enter?[begin,at('steering'),last]:[begin,last]){
        eq([f.phase,f.shell,f.cut,f.torch],[phase,false,1,enter]);angle(f.look,prior);
      }
      for(const f of [arrive,next,clear]){
        eq([f.phase,f.hidden,f.spot,f.shell,f.pulses],[dest,enter?r.i:-1,enter?r.code:null,enter,pulses]);
        angle(f.look,r.out);same([f.x,f.z],enter?r.spot:r.exit);
      }
      eq([arrive.torch,next.torch,clear.torch,clear.lit,clear.cut],[enter,false,false,false,0]);
      if(enter){near(clear.eye,r.eye);assert(clear.prompt.includes('get out'));}
      requests.push([accept-1,enter?r.i:-1,!enter]);
      events.push([end-1,enter?{type:'hide',hide:r.code,forced:false}:{type:'unhide'}]);
      attempts.push({hand,id:a.id,mode,kind,d,falsePress,at:sent.key,step:n,accept,end,
        controls:[ready,...(d?[at('begin'),at('half')]:[]),gap,back,closed].map(
          f=>[f.key,f.n,f.pos,f.squeeze,f.trigger,f.steer,f.missing,f.trace])});
    }
    eq(log.filter(f=>f.use).length,2);
  }
  eq([v.events.length,v.final.t,v.final.player.hidden],[Math.ceil(step/t.period),v.events.at(-1).t,null]);
  for(const [i,b] of v.events.entries()){
    eq([b.step,b.t,b.rule],[i*t.period,i*t.period/t.hz,i+1]);assert(b.t<t.wake);
    const a=b.input;eq([a.fix,a.sw,a.tablet,a.bumps,a.throws,a.lures],[-1,-1,false,[],[],[]]);
  }
  eq(v.events.filter(b=>b.input.hide>=0||b.input.leave).map(b=>[b.step,b.input.hide,b.input.leave]),requests);
  eq(v.events.flatMap(b=>b.ev.map(e=>[b.step,e])),events);
  for(const shot of v.shots){
    const f=frames.get(shot.label),[img]=shot.frames;
    eq([shot.step,shot.frames.length,img.frame,img.rig],[f.step,1,f.frame,f.rig]);
    const [raw]=await unpack(shot,part,eye);assert(raw.some(v=>v>0));
  }
  capture.complete();
  const bad=attempts.filter(a=>a.falsePress).length;
  eq([bad,pulses,attempts.length],[old?8:0,12,12]);
  return {visit,hand,allFrames,step,count:v.visits.length,images:v.shots.length,bad,
    approved:pulses-bad,through:v.final.t,attempts};
}
export async function compare(dirs){
  assert([1,2,4].includes(dirs.length));
  const configs=pages(await plan()).filter(v=>v.suite==='loss'),runs=[],records=[];
  for(const [i,dir] of dirs.entries()){
    const capture=load(dir),{v}=capture;
    const row=await audit(capture,configs[i%2],i<2);
    if(i%2)eq(v.summary,records[i-1].v.summary);
    if(i>=2){
      const prior=records[i-2].v;
      eq(v.card,prior.card);eq(v.config,prior.config);eq(v.begin,prior.begin);
      eq(row.attempts.map(a=>a.controls),runs[i-2].attempts.map(a=>a.controls));
      const assets=x=>x.requests.filter(q=>q.key!=='index.html'&&q.key!==x.summary.asset).map(q=>q.key+' '+q.hash).sort();
      eq(assets(v),assets(prior));
    }
    runs.push(row);records.push(capture);
    const {attempts,...brief}=row;
    console.log('Checked page '+JSON.stringify(brief));
  }
  console.log('Grip checks '+hash(runs));
  return {runs,records};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  await compare(process.argv.slice(2));
}
