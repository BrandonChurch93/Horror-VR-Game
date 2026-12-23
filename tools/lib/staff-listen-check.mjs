// R620. Check the recording, not the scout. Compare every rule input,
// event and sound and all three actors. Visual tests use restored RGB,
// never treat the geometrical head projection alone as proof of sight.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync,realpathSync,lstatSync} from 'node:fs';
import {resolve,join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hz,per,dt,hash,sim,nav,rules} from './listener-walk.mjs';
import {readRule} from './staff-survey.mjs';
import {load,design,at} from './staff-listen-live.mjs';
import {build} from './trolley-right-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {accept,fade} from './staff-escape.mjs';

const eq=assert.deepStrictEqual,clean=x=>JSON.parse(JSON.stringify(x)),mm=x=>Math.round(x*1000);
const near=(a,b,d=.0001)=>assert(a.length===b.length&&Math.hypot(...a.map((q,i)=>q-b[i]))<=d,
  'different vectors '+JSON.stringify([a,b]));
const visible=(draw,on)=>eq([draw.omit,draw.skipped>0,draw.canvas>0,draw.error],[!on,!on,on,0]);

export function replay(v){
  const c=v.config,r=structuredClone(rules);delete r._from;
  const n=sim.openNight(r,null,c.seed,{tell:true,wish:false});
  eq(n.C.map(q=>[q.id,q.wakeAt]),[['statue',510],['lamp',270],['listener',30]]);
  eq([c.seed,c.hand,c.query.xrlight,nav.hides[5].code,nav.hides[5].entry,n.hideOpen[5],nav.noise[9].code],
     [425,'left','right','H6','noisy',1,'N10']);
  const inputs=[],record=[],story=[],target=[],hide=[],focus=c.who;
  eq(v.events.length,Math.ceil(c.end/per));
  let before;
  for(const [i,q] of v.events.entries()){
    const {input}=q;inputs.push(input);
    assert(!n.done&&!input.tablet&&input.sw===-1&&input.fix===-1);
    const next=n.tick(structuredClone(input));
    eq([n.done,n.step,n.t,n.result.steps],[!next,i+Number(next),i*dt,i+1]);
    const cmp=clean([i*per,n.t,n.told,n.sounds,n.P.hidden,readRule(n)]);
    eq(cmp,[q.step,q.t,q.ev,q.noise,q.hidden,q.actors],c.mode+' rule packet '+i);
    record.push(cmp);
    const a=n.C[focus],row=q.actors[focus],ear=n.C[2],lamp=n.C[1];
    const state=[a.mode,a.sees,a.knowsHide,a.heardHide,a.last];
    if(q.t>=c.depart/hz-.25&&hash(state)!==before){
      before=hash(state);target.push([q.t,...state,...row.slice(8)]);
    }
    for(const e of n.told){
      if(['hunt','hide','found','unhide','giveup','thrown','caught','sting'].includes(e.type))
        story.push([q.t,e.type,e.who??e.hide??e.what,e.how??null]);
      if(e.type==='hide')hide.push([q.t,e.hide,n.P.hidden,ear.heardAt===n.t&&ear.heardHide===5,
        lamp.sees,lamp.knowsHide,ear.dP,lamp.dP]);
    }
  }
  eq([n.t,n.done,n.done?n.result.reason:null,n.done?n.result.caughtBy:null],
     [v.final.t,v.final.over,v.final.result?.reason??null,v.final.result?.caughtBy??null]);
  eq([v.final.brain,v.final.seed,v.final.night,v.final.over,v.final.phase],
     [null,c.seed,1,c.contact!==null,c.contact===null?'night':'caught']);
  if(n.done)eq([n.t,at(n.t),n.result.caughtBy],[c.contact,c.end,n.C[focus].id]);
  const throws=v.events.filter(q=>q.input.throws.length);
  eq(throws.length,+c.drop);
  if(c.drop)eq([throws[0].input.throws.map(q=>q.i),throws[0].ev.filter(e=>e.type==='thrown').map(e=>e.what),
    throws[0].sounds.filter(e=>e.what==='landed').map(e=>e.thing)],[[9],['N10'],['N10']]);
  const packets=record.length;
  return {mode:c.mode,packets,inputs:hash(inputs),checked:hash(record),story,hide,target,
    end:[n.t,v.final.phase,n.done?n.result.catchWhile:null],objects:throws.map(q=>[q.t,q.input.throws])};
}

export function controls(v){
  const {config:c,first,start,feed,visits}=v,{marks:m,drop,end,contact}=c,log=visits[0].log;
  const get=k=>log.find(q=>q.step===k),named=key=>log.find(q=>q.label===key);
  eq([first.seed,first.night,first.phase,first.player.room,first.step,first.brain,first.faults,start.source,start.light,
    start.game.steps,c.eye],[425,1,'night','office',0,null,[],'VR sticks and hands','right',0,640]);
  assert(Number.isSafeInteger(start.clock)&&start.clock>=0);
  eq([...new Set(log.map(q=>q.room))],['office','lobby','hall','corridor','staff']);
  eq(log.length,c.rows.length);
  let time=0,last=0;
  const frames=new Map();
  for(const [n,k,step,frame,d] of feed){
    assert(n>0&&n<=hz&&frame>last);last=frame;
    time+=n;eq([k,step],[start.clock+time,Math.min(time,end)]);
    visible(d,c.photos.includes('k'+time));frames.set(time,frame);
  }
  eq(time,end+(contact===null?0:24));
  for(const [i,q] of log.entries()){
    const r=c.rows[i],k=r.step;
    eq([q.label,q.step,q.clock,q.n,q.gameStep,q.frame,q.pad,q.axes,q.steer],
      [r.label,k,start.clock+k,r.n,Math.min(end,k),frames.get(k),[+r.grip,+!!r.trigger,+!!r.light],r.axes,r.steer],r.label);
    eq(q.phase,contact!==null&&k>=end?'caught':'night');
    if(q.phase==='night'&&q.state==='free'){
      near(q.inRig,r.pose);eq(q.pace,r.pace);
    }
    eq(q.holding,k>=1008&&(!drop||k<c.depart)?9:-1,'object at '+k);
    if(k>=m.stand&&k<=m.inpull5)near([q.x,q.z],[49.15,1.45]);
  }
  eq([named('ready').offered,named('take').grab,get(1014).holding],[true,true,9]);
  near([get(1014).x,get(1014).z],[45.35,6.25]);
  near([get(c.depart).x,get(c.depart).z],[45.35,6.25]);
  near([get(m.corner).x,get(m.corner).z],[49.15,6.25]);
  eq([get(c.depart).air,!!get(c.depart).throw,get(m.stand).torch],[drop,drop,!c.dark]);
  const taken=[];
  for(const key of ['in','out']){
    const opening=key==='in',first=m[key+'close'],k=m[key+'pull5'],a=m[key+'arrive'];
    if(!first||first>end)continue;
    const pre=get(first-1),start=get(first),last=get(k),base=+!opening;
    const point=opening?[49.02,1.05,1]:[49.35,1.32,.9],need=opening?.20:.15;
    eq([first+5,pre.pad,start.pad,pre.pulses,pre.edge.held,start.edge.held,pre.near],
      [k,[+!drop,0,0],[1,+!drop,0],base,false,true,true]);
    for(let i=0;i<=5;i++){
      const q=get(first+i),e=q.edge;
      eq([e.code,e.open,e.mode,e.need,e.held,q.use,q.pulses],['H6',true,key,need,true,i===5,base+Number(i===5)]);
      near(e.rest,point);near(q.hand,point.map((x,j)=>x+(need+.002)*i/5*e.way[j]));
      assert(Math.abs(e.d-Math.min(need,(need+.002)*i/5))<.0001);
    }
    eq([last.last.code,last.last.mode,last.last.step,k+1<=accept(k)],['H6',key,k-1,true]);
    const accepted=v.events.find(q=>q.step===accept(k)-1);
    eq([accepted.input.hide,accepted.input.leave],[opening?5:-1,!opening]);
    const transition=get(accept(k));
    if(transition.phase==='night')eq([transition.state,transition.cut],[opening?'entering':'exiting',1]);
    let clear=null;
    if(a<=end&&get(a).phase==='night'){
      const intro=get(a),x=log.find(q=>q.step>=a&&q.cut===0);
      eq([intro.state,intro.spot,intro.hidden],[opening?'hidden':'free',opening?'H6':null,opening?5:-1]);
      assert(x&&x.step-a<=fade&&get(x.step-1).cut>0);
      clear=x.step;eq(x.shell,opening);
      eq(log.filter(q=>q.step>=a&&q.step<=clear).length,clear-a+1);
    }
    taken.push({key,gesture:drop?'squeeze':'trigger',at:first,pulse:k,distance:mm(last.edge.d),accept:accept(k),
      arrive:a<=end?a:null,clear,pre:pre.prompt,whole:pre.bounds?.map(q=>q.whole)});
  }
  eq(log.filter(q=>q.use&&q.phase==='night').map(q=>q.step),taken.map(q=>q.pulse));
  if(contact!==null)eq([get(end).catchStep,log.at(-1).catchStep],[0,24]);
  return {labels:log.length,feeds:feed.length,taken};
}
// Counts of changed pixels and pixels with |difference in RGB sum|>9.
// Separately count changed pixels inside a 160-square projection grid.
export function change(a,b,n,head){
  eq([a.length,b.length],[n*n*6,n*n*6]);eq(n,640);
  return [0,1].map(e=>{
    const rays=new Set(head?.[e]??[]);
    let different=0,strong=0,under=0,bright=0,low=n,top=n,right=-1,bottom=-1,peak=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const j=3*(2*n*y+n*e+x);
      const d=a[j]-b[j],g=a[j+1]-b[j+1],z=a[j+2]-b[j+2];
      if(!d&&!g&&!z)continue;
      different++;const delta=d+g+z;peak=Math.max(peak,Math.abs(delta));
      if(Math.abs(delta)<=9)continue;
      strong++;if(delta>0)bright++;if(rays.has((y>>2)*160+(x>>2)))under++;
      low=Math.min(x,low);top=Math.min(y,top);right=Math.max(x,right);bottom=Math.max(y,bottom);
    }
    return {different,strong,bright,peak,box:strong?[low,top,right,bottom]:null,rays:rays.size,under};
  });
}
export async function pixels({dir,v},extra=null){
  const c=v.config,used=new Set(['visit.json.gz']),get=f=>{
    const t=join(dir,f);eq(realpathSync(t),resolve(t));assert(!used.has(f)&&lstatSync(t).isFile());
    used.add(f);return read(t);
  };
  const rows=[];
  for(const s of v.shots){
    const q=v.visits[0].log.find(q=>q.step===s.step),pair=c.pairs.includes(s.step);
    eq([s.label,s.frames.map(f=>f.mask)],['k'+q.step,pair?[false,true,false]:[false]]);
    for(const [i,f] of s.frames.entries()){
      visible(f.draws,true);eq(f.frame,q.frame+i);
      assert(f.unlike>0||q.cut>0);
    }
    const [live,without,restored]=await unpack(s,get,c.eye);
    const row={step:q.step,t:q.t,cut:q.cut,frame:q.frame,mask:pair,rgb:s.frames[0].image.rgb};
    if(pair){
      eq(s.who,c.who);assert(s.parts>0&&s.head?.length===2);
      assert(live.equals(restored),'zero-step redraw failed at '+q.step);
      row.eyes=change(live,without,c.eye,s.head);
    }
    if(extra)await extra(s,row,get,live);
    rows.push(row);
  }
  eq([...used].sort(),readdirSync(dir).sort());
  return rows;
}
export async function check(item){
  const {v,visit}=item;
  const rules=replay(v),hands=controls(v),eyes=await pixels(item);
  console.log('Rule',JSON.stringify(rules));console.log('Hands',rules.mode,JSON.stringify(hands));
  for(const r of eyes)console.log('RGB',rules.mode,JSON.stringify(r));
  return {visit,rules,hands,eyes};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir]=process.argv.slice(2);
  const b=await build();
  try{
    const outcome=await check(load(dir,design(mode,basename(dir)),b));
    console.log('Verified',mode,hash(outcome));
  }finally{b.site.clean();}
  process.exit(0);
}
