// R429: independent reader, not part of a shipping game. Pass the built
// checkout, a fresh result label and the completed recordings, in any order.
import a from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {launch} from './harness.mjs';
import {oracle,checkText} from './tablet-rows-oracle.mjs';
import {digest} from './tablet-rows-pixels.mjs';
import {unpack} from './tablet-hand-store.mjs';
import {letterpress,typeset,project,inspectEye} from './tablet-hand-pixels.mjs';

const [root,label,...tags]=process.argv.slice(2),eq=a.deepEqual;
a(tags.length>=1&&tags.length<=4&&tags.every(t=>/^[a-z0-9-]+$/i.test(t)));
eq(tags.length,new Set(tags).size);a(/^[a-z0-9-]+$/i.test(label));
const target='out/work/tablet-hand-'+label+'.json';a(!existsSync(target));
const get=f=>read(join(root,f)),json=f=>JSON.parse(get(f));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
eq(git('status','--porcelain','--','src','public','config','data','tools','index.html','vite.config.js','package.json','package-lock.json'),'');
const code=get('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
const bundle=digest(get('dist/'+code));
a(get('dist/'+code).toString().includes(git('rev-parse','--short','HEAD')));
const load=f=>import(pathToFileURL(join(root,f)).href);
const {BODY_HZ:hz}=await load('src/core/time.js'),{XR}=await load('src/xr/numbers.js');
const map=json('data/map.json'),nav=json('data/nav.json'),rules=json('config/rules.json');
const expect=oracle(map),dt=rules.dt,tick=dt*hz,head=json('config/measure.json').probe.eye;
const tune={wakes:rules.wakes.map(()=>1e6),first:2,tail:rules.night-8,jitter:0};
const job=c=>map.jobs.find(j=>j.code===c);
const scenes={
  pa:[36,[31.8,35.85,0,0],['J9','J5','J8']],
  down:[5,[30,11.5,-90,0],['J11','J1','J6']],
  haze:[8,[32.4,35.85,0,0],['J3','J9','J7']],
  office:[1,[map.start.x,map.start.y,0,0],['J4','J7','J6']]
};
const path=t=>'out/work/tablet-warning-'+t,report=t=>read(join(path(t),'report.json'));
const summary={rev,tree,code,bundle,reports:{},places:{},eyes:[],type:[],rejected:[],issues:[]};
const approx=(x,y,delta=1e-5)=>a(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=delta,x+' vs '+y);
const buttons=[false,false,false,false];
const row=(r,id)=>r.rows.find(z=>z.id===id);
// The rules sample the previous body at the start of steps 1, 16, 31, ...
const time=step=>Math.floor((step-1)/tick)*dt;
function clock(t){
  const h=6*t/rules.night,m=Math.floor((h-Math.floor(h))*60);
  return (Math.floor(h)||12)+':'+String(m).padStart(2,'0')+' AM';
}
function validateBase(r){
  const [seed,stand]=scenes[r.place];
  eq([r.rev,r.tree,r.script,r.bundle,r.kind,r.test,r.complete,r.errors,r.network],
    [rev,tree,code,bundle,'xr','carried list',true,[],[]]);
  eq([r.seed,r.stand,r.hz,r.head,r.tune,r.size,r.tier,r.iwer],
    [seed,stand,hz,head,tune,[1600,800],'quest',json('node_modules/iwer/package.json').version]);
  for(const room of map.rooms)a(r.payload['rooms/'+room.id+'.glb']);
  for(const [f,sum] of Object.entries(r.payload)){
    a(!f.startsWith('/')&&!f.split('/').includes('..'));eq(sum,digest(get('public/'+f)));
  }
}
function sequence(r){
  const pa=r.place==='pa',list=pa?['empty','one','two','three','low','changed','button','mended','next']:['three','low'];
  eq(r.rows.map(z=>z.id),list);
  const first=[['x',5,1]];
  if(pa){
    const tail=r.work.at(-1).step;
    first.push(['y',76,2],['y',196,3],['y',376,4],['y',378,5],['y',380,6],
      ['y',558,7],['x',562,7],['x',tail+27,7],['y',tail+71,8]);
  }
  // The camera is the body's, but the rules sample P.tablet only every
  // tick. Don't claim an X press reaches the rules on its first body step.
  const keys=first.flatMap(([k,n,c])=>[1,0].map(v=>{
    const s=n+1-v,at=Math.floor((s-1)/tick)*tick;
    const up=first.filter(([b,step])=>b==='x'&&step<=at).length%2===1;
    return [s,k+'-button',v,k==='x'&&!!v,k==='y'&&!!v,up,c];
  }));
  eq(r.inputs,keys,'wrong X/Y press, release, camera or sampled tablet state');
  if(!pa)eq(r.work,[]);
  const steps={empty:75,one:195,two:375,three:555,low:557,changed:561};
  if(pa){
    steps.mended=r.work.at(-1).step+70;steps.next=steps.mended+4;
    steps.button=r.work.find(w=>w.faults[1].worked===job('J5').secs/2).step;
  }
  for(const z of r.rows){
    const cam=keys.filter(k=>k[0]<=z.step).at(-1)[6];
    eq([z.step,z.cam,z.player.cam,z.t,z.rule,z.clock,z.seed,z.phase],
      [steps[z.id],cam,cam-1,time(z.step),Math.ceil(z.step/tick),clock(time(z.step)),r.seed,'night']);
    eq([z.black,z.veil,z.awake,z.buttons,z.player.pace,z.player.hidden],
      [0,{dark:0,edge:0,cut:0},false,buttons,'still',null]);
    eq(z.views.map(v=>v.eye),['left','right']);
    a(z.views[0].at[12]<0&&z.views[1].at[12]>0);
    approx(z.views[1].at[12]-z.views[0].at[12],z.head.eyesApart);
    if(z.id==='button'){
      eq([z.shown,z.words,z.tiles,z.player.tablet,z.player.fixing,z.textures,z.observed],
        [false,null,null,false,'J5',{},{live:{bar:[],card:[]}}]);
      continue;
    }
    const [x,y]=r.stand;
    eq([z.player.x,z.player.z,z.shown,z.onHand,z.player.tablet,z.player.fixing],
      [x,y,true,true,true,null]);
    eq(z.eyes.map(q=>q.front),[true,true]);
    approx(z.head.y,head);eq(z.face,r.rows[0].face);eq(z.face.strip.size,[.24,.03]);
    const low=z.id==='low',home=row(r,'three');
    if(low){
      a(z.inRig[0]<home.inRig[0]&&z.inRig[1]<home.inRig[1]);
      a(z.at[1]<home.at[1]);eq(z.words,home.words);
      eq(z.textures,Object.fromEntries(Object.entries(home.textures).map(([key,t])=>
        [key,{...t,file:{...t.file,name:'low-'+key+'.png'}}])));
    }
  }
}
function faults(z,r){
  const codes=scenes[r.place][2],at=[2,5,8];
  eq(z.faults.map(f=>f.code),codes.filter((c,k)=>at[k]<=z.t));
  for(const [k,f] of z.faults.entries()){
    const j=job(f.code),fixed=f.code==='J5'&&['mended','next'].includes(z.id);
    const worked=fixed?j.secs:z.id==='button'&&f.code==='J5'?j.secs/2:0;
    eq([f.room,f.loud,f.secs,f.brokeAt,f.worked,f.fixedAt],
      [j.room,j.loud,j.secs,at[k],worked,fixed?r.work.at(-1).faults[1].fixedAt:-1]);
  }
}
function textAndDraws(z){
  const goal=expect(z),dead=!!goal.noPicture;
  checkText(goal,z.words,z.textures.bar.calls);
  eq([z.feed,z.card],[!dead,dead]);eq(z.tiles,[z.cam]);
  const keys=dead?['bar','card']:['bar'];
  eq(Object.keys(z.textures),keys);eq(Object.keys(z.observed),['live','blank','again']);
  if(dead)eq(z.textures.card.calls.map(c=>c.a[0]),goal.noPicture);
  eq(z.observed.again,z.observed.live);
  for(const key of ['bar','card']){
    const d=z.observed.live[key];
    eq(d.length,keys.includes(key)?2:0);
    eq(z.observed.blank[key],d.map(item=>({...item,original:false})));
    for(const item of d)a(item.original);
    if(d.length)eq(d[0].world,d[1].world);
  }
  return goal;
}

function press(r){
  const {work:w}=r,j=job('J5'),node=nav.jobs.find(b=>b.code===j.code).node;
  const x=nav.x[node],z=nav.y[node],yaw=Math.atan2(x-j.wx,z-j.wy)*180/Math.PI;
  const last=w.at(-1),fixed=w.at(-2);
  eq(w.slice(0,2).map(q=>q.id),['before','first']);
  eq(last.id,'released');eq(last.step,fixed.step+1);
  eq(w[0].pressed,-1);eq(w[0].use,false);eq(last.use,false);
  eq(last.faults,fixed.faults);
  const ticks=w.slice(2,-1),touched=ticks.filter(q=>q.pressed===0&&q.use);
  const detail=row(r,'button');
  const half=w.find(q=>q.step===detail.step);
  eq([half.faults,half.player,half.lines],[detail.faults,detail.player,detail.lines]);
  eq(half.lines,[j.fix+' ('+(j.secs/2).toFixed(1)+' s)']);
  const before=row(r,'changed').faults;
  function contact(q,prior){
    // fix.step measures against the previously placed face. The game
    // then draws it a little farther in. Store and verify both readings.
    eq([q.pressed,q.real,q.use],[0,true,true]);
    a(q.side<=XR.fix.press&&q.depth>=XR.fix.in&&q.depth<=XR.fix.through);
    const dist=p=>Math.hypot(...q.tip.map((v,k)=>v-p.face[k]));
    approx(dist(prior),Math.hypot(q.side,q.depth),1e-6);
    approx(q.depth,.01);a(q.side<1e-5);
    a(dist(q)>=XR.fix.in&&dist(q)<=XR.fix.through);
    approx(Math.hypot(...q.face.map((v,k)=>v-w[0].face[k])),q.push);
  }
  for(const [i,q] of w.entries()){
    eq([q.pose[0],q.pose[1],q.pose[3],q.t,q.keys],[x,z,0,time(q.step),buttons]);
    approx(q.pose[2],yaw);
    eq([q.player.x,q.player.z,q.player.room,q.player.tablet],[x,z,j.room,false]);
    eq([q.faults[0],q.faults[2]],[before[0],before[2]]);
    const f=q.faults[1];eq([f.code,f.brokeAt,f.secs],[j.code,5,j.secs]);
    if(i<2){
      eq([f.worked,f.fixedAt,q.player.fixing],[0,-1,null]);
      if(i)contact(q,w[0]);
      continue;
    }
    if(i===w.length-1)continue;
    eq(q.id,'step');eq(q.step,w[i-1].step+tick);
    const prev=w[i-1].faults[1];eq(f.worked,prev.worked+dt);
    eq(f.fixedAt,q===fixed?q.t:-1);
    if(q!==fixed){
      eq(q.player.fixing,j.code);contact(q,w[i-1]);
      eq(q.lines,[j.fix+' ('+(j.secs-f.worked).toFixed(1)+' s)']);
    }
  }
  eq(ticks.length,j.secs/dt);eq(fixed.faults[1].worked,j.secs);
  // The very first touch is before progress starts. On the last rule
  // tick the game finishes the job before sampling the hand again.
  eq([fixed.pressed,fixed.use,fixed.lines,last.pressed,last.lines],[-1,false,[],-1,[]]);
  eq(touched.length,ticks.length-1);
  a(fixed.tip[0]<fixed.face[0]&&last.tip[0]>last.face[0]);
  approx(Math.hypot(...last.tip.map((v,k)=>v-last.face[k])),.1);
  eq(fixed.player.fixing,null);a(fixed.t>half.t&&half.t>w[0].t);
  eq(row(r,'mended').faults,fixed.faults);eq(row(r,'next').faults,fixed.faults);
  return {step:detail.step,start:w[0].step,first:w[1].step,fixed:fixed.step,release:last.step,
    at:fixed.t,seconds:j.secs,ticks:ticks.length,pressedAfterCredit:touched.length,firstPressed:w[1].pressed,
    stand:[x,z,yaw]};
}

// Reject deliberately bad copies, leaving the recordings and hashes untouched.
function refuse(name,value,edit,test){
  const v=structuredClone(value);edit(v);
  a.throws(()=>test(v),{code:'ERR_ASSERTION'},name);summary.rejected.push(name);
}
function guards(r){
  const z=row(r,'three'),name=r.place+' / ';
  refuse(name+'wrong room',z,v=>v.faults[0].room='other',textAndDraws);
  refuse(name+'missing last paint',z,v=>v.textures.bar.calls.pop(),textAndDraws);
  refuse(name+'wrong selection',z,v=>v.tiles=[v.cam%9+1],textAndDraws);
  refuse(name+'one blank eye retained original',z,v=>v.observed.blank.bar[1].original=true,textAndDraws);
  refuse(name+'moved on return',z,v=>v.observed.again.bar[0].world[12]+=.01,textAndDraws);
  refuse(name+'erased third repair from state and labels',z,v=>{
    v.faults.pop();v.words=expect(v);v.textures.bar.calls.pop();
  },v=>faults(v,r));
  if(z.card){
    refuse(name+'wrong reason',z,v=>v.textures.card.calls[1].a[0]='No picture.',textAndDraws);
    refuse(name+'feed still on',z,v=>v.feed=true,textAndDraws);
  }
  if(r.place!=='pa')return;
  refuse('dropped Y release',r,v=>v.inputs.splice(3,1),sequence);
  refuse('claimed credit without movement',r,v=>v.work[5].faults[1].worked=0,press);
  refuse('tip out of reach',r,v=>v.work[5].tip[0]+=1,press);
  refuse('trigger instead of finger',r,v=>v.work[5].keys[0]=true,press);
  refuse('old third line after J5',row(r,'mended'),v=>v.words.lines.push(z.words.lines[3]),textAndDraws);
  refuse('consistent wrong room in the printed list',z,v=>{
    v.words.jobs[2].words='Window (Lobby)';
    v.words.lines[3]=v.textures.bar.calls[3].a[0]='        Window (Lobby)';
    v.words.sheet=v.words.sheet.replace('(Paintings)','(Lobby)');
  },textAndDraws);
}

async function readRun(page,tag){
  const dir=path(tag),bytes=report(tag),r=JSON.parse(bytes);
  validateBase(r);sequence(r);
  a(!Object.hasOwn(summary.places,r.place));
  const action=r.place==='pa'?press(r):null;
  summary.reports[tag]=digest(bytes);
  summary.places[r.place]={tag,seed:r.seed,stand:r.stand,inputs:r.inputs.length,
    frames:r.rows.length,assets:Object.keys(r.payload).length,action};
  console.log(r.place,tag,r.rows.length,'observations',summary.reports[tag]);
  for(const z of r.rows){
    faults(z,r);
    const pics=await unpack(dir,z.id,z.picture,...r.size);
    if(z.id==='button'){
      eq(Object.keys(pics),['live']);continue;
    }
    eq(Object.keys(pics),['live','blank','again']);
    const goal=textAndDraws(z),src=[];
    for(const key of Object.keys(z.textures)){
      const {width,height}=rules.stage.feed,bar=key==='bar',words=bar?goal.lines:goal.noPicture;
      const s=letterpress(dir,z,key,words,bar?[1024,128]:[width,height]);
      const match=await typeset(page,s,words);
      summary.type.push({tag,key,id:z.id,...match});src.push(s);
    }
    for(const eye of [0,1]){
      const m=inspectEye(z,eye,r.size,src,pics);
      summary.eyes.push({tag,...m});
      for(const issue of m.issues)summary.issues.push([tag,z.id,m.eye,issue]);
      console.log(z.id,m.eye,m.changes,'changed, off',m.off,m.offMax,'restored',m.restored,m.restoreMax,m.extra,
        m.content.map(p=>p.rows.map(k=>[k.present+'/'+k.nonspace,k.strongCells,
          k.normal.toFixed(3),k.reflected.toFixed(3),k.heights[1].toFixed(2)].join(':')).join(' ')).join(' | '));
      if(r.place==='pa'&&z.id==='three'){
        const erased={...pics,live:Buffer.from(pics.live),again:Buffer.from(pics.again)};
        const [width,height]=r.size;
        // Delete only the bottom repair in one view. Its word record, source
        // canvas, draw calls, the other three rows and the other eye stay put.
        const bar=src[0],lens=project(z,eye,'bar',r.size,bar);
        const xs=lens.corners.map(p=>p[0]),ys=lens.corners.map(p=>p[1]);
        for(let y=Math.floor(Math.min(...ys));y<Math.max(...ys);y++){
          for(let x=Math.floor(Math.min(...xs));x<Math.max(...xs);x++){
            const [u,v]=lens.uv(x+.5,y+.5);
            if(u<0||u>=bar.w||v<3*bar.height||v>=bar.h)continue;
            const i=3*(y*width+x);
            for(const k of ['live','again'])pics.blank.copy(erased[k],i,i,i+3);
          }
        }
        const last=inspectEye(z,eye,r.size,src,erased);
        eq(last.content[0].rows.slice(0,3),m.content[0].rows.slice(0,3));
        eq(last.content[0].rows[3].present,0);
        eq(last.issues.filter(q=>q.includes('missing or reversed')),['bar row 4 missing or reversed']);
        summary.rejected.push('erased only the window in the '+m.eye+' eye');
        const left=3*eye*width/2;
        const stray={...pics,blank:Buffer.from(pics.blank)};
        stray.blank[left]^=128;
        eq(inspectEye(z,eye,r.size,src,stray).issues,['unexplained difference outside lettering']);
        summary.rejected.push('off-tablet pixel in '+m.eye+' eye');
        const moved={...pics,again:Buffer.from(pics.again)};
        const [px,py]=lens.point(bar.w/2,bar.h/2);
        moved.again[3*(Math.floor(py)*width+Math.floor(px))]^=128;
        eq(inspectEye(z,eye,r.size,src,moved).issues,['lettering did not return']);
        summary.rejected.push('bad return in the '+m.eye+' eye');
        for(let y=0;y<height;y++){
          const x=3*(width*y+eye*width/2);
          for(const k of ['live','again'])pics.blank.copy(erased[k],x,x,x+3*width/2);
        }
        const lost=inspectEye(z,eye,r.size,src,erased);
        eq(lost.changes,0);eq(lost.issues.filter(q=>q.includes('missing or reversed')).length,4);
        eq(inspectEye(z,1-eye,r.size,src,erased),inspectEye(z,1-eye,r.size,src,pics));
        summary.rejected.push('erased '+m.eye+' eye');
        refuse('swapped '+m.eye+' eye',z,v=>v.views.reverse(),v=>inspectEye(v,eye,r.size,src,pics));
      }
    }
  }
  guards(r);eq(digest(report(tag)),summary.reports[tag]);
}
const browser=await launch();
try{
  const page=await browser.newPage();
  for(const tag of tags)await readRun(page,tag);
}finally{await browser.close();}
for(const tag of tags)eq(digest(report(tag)),summary.reports[tag]);
eq(new Set(summary.rejected).size,summary.rejected.length);
const lines=summary.eyes.flatMap(e=>e.content.flatMap(c=>c.rows));
const total=k=>lines.reduce((n,s)=>n+s[k],0);
const heights=lines.flatMap(s=>s.heights);
const counts=k=>summary.eyes.reduce((n,e)=>n+e.extra[k],0);
summary.totals={runs:tags.length,eyes:summary.eyes.length,typed:summary.type.length,
  lines:lines.length,cells:total('nonspace'),changedCells:total('present'),strongCells:total('strongCells'),
  edge:counts('edge'),textReturn:counts('textReturn'),feed:counts('feed'),elsewhere:counts('elsewhere'),
  minHeight:Math.min(...heights),maxHeight:Math.max(...heights),rejected:summary.rejected.length};
write(target,JSON.stringify(summary)+'\n',{flag:'wx'});
console.log('R429 hand result',digest(read(target)),JSON.stringify(summary.totals));
if(summary.issues.length){
  console.log('R429 OPEN',JSON.stringify(summary.issues));process.exitCode=2;
}else console.log('R429 matched at sampled poses; human readability and physical headset UNKNOWN');
