// QA 11, independent live route. No switches, job controls, forced actors,
// overrides or changes to the map. Each event follows that row's read.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {atBody,game,js,digest,checkout} from './locker-night.mjs';
import {world} from './tablet-watch-plan.mjs';
import {crossing,room} from './first-repair-plan.mjs';

const eq=assert.deepEqual;
const down=k=>['keydown',k],up=k=>['keyup',k],look=(x,y=0)=>['mousemove',x,y];
const W='KeyW',S='KeyS',fast='ShiftLeft',bend=[down('KeyC'),up('KeyC')];
export const query={mode:'live',tier:'quest',seed:1};
export const stops=[
  [0,'start'],[2,'desk',0,[look(15),down(fast),down(W)]],
  [6,'intoCourt',1],[9,'approach',1,[look(0,-130)]],
  [12,'pedestal',1,[up(W),down(S)]],
  [13,'clear',0,[up(S),look(714,130),down(W)]],
  [15,'beside',1],[17,'turnWest',0,[look(-714)]],[20,'bronze',1],
  [23,'turnNorth',0,[look(714)]],[24,'arch',1],[28,'intoArmour',1],[31,'horse',1,[look(0,-120)]],
  [34,'contact',1],[35,'press',0,[up(W),down(S)]],
  [37,'back',0,[up(S),up(fast),...bend]],[38,'crouched',1],
  [39,'leave',0,[...bend,down(S),down(fast),look(0,120)]],
  [44,'archBack',1],[47,'slow',0,[up(S),up(fast)]],[48,'pause',0,[down(S)]],
  [49,'turnEast',0,[up(S),look(714),down(W),down(fast)]],
  [55,'turnSouth',0,[look(714)]],[59,'pass',0,[look(-714)]],
  [63,'officeDoor',1],[67,'stop',0,[up(W),up(fast),look(-1428)]],[68,'home',1]
].map(([rule,name,photo=0,events=[]])=>({rule,name,photo:!!photo,events,body:atBody(rule)}));

// Read in both processes. At alpha=0 the actual camera sees the previous
// step's feet; at a hold the new position can differ by a full running step.
export function sample(s){
  const b=s.body.state,n=s.night;
  return {pose:[b.steps,b.x,b.z,b.yaw,b.pitch,b.phase,b.pace,b.tablet,b.torch,b.crouch,b.eye],
    drawn:s.body.view(0,0).pos,rule:n.step,time:n.t,room:s.state().player.room,
    awake:n.C.filter(c=>c.awake).map(c=>c.id),prompt:b.prompt};
}

export function predict(data){
  const {map,nav,rules,sight,free,sim,makeBody,makeKeyboardMouse,openSession}=data;
  const body=makeBody({map,nav,rules,sight,free}),b=body.state,hooks={};
  const canvas={requestPointerLock(){},addEventListener(){}};
  const beats=[],frames=[],path=[],doors=[],collisions=[];
  let metres=0;
  assert(!('document' in globalThis)&&!('addEventListener' in globalThis));
  try{
    globalThis.addEventListener=(type,fn)=>(hooks[type]??=[]).push(fn);
    globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
    const source=makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,
      turn:()=>rules.stage.hide.turn,lightOff:()=>rules.stage.hide.lightOff,seconds:()=>rules.player.hideEnter}});
    const s=openSession({map,nav,rules,sim,seed:query.seed,source,body});
    s.onStep((sounds,events)=>beats.push({...sample(s),sounds,events}));
    let index=0;
    for(const stop of stops){
      while(b.steps<stop.body&&!s.over){
        const from=[b.x,b.z],old=b.steps;s.step();const to=[b.x,b.z];
        assert(b.steps===old+1&&b.phase==='free'&&body.ok(...to));
        const travel=Math.hypot(b.x-from[0],b.z-from[1]);
        const speed=old>=atBody(2)&&old<atBody(37)||old>=atBody(39)&&old<atBody(47)||
          old>=atBody(49)&&old<atBody(67)?rules.player.run:
          old>=atBody(48)&&old<atBody(49)?rules.player.walk:0;
        const r=room(map,...to);
        if(Math.abs(travel-speed/60)>1e-8){
          const pedestal=old<atBody(12),axis=pedestal?0:1;
          const name=pedestal?'plinth4':'horse',f=map.furn.find(q=>q.id===name);
          assert(speed===rules.player.run&&r===f.room&&from[axis]===to[axis]&&travel<1e-4);
          assert(pedestal?b.x>f.x1&&b.x<f.x1+.5&&b.z>=f.y0&&b.z<=f.y1:
            b.z>f.y1&&b.z<f.y1+.5&&b.x>=f.x0&&b.x<=f.x1);
          const ahead=to.slice();ahead[axis]-=speed/60;assert(!body.ok(...ahead));
          if(collisions.at(-1)?.name!==name)collisions.push({name,from:old+1,steps:0,tangent:0});
          const c=collisions.at(-1);eq(c.from+c.steps,old+1);c.steps++;c.tangent+=travel;
        }
        const d=crossing(map,from,to,rules.hand.body);
        if(d)doors.push({body:b.steps,...d});
        path.push([b.steps,...to,b.eye,b.yaw,b.pitch,b.pace,r]);metres+=travel;
      }
      assert(!s.over);eq([b.steps,s.night.step],[stop.body,stop.rule]);
      const at=sample(s);frames.push(at);
      for(const [type,v,y] of stop.events){
        assert(hooks[type]?.length);
        for(const fn of hooks[type])fn(type==='mousemove'?{movementX:v,movementY:y,buttons:0}:
          {code:v,repeat:false,preventDefault(){}});
      }
      index++;
    }
    eq(index,stops.length);
    const head={game,js,stops:digest(stops),path:digest(path),beats:digest(beats),frames:digest(frames),
      doors,collisions,metres:+metres.toFixed(6),endFromDesk:Math.hypot(b.x-map.start.x,b.z-map.start.y)};
    return {head,beats,frames};
  }finally{delete globalThis.document;delete globalThis.addEventListener;}
}

export function limits({head,frames}){
  const by=name=>frames[stops.findIndex(s=>s.name===name)].pose;
  eq(head.doors.map(d=>d.door),['D20','D15','D15','D20']);
  eq(head.collisions.map(c=>[c.name,c.from+c.steps-1]),[['plinth4',atBody(12)],['horse',atBody(35)]]);
  assert(head.endFromDesk<.4&&frames.at(-1).room==='office'&&frames.every(f=>!f.awake.length));
  assert(by('crouched')[10]<1.02&&by('home')[10]>1.61);
  for(const [a,b,len] of [['pedestal','clear',1],['press','back',2],['slow','pause',0],['stop','home',0]]){
    const p=by(a),q=by(b);assert(Math.abs(Math.hypot(q[1]-p[1],q[2]-p[2])-len)<1e-8);
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const site=checkout(process.argv[2]),plan=predict(await world(site));
  for(const [i,f] of plan.frames.entries()){
    console.log(stops[i].name,f.rule,f.room,f.pose.slice(1,5).map(v=>+v.toFixed(4)),f.pose[6],f.pose[10],f.prompt);
  }
  console.log(JSON.stringify(plan.head));limits(plan);site.clean();
}
