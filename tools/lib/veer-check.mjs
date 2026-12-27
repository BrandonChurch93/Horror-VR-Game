// R785. Replay the same physical stick inputs with the stock tray and
// with a temporary steered chair. Do not set the body or aim the camera.
// node tools/lib/veer-check.mjs both quarter|turns|sneak|walk|run|prior
// node tools/lib/veer-check.mjs left|right night
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,hz,nav,rules} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,crossing,tests} from './swivel-input.mjs';
import {chair,duration} from './swivel-object.mjs';
import {mm} from './swivel-clearance.mjs';
import {guard,pair} from './caster-check.mjs';
import {west,north,travel,heading} from './caster-roll.mjs';
import {survey,driver} from './veer-roll.mjs';
import {lab} from './matins-room.mjs';
import {night} from './caster-night.mjs';

const eq=assert.deepStrictEqual,about=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
eq([hz,rules.player.sneak,rules.player.walk,rules.player.run],[60,1,2,4]);
const rates={sneak:1,walk:2,run:4},modes=['crossIn','veerOut','reverse'];
const quarter={
  left:['256f6f2ef0df2fa01d643e77c6e586c1dd0a47dd6756ba8d8d6e48160d12076d',
    'c25febeb018a05209e9ff8a9eab3b20b0dc5b9083e81aeb05a797aaa138e041b'],
  right:['1b323b0ae743e38dce322ab04ee72cd6a5c737d31943bbdf1a0fece6514abb74',
    '1d7f29e5c1678e429682e2a51ee4ac192bb0513f1e14456c0d424616901e8b99']
};

export function controls(hand,mode,side,n){
  const tape=crossing('brush',hand).rows,rows=tape.slice(0,6),marks={};
  const pace=modes.includes(mode)?'sneak':mode;
  const tilt=pace==='sneak'?.52:.9,rate=rates[pace];
  assert(rate&&[1,-1].includes(side));
  let k=63;
  function add(count,x,z,tag){
    assert(Math.hypot(x,z)<=1&&Number.isInteger(count));
    for(let j=0;j<count;j++){
      const r=structuredClone(tape[6]);r.n=1;
      eq([r.left.axes[2],r.left.axes[3],r.left.buttons[3],r.right.axes[2]],[0,0,0,0]);
      r.left.axes[2]=x*tilt;r.left.axes[3]=z*tilt;
      // Running is a real click on the left stick. Release on rest.
      if(pace==='run')r.left.buttons[3]=Number(x!==0||z!==0);
      rows.push(r);k++;
    }
    marks[tag]=k;
  }
  if(mode==='crossIn'||mode==='veerOut'){
    if(mode==='crossIn')add(30,side,0,'side');
    add(25,(mode==='crossIn'?-1:1)*side*.6,-.8,'diagonal');
    add(65,0,-1,'desk');
  }else if(mode==='reverse'){
    add(15,side,0,'side');add(50,0,-1,'in');
    add(43,0,1,'back');add(22,0,0,'wait');
    add(52,0,-1,'again');add(65,0,1,'out');add(duration+12,0,0,'settle');
  }else{
    assert(n>0&&n*rate<=30);add(n,side,0,'side');add(90,0,-1,'desk');
  }
  return {rows,marks,k,pace,rate};
}

export async function approach(pool,model,g,hand,mode,side,n,show){
  const {rows,marks,k,pace,rate}=controls(hand,mode,side,n),home=g.home;
  const stock=await run(pool,rows,{hand,seed}),data=hash(stock);
  if(mode==='sneak'&&n===15)eq(data,quarter[hand][Number(side>0)]);
  const path=[],signs=new Set(),at={},ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),.01,1.59);
  let yaw,prev,steering=0,slew=0,probes=0;
  const drive=guard(pool,model,g,(t,v)=>{
    const {b}=t,key=b.steps,{dir,steer}=v,root=model.root;
    about(root.position.x,home.x-dir*west*t.distance);
    about(root.position.z,home.z-north*t.distance);about(root.rotation.y,heading);
    eq([v.pressed,t.dir,t.steer],[t.pressed,dir,steer]);
    if(key<63)return;
    eq(key,63+path.length);yaw??=b.yaw;eq([b.yaw,b.phase],[yaw,'free']);
    if(prev){
      if(prev.steer!==steer){
        eq([prev.distance,t.distance],[0,0]);steering++;
        slew=Math.max(slew,Math.abs(prev.steer-steer));
      }
      assert(Math.hypot(b.x-prev.x,b.z-prev.z)<=rate/hz+1e-7);
    }
    if(t.distance>0){
      signs.add(dir);eq(steer,dir===1?0:Math.PI-2*heading);
    }
    const vmm=[mm(b.x-home.x),mm(b.z-home.z),mm(t.distance)];
    for(const [name,step] of Object.entries(marks))if(key===step)at[name]=vmm;
    if(mode==='sneak'&&n===15&&key>=marks.side){
      // The old ray is a secondary comparison only. route() checks
      // the full player square, including time between body samples.
      ray.ray.origin.set(b.x,1.6,b.z);eq(ray.intersectObject(root,true).length,0);probes++;
    }
    path.push([key,b.x,b.z,b.pace,dir,steer,t.distance,t.turn]);
    prev={steer,distance:t.distance,x:b.x,z:b.z};
    show?.(t,v);
  });
  const r=await run(pool,rows,{hand,seed,each:drive.each,observe:drive.observe});
  eq(r,stock);
  const {motion,gloves,interrupted,draws}=drive.report();
  eq([r.steps,r.result,r.holding,r.changes,motion.steps,gloves.poses,draws,path.length],
    [k,null,-1,[],k+1,r.frames,r.frames,k-62]);
  eq(Object.values(gloves.intervals),Array(3).fill(draws-1));
  assert(Object.values(gloves.swept).every(v=>v>0));
  assert(motion.separation>0&&motion.peak<=mm(travel));
  if(at.side)eq(at.side.slice(0,2),[mm(side*(mode==='reverse'?15:mode==='crossIn'?30:n*rate)/hz),850]);
  if(at.diagonal)eq(at.diagonal.slice(0,2),[250*side,516.667]);
  if(at.desk)assert(at.desk[1]<0); // actually went beyond the old axle
  eq(path[1][3],pace);
  if(mode==='reverse'){
    assert(at.in[2]>at.back[2]&&at.back[2]>at.wait[2]&&at.wait[2]<at.again[2]);
    eq([at.settle[2],motion.end+1],[0,motion.returned]);assert(motion.returned>marks.out);
  }
  if(mode==='sneak'&&n===15)eq(probes,91);
  if(n*rate===30&&!modes.includes(mode))eq(motion.peak,0);
  if(signs.size)eq([...signs],[side]);
  const knocks=r.beats.flatMap(t=>t.sounds.filter(e=>e.what==='knocked').map(e=>{
    eq([e.thing,e.x,e.z],['N30',nav.noise[29].x,nav.noise[29].y]);return t.step;
  }));
  if(pace==='sneak')eq(knocks,[]);
  const summary={mode,side,n,marks,at,pace,knocks,motion,draws,interrupted,probes,
    path:hash(path),steering,slew,dir:[...signs]};
  return {summary,hand,data,gloves};
}

async function testNight(hand){
  const scene=await lab(),a=await night(scene,hand,false,null,driver);
  const b=await night(scene,hand,true,null,driver);
  eq(a.control,b.control);console.log('Identical',hand,hash(b));
}

const print=(name,data)=>console.log(name,hash(data),JSON.stringify(data));
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which,op,...rest]=process.argv.slice(2);
  assert(['left','right','both'].includes(which));
  const hands=which==='both'?['left','right']:[which];
  if(op==='night'){
    eq([hands.length,rest.length],[1,0]);await testNight(which);
  }else{
    const pool=await prepare('N29',true),model=chair(),g=survey(pool,model),all=[];
    print('Room',g.proof);
    async function row(mode,side,n){
      let last;
      for(const hand of hands){
        try{
          const v=await approach(pool,model,g,hand,mode,side,n);
          if(last)eq(v.summary,last);last=v.summary;all.push(v);
        }catch(e){console.error('Stopped on',mode,side,n,hand);throw e;}
      }
      if(['turns','quarter'].includes(op))print('Pass',all.slice(-hands.length));
      else console.log(mode,side,n,last.motion.separation,last.motion.peak,last.motion.largestStep,hash(all.slice(-hands.length)));
    }
    if(op==='prior'){
      eq(rest,[]);
      for(const key of ['walk','sneakIn','run',...Object.keys(tests)]){
        let first;
        for(const hand of hands){
          const r=await pair(pool,model,g,key,hand);
          if(first)for(const name of ['events','motion','draws','interrupted','poses','still','last'])eq(r[name],first[name]);
          first=r;all.push(r);print('Prior',r);
        }
      }
    }else if(op==='quarter'||op==='turns'){
      eq(rest,[]);
      for(const key of op==='quarter'?['sneak']:modes)for(const side of [-1,1])await row(key,side,15);
    }else{
      assert(Object.hasOwn(rates,op)&&[0,2].includes(rest.length));
      const max=Math.floor(30/rates[op]),[lo,hi]=rest.length?rest.map(Number):[1,max];
      assert(Number.isInteger(lo)&&Number.isInteger(hi)&&lo>=1&&hi>=lo&&hi<=max);
      for(let n=lo;n<=hi;n++)for(const side of [-1,1])await row(op,side,n);
    }
    const rows=all.map(v=>v.summary??v),sum=f=>rows.reduce((s,v)=>s+f(v),0);
    const least=f=>Math.min(...rows.map(f)),most=f=>Math.max(...rows.map(f));
    print('Checked',{op,hands,hash:hash(all),pairs:all.length,steps:sum(v=>v.motion.steps-1),draws:sum(v=>v.draws),
      interrupted:sum(v=>v.interrupted),gap:least(v=>v.motion.separation),largest:most(v=>v.motion.largestStep),
      handsAndLamp:Math.min(...all.flatMap(v=>Object.values(v.gloves.swept)))});
  }
}
