// R608. Two physical props, no renderer. The earlier one-prop replay
// intentionally expects only the breaker. Keep that test unchanged.
// node tools/lib/trolley-return-check.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Texture,TextureLoader} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha,per,dt,hz,map,nav} from './listener-walk.mjs';
import {followGap} from './trolley-gap.mjs';
import {reference} from './trolley-stride-replay.mjs';
import {exit,back,report,from,start,code,tape,route,button} from './trolley-return.mjs';

const eq=assert.deepStrictEqual,J=JSON.stringify,copy=q=>JSON.parse(J(q));
const ids=['breaker_lever','recorder_restart'],data=JSON.parse(read('data/props.json'));
const parts=Object.fromEntries(ids.map(k=>[k,data[k]]));
const place=parts.recorder_restart.place[0],room=JSON.parse(read('data/rooms/office.json'));
const [move]=room.own_things.find(q=>q.code===code).move;
const plane=[place.x,place.y,place.z].map((v,i)=>v+move.grip[i]);
eq([move.kind,move.body,move.axis,move.from,move.to,place.code,place.rot],['slide',ids[1],'z',0,-.002,code,0]);
eq([plane,XR.fix.in,dt,hz,per],[button.face,.006,.25,60,15]);
const near=(a,b,max,why)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=max,why+': '+a+' vs '+b);

// As in trolley-stride-replay, allow only the exact local GLB files.
// Don't use the planner's block: it has a different height and depth.
async function load(api){
  const base='https://fixture.invalid/',allowed=new Map();
  for(const a of Object.values(parts)){
    const bytes=read('public/'+a.file);eq([sha(bytes),bytes.length],[a.sha256,a.bytes]);
    allowed.set(base+a.file,bytes);
  }
  const {fetch,ProgressEvent}=globalThis,proto=TextureLoader.prototype,old=proto.loadAsync;
  try{
    globalThis.fetch=async r=>{
      const raw=allowed.get(r.url);assert(raw&&allowed.delete(r.url),r.url);return new Response(raw);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o,{type});}};
    proto.loadAsync=async()=>new Texture();
    const models=await api.loadProps(parts,base);
    eq([allowed.size,models.ids,models.standIns],[0,ids,[]]);
    for(const k of ids){
      const [p]=data[k].place,b=api.propBody(k+'@'+p.code);
      eq(b.parent,models.group);eq(b.position.toArray(),[p.x,p.y,p.z]);
    }
    return models;
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=old;}
}
export async function replay(api,p){
  const models=await load(api),touch=[],panel=[],lever=[];
  const x=followGap({...api,buildThings(o){
    const t=api.buildThings(o);
    return {...t,show(s,n,...args){
      if(s.over)args[3]=undefined;
      return t.show(s,n,...args);
    }};
  },makeFix(o){
    const f=api.makeFix(o);o.scene.add(models.group);
    return {...f,step(b,h,flags){
      const use=f.step(b,h,flags),k=b.steps+1,c=b.focus?.o?.code;
      if(use){
        assert(['J1',code].includes(c));eq(b.focus.kind,'job');
        const index=o.game.session.night.jobs.findIndex(j=>j.code===c);
        eq(index,c==='J1'?0:1);eq(b.focus.job,index);
        touch.push([k,c,index]);
      }
      return use;
    },frame(a){
      f.frame(a);
      const k=o.game.body.state.steps,{pieces,hand}=f.state(),g=o.game.things.grips();
      if(k<=from)lever.push(copy({k,panel:pieces.J1,hand,grips:g.filter(q=>q.code==='J1')}));
      if(k>=p.labels.backAtJob){
        const n=o.game.session.night,j=n.jobs.find(j=>j.code===code);
        const q=pieces[code],b=q.parts[0],grips=g.filter(r=>r.code===code);
        eq([q.real,q.drawn,q.kind,b.body,b.measured,b.back,grips.length],
          [true,false,'buttons','recorder_restart@J11',true,true,1],'button '+k);
        eq([grips[0].at,grips[0].value],[b.face,b.value]);
        eq(b.face.slice(0,2),plane.slice(0,2));
        near(b.face[2],plane[2]+b.value,1e-9,'face');near(b.value,move.to*b.local,1e-9,'travel');
        // Once J11 is fixed the hand leaves the task. Its last depth
        // is retained, not a live sample of the retreating fingertip.
        if(q.broken&&b.fromRest!==null){
          near(b.fromRest,plane[2]-hand.tip[2],1e-9,'press');
          near(b.side,Math.hypot(hand.tip[0]-plane[0],hand.tip[1]-plane[1]),1e-9,'side');
        }
        eq([n.F.nocam,n.F.dark,j.brokeAt,j.secs],[q.broken,false,265.75,8],'camera signal '+k);
        panel.push(copy({k,t:n.t,use:q.use,broken:q.broken,in:b.fromRest,side:b.side,value:b.value,
          tip:hand?.tip??null,prog:j.prog,fixedAt:j.fixedAt,pressed:q.pressed,real:q.real,face:b.face}));
      }
    }};
  }},p);
  const contact=new Map(touch.map(([k,,idx])=>[k,idx]));
  eq(contact.size,touch.length);
  for(const b of x.beats){
    const use=contact.get(b.step);
    eq(b.input.fix,use??-1,'charged job at '+b.step);
    if(use!==undefined)eq(x.steps[b.step-1][9],true);
  }
  return {...x,touch,lever,panel};
}

export const modes={sneak:{},walk:{pace:'walk'},run:{pace:'run'},
  short:{press:{depth:.005,hold:600}},press:{press:{depth:.008,hold:600}}};

// Pin the input, not the result. An open fingertip and a stick are
// the only means to reach the recorder. No trigger, grip or desktop E.
const pins={
  sneak:'a64e98590c322f5bde8cee3480c4b3c2f00c1c0bcc3baff1f684189740ca1b65',
  walk:'b9c94db04b8082c10c393fd8c0145292d9200435408b5602be0a834f5a4ea4f5',
  run:'418ccd150000d29e70d002cd8f318ad46f4fff8deb68c94844785835fe9d1432',
  short:'da25d43adbd18d66623947a15804a842f8354e96a79208551a7ed5b1a1aa27db',
  press:'b46fb58c49dcb8ddf214e57b195a7e801b3f9bf759e229fb8b8afe3f86b93c15'
};
export function controls(p,mode){
  const home=p.rows[720],clicks=[];
  eq(hash(p.rows.slice(0,721)),tape);
  let k=from;
  for(let i=721;i<p.rows.length;i++){
    const q=p.rows[i],{n,head,left:l,right:r}=q;
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz);
    eq([p.timeline[i].i,p.timeline[i].k],[i,k+n]);
    const go=l.axes[3],turn=r.axes[2],click=l.buttons[3];
    assert(!turn||(!go&&Math.abs(turn)<=1));
    assert(!go||go===(['walk','run'].includes(mode)?-1:-.6));
    if(click){eq([mode,n,go],['run',1,-1]);clicks.push(k);}
    const allowed=structuredClone(home);allowed.n=n;
    allowed.left.axes[3]=go;allowed.right.axes[2]=turn;allowed.left.buttons[3]=click;
    if(modes[mode].press&&k>=p.labels.backAtJob&&k<p.labels.backHandHome){
      eq([go,turn,click],[0,0,0]);
      assert(l.pos.length===3&&l.pos.every(Number.isFinite));allowed.left.pos=l.pos;
    }
    eq(q,allowed,'unexpected control '+i);
    k+=n;
  }
  eq(clicks,mode==='run'?p.legs.map(([k])=>k):[]);
  eq([p.legs.length,k,hash(p.rows)],[route.length+1,p.opts.until,pins[mode]]);
}
export function depthPair(shallow,deep){
  eq(shallow.timeline,deep.timeline);eq(shallow.legs,deep.legs);
  const changed=[];
  for(const [i,row] of deep.rows.entries()){
    const other=shallow.rows[i],k=deep.timeline[i].k;
    if(J(row)===J(other))continue;
    eq({...row,left:{...row.left,pos:other.left.pos}},other,'left position alone '+k);
    const d=Math.hypot(...row.left.pos.map((x,j)=>x-other.left.pos[j]));
    const L=deep.labels,blend=Math.min(1,(k-L.backAtJob)/(L.backReach-L.backAtJob),
      (L.backHandHome-k)/(L.backHandHome-L.backPressed));
    near(d,.003*blend,1e-7,'finger difference '+k);changed.push(k);
  }
  eq([changed[0],changed.at(-1),changed.length],[24126,24796,55]);
  return changed;
}
function payment(mode,p,x,paid,used,events){
  const {panel}=x,L=p.labels,press=modes[mode].press,success=mode==='press';
  const first=24165,end=24630;
  const seconds=map.jobs.find(q=>q.code===code).secs;
  eq([seconds,seconds/dt],[8,32]);
  eq(events,success?[['J1',6990,116.5],[code,end,410.5]]:[['J1',6990,116.5]]);
  const expected=success?Array.from({length:seconds/dt},(_,j)=>first+j*per):[];
  eq(paid.map(a=>a.step),expected,'consecutive recorder payments');
  eq(used,success?Array.from({length:475},(_,j)=>24157+j):[],'finger use');
  for(const q of paid)eq([q.rule,q.t,q.phase,q.input.pace,q.input.flash,q.input.tablet],
    [1+q.step/per,q.step/hz,'free','still',false,false]);
  if(!press){assert(panel.every(a=>a.prog===0&&!a.use&&a.broken));return;}
  eq([L.backAtJob,L.backReach,L.backPressed,L.backHandHome,L.backEnd],[24121,24161,24761,24801,24921]);
  eq([panel.length,panel[0].k,panel.at(-1).k],[59,L.backAtJob,L.backEnd]);
  const held=panel.filter(q=>q.k>=L.backReach&&q.k<=L.backPressed);
  eq(held.map(a=>a.k),Array.from({length:41},(_,j)=>L.backReach+per*j));
  for(const a of held){
    // Measure the current tip, including after the cap has sprung back.
    near(plane[2]-a.tip[2],press.depth,1e-6,'held finger '+a.k);
    near(Math.hypot(a.tip[0]-plane[0],a.tip[1]-plane[1]),0,1e-6,'held centre '+a.k);
  }
  for(const a of panel){
    const t=Math.floor((a.k-1)/per)*dt;
    const prog=dt*expected.filter(k=>k<a.k).length;
    const done=prog===seconds,active=success&&a.k>=L.backReach&&!done;
    eq([a.t,a.prog,a.broken,a.fixedAt,a.use,a.pressed],[t,prog,!done,done?410.5:-1,active,active?0:-1],'recorder state '+a.k);
    if(!active)eq(a.value,0);
    else assert(a.value>=move.to&&a.value<=0);
  }
  eq(panel[0].tip,panel.at(-1).tip);
  if(success)eq(x.frames.find(a=>a.k===24641).prompt,'');
}
export function test(p,x,b,mode){
  const L=p.labels,{panel,summary:s}=x;
  for(const k of ['steps','beats','events','frames','roots'])eq(x[k].slice(0,b[k].length),b[k],mode+' prefix '+k);
  eq(x.lever,b.poses,mode+' lever');eq(s.calls,Math.ceil(s.steps/per));
  eq([p.commands,hash(p.rows),p.base],[s.tape,s.tape,tape]);
  const paid=x.beats.filter(q=>q.input.fix===1),used=x.touch.filter(q=>q[1]===code).map(q=>q[0]);
  const frames=panel.filter(a=>a.use),mid=panel.find(a=>a.k>=L.backReach+60);
  const jobs=x.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.step,e.t]);
  payment(mode,p,x,paid,used,jobs);
  // Callbacks run on 0,15,... before the next body step. A terminal
  // callback reports contact and stops before advancing the rule index.
  for(let i=b.beats.length;i<x.beats.length;i++){
    const q=x.beats[i],terminal=!!s.result&&i===x.beats.length-1;
    eq([q.step,q.t,q.rule,q.events.some(e=>e.type==='caught'),q.phase,q.input.flash,q.input.tablet,q.input.hide,q.input.leave],
      [i*per,i*dt,i+Number(!terminal),terminal,'free',false,false,-1,false]);
  }
  const room=[];
  for(const r of x.beats)if(r.step>from){
    const i=nav.room[r.guardNode];
    if(room.at(-1)?.[2]!==i)room.push([r.step,r.t,i]);
  }
  const seen={frames:panel.length,first:panel[0],mid,last:panel.at(-1),
    contact:[used[0],used.at(-1),used.length],use:[frames[0]?.k,frames.at(-1)?.k,frames.length],
    credits:paid.map(q=>q.t),fixed:jobs,room,panel:hash(panel)};
  const q=report(b,p,x,seen);
  if(mode==='run'||mode==='walk'){
    eq(q.result,mode==='run'?['caught','listener',345.25,'idle']:['caught','listener',360.5,'travel']);
    eq([paid,used,panel],[[],[],[]]);
  }else{
    eq([q.result,q.senses,q.legMiss.some(Boolean),q.arrive[0],q.end],
      [null,[],false,24091,[25.4,36.75,.054,'free',-1]]);
    eq(q.prompts.find(a=>a[0]===24039),[24039,'Hold the recorder button until the timer ends (8.0 s)']);
    eq([q.paces.sneak,q.listenerNearest,q.phases],[3188,[364.25,9.674,[33.95,19.819],'patrol'],[[from,'free',-1]]]);
    eq(q.piece.room.map(a=>a[2]),[4,5,8,7,10,11]);
    if(modes[mode].press){
      near(mid.in,modes[mode].press.depth,1e-6,'left fingertip');
      near(mid.side,0,1e-6,'centre');
    }
  }
  return q;
}
export async function check(){
  const {api}=await engine(),base=await exit(),b=await reference(api,{...base,mode:'gap'},followGap);
  eq([b.summary.steps,b.steps.at(-1).slice(0,3),b.steps.at(-1)[5],b.summary.result],[from,start,'free',null]);
  const out={base:base.commands,from,start,route,props:ids.map(i=>[i,data[i].sha256]),plane,
    job:map.jobs.find(q=>q.code===code).secs,body:b.summary.body,rules:b.summary.rules};
  const plans=Object.fromEntries(Object.entries(modes).map(([mode,opt])=>[mode,back(base,opt)]));
  for(const [mode,p] of Object.entries(plans))controls(p,mode);
  const delta=depthPair(plans.short,plans.press);
  const broken=structuredClone(plans.press);broken.rows.at(-10).left.buttons[0]=1;
  assert.throws(()=>depthPair(plans.short,broken),/left position alone/);
  console.log('Recorder test',J({...out,delta}));
  for(const [mode,p] of Object.entries(plans)){
    const x=await replay(api,p);
    out[mode]=test(p,x,b,mode);
    if(mode==='press'){
      const panel=x.panel.map(q=>q.k===24626?{...q,prog:8}:q);
      assert.throws(()=>test(p,{...x,panel},b,mode),/recorder state/);
    }
    console.log('Return plan',mode,J(out[mode]));
  }
  eq(hash(out),'ccaaa54c0180a22f59e025bb2cd5eed89ca25763317994f4b8024406ce41c0f2');
  console.log('Return proof',hash(out));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check();
