// R690. An uninterrupted night, not a saved game. From the same stopped
// position, face east, clear the niches, go south and turn the corner
// round the glass cases. Stick packets are fixed before play begins.
import assert from 'node:assert/strict';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {route as original,append,trim,windows as earlier} from './crossing-route.mjs';
import {shift} from './tree-xr-device.mjs';
const eq=assert.deepStrictEqual;
export const from=7261,count=305;
export const prefix='202b9922d4841cbb75283f2bbe3d031b658c3f19c91240be967ca84a82d6503a';
export const start=[.8910133863985299,15.067483098597023];
export const tent=map.hides[11];
eq([tent.code,tent.kind,tent.ex,tent.ey,tent.x,tent.y,hz,per,XR.turn.smooth,XR.way.pull],
   ['H12','soft',12.5,28,14.6,28,60,15,90,.2]);
const mix=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v));
export function approach(pace,{wait=0,mm=201,hold=30*hz}={}){
  assert(['run','sneak','walk'].includes(pace));
  const base=original('clear');
  eq([base.seed,base.rows.length,base.timeline.at(-1).k,hash(base.rows)],[9,count,from,prefix]);
  eq(base.rows.at(-1).left.rot,[0,0,0,1]);
  const {send,now,finish,rest}=append(base);
  if(wait)send(wait,'lingerBox',{pitch:-25});
  for(let i=1;i<=5;i++)send(4,'',{stick:1,pitch:-25+i*5});
  send(hz-20,'faceTent',{stick:1});
  const speed=rules.player[pace],tilt=pace==='sneak'?.5:1;
  const stop=start.slice(),legs=[];
  for(const [axis,target,label] of [[0,2.1,'westAisle'],[1,tent.ey,'southCorner'],[0,tent.ex,'flap']]){
    const n=Math.round((target-stop[axis])*hz/speed),axes=axis?[tilt,0]:[0,-tilt];
    const first=!legs.length;
    if(first)send(1,'stride',{axes,click:pace==='run'});
    send(n-Number(first),label,{axes});
    stop[axis]+=n*speed/hz;legs.push(n);
  }
  send(1,'halt');
  // The controller reports a ray, not a grip. Subtract the Touch Plus
  // offset in rig space. At this bearing, left is north (negative z).
  const offset=shift('left');
  const pos=d=>[tent.ey-stop[1]-d/1000,XR.way.high,stop[0]-13].map((x,i)=>x-offset[i]);
  for(let i=1;i<=6;i++)send(4,i===6?'touchFlap':'',{pitch:-7*i,pos:mix(rest,pos(0),i/6)});
  for(const d of [0,20,40,60,80,100,120,140,160,180,199,201]){
    send(1,({0:'takeFlap',100:'middleFlap',199:'shortFlap',201:'drawFlap'})[d],
      {pitch:-42,pos:pos(Math.min(mm,d)),grab:true});
  }
  send(1,'openHand',{pitch:-42,pos:pos(mm)});
  for(let i=1;i<=6;i++)send(4,i===6?'handsDown':'',{pitch:-42+7*i,pos:mix(pos(mm),rest,i/6)});
  send(hold,'watchHall');
  return {...finish({motion:pace,legs,stop,mm,wait}),next:'H12',last:now()};
}

export const order=['run','sneak','short'];
export const checkAt=16216,contact=18226,stop=18421;
export const windows=[...earlier('clear'),[checkAt,checkAt+hz]];
export const landmarks={
  run:{arrival:7689,slide:7726,enter:7741,hidden:7816},
  sneak:{arrival:8794,slide:8831,enter:8836,hidden:8911}
};
export function route(mode){
  assert(order.includes(mode));
  const motion=mode==='sneak'?'sneak':'run',short=mode==='short',last=short?contact:stop;
  const p=approach(motion,{mm:short?199:201,hold:1});
  const {send,now,finish}=append(p),{slide,arrival,enter,hidden}=landmarks[motion];
  eq([p.labels.flap,p.labels.drawFlap],[arrival,slide]);
  send(checkAt-1-now(),'beforeCheck');
  send(1,'checkPhone',{x:true});
  send(20);send(20);send(hz-41,'phone');
  send(1,'dropTablet',{x:true});
  send(stop-now(),'endWatch');
  const {westAisle,southCorner}=p.labels;
  const marks=[5809,7034,from,westAisle,southCorner,arrival,slide-12,slide-11,slide-1,slide,
    enter,hidden,hidden+60,16171,16201,checkAt+hz-1,checkAt+hz+30,
    18196,18211,contact-1,contact,...short?[]:[18316,18346,stop]];
  const q=trim(finish(),last,marks);
  eq(hash(q.rows.slice(0,count)),prefix);
  eq(q.timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  eq(q.timeline.filter(t=>q.rows[t.i].left.buttons[4]).map(t=>t.k),windows.flat());
  for(const [a,b] of windows){
    const held=q.timeline.filter(t=>t.k>=a&&t.k<b);
    eq([held.length,held[0].k,held.at(-1).k],[4,a,b-1]);
    assert(held.slice(1).every(t=>q.rows[t.i].n>=rules.stage.feed.every));
    eq(held.filter(t=>marks.includes(t.k)).map(t=>t.k),[b-1]);
  }
  return {...q,mode,last,marks};
}

// The control holds at 199 mm for the last sample. The hand also
// returns from there. No other packet field may change up to contact.
export function isolate(){
  const run=route('run'),short=route('short'),quiet=route('sneak');
  eq(run.rows.slice(0,count),quiet.rows.slice(0,count));
  const changes=[];
  for(const [i,input] of short.rows.entries()){
    const copy=structuredClone(input),k=short.timeline[i].k;
    eq(k,run.timeline[i].k);
    const x=run.rows[i].left.pos[0];
    if(copy.left.pos[0]!==x){
      const d=copy.left.pos[0]-x;
      assert(d>0&&d<.002001);changes.push(k);copy.left.pos[0]=x;
    }
    eq(copy,run.rows[i],'unexpected control difference at '+k);
  }
  const {slide}=landmarks.run;
  // The entry picture at +15 subdivides the held +17 packet.
  eq(changes,[0,1,5,9,13,15,17,21].map(d=>slide+d));
  return changes;
}
