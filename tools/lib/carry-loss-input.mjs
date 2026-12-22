// R573. Controller readings only. No player, prop or enemy placement.
// The saved route includes entering VR and the actual start trigger.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {decode} from './dock-throw-replay.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
export const tape=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
const dock=decode(tape,'drop');
export const start=124;
export const eye=320,query={mode:'live',tier:'quest',seed:tape.seed,xrlight:'right',sound:0};
export const near=[-.20,1.38,.46],far=[-.22,1.50,.77],low=[-.22,.14,.48],home=[.16,1.46,.38];
export const lossKinds=['both','ray','grip','pad'];
// Same yaw and pitch convention as dock-throw-route.
export function angle(yaw,pitch){
  const a=yaw*Math.PI/360,b=pitch*Math.PI/360;
  return [Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b)].map(Math.fround);
}
export function prefix(side='left'){
  assert(['left','right'].includes(side));
  // Expanded repeats can share a row object. Clone each once before
  // swapping hands, not the container (which preserves such aliases).
  const rows=dock.slice(0,start).map(r=>structuredClone(r));
  eq(rows.slice(0,3).map(r=>r.n),[0,60,0]);
  eq(rows.slice(3).reduce((s,r)=>s+r.n,0),1080);
  eq(rows.slice(-2).map(r=>r.left.buttons[1]),[0,1]);
  if(side==='right')for(const r of rows){
    // Axes, stick clicks and the start trigger stay on their physical
    // controllers. Only the light and working poses and squeezes swap.
    for(const k of ['pos','rot'])[r.left[k],r.right[k]]=[r.right[k],r.left[k]];
    const [l,b]=[r.left.buttons.slice(),r.right.buttons.slice()];
    r.left.buttons=[...l];r.right.buttons=[...b];
    r.left.buttons[1]=b[1];r.right.buttons[1]=l[1];
  }
  return rows;
}
export function packet({side='left',n=1,loss=null,pos=near,yaw=180,pitch=-36,walk=0,turn=0,closed=true}={}){
  assert(!loss||lossKinds.includes(loss));
  const a=structuredClone(dock[124]),w=a.left;
  a.n=n;a.head.splice(3,4,...angle(yaw,pitch));
  w.pos=pos.map(Math.fround);w.buttons[1]=+closed;
  if(side==='right'){
    const old=a.left;a.left=a.right;a.right=old;
  }
  a.left.axes=[null,null,0,-walk];a.right.axes=[null,null,turn,0];
  if(loss)a.loss={kind:loss,side};
  return a;
}

export function plan(){
  const rows=prefix(),labels={119:'missed',122:'offer',123:'taken'};
  const add=(name,o)=>{labels[rows.length]=name;rows.push(packet(o));};
  add('raised',{n:12});
  add('miss',{loss:'both'});
  add('glance',{loss:'both',yaw:152,n:4});
  add('straight',{loss:'both',n:4});
  add('walk',{loss:'both',walk:1,n:6});
  add('turn',{loss:'both',turn:1,n:12});
  add('stop',{loss:'both'});
  add('back',{});
  add('steady',{n:10});
  add('gone',{loss:'pad',n:3});
  add('rejoin',{n:2});
  add('rest',{n:12});
  add('grip',{loss:'grip'});
  add('restored',{});
  add('ray',{loss:'ray'});
  add('again',{});
  add('away',{pos:far,n:12});
  add('lost',{pos:far,loss:'both',n:4});
  add('unseen',{pos:home,loss:'both',closed:false,n:4});
  add('open',{pos:home,closed:false});
  add('fall',{pos:home,closed:false,n:8});
  add('land',{pos:home,closed:false,n:45});
  const photos=['raised','miss','glance','turn','back','gone','grip','away','lost','open'];
  eq(new Set(Object.values(labels)).size,Object.keys(labels).length);
  for(const name of photos)assert(Object.values(labels).includes(name));
  return {rows,labels,photos,commands:hash(rows)};
}
