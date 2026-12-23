// R610. From the title via H9, the breaker, H7, and the recorder to the
// installed keys. No rendered views and no injection of game state.
// node tools/lib/trolley-keys-check.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,dt,map} from './listener-walk.mjs';
import {mount} from './tree-xr-armour.mjs';
import {followGap} from './trolley-gap.mjs';
import {replay} from './trolley-return-check.mjs';
import {walked,keyed,stand,faces,names,front,from,tape,code} from './trolley-keys.mjs';

const eq=assert.deepStrictEqual,J=JSON.stringify,copy=q=>JSON.parse(J(q)),mm=x=>Math.round(x*1e3);
const job=map.jobs.find(j=>j.code===code),ids=names.map(k=>k+'@'+code);
eq([code,job.secs,job.loud,per,hz,dt,XR.fix.in,front],['J6',4,false,15,60,.25,.006,.032]);
const eq3=(a,b,note)=>assert(Math.hypot(...a.map((v,i)=>v-b[i]))<1e-6,note);
const label=(act,i)=>'keys'+act+'-'+names[i];
const targets=[32121,32191,32266,32341];
const toggle=(p,mode)=>{
  // No changes to the time base. On a shallow attempt keep the tip
  // at the 5 mm point; for a wrong start use key 5 instead of key 1.
  assert(['shallow','wrong','press'].includes(mode));
  const L=p.labels,byKey=k=>p.rows[p.timeline.find(t=>t.k===k).i].left.pos;
  const rows=p.rows.map((q,i)=>{
    const k=p.timeline[i].k;
    for(const j of names.keys()){
      if(k<L[label('Touch',j)]||k>L[label('Hold',j)+'-4'])continue;
      const v=mode==='shallow'?byKey(L[label('Short',j)]):mode==='wrong'&&!j?byKey(targets[1]):null;
      if(v)return {...q,left:{...q.left,pos:[...v]}};
    }
    return q;
  });
  return {...p,rows,commands:hash(rows)};
};
export function plans(base){
  const p=keyed(base),L=p.labels;
  eq([p.base,p.commands,p.rows.length,p.opts.until],[tape,'392a19dffa86a2abf63e74ee5adcd1a7bfeedc3bf3ac43e868262a44124c1f60',1127,32555]);
  eq([names.map((_,j)=>L[label('Touch',j)]),L.keysHandHome,L.keysEnd],[targets,32435,32555]);
  const out={};
  for(const mode of ['shallow','wrong','press']){
    const q=toggle(p,mode),rest=base.rows.at(-1);
    eq(q.timeline,p.timeline);eq(q.rows.slice(0,1074),base.rows);eq(hash(q.rows.slice(0,1074)),tape);
    eq(q.rows.filter((v,i)=>J(v)!==J(p.rows[i])).length,mode==='shallow'?20:mode==='wrong'?5:0);
    let k=from;
    for(let i=1074;i<q.rows.length;i++){
      const a=q.rows[i];k+=a.n;
      assert(a.n>0&&a.n<=hz&&Number.isInteger(a.n));
      eq([q.timeline[i].k,q.timeline[i].i],[k,i]);
      eq(a,{...rest,n:a.n,left:{...rest.left,pos:a.left.pos}});
      assert(a.left.pos.every(Number.isFinite));
      if(k>=L.keysHandHome)eq(a.left.pos,rest.left.pos);
    }
    out[mode]=q;
  }
  return out;
}

// mount verifies the local GLBs; the pose and position checks below
// are separate from the simulated fingertip contact inside fix.js.
export async function play(api,p){
  const group=await mount(api,['breaker_lever','recorder_restart']);
  const panel=[],uses=[],at=new Map(p.timeline.map(t=>[t.k,t.label]));
  const x=followGap({...api,buildThings(o){
    const t=api.buildThings(o);
    return {...t,show(s,n,...args){if(s.over)args[3]=undefined;return t.show(s,n,...args);}};
  },makeFix(o){
    o.scene.add(group);const f=api.makeFix(o),{game}=o;
    return {...f,step(b,h,flags){
      const use=f.step(b,h,flags);
      if(use){
        const k=b.steps+1,i=b.focus.job,c=b.focus.o.code;
        eq([b.focus.kind,game.session.night.jobs[i].code],['job',c]);
        eq(c,['J1','J11',code][i]);
        uses.push([k,c,i]);
      }
      return use;
    },frame(a){
      f.frame(a);const k=game.body.state.steps;
      if(k<from)return;
      const n=game.session.night,j=n.jobs[2],s=f.state(),q=s.pieces[code];
      eq([j.code,q.real,q.adopted,q.told,q.drawn,q.parts.map(t=>t.body)],
        [code,true,false,true,false,ids]);
      const grips=game.things.grips().filter(t=>t.code===code);eq(grips.length,4);
      const values=[];
      for(const [i,t] of q.parts.entries()){
        const obj=api.propBody(ids[i]),[x,y,z]=faces[i];
        eq(obj.parent,group);
        eq([t.back,t.kind,t.measured,t.to,grips[i].body,grips[i].value],[true,'button',true,(i+1)/4,ids[i],t.value]);
        assert(t.value>=-.002&&t.value<=0&&Math.abs(t.value+.002*t.local)<1e-9);
        eq3(obj.position.toArray(),[x-front+t.value,y,z],'cap centre '+k);
        eq3(t.face,[x+t.value,y,z],'face '+k);eq3(t.looks,[1,0,0],'orientation');
        values.push(t.value);
      }
      const lights=game.things.group.children.filter(t=>t.isPointLight&&t.distance===24&&t.color.getHexString()==='e8f0ff');
      eq(lights.length,1);
      const signal=game.things.tellLight().tells.find(t=>t.code===code),flash=lights[0].intensity;
      eq(flash,n.F.strobe&&n.t%1.2<.6?90:0,'strobe '+k);
      eq(signal.set,j.fixedAt<0?(n.t*2%1<.5?'#ff2a1a':'#400000'):'#30d060','fault lamp '+k);
      eq(signal.colour,signal.set);
      panel.push(copy({k,t:n.t,label:at.get(k),turn:q.turn,pressed:q.pressed,use:q.use,tip:s.hand?.tip,values,
        work:j.prog,fixed:j.fixedAt,broken:q.broken,depth:q.parts.map(t=>t.fromRest),
        strobe:!!n.F.strobe,flash,signal:signal.set,off:!!n.F.nocam}));
    }};
  }},p);
  const contact=new Map(uses.map(([k,,n])=>[k,n]));
  eq(contact.size,uses.length);
  for(const b of x.beats)eq(b.input.fix,contact.get(b.step)??-1,'physical contact at '+b.step);
  return {...x,panel,uses};
}

const endOf=(x,kind)=>x.events.filter(e=>e.type===kind).map(e=>[e.job,e.step,e.t]);
const firstTwo=[['J1',6990,116.5],['J11',24630,410.5]];
const lastPress=[code,32400,540];
const credited=[32130,32145,32160,32175,32205,32220,32235,32250,32280,32295,32310,32325,32355,32370,32385,32400];
export function audit(mode,b,x){
  const {plan:p,summary:s,panel}=x,ok=mode==='press',L=p.labels;
  for(const k of ['steps','beats','events','frames','roots'])eq(x[k].slice(0,b[k].length),b[k],mode+' base '+k);
  eq(x.uses.filter(q=>q[0]<=from),b.touch,mode+' earlier repair inputs');
  // The first two controller packets run the title, before a session exists.
  eq([p.rows.length,x.frames.length,x.frames[0].i,s.steps,s.t,s.result,s.calls,panel.length],
     [1127,1125,2,32555,542.5,null,2171,54]);
  eq(x.steps.at(-1),b.steps.at(-1));
  eq(panel.map(q=>q.k),p.timeline.slice(1073).map(q=>q.k));
  eq(endOf(x,'fixed'),ok?[...firstTwo,lastPress]:firstTwo);
  eq(endOf(x,'break').at(-1),[code,30615,510.25]);
  eq(x.events.filter(e=>e.step>from).map(e=>e.type),ok?['fixed']:[]);
  const work=x.beats.filter(q=>q.input.fix===2).map(q=>q.step);
  const payments=ok?credited:[];
  eq(work,payments);
  const cues=what=>x.beats.filter(b=>b.sounds.some(a=>a.job===code&&a.what===what)).map(b=>b.step);
  eq(cues('fault starts'),[30615]);eq(cues('fixing'),payments.slice(0,-1));eq(cues('fault fixed'),payments.slice(-1));
  const used=x.uses.filter(q=>q[0]>from);
  eq(used.map(q=>q[0]),x.steps.slice(from).flatMap((q,j)=>q[9]?[from+j+1]:[]));
  eq(used.length,ok?239:0);
  const at=new Map(panel.map(q=>[q.label,q])),order=[],peak=[];
  for(const [i,name] of names.entries()){
    const key=mode==='wrong'&&!i?1:i,slot=ok?i:0,depth=mode==='shallow'?5:10;
    const hover=at.get(label('Hover',i)),short=at.get(label('Short',i)),touch=at.get(label('Touch',i)),lift=at.get(label('Lift',i));
    eq([hover.turn,short.turn,hover.pressed,short.pressed,hover.use,short.use,lift.pressed,lift.use],
       [slot,slot,-1,-1,false,false,-1,false],name);
    eq([hover.work,short.work,touch.work,lift.work],[slot,slot,slot,ok?i+1:0]);
    for(const [q,j,d] of [[hover,i,-22],[short,i,5],[touch,key,depth]]){
      const [x,y,z]=faces[j];
      eq3(q.tip,[x-d/1000,y,z],name+' fingertip at '+q.k);
      eq(mm(q.depth[j]),d,'tip depth at '+q.k);
    }
    eq([touch.pressed,touch.use],[depth===5?-1:key,ok],name);
    order.push(touch.pressed);
    for(let j=0;j<4;j++){
      const a=at.get(label('Hold',i)+'-'+(j+1));
      eq([a.k,a.pressed,a.use,a.work],[credited[4*i+j]+1,touch.pressed,ok,ok?i+(j+1)*dt:0]);
    }
    const travel=Math.max(...panel.map(q=>Math.abs(q.values[i])));
    assert(ok?travel>0&&travel<=.002:travel===0);
    peak.push(Math.round(travel*1e6)/1e3);
  }
  for(const a of panel){
    const finished=ok&&a.t>=540;
    eq([a.strobe,a.broken,a.fixed,a.off],[!finished,!finished,finished?540:-1,false]);
    if(finished)eq([a.signal,a.flash,a.turn],['#30d060',0,-1]);
    if(!ok)eq([a.turn,a.work,a.use],[0,0,false]);
  }
  eq(panel.at(-1).values.map(Math.abs),[0,0,0,0]);
  const prompts=x.frames.slice(b.frames.length).map(q=>q.prompt).filter((q,j,z)=>!j||q!==z[j-1]);
  eq([prompts.length,prompts.at(-1)],[ok?17:1,ok?'':b.frames.at(-1).prompt]);
  const after=x.beats.slice(b.beats.length);
  for(const q of after){
    eq([q.input.flash,q.input.tablet,q.input.pace,q.guard,q.phase],[false,false,'still',stand.slice(0,2),'free']);
    eq(q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)),[]);
  }
  const last=panel.at(-1);
  return {mode,tape:p.commands,rows:p.rows.length,steps:s.steps,t:s.t,result:s.result,
    body:s.body,rules:s.rules,panel:hash(panel),order,peak,uses:used.length,work,fixed:endOf(x,'fixed'),
    firstSignal:panel.find(q=>q.signal==='#30d060')?.k??null,
    final:[last.work,last.strobe,last.flash,last.signal,prompts.at(-1)],
    rays:targets.map(k=>p.rows[p.timeline.find(q=>q.k===k).i].left.pos.map(mm))};
}
export async function check(){
  const {api}=await engine(),base=await walked(),b=await replay(api,base);
  eq([b.summary.steps,b.steps.at(-1).slice(0,3),b.summary.result,endOf(b,'fixed')],[from,stand,null,firstTwo]);
  const results={base:tape,from,body:b.summary.body,rules:b.summary.rules,stand,faces,targets};
  for(const [mode,p] of Object.entries(plans(base)))results[mode]=audit(mode,b,await play(api,p));
  const {shallow,wrong}=results;
  eq([shallow.body,shallow.rules],[wrong.body,wrong.rules]);
  assert(shallow.tape!==wrong.tape&&shallow.panel!==wrong.panel);
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const results=await check();
  console.log('Trolley keys',J(results));console.log('Key proof',hash(results));
}
