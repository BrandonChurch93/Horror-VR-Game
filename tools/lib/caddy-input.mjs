// R746. Only a programme for the two gamepads and the headset. No reads
// from a live night; the same samples can be replayed with the model off.
import assert from 'node:assert/strict';
import * as T from 'three';
import {pair,offset} from './caddy-route.mjs';
import {hz,active,rules} from './listener-walk.mjs';

const rest=pair.cart[86],q=(pitch,yaw)=>new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
const right=-Math.PI/2,tilt=.42;
export function journey({fallen=false,hold=false,rush=false,direct=false}={}){
  assert(!(hold&&rush));
  const rows=structuredClone(pair.cart.slice(0,87)),marks={};
  let steps=rows.slice(2).reduce((s,r)=>s+r.n,0);
  assert.equal(steps,870);assert.equal(hz,60);
  // Floor-space grip, not ray. The fixture's controller places the
  // grip behind and below the ray, relative to its own orientation.
  const pose=(pad,at,r)=>{
    pad.rot=r.toArray();
    pad.pos=new T.Vector3(...at).sub(new T.Vector3(...offset).applyQuaternion(r)).toArray();
  };
  const mark=k=>marks[k]={row:rows.length-1,step:steps};
  const shift=fallen?rules.player.walk/hz:0;
  // Fixed rehearsal marks in metres (not read back from the tested
  // object). Same local grip from both hands. Controller rolls with
  // the horizontal handle before it straightens over the cart.
  const side=new T.Quaternion().setFromEuler(new T.Euler(0,10.4,Math.PI/2));
  const vertical=new T.Quaternion();
  const approach=[.084148-shift,.8298,-.824174];
  let wrist=null;
  let finger=0,yaw=0,pitch=0,height=rest.head[1],grip=[-.204,.984,-.0504];
  function add(n,x=0,z=0){
    assert(Number.isInteger(n)&&n>0);
    const row=structuredClone(rest);row.n=n;
    row.head=[0,height,0,...q(pitch,yaw).toArray()];
    pose(row.left,grip,wrist??q(0,yaw));row.left.buttons[1]=finger;
    const light=new T.Vector3(.29,-.33,-.31).applyQuaternion(q(0,yaw));
    light.y+=height;
    pose(row.right,light.toArray(),q(pitch,yaw+.16));
    row.left.axes[2]=x;row.left.axes[3]=z;
    rows.push(row);steps+=n;
  }
  function pause(n){while(n>0){const k=Math.min(n,30);add(k);n-=k;}}
  function move(n,g,y=yaw,p=pitch,h=height,roll=''){
    const prev=grip,Y=yaw,P=pitch,H=height;
    for(let j=1;j<=n;j++){
      const f=T.MathUtils.smoothstep(j/n,0,1);
      grip=prev.map((v,i)=>v+f*(g[i]-v));
      yaw=Y+f*(y-Y);pitch=P+f*(p-P);height=H+f*(h-H);
      if(roll==='take')wrist=vertical.clone().slerp(side,f);
      if(roll==='lift')wrist=side.clone().slerp(vertical,T.MathUtils.smoothstep(grip[1],.9,1.34));
      add(1);
    }
  }
  mark('arrive');
  // A single walking step brushes the cart. The control stays put. Both
  // are stationary for the next rule tick. No fast-forward of that tick.
  add(1,fallen?.85:0);add(15);mark('parked');
  pause(active-3*hz-steps);
  // Close the glove too far away, then let go and reach for the handle.
  finger=1;add(4);mark('miss');finger=0;add(5);
  const gripAt=fallen?approach:[0,1.3,-.70];
  if(direct)move(30,gripAt,0,fallen?-.55:-.6,fallen?1.28:1.7,fallen?'take':'');
  else{
    // Come in over the carrier, not straight through a nozzle. On
    // the toppled cart the grip runs nearly along the corridor wall.
    const end=new T.Vector3(0,.155,0).applyQuaternion(fallen?side:vertical).add(new T.Vector3(...gripAt));
    if(fallen){
      move(14,[end.x,1.24,end.z],0,-.55,1.32,'take');
      move(9,end.toArray(),0,-.55,1.28);
      move(7,gripAt);
    }else{
      move(19,end.toArray(),0,-.6,1.7);
      move(11,gripAt);
    }
  }
  mark('reach');
  finger=1;add(1);mark('take');add(5);
  move(24,[-shift,1.4,-.66],0,-.6,1.7,fallen?'lift':'');wrist=null;mark('lift');
  move(17,[-.185,1.39,-.37]);mark('clear');
  // Bring the caddy off the cart before turning. Walk the middle of
  // the lane, east. Left stick throughout, whichever hand holds it.
  for(let j=0;j<36;j++)add(1,0,tilt);
  move(36,[.31,1.32,-.12],right,-.36);
  for(let j=0;j<60;j++)add(1,0,-tilt);
  add(1);mark('carry');
  move(14,[-.22,1.03,-.105],right,-.2);
  const travel=6,rise=1.8;
  const start=.56-8*travel/hz,low=1.42-8*rise/hz;
  move(8,[start,low,-.105]);mark('back');
  // Individual samples for the full swing window. The two tapes first
  // differ at this last grip button: the other hand, gaze, release point
  // and all controller motion stay identical.
  for(let j=1;j<=8;j++){
    grip=[start+j*travel/hz,low+j*rise/hz,-.105];
    if(j===8&&!hold)finger=0;
    add(1);if(j===7)mark('last');
  }
  mark('release');
  move(16,[.37,1.07,-.105],right,-.25);mark('arc');
  for(let j=0;j<40;j++)add(1);
  mark('floor');
  // Only the left stick differs in the impatient version. On the
  // other two paths look east, stationary, through the whole search.
  for(let j=0;j<120;j++){
    add(1,0,rush?-.9:0);
    if(rush&&j===0)rows.at(-1).left.buttons[3]=1;
    if(j===14)mark('turn');
    if(j===44)mark('meet');
    if(j===72)mark('pass');
  }
  if(rush)return {rows,marks};
  pause(14*hz);mark('quiet');
  if(!hold){
    for(let j=0;j<252;j++)add(1,0,-tilt);
    add(2);mark('near');
    if(direct)move(42,[.56,.30,-.105],right,-.9,.91);
    else{
      move(28,[.56,.52,-.105],right,-.9,1.03);
      move(14,[.56,.30,-.105],right,-.9,.91);
    }
    mark('open');
    finger=1;add(1);mark('again');add(5);
    move(42,[.37,1.35,-.105],right,-.6,1.70);mark('retaken');
  }
  return {rows,marks};
}
