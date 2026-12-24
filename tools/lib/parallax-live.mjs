// R664. Four prerecorded *choices* after the same 1,212 inputs. No
// target tracking in the player, no pose writes or saved game. Keep the
// packet boundaries (even ones we do not photograph) identical to R662.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {init,driver} from './valve-glance-live.mjs';
import {schedule as baseline,ending} from './daybreak-live.mjs';
import {split,packets} from './daybreak-route.mjs';
import {secure} from './portico-after.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0;
export const clocks={hold:[41985,42091],sneak:[41730,41776],tomb:[41805,41926],near:[42840,42961]};
export const order=['probe',...Object.keys(clocks)];
const lead={hold:41941,sneak:41659,tomb:41698,near:42811};
export const sample='tomb:41073:41103:41149:41761:41806:41866:41925:41926';

export function turn(m,p){
  const rows=p.rows.map(a=>structuredClone(a)),line=p.timeline;
  eq([m,p.mode,line[packets-1].k,hash(rows.slice(0,packets))],[m,m,split,secure]);
  const before=hash(rows),look=m==='hold'?baseline('look'):null;
  const head=k=>look.rows[look.timeline.find(t=>t.k===Math.min(k,41179)).i].head;
  let moved=0,twist=0;
  for(const {k,i} of line.slice(packets)){
    const a=rows[i],L=a.left.axes,R=a.right.axes,was=R[2],n=a.n;
    const [x,z]=L.slice(2);
    assert(![...a.left.buttons,...a.right.buttons].some(Boolean));
    assert(k-n===line[i-1].k&&n>0);
    if(m==='hold'){
      // Level the headset as in the look control; take the shorter way
      // around with the right thumb. The resting hands never move.
      eq([x,z,was],[0,0,0]);
      a.head=head(k);
      if(k>41179&&k<=41269)R[2]=-1;
    }else if(m==='near'){
      if(k>42385&&k<=42430){
        eq([x,z,was],[0,0,0]);R[2]=1;
      }
    }else if(m==='tomb'&&k>41449){
      // Don't turn at the threshold. Strafe north, then back east,
      // instead of moving forwards, then right. Same travel and noise.
      R[2]=0;
      if(x||z){eq(was,0);L.splice(2,2,-z||0,x);}
    }else if(m==='sneak'&&k>41254){
      // A 45 degree headset turn while still stationary. Then the left
      // thumb stays on a diagonal. No last-second turn away at the wall.
      const angle=-Math.PI/4*Math.min(1,(k-41254)/45);
      const q=new Quaternion().setFromEuler(new Euler(0,angle,0,'YXZ'));
      q.multiply(new Quaternion(...a.head.slice(3))).normalize();
      a.head.splice(3,4,...q.toArray().map(f));
      if(k>41723)R[2]=0;
      if(x||z){
        assert(k>41299);eq([x,z,was],[0,f(-.55),0]);
        const d=f(z/Math.SQRT2);L.splice(2,2,d,d);
      }
    }
    if(L[2]!==x||L[3]!==z)moved+=n;
    if(was!==R[2]){eq([x,z],[0,0]);twist+=n;}
    assert(Math.abs(Math.hypot(x,z)-Math.hypot(...L.slice(2)))<1e-7);
    eq(a.head.slice(0,3),p.rows[i].head.slice(0,3));
  }
  eq([moved,twist],{hold:[0,90],sneak:[424,53],tomb:[402,75],near:[0,45]}[m]);
  eq(hash(p.rows),before);
  const continuation=hash(rows.slice(packets).flatMap(({n,...a})=>Array(n).fill(hash(a))));
  return {...p,rows,commands:hash(rows),continuation,parallax:true};
}

// Executed inside the observer, after the live exposure. Only the mesh
// layer masks of scenery are changed. Retain the actual lights, gloves,
// veil, other actors and overlays. Never use a stripped frame as play.
function omitScenery(find,check,undo,s){
  const initial=new Map(),counts={};
  for(const name of ['rooms','joined','greybox','props','night things']){
    const a=[...window.__motionScenes].map(scene=>scene.getObjectByName(name)).filter(Boolean);
    check(a.length<=1,'duplicate set '+name);
    counts[name]=0;
    if(!a.length)continue;
    find(name).traverse(o=>{
      if(!o.isMesh||initial.has(o))return;
      initial.set(o,o.layers.mask);counts[name]++;o.layers.set(31);
    });
  }
  undo.push(()=>{
    for(const [o,layer] of initial)o.layers.mask=layer;
    check([...initial].every(([o,v])=>o.layers.mask===v),'failed to restore scenery');
  });
  check(counts.rooms&&counts['night things']&&[...initial.keys()].every(o=>(o.layers.mask>>>0)===2**31),'incomplete mask');
  if(s.audit)check(JSON.stringify(counts)===JSON.stringify(s.audit.counts),'set changed');
  else s.audit={counts,meshes:initial.size};
  s.audit.reads=(s.audit.reads||0)+1;
}

export function schedule(mode,opts={}){
  assert(order.includes(mode));
  if(mode==='probe')return baseline(mode,opts);
  const original=baseline(mode),last=clocks[mode][1];
  eq(original.last,last);
  const select=original.marks.slice(0,-original.extra.length).filter(k=>k<=split||k>=lead[mode]);
  const marks=opts.marks??select;
  assert(marks.every(k=>select.includes(k)));eq(marks.slice(0,3),[41073,41103,split]);
  eq(marks.slice(-2),[last-1,last]);
  const a=ending(turn(mode,original),mode,marks,{...opts,marks});
  eq(a.timeline,original.timeline);eq(a.last,last);eq(a.enemy,0);
  let code=a.code;
  function once(from,to){eq(code.split(from).length,2,from);code=code.replace(from,()=>to);}
  once("if(s.head)list.push('pursuer');list.push('again');",
    "if(s.head)list.push('pursuer');if(r.phase==='night'&&step>41149)list.push('scenery','sceneryEnemy');list.push('again');");
  once("if(/enemy$/i.test(mode)){","if(mode!=='sceneryEnemy'&&/enemy$/i.test(mode)){");
  once("if(mode==='pursuer'){",`if(mode.startsWith('scenery')){
            check(r.phase==='night'&&r.game.phase==='free'&&!r.game.torch&&!draw.drawn&&s.actor===0,'unexpected free view');
            (${omitScenery.toString()})(find,check,undo,s);
          }
          if(mode==='pursuer'||mode==='sceneryEnemy'){`);
  once("check(count>0,'missing pursuer');",`check(count>0,'missing pursuer');
            if(mode==='pursuer')s.omitted=count;else check(count===s.omitted,'actor changed');`);
  once('save(mode,f,p,counter.read());',`
          if(step>41149&&r.phase==='night'){
            const pose=v=>JSON.stringify([v.head,v.rig,v.hide,v.veil,v.game.x,v.game.z,v.game.yaw,v.game.pitch]);
            check(pose(f.state)===pose(live.state)&&pose(p.state)===pose(live.state),'stopped pose moved '+mode);
          }
          save(mode,f,p,counter.read());`);
  once("check(stamp===JSON.stringify(G.night()),'night changed');",`
    if(s.audit)check(s.audit.reads===2&&frames[1].copy==='live'&&frames.at(-1).copy==='live'&&
      JSON.stringify(s.head)===JSON.stringify(X.headIn(0,eye,eye).map(ranges)),'live failed to return '+step);
    check(stamp===JSON.stringify(G.night()),'night changed');`);
  new Function('return '+code);
  return {...a,code,program:sha(code)};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const cases={};
  for(const m of order){
    const {query,eye,commands,code,program,marks,rows,last,caught,extra=[]}=managed(m);
    eq([query.seed,eye,commands,program],[1180,640,hash([...rows,...extra]),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.values(doc.cases);
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.last,p.packets,p.marks.join(','),p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),all.length,all.reduce((n,p)=>n+p.marks.length,0));
}
