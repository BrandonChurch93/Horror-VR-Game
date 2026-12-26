// R718. J9 is job number TWO this night. Completing it must not
// acknowledge J2 or remove the noise mask. Compare three clocks:
// controller movement, the rules' earned quarter-seconds and the LCD.
import assert from 'node:assert/strict';
import {hash,dt,hz,per,map,rules} from './listener-walk.mjs';
import {clockText} from '../../src/game/session.js';
import {feeds} from './tablet-motion-pixels.mjs';
import {leaf,cable,stand} from './intercom-route.mjs';

const eq=assert.deepStrictEqual;
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const job=code=>map.jobs.find(j=>j.code===code);
const phone=job('J2'),pa=job('J9'),broke=16695,paid=18870;
const swings=[18735,18750,18765,18780],pulls=[18825,18840,18855,18870];
const tasks=k=>[...k>=2910?[phone]:[],...k>=broke?[pa]:[]];
const fixed=(m,k)=>m==='later'&&k>=paid;
const work=(m,k)=>dt*[...swings,...m==='later'?pulls:[]].filter(x=>x<=k).length;
const completed=(m,k,j)=>j===pa&&fixed(m,k)?paid/hz:-1;
const rounded=v=>+v.toFixed(6);
eq([dt,hz,per,phone.secs,phone.place,pa.secs,pa.place],[.25,60,15,4,'Staff room',2,'Sculpture court']);

export function ledger(v){
  const m=v.mode,entries=[],orders=[],counts=[],banners=[];
  for(const b of v.beats){
    const {step:k,witness:w}=b,active=tasks(k),value=work(m,k);
    const assertAt=m+' repair count '+k;
    eq(b.jobs,active.map(j=>[j.code,completed(m,k,j)]),assertAt);
    eq(b.progress,active.map(j=>[j.code,j===pa?value:0]),assertAt);
    eq([w.t,w.pa,w.mask],[k/hz,k>=broke&&!fixed(m,k),k>=2910],assertAt);
    if(b.input.fix!==-1)orders.push([k,b.input.fix]);
    if(b.input.tablet)banners.push(k);
    for(const e of b.events)if(['break','fixed'].includes(e.type))entries.push([k,w.t,e.type,e.job]);
    counts.push([k,b.jobs,b.progress,w.pa,w.mask,b.input.fix,b.input.tablet]);
  }
  eq(entries,[[2910,48.5,'break','J2'],[16695,278.25,'break','J9'],
    ...m==='later'?[[18870,314.5,'fixed','J9']]:[]]);
  eq(orders,(m==='early'?[]:m==='later'?[...swings,...pulls]:swings).map(k=>[k,1]));
  return {entries,orders,banners,counts:hash(counts)};
}

// This guard names the jobs in the order in which they broke, not in
// room or numerical order. Check all four displays per lift (including
// the two BEFORE the new camera exposure) and the closing animation.
export function tablet(v,p){
  const passes=[],moving=v.log.filter(r=>r.phase!=='caught');
  const times=feeds({...v,log:moving,cams:v.cameras},passes),strips=[];
  eq(times,p.windows.flatMap(([first,last])=>[first,last-1]));
  const seen=new Map(v.shots.map(s=>[s.index,s]));
  let up=0,rows=[];
  for(const r of v.log.slice(2)){
    const k=r.game.steps,show=p.windows.some(([first,last])=>k>=first&&k<last);
    const id=p.mode+' Camera 1 at '+k,s=seen.get(r.i);
    for(let i=0;i<r.controls.n;i++){
      up+=((show?1:0)-up)*.25;
      if(!show&&up<.01)up=0;
    }
    eq([r.game.tablet,r.tablet],[show,up>0],id);
    if(show){
      const left=tasks(k).filter(j=>completed(p.mode,k,j)<0);
      const jobs=left.map((j,i)=>({code:j.code,row:i+2,words:(j===phone?'Phone':'PA')+' ('+j.place+')'}));
      const clock=clockText(r.t,rules.night);
      rows=[clock+'    Camera 1 of 9: Lobby',...jobs.map((x,i)=>(i?'        ':'Broken: ')+x.words)];
      const q=r.tabletWords;
      eq([r.onGlove,r.game.cam,q.noPicture,q.clock,q.camera,q.cameras,q.name,q.lines,q.jobs],
        [true,0,null,clock,1,9,'Lobby',rows,jobs],id);
      eq(q.sheet,'Broken: '+left.map(j=>j.what+' ('+j.place+')').join('; '),id);
    }else eq(r.tabletWords,null,id);
    if(!s)continue;
    const lens=times.filter(t=>t<=k).length-1;
    eq([s.draw.drawn,s.draw.strip,s.draw.camera],[up>0,up>0?rows:[],lens],id);
    for(const f of [s.frames[1],s.frames.at(-1)])eq([f.copy,f.rgb],['live',s.frames[0].rgb],id);
    if(show){
      eq(times[lens],k,id+' fresh feed');
      strips.push([k,r.t,lens,rows]);
    }
  }
  eq(strips.map(q=>q[0]),p.mode==='still'?[p.labels.remaining]:p.windows.map(([,b])=>b-1));
  return {times,strips,passes,images:hash(v.cameras.map(c=>[c.step,c.hash,c.lit]))};
}

// The XR grip position is a world point, not a raw controller reading.
// Compare with the unrounded centre of the intended hand stroke. Do
// not conflate a change in hinge angle with time credited to the job.
const world=([x,y,z])=>[stand[0]+z,y,stand[1]-x];
export function hand(v,p){
  const l=p.labels,m=p.mode;
  if(p.caught){assert(p.last<l.stand);return null;}
  const rows=[],signs=[],samples=[],squeeze=[];
  for(const r of v.log.filter(r=>r.game.steps>=l.hold)){
    const k=r.game.steps,id=m+' cupboard '+k,q=r.cupboard;
    const j=r.alerts.find(a=>a.code===pa.code),done=fixed(m,k);
    const colour=done?'#30d060':r.t*2%1<.5?'#ff2a1a':'#400000';
    eq([r.game.phase,r.player.room,r.game.torch,r.controls.right.buttons[1]],
       ['free',pa.room,k>=l.atPanel,0],id);
    const [door,plug]=q.parts;
    eq([q.real,q.adopted,door.kind,plug.kind,r.pieces],[false,false,'leaf','slide',[]],id);
    eq([j.worked,j.fixedAt,q.broken,r.tell.set,r.tell.colour],
      [work(m,k),completed(m,k,pa),!done,colour,colour],id);
    const a=k>=l.takeDoor&&k<l.looseDoor,b=k>=l.takePlug&&k<l.loosePlug;
    eq(r.controls.left.buttons[1],Number(a||b),id+' grip');
    if(a||b){
      const start=a?l.takeDoor:l.takePlug,n=(k-start)/per;
      assert(Number.isInteger(n)&&n>=0&&n<=4);
      const target=world(a?leaf(n/4):cable(m==='still'?0:n/4));
      const gap=Math.hypot(...target.map((x,i)=>x-r.grasp.grip[i]));
      assert(gap<1e-5,id+' grip position '+gap);
      if(n===0){
        eq([door.held,plug.held,q.turn],[a,b,a?0:1],id+' fresh squeeze');
        squeeze.push(k);
      }
      if(n<4||m==='still'&&b)eq([door.held,plug.held],[a,b],id+' held');
      samples.push([k,r.t,a?'door':'plug',n,a?n*22.5:m==='still'?0:n*30,j.worked,
        q.turn,door.held,plug.held,r.grasp.grip.map(rounded),rounded(gap),colour]);
    }
    if(k===l.looseDoor||k===l.loosePlug)eq([door.held,plug.held],[false,false],id+' let go');
    if(signs.at(-1)?.[1]!==colour)signs.push([k,colour]);
    rows.push([k,j.worked,j.fixedAt,q.turn,door.local,plug.local,r.grasp?.grip,r.prompt,colour]);
  }
  eq([squeeze,samples.length],[[18722,18814],10]);
  const initial=at(v,l.hold),open=at(v,l.swing4),finish=at(v,l.pull4),last=at(v,l.outside);
  eq([initial.cupboard.turn,open.cupboard.turn,open.prompt,finish.prompt,last.prompt],
     [0,1,'Take the plug and pull it straight out (1.0 s)',...m==='still'?[open.prompt,open.prompt]:[null,null]]);
  const lastWork=last.alerts.map(j=>[j.code,j.worked,j.fixedAt]);
  eq(lastWork,[['J2',0,-1],m==='still'?['J9',1,-1]:['J9',2,314.5]]);
  return {samples,signs,lastWork,trace:hash(rows)};
}
