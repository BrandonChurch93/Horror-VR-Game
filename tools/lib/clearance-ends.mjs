// R680. Run the original two endings from title, not from the case.
// The camera tablet stays DOWN during J7. Every frame tap in these
// schedules is after the repair; the key itself has its own R680 test.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {compare} from './valve-glance-stage.mjs';
import {hash,sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {tape,plans} from './casket-live.mjs';
import {open,programs} from './casket-run.mjs';
import {candidate} from './lockstep-build.mjs';
import {logbook} from './lockstep-guards.mjs';
import {game,manifest} from './lockstep-id.mjs';
import {pairs,replay} from './effigy-check.mjs';
import {engine} from './dock-throw-replay.mjs';

const eq=assert.deepStrictEqual,w='out/work/',n=640;
const basis='1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5';
const sizes={dash:[1261,2428,20,59],veil:[1560,2880,50,236]};
const root=m=>{assert(Object.hasOwn(sizes,m));return w+'clearance527-'+m;};
const path=m=>root(m)+'/result.json.gz';
const observed=m=>root(m)+'/observed.json.gz';
const read=f=>{eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());return fs.readFileSync(f);};
const shape=v=>[v.log.length,v.beats.length,v.shots.length,v.shots.reduce((s,r)=>s+r.frames.length,0)];
const during=r=>r.game.focus?.kind==='job'&&r.game.focus.i===6&&!!r.prompt;
function source(){
  const stock=open('fresh',basis),plan=plans();
  eq(sha(JSON.stringify(plan)+'\n'),programs);
  const target=JSON.parse(read(w+'trial526.package'));
  eq([target.game,target.manifest],[game,manifest]);
  for(const [m,a] of Object.entries(stock.visits)){
    const p=plan.cases[m];eq(shape(a),sizes[m]);
    eq([a.commands,a.program,a.shots.map(s=>s.step)],[p.commands,p.program,p.marks]);
    eq([a.before.phase,a.first.night,a.first.seed,a.eye,a.log.filter(during).length],['title',1,12,n,55]);
    assert(a.shots.every(s=>s.index>=1234&&!during(a.log[s.index])));
  }
  return {stock,target};
}
// Read the matched version's real tablet-up route only for the two
// world anchors. Do not copy its events, controllers or pictures.
function anchors(){
  const {v,digest}=logbook('trial');
  const at=new Map(v.log.filter(during).map(r=>[r.game.steps,r]));
  eq(at.size,61);
  return {digest,at};
}
function match(a,b,target,cas){
  const m=b.mode;
  eq([b.summary,b.script,b.errors,b.failed,b.blocked,b.stop],[target,target.js,[],[],[],null]);
  eq([m,shape(b),b.nextBeats.length],[a.mode,sizes[m],1]);
  for(const key of ['device','query','eye','card','version','iwer','before','first','interruption','final',
    'commands','program','beats','nextBeats','cameras'])eq(hash(a[key]),hash(b[key]),m+' '+key);
  const pos=[],steps=[];
  const offset=b.log[0].count-a.log[0].count,origin=b.log[0].clock-a.log[0].clock;
  for(const [i,r] of b.log.entries()){
    const u=a.log[i],k=r.game.steps;
    const expected={...u,count:u.count+offset,clock:u.clock+origin};
    if(during(u)){
      const h=cas.at.get(k);assert(h);
      eq([r.phase,r.night,r.tablet,r.game.tablet,r.alerts[2].fixedAt,r.said,r.board.fits,r.board.small],
        ['night',1,false,false,-1,'',true,1]);
      eq([r.prompt,r.board,r.inside],[h.prompt,h.board,h.inside],m+' case position '+k);
      eq(r.inside.map(e=>[e.ahead,e.whole]),[[true,true],[true,true]]);
      assert(hash(r.board)!==hash(u.board));
      expected.board=r.board;expected.inside=r.inside;
      steps.push(k);pos.push(hash(r.board));
    }
    eq(r,expected,m+' packet '+i);
  }
  eq([steps.length,steps[0],steps.at(-1)],[55,35876,36135]);
  for(const [i,s] of b.shots.entries()){
    const q=a.shots[i],id=m+' '+s.index+'/'+(s.age??0);
    // All cameras, hands, meshes and lights must match, even on
    // frames with no creature contribution or no held redraw.
    const {frames,clock,...rest}=q;
    eq({...s,frames:undefined},{...rest,clock:clock+origin,frames:undefined},id);
    eq(frames.length,s.frames.length);
    for(const [j,f] of frames.entries()){
      const g=s.frames[j];assert(!('url' in g));
      eq(g,{...f,frame:f.frame+offset},id+' '+f.mode);
    }
  }
  return {mode:m,steps:shape(b),moved:steps.length,anchors:new Set(pos).size,at:hash(steps),
    log:hash(b.log),rules:hash(b.beats),next:hash(b.nextBeats),cameras:hash(b.cameras),
    live:hash(b.shots.map(s=>s.frames[0].rgb)),layers:hash(b.shots.flatMap(s=>s.frames.map(f=>f.rgb)))};
}
// Store shared observations by reference ONLY after matching the actual
// browser output. A refill must recreate the entire new record by hash.
function delta(a,v){
  eq(hash(a.beats),hash(v.beats));eq(hash(a.nextBeats),hash(v.nextBeats));
  const log=v.log.map((r,i)=>{
    const u=a.log[i];eq(Object.keys(r),Object.keys(u));
    return Object.fromEntries(Object.entries(r).filter(([k,x])=>JSON.stringify(x)!==JSON.stringify(u[k])));
  });
  return {...v,log,beats:null,nextBeats:null};
}
function restore(a,d){
  eq([d.beats,d.nextBeats,d.log.length],[null,null,a.log.length]);
  return {...d,log:d.log.map((r,i)=>({...a.log[i],...r})),beats:a.beats,nextBeats:a.nextBeats};
}
async function frames(stock,v,fresh){
  const a=stock.visits[v.mode],header='data:image/png;base64,';
  for(const [i,s] of v.shots.entries()){
    const original=a.shots[i];eq([s.index,s.step,s.age],[original.index,original.step,original.age]);
    const expected=await stock.layers(v.mode,original),drawn={};
    for(const [j,f] of s.frames.entries()){
      const old=original.frames[j],key=f.mode;
      eq([key,f.copy],[old.mode,old.copy]);
      let pixels;
      if(!fresh)pixels=expected[key];
      else if(f.copy!==null){eq(f.url,null);pixels=drawn[f.copy];}
      else{
        assert(f.url.startsWith(header));
        const png=Buffer.from(f.url.slice(header.length),'base64');
        const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
        eq([info.width,info.height,info.channels],[2*n,n,3]);
        pixels=data;f.png=sha(png);
        assert(pixels.equals(expected[key]),v.mode+' new pixels at '+s.index+' '+key);
        f.image=old.image;
      }
      assert(pixels&&pixels.equals(expected[key]));
      if(fresh){delete f.url;f.rgb=sha(pixels);}
      eq([f.rgb,f.gl],[sha(pixels),[0,1].map(e=>gl(pixels,n,e))]);
      drawn[key]=pixels;
    }
    if(drawn.held)assert(drawn.live.equals(drawn.held)&&drawn.live.equals(drawn.again));
  }
}
async function capture(modes){
  assert(!process.env.GAME_GPU);
  const {stock,target}=source();
  for(const m of modes)assert(!fs.existsSync(root(m)));
  const b=await candidate();eq(b.summary,target);
  const completed=[];
  await compare(w+'trial526',root(modes[0]),modes,()=>b,tape,async v=>{
    eq(v.mode,modes[completed.length]);
    const m=v.mode;
    await frames(stock,v,true);
    // Compare JSON to JSON, never a Playwright object (which may have
    // undefined title fields) to a serialized control. Keep the new
    // observation intact even when a later comparison fails.
    const data=gzipSync(JSON.stringify(v),{level:6});
    space(data.length+1024*1024);
    if(completed.length)fs.mkdirSync(root(m));
    fs.writeFileSync(observed(m),data,{flag:'wx',flush:true});
    assert(read(observed(m)).equals(data));
    eq(hash(JSON.parse(gunzipSync(data))),hash(v));
    console.log('Observed ending',m,hash(v),sha(data),data.length);completed.push(m);
  });
  eq(completed,modes);
}
function certify(modes){
  const {stock,target}=source(),cas=anchors();
  for(const m of modes){
    const a=stock.visits[m],v=JSON.parse(gunzipSync(read(observed(m))));
    eq(v.mode,m);
    const measurement=match(a,v,target,cas);
    const d=delta(a,v),visit=hash(v);
    eq(hash(restore(a,d)),visit);
    const data=gzipSync(JSON.stringify({basis,programs,key:cas.digest,visit,measurement,d}),{level:8});
    if(!fs.existsSync(path(m))){
      space(data.length+1024*1024);
      fs.writeFileSync(path(m),data,{flag:'wx',flush:true});
    }
    assert(read(path(m)).equals(data));
    console.log('New ending',m,visit,sha(data),data.length,JSON.stringify(measurement));
  }
}
export async function verify(modes){
  const {stock,target}=source(),cas=anchors(),visits={},reports=[];
  const e=await engine();
  for(const m of modes){
    const bytes=read(path(m)),saved=JSON.parse(gunzipSync(bytes)),a=stock.visits[m];
    eq([saved.basis,saved.programs,saved.key],[basis,programs,cas.digest]);
    const v=restore(a,saved.d);
    eq(hash(v),sha(gunzipSync(read(observed(m)))));
    eq([v.mode,hash(v)],[m,saved.visit]);eq(match(a,v,target,cas),saved.measurement);
    await frames(stock,v,false);
    const p=tape(m),s=await replay(v,p,e,target);
    const {win,jobsFixed,hides,caughtBy}=s.proof.report;
    eq([s.next,s.steps,s.clock,win,jobsFixed,hides],
      [[2,13,15],p.last,m==='dash'?'5:03 AM':'6:00 AM',m==='veil',3,m==='dash'?3:4]);
    visits[m]=v;
    const result={...saved.measurement,visit:saved.visit,record:sha(bytes),proof:hash(s),clock:s.clock,
      win,caughtBy,jobsFixed,hides,next:s.next};
    reports.push(result);console.log('Checked ending',JSON.stringify(result));
  }
  if(modes.length===2)eq(pairs(visits),pairs(stock.visits));
  console.log('Endings',modes.join('+'),hash(reports));
  return reports;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,...args]=process.argv.slice(2),modes=args.length?args:['dash','veil'];
  if(args.length)assert(args.length===1&&Object.hasOwn(sizes,args[0]));
  if(op==='capture')await capture(modes);
  else if(op==='certify')certify(modes);
  else if(op==='check')await verify(modes);
  else{
    eq([op,...args],['control']);const {stock}=source();
    for(const [m,a] of Object.entries(stock.visits)){
      const d=JSON.parse(JSON.stringify(delta(a,a)));eq(hash(restore(a,d)),hash(a));
      console.log('Baseline',m,shape(a),a.commands,hash(a));
    }
    console.log('Plans',programs,basis);
  }
}
