// R787. Start at the title and cross D21 and D22 exactly as in R785.
// Change only the left stick on arrival. No body state or story readback.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,rules,hash} from './listener-walk.mjs';
import {bin,visit} from './bin-route.mjs';
import {XR} from '../../src/xr/numbers.js';
import {mm,near} from './stile-contact.mjs';

const eq=assert.deepStrictEqual;
export const lanes=['nickL','nickR','pressL','pressR','passL','passR','skirt','hook'];
export const rates=['sneak','walk','run'],starts=[3165,3166];
const tilt={sneak:.52,walk:.9,run:.9};
eq([hz,per,bin.x,bin.y,rules.hand.bump,rules.hand.body,XR.stick.dead,XR.stick.walkAt],
   [60,15,34.5,36.2,.45,.04,.15,.7]);
eq(rates.map(p=>rules.player[p]),[1,2,4]);
export const cases=pace=>starts.flatMap(t=>lanes.map(lane=>[lane,pace,t]));

export function plan(hand,lane,pace,at){
  assert(lanes.includes(lane)&&rates.includes(pace)&&starts.includes(at));
  const old=visit('early',hand),rows=[];
  let k=0;
  for(const [i,r] of old.rows.entries()){
    if(k>=3090)break;
    rows.push(r);if(i>=2)k+=r.n;
  }
  eq(k,old.marks.turn+hz);eq(k,3090);
  const base=rows.at(-1);
  eq([base.n,base.left.axes.slice(2),base.right.axes.slice(2),base.left.buttons[3]],[1,[0,0],[0,0],0]);
  const wide=lane==='hook'||lane==='skirt',nick=lane.startsWith('nick');
  const across=lane.startsWith('pass'),side=lane.endsWith('L')?-1:1;
  const offset=wide?15:3,depth=wide?.37:nick?.448:.446,v=rules.player[pace];
  // The two opposing oblique strides deliver an exact depth, with
  // neither component inside the physical controller's dead zone.
  const last=24/v,d=(1.2-depth-.4)*hz,plain=Math.floor(d)-1;
  const f=(d-plain)/2,h=Math.sqrt(1-f*f);
  const marks={start:k},points=[];
  let x=0,z=1.2;
  function add(n,dx=0,dz=0,speed='sneak'){
    assert(Number.isInteger(n)&&n>=0);
    if(dx||dz)near(Math.hypot(dx,dz),1);
    const a=dx*tilt[speed],b=dz*tilt[speed];
    for(const i of [a,b])assert(!i||Math.abs(i)>XR.stick.dead);
    for(let j=0;j<n;j++){
      const r=structuredClone(base);
      r.left.axes[2]=a;r.left.axes[3]=b;
      r.left.buttons[3]=Number(speed==='run');
      rows.push(r);k++;
      x+=dx*rules.player[speed]/hz;z+=dz*rules.player[speed]/hz;
      points.push([k,bin.x+x,bin.y+z,dx||dz?speed:'still']);
    }
  }
  add(at-k-offset-plain-2-last);marks.startSide=k;
  // At this width the west route passes within one centimetre of
  // the grid stop. Put the eastward half of the diagonal first.
  add(offset,side,0);marks.lane=k;
  add(1,h,-f);add(1,-h,-f);add(plain,0,-1);marks.approach=k;
  add(last,0,-1,pace);marks.edge=k;
  eq([k,mm(x),mm(z)],[at,wide?250:50*side,mm(depth)]);
  if(wide){
    add(52/v,0,-1,pace);marks.rear=k;
    eq([mm(x),mm(z)],[250,-496.667]);
    if(lane==='hook'){
      // Cut across the fall, stop on its far side and cut back.
      // The full-speed turn reverses one stride shy of the wall.
      const n=Math.floor(18/v);
      add(n,-1,0,pace);marks.turn=k;
      assert(x<0&&x>-.06);add(8);marks.back=k;
      add(n,1,0,pace);marks.return=k;
    }
    add(52/v,0,1,pace);
  }else if(across){
    add(60/v,0,-1,pace);marks.turn=k;near(z,depth-1);
    add(60/v,0,1,pace);marks.return=k;
  }
  add(last,0,1,pace);marks.out=k;
  near(z,depth+.4);near(x,offset*side/hz);
  add(Math.max(0,at+70-k));marks.end=k;
  const eligible=points.filter(([,x,z,mode])=>
    (mode==='run'||mode==='walk')&&Math.hypot(x-bin.x,z-bin.y)<=rules.hand.bump);
  const entry=eligible[0]?.[0]??null;
  const sound=entry===null?null:Math.ceil(entry/per)*per;
  eq(entry,pace==='sneak'||nick?null:at);
  assert(points.every(([,x,z])=>x>=bin.x-.050001&&Math.abs(z-bin.y)<=1.200001));
  return {hand,lane,pace,at,rows,marks,points,entry,sound};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const list=[];
  for(const pace of rates)for(const job of cases(pace)){
    const a=plan('left',...job),b=plan('right',...job);
    eq(a.points,b.points);eq(a.marks,b.marks);assert(hash(a.rows)!==hash(b.rows));
    const k=a.marks.start;
    eq(a.points.length,a.marks.end-k);eq(a.points[a.at-k-1][3],pace);
    list.push([job,a.marks,a.sound,hash(a.rows),hash(b.rows),hash(a.points)]);
  }
  console.log('Controls',hash(list),list.length,'matched pairs of input tapes');
}
