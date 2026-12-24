// R669. A glance out of H20. The moving eyes, not the brighter of two
// redraws, are the evidence. Test the bulb mesh separately from its
// illumination. Attribute no body contrast to pixels affected by the bulb.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {cloud} from './lattice-run.mjs';
import {order,ages,compareShell} from './lattice-live.mjs';
import {sample as screen} from './relay-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const diff=(x,y,i)=>x[i]!==y[i]||x[i+1]!==y[i+1]||x[i+2]!==y[i+2];

// Comparing the no-bulb frame directly with the empty one can count a
// stalk / face revealed ONLY by removing the bulb. Keep those RGBs out.
// All masks preserve the light, scenery, pose and camera time.
export function isolate(live,noLamp,noBulb,n,head){
  const empty=Buffer.from(noLamp);
  for(let i=0;i<empty.length;i+=3)if(diff(live,noBulb,i)){
    empty[i]=live[i];empty[i+1]=live[i+1];empty[i+2]=live[i+2];
  }
  const grid=contrast(live,empty,n);
  return [0,1].map(e=>{
    const bulb=compareEye(live,noBulb,n,e,head[e]);
    const body=compareEye(live,empty,n,e,head[e]);
    return {bulb:{changed:bulb.changed,strong:bulb.strong,box:bulb.box},
      body:{changed:body.changed,strong:body.strong,inside:body.inside,headStrong:body.headStrong,
        projected:body.projected,box:body.box,grid:grid[e]}};
  });
}
export async function sample(p,s,r,b){
  const n=p.eye,m=p.mode,k=s.step,a=s.age??0,id=[m,k,a].join(':');
  const g=r.game,h=r.head,actor=r.actors[1],model=r.figures[1];
  // The title step (v.first) owns the night and seed; observe() checks
  // that start. Per-display packets carry the actors, not title fields.
  eq([s.actor,actor.id,model.name,p.query.seed,s.source.light],[1,'lamp','lamp',12,s.source.bulb],id);
  eq([g.phase,g.hidden],k<4441?['free',-1]:k<4516?['entering',19]:['hidden',19],id);
  eq([r.phase,r.t],m==='read'&&k===4891?['caught',81.5]:['night',Math.floor((k-1)/15)/4],id);
  eq([!!b.slot,!!b.slotBulb,!!b.slotPursuer],Array(3).fill(m==='dark'&&compareShell.includes(k)),id);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),id+' moving RGB not recovered');
  const q=await screen(p,s,r,b),all=score(b.live,b.pursuer,b.again,n,s.head);
  const body=isolate(b.live,b.pursuer,b.bulb,n,s.head);
  const slot=b.slot&&isolate(b.slot,b.slotPursuer,b.slotBulb,n,s.head);
  const root=s.source.root,dist=round(Math.hypot(h.x-root[0],h.z-root[2]));
  const hud=!!s.draw.drawn;
  eq([!!b.clear,!!b.clearPursuer],[hud,hud],id);
  for(const [e,eye] of q.eyes.entries()){
    if(hud){
      const calls=s.draw.calls.filter(([face,i])=>face==='strip'&&i===e).length;
      eq(calls,m==='read'&&k===4891&&[12,16].includes(a)?0:1,id+' strip '+e);
      if(!calls){
        assert(eye.strip.bounds[1]>=n);
        eq(eye.strip.parts.map(p=>[p.pixels,p.visible]),Array(4).fill([0,0]));
      }
    }
    const v=all[e],x=body[e];
    assert(x.body.changed<=v.changed&&x.body.strong<=v.strong&&x.body.inside<=v.inside,id);
    assert(x.body.headStrong<=x.body.inside&&x.body.inside<=x.body.projected);
    const uncovered=hud&&compareEye(b.clear,b.clearPursuer,n,e,s.head[e]);
    // 'clear' masks BOTH the tablet and the instruction; never attribute
    // a gain here to only one of them, or count it as player visibility.
    const withoutHUD=hud?[uncovered.changed,uncovered.strong,uncovered.headStrong]:null;
    Object.assign(eye,{...x,all:v,withoutHUD,shellOff:slot?.[e]??null});
    if(q.dark===1||q.black)eq([q.range[e].lit,v.changed],[0,0],id);
  }
  return {...q,mode:actor.mode,actor,shown:model.shown,root,dist,head:[h.x,h.y,h.z],
    bulb:s.source.bulb,power:s.source.power,player:r.player.hidden,device:g.tablet,
    hand:r.controls.left.buttons[1],pull:r.cur?.mode==='in'?round(r.cur.d):null,
    spent:r.cur?.spent??null,grip:r.cur?.held??null,words:r.tabletWords?.lines??null};
}

const paired=(q,fn)=>q.eyes.map(fn);
export function evaluate(views,stats){
  const key=(m,k,a=0)=>[m,k,a].join(':'),by=new Map(views.map(q=>[key(q.m,q.k,q.age),q]));
  eq([views.length,by.size],[107,107]);eq(stats.map(q=>q.mode),order);
  const at=(...p)=>{const q=by.get(key(...p));assert(q,key(...p));return q;};
  const calls=Object.fromEntries(stats.map(q=>[q.mode,q.callbacks]));
  const contacts=views.filter(q=>q.phase==='caught');
  eq(contacts.map(q=>q.age),[0,...ages]);
  for(const q of contacts){
    eq([q.m,q.k,q.black,q.prompt,q.player],['read',4891,q.age>84,null,'H20']);
    if(!q.black)assert(q.range.every(e=>e.lit>0));
  }
  const through=views.filter(q=>q.m==='dark'&&q.k>=4531&&q.k<=5026&&(q.k-4531)%15===0);
  eq(through.map(q=>q.k),Array.from({length:34},(_,i)=>4531+i*15));
  const clip=[],under=[],unclear=[],miss=[],glowOnly=[],slits=[],boards=[],summary=[];
  for(const q of views){
    const label=[q.m,q.k,q.age];
    const errors=paired(q,e=>e.words?.out??0);
    if(errors.some(Boolean))clip.push([...label,...errors]);
    if(q.tablet)boards.push([...label,q.exposure,paired(q,e=>[e.face.inFrame,e.face.parts[0].visible,
      e.tiles.parts.filter(a=>a.visible>0).length,e.strip.parts.reduce((n,p)=>n+p.visible,0),
      e.all.strong,e.withoutHUD[1]])]);
    if(q.m==='dark'&&compareShell.includes(q.k)){
      slits.push([q.t,q.k,paired(q,e=>[e.body.strong,e.shellOff.body.strong,e.bulb.strong,
        e.shellOff.bulb.strong,e.body.headStrong,e.shellOff.body.headStrong])]);
    }
  }
  for(const q of through){
    eq([q.cover,q.player,q.phase,q.torch,q.tablet,q.black,q.head],
      ['hidden','H20','night',false,false,false,[59.2,1.62,32.2]]);
    const row=[q.k,q.t,q.dist,q.mode,paired(q,e=>[e.body.strong,e.bulb.strong,
      e.body.headStrong,e.body.grid.changed,e.body.grid.meanDifference,e.body.grid.clears])];
    summary.push(row);
    if(q.eyes.some(e=>!e.body.strong))miss.push(q.k);
    if(q.eyes.some(e=>!e.body.grid.clears))unclear.push(q.k);
    if(q.eyes.some(e=>!e.body.strong&&e.bulb.strong))glowOnly.push(q.k);
    if(q.eyes.some(e=>!e.body.headStrong))under.push(q.k);
  }
  eq(slits.map(s=>s[1]),compareShell);
  const near=(lo,hi,sign)=>through.filter(q=>q.k>=lo&&q.k<=hi)
    .reduce((a,b)=>(a.dist-b.dist)*sign<=0?a:b);
  const render=[near(4531,4696,1),near(4696,4846,-1),near(4846,5026,1)]
    .map(q=>[q.k,q.t,q.dist,q.root]);
  const early=at('read',4876),late=at('wait',5176),end=at('read',4891,85);
  eq([early.mode,late.mode,end.black,at('dark',5176).mode],['open','patrol',true,'patrol']);
  const catchRows=contacts.map(q=>[q.age,q.black,paired(q,e=>[e.body.strong,e.bulb.strong,e.body.headStrong])]);
  const findings={calls,render,clip,under,unclear,miss,glowOnly,slits,boards,catchRows,summary};
  for(const [k,y] of Object.entries(findings))console.log(k,JSON.stringify(y));
  return findings;
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);
  eq(Object.keys(visits),order);
  return {...record,findings:evaluate(views,record.stats),views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const obj=await audit(),b=Buffer.from(JSON.stringify(obj)+'\n'),file='out/work/pixels516.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(b),b.length,hash(obj.findings));
}
