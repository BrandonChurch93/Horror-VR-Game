// Lead 1000 / R490. Reproduce the R26 controller experiment without
// placing the body. The only selection here is the old eight-point ring;
// no trajectory, ending or threshold participates in the walk.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {setup} from './throw-lab.mjs';
import {breakerGame} from './comfort-release.mjs';
import {near,wrap} from './xr-shelter-stick.mjs';
import {add,scale,limit} from './throw-line.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual;
export const modes=['swing','hold','drop','late'];
// R491 uses the other two original items, not the N3 timing controls.
// Keep modes and the four R490 plans byte-for-byte reproducible.
export const drops=['tins','tins-held','cart','cart-held'];
export function target(mode){
  assert([...modes,...drops].includes(mode));
  if(mode.startsWith('tins'))return {i:6,code:'N7',choice:0};
  if(mode.startsWith('cart'))return {i:11,code:'N12',choice:2};
  return {i:index,code:mid,choice:4};
}
export const query={mode:'live',tier:'quest',seed:1,xrlight:'right',sound:0};
export const eye=320; // 640 x 320, the original part-one viewport
export const photos={
  swing:['approach','offer','taken','turned','at-3','at-12','at-25','at-40','at-41','at-45'],
  hold:['at-3','at-12','at-25','at-40','at-41','at-45'],
  drop:['at-3','at-12','at-25','at-28','at-29','at-45'],
  late:['at-12','at-29','at-45'],
  tins:['approach','offer','taken','aim-3','at-3','at-12','at-23','at-25','at-26','at-45'],
  'tins-held':['at-3','at-23','at-25','at-26','at-45'],
  cart:['approach','offer','taken','aim-1','at-12','at-23','at-28','at-29','at-45'],
  'cart-held':['at-12','at-23','at-28','at-29','at-45']
};
export const start=[-.15,1.25,.3],delta=[0,.18,.52],end=add(start,delta);
export const hmd=1.7;
export const mid='N3',index=2;
export const pose=(yaw,pitch)=>{
  const a=yaw*Math.PI/360,b=pitch*Math.PI/360;
  return [Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b)];
};

export async function open(dir){
  const lab=await setup(dir,breakerGame);
  try{
    const {m,api:{XR},identity:{sources}}=lab;
    for(const [path,key] of Object.entries(sources))eq(sha(read(path)),key,path);
    for(const path of ['data/nav.json','data/sight.u8','data/free.u8','src/core/time.js'])
      assert(read(path).equals(m.pkg.site.read(path)),path);
    const o=m.body.makers[index],r=lab.routes.get(mid);
    eq([o.i,o.code,o.name,o.kind,o.x,o.z,o.take,o.canThrow,r.item.height,r.item.i],
      [2,'N3','Crate of empty bottles','shatter',11.3,8.5,1.3,true,.3,2]);
    eq([m.hz,m.period,XR.hand.reach,XR.turn.smooth,XR.swing.over,XR.swing.gain,XR.swing.late,
      m.data.rules.hand.gravity,m.data.rules.hand.throwMax,limit],[60,15,.35,90,.06,1,.1,9.81,14,.15]);
    const {run,walk,sneak}=m.data.rules.player;
    eq([run,walk,sneak],[4,2,1]);
    return lab;
  }catch(e){await lab.close();throw e;}
}

export function plan(lab,mode){
  const pick=target(mode),dock=pick.code===mid,cart=pick.code==='N12';
  const {m,api:{XR}}=lab,{body,hz,period,g,data:{map,rules}}=m;
  const o=body.makers[pick.i],ring=Array.from({length:8},(_,i)=>{
    const a=i*Math.PI/4,x=o.x+.7*Math.cos(a),z=o.z+.7*Math.sin(a);
    return {x,z,k:g.cell(x,z),ok:body.ok(x,z)};
  });
  const choice=ring.findIndex(v=>v.ok);
  eq([o.code,o.canThrow,choice],[pick.code,true,pick.choice]);
  const mark=ring[choice];
  assert(g.parent[mark.k]>=0&&body.clearLine(mark.x,mark.z,o.x,o.z));
  const stations=[],commands=[],rooms=[],paceSteps={run:0,walk:0,sneak:0};
  let x=map.start.x,z=map.start.y,yaw=body.state.yaw,steps=0,run=false;
  let left=[-.2,1,-.1],right=[.2,1.3,-.25],ray=pose(0,0),look=pose(0,0),closed=false;
  const frame=(label,n,axes=[0,0],click=false,turn=0,pace='still')=>{
    assert(n>0&&n<=hz&&Number.isInteger(n));steps+=n;
    const room=g.room(g.cell(x,z));if(rooms.at(-1)!==room)rooms.push(room);
    commands.push({label,n,step:steps,x,z,yaw,pace,axes,click,turn,left,right,ray,look,closed});
  };
  const face=angle=>{
    const change=wrap(yaw-angle),unit=XR.turn.smooth*Math.PI/180/hz;
    let count=Math.ceil(Math.abs(change)/unit-1e-8);if(count<=0)return;
    const turn=Math.max(-1,Math.min(1,change/(count*unit)));
    assert(Math.abs(turn)>=XR.stick.dead);
    while(count>0){
      const n=Math.min(hz,count);yaw-=turn*unit*n;frame('turn',n,[0,0],false,turn);count-=n;
    }
    near(wrap(yaw-angle),0);yaw=angle;
  };
  const hazards=body.makers.filter(p=>p.kind!=='lure');
  function walk(X,Z){
    const dx=X-x,dz=Z-z;assert(Math.min(Math.abs(dx),Math.abs(dz))<1e-7);
    const dir=[dx,dz].map(v=>Math.abs(v)<1e-7?0:Math.sign(v));
    let units=Math.round(Math.hypot(dx,dz)*hz);
    const pace=(a,b,u)=>hazards.some(p=>Math.hypot(p.x-a,p.z-b)<=p.knock+rules.player.run/hz+.004)?
      'sneak':u>=rules.player.run?'run':u>=rules.player.walk?'walk':'sneak';
    while(units>0){
      const speed=pace(x,z,units),stride=rules.player[speed],d=stride/hz;
      if(run&&speed!=='run'){frame('brake',1);run=false;}
      let n=0;
      while(units>=stride&&n<hz&&pace(x,z,units)===speed){
        const a=x+dir[0]*d,b=z+dir[1]*d;
        assert(body.ok(a,z)&&body.ok(a,b));g.check(a,b,rules.hand.eye);
        x=a;z=b;n++;units-=stride;
      }
      assert(n);paceSteps[speed]+=n;
      frame('travel',n,scale(dir,speed==='sneak'?.45:1),!run&&speed==='run',0,speed);run=speed==='run';
    }
    near(x,X);near(z,Z);x=X;z=Z;stations.push([x,z]);
  }
  frame('office',1);face(0);
  const [cx,cz]=g.centre(g.start);walk(cx,z);walk(cx,cz);
  for(const k of m.route(g.start,mark.k))walk(...g.centre(k));
  walk(mark.x,z);walk(mark.x,mark.z);frame('stop',2);
  face(Math.atan2(x-o.x,z-o.z));
  // Tilt for the identifying photograph only. Return to level before
  // making either reach. The right hand supplies the game's torch.
  look=pose(0,-51);right=[.32,1.32,-.12];ray=pose(25,-60);
  const per=10,fine=Math.min(per,3),late=12;
  // Sample the first free step through the real rules callback. It runs
  // BEFORE the second body step in the release frame. No change to the
  // .05 s frame cadence or the motion history to get a one-step reading.
  const lead=(dock?9:8)*per+(cart?late:3*fine);
  const approach=period+(period-1-(steps+lead)%period);
  frame('approach',approach);
  look=pose(0,0);frame('mark',per);
  const reach=d=>[0,1,-(.7-d)];
  left=reach(XR.hand.reach+.3);frame('far',per);
  closed=true;frame('far-grip',per);closed=false;frame('far-open',per);frame('refused',per);
  left=reach(.1);frame('offer',per);closed=true;frame('taken',per);
  if(dock){
    look=pose(180,-42);left=[-.12,1.2,.45];
    right=[-.51,1.28,.13];ray=pose(152,-20);frame('turned',per);
  }else right=[-.51,1.28,.13];
  look=pose(180,0);ray=pose(173,-12);frame('level',per);
  // xrtest asks after(8) with per=3: ceil(8/3) frames, NOT eight frames.
  left=mode==='drop'?end:start;
  if(cart)frame('aim-1',late);
  else for(let k=1;k<=Math.ceil(8/fine);k++)frame('aim-'+k,fine);
  const before=steps;eq((before+1)%period,0);
  left=pick.code==='N7'?start:end;closed=mode==='hold'||mode.endsWith('-held');
  const first=mode==='late'||cart?late:fine;
  frame('at-'+first,first);
  // Identical gaze and light for the matched hold and throw. Look down
  // after release for the two drops. Never infer contact from still x/z.
  for(let i=first+1;i<=46;i++){
    if(!dock){
      // Only the head and right light follow the fall. Both stay put
      // from step 20 onward, including the old airborne observation.
      const f=Math.min(1,i/20);
      look=pose(180,-(cart?54:71)*f);
      ray=pose(180+(cart?24:52)*f,-12-(cart?44:55)*f);
    }else if(i>12){
      const f=Math.min(1,(i-12)/14),drop=mode==='drop'||mode==='late';
      look=pose(180,-(drop?52:19)*f);ray=pose(drop?155:174,-12-(drop?45:6)*f);
    }
    frame('at-'+i,1);
  }
  frame('settled',2*period);
  const metres=Object.entries(paceSteps).reduce((s,[p,n])=>s+rules.player[p]*n/hz,0);
  return {mode,mark,choice,ring,stations:digest(stations),steps,rooms,paceSteps,metres,before,commands};
}
