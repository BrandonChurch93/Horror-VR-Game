// node tools/lib/plug-travel.mjs CHECKOUT inspect|verify|read [RECORD.json [arc]]
// Independent contact-level test. The input has already been assigned
// to the working glove. This does NOT simulate a headset or test button
// mapping; plug-live does that separately. No placement or forced job.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Scene,Group} from 'three';
import {createServer} from 'vite';
import * as pins from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {walker} from './shelter-route.mjs';
import {plan} from './pa-check.mjs';
import {sweeps} from './arc-travel.mjs';

const [dir,mode,file,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const root=resolve(dir);
const hinge=extra[0]==='arc';
eq(dirname(root),resolve('out/work'));eq(extra,hinge?['arc']:[]);
assert(['inspect','verify','read'].includes(mode));
if(file)eq(dirname(resolve(file)),resolve('out/work'));
const id=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const v=pins.pins(id),prior=v===pins.signalled;
const corrected=v===pins.swung;
assert(hinge?(v===pins.pulled||corrected):(prior||v===pins.pulled));
const {row,m,commands}=await plan(dir,v);
const server=await createServer({root,configFile:false,publicDir:false,appType:'custom',logLevel:'error',
  server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
const results=[],failures=[];
try{
  const {makeFix}=await server.ssrLoadModule('/src/xr/fix.js');
  const {XR}=await server.ssrLoadModule('/src/xr/numbers.js');
  eq(XR.fix,m.xr.fix);
  const {jobs,grip,hold,slack}=XR.fix;
  eq([grip,hold,slack,m.period,m.hz,row.seed],[.12,.2,.03,15,60,54]);
  const [leaf,slide]=jobs.J9.parts;
  eq([leaf.grip,leaf.from,leaf.to,leaf.ends,slide.kind,slide.ends],[.25,0,90,.5,'slide',1]);
  eq([slide.a,slide.b],[[-.05,0,-.05],[-.05,0,.07]]);
  const arc=x=>[.48+.25*Math.sin(x*Math.PI/2),1.55,37.05-.25*Math.cos(x*Math.PI/2)];
  const xyz=(mm,side=0)=>[.43+mm/1000,1.55,36.95-side/1000];
  function exercise(per,label,body){
    const scene=new Scene(),game={things:{group:new Group()},tablet:{group:new Group()},live:m.data.rules};
    let fix,w,j,old=false,at,priorJob,night=0,previous=0,input,last;
    const milestones=[],ticks=[];
    function draw(n){fix.frame({presenting:true,dt:n/m.hz,at:[w.b.x,w.b.z]});}
    function start(){
      w=walker(m,row.seed);
      for(const c of commands.slice(0,row.shots.ready))w.step({...c,screen:c.tablet});
      eq([w.b.steps,w.b.focus?.o?.code,w.n.jobs.length],[2714,'J9',1]);
      j=w.n.jobs[0];assert(j!==priorJob);priorJob=j;
      eq([j.prog,j.secs,j.brokeAt,j.fixedAt],[0,2,29,-1]);
      game.body=w.body;game.session=w.s;
      fix??=makeFix({scene,game});draw(m.hz);
      night++;old=false;previous=0;at=arc(0);last=null;
      // The game runs any rules callback BEFORE polling the new grip.
      // Keep that ordering even for a single step at a tick boundary.
      const take=w.s.source.read;
      w.s.source.read=(b,s)=>{
        const {kind,down}=input;
        const left=at?{grip:at,tip:at,rot:[0,0,0,1]}:null;
        const use=kind==='keys'?down:fix.step(b,{left,right:null,head:[.95,1.62,36.85]},
          {closed:down&&!old,grab:down,full:false,closedR:false,grabR:false});
        old=down&&kind!=='keys';
        input.use=use;
        return {...take(b,s),use};
      };
    }
    // Run all body substeps but draw and re-pose the handle only once
    // per simulated display. Observe *the night's paid work*, not intent.
    function contact(n,point,down,kind='hand'){
      assert(Number.isInteger(n)&&n>0);
      at=point;
      for(let i=0;i<n;i++){
        const before=w.b.steps;
        input={kind,down,at};
        w.step();
        if(j.prog!==previous){
          eq(j.prog-previous,.25);eq(before%15,0);assert(last?.use);
          eq(w.s.inputs.at(-1).fix,0);
          ticks.push([night,before,j.prog,last.kind,last.at?.map(p=>+p.toFixed(6))??null]);
          previous=j.prog;
        }
        last=input;
        assert(!w.s.over&&w.b.torch&&!w.b.tablet);
      }
      if(kind!=='keys')draw(n);
    }
    const stay=(n,point,down=true,kind)=>{
      while(n){const t=Math.min(n,per);contact(t,point,down,kind);n-=t;}
    };
    function open(){
      // Take the handle just AFTER a rules tick to ensure that the
      // separate stationary-door defect isn't paying for this swing.
      stay(17,arc(0),false);eq(w.b.steps,2731);
      contact(1,arc(0),true);
      for(let n=0;n<60;){const dt=Math.min(60-n,per);n+=dt;contact(dt,arc(n/60),true);}
      stay(15,arc(1),true);stay(15,xyz(0),false);
      const p=fix.state().pieces.J9;
      eq([p.turn,j.prog,p.real,p.adopted,p.parts.map(x=>x.held)],[1,1,false,false,[false,false]]);
      eq(ticks.filter(x=>x[0]===night).map(x=>x[1]),[2745,2760,2775,2790]);
    }
    function mark(name,want){
      const p=fix.state().pieces.J9;
      const row=[name,j.prog,j.fixedAt>=0,p.parts[label.startsWith('arc-')?0:1].held];
      milestones.push(row);
      if(want!==null&&(want!==j.prog||(want===2)!==(j.fixedAt>=0)))failures.push([per,label,name,j.prog,want]);
    }
    const pull=(from,to,n,side=0)=>{
      for(let k=0;k<n;){
        const t=Math.min(per,n-k);k+=t;contact(t,xyz(from+(to-from)*k/n,side*k/n),true);
      }
    };
    const take=mm=>{stay(15,xyz(mm),false);contact(1,xyz(mm),true);};
    const pause=n=>stay(n,at,false),wait=n=>stay(n,at);
    start();
    const api={take,pull,pause,wait,mark,stay,contact,open,start,
      key(n){fix.hide();stay(n,null,true,'keys');draw(1);},
      grip(x){eq(fix.state().pieces.J9.parts[0].held,x,label+' door contact');},
      held(x){eq(fix.state().pieces.J9.parts[1].held,x);}};
    body(api);
    results.push({per,label,night,milestones,ticks});
    console.log('CONTACT',per,label,milestones.map(t=>t.slice(0,2).join('=')).join(' '));
  }
  for(const per of [1,5]){
    exercise(per,'door-only',({stay,mark})=>{
      stay(17,arc(0),false);stay(120,arc(0));mark('still',corrected?0:.25);
    });
    // On the 120 mm slide there are four equal, indivisible rules
    // updates. A genuine stroke may round to the nearer update; it
    // must never pay more than half an update ahead. Probe both edges
    // of all four midpoints, as well as every full 30 mm step.
    for(const mm of [0,1,14,15,16,29,30,44,45,46,59,60,74,75,76,89,90,91,104,105,106,119,120]){
      exercise(per,'distance-'+mm,({open,take,pull,wait,mark})=>{
        open();take(0);pull(0,mm,60);wait(120);
        mark('stop',1+Math.round(mm/30)/4);
      });
    }
    for(const mm of [0,100,119,121]){
      exercise(per,'late-'+mm,({open,take,wait,mark,held})=>{
        open();take(mm);held(mm<=120);wait(120);mark('still',1);
      });
    }
    exercise(per,'crosswise',({open,take,pull,wait,mark})=>{
      open();take(0);pull(0,0,60,150);wait(120);mark('sideways',1);
    });
    exercise(per,'diagonal',({open,take,pull,wait,mark})=>{
      open();take(0);pull(0,120,60,80);wait(120);mark('full',2);
    });
    exercise(per,'tremble',({open,take,stay,mark})=>{
      open();take(60);for(let k=0;k<60;k++)stay(2,xyz(60+k%2));mark('still',1);
    });
    exercise(per,'repeat',({open,take,pull,wait,mark})=>{
      open();
      for(let i=0;i<6;i++){take(0);pull(0,40,30);wait(15);mark('pass'+(i+1),1.25);}
      pull(40,120,60);wait(90);mark('done',2);
    });
    exercise(per,'snap',({open,take,pull,wait,mark,pause,contact,held})=>{
      open();take(0);pull(0,120,15);mark('snap',1.25);pause(60);mark('wait',1.25);
      contact(1,xyz(120),true);held(true);wait(120);mark('retake',1.25);
      pull(120,0,15);mark('return',1.25);pull(0,120,60);wait(90);mark('done',2);
    });
    exercise(per,'resume',({open,take,pull,wait,mark,pause})=>{
      open();take(0);pull(0,60,60);wait(30);mark('half',1.5);pause(60);
      take(60);wait(120);mark('retake',1.5);pull(60,120,60);wait(90);mark('done',2);
    });
    exercise(per,'keyboard',({open,take,pull,wait,mark,pause,key})=>{
      open();take(0);pull(0,30,30);wait(30);pause(15);mark('part',1.25);
      key(15);mark('E',1.5);take(60);wait(120);mark('retake',1.5);
      pull(60,120,60);wait(90);mark('done',2);
    });
    exercise(per,'restart',({open,take,pull,wait,mark,start})=>{
      open();take(0);pull(0,120,60);wait(60);mark('first',2);
      start();open();take(100);wait(120);mark('second',1);
    });
    if(hinge)sweeps({per,exercise,arc,xyz});
  }
}finally{await server.close();}
m.pkg.site.clean();
const record={game:id,tree:v.tree,source:sha(m.pkg.site.read('src/xr/fix.js')),route:row.stats.commands,
  results,failures};
const b=Buffer.from(JSON.stringify(record)+'\n');
console.log('CONTACT SERIES',id,results.length,'nights',results.reduce((n,r)=>n+r.night,0),
  'divergences',failures.length,'hash',sha(b),'data',digest(results));
console.log('DIFFERENCES',JSON.stringify(failures));
if(mode!=='inspect'){
  if(prior){
    for(const key of ['distance-1','distance-91','late-100','crosswise','tremble','repeat','snap','restart']){
      for(const per of [1,5])assert(failures.some(x=>x[0]===per&&x[1]===key),key);
    }
  }else if(hinge&&!corrected){
    assert(failures.every(x=>x[1].startsWith('arc-')));
    for(const label of ['degrees-0','degrees-1','late','vertical','radial','jitter','snap','restart']){
      for(const per of [1,5])assert(failures.some(x=>x[0]===per&&x[1]==='arc-'+label),label);
    }
  }else eq(failures,[]);
  if(mode==='verify'){
    const s=statfsSync('.');assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
    write(file,b,{flag:'wx'});
  }
  assert(read(file).equals(b));
}
