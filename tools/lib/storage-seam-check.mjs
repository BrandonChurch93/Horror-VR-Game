// R546–548. Same inputs, same game states; compare the pictures separately.
// Run in the candidate checkout. Paths are pairs of old and new directories.
// node storage-seam-check.mjs live|chase release.json out/work/NEW.json OLD NEW ...
// For a dry check of the guide or the signed tapes, pass "original" and
// a single directory in place of each pair. This cannot certify a change.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,readdirSync,statfsSync,realpathSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {museum,original,tapes,walk,edge,target} from './storage-seam-plan.mjs';
import {approach} from './storage-cover-plan.mjs';
import {open,pixels} from './storage-cover-check.mjs';
import {replay} from './storage-cover-rules.mjs';
import {inspect} from './storage-turn-meter.mjs';
import {driver} from './van-xr-live.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x));
const only=(a,f)=>{const b=a.filter(f);eq(b.length,1);return b[0];};
const step=(v,k)=>only(v.history.packets,r=>r.tag===k);
const within=(a,b)=>assert(a.length===b.length&&Math.hypot(...a.map((x,i)=>x-b[i]))<.0005);
function controls(v,changed){
  const h=structuredClone(v.history);let n=0;
  for(const p of h.packets){
    if(!p.way)continue;
    for(const w of [p.way.cur,p.way.drawn]){
      if(w?.code!=='H4'||w.mode!=='in')continue;
      eq([w.kind,w.rest,w.handle,w.need,w.given,w.upright],['take',edge,edge,0,changed,changed],p.tag);
      // These are the only two allowed changes to a way state.
      w.given=w.upright=false;n++;
    }
    if(p.marker){
      eq(p.marker,[edge,changed?[.035,.24,.035]:[.24,.035,.035]]);
      p.marker[1]=[.24,.035,.035];
    }
  }
  if(v.driver)assert(n>0);
  return {h,n};
}
function confirm(v,pack){
  eq([v.completed,v.title,v.errors],[true,[true,'statue',true,0],[]]);
  assert(v.card.includes('SwiftShader'));
  eq(v.history.moves,v.plan.start);
  eq(v.driver,v.hand==='keys'?null:driver);
  assert(v.requests.some(r=>r.key===v.summary.asset&&r.hash===v.summary.js));
  assert(v.requests.some(r=>r.key==='rooms/storage.glb'));
  for(const r of v.requests){
    eq([r.rejected,r.status,r.method],[null,200,'GET']);
    if(pack){
      const f=pack.files.get(r.key);assert(f,r.key);
      eq([r.hash,r.n],[f.hash,f.b.length],r.key);
    }
  }
  if(pack)eq(v.summary,pack.summary);
}
function same(a,b,changed){
  for(const key of ['plan','actions','driver','query','size','hand','pace','depart','interruption',
    'wheel','browser','card','title','flat','entry'])eq(a[key],b[key],key);
  const {h,n}=controls(b,changed),ref=controls(a,false);
  eq(ref.n,n);
  for(const k of Object.keys(h)){
    eq(h[k].length,ref.h[k].length,k);
    if(Array.isArray(h[k]))h[k].forEach((e,i)=>eq(e,ref.h[k][i],k+' '+i));
    else eq(h[k],ref.h[k]);
  }
  eq(h,ref.h);
  return {commands:digest(b.actions),history:digest(h),packets:h.packets.length,
    rules:h.rules.length,appearances:n,requests:b.requests.length};
}
async function frame(dir,s){
  if(s.frames)return (await pixels(dir,s))[0];
  const b=read(join(dir,s.label+'.webp'));eq(sha(b),s.image.webp);
  const {data,info}=await sharp(b,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(data)],[1280,720,3,s.image.rgb]);return data;
}
function direct(v,pack){
  const {hand,plan}=v,{seed,open,hz,period}=plan,xr=hand!=='keys';
  eq(plan,plain(walk(pack.m,seed).plan));
  eq([plan.start,plan.stats.metres,plan.stats.doors,open],[929,59.8,['D21','D16','D11','D3','D7'],seed===2]);
  const at=k=>step(v,k);
  const view=at('look'),wait=at('pending'),due=at('rule');
  within(view.pose.slice(0,2),target);
  eq([view.focus,view.open,view.torch,at('dark').torch,at('again').torch],['H4',open,true,false,true]);
  eq([at('press').phase,wait.step%period,wait.phase,due.step,due.phase],
     ['free',0,'free',wait.step+1,open?'entering':'free']);
  assert(!v.history.rules.some(r=>r.awake.length||r.end||r.job));
  if(xr){
    eq(view.light,hand==='left'?'right':'left');
    eq([view.way.cur.open,view.marker[0],at('miss').way.near,at('miss').way.pulses,
      at('closed').way.near,at('closed').way.pulses,wait.way.pulses],[open,edge,false,0,true,0,1]);
    within(at('miss').grip,[edge[0],edge[1]-.141,edge[2]]);
    within(at('closed').grip,edge);eq(at('closed').handRaw.buttons[1],1);
    assert(view.inside.length===2&&view.inside.every(p=>p.ahead&&p.whole));
  }else{
    eq(view.prompt,plan.prompt);
    eq(v.history.keys.map(([k,c])=>[k,c]),['F','F',...(open?['E','E']:['E'])].flatMap(c=>
      ['keydown','keyup'].map(k=>[k,'Key'+c])));
  }
  const last=v.history.packets.at(-1);
  if(open){
    const hold=at('held'),end=at('back');
    eq([at('inside').hidden,hold.hidden,hold.phase,at('released').hidden,end.hidden,end.phase],
       ['H4','H4','hidden','H4',null,'free']);
    assert(hold.step-at('inside').step>=hz);
    if(xr)eq([hold.way.pulses,hold.handRaw.buttons[1],at('fresh').way.pulses,end.way.pulses],[1,1,2,2]);
    within(end.pose.slice(0,2),[28.4,2.75]);
  }else{
    assert(view.prompt.includes('boarded off'));
    assert(v.history.packets.every(p=>p.phase==='free'&&!p.hidden));
    within(last.pose.slice(0,2),target);
    if(xr)eq(last.way.pulses,1);
  }
  return {hand,seed,open,message:view.prompt,marker:view.marker,press:at('press').step,
    rule:due.step,phase:due.phase,final:last.phase,escaped:open,position:last.pose.slice(0,2),
    pulses:last.way?.pulses,firstInside:open?at('inside').step:null,back:open?last.step:null};
}
async function visit(before,after,pack,changed){
  const {v:a,id:from}=open(before),{v:b,id:to}=open(after);
  confirm(a);confirm(b,pack);eq(a.summary,original);
  const check=same(a,b,changed),result=direct(b,pack);
  const rows=[];
  eq(a.shots.length,b.shots.length);
  for(const [i,t] of b.shots.entries()){
    const s=a.shots[i];eq([s.label,s.tag,s.step],[t.label,t.tag,t.step]);eq(step(b,t.tag).step,t.step);
    const u=await frame(before,s),v=await frame(after,t);eq(u.length,v.length);
    const count=[0,0];
    for(let j=0;j<v.length;j+=3){
      if(Math.abs(u[j]-v[j])+Math.abs(u[j+1]-v[j+1])+Math.abs(u[j+2]-v[j+2])>9)
        count[Math.floor(j/3/640)%2]++;
    }
    rows.push({label:t.label,step:t.step,old:sha(u),rgb:sha(v),changedByHalf:count});
  }
  if(changed)assert(rows[0].changedByHalf.every(n=>n>0));
  for(const d of [before,after])eq(readdirSync(d).sort(),['record.json.gz',...rows.map(s=>s.label+'.webp')].sort());
  return {from,to,...result,...check,rows};
}
async function view(dir,v,s){
  const p=v.history.packets[s.index],raw=await pixels(dir,s);
  eq([s.step,s.clock],[p.game.steps,p.clock]);
  eq(s.frames.map(f=>f.mask),s.frames.length===1?[false]:[false,true,false]);
  for(const [i,f] of s.frames.entries()){
    eq([f.index,f.clock,f.frame,f.rig,f.head,f.veil],[s.index,s.clock,p.frame+1+i,p.rig,p.head,p.veil]);
  }
  if(raw.length===1)return null;
  const q=await inspect(s,p,raw,f=>read(join(dir,f)),640);
  return q.eyes.map(e=>[e.projected,e.strong,e.head,e.overRig,e.overHead]);
}
async function pursuit(before,after,pack,changed){
  const {v:a,id:from}=open(before),{v:b,id:to}=open(after);
  const pace=b.pace;
  eq(from,tapes[pace]);confirm(a);confirm(b,changed?pack:null);
  if(changed)eq(b.previous,from);
  eq(b.plan,plain(approach(pack,'listener').plan));
  const check=same(a,b,changed),proof=replay(b,pack.m.data);eq(proof,replay(a,pack.m.data));
  eq(a.shots.length,b.shots.length);
  const rows=[],obstructed=[];
  let pairs=0;
  for(const [i,s] of b.shots.entries()){
    const old=a.shots[i],{label,step,clock,index}=s;
    for(const k of ['label','step','clock','index','headPixels'])eq(s[k],old[k],label+' '+k);
    const count=s.frames.length+(s.text?.frames.length??0);
    eq(count,old.frames.length+(old.text?.frames.length??0));
    pairs+=count;
    const lhs=await view(before,a,old),rhs=await view(after,b,s);
    if(lhs)for(const [eye,x] of lhs.entries()){
      const y=rhs[eye];eq(x[0],y[0]);
      if(x[2]>0&&y[2]===0||x[1]>0&&y[1]===0||x[4]===0&&y[4]>0)obstructed.push({label,eye,x,y});
    }
    rows.push({label,step,clock,index,count,before:lhs,after:rhs,rgb:s.frames[0].image.rgb});
  }
  eq(pairs,58);
  const at=k=>step(b,k),last=b.history.packets.at(-1);
  const result={from,to,pace,...check,played:proof.played,final:proof.final,ears:proof.ears,pairs,
    end:[last.phase,last.game.phase,last.t],obstructed,rows};
  if(pace==='run'){
    eq([b.interruption.step,b.interruption.t,b.interruption.result.caughtBy],[7906,131.75,'listener']);
  }else{
    const e=at('squeeze'),out=at('at-out'),fresh=at('fresh');
    const held=b.history.packets[only(b.shots,s=>s.label==='held').index];
    eq([e.game.steps,e.way.pulses,out.game.phase,held.raw.left.buttons[1],held.way.pulses,
      fresh.way.pulses,last.phase,last.game.phase,last.t],[8357,1,'hidden',1,1,2,'night','free',154.75]);
    eq(held.clock-out.clock,12*b.plan.hz);
    const hidden=b.history.rules.filter(q=>q.hidden===3);assert(hidden.length);
    result.escape={pressed:e.game.steps,hidden: hidden[0].t,held:held.clock-out.clock,
      nearest:Math.min(...hidden.map(q=>q.gap)),back:last.t};
  }
  return result;
}
export async function test(mode,release,out,dirs){
  const changed=release!=='original',pack=await museum(changed?JSON.parse(read(release)):original);
  assert(['live','chase'].includes(mode));
  eq(dirname(resolve(out)),realpathSync('out/work'));assert(out.endsWith('.json'));
  assert(dirs.length&&(!changed||dirs.length%2===0));
  sharp.cache(false);sharp.concurrency(1);
  const results=[];
  for(let i=0;i<dirs.length;i+=changed?2:1){
    const before=dirs[i],after=changed?dirs[i+1]:before;
    if(changed)assert(realpathSync(before)!==realpathSync(after));
    const row=await (mode==='live'?visit:pursuit)(before,after,pack,changed);
    const {rows,...small}=row;console.log('CHECK',JSON.stringify(small));results.push(row);
  }
  const set=results.map(v=>v.pace??v.hand+v.seed);
  eq(new Set(set).size,set.length);
  const report={mode,changed,release:pack.summary,results};
  const bytes=Buffer.from(JSON.stringify(report)+'\n'),fs=statfsSync('.');
  assert(fs.bsize*fs.bavail-bytes.length>2101248*1024);
  writeFileSync(out,bytes,{flag:'wx',flush:true});assert(read(out).equals(bytes));
  console.log('VERIFIED',mode,changed,set,sha(bytes));
  for(const row of results)if(row.obstructed)eq(row.obstructed,[]);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,release,out,...dirs]=process.argv.slice(2);await test(mode,release,out,dirs);
}
