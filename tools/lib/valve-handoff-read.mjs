// node tools/lib/valve-handoff-read.mjs ROOT FIRST_TAG BETWEEN_TAG
// Exit 1 = missing or inconsistent evidence; 2 = complete evidence
// showing rejected input behaviour. A rejected recording isn't a pass.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import sharp from 'sharp';

const [directory,first,between,...rest]=process.argv.slice(2);
assert(directory&&first&&between&&first!==between&&!rest.length);
const root=resolve(directory),eq=assert.deepEqual;
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const at=p=>read(root+'/'+p),json=p=>JSON.parse(at(p));
const hash=b=>createHash('sha256').update(b).digest('hex');
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
eq(git('status','--porcelain','--','src','public','data','config','tools','index.html','package.json','package-lock.json','vite.config.js'),'');
const script=at('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
const bundle=hash(at('dist/'+script));
const wheel=json('data/props.json').valve_wheel,job=json('data/map.json').jobs.find(o=>o.code==='J4');
const rules=json('config/rules.json'),{x,y,z}=wheel.place.find(o=>o.code===job.code);
const load=p=>import(pathToFileURL(root+'/'+p).href);
const {XR}=await load('src/xr/numbers.js');
const {BODY_HZ:hz,BODY_PER_RULE:per,RULES_DT:dt}=await load('src/core/time.js');
const {behind,jobs}=XR.fix,turn=jobs.J4.turn,one=dt*turn/job.secs;
const still=Math.ceil(behind/one)*dt,target=job.secs/2+still;
eq([hz,per,dt,behind,turn,job.secs,job.loud,one,still,target,x,y,z],[60,15,.25,8,120,6,true,5,.5,3.5,16.4,1.25,.39]);
eq(wheel.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
eq(hash(at('public/'+wheel.file)),wheel.sha256);
const arcs=Array.from({length:turn/one},(_,i)=>'arc'+(i+1));
const ids=['ready','stationary','open','flat','keyready','down','up','back','take',...arcs,'finished'];
const frames=['take','thirty','sixty','end'];
const near=(a,b,t,label)=>assert(Math.abs(a-b)<t,label+': '+a+' vs '+b);
const dist=(a,b)=>Math.hypot(...a.map((v,j)=>v-b[j]));
const line=w=>'Turn the wheel valve shut ('+(job.secs-w).toFixed(1)+' s)';
const failures=[];

function check(r,route){
  const middle=route==='between',prior=middle?still:0;
  const {trial:t,rows,events}=r,hand=t.hand;
  assert(['left','right'].includes(hand));eq(t.light,hand==='left'?'right':'left');
  eq([r.rev,r.tree,r.bundle,r.script,r.test,r.kind,r.seed,r.iwer,r.errors,r.network,r.asset,r.payload[wheel.file]],
    [rev,tree,bundle,script,'VR keyboard VR','xr',1,json('node_modules/iwer/package.json').version,[],[],wheel.sha256,wheel.sha256]);
  eq([t.route,t.first,t.hz,t.per,t.hub,t.size,t.eye,t.wakes],
    [route,2,hz,per,[x,y,z],[1280,640],rules.hand.eye,rules.wakes.map(()=>rules.night+1)]);
  eq(t.stand.slice(0,3),[job.x,job.y,0]);near(t.stand[3],Math.atan2(y-t.eye,job.y-z)*180/Math.PI,1e-9,'pitch');
  eq(rows.map(s=>s.id),ids);eq(Object.keys(r.shots),frames);
  const m=Object.fromEntries(rows.map(s=>[s.id,s]));
  eq(r.keys,[['keydown',true,prior],['keyup',true,target]]);
  eq(rows.slice(0,9).map(s=>s.work),[0,prior,prior,prior,prior,target,target,target,target]);
  eq([m.open.step,m.flat.step,m.down.step-m.keyready.step,m.up.step-m.down.step,m.take.step-m.back.step],
    [m.stationary.step+2*per,m.open.step,(target-prior)*hz,hz,1]);
  eq([m.stationary.step-m.ready.step,m.stationary.held,m.stationary.travel,m.open.held,m.back.held,m.take.held],
    [hz,middle,0,false,false,true]);
  eq([m.open.lets,m.back.takes,m.take.takes,m.take.lets,m.take.travel],
    [Number(middle),Number(middle),1+Number(middle),Number(middle),0]);
  eq([m.keyready.screen,m.down.screen,m.up.screen],['E, held: '+line(prior),
    'Keep E held, stand still, look anywhere: '+line(target),'E, held: '+line(target)]);
  const settled=turn*(1-target/(job.secs-dt));
  for(const s of [m.up,m.back,m.take])near(s.mesh,settled,1e-6,s.id);
  let paid=0,count=0,finished=0;
  for(const [i,e] of events.entries()){
    eq([e.at,e.step],[t.first+i*dt,t.first*hz+i*per]);
    const changed=e.work>paid;
    eq(e.sounds.filter(([k])=>k==='fixing'),changed?[['fixing',true]]:[]);
    if(changed)count++;
    eq(e.work,paid+Number(changed)*dt);
    eq(e.fixed,changed&&e.work===job.secs);
    if(e.fixed){finished++;eq(e.done,e.at);}
    paid=e.work;
  }
  eq([paid,count,finished,events.at(-1).at],[job.secs,job.secs/dt,1,m.finished.at]);
  for(const [i,s] of rows.entries()){
    const flat=i>=3&&i<=6;
    if(i)assert(s.step>rows[i-1].step||s.id==='flat'&&s.step===rows[i-1].step);
    eq([s.phase,s.room,s.pos,s.seed,s.awake,s.faults,s.side],['night',job.room,[job.x,job.y],1,0,1,t.light]);
    // A rules event numbered n is emitted just before body step n+1.
    const k=Math.ceil(s.step/per);
    eq([s.at,s.rule],[(k-1)*dt,k]);
    const e=events.findLast(q=>q.step<s.step);eq([s.work,s.done],[e.work,e.done],s.id);
    eq(s.takes-s.lets,Number(s.held));
    eq([s.present,s.views,s.source],[!flat,flat?0:2,flat?'keyboard and mouse':'VR sticks and hands']);
    if(flat){assert(!s.held&&!s.grab);continue;}
    eq([s.real,s.drawn],[true,false]);
    near(s.angle,-s.mesh,1e-6,'mesh');
    assert(s.mesh>=0&&s.mesh<=turn);
    const by=i<9?0:Math.min(turn,(i-8)*one),rad=((hand==='left'?-90:90)+by)*Math.PI/180;
    eq(s.by,by);
    near(dist(s.goal,[x+.146*Math.sin(rad),y+.146*Math.cos(rad),z]),0,1e-6,'target');
    near(dist(s.hand,s.goal),0,.0005,'controller');
    if(s.done<0){
      eq(s.screen,line(s.work));
      eq(s.ink.join(' '),s.screen);
      near(s.along,turn*s.work/job.secs,1e-6,'progress');
    }else eq([s.screen,s.held,s.work,s.mesh],['',false,job.secs,0]);
    if(arcs.includes(s.id)){
      eq([s.step-m.take.step,s.grab,s.held],[per*by/one,true,s.done<0]);
      if(s.done<0)near(s.travel,by,.001,'measured wrist arc');
    }
  }
  eq([m.finished.takes,m.finished.lets,m.finished.grab,m.finished.step-m.arc24.step],
    [1+Number(middle),1+Number(middle),false,per*2]);
  const firstAt=rows.find(s=>s.work>target).by;
  const out={route,prior,keyTime:target-prior,atReturn:m.take.work,lag:m.take.lag,firstAt,after30:m.arc6.work,
    after60:m.arc12.work,work:m.finished.work,done:m.finished.done,loud:count};
  eq(r.result,out);
  const owed=prior*turn/job.secs;
  // The two shares are computed independently before the subtraction.
  // Check both against the input timeline, with no rounding or tolerance.
  const credited=(target-prior)/job.secs;
  eq(m.take.lag,(target/job.secs-m.take.paid/turn)*turn,'reported share difference');
  const accepted=m.take.paid===credited*turn&&out.lag===(target/job.secs-credited)*turn&&firstAt<=behind+2*one;
  // A failed fixture is inspectable only if the negative result itself
  // accounts for it. No incomplete or corrupt evidence gets that label.
  eq(r.complete,accepted,'recording status');
  return {accepted,owed,out};
}

async function examine(tag,route){
  assert(/^[a-zA-Z0-9-]+$/.test(tag));
  const folder='out/work/tablet-warning-'+tag+'/',bytes=read(folder+'report.json'),r=JSON.parse(bytes);
  const {out,accepted,owed}=check(r,route);
  eq(readdirSync(folder).sort(),['report.json',...frames.map(id=>id+'.webp')].sort());
  for(const [file,digest] of Object.entries(r.payload)){
    assert(!file.includes('..')&&!file.startsWith('/'));eq(hash(at('public/'+file)),digest);
  }
  for(const id of frames){
    const s=r.shots[id];eq(s.name,id+'.webp');const raw=read(folder+s.name);eq(hash(raw),s.digest);
    const {data,info}=await sharp(raw).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,s.width,s.height],[1280,640,3,1280,640]);eq(hash(data),s.rgb);
    let left=0,right=0,diff=0;
    for(let y=0;y<640;y++)for(let i=y*3840;i<y*3840+1920;i++){
      left+=data[i];right+=data[i+1920];diff+=Number(data[i]!==data[i+1920]);
    }
    assert(left>0&&right>0&&diff>0);
  }
  const bad=[c=>c.keys[0][1]=false,c=>c.rows[1].travel+=5,c=>c.rows[8].hand[0]+=.03,c=>c.rows[14].work+=dt,
    c=>c.events.find(e=>e.work>0).sounds=[],c=>c.rows[20].mesh+=2,c=>c.rows[11].held=false,c=>c.complete=!c.complete];
  for(const corrupt of bad){const copy=structuredClone(r);corrupt(copy);assert.throws(()=>check(copy,route),assert.AssertionError);}
  console.log('Verified',tag,hash(bytes),rowsCount(r),JSON.stringify({...out,accepted,owed,negatives:bad.length}));
  if(!accepted)failures.push({route,owed,observed:out.lag,firstAt:out.firstAt});
  return r;
}
const rowsCount=r=>[r.rows.length,'samples',r.events.length,'rule steps',Object.keys(r.shots).length,'stereo views'].join(' ');
const a=await examine(first,'first'),b=await examine(between,'between');
eq({...a.trial,route:'between'},b.trial);
for(const id of ['take',...arcs]){
  const s=a.rows.find(o=>o.id===id),t=b.rows.find(o=>o.id===id);
  eq([s.by,s.goal,s.hand,s.grab,s.step-a.rows[8].step],[t.by,t.goal,t.hand,t.grab,t.step-b.rows[8].step],id);
  if(id==='take')eq([s.mesh,s.work,s.screen,s.pos],[t.mesh,t.work,t.screen,t.pos]);
}
console.log('Same return position, hand and input sequence',rev,bundle);
console.log('Rejected handoffs',failures.length,JSON.stringify(failures));
if(failures.length)process.exitCode=2;
