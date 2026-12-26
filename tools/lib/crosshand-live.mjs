// R731. Choose a working hand BEFORE the title. Generate the entire
// physical input tape before play. Neither game state nor recorded rig
// positions are inputs. The R729 left-hand visits are immutable controls.
// node tools/lib/crosshand-live.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Quaternion,Vector3} from 'three';
import {mat4} from 'gl-matrix';
import {metaQuestTouchPlus as kit} from 'iwer/lib/device/configs/controller/meta.js';
import {XR} from '../../src/xr/numbers.js';
import {schedule as prior} from './rush-live.mjs';
import {order,ends} from './clasp-live.mjs';
import {bar} from './effigy-route.mjs';
import {map,rules,hz,per,hash,sha} from './listener-walk.mjs';
export {order,ends};

const eq=assert.deepStrictEqual,f=Math.fround;
const original={
  run:['65527cf25633fbf6a1401f8524bec9b9af25f27ddc27b0d402cfe8ba1753ff73',
       'fc96616bdb71b06fc3c78898a0599ed369cf36b12136641e16e69837cf8da764'],
  sneak:['af2c4bc20ec4444547f5ac7189f215eb3bf6648aeeb248e9af0d09d37e9e2d9e',
         'ec2bb76ae49c75cdf61140a85f0f4eb0705207e2c354000ab12b5edc98ca6e89'],
  beam:['f052bf354e5c0c67e8b70f6997a67ce961d539a458ad2b603ff6f6f55c5c9736',
        '2d046f32a1ead183601da951ff3e43ffe8053c0da24fc81335e39d338b0ba7f4']
};
const offset=side=>new Float32Array(kit.layout[side].gripOffsetMatrix);
const ray=h=>mat4.fromRotationTranslation(mat4.create(),h.rot,h.pos);
export const grip=(h,side)=>Array.from(mat4.multiply(mat4.create(),ray(h),offset(side)).slice(12,15));
const unpack=a=>a.flatMap(({n,...v})=>Array(n||1).fill([n===0,v]));
const locker=map.hides[5],lid=map.hides[16],caseJob=map.jobs.find(j=>j.code==='J7');
const span=XR.way.aside,inside=XR.way.inside.aside;
eq([locker.code,lid.code,bar,hz,per,span,inside,kit.profileId],
  ['H6','H17',[46.8,1.05,28.8],60,15,.18,.15,'meta-quest-touch-plus']);

// These are the planned stops of the two straight stick legs. At the
// locker, map X is local X. After the two turns at the case, map X is
// local Z. The grip on the lid is on the centre line, not the edge.
function centres(p){
  const {x,y}=caseJob,dx=lid.ex-x,dz=lid.ey-y,len=Math.hypot(dx,dz);
  const rate=rules.player[p.pace]/hz,count=p.end-p.labels['H17-move']+1;
  eq(count,Math.round(len/rate));
  return {locker:locker.ex-p.opts.stand[0],lid:bar[0]-(x+count*rate*(dx/len))};
}
const clamp=v=>Math.max(0,Math.min(v,1));
const ramp=(k,a,b,c,d)=>clamp(Math.min((k-a)/(b-a),(d-k)/(d-c)));

function rightPose(h,k,p,centre){
  const l=p.labels,g=grip(h,'left'),target=new Vector3(...g);
  let rot=new Quaternion(...h.rot);
  // Entry under the van is at a fixed room fitting. Inside that van
  // and the Staff locker, the player's push edge changes sides. Carry
  // the open hand out and back over the original reach intervals.
  const under=ramp(k,l.away,l.edge,l.open,l.levelOut);
  const push=ramp(k,l.lingerH6,l.insideBar,l.beginExit,l.barDown);
  target.x+=2*inside*(under+push);
  // The outside Staff locker has a handed, off-centre leaf. Reflect
  // the actual arc, not just the point where the glove first closes.
  const take=ramp(k,l.stopH6,l.readyH6,l.unclaspH6,l.lowH6);
  if(take>0){
    const rest=-.2;
    target.x=2*centre.locker-g[0]+2*(rest-centre.locker)*(1-take);
  }
  if(k>p.end-45){
    // Height is the linear blend already present in clasp-route. Using
    // it here keeps a split, repeated display at exactly the same pose.
    const u=k>=p.end?1:clamp((1.12-g[1])/(1.12-bar[1]));
    target.z+=2*u*(centre.lid-g[2]);
    const mirror=new Matrix4().makeScale(1,1,-1).multiply(new Matrix4().fromArray(ray(h)))
      .multiply(new Matrix4().makeScale(-1,1,1));
    const turned=new Quaternion().setFromRotationMatrix(mirror).normalize();
    rot=u===1?turned:rot.normalize().slerp(turned,u);
  }
  // The J9 cupboard and plug, J2 receiver and J7 door and key do NOT
  // move across the room. Solve the physical ray that puts the right
  // grip on the same piece, including throughout the wrist rotation.
  const off=new Vector3().fromArray(offset('right'),12).applyQuaternion(rot);
  const pos=target.clone().sub(off).toArray().map(f),q={pos,rot:rot.toArray().map(f)};
  assert(target.distanceTo(new Vector3(...grip(q,'right')))<1e-6);
  return q;
}
function replaceHands(a,k,p,centre){
  // Locomotion and stick presses are physical. The flashlight trigger,
  // working grip and tablet are roles. Preserve the complete lamp ray.
  const b=structuredClone(a);
  for(const [side,role] of [['left','right'],['right','left']]){
    b[side]=structuredClone(a[role]);
    b[side].axes=a[side].axes.slice();
    b[side].buttons[3]=a[side].buttons[3];
  }
  Object.assign(b.right,rightPose(a.left,k,p,centre));
  return b;
}

// The extra frame is after the Listener has already caught the player.
// Split a still, released hold without adding a tick or changing a pose.
function endings(p){
  const ages=p.ages.slice(),marks=p.marks.slice(),extra=structuredClone(p.extra);
  if(p.mode==='run'){
    const i=ages.indexOf(22),r=extra[i],when=19;
    eq([ages[i-1],r.n,ages[i]],[12,10,22]);
    eq({...r,n:1},{...extra[i-1],n:1});
    for(const h of [r.left,r.right])assert(!h.buttons.some(Boolean)&&!h.axes.some(Boolean));
    extra.splice(i,1,{...structuredClone(r),n:when-ages[i-1]},{...r,n:ages[i]-when});
    marks.splice(marks.length-ages.length+i,0,p.last);
    ages.splice(i,0,when);
    for(const t of [7,10,19,84,85])assert(ages.includes(t));
  }
  eq(unpack(extra),unpack(p.extra));
  return {ages,marks,extra};
}

export function payload(code){
  const j=code.indexOf('({"rows":');
  assert(j>0&&code.endsWith(')'));
  const driver=code.slice(0,j),args=JSON.parse(code.slice(j+1,-1));
  eq(code,driver+'('+JSON.stringify(args)+')');
  return {driver,args};
}
function make(p,hand){
  const {mode,timeline}=p,{driver,args}=payload(p.code);
  eq([p.program,p.commands],original[mode]);
  eq([sha(p.code),hash([...p.rows,...p.extra]),p.hand,p.query,p.last],
    [p.program,p.commands,'left',{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},ends[mode].last]);
  eq([hash(args.rows),hash(args.after),args.marks],[hash(p.rows),hash(p.extra),p.marks.slice(0,-p.extra.length)]);
  const {ages,marks,extra}=endings(p),change=hand==='right',centre=centres(p);
  const rows=change?p.rows.map((a,i)=>replaceHands(a,timeline[i].k,p,centre)):structuredClone(p.rows);
  const after=change?extra.map(a=>replaceHands(a,p.last,p,centre)):extra;
  const light=change?'left':'right',query={...p.query,xrlight:light};
  const check='r.light==="right"';
  eq(driver.split(check).length,2);
  const body=driver.replace(check,'r.light==='+JSON.stringify(light));
  const code=body+'('+JSON.stringify({...args,rows,after})+')';
  new Function('return '+code); // compile the visit, do not execute it
  const program=sha(code),commands=hash([...rows,...after]);
  if(!change&&mode!=='run')eq([program,commands],[p.program,p.commands]);
  return {...p,query,hand,rows,extra:after,code,marks,ages,commands,program};
}
export function schedule(mode,hand){
  assert(order.includes(mode)&&['left','right'].includes(hand));
  return make(prior(mode),hand);
}
export function pair(mode){
  const p=prior(mode);
  return {left:make(p,'left'),right:make(p,'right')};
}

// Independently read the arguments that will actually go into IWER.
// Selection is in the page URL, never an option setter during play.
export function inputs({left:a,right:b}){
  const x=payload(a.code),y=payload(b.code);
  eq([a.mode,a.hand,a.query.xrlight,b.hand,b.query.xrlight],[b.mode,'left','right','right','left']);
  eq(x.driver,y.driver.replace('r.light==="left"','r.light==="right"'));
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut|readOptions)\(/.test(y.driver));
  eq([x.args.marks,a.marks,a.ages,a.timeline],[y.args.marks,b.marks,b.ages,b.timeline]);
  const lists=[];
  for(const [p,{args}] of [[a,x],[b,y]]){
    const all=[...args.rows,...args.after],side=p.hand,lamp=p.query.xrlight;
    eq([hash(args.rows),hash(args.after),hash(all),sha(p.code)],[hash(p.rows),hash(p.extra),p.commands,p.program]);
    eq(args.marks,p.marks.slice(0,-args.after.length));
    eq(p.timeline.at(-1).k,p.last);
    eq(args.rows.slice(0,4).map(r=>[r.n,r[lamp].buttons[0]]),[[0,0],[hz,0],[0,1],[1,0]]);
    const last=args.rows.at(-1),tail=args.after;
    let age=0;
    for(const [i,r] of tail.entries()){
      age+=r.n;eq(age,p.ages[i]);
      eq(r.head,last.head);
      for(const s of [side,lamp]){
        eq([r[s].pos,r[s].rot,r[s].axes],[last[s].pos,last[s].rot,[null,null,0,0]]);
        eq(r[s].buttons,[+(i===tail.length-2&&s===side),0,0,0,0,0,0]);
      }
    }
    eq(tail.slice(-3).map(r=>r.n),[hz,0,per]);
    eq(p.marks.slice(-2),[0,per]);
    lists.push(all);
  }
  const [first,second]=lists;
  eq(first.length,second.length);
  const motion=[],beam=[],closed=[],tablet=[],clicks=[],trigger=[];
  for(const [i,r] of first.entries()){
    const s=second[i];
    eq([r.n,r.head,r.right.pos,r.right.rot],[s.n,s.head,s.left.pos,s.left.rot]);
    for(const [side,role] of [['left','right'],['right','left']]){
      eq(r[side].axes,s[side].axes);
      eq(r[side].buttons,s[role].buttons.map((v,j)=>j===3?s[side].buttons[j]:v));
    }
    motion.push([r.n,r.head,r.left.axes,r.right.axes,r.left.buttons[3],r.right.buttons[3]]);
    beam.push([r.right.pos,r.right.rot,r.right.buttons[0]]);
    if(i>=a.rows.length)continue;
    const k=a.timeline[i].k;
    if(r.left.buttons[1]&&!first[i-1]?.left.buttons[1])closed.push(k);
    if(r.left.buttons[4])tablet.push(k);
    if(r.left.buttons[3])clicks.push(k);
    if(r.right.buttons[0])trigger.push(k);
  }
  eq(closed,[3452,17717,18722,18814,21332,21898,34973,37771,37876,a.labels['H17-grasp']]);
  const describe=p=>({hand:p.hand,lamp:p.query.xrlight,commands:p.commands,program:p.program,
    phone:hash(p.rows.slice(0,553)),case:hash(p.rows.slice(0,958)),tail:hash(unpack(p.extra))});
  return {mode:a.mode,visits:[a,b].map(describe),packets:first.length,steps:a.last,
    marks:a.marks.length,ages:a.ages,motion:hash(motion),beam:hash(beam),closed,tablet,clicks,trigger};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const results=order.map(m=>inputs(pair(m)));
  console.log('Inputs',hash(results),JSON.stringify(results));
}
