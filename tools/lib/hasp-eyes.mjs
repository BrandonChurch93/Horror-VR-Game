// R674. Count the cabinet, the security image and the threat in the two
// submitted eyes. A drawn surface need not have any pixels in the eye.
// An enemy mask is NOT taken when the tablet is being measured.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {inspect} from './hasp-run.mjs';
import {order,pictures,contact} from './hasp-live.mjs';
import {sample as cabinet} from './portico-eyes.mjs';
import {sample as probe} from './chiller-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
const eq=assert.deepStrictEqual,id=(m,k,age=0)=>[m,k,age].join(':');
const green='#30d060',clear='Nothing broken right now.',fault='Broken: Open case (Antiquities)';
const ages=[6,22,42,85],rounded=x=>+x.toFixed(6);

// Use the rendered root, not the actor's last rule position. The two
// differ on a running step. This says where to turn, not whether a limb
// was on screen. Only the per-eye subtraction can answer the latter.
export function direction(head,figure){
  const dx=head.x-figure.at[0],dz=head.z-figure.at[2];
  const metres=Math.hypot(dx,dz),rad=Math.PI/180;
  assert(Number.isFinite(metres)&&metres>0&&Number.isFinite(head.yaw));
  const diff=Math.atan2(dx,dz)-head.yaw*rad;
  return {degrees:rounded(Math.atan2(Math.sin(diff),Math.cos(diff))/rad),metres:rounded(metres)};
}

export async function sample(p,s,r,b){
  if(p.mode==='probe')return probe(p,s,r,b);
  const q=await cabinet(p,s,r,b),{m,k,age}=q,key=id(m,k,age),hit=k===contact[m];
  const a=r.actors[s.actor],c=r.cur,j=r.alerts[2],parts=r.cabinet?.parts;
  const refresh=key==='secure:36213:0';
  eq([q.same,q.k,q.age,q.t,q.phase,q.black,q.outage,q.cam,r.alerts[0].fixedAt,r.alerts[1].fixedAt],
    [!refresh,s.step,s.age??0,Math.floor((k-1)/15)/4,hit?'caught':'night',age===85,false,1,116.75,343.5],key);
  assert(b.held.equals(b.again),key);
  eq(b.live.equals(b.held),!refresh,key);
  if(refresh){
    // Counts use pixel centres. The second reader checks the ten
    // boundary pixels against the actual footprint of the feed.
    // At the peak the green channel goes from 223 to 10. Subtract
    // in number space; an eight-bit signed difference wraps here.
    eq([q.exposure,q.face,q.redraw],[10,'picture',[[1862,8,213],[1891,2,213]]]);
  }else eq(q.redraw,null);
  if(hit)eq([r.catch.steps,r.caught.who,q.prompt],[age,m==='now'?'statue':'listener',null],key);
  if(j)eq([j.code,j.brokeAt,j.room],['J7',522.5,'antiq']);
  const dropping=hit&&age>0&&q.pressed;
  eq(q.tablet,q.pressed&&(!dropping||age<17),key+' screen');
  eq(!!r.tabletWords,q.pressed&&!dropping,key+' message');
  if(q.tablet){
    eq([q.face,q.card,q.strip],['picture',null,
      [q.nightClock+'    Camera 2 of 9: Great Hall',j?.fixedAt===-1?fault:clear]],key);
    if(!dropping)eq(q.strip,r.tabletWords.lines,key+' current message');
  }
  if(b.pursuer){
    const counts=score(b.live,b.pursuer,b.again,p.eye,s.head);
    for(const [e,row] of q.eyes.entries()){
      const u=counts[e];
      for(const [name,v] of Object.entries(row.body))eq(v,u[name],key+' '+e+' '+name);
      row.grid=u.grid;
      if(q.black||q.dark===1)eq(row.body.changed,0,key+' cut');
    }
  }
  const handle=c?.code==='H22'?[c.mode,rounded(c.d*1000),c.held,c.spent,r.pulses,r.intent.use]:null;
  const figure=r.figures[s.actor];eq(figure.name,a.id);
  return {...q,hide:r.player.hidden,grip:r.controls.left.buttons[1],handle,dropping,direction:direction(r.head,figure),
    head:[r.head.x,r.head.y,r.head.z],hand:r.hand,sees:a.sees,at:r.figures[s.actor].at,
    worked:j?.worked??null,parts:parts?.map(t=>[rounded(t.value),t.held])??null};
}

export function evaluate(views){
  const map=new Map(views.map(q=>[id(q.m,q.k,q.age),q]));eq(map.size,views.length);
  const get=(...args)=>{const key=id(...args);assert(map.has(key),key);return map.get(key);};
  const figures=[],screens=[],lever=[],hands=[],clipped=[],dark=[],overlaps=[];
  for(const m of order)eq(views.filter(v=>v.m===m).map(q=>[q.k,q.age]),
    [...pictures[m].map(k=>[k,0]),...contact[m]?ages.map(a=>[contact[m],a]):[]],m);
  for(const q of views){
    const {m,k,age,eyes}=q,key=id(m,k,age);
    if(m==='probe')continue;
    if(q.handle)hands.push([key,q.cover,q.hide,...q.handle]);
    const cut=eyes.map(a=>a.words?.out??0);
    if(cut.some(Boolean))clipped.push([key,...cut]);
    if(q.range.some(r=>!r.lit))dark.push([key,q.black,q.dark,...q.range.map(r=>r.peak)]);
    if(q.tablet){
      const values=eyes.map(e=>{
        const face=e.face.parts[0],tiles=e.tiles.parts,lines=e.strip.parts;
        eq([tiles.length,lines.length],[9,4]);
        const all=[face,...tiles,...lines],lost=all.reduce((n,p)=>n+p.lost,0);
        return [face.visible,tiles.filter(t=>t.bright>0).length,lines[0].bright,lines[1].bright,
          lines[1].visible,lost,all.reduce((n,p)=>n+p.ink,0)];
      });
      screens.push([key,q.exposure,q.strip[1],...values]);
      if(values.some(x=>x[5]||x[6]))overlaps.push([key,...values.map(x=>x.slice(5))]);
      for(const e of eyes)assert(!e.body&&!e.grid,key+' no enemy subtraction');
    }else{
      figures.push([key,q.room,q.actor,q.action,q.sees,...eyes.map(e=>{
        const b=e.body;
        assert(b&&b.changed>=b.strong&&b.projected>=b.inside&&b.inside>=b.headStrong,key);
        return [b.changed,b.strong,b.projected,b.headStrong,e.grid.clears];
      })]);
    }
    if(eyes[0].door){
      eq([q.room,q.torch,q.tablet],['antiq',true,false],key);
      lever.push([key,q.parts,q.worked,q.led,...eyes.map(a=>[
        a.door.drawn,a.key.drawn,a.door.lost,a.key.lost,a.door.altered,a.key.altered,
        a.tell.red,a.tell.green,a.lens.red,a.lens.green,a.tell.ink+a.lens.ink])]);
    }
  }
  const live=k=>get('secure',k);
  for(const [m,k] of Object.entries(contact)){
    const before=get(m,k-1),after=get(m,k,22);
    assert(Math.abs(before.direction.degrees)>90,m+' approach behind the guard');
    assert(Math.abs(after.direction.degrees)<90,m+' lunge in front');
  }
  const a=get('pull',21379),b=live(21379);
  eq([a.lens,a.position,a.head,a.handle[0]],[b.lens,b.position,b.head,'in']);
  eq([a.handle,b.handle],[['in',198.42057,true,false,4,false],['in',200,true,true,5,true]]);
  eq([get('pull',21511).cover,live(21391).cover,live(21511).cover,live(21511).hide],
    ['free','entering','hidden','H22']);
  eq([live(32134).handle,live(32135).handle,live(32191).cover],
    [['out',148.999983,true,false,5,false],['out',150,true,true,6,true],'free']);
  eq([32737,34225,34873,35914].map(k=>live(k).room),['lobby','paintings','paintings','antiq']);
  eq([live(35986).parts[0][1],live(36046).parts[1][1],live(36091).parts[1][1]],[true,true,true]);
  for(const [m,k] of [['now',35535],['secure',36135]]){
    const last=get(m,k),done=get(m,k+31);
    eq([last.fixed,last.worked,last.parts[1],done.fixed,done.led,done.worked,done.parts[1]],
      [-1,2.75,[88.8,true],k/60,green,3,[90,false]]);
  }
  eq([live(36136).led,live(36136).fixed,live(36136).prompt,live(36259).phase,live(36259).t],
    [green,602.25,null,'night',604.25]);
  eq(screens.map(r=>r[0]),['now:35595:0','now:35596:0','now:35596:6',
    'secure:20805:0','secure:31412:0','secure:36213:0']);
  eq([live(31412).hide,live(31412).strip[1],live(36213).strip[1]],['H22',fault,clear]);
  for(const m of Object.keys(contact)){
    const k=contact[m],v=[0,...ages].map(a=>get(m,k,a));
    eq(v.map(q=>q.phase),Array(v.length).fill('caught'));
    eq(v.at(-1).range.map(a=>a.peak),[0,0]);
    if(m==='now'){
      eq(v.map(q=>q.pressed),[true,true,true,true,true]);
      eq(v.map(q=>q.tablet),[true,true,false,false,false]);
      eq(v.map(q=>q.exposure),Array(v.length).fill(get(m,k-1).exposure));
      eq(v[1].strip,v[0].strip);
    }
  }
  const out={figures,screens,lever,hands,clipped,dark,overlaps};
  for(const [name,list] of Object.entries(out))console.log(name,JSON.stringify(list));
  return out;
}

export async function audit(w='out/work'){
  const {visits,views,...record}=await inspect(w,sample);
  eq(Object.keys(visits),order);eq([views.length,record.totals.packets],[53,5288]);
  return {...record,findings:evaluate(views),views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['write','read','scan'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const r=await audit(),b=Buffer.from(JSON.stringify(r)+'\n'),file='out/work/pixels521.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(fs.readFileSync(file).equals(b));
  console.log('Evidence',sha(b),b.length,hash(r.findings));
}
