// R670. Follow the moving display all the way from the inside push to
// the missed or successful lift. Never infer visibility from an AI flag.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {cloud} from './fuse-run.mjs';
import {order,ages,pictures} from './fuse-live.mjs';
import {sample as display} from './relay-eyes.mjs';
import {isolate} from './lattice-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
const eq=assert.deepStrictEqual,mm=x=>x==null?null:+(x*1000).toFixed(4);

export async function sample(p,s,r,b){
  const k=s.step,m=p.mode;
  const hit=m==='rush'&&k===5626,inside=k>=5221&&k<(m==='rush'?5251:5851);
  const fading=m==='rush'&&k>=5251&&k<5296;
  const phase=inside?'hidden':fading?'exiting':'free';
  return lampEyes(p,s,r,b,phase,inside||fading?19:-1,inside||fading?'H20':null,hit);
}

// R671 uses the same lamp and shutter, but at a different hiding place.
// The first-person shell index and the AI's completed hide are separate.
export async function lampEyes(p,s,r,b,phase,slot,hidden,hit){
  const k=s.step,n=p.eye,id=[p.mode,k,s.age??0].join(':');
  const {game:g,head:h,actors:[,actor],figures:[,fig],lever:l,alerts:[fault],cur}=r;
  eq([n,p.query.seed,s.actor,actor.id,fig.name,s.source.light,!!b.slot],
    [640,12,1,'lamp','lamp',s.source.bulb,false],id);
  eq([g.phase,g.hidden,r.player.hidden,r.phase,r.t],[phase,slot,hidden,
    hit?'caught':'night',Math.floor((k-1)/15)/4],id);
  eq([!!b.clear,!!b.clearPursuer],[s.draw.drawn,s.draw.drawn],id);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),id+' original display not restored');
  const q=await display(p,s,r,b),all=score(b.live,b.pursuer,b.again,n,s.head);
  const separated=isolate(b.live,b.pursuer,b.bulb,n,s.head);
  for(const [e,eye] of q.eyes.entries()){
    const z=all[e],{body,bulb}=separated[e];
    assert(body.strong<=z.strong&&body.changed<=z.changed&&body.inside<=z.inside,id);
    assert(body.headStrong<=body.inside&&body.inside<=body.projected,id);
    if(q.dark===1||q.black)eq([q.range[e].lit,z.changed,bulb.changed],[0,0,0],id);
    if(q.tablet){
      // The clear layer leaves the scenery and the live light alone.
      // It removes BOTH the instruction and tablet; not a gameplay view.
      const u=compareEye(b.clear,b.clearPursuer,n,e,s.head[e]);
      eye.withoutHUD=[u.changed,u.strong,u.headStrong];
      eye.calls=['picture','strip','tiles'].map(f=>s.draw.calls.filter(([j,i])=>j===f&&i===e).length);
    }
    Object.assign(eye,{all:z,body,bulb});
  }
  const {root,power,bulb}=s.source;
  const dist=+Math.hypot(root[0]-h.x,root[2]-h.z).toFixed(6);
  const panel=k<6738?null:{under:mm(l.under),share:l.share,target:l.target,
    handle:l.handle,held:l.held,use:l.use,worked:fault.worked,fixed:fault.fixedAt};
  return {...q,mode:actor.mode,actor,shown:fig.shown,dist,root,power,bulb,head:[h.x,h.y,h.z],
    room:r.player.room,hidden:r.player.hidden,device:g.tablet,hand:r.controls.left.buttons[1],
    edge:cur?.mode==='out'?[mm(cur.d),cur.held,cur.spent,r.pulses]:null,panel};
}

export function evaluate(views,stats){
  const key=(m,k,a=0)=>[m,k,a].join(':'),at=new Map();
  const clip=[],screens=[],push=[],hunt=[],lift=[],blind=[],missing=[],bulbOnly=[];
  eq(stats.map(q=>q.mode),order);
  for(const m of order)eq(views.filter(q=>q.m===m).map(q=>[q.k,q.age]),
    [...pictures[m].map(k=>[k,0]),...m==='rush'?ages.map(a=>[5626,a]):[]]);
  for(const q of views){
    const {m,k,age,eyes}=q,id=key(m,k,age);
    assert(!at.has(id));at.set(id,q);
    if(eyes.some(e=>e.words?.out))clip.push([id,eyes.map(e=>e.words?.out??0)]);
    if(q.black||q.dark===1)blind.push(id);
    if(q.phase==='caught')eq([q.cover,q.hidden,q.black,q.prompt,q.device],
      ['free',null,age===85,null,false]);
    if(q.edge)push.push([id,q.t,q.hand,...q.edge]);
    if(q.tablet){
      const repaired=m==='hold'&&k>=7089;
      eq([q.face,q.cam,q.device,q.strip[1]],['picture',0,k!==5237,
         repaired?'Nothing broken right now.':'Broken: Breaker (Plant room)']);
      const bands=eyes.map(e=>{
        const parts=[...e.face.parts,...e.strip.parts,...e.tiles.parts];
        return [e.calls,e.face.parts[0].visible,e.tiles.parts.filter(t=>t.visible).length,
          e.strip.parts[1].visible,e.strip.parts[1].bright,parts.reduce((s,t)=>s+t.lost,0)];
      });
      screens.push([id,q.exposure,q.strip[1],bands]);
      // A draw is not a visible work order. The last lowering sample
      // still issues all calls. On the next lift the feed precedes the
      // strip. Neither picture can prove that the breaker is fixed.
      if(k===5237)for(const band of bands)eq(band,[[1,1,1],0,0,0,0,0],id);
      if(k===7089)for(const eye of eyes){
        assert(eye.face.parts[0].visible>0,id);
        eq([eye.strip.parts[1].pixels,eye.strip.parts[1].visible],[0,0],id);
      }
      if(k===7119||k===5221)for(const eye of eyes){
        eq([eye.strip.inFrame,eye.face.inFrame,eye.tiles.inFrame],[true,true,true],id);
        for(const p of [eye.face.parts[0],...eye.tiles.parts,...eye.strip.parts.slice(0,2)])
          assert(p.visible>0&&p.bright>0,id+' missing tablet drawing');
      }
    }
    if(q.panel)lift.push([id,q.hand,q.panel.share,q.panel.under,q.panel.use,
      q.panel.worked,q.panel.fixed,q.prompt]);
    if(m==='rush'&&k>=5428||m==='hold'&&k>=6101){
      const parts=eyes.map(e=>[e.body.strong,e.body.headStrong,e.bulb.strong,e.body.grid.clears]);
      hunt.push([id,q.t,q.room,q.mode,q.dist,parts]);
      if(!q.black&&eyes.some(e=>!e.body.strong))missing.push(id);
      if(eyes.some(e=>!e.body.strong&&e.bulb.strong))bulbOnly.push(id);
    }
  }
  eq(at.size,53);
  eq(clip,[]);
  eq(blind,['rush:5251:0','rush:5295:0','rush:5626:85']);
  for(const [m,delay] of [['rush',0],['hold',600]]){
    const first=k=>at.get(key(m,k+delay));
    eq(first(5248).edge,[149,true,false,1]);
    eq(first(5249).edge,[150,true,true,2]);
    eq([first(5296).t,first(5296).cover,first(5296).hidden],[88.25+delay/60,'free',null]);
  }
  for(const k of [6738,6788,6898,6991,7089,7119]){
    const a=at.get(key('hold',k)),b=at.get(key('open',k));
    eq([a.lens,a.head,a.t,a.actor,a.root],[b.lens,b.head,b.t,b.actor,b.root]);
    eq([b.panel.held,b.panel.worked,b.panel.share,b.panel.fixed],[false,0,0,-1]);
    if(k>=6898)assert(a.live!==b.live);
  }
  const lever=k=>at.get(key('hold',k)).panel;
  eq([lever(6898).worked,lever(6991).worked,lever(6991).use,lever(7006).worked,lever(7006).fixed],
    [1.5,2.75,false,3,116.75]);
  const findings={clip,blind,push,screens,lift,hunt,missing,bulbOnly};
  for(const [k,v] of Object.entries(findings))console.log(k,JSON.stringify(v));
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
  const obj=await audit(),b=Buffer.from(JSON.stringify(obj)+'\n'),file='out/work/pixels517.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(b),b.length,hash(obj.findings));
}
