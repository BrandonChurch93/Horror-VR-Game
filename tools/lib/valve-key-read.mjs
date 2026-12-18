// R402a. Read the sealed output of valve-key-live.mjs without driving a page.
// node tools/lib/valve-key-read.mjs EXACT_BUILT_CHECKOUT TAG
// The five pictures are of flat play, not XR. Inspect them as well as the counts.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import sharp from 'sharp';

const [dir,tag,...etc]=process.argv.slice(2);
assert(dir&&/^[a-zA-Z0-9-]+$/.test(tag??'')&&!etc.length);
const root=resolve(dir),folder='out/work/tablet-warning-'+tag+'/',eq=assert.deepStrictEqual;
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const load=p=>read(root+'/'+p),json=p=>JSON.parse(load(p)),sha=b=>createHash('sha256').update(b).digest('hex');
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
eq(git('status','--porcelain','--','src','config','tools','data','public','index.html','package.json','package-lock.json','vite.config.js'),'');
const script=load('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1],bundle=sha(load('dist/'+script));
const rules=json('config/rules.json'),job=json('data/map.json').jobs.find(s=>s.code==='J4');
const nav=json('data/nav.json'),node=nav.jobs.find(s=>s.code===job.code).node;
const record=json('data/rooms.json').storage.own_things.find(s=>s.code===job.code);
const [part]=record.move,wheel=json('data/props.json')[part.body],centre=wheel.place.find(x=>x.code===job.code);
const {dt}=rules,{secs}=job,{from,to,grip:[dx,dy,dz]}=part;
eq([dt,secs,job.loud,record.move.length,part.body,from,to,part.axis,Math.hypot(dx,dy,dz)],
   [.25,6,true,1,'valve_wheel',120,0,'z',.146]);
eq([centre.x,centre.y,centre.z,centre.rot],[16.4,1.25,.39,0]);
eq(wheel.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
eq(sha(load('public/'+wheel.file)),wheel.sha256);
const frames=['open','held','pause','shut','after'];
const near=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-6,x+' vs '+y);
const turn=w=>Math.min(1,w/(secs-dt));
const prompt=(work,down)=>work===secs?'':(down?'Keep E held, stand still, look anywhere: ':'E, held: ')+
  'Turn the wheel valve shut ('+(secs-work).toFixed(1)+' s)';

function check(r){
  eq([r.rev,r.tree,r.script,r.bundle,r.complete,r.kind,r.test,r.seed,r.errors,r.network,r.size,r.dt],
     [rev,tree,script,bundle,true,'jobs','valve keyboard',1,[],[],[1280,720],dt]);
  assert(['desktop','quest'].includes(r.tier));
  eq(r.first,12);eq(r.change,[...rules.wakes.map((_,i)=>['wakes.'+i,rules.night+1]),['jobs.first',12],['jobs.jitter',0]]);
  eq([r.asset,r.payload[wheel.file]],[wheel.sha256,wheel.sha256]);
  const {start,idle,rows,ticks}=r;
  eq([start.room,start.alarms,start.grip.value,start.grip.body,start.count,start.owned,start.shown],
     ['office',0,to,'valve_wheel@J4',1,true,true]);
  eq(r.keys,[['keydown',true,0],['keyup',true,secs/2],['keydown',true,secs/2],['keyup',true,secs]]);
  eq(Object.keys(r.shots),frames);
  const half=secs/(2*dt),pause=1/dt,done=2*half+pause,total=done+pause;
  eq(rows.length,total);eq(r.node,[nav.x[node],nav.y[node]]);
  eq([idle.work,idle.grip.value,idle.prompt],[0,from,prompt(0,false)]);
  const sounds=ticks.filter(t=>t.t>idle.t);
  eq(sounds.length,total);
  let last=0,previous=0,events=0,finished=0;
  const poses=new Set();
  for(const [i,s] of [idle,...rows].entries()){
    const down=(i>0&&i<=half)||(i>half+pause&&i<=done);
    const work=dt*(Math.min(half,i)+Math.min(half,Math.max(0,i-half-pause)));
    const end=i>=done?idle.t+dt*done:-1;
    eq([s.seed,s.alarms,s.awake,s.room,s.pos,s.light,s.step,s.t],
       [1,1,0,'storage',r.node,idle.light,idle.step+i,idle.t+dt*i]);
    eq([s.work,s.fixedAt,s.fixing,s.prompt],[work,end,down&&end<0?'J4':null,prompt(work,down)]);
    const g=s.grip;
    eq([s.count,s.owned,s.shown,g.body,g.kind],[1,true,true,'valve_wheel@J4','turn']);
    assert(g.progress>=turn(last)-1e-6&&g.progress<=turn(work)+1e-6&&g.progress>=previous-1e-6);
    near(g.value,from+(to-from)*g.progress);
    const a=(g.value-from)*Math.PI/180;
    near(Math.hypot(g.at[0]-centre.x-dx*Math.cos(a)+dy*Math.sin(a),
      g.at[1]-centre.y-dx*Math.sin(a)-dy*Math.cos(a),g.at[2]-centre.z-dz),0);
    if(i>half&&i<=half+pause)poses.add(g.value);
    if(end>=0){eq(g.value,to);assert(!g.inTurn);}
    if(i){
      const t=sounds[i-1];
      eq([t.t,t.work,t.fixedAt],[s.t,work,end]);
      const loud=t.sounds.filter(([key])=>key==='fixing');
      const fixed=t.events.filter(x=>x==='fixed');
      eq(loud,down?[['fixing',true]]:[]);eq(fixed,i===done?['fixed']:[]);
      eq(t.sounds.filter(([key])=>key==='fault fixed').length,fixed.length);
      events+=loud.length;finished+=fixed.length;
    }
    last=work;previous=g.progress;
  }
  eq([events,finished,poses.size],[secs/dt,1,1]);
  near([...poses][0],from+(to-from)*turn(secs/2));
  return {tier:r.tier,steps:total,elapsed:done*dt,work:last,pause:pause*dt,angle:[...poses][0],events,finished};
}

const bytes=read(folder+'report.json'),r=JSON.parse(bytes),report=check(r);
eq(readdirSync(folder).sort(),['report.json',...frames.map(id=>id+'.webp')].sort());
for(const [p,digest] of Object.entries(r.payload)){
  assert(!p.includes('..')&&!p.startsWith('/'));eq(sha(load('public/'+p)),digest);
}
const bad=[c=>c.keys[1][1]=false,c=>c.rows[12].work+=dt,c=>c.rows[13].grip.value+=1,
  c=>c.rows[14].prompt='',c=>c.rows[15].grip.at[1]+=.001,c=>c.ticks.find(t=>t.work>0).sounds=[],
  c=>c.ticks.find(t=>t.events.includes('fixed')).events=[],c=>c.rows[28].grip.value=120,
  c=>delete c.shots.after,c=>c.complete=false];
for(const change of bad){
  const corrupt=structuredClone(r);change(corrupt);
  assert.throws(()=>check(corrupt),assert.AssertionError);
}

const [w,h]=r.size,photos=[];
for(const id of frames){
  const s=r.shots[id];eq([s.name,s.width,s.height],[id+'.webp',w,h]);
  const b=read(folder+s.name);eq(sha(b),s.digest);
  const {data,info}=await sharp(b).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(data)],[w,h,3,s.rgb]);
  photos.push(data);
}
// Compare the whole picture, not a chosen successful lamp crop. Require
// the *same* pixel to be red in all three pre-fix frames and green in both
// post-fix frames. Bounds localise the signal; the test doesn't identify
// a material, measure legibility, or certify the room's darkness.
const mask=Buffer.alloc(w*h),box=[w,h,-1,-1];let count=0;
for(let i=0;i<mask.length;i++){
  let matches=true;
  for(let f=0;f<photos.length;f++){
    const p=photos[f],k=i*3,n=Number(f>=3);
    if(p[k+n]-Math.max(p[k+1-n],p[k+2])<16){matches=false;break;}
  }
  if(!matches)continue;
  const x=i%w,y=Math.floor(i/w);mask[i]=1;count++;
  box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
}
console.log('Keyboard readback',tag,sha(bytes),JSON.stringify({...report,images:photos.length,negatives:bad.length}));
console.log('Flat signal',tag,JSON.stringify({redToGreen:count,box:count?box:null,mask:sha(mask)}));
assert(count>0,'no sustained red-to-green change in this view');
