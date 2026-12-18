// R431 B — test what was shown, what was in reach and what happened separately.
// Read a saved batch again: node tools/lib/grab-offer-check.mjs BUILD DIR [DIR ...]
import q from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {routePlan} from './grab-route-plan.mjs';

const close=(x,y)=>q(Math.abs(x-y)<1e-7,'observed '+x+', wanted '+y);
const pair=(a,b)=>{q.equal(a.length,b.length);a.forEach((x,i)=>close(x,b[i]));};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const pos=o=>[o.x,o.z];
const key=(e)=>[e.type,e.key,e.step];
function walk(report,row,offer){
  q(!report.free);q.deepEqual(row.puts,[]);
  const {commands,ticks,rooms,seed}=row.route;
  q.equal(seed,report.seed);q.equal(commands.at(-1).end.step,offer.body);
  const places=['office','lobby','hall','corridor','workshop'];
  if(row.name==='through')places.push('dock');
  q.deepEqual(rooms,places);
  const keys=[],pixels=[];
  let at=row.start;
  for(const [i,c] of commands.entries()){
    const a=row.snapshots[i],e=c.end;
    if(c.dx||c.dy)pixels.push([at,c.dx||0,c.dy||0,0,true]);
    for(const k of c.keys)keys.push(['keydown',k,at]);
    if(c.click)keys.push(['mousedown',0,at],['mouseup',0,at]);
    at+=c.n;
    for(const k of [...c.keys].reverse())keys.push(['keyup',k,at]);
    q.deepEqual([a.stage,a.body,a.step,a.pace,a.holding],[c.label,e.step,at,e.pace,e.held]);
    pair(a.at,e.at);pair([a.look.yaw,a.look.pitch],[e.yaw,e.pitch]);
    for(const o of e.items){
      const actual=a.obj.find(k=>k.code===o.code);
      q.equal(actual.broken,o.broken);pair(pos(actual),o.at);
    }
  }
  q.deepEqual(row.moves.filter(m=>m[1]||m[2]),pixels);
  q.deepEqual(row.events.slice(0,offer.eventCount).filter(e=>e.key!=='Enter').map(key),keys);
  const seen=row.ticks.filter(t=>t[0]<offer.body);
  q.equal(seen.length,ticks.length);q.equal(seen.length,Math.ceil(offer.body/report.bpr));
  seen.forEach((t,i)=>pair(t,ticks[i]));
}

export function checkOffers(report,row,map,rules){
  const {free,dt,bpr}=report,{name,events,snapshots,keys}=row;
  const edge=name==='edge',broken=name==='break',tablet=name==='tablet',drag=name==='drag';
  const held=name==='held',release=held&&free,travel=edge||name==='through';
  const moving=!(tablet||drag);
  q(['run','first','held','break','edge','through','tablet','drag'].includes(name));
  q.equal(report.tier,'desktop');q.equal(report.seed,1);
  q.equal(typeof free,'boolean');q(dt>0&&Number.isInteger(bpr)&&bpr>0);
  const view=[report.size.width,report.size.height];
  const order=travel?row.route.commands.map(c=>c.label):['home','carrying','flight','landed','offer'];
  if(tablet)order.push('up');
  order.push('result');
  if(held)order.push('released');
  if(tablet)order.push('down');
  order.push('settled');
  if(!release)order.push('retry','carried');
  q.deepEqual(snapshots.map(a=>a.stage),order);
  q.deepEqual(row.ticks.map(t=>t[0]),Array.from({length:Math.ceil(snapshots.at(-1).body/bpr)},(_,i)=>i*bpr));
  const codes=['N3','N7'],idx=code=>({N3:2,N7:6})[code];
  const want=(code,verb)=>{
    const o=map.noise.find(x=>x.code===code);
    return 'Click: '+verb+' '+o.throw+' ('+o.name+')';
  };
  const at=label=>{const a=snapshots.filter(s=>s.stage===label);q.equal(a.length,1,label);return a[0];};
  const offer=at(edge?'nearby':'offer'),event=tablet?at('up'):offer;
  const result=at('result'),settled=at('settled'),target=moving?'N7':'N3';
  const click=n=>[['mousedown',0,n],['mouseup',0,n]];
  const sameView=(e,a)=>{
    for(const k of ['step','body','dom','visible','prompt','shown','bodyOffer','nearest','tablet','pickupInDom','locked'])
      q.equal(e[k],a[k],name+' event '+k);
    q.deepEqual(e.viewport,view);q.deepEqual(e.box,a.box);
  };
  q.deepEqual(row.errors,[]);q.deepEqual(row.bad,[]);q(row.files>0);q.equal(row.served,report.hash);
  q.equal(row.mouse.locked,!free);q.equal(row.mouse.free,free);q.equal(row.mouse.can,!free);
  q.deepEqual(events.filter(e=>e.key==='Enter').map(e=>e.type),['keydown','keyup']);
  q(events.every(e=>e.trusted&&!e.repeat));
  q(events.filter(e=>e.type.startsWith('mouse')).every(e=>e.canvas&&e.key===0&&e.locked===!free));
  q.deepEqual(events.slice(0,2).map(e=>e.key),['Enter','Enter']);
  const origin=events[0].step;
  q.deepEqual(keys,!moving?[]:edge?['ShiftLeft','KeyW']:broken?['ShiftLeft','KeyA','KeyW']:['ShiftLeft','KeyA']);
  const empty=a=>{
    q.equal(a.held,-1);q.equal(a.holding,null);q.equal(a.hand,null);q.deepEqual(a.drawn,[]);
    q.deepEqual(a.air,[]);q(!a.obj.some(o=>o.air));
  };
  const shown=(a,code)=>{
    empty(a);q(!a.tablet&&a.visible&&a.pickupInDom);
    q.equal(a.dom,want(code,'pick up'));q.equal(a.prompt,a.dom);
    q.deepEqual([a.shown,a.bodyOffer,a.nearest],[idx(code),idx(code),idx(code)]);
    const o=a.obj.find(o=>o.code===code);q(!o.broken&&dist(a.at,pos(o))<=o.take);
  };
  const hidden=(a,under)=>{
    empty(a);q.equal(a.shown,-1);q.equal(a.bodyOffer,under);q.equal(a.nearest,under);
    q(!a.pickupInDom&&!a.visible);q.equal(a.dom,null);q.equal(a.prompt,'');
  };
  const carrying=(a,code)=>{
    q.deepEqual([a.held,a.holding,a.drawn,a.hand?.carries],[idx(code),code,[code],code]);
    q.deepEqual([a.shown,a.bodyOffer],[-1,-1]);q.equal(a.dom,want(code,'throw'));q(a.visible&&!a.pickupInDom);
    q.deepEqual(a.air,[]);const item=a.obj.find(o=>o.code===code);
    q.equal(item.drawn,'in the hand');q(!item.broken&&item.moved);
    pair([a.hand.at[0],a.hand.at[2]],pos(item));
  };
  for(const a of snapshots){
    q.equal(a.phase,'night');q(!a.brain&&a.torch);
    q.equal(a.step-origin,a.body);q.equal(a.rule,Math.ceil(a.body/bpr));
    q.deepEqual(a.viewport,view);
    if(a.visible){
      const [x,y,w,h]=a.box;
      q(w>0&&h>0&&x>=0&&y>=0&&x+w<=view[0]&&y+h<=view[1]);
    }else q.equal(a.box,null);
    q.equal(a.locked,!free);q.equal(a.mouse.locked,!free);q.equal(a.mouse.free,free);
    q.deepEqual(a.obj.map(o=>[o.code,o.i]),codes.map(c=>[c,idx(c)]));
    q.deepEqual(a.drawn,a.holding?[a.holding]:[]);
    q.equal(a.held,a.holding?idx(a.holding):-1);
    if(a.prompt){q(a.visible);q.equal(a.dom,a.prompt);}
  }
  if(travel)walk(report,row,offer);
  else{
    q.deepEqual(row.puts,[report.initial,report.send,row.stand]);
    q.equal(at('home').body,1);q.equal(at('flight').body,4);q.equal(at('landed').body,1+3*bpr);
    pair(at('home').at,report.initial.slice(0,2));pair(at('flight').at,report.send.slice(0,2));
    close(at('flight').look.pitch,-.9);
    for(const e of events.slice(2,4))sameView(e,at('home'));
    for(const e of events.slice(4,6)){q.equal(e.shown,-1);q.equal(e.dom,want('N7','throw'));q(e.visible);}
    q.deepEqual(offer.at,report.stands[broken?'near':'far']);q.equal(offer.body,1+4*bpr);
    q.deepEqual(events.slice(0,offer.eventCount).filter(e=>e.key!=='Enter').map(key),
      [...click(at('home').step),...click(at('carrying').step+1)]);
  }
  const landed=row.sounds.filter(s=>s.what==='landed');
  const knocked=row.sounds.filter(s=>s.what==='knocked'&&codes.includes(s.thing));
  q.deepEqual(landed.map(s=>s.thing),edge?[]:['N7']);
  q.deepEqual(knocked.map(s=>[s.thing,s.kind]),broken?[['N3','shatter']]:[]);
  if(edge){
    hidden(at('outside'),-1);hidden(offer,-1);
    q.equal(offer.body,683);q.equal(offer.body,at('outside').body+1);
    q(dist(offer.at,pos(offer.obj[1]))>offer.obj[1].take);
    q(dist(result.at,pos(result.obj[1]))<=result.obj[1].take);
  }else{
    const home=at(travel?'find-tins':'home'),carried=at(travel?'take-tins':'carrying');
    shown(home,'N7');carrying(carried,'N7');q.equal(carried.body,home.body+1);
    const flight=at(travel?'throw':'flight'),land=at(travel?'land':'landed');
    q.deepEqual(flight.air,['N7']);q.equal(flight.holding,null);q(flight.obj[1].air&&flight.obj[1].y>0);
    empty(land);q.equal(land.obj[1].drawn,'where it landed');q(!land.obj[1].broken);
    if(!travel)pair(pos(land.obj[1]),report.landing);
    shown(offer,'N3');q.equal(offer.obj[0].drawn,'standing');q.equal(offer.obj[1].drawn,'where it landed');
    q(offer.obj.every(o=>!o.broken&&dist(offer.at,pos(o))<=o.take));
    q(dist(offer.at,pos(offer.obj[0]))<dist(offer.at,pos(offer.obj[1])));
    pair(pos(offer.obj[1]),pos(land.obj[1]));
  }
  const down=keys.map(k=>['keydown',k,event.step]);
  const up=[...keys].reverse().map(k=>['keyup',k,result.step]);
  const [press,lift]=click(event.step);
  const seq=name==='first'?[press,lift,...down,...up]:held?[press,...down,...up,['mouseup',0,result.step]]:
    [...down,press,lift,...up];
  if(tablet)seq.push(['keydown','Tab',result.step],['keyup','Tab',result.step]);
  if(!release)seq.push(...click(settled.step));
  const raw=events.slice(event.eventCount);
  q.deepEqual(raw.map(key),seq);
  const buttons=raw.filter(e=>e.type.startsWith('mouse'));
  sameView(buttons[0],event);sameView(buttons[1],held?result:event);
  q.equal(result.body,event.body+1);q.equal(result.step,event.step+1);
  q.equal(result.pace,moving?'run':'still');
  const distance=dist(event.at,result.at);
  close(distance,moving?dt*rules.player.run:0);
  if(drag){
    q(free&&!result.mouse.dragging);q.deepEqual(row.moves.filter(m=>m[1]||m[2]),[[event.step,30,0,1,true]]);
    q(result.look.yaw!==event.look.yaw);q.equal(result.look.pitch,event.look.pitch);
  }else q.deepEqual(result.look,event.look);
  if(tablet){
    q.deepEqual(events.slice(offer.eventCount,event.eventCount).map(key),[['keydown','Tab',offer.step],['keyup','Tab',offer.step]]);
    q(event.tablet&&result.tablet);hidden(event,idx('N3'));hidden(result,idx('N3'));
    q.equal(event.body,offer.body+30);q.equal(at('down').body,result.body+1);shown(at('down'),'N3');
  }else shown(result,target);
  for(const [i,o] of result.obj.entries()){
    const old=offer.obj[i];pair(pos(o),pos(old));q.equal(o.y,old.y);q.equal(o.moved,old.moved);
    q.equal(o.broken,broken&&o.code==='N3');q.equal(o.drawn,o.broken?'broken':old.drawn);
    if(o.broken){
      q(o.pieces&&['shape','patch'].includes(o.pieces.as));
      q.equal(knocked[0].body,Math.ceil(result.body/bpr)*bpr);
    }else q.equal(o.pieces,null);
  }
  if(moving&&!edge){
    const [b,t]=result.obj.map(o=>dist(result.at,pos(o)));
    q(t<b&&b<=result.obj[0].take&&t<=result.obj[1].take);
    q.equal(b<=result.obj[0].knock,broken);
  }
  const last=held?at('released'):tablet?at('down'):result;
  if(held){
    q.equal(result.mouse.dragging,free);q(!last.mouse.dragging);q.equal(last.body,result.body+1);
    if(release)carrying(last,'N7');else shown(last,'N7');
  }
  q.equal(settled.body,last.body+30);q.deepEqual(settled.at,result.at);
  const quiet=row.ticks.filter(t=>t[0]>=last.body&&t[0]<settled.body);
  q.equal(quiet.length,30/bpr);
  for(const t of quiet)q.equal(t[5],release?idx(target):-1);
  if(release)carrying(settled,target);
  else{
    shown(settled,target);
    for(const [i,o] of settled.obj.entries()){
      pair(pos(o),pos(result.obj[i]));q.equal(o.broken,result.obj[i].broken);q.equal(o.y,result.obj[i].y);
    }
    sameView(buttons[2],settled);sameView(buttons[3],settled);
    const retry=at('retry'),end=at('carried');
    q.equal(retry.body,settled.body+1);q.equal(end.body,retry.body+30);
    carrying(retry,target);carrying(end,target);q.deepEqual(retry.at,result.at);
    if(broken)q(end.obj[0].broken);
  }
  return {name,mode:free?'free':'locked',event:drag?'not a click':free?'release':'press',
    from:event.body,to:result.body,shownAtEvent:drag?null:buttons[free?1:0].shown,afterMove:result.nearest,
    firstHand:result.holding,broken:result.obj.filter(o=>o.broken).map(o=>o.code),
    afterRelease:held?last.holding:null,afterWait:settled.holding,
    retry:release?null:at('retry').holding,distance,puts:row.puts.length,readings:row.ticks.length};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,...dirs]=process.argv.slice(2);q(base&&dirs.length);
  const sha=b=>createHash('sha256').update(b).digest('hex');
  const json=(...f)=>JSON.parse(read(join(...f)));
  const git=(...a)=>execFileSync('git',['-C',base,...a],{encoding:'utf8'}).trim();
  const clock=await import(pathToFileURL(resolve(base,'src/core/time.js')).href);
  for(const d of dirs){
    const a=json(d,'trace.json');q(a.complete&&!a.incomplete);
    q.equal(a.revision,git('rev-parse','HEAD'));q.equal(a.tree,git('rev-parse','HEAD^{tree}'));
    q.match(a.script,/^assets\/index-[\w-]+\.js$/);
    q.equal(a.hash,sha(read(join(base,'dist',a.script))));
    q.equal(a.dt,clock.BODY_DT);q.equal(a.bpr,clock.BODY_PER_RULE);
    q(a.rows.length&&new Set(a.wanted).size===a.rows.length);
    q.deepEqual(a.wanted,a.rows.map(r=>r.name));
    for(const row of a.rows){
      q(row.complete);
      if(['edge','through'].includes(row.name)){
        const plan=await routePlan(base,true,row.name==='edge'?'edge':null);
        const stop=plan.commands.findIndex(c=>c.label===(row.name==='edge'?'nearby':'offer'));q(stop>0);
        q.deepEqual(row.route,JSON.parse(JSON.stringify({commands:plan.commands.slice(0,stop+1),
          ticks:plan.ticks.filter(t=>t[0]<plan.commands[stop].end.step),rooms:plan.rooms,seed:plan.seed})));
      }
      const v=checkOffers(a,row,json(base,'data/map.json'),json(base,'config/rules.json'));
      q.deepEqual(v,row.verdict);
      for(const [stage,info] of Object.entries(row.photos)){
        q.equal(info.file,row.name+'-'+stage+'.jpg');q.match(info.file,/^[a-z0-9-]+\.jpg$/);
        const image=read(join(d,info.file));q.equal(info.bytes,image.length);q.equal(info.sha,sha(image));
      }
      console.log(JSON.stringify(v));
    }
  }
  console.log('OFFER READBACK PASS');
}
