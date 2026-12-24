// R673. The player sees the moving frame. Do not count an AI event, a
// draw call, or a projected but hidden head as a visible creature. Measure
// the pixels contributed by the actual tablet separately from its prompt.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {verify} from './spill-software.mjs';
import {order,pictures,contact} from './spill-live.mjs';
import {sample as tablet} from './relay-eyes.mjs';
import {sample as probe} from './chiller-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
const eq=assert.deepStrictEqual,id=(m,k,age=0)=>[m,k,age].join(':');
const round=x=>+x.toFixed(6);
const fixed={restore:22215,walk:20610};

export async function sample(p,s,r,b){
  if(p.mode==='probe')return probe(p,s,r,b);
  const {mode:m,eye:n}=p,k=s.step,age=s.age??0,key=id(m,k,age);
  const q=await tablet(p,s,r,b),hit=k===contact[m],job=r.alerts[1],cur=r.cur;
  eq([q.same,q.k,q.m,q.age,q.t,q.phase,q.black,q.torch],
    [true,k,m,age,Math.floor((k-1)/15)/4,hit?'caught':'night',age===85,false],key);
  assert(b.live.equals(b.again)&&b.live.equals(b.held),key);
  eq(q.tablet,r.game.tablet,key+' tablet');
  eq([q.outage,r.alerts[0].fixedAt,r.alerts[0].worked],
    [k>17475&&!(k>fixed[m]),116.75,3],key);
  if(k>17475)eq([job.code,job.brokeAt,job.room],['J11',291.25,'office'],key);
  if(hit)eq([r.caught.who,r.catch.steps,q.prompt],['listener',age,null],key);
  if(p.chase){
    eq([q.cover,q.tablet,q.shown,s.parts,s.rig.length],['free',false,true,19,9],key);
    const contrast=score(b.live,b.enemy,b.again,n,s.head);
    for(const [i,e] of q.eyes.entries()){
      const c=contrast[i];
      for(const [k,x] of Object.entries(e.seen))eq(x,c[k],key+' '+i+' '+k);
      if(!e.parts.length)eq([c.changed,c.projected],[0,0],key+' outside');
      e.grid=c.grid;
    }
  }
  const edge=cur?.code==='H7'&&cur.mode==='out'
    ?[Math.round(1000*(r.hand[0]-53.75))+0,Math.round(1000*cur.d),cur.held,cur.spent,r.pulses,r.intent.use]:null;
  const tip=r.game.focus?.kind==='job'&&r.game.focus.i===10?r.grasp.tip:null;
  const travel=tip?round(1000*(36.2-tip[2])):null;
  return {...q,room:r.player.room,hidden:r.player.hidden,edge,travel,worked:job?.worked??null,
    fix:job?.fixedAt??null,down:r.recorder?.pressed??null,use:r.recorder?.use??null,
    actor:r.actors[2],head:[r.head.x,r.head.y,r.head.z],at:r.figures[2].at,
    alert:r.tabletWords?.lines??null,grip:r.controls.left.buttons[1],hand:r.hand};
}

function evaluate(views){
  const lookup=new Map(views.map(q=>[id(q.m,q.k,q.age),q]));eq(lookup.size,views.length);
  const at=(...args)=>{const k=id(...args);assert(lookup.has(k),k);return lookup.get(k);};
  const records=[],chase=[],clipped=[],masked=[],dark=[],reach=[];
  for(const m of order)eq(views.filter(r=>r.m===m).map(q=>[q.k,q.age]),
    [...pictures[m].map(k=>[k,0]),...contact[m]?[6,22,42,85].map(a=>[contact[m],a]):[]],m);
  for(const q of views){
    const {m,k,age,eyes}=q,key=id(m,k,age);
    if(m==='probe')continue;
    const words=eyes.map(e=>(contact[m]?e.crop:e.words)?.out??0);
    if(words.some(Boolean))clipped.push([key,...words]);
    if(q.range.some(e=>!e.lit))dark.push([key,q.black,q.dark]);
    if(contact[m]){
      chase.push([key,q.room,q.mode,q.pace,...eyes.map(e=>[e.state,e.parts.length,
        e.seen.changed,e.seen.strong,e.seen.projected,e.seen.headStrong,e.grid.clears])]);
      if(eyes.some(e=>e.words?.both))masked.push([key,...eyes.map(e=>e.words?.both??0)]);
      continue;
    }
    if(q.travel!==null)reach.push([key,q.travel,q.down,q.use,q.worked,q.signal]);
    if(!q.tablet)continue;
    eq(q.strip,q.alert);eq(q.face,q.outage?'card':'picture');
    eq(q.card,q.outage?['No picture.','The camera server is down.']:null);
    eq(q.strip[1],q.outage?'Broken: Cameras (Security office)':'Nothing broken right now.');
    const counts=eyes.map(e=>{
      const face=e.face.parts[0],tiles=e.tiles.parts,rows=e.strip.parts;
      const all=[face,...tiles,...rows];
      eq([tiles.length,rows.length],[9,4]);
      const lost=all.reduce((s,a)=>s+a.lost,0),ink=all.reduce((s,a)=>s+a.ink,0);
      return [face.visible,face.bright,tiles.filter(a=>a.bright).length,
        rows[0].bright,rows[1].bright,lost,ink];
    });
    records.push([key,q.cam+1,q.face,q.exposure,...counts]);
  }
  for(const [k,arm] of [[17584,[151,0,false,false,3,false]],[17604,[0,0,true,false,3,false]],
    [17610,[149,149,true,false,3,false]],[17611,[151,150,true,true,4,true]]])
    eq(at('restore',k).edge,arm,'inside edge '+k);
  eq([17611,17626,17671].map(k=>at('restore',k).cover),['hidden','exiting','free']);
  for(const m of ['shallow','restore']){
    const q=at(m,21741),a=at(m,22403),done=m==='restore';
    eq([Math.round(q.travel),q.down,q.use,q.worked],[done?8:5,done?0:-1,done,0]);
    eq([a.room,a.worked,a.cam,a.face,a.outage],['office',done?8:0,1,done?'picture':'card',!done]);
    const twin=at(done?'shallow':'restore',22403);
    eq([a.lens,a.position,a.head,a.t],[twin.lens,twin.position,twin.head,twin.t]);
    assert.notEqual(a.live,twin.live);
  }
  for(const [m,end] of Object.entries(fixed)){
    const q=at(m,end+1),last=at(m,pictures[m].at(-1));
    eq([q.fix,q.worked,q.signal,q.prompt],[end/60,8,'#30d060',null]);
    eq([last.face,last.cam,last.strip[1]],['picture',1,'Nothing broken right now.']);
  }
  for(const [m,k] of Object.entries(contact)){
    eq([at(m,k-1).mode,at(m,k).phase,at(m,k,85).black],['hunt','caught',true]);
    for(const age of [22,42])assert(at(m,k,age).eyes.every(e=>e.seen.headStrong>0&&e.grid.clears),id(m,k,age));
  }
  const out={chase,records,reach,clipped,masked,dark};
  for(const [k,a] of Object.entries(out))console.log(k,JSON.stringify(a));
  return out;
}

export async function audit(w='out/work'){
  const {visits,views,...rest}=await verify(w,sample);
  eq(Object.keys(visits),order);eq(views.length,58);
  return {...rest,findings:evaluate(views),views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...other]=process.argv.slice(2);eq(other,[]);assert(['write','read','scan'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const record=await audit(),b=Buffer.from(JSON.stringify(record)+'\n'),path='out/work/pixels520.json';
  if(op==='write')fs.writeFileSync(path,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(path)));
  console.log('Evidence',sha(b),b.length,hash(record.findings));
}
