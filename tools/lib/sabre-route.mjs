// R771. The two working repairs are in different rooms. Load both
// and every room on the way there, in one registration pass.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {gloves} from './pintle-hands.mjs';
import {ownThings} from '../../src/game/own.js';
import {map,hz,per,rules,sha,hash} from './listener-walk.mjs';
import {visit} from './shoulder-route.mjs';
import {panel} from './pew-tablet.mjs';
import {keys,faces} from './sally-input.mjs';
import {distance} from './sally-route.mjs';
import {walk,start,heading} from './sabre-input.mjs';

const eq=assert.deepStrictEqual,json=f=>JSON.parse(read(f));
export async function load(){
  const hands=await gloves(),api=Object.assign({},...await Promise.all(['world/props','world/copies',
    'world/rooms','game/things','creatures/standins','xr/way','xr/hide','xr/fix','xr/hands'].map(p=>import('../../src/'+p+'.js'))));
  const {office,lobby,hall,corridor,workshop,armour}=json('data/rooms.json');
  const rooms={office,lobby,hall,corridor,workshop,armour};
  const items=Object.fromEntries(Object.entries(json('data/props.json'))
    .filter(([k,p])=>k==='torch'||p.place.some(v=>Object.hasOwn(rooms,v.room))));
  const base='https://fixture.invalid/',assets=[...Object.values(rooms),...Object.values(items)];
  const files=new Map(assets.map(p=>[base+p.file,p]));
  assert(files.delete(base+items.torch.file)); // Placement stays in the manifest; the lamp is built in memory.
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,old=proto.loadAsync;
  try{
    globalThis.fetch=async request=>{
      const p=files.get(request.url);assert(p,request.url);files.delete(request.url);
      const b=read('public/'+p.file);eq([b.length,sha(b)],[p.bytes,p.sha256]);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new T.Texture();
    const room=await api.loadRooms(rooms,base,{plain:true,baked:false}),props=await api.loadProps(items,base);
    eq([files.size,props.standIns,room.ids.slice().sort()],[0,[],Object.keys(rooms).sort()]);
    const own=ownThings(rooms,room.ids,map,rules.stage.switchAt);
    eq([own.waiting,own.refused],[[],[]]);
    eq(own.by.get('J3').move.map(m=>m.name),['climate_reset@J3','climate_dial@J3']);
    eq(own.by.get('J6').move.map(m=>m.name),keys.map(k=>k+'@J6'));
    const manifest=assets.map(p=>[p.file,p.sha256]);
    eq([manifest.length,hash(manifest)],[31,'2a60b2a6eae4b25e68b30e092f60dde8550737fbadc9edb00d3d1bdd0d6e12c1']);
    return {api,room,props,hands,own,lobby:true,assets:manifest};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=old;}
}

const round=x=>+x.toFixed(6),span=(a,n)=>Array.from({length:n},(_,i)=>a+i);
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const seed=19,half=Math.PI/2,wait=30*hz,ear='listener';
const cross={wait,hall:'walk'},pass={wait,burst:75};
// Controller choices, first hunt, catch, final repair, end of search.
// Timings here test outcomes. Only the first column goes to the player.
const cases={
  run:[{},17670,17790],
  reverse:[{reverse:true},17670,17790],
  walk:[{pace:'walk'},17925,18015],
  sneak:[{pace:'sneak'},18165,18195],
  east:[{pace:'sneak',reverse:true},18165,18195],
  sprint:[{wait},20190,20475],
  hold:[{wait,look:'hold'},20190,20475],
  back:[{wait,look:'back'},20190,20475],
  quiet:[{wait,hall:'sneak'},null,null,21600],
  across:[cross,null,null,21030],
  glance:[{...cross,reverse:true},null,null,21030],
  clean:[{...cross,enter:'full'},null,null,20955],
  short:[{...cross,enter:'short'}],
  miss:[{...cross,enter:'miss'}],
  silent:[{wait,burst:62},null,null,20820],
  heard:[{wait,burst:63},20190,20475],
  late:[{wait,burst:70},20190,20475],
  early:[{wait,burst:71},20190,null,20820,21075],
  close:[pass,20190,null,20805,21075],
  panel:[{...pass,watch:'panel'},20190,null,21015,21075],
  search:[{...pass,watch:'search'},20190,null,21015,21075],
  dip:[{dip:true},17670,17790]
};
export const routes=Object.keys(cases);
export function input(hand,key){assert(routes.includes(key));return walk(hand,cases[key][0]);}

// At 60 steps/s a held key supplies four quarter seconds. Check the
// indexed face and the physical cap in the room, including the frame
// where the guard is caught. Don't credit the rest of an interrupted hold.
const accepts=t=>t.d/1000>=XR.fix.in;
function pad(q,p,work){
  const {b,session:s,things,fix,pool}=q,k=b.steps,n=s.night,j=n.jobs[1];
  const state=fix.state(),f=state.pieces.J6;
  const light=things.tellLight().tells.find(l=>l.code==='J6');
  const lamps=things.group.children.filter(o=>o.isPointLight&&o.distance===24&&o.color.getHexString()==='e8f0ff');
  const credit=p.touches.filter(accepts).reduce((v,t)=>v+Math.max(0,Math.min(hz/per,Math.floor((k-t.touch)/per))),0);
  const paid=credit*per/hz,done=paid===4,turn=done?-1:Math.floor(paid);
  const colour=done?'#30d060':n.t*2%1<.5?'#ff2a1a':'#400000';
  eq([f.real,f.adopted,f.told,f.drawn,f.broken,f.turn,j.prog,n.F.strobe],[true,false,true,false,!done,turn,paid,!done],k);
  eq([light.colour,light.set,lamps.length,lamps[0].intensity],[colour,colour,1,!done&&n.t%1.2<.6?90:0]);
  // Job is due west. Use the measured body heading, not the grip,
  // to predict the loss and return of the prompt during a look away.
  const aimed=Math.sin(b.yaw)>=.2;
  eq(b.prompt,!aimed||done?'':'Hold the ringed key: '+(turn+1)+' of 4 ('+(4-j.prog).toFixed(1)+' s)',k);
  eq(f.parts.length,4);
  const t=p.touches.find(t=>k>=t.hover&&k<=t.lift);
  const pressed=t&&k>=t.touch&&k<t.lift&&accepts(t)?t.i:-1;
  eq([f.pressed,f.use],[pressed,pressed>=0],k);
  for(const [i,a] of f.parts.entries()){
    const [x,y,z]=faces[i],u=a.value;
    eq([a.body,a.back,a.kind,a.measured,a.to,a.ring],[keys[i]+'@J6',true,'button',true,(i+1)/4,i===turn]);
    near(u,-.002*a.local);assert(u>=-.002&&u<=0);
    const cap=pool.api.propBody(a.body).position.toArray();
    [x+u,y,z].forEach((v,d)=>{near(a.face[d],v);near(cap[d],v-(d===0?.032:0));});
    if(i!==t?.i)continue;
    const mm=k<t.short||k===t.lift?-22:k===t.short?5:t.d;
    [x-mm/1000,y,z].forEach((v,d)=>near(state.hand.tip[d],v));near(a.fromRest,mm/1000);
  }
  work.push([k,paid,turn,pressed,colour,lamps[0].intensity,...f.parts.map(a=>round(-1000*a.value))]);
}

function board(p,rec,end,fixed){
  const m=p.marks,{pages,reads,visible}=rec,shown=p.read&&end>=m.down;
  const spans=[[8118,1],[17057,121],...(shown?[[m.up,151]]:[])];
  eq(visible,spans.flatMap(([k,n])=>span(k,n+16)));
  eq(reads.map(v=>v[0]),spans.flatMap(([k,n])=>span(k,n)));
  const clear='Nothing broken right now.',label='Motion sensor (Armour hall)';
  const changes=[],minute=hz*rules.night/(6*60);
  for(const [k,phase,index,cam,clock,lines,sheet] of reads){
    const inside=k>=17057&&k<start,broken=k>17115&&(!fixed||k<=fixed);
    const c=k<m.cam2?1:k<m.cam3?2:3,i=Math.floor((k-1)/minute);
    eq([phase,index,cam,clock],[inside?'hidden':'free',inside?9:-1,c,Math.floor(i/60)+':'+String(i%60).padStart(2,'0')+' AM']);
    eq(lines,[clock+'    Camera '+c+' of 9: '+map.cams[c-1].name,broken?'Broken: '+label:clear]);
    eq(sheet,broken?'Broken: The motion sensor keeps tripping (Armour hall)':clear);
    const page=pages.findLast(a=>a[0]<=k);
    eq([page[2],page[3],page[5]],[cam,lines,broken?[{code:'J6',words:label,row:2}]:[]]);
    const prev=changes.at(-1);
    if(!prev||prev[1]!==cam||prev[2]!==clock||prev[3]!==lines[1])changes.push([k,cam,clock,lines[1]]);
  }
  eq(pages.map(p=>p[0]),changes.map(a=>a[0]));
  eq(changes.slice(0,4).map(v=>v[0]),[8118,17057,17116,17161]);
  return {reads:reads.length,visible:visible.length,pages:changes,last:shown?reads.at(-1)[5]:null,log:hash(rec)};
}

// The rules test footfall range against the PREVIOUS Listener position
// and the player's new partial link. Contact uses the NEW position.
function sample(a,n,old,k){
  const c=n.C[2],ev=n.sounds,heard=c.heardAt===n.t;
  eq(n.t*hz,k);assert(!n.F.pa&&!n.F.mask&&ev.length<=1);
  if(ev.length){
    const [e]=ev,d=distance(old,n.P);
    eq([e.self,e.hide,e.byPlayer,e.r],[true,-1,true,rules.listener['hear'+e.what[0].toUpperCase()+e.what.slice(1)]]);
    eq(heard,d<=e.r,'hearing at '+k);
    a.sounds.push([k,e.what,round(d),e.r,heard]);
  }else eq(heard,false);
  near(distance(c,n.P),c.dP);
  const age=n.t-c.heardAt,close=c.eP<=rules.listener.touch&&c.dP<=rules.listener.touch+1.2;
  if(a.modes.at(-1)?.[1]!==c.mode)a.modes.push([k,c.mode]);
  const touch=close&&['hunt','search'].includes(c.mode)&&age<=rules.listener.memory;
  eq(touch,n.done&&n.result.caughtBy===ear,'contact at '+k);
  if(close||n.done||k>=20415&&k<=20490)
    a.contacts.push([k,c.mode,round(c.dP),round(c.eP),round(age),n.P.mode,touch]);
}

export async function trace(pool,hand,key,show){
  const p=input(hand,key),m=p.marks,[,hunt=null,caught=null,fixed=null,giveup=null]=cases[key];
  const end=caught?caught+1:m.end,who=['sneak','east'].includes(key)?'lamp':ear;
  const page=panel(),{tablet}=page,checks=[],path=[],poses=[],ears=[],work=[],travel={},prompts=[];
  const a={sounds:[],contacts:[],modes:[]};
  let old,previous,closest,door=null,drift=0,metres=0,last,atCatch=null;
  function each(q){
    const {b,session:s}=q,k=b.steps,n=s.night,c=n.C[2];
    if(k>=8118)page.log(q);
    if(k>=start-per&&k%per===1){
      if(k>start)sample(a,n,old,k-1);
      old={node:c.node,tgt:c.tgt,budget:c.budget,px:c.px,py:c.py};
    }
    if(k<start)return;
    const leg=p.legs.find(l=>l.start<=k&&k<=l.end);
    eq([b.phase,b.hidden,b.pace,b.torch,b.holding,b.said],['free',-1,leg?leg.speed:'still',false,-1,''],key+' '+k);
    if(k===start){
      eq([c.mode,c.heardAt,n.jobs[1].code,n.jobs[1].brokeAt,n.F.strobe],['patrol',157.75,'J6',17115/hz,true]);
      near(b.x,48.95);near(b.z,11.65);near(diff(b.yaw,heading),0);
    }else{
      const row=p.rows[q.at],d=Math.hypot(b.x-previous[0],b.z-previous[1]);
      near(d,leg?rules.player[leg.speed]/hz:0);metres+=d;
      near(diff(b.yaw,previous[2]),-row.right.axes[2]*XR.turn.smooth*Math.PI/(180*hz));
      near(b.pitch,2*Math.atan2(row.head[3],row.head[6]));
      if(leg){
        const u=(k-leg.start+1)/(leg.end-leg.start+1);
        drift=Math.max(drift,Math.hypot(b.x-leg.x-u*(leg.u-leg.x),b.z-leg.z-u*(leg.v-leg.z)));
        assert(drift<1e-7,leg.name+' '+k+' '+drift);
        travel[b.pace]=(travel[b.pace]??0)+1;
      }
    }
    if(k===m.west)near(diff(b.yaw,p.reverse?-half:half),0);
    if(k===m.stop||k===m.resume||k===m.ready)near(diff(b.yaw,half),0);
    if(k===m.glance)near(diff(b.yaw,p.look==='back'?-half:half),0);
    if(k===m.side)near(diff(b.yaw,p.watch==='search'?Math.PI:half),0);
    const actor=s.creature(2,0),d=Math.hypot(b.x-actor.x,b.z-actor.z);
    if(!closest||d<closest[0])closest=[d,k,actor.mode,round(actor.x),round(actor.z)];
    if(n.done)atCatch=n.result.catchWhile;
    path.push([round(b.x),round(b.z),b.pace]);poses.push([b.yaw,b.pitch]);
    ears.push([actor.x,actor.z,actor.mode,c.heardAt,c.dP,c.eP]);previous=[b.x,b.z,b.yaw];
  }
  function see(q){
    const {b,session:s,things,fix}=q,k=b.steps;
    if(k===8041||k===8118||k===17116||k===17326||k===start){
      const j=s.night.jobs[0],light=things.tellLight().tells.find(v=>v.code==='J3');
      eq([j.fixedAt,j.prog,s.night.F.haze,light.set,fix.state().pieces.J3.broken],[134,5,false,'#30d060',false]);
      if(k===17116)eq([b.phase,b.hidden,b.tablet,s.night.F.strobe],['hidden',9,true,true]);
      if(k===17326)eq([b.phase,b.hidden],['free',-1]);
      checks.push(k);
    }
    if(k<start)return;
    if(!door&&b.z>=13-1e-7){
      const leaf=things.leaves().find(d=>d.code==='D10');
      eq([leaf.shown,leaf.x,leaf.push,leaf.degrees],[true,8.5,0,[180,180]]);
      near(b.x,8.55);assert(leaf.hinges[0]<b.x&&leaf.hinges[1]>b.x);
      door=[k,round(b.x),round(b.z),leaf.degrees];
    }
    if(k>=m.stop){
      pad(q,p,work);
      if(prompts.at(-1)?.[1]!==!!b.prompt)prompts.push([k,!!b.prompt]);
    }
    if(k===end){
      eq([!!s.over,b.tablet,tablet.group.visible,q.way.state().pulses],[!!caught,false,false,4]);
      last=[k,round(b.x),round(b.z),s.night.jobs[1].prog,b.cam+1];
      eq(s.night.jobs.map(j=>[j.code,j.fixedAt]),[['J3',134],['J6',fixed?fixed/hz:-1]]);
      if(!caught)eq(last.slice(1),[.95,23.3,fixed?4:3,3]);
    }
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,see,each,{seed,tablet,second:{after:8259,code:'H10'}});
  eq(checks,[8041,8118,17116,17326,start]);eq(path.length,end-start+1);
  eq([r.seed,r.steps,r.grabs,r.throws,r.holding],[seed,end,[],[],-1]);
  eq(r.changes,[[3271,'entering'],[3346,'hidden'],[4771,'exiting'],[4816,'free'],
    [9916,'entering'],[9991,'hidden'],[17281,'exiting'],[17326,'free']]);
  eq(r.uses.filter(k=>k>8259&&k<=start),[9904,17275]);
  eq(!!door,end>=m.horse);
  const events=r.beats.flatMap(b=>b.told.filter(e=>e.type!=='aware').map(e=>[b.step,e.type,e.who??e.job??e.hide??null]));
  const expected=[[1800,'wake',ear],[1800,'break','J3'],[3090,'hunt',ear],[3345,'hide','H21'],[3855,'giveup',ear],
    [4815,'unhide',null],[8040,'fixed','J3'],[9345,'hunt',ear],[9990,'hide','H10'],[10230,'giveup',ear],
    [16200,'wake','lamp'],[17115,'break','J6'],[17325,'unhide',null]];
  if(hunt)expected.push([hunt,'hunt',who]);
  if(caught)expected.push([caught,'caught',who]);
  if(fixed)expected.push([fixed,'fixed','J6']);
  if(giveup)expected.push([giveup,'giveup',ear]);
  eq(events,expected.sort(([a],[b])=>a-b));
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.result.jobsFixed,r.result.faultsAtEnd],['caught',who,caught/hz,1,['J6']]);
    eq(r.beats.at(-1).sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  }else eq(r.result,null);
  const down=p.touches.filter(accepts),uses=down.flatMap(t=>span(t.touch,hz)).filter(k=>k<=end);
  const paid=down.flatMap(t=>span(1,hz/per).map(i=>t.short+i*per)).filter(k=>k<end);
  eq(r.uses.filter(k=>k>start),uses);
  const cues=name=>r.beats.filter(b=>b.sounds.some(t=>t.job==='J6'&&t.what===name)).map(b=>b.step);
  eq(cues('fixing'),paid.filter(k=>k!==fixed));eq(cues('fault fixed'),fixed?[fixed]:[]);
  eq(work.length,Math.max(0,end-m.stop+1));eq(last[3],paid.length*per/hz);
  const heard=a.sounds.filter(v=>v[4]),first=heard[0]??null;
  eq(first?.[0]??null,who===ear?hunt:null);
  return {hand,key,steps:end,frames:r.frames,prefix:p.prefix,checks,door,travel,metres:round(metres),driftMm:round(drift*1000),
    closest:[round(closest[0]),...closest.slice(1)],last,first,lastHeard:heard.at(-1)??null,heard:heard.map(a=>a[0]),
    soundAtCorner:a.sounds.filter(x=>x[0]>=20175&&x[0]<=20190),contacts:a.contacts,modes:a.modes,samples:hash(a.sounds),
    events,caught,atCatch,fixed,stop:end>=m.stop?m.stop:null,prompts,paid,uses:uses.length,work:hash(work),
    board:board(p,page.record(),end,fixed),input:p.commands,pad:r.inputs,body:r.body,rules:r.rules,display:r.display,
    path:hash(path),approach:hash(path.slice(0,m.stop-start+1)),actor:hash(ears),gaze:hash(poses),proof:hash(r)};
}

export const shared=['steps','frames','checks','door','travel','metres','driftMm','closest','last','first','lastHeard',
  'heard','soundAtCorner','contacts','modes','samples','events','caught','atCatch','fixed','stop','prompts','paid','uses',
  'work','board','path','approach','actor','gaze','rules'];
// Compare full records, not just endings. Looking away may change
// the prompt. It must not change a footfall, a hunt or a held key.
export function pairs(run){
  eq(Object.keys(run),routes);
  const same=(a,b,fields)=>{for(const f of fields)eq(a[f],b[f],a.key+' vs '+b.key+' '+f);};
  for(const [x,y] of [['run','reverse'],['sneak','east'],['hold','back'],['across','glance'],['panel','search'],['run','dip']]){
    const a=run[x],b=run[y];
    same(a,b,shared.filter(k=>k!=='gaze'&&k!=='prompts'));
    for(const f of ['input','pad','body','gaze'])assert(a[f]!==b[f],x+' vs '+y+' '+f);
    // tins-route records rig yaw, gloves and world objects in display.
    // Only the eyes pitch down on dip. Both the separate head track and
    // the stereo projection change, but these world poses must not.
    eq(a.display===b.display,y==='dip',x+' vs '+y+' world poses');
    if(x!=='hold'&&x!=='panel')eq(a.prompts,b.prompts);
  }
  const {sprint,hold,back,panel,search,silent,heard,late,early}=run;
  eq(hold.prompts,[[20332,true]]);eq(back.prompts,[[20332,true],[20387,false]]);
  eq(panel.prompts,[[20407,true],[21016,false]]);
  eq(search.prompts,[[20407,true],[20725,false],[20804,true],[21016,false]]);
  same(sprint,hold,['path','actor','samples','contacts','events','caught','steps']);
  eq([sprint.atCatch,sprint.uses,sprint.last[3],hold.atCatch,hold.uses],['fix',91,1.5,'idle',0]);
  // At 62 and 63 running steps past the cannon, the Listener is
  // equally far from a step, but the two sounds have different ranges.
  eq([silent.soundAtCorner[1],heard.soundAtCorner[1]],[
    [20190,'walk',19.4909,9,false],[20190,'run',19.4909,20,true]]);
  eq([silent.first,heard.first],[null,heard.soundAtCorner[1]]);
  const check=(r,k)=>r.contacts.find(c=>c[0]===k);
  eq([rules.listener.touch,rules.listener.memory],[.8,2.5]);
  eq([late.travel.run,early.travel.run,late.stop-early.stop],[814,815,1]);
  eq(check(late,20475),[20475,'search',.76,.743303,1,'still',true]);
  eq(check(early,20475),[20475,'search',1.05,1.05,1,'still',false]);
  eq(check(search,20475),check(early,20475));
  eq(check(sprint,20475),[20475,'search',.05,.05,2.25,'still',true]);
  eq(check(search,20655),[20655,'search',.766,.747754,4,'still',false]);
  eq(search.closest,[.45,20736,'search',.95,23.75]);
  eq(search.modes,[[17385,'patrol'],[20190,'hunt'],[20475,'search'],[21075,'patrol']]);
  // Match the time on the panel. One pair tests a single press,
  // the other a fresh attempt after fully releasing a shallow one.
  for(const [x,y] of [['clean','short'],['across','miss']]){
    const a=run[x],b=run[y];
    same(a,b,['path','actor','gaze','samples','contacts','steps','frames','door','stop']);
    eq([a.uses,b.uses,a.last[3],b.last[3]],[240,180,4,3]);
    eq(a.paid.slice(0,12),b.paid);eq(a.paid.at(-1),a.fixed);eq(b.fixed,null);
    eq([a.board.last[1],b.board.last[1]],['Nothing broken right now.','Broken: Motion sensor (Armour hall)']);
    eq(a.board.last[0],b.board.last[0]);assert(a.input!==b.input);
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',...names]=process.argv.slice(2),all=!names.length||names[0]==='all';
  const pool=await load(),answers=[];
  for(const hand of which==='both'?['left','right']:[which]){
    const run={};
    for(const key of all?routes:names){
      console.log('Start',hand,key);
      const v=run[key]=await trace(pool,hand,key);
      console.log('Route',hand,key,hash(v),JSON.stringify(v));answers.push(v);
    }
    if(all)pairs(run);
  }
  if(which==='both')for(const a of answers.filter(v=>v.hand==='left')){
    const b=answers.find(v=>v.hand==='right'&&v.key===a.key);
    for(const f of shared)eq(a[f],b[f],a.key+' '+f);
    assert(a.pad!==b.pad);
  }
  console.log('Routes',answers.length,hash(answers),'assets',hash(pool.assets));
}
