// node tools/lib/patrol-pinches.mjs BUILT_CHECKOUT WALK.json [--report NEW.json]
// A stuck check at cell centres misses the last few mm of clearance.
// Walk to each two-sided pinch from the desk. Test every way out with
// a 1 mm margin left on the pressed side. The body moves itself throughout.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {inspect} from './static-night-package.mjs';
import {world} from './tablet-watch-plan.mjs';
import {survey} from './patrol-map.mjs';
import {game,digest,sha} from './locker-night.mjs';
import {crossing} from './first-repair-plan.mjs';

const [dir,report,option,name,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(!extra.length&&(option===undefined||(option==='--report'&&name)));
const {site,summary}=inspect(dir),data=await world(site),g=survey(site,data);
const {map,nav,rules,sight,free,sim,makeBody}=data;
const {BODY_DT:dt,BODY_PER_RULE:period}=await site.load('src/core/time.js');
const bytes=read(report),main=JSON.parse(bytes);
eq([main.game,main.manifest,main.survey],[game,summary.manifest,g.summary]);
const vectors=[0,1,2,3],step=rules.player.run*dt,gap=nav.res/2-rules.hand.body;
const nudge=gap*.9,slide=step/Math.SQRT2;
const {along,dx,dz,adj,depth,start,parent,centre}=g;
const close=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' vs '+b);
assert(gap>0&&slide<nav.res/2&&slide+step>nav.res);
assert(2*gap<step&&nudge<rules.player.sneak*dt);
const leg=[],rooms={},cases=[];
let body,b,night,view,ticks=0,steps=0,doorways=0,pushes=0,choices=0,blind=0;
const place=(x,z)=>{close(b.x,x);close(b.z,z);};
function drive(x,z,pace,wantX,wantZ){
  const [a,c,t]=[b.x,b.z,b.steps];
  assert(Math.abs(x)<=1&&Math.abs(z)<=1&&t+1<rules.night/dt);
  if(t%period===0){
    const intent=body.human();
    assert(intent.x===a&&intent.y===c&&night.tick(intent)&&!night.done);
    eq([night.P.own,night.P.hx,night.P.hy,night.step],[true,a,c,t/period+1]);
    assert(!night.C.some(k=>k.awake));ticks++;
  }
  body.step({move:[x,-z],turn:[-b.yaw,0],pace,flashlight:true,cam:-1},view);
  eq([b.steps,b.phase,b.px,b.pz,b.eye,b.yaw,b.pace],
    [t+1,'free',a,c,rules.hand.eye,0,wantX||wantZ?pace:'still']);
  place(a+wantX,c+wantZ);
  const k=g.check(b.x,b.z,b.eye);
  assert(body.ok(b.x,b.z));
  const [u,h,v]=body.view(.5,(t+.5)*dt).pos;
  close(u,(a+b.x)/2);close(v,(c+b.z)/2);g.check(u,v,h);
  if(g.labels[g.cell(a,c)]!==g.labels[k]){
    assert(crossing(map,[a,c],[b.x,b.z],rules.hand.body));doorways++;
  }
  steps++;
}
function move(i,pace,metres){
  const tilt=metres/(rules.player[pace]*dt);
  assert(tilt>.01&&tilt<=1+1e-12);
  drive(dx[i]*Math.min(1,tilt),dz[i]*Math.min(1,tilt),pace,dx[i]*metres,dz[i]*metres);
}
function walk(i){for(let j=0;j<3;j++)move(i,'walk',nav.res/3);}
function path(a,c){
  const i=along.indexOf(c-a);assert(i>=0&&(adj[a]&(1<<i)));
  place(...centre(a));walk(i);place(...centre(c));
}
function toDesk(k){
  const out=[];
  for(let at=k;at!==start;at=parent[at]){assert(parent[at]>=0);out.push(at);}
  eq(out.length,depth[k]);return out;
}
const desk=(out)=>{
  if(out){
    place(map.start.x,map.start.y);drive(0,0,'walk',0,0);
    for(const i of [0,2])for(let j=0;j<3;j++)move(i,'sneak',nav.res/6);
    place(...centre(start));
  }else{
    for(const i of [3,1])for(let j=0;j<3;j++)move(i,'sneak',nav.res/6);
    do drive(0,0,'walk',0,0);while(b.steps%period!==1);
    place(map.start.x,map.start.y);eq([night.P.hx,night.P.hy],[b.x,b.z]);
  }
};
for(let k=0;k<adj.length;k++){
  if(parent[k]<0)continue;
  const faces=vectors.filter(i=>!(adj[k]&((1<<i)|(1<<(i^1)))));
  if(!faces.length)continue;
  const ways=vectors.filter(i=>adj[k]&(1<<i));
  eq(faces.length,2);assert(ways.length===1||ways.length===2);
  if(ways.length===1)blind++;
  const room=g.room(k);rooms[room]=(rooms[room]??0)+1;
  const seed=leg.length+1,route=toDesk(k);
  body=makeBody({nav,map,sight,free,rules});b=body.state;
  night=sim.openNight(rules,null,seed,{tell:true,only:[]});
  view=Object.create(night,{R:{value:sim.R}});
  desk(true);
  for(const cell of route.slice().reverse())path(parent[cell],cell);
  const [x,z]=centre(k);
  for(const i of faces){
    place(x,z);move(i,'sneak',nudge);
    const origin=[x+nudge*dx[i],z+nudge*dz[i]];
    place(...origin);
    // Full-speed reverse also hits a blocked cell. Never take that as a
    // failure if the guard can slide into an adjacent free cell instead.
    for(const j of [i,i^1]){drive(dx[j],dz[j],'run',0,0);pushes++;}
    if(ways.length===1){
      const j=ways[0]^1;drive(dx[i]+dx[j],dz[i]+dz[j],'run',0,0);pushes++;
    }
    for(const j of ways){
      assert((i>>1)!==(j>>1));
      drive(dx[i]+dx[j],dz[i]+dz[j],'run',slide*dx[j],slide*dz[j]);
      move(j,'run',nav.res-slide);
      place(origin[0]+nav.res*dx[j],origin[1]+nav.res*dz[j]);
      eq(g.cell(b.x,b.z),k+along[j]);choices++;
      cases.push([k,i,j,b.steps,b.x,b.z]);
      walk(j^1);place(...origin);
    }
    move(i^1,'sneak',nudge);place(x,z);
  }
  for(const cell of route)path(cell,parent[cell]);
  desk(false);
  leg.push({seed,k,steps:b.steps,rules:night.step});
}
eq(leg.length*2,main.result.side);
eq([choices,pushes],[4*leg.length-2*blind,4*leg.length+2*blind]);
assert(choices>0&&blind>0&&doorways>0&&doorways%2===0);
eq(new Set(cases.map(([k,i,j])=>[k,i,j].join(':'))).size,choices);
const result={game,walk:sha(bytes),nudgeMm:Math.round(1000*nudge),marginMm:Math.round(1000*(gap-nudge)),
  rooms,cells:leg.length,oneExit:blind,sides:2*leg.length,pushes,choices,steps,ticks,doorways,
  legs:digest(leg),recovery:digest(cases)};
site.clean();
if(name)write(name,JSON.stringify(result)+'\n',{flag:'wx'});
console.log(JSON.stringify(result));
