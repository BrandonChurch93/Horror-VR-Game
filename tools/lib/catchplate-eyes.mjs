// R720. Keep the moving view and its two exact bookends. Omission
// draws measure obstruction, not what the guard saw through the steel.
// AMBER=out/work/amber561 node tools/lib/catchplate-eyes.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Vector4} from 'three';
import sharp from 'sharp';
import {sha,hash,per,dt} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sample} from './relay-eyes.mjs';
import {strip,difference} from './awning-eyes.mjs';
import {aperture,hinge} from './bolt-eyes.mjs';
import {isolate} from './lattice-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {order,schedule,openings,contact,ages} from './catchplate-live.mjs';
import {open} from './catchplate-run.mjs';
const eq=assert.deepStrictEqual,n=640,both=[0,1],round=x=>+x.toFixed(6);
const where=eye=>new Vector3().setFromMatrixPosition(new Matrix4().fromArray(eye.view));
const compact=x=>[x.changed,x.strong,x.headStrong];
const diff=(x,y,i)=>x[i]!==y[i]||x[i+1]!==y[i+1]||x[i+2]!==y[i+2];

// A projected centre cannot establish visibility. Look for the bulb
// separately in the live-minus-bulb draw with the light left on.
function lensPoint(eye,point){
  const matrix=a=>new Matrix4().fromArray(a);
  const v=new Vector4(...point,1).applyMatrix4(matrix(eye.view).invert());
  const {x,y,z,w}=v.applyMatrix4(matrix(eye.proj));
  assert([x,y,z,w].every(Number.isFinite));
  const edge=w<=0?'behind':y< -w?'below':y>w?'above':x< -w?'left':x>w?'right':
    Math.abs(z)>w?'depth':'inside';
  return {edge,clip:[x,y,z,w].map(round)};
}

// Compare the actual pixels affected by the panel, bar and prompt.
// An overlap of difference masks does not prove that the bar or the
// lettering is unreadable, nor is a corner of the canvas a letter.
function grip(a){
  const q=hinge(a),{b}=a;
  const overlap=both.map(e=>{
    let bar=0,leaf=0,gloves=0;
    if(b.bare)for(let y=0;y<n;y++)for(let i=(2*y+e)*3*n,last=i+n*3;i<last;i+=3){
      if(!diff(b.live,b.bare,i))continue;
      bar+=diff(b.live,b.noEdge,i);leaf+=diff(b.live,b.noDoor,i);gloves+=diff(b.live,b.noHands,i);
    }
    return {bar,leaf,gloves};
  });
  return {...q,overlap};
}

// R693 calls the same stopped draws through/throughLamp. In this
// recording slot means the provisional XR shell was left out, NOT the
// solid room. The bulb is also omitted separately, with light unchanged.
function gap({s,r,b}){
  const layers=aperture({s:{...s,lantern:{head:s.head}},r,
    b:{live:b.live,noLamp:b.pursuer,through:b.slot,throughLamp:b.slotPursuer}});
  const through=isolate(b.slot,b.slotPursuer,b.slotBulb,n,s.head);
  return layers.map((l,e)=>{
    const {body,bulb}=through[e];
    assert(body.strong<=l.uncovered[1]&&body.headStrong<=body.strong);
    return {...l,body:compact(body),bulb:[bulb.changed,bulb.strong]};
  });
}
export async function view(p,a,beats){
  const {s,r,b}=a,k=s.step,age=s.age??0,who=r.actors[1],id=[p.mode,k,age].join(':');
  const w=beats[Math.floor((k-1)/per)].witness;
  eq([s.actor,s.draw.mode,r.views,r.i,r.count,r.t,who.id,who.mode,r.figures[1].name],
    [1,'moving',2,s.index,s.frames[0].frame,w.t,'lamp',w.mode,'lamp'],id);
  eq([w.t,r.game.torch,r.game.tablet,s.source.light],[dt*Math.floor((k-1)/per),false,s.draw.drawn,s.source.bulb],id);
  eq(s.frames.map(f=>f.mode),Object.keys(b),id);
  for(const f of s.frames)eq([sha(b[f.mode]),both.map(e=>gl(b[f.mode],n,e))],[f.rgb,f.gl],id+' '+f.mode);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),id+' moving frame not restored');
  const opening=p.slots.includes(k),handle=p.staffEdges.includes(k);
  eq([!!b.slot,!!b.slotPursuer,!!b.slotBulb,!!b.noDoor,!!b.noEdge,!!b.noHands,!!b.clearPursuer],
    [opening,opening,opening,handle,handle,handle,s.draw.drawn],id);
  const q=await sample(p,s,r,b),head=[r.head.x,r.head.y,r.head.z],mid=where(s.draw.eyes[0]).lerp(where(s.draw.eyes[1]),.5);
  assert(mid.distanceTo(new Vector3(...head))<1e-5,id+' stereo origin');
  const shell=opening?gap(a):null,lamplighter=isolate(b.live,b.pursuer,b.bulb,n,s.head);
  const eyes=both.map(e=>{
    const all=compareEye(b.live,b.pursuer,n,e,s.head[e]),{body:x,bulb}=lamplighter[e];
    assert(x.changed<=all.changed&&x.strong<=all.strong&&x.headStrong<=x.inside&&x.inside<=x.projected);
    if(!s.source.visible||q.black||q.dark===1)eq([all.changed,bulb.changed],[0,0],id);
    if(shell)eq(shell[e].actual,compact(all),id);
    const words=q.eyes[e].words;
    const prompt=words?{all:words.all,out:words.out,margin:words.margin,pixels:difference(b.live,b.bare,e).pixels}:null;
    let screen=null;
    if(q.tablet){
      const lcd=strip(a,e),{face,tiles,strip:band}=q.eyes[e];
      eq([band.inFrame,band.parts[1].pixels,band.parts[1].visible,band.parts[1].ink,tiles.parts.map(x=>x.visible)],
        [lcd.whole,lcd.samples,lcd.changed,lcd.overlap,lcd.buttons],id+' LCD');
      const clear=compareEye(b.clear,b.clearPursuer,n,e,s.head[e]);
      screen={...lcd,picture:face.parts[0].visible,withoutHUD:compact(clear)};
    }
    const centre=lensPoint(s.draw.eyes[e],s.source.light);
    return {mean:q.range[e].mean,pixels:all.changed,strong:all.strong,projected:x.projected,centre,
      body:x.changed,bodyStrong:x.strong,head:x.headStrong,box:x.box,bulb,prompt,screen,shell:shell?.[e]??null};
  });
  return {mode:p.mode,k,age,t:r.t,phase:q.phase,room:r.player.room,body:q.cover,cover:r.player.hidden,
    live:q.live,projection:q.lens,head:head.map(round),lamp:w.mode,sees:w.sees,knows:w.knows,
    ruleDistance:round(w.direct),actor:s.source.visible,root:s.source.root.map(round),light:s.source.light.map(round),
    torch:q.torch,black:q.black,veil:q.dark,prompt:q.prompt,tablet:q.tablet,strip:q.strip,
    handle:handle?grip(a):null,eyes};
}
export async function measure({result,store},verbose=false){
  const rows=[];
  for(const m of order){
    const p=schedule(m),{v,observations}=result[m];
    eq(observations.map(a=>a.s.step),p.marks);
    for(const a of observations){
      const q=await view(p,a,v.beats);rows.push(q);
      if(verbose)console.log('View',JSON.stringify(q));
    }
  }
  const key=(m,k,a=0)=>[m,k,a].join(':'),index=new Map(rows.map(r=>[key(r.mode,r.k,r.age),r]));
  eq([rows.length,index.size],[34,34]);
  const get=(...args)=>{const q=index.get(key(...args));assert(q,key(...args));return q;};
  const short=q=>q.eyes.map(e=>[e.bodyStrong,e.head,e.bulb.strong]);
  const patrol=openings.map(k=>{
    const q=get('pull',k);
    eq([q.body,q.cover,q.lamp,q.sees,q.knows],['hidden','H6','patrol',false,-1]);
    for(const e of q.eyes){
      eq(e.centre.edge,'inside');assert(e.bodyStrong>0);
      if(k===contact)eq([e.head,e.bulb.strong,e.shell.body[2],e.shell.bulb[1]],[0,0,0,0]);
      else assert(e.head>0&&e.bulb.strong>0);
    }
    return [k,q.t,q.ruleDistance,short(q),q.eyes.map(e=>[e.shell.body[1],e.shell.body[2],e.shell.bulb[1]])];
  });
  const caught=[0,...ages].map(age=>{
    const q=get('short',contact,age);
    eq([q.phase,q.body,q.cover,q.t,q.black],['caught','free',null,401.25,age===85]);
    for(const e of q.eyes){
      if(age<=6)eq(e.pixels,0);
      if(age<=1)eq(e.centre.edge,'behind');
      if(age===22||age===82){
        assert(e.bodyStrong>0&&e.head>0);
        eq([e.centre.edge,e.bulb.changed],[age===22?'below':'inside',0]);
      }
    }
    if(q.black)for(const e of q.eyes)eq([e.mean,e.pixels,e.bulb.changed],[0,0,0]);
    return [age,short(q)];
  });
  const tablet=rows.filter(q=>q.tablet);eq(tablet.map(q=>q.k),[32221]);
  eq([tablet[0].strip[1],tablet[0].cover],['Broken: Open case (Antiquities)','H6']);
  for(const {screen:x} of tablet[0].eyes){
    assert(x.whole&&x.tilesWhole&&x.samples>0&&x.changed===x.samples&&x.overlap===0);
    eq(x.blocked,Array(9).fill(0));assert(x.buttons.length===9&&x.buttons.every(n=>n>0));
  }
  const overlap=rows.filter(q=>q.eyes.some(e=>e.prompt?.out)).map(q=>[q.mode,q.k,...q.eyes.map(e=>e.prompt.out)]);
  for(const k of [21898,21903]){
    const a=get('pull',k),b=get('short',k);eq([a.live,a.handle,a.eyes],[b.live,b.handle,b.eyes]);
  }
  return {store,rows,patrol,caught,overlap};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await measure(await open(process.argv[2]),true);
  for(const k of ['patrol','caught','overlap'])console.log(k,JSON.stringify(r[k]));
  console.log('Measured Catchplate',hash(r));
}
