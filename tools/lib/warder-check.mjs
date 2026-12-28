// R794. Start each route at the title. Verify the actions submitted to
// the rules, not just the requested controller positions or the outcome.
// node tools/lib/warder-check.mjs lane|lamp|hands|switch
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {clearLine} from './backtrack-check.mjs';
import {distance} from './sally-route.mjs';
import {keys,faces} from './sally-input.mjs';
import {play} from './torchpass-play.mjs';
import {other} from './torchpass-input.mjs';
import {fixtures,seal} from './warder-room.mjs';
import {approach,anchor,door} from './warder-input.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const near=(x,y,why)=>assert(Math.abs(x-y)<1e-6,why+': '+x+' vs '+y);
const {listener:E,lamp:L,catchR}=rules;
const radius={run:E.hearRun,walk:E.hearWalk,sneak:E.hearSneak,still:0};
const alarm='Broken: Motion sensor (Armour hall)',clear='Nothing broken right now.';
const events=[[1800,'wake','listener'],[1800,'break','J3'],[3375,'hide','H23'],
  [3795,'unhide',null],[7485,'fixed','J3'],[9780,'hide','H10'],[16200,'wake','lamp'],
  [17115,'break','J6'],[17325,'unhide',null]];
const cautious={pause:12*hz,pace:'walk',turn:'back'};
// Input, new hunt, contact, pursuer, successful repair. Body observations
// of these rule changes come one step later. No search during a replay.
const cases={
  run:[{},17745,17940,'listener'],
  walk:[{pace:'walk'},18405,18510,'listener'],
  sneak:[{pace:'sneak'},19230,19275,'lamp'],
  burst:[{...cautious,hall:'run'},19500,19725,'listener'],
  turn:[cautious,20595,20850,'lamp',20535],
  panel:[{...cautious,turn:'panel'},20595,20850,'lamp',20535],
  miss:[{...cautious,enter:'miss'},20595,20850,'lamp'],
  off:[{...cautious,read:false},null,null,null,20535],
  later:[{pause:30*hz,pace:'sneak',turn:'back'},null,null,null,23250]
};
eq([hz,per,XR.fix.in,L.lampR,L.seeTablet,catchR,E.touch,E.memory,Object.values(radius)],
  [60,15,.006,4.5,14,1,.8,2.5,[20,9,2.5,0]]);
export function input(name,hand='right',action='same'){
  assert(Object.hasOwn(cases,name));
  return {...approach({...cases[name][0],hand,action}),name};
}
const actor=({node,tgt,budget,px,py,heardAt})=>({node,tgt,budget,px,py,heardAt});
const point=c=>[c.px,c.py];
const direct=(c,p)=>Math.hypot(c.px-p.px,c.py-p.py);
const accepts=t=>t.d/1000>=XR.fix.in;
const due=(t,k)=>accepts(t)&&k>=t.touch&&k<t.lift;

// Sample before and after a rule tick separately. A step can be heard
// at the entrance to a link and caught at its exit. The displayed actor
// is eased between poses and is NOT the point to use for either check.
function sense(s,p,old,k,a){
  const n=s.night,g=n.P,[statue,l,e]=n.C,[ol,oe]=old,h=s.inputs.at(-1);
  eq([n.t*hz,s.inputs.length,g.own,g.hidden,statue.awake,l.awake,e.awake],
    [k,k/per+1,true,-1,false,true,true]);
  eq([h.x,h.y,h.tablet,h.flash,h.sw,h.bumps,h.throws,h.lures,h.hide,h.leave],
    [...point(g),g.tablet,false,-1,[],[],[],-1,false]);
  eq(h.tablet,!!(p.read&&k>=p.next.up&&k<p.next.down));
  const paying=p.touches.find(t=>due(t,k));
  eq(h.fix,paying?1:-1,'work submitted at '+k);
  if(paying)a.pay.push([k,paying.i,n.jobs[1].prog]);
  for(const c of [l,e]){
    near(distance(c,g),c.dP,'link '+k);near(direct(c,g),c.eP,'straight '+k);
  }
  const d=direct(ol,g),line=clearLine(point(ol),point(g));
  const seen=line&&(d<=L.lampR||h.tablet&&d<=L.seeTablet);
  eq([l.sees,l.mode==='chase'],[seen,seen],'sight at '+k);
  if(seen)eq(l.last,g.node);
  const r=radius[h.pace],range=distance(oe,g);
  assert(Number.isFinite(r)&&!n.F.water&&!n.F.mask&&!n.F.haze&&!n.F.pa);
  eq(n.sounds,r?[{node:g.node,r,loud:h.pace==='run',byPlayer:true,hide:-1,what:h.pace,self:true}]:[]);
  const heard=!!r&&range<=r;
  eq([e.heardAt,e.heardHide],[heard?n.t:oe.heardAt,-1],'hearing at '+k);
  if(heard)a.heard.push([k,h.pace,round(range),r]);
  const byLight=seen&&l.eP<=catchR&&l.dP<=catchR+1.2;
  const fresh=['hunt','search'].includes(e.mode)&&n.t-e.heardAt<=E.memory;
  const byEar=fresh&&e.eP<=E.touch&&e.dP<=E.touch+1.2;
  const who=byLight?'lamp':byEar?'listener':null;
  eq(n.done?n.result.caughtBy:null,who,'contact at '+k);
  const values=[k,l.mode,e.mode,h.tablet,round(d),line,seen,round(l.eP),round(l.dP),
    h.pace,round(range),heard,round(e.eP),round(e.dP),who];
  if(!a.beats.length||a.beats.at(-1).slice(1,4).join()!==values.slice(1,4).join()||who)
    a.changes.push(values);
  a.beats.push(values);
}

// The GLB cap moves, but the fingertip depth is relative to its REST
// face. A press holds for 60 inputs, not four arbitrary contacts.
function checkPad(ctx,p,work){
  const {k,state:s,game,b,pool}=ctx,n=game.session.night,j=n.jobs[1],f=s.fix.pieces.J6;
  const t=p.touches.find(t=>k>=t.hover&&k<=t.lift),down=t&&due(t,k)?t.i:-1;
  const ticks=p.touches.filter(accepts).reduce((v,t)=>v+Math.max(0,Math.min(hz/per,Math.floor((k-t.touch)/per))),0);
  const paid=ticks*per/hz,done=paid===4,turn=done?-1:Math.floor(paid);
  eq([f.real,f.adopted,f.told,f.drawn,f.broken,f.turn,j.prog,n.F.strobe,f.pressed,f.use],
    [true,false,true,false,!done,turn,paid,!done,down,down!==-1],'key and progress at '+k);
  const signal=game.things.tellLight().tells.find(v=>v.code==='J6');
  const lamps=game.things.group.children.filter(o=>o.isPointLight&&o.distance===24&&o.color.getHexString()==='e8f0ff');
  const colour=done?'#30d060':n.t*2%1<.5?'#ff2a1a':'#400000';
  eq([signal.colour,signal.set,lamps.length,lamps[0].intensity],[colour,colour,1,!done&&n.t%1.2<.6?90:0]);
  eq(b.prompt,done||Math.sin(b.yaw)<.2?'':'Hold the ringed key: '+(turn+1)+' of 4 ('+(4-paid).toFixed(1)+' s)',k);
  eq(f.parts.length,4);
  for(const [i,a] of f.parts.entries()){
    const [x,y,z]=faces[i],u=a.value;
    eq([a.body,a.kind,a.measured,a.back,a.to,a.ring],[keys[i]+'@J6','button',true,true,(i+1)/4,i===turn]);
    near(u,-.002*a.local,'travel');assert(u>=-.002&&u<=0);
    const cap=pool.api.propBody(a.body).position.toArray();
    [x+u,y,z].forEach((v,d)=>{near(a.face[d],v,'face');near(cap[d],v-(d===0?.032:0),'cap');});
    if(i!==t?.i)continue;
    const mm=k<t.short||k===t.lift?-22:k===t.short?5:t.d;
    near(a.fromRest,mm/1000,'press depth');near(s.fix.hand.tip[0],x-mm/1000,'tip x');
    near(s.fix.hand.tip[1],y,'tip y');
    // The right-hand ray and grip differ slightly from the mirrored
    // left ones. Preserve that offset instead of re-centring the input.
    near(s.fix.hand.tip[2],z-(p.out==='right'?.00796:0),'tip z');
  }
  work.push([k,paid,turn,down,colour,lamps[0].intensity,...f.parts.map(a=>round(-1000*a.value))]);
}

function page(ctx,p,table){
  const {k,b,game}=ctx,t=game.tablet.words(),m=p.next;
  const inside=k>=17057&&k<17178,shown=p.read&&k>=m.up&&k<m.down;
  eq([!!t,b.tablet],[inside||shown,inside||shown],'tablet at '+k);
  if(!t)return;
  const cam=k<m.cam2?1:k<m.cam3?2:3,i=Math.floor((k-1)*360/(hz*rules.night));
  const clock=Math.floor(i/60)+':'+String(i%60).padStart(2,'0')+' AM';
  const line=game.session.night.jobs[1]?.fixedAt<0?alarm:clear;
  eq([b.phase,b.hidden,t.camera,t.clock,t.noPicture],[inside?'hidden':'free',inside?9:-1,cam,clock,null]);
  eq(t.lines,[clock+'    Camera '+cam+' of 9: '+map.cams[cam-1].name,line]);
  const last=table.at(-1);
  if(!last||last[1]!==cam||last[2]!==clock||last[3]!==line)table.push([k,cam,clock,line]);
}

export async function run(f,p,observe){
  const {name,hand,out,action,next:m,after:prev}=p,stock=action==='same';
  const [,hunt,end,who,fixed]=cases[name],reach=m.stop<(end??m.end);
  const steps=[],path=[],travel={},table=[],work=[],samples=[],nearest=[null,null],control=[],keysSeen=[];
  const a={beats:[],changes:[],heard:[],pay:[]},legs=p.legs.filter(l=>l.start>anchor);
  const marks=new Set([anchor,...Object.values(m),hunt,end,...[20595,20745,20790,20815,20835,20850]]);
  let old,last,leaf,metres=0,top=0,turn=0,reads=0;
  const r=await play(f[stock?'stock':'trial'],p,{each:({game,b,k})=>{
    const s=game.session,n=s.night;
    if(k===anchor||k>anchor&&k%per===1){
      if(old)sense(s,p,old,k-1,a);
      old=n.C.slice(1).map(actor);
    }
    if(k<anchor)return;
    const l=legs.find(l=>k>=l.start&&k<=l.end);
    eq([b.phase,b.hidden,b.pace,b.torch,b.holding,b.said],['free',-1,l?.speed??'still',false,-1,''],name+' '+k);
    if(last){
      const d=Math.hypot(b.x-last[0],b.z-last[1]);
      near(d,l?rules.player[l.speed]/hz:0,'stride '+k);metres+=d;top=Math.max(top,d);
      if(l)travel[b.pace]=(travel[b.pace]??0)+1;
      if(k>m.down)turn+=Math.atan2(Math.sin(last[2]-b.yaw),Math.cos(last[2]-b.yaw));
    }else{
      eq([k,round(b.x),round(b.z),n.jobs[1].prog,n.F.strobe],[anchor,43.95,11.65,0,true]);
      near(Math.sin(b.yaw),1,'heading');
    }
    last=[b.x,b.z,b.yaw];
    const cs=[1,2].map((i,j)=>{
      const v=s.creature(i,0),d=Math.hypot(b.x-v.x,b.z-v.z);
      if(!nearest[j]||d<nearest[j][0])nearest[j]=[d,k,v.mode,round(v.x),round(v.z)];
      return [v.mode,round(v.x),round(v.z),round(d)];
    });
    steps.push([k,b.pace,round(b.x),round(b.z),round(b.yaw),round(b.pitch)]);
    path.push(cs);
    if(marks.has(k))samples.push([...steps.at(-1),...cs]);
  },watch:ctx=>{
    const {k,phase,b,game,state:s,row}=ctx;
    if(phase==='night'&&k>=17057){
      eq([s.settings.light,s.settings.mirrored,s.settings.open],
        [other(out),out==='right'?[-1,-1]:[1,1],false]);
      if(k>=anchor)eq(s.veil.dark,0);
      page(ctx,p,table);
      if(b.tablet&&k>=anchor)reads++;
      if(k>anchor)control.push(row);
      if(!leaf&&k>=anchor&&b.z>=door.y-1e-7){
        const d=game.things.leaves().find(o=>o.code===door.code);
        eq([d.shown,d.x,d.push,d.degrees],[true,door.x,0,[180,180]]);
        near(b.x,door.x+.05,'door');assert(d.hinges[0]<b.x&&d.hinges[1]>b.x);
        leaf=[k,round(b.x),round(b.z),d.degrees];
      }
      if(k>=m.stop){
        checkPad(ctx,p,work);
        const t=p.touches.find(t=>t.touch===k);
        if(t)keysSeen.push([k,t.i,t.d,...s.fix.hand.tip.map(round)]);
      }
    }
    observe?.(ctx);
  }});
  eq([r.seed,r.assets,r.wait,r.drift,r.stop,steps.length],[19,seal,300,0,end?end+1:m.end,r.stop-anchor+1]);
  eq([prev.west,prev.stride,p.prefix.steps],[17505,17580,anchor]);
  eq(r.settings,stock?[]:[[3388,hand,1,1,'kept']]);
  eq(r.writes,stock?[]:[[3448,{light:hand}]]);
  eq(r.calls,[[3298,'H23','in'],[3739,'H23','out'],[9705,'H10','in'],[17275,'H10','out']]);
  eq(r.changes,[[3301,'entering'],[3376,'hidden'],[3751,'exiting'],[3796,'free'],
    [9706,'entering'],[9781,'hidden'],[17281,'exiting'],[17326,'free']]);
  eq(r.events,[...events,...fixed?[[fixed,'fixed','J6']]:[],...end?[[hunt,'hunt',who],[end,'caught',who]]:[]]);
  eq(r.jobs,[['J3',30,124.75,5],['J6',285.25,fixed?fixed/hz:-1,fixed?4:reach?3:0]]);
  eq(r.screens,[['title',0],['night',0],...end?[['caught',end+1],['title',end+1]]:[]]);
  eq(r.tail,end?[0,1,6,16,24,84,85,179].map(i=>[i,who==='lamp'?1:2,+(i>=85),i>=85]):[]);
  eq([r.heard,r.first?.[0]??null],[a.heard.length,who==='listener'?hunt:null]);
  eq(a.beats.length,Math.ceil((r.stop-anchor)/per));eq(a.beats.at(-1).at(-1),who??null);
  eq(table.slice(0,3),[[17057,1,'2:22 AM',clear],[17116,1,'2:22 AM',alarm],[17161,1,'2:23 AM',alarm]]);
  eq(reads,reach&&p.read?151:0);
  if(reads){
    const pages=table.slice(3);
    eq([...new Set(pages.map(t=>t[1]))],[1,2,3]);
    eq([...new Set(pages.map(t=>t[3]))],[fixed?clear:alarm]);
    eq([pages[0][0],pages.find(t=>t[1]===2)[0],pages.find(t=>t[1]===3)[0]],[m.up,m.cam2,m.cam3]);
  }else eq(table.length,3);
  eq(!!leaf,r.stop>=m.horse-5.25*hz/rules.player[p.hall]);
  if(reach){
    eq([work.length,keysSeen.length],[r.stop-m.stop+(end?0:1),5]);
    eq(r.finish,[end?'caught':'night','free',-1,.95,23.3,false,false]);
    const good=p.touches.filter(accepts);
    eq(a.pay,good.flatMap((t,i)=>Array.from({length:hz/per},(_,j)=>[t.short+(j+1)*per,i,i+(j+1)*per/hz])));
    eq([...new Set(work.map(t=>t[2]))],[0,1,2,3,...fixed?[-1]:[]]);
    for(const t of p.touches)eq(work.filter(w=>w[0]>=t.touch&&w[0]<=t.last&&w[3]===t.i).length,accepts(t)?hz:0);
    if(!end)eq(m.end-m.facing,8*hz);
    if(!end||p.turn==='panel')near(turn,p.turn==='panel'?0:Math.PI,'final turn');
    else assert(r.stop<m.facing&&turn>0&&turn<Math.PI);
    near(metres,54.65,'path length');
  }else eq([a.pay,work,keysSeen],[[],[],[]]);
  for(const v of nearest)v[0]=round(v[0]);
  const trace={motion:hash(steps),pursuit:hash(path),command:hash(control),rules:hash(a.beats),work:hash(work),
    leaf,travel,metres:round(metres),max:round(top),angle:round(turn*180/Math.PI),nearest,table,reads,
    changes:a.changes,heard:a.heard,pay:a.pay,keysSeen,samples};
  return {r,trace,steps,path};
}

const signature=r=>[r.steps,r.path,r.gaze,r.actors,r.rules,r.seal,r.tablet,r.catch];
export async function verify(group){
  const f=await fixtures(group==='switch'),list=[];
  async function one(name,hand='right',action='same'){
    const p=input(name,hand,action),{r,trace:t,steps,path}=await run(f,p);
    const a=[[name,hand,action].join(':'),hash(r),p.inputs,hash(t),r.stop,r.finish,r.events.slice(events.length),
      t.leaf,t.metres,t.angle,r.heard,t.reads,t.nearest];
    list.push(a);console.log('Replay',JSON.stringify(a));
    console.log('Checks',name,JSON.stringify([t.changes,t.heard[0],t.keysSeen,t.table.slice(3),t.pay.at(-1)]));
    return {r,t,steps,path,p};
  }
  if(group==='lane'){
    for(const k of ['run','walk','sneak','burst'])await one(k);
  }else if(group==='lamp'){
    const a=await one('turn'),b=await one('panel'),c=await one('off'),d=await one('miss');
    eq([a.r.path,a.t.pursuit,a.t.rules,a.r.events],[b.r.path,b.t.pursuit,b.t.rules,b.r.events]);
    assert.notEqual(a.r.gaze,b.r.gaze);eq(a.t.pursuit,d.t.pursuit);
    // The same fixed duration turn, with or without the tablet. The
    // guard follows the same path and gaze right up to the catch.
    eq(a.steps,c.steps.slice(0,a.steps.length));
    const at=20595-anchor+1;
    eq(a.path.slice(0,at),c.path.slice(0,at));assert.notDeepEqual(a.path[at],c.path[at]);
    eq(a.t.changes.map(v=>v.slice(0,4)),[[17640,'patrol','patrol',false],[20595,'chase','patrol',true],
      [20745,'goto','patrol',false],[20790,'chase','patrol',false],[20850,'chase','patrol',false]]);
    eq(c.t.changes.length,1);
    console.log('Matched',hash(a.steps),a.t.pursuit,JSON.stringify(a.t.samples.slice(-6)));
  }else if(group==='hands'||group==='switch'){
    for(const name of group==='hands'?['turn','later','miss']:['off','later']){
      const a=await one(name),b=group==='switch'?await one(name,'left','switch'):await one(name,'left');
      eq(signature(a.r),signature(b.r));eq(a.t.work,b.t.work);eq(a.t.pursuit,b.t.pursuit);
      assert.notEqual(a.r.inputs,b.r.inputs);
      if(group==='switch')eq(a.t,b.t);else assert.notEqual(a.t.command,b.t.command);
      console.log('Matched',name,hash(signature(a.r)),a.t.work);
    }
  }else assert.fail('lane, lamp, hands or switch');
  console.log('Verified',group,list.length,hash(list));return list;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which,...rest]=process.argv.slice(2);eq(rest,[]);await verify(which);
}
