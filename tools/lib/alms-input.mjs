// R764. From the game's title to the donation tray, then east to the
// cloakroom. Only headset, grips, sticks and buttons go in. No reads
// of the body or the patrol, not even to choose when to stop moving.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,pathTo,rules,nav} from './listener-walk.mjs';
import {pair,tape} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
const Q=(y,p=0)=>new T.Quaternion().setFromEuler(new T.Euler(p,y,0,'YXZ'));
const half=Math.PI/2;
export const origin=[26.2,34.5],height=.3377;
const way=nav.hides[20],item=nav.noise[28];
const walk=pathTo(origin),off=V(...tape.offset);
eq([hz,per,rules.player.sneak,rules.player.walk,rules.player.run,XR.stick.walkAt,XR.way.pull],
  [60,15,1,2,4,.7,.2]);
eq([walk.arrive,way.code,way.ex,way.ey,item.code,item.x,item.y],[201,'H21',32.4,35.85,'N29',25.5,34.5]);

export function visit({release=3120,hold=false,drop=false,burst=24,pace='sneak',wait=0,high=false,
                       degrees=15,reach=.215}={}){
  // First trigger starts the night. Two smooth stick samples bring
  // the rig from the office start bearing to north.
  const rows=structuredClone(pair.tins.slice(0,6)),base=rows[3];
  let step=rows.slice(2).reduce((n,r)=>n+r.n,0),yaw=0,pitch=0,eye=base.head[1];
  let closed=false,trigger=false;
  const grip=V(...base.left.pos).add(off),mark={};
  const hit=name=>mark[name]=step;
  function pose(side,pos,q){
    side.rot=q.toArray();side.pos=pos.clone().sub(off.clone().applyQuaternion(q)).toArray();
  }
  function add(n=1,x=0,z=0,click=false){
    assert(Number.isSafeInteger(n)&&n>0&&n<=30);
    const row=structuredClone(base);row.n=n;
    row.head=[0,eye,0,...Q(yaw,pitch).toArray()];
    pose(row.left,grip,Q(yaw));
    const lamp=V(.31,eye-.34,-.31).applyQuaternion(Q(yaw));
    pose(row.right,lamp,Q(yaw+.2,pitch));
    row.left.buttons[1]=+closed;row.left.buttons[0]=+trigger;
    row.left.axes[2]=x;row.left.axes[3]=z;row.left.buttons[3]=+click;
    rows.push(row);step+=n;
  }
  function still(n){
    assert(Number.isSafeInteger(n)&&n>=0);
    while(n){const k=Math.min(n,30);add(k);n-=k;}
  }
  function blend(n,to,a=yaw,b=pitch,h=eye){
    const from=grip.clone(),u=yaw,v=pitch,t=eye;
    for(let j=1;j<=n;j++){
      const k=T.MathUtils.smoothstep(j/n,0,1);
      yaw=u+(a-u)*k;pitch=v+(b-v)*k;eye=t+(h-t)*k;
      grip.lerpVectors(from,to,k);add();
    }
  }
  for(const [a,b,x,z] of walk.moves)for(let j=a;j<b;j++)add(1,.9*x,.9*z);
  hit('stand');eq(step,264);
  // Head lowers with the free hand. The taller pickup is a control
  // for the existing horizontal reach test, not a new reach rule.
  const knee=high?base.head[1]:.99;
  blend(48,V(-.7,high?.985:height,0),half,-.86,knee);hit('ready');
  still(2);closed=true;add();hit('take');
  blend(36,V(-.24,1.18,-.4),0,-.53,base.head[1]);hit('lift');
  if(drop){
    still(12);closed=false;add();hit('release');
    blend(15,V(-.39,1.18,-.22),.49,-.96);still(17);hit('rest');
    blend(44,V(-.24,height,-.4),.49,-1.07,.99);hit('back');
    still(2);closed=true;add();hit('again');
    blend(32,V(-.21,1.04,-.42),.49,-.71,base.head[1]);hit('end');
    return {rows,mark};
  }
  still(release-step-35);
  // Throw just right of the ticket desk, without turning the eyes or
  // the stick. Retain the original north throw as a clipping control.
  const sweep=Q(-degrees*Math.PI/180);
  blend(30,V(-.12,1.09,-.13).applyQuaternion(sweep),0,-.32);hit('wind');
  for(let j=1;j<=5;j++){
    grip.set(-.12,1.09+j*.01,-.13-j*.09).applyQuaternion(sweep);
    if(j===5)closed=hold;
    add();
  }
  eq(step,release);hit('release');
  // Look along the path of the swing while running to the right.
  // End a sprint by centring the stick, not by changing its tilt.
  // East first, then south. Subtract the full sprint from the walk.
  assert(Number.isInteger(burst)&&burst>=0&&burst<=93);
  const m=(way.ex-origin[0])*hz-4*burst,n=(way.ey-origin[1])*hz;
  const stride=rules.player[pace],a=Math.round(m/stride),b=Math.floor((n+1e-6)/stride);
  assert(Math.abs(m-a*stride)<1e-6&&Math.abs(n-b*stride-(pace==='sneak'?0:1))<1e-6);
  const stop=pace!=='run'&&burst&&a?1:0;
  const start=grip.clone(),until=wait+burst+a+b+stop;
  assert(['run','walk','sneak'].includes(pace));
  for(let j=0;j<until;j++){
    const t=j-wait,s=t-burst-stop;
    if(t===0)hit('go');
    if(t===burst)hit('brake');
    const run=t>=0&&(t<burst||pace==='run'),pause=t<0||(!run&&s<0);
    const east=t<burst||s<a;
    if(!east&&s===a)hit('corner');
    // Strafe with the eyes on the north aisle until the final turn.
    const u=T.MathUtils.smoothstep(j,0,36);
    pitch=-.32+.1*u;
    grip.lerpVectors(start,V(-.18,1.08,-.375),u);
    const mag=pause?0:(!run&&pace==='sneak'?.44:.9);
    add(1,east?mag:0,east?0:mag,run&&t===0);
  }
  if(pace!=='sneak'){add();add(1,0,.44);}
  hit('stop');
  const edge=V(33.04-way.ex,XR.way.high,35.595-way.ey);
  blend(30,edge,-half+.25,-.62);hit('edge');
  closed=true;trigger=true;add();hit('pinch');
  blend(12,edge.clone().add(V(0,0,reach)));hit('slide');
  trigger=false;closed=hold;add();
  blend(23,V(.32,1.1,-.21),-half+.25,-.29);still(300);hit('end');
  return {rows,mark};
}
