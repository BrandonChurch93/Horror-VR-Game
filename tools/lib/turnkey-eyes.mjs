// R721. Measure only changes in the actual moving eyes. A stopped
// comparison without an object is not an alternative player view.
// AMBER=out/work/amber561 node tools/lib/turnkey-eyes.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {hash,sha,per,dt} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {direction} from './hasp-eyes.mjs';
import {sample} from './portico-eyes.mjs';
import {strip,difference} from './awning-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
import {order,schedule,ages,grip,fork} from './turnkey-live.mjs';
import {contact,approachEnd} from './turnkey-route.mjs';
import {open} from './turnkey-run.mjs';
const eq=assert.deepStrictEqual,n=640,both=[0,1],round=x=>+x.toFixed(6);
const where=eye=>new Vector3().setFromMatrixPosition(new Matrix4().fromArray(eye.view));
const id=(mode,k,age=0)=>[mode,k,age].join(':');
const fault='Broken: Open case (Antiquities)',clear='Nothing broken right now.';

function tablet(a,eye,e){
  const lcd=strip(a,e),{face,tiles,strip:band}=eye,row=band.parts[1];
  eq([band.inFrame,row.pixels,row.visible,row.ink,tiles.parts.map(x=>x.visible),tiles.parts.map(x=>x.ink)],
    [lcd.whole,lcd.samples,lcd.changed,lcd.overlap,lcd.buttons,lcd.blocked]);
  eq([face.inFrame,lcd.whole,lcd.tilesWhole],[true,true,true]);
  assert(lcd.changed>0&&lcd.lit>0&&face.parts[0].visible>0);
  assert(lcd.buttons.length===9&&lcd.buttons.every(v=>v>0));
  return {...lcd,picture:face.parts[0].visible,bright:band.parts.slice(0,2).map(p=>p.bright)};
}

export async function view(p,a,beats){
  const {s,r,b}=a,k=s.step,age=s.age??0,m=p.mode,key=id(m,k,age);
  const w=beats[Math.floor((k-1)/per)].witness,hit=k===contact&&m==='run';
  const actor=m==='sneak'&&k>36601?0:2,who=r.actors[actor],figure=r.figures[actor];
  const marked=m==='sneak'&&k>=37706&&k<=37996;
  eq([p.eye,p.portico,p.lattice,s.actor,s.draw.mode,r.views,r.i,r.count,r.t,who.id,who.mode,figure.name],
    [n,true,false,actor,'moving',2,s.index,s.frames[0].frame,w.t,w.cast[actor].id,w.cast[actor].mode,who.id],key);
  eq([w.t,r.game.tablet,r.game.torch,r.phase,!!b.pursuer,!!s.head,!!b.key,!!b.door],
    [dt*Math.floor((k-1)/per),s.draw.drawn,k>=37710&&k<37997,hit?'caught':'night',
     !s.draw.drawn,!s.draw.drawn,marked,marked],key);
  eq(s.frames.map(f=>f.mode),Object.keys(b),key);
  for(const f of s.frames)eq([sha(b[f.mode]),both.map(e=>gl(b[f.mode],n,e))],[f.rgb,f.gl],key+' '+f.mode);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),key+' moving view not restored');
  const q=await sample(p,s,r,b),head=[r.head.x,r.head.y,r.head.z];
  const mid=where(s.draw.eyes[0]).lerp(where(s.draw.eyes[1]),.5);
  assert(mid.distanceTo(new Vector3(...head))<1e-5,key+' stereo origin');
  eq([q.same,q.age,q.black,q.redraw,q.cam,q.actor,q.action],
    [true,age,age===85,null,0,who.id,who.mode],key);
  if(hit)eq([q.t,r.catch.steps,r.caught.who,q.prompt],[591,age,'listener',null],key);
  if(q.tablet){
    // This recorder stores face names and actual draw submissions, not
    // a separate outage flag. Require the picture in both eyes.
    eq([q.face,r.tabletWords.noPicture,q.strip],['picture',null,r.tabletWords.lines],key);
    eq(Object.keys(s.draw.faces).sort(),['picture','slab','strip','tiles'],key);
    eq(s.draw.calls.filter(([name])=>name==='picture'||name==='card'),
      [['picture',0],['picture',1]],key);
    eq(q.strip,[q.nightClock+'    Camera 1 of 9: Lobby',k===32221?fault:clear],key);
  }
  // Check both implementations and keep the 4x4 luminance grid
  // separate from the full-resolution RGB and projected-head tests.
  const changes=b.pursuer?score(b.live,b.pursuer,b.again,n,s.head):null;
  const eyes=q.eyes.map((eye,e)=>{
    const {words,body,door,key:lock,lens,tell}=eye;
    const prompt=words?{all:words.all,out:words.out,margin:words.margin,pixels:difference(b.live,b.bare,e).pixels}:null;
    const screen=q.tablet?tablet(a,eye,e):null;
    eq([!!body,!!screen,!!prompt,!!door,!!lock],[!!changes,!changes,!!b.bare,marked,marked]);
    if(changes){
      for(const [name,val] of Object.entries(body))eq(val,changes[e][name],key+' '+name);
      assert(body.changed>=body.strong&&body.strong>=body.headStrong&&body.projected>=body.inside);
      if(q.black||q.dark===1)eq(body.changed,0,key);
    }
    if(door)for(const x of [door,lock]){
      assert(x.strong<=x.drawn&&x.plainStrong<=x.possible);
      eq(x.possible-x.lost+x.gained,x.drawn);
    }
    return {mean:q.range[e].mean,peak:q.range[e].peak,body:body??null,grid:changes?.[e].grid??null,
      prompt,screen,casework:door?{door,key:lock,lens,tell}:null};
  });
  const c=r.cur,handle=c?.code==='H6'?[c.mode,round(c.d*1000),c.held,c.spent,r.pulses,!!r.intent.use]:null;
  return {mode:m,k,age,t:q.t,phase:q.phase,room:q.room,body:q.cover,cover:r.player.hidden,
    live:q.live,projection:q.lens,head:head.map(round),pace:q.pace,torch:q.torch,black:q.black,
    veil:q.dark,prompt:q.prompt,tablet:q.tablet,strip:q.strip,clock:q.nightClock,exposure:q.exposure,
    actor:who.id,action:who.mode,root:figure.at.map(round),bearing:direction(r.head,figure),
    sees:who.sees,ruleDistance:round(w.cast[actor].direct),handle,
    parts:r.cabinet?.parts.map(x=>[round(x.value),x.held]),led:q.led,fixed:q.fixed,worked:r.alerts[2].worked,eyes};
}

export async function measure({result,store},verbose=false){
  const rows=[];
  for(const mode of order){
    const p=schedule(mode),{v,observations}=result[mode];
    eq(observations.map(a=>a.s.step),p.marks);
    for(const a of observations){
      const q=await view(p,a,v.beats);rows.push(q);
      if(verbose)console.log('View',JSON.stringify(q));
    }
  }
  const index=new Map(rows.map(q=>[id(q.mode,q.k,q.age),q]));
  const get=(...args)=>{const key=id(...args);assert(index.has(key),key);return index.get(key);};
  eq([rows.length,index.size,...order.map(m=>rows.filter(q=>q.mode===m).length)],[46,46,21,25]);
  const run=(k,a)=>get('run',k,a),quiet=k=>get('sneak',k);
  for(const k of [32221,...grip,35026,fork])eq({...run(k),mode:'sneak'},quiet(k));
  for(const k of grip)eq([quiet(k).body,quiet(k).cover,quiet(k).handle[0]],['hidden','H6','out']);
  eq(grip.map(k=>quiet(k).handle.slice(2)),[[true,false,3,false],[true,false,3,false],[true,true,4,true]]);
  eq([quiet(35026).body,quiet(fork).cover],['free',null]);
  const screens=rows.filter(q=>q.tablet);
  eq(screens.map(q=>[q.mode,q.k,q.strip[1],q.cover]),[['run',32221,fault,'H6'],['sneak',32221,fault,'H6'],
    ['sneak',38043,clear,null]]);
  const path=rows.filter(q=>!!q.eyes[0].body).map(q=>[q.mode,q.k,q.age,q.t,q.room,q.actor,q.action,
    q.bearing.degrees,...q.eyes.map(({body:x,grid:y})=>[x.projected,x.changed,x.strong,x.headStrong,y.changed,y.clears])]);
  const caught=[0,...ages].map(age=>{
    const q=run(contact,age);
    eq([q.t,q.phase,q.actor,q.black,q.worked],[591,'caught','listener',age===85,0]);
    if(q.black)for(const e of q.eyes)eq([e.peak,e.mean,e.body.changed],[0,0,0]);
    return [age,...q.eyes.map(({body:x})=>[x.changed,x.strong,x.headStrong])];
  });
  const work=rows.filter(q=>!!q.eyes[0].casework).map(q=>{
    const {k,eyes}=q;
    eq([q.mode,q.room,q.fixed,q.actor],['sneak','antiq',k>37965?632.75:-1,'statue']);
    return [k,q.led,q.worked,...eyes.map(({casework:{door:d,key:t,lens:l,tell:b}})=>
      [d.drawn,t.drawn,d.lost,t.lost,d.altered,t.altered,b.red,b.green,l.red,l.green,l.pixels,l.ink])];
  });
  eq(work.map(r=>r[0]),[approachEnd,37740,37771,37816,37860,37875,37876,37921,37965,37966,37996]);
  eq([quiet(37771).parts[0][1],quiet(37876).parts[1][1],quiet(37965).worked,quiet(37966).worked,
    quiet(37996).led,quiet(38089).tablet,quiet(38089).phase,quiet(38089).t],[true,true,2.75,3,'#30d060',false,'night',634.75]);
  const clipped=rows.filter(q=>q.eyes.some(e=>e.prompt?.out))
    .map(q=>[q.mode,q.k,...q.eyes.map(e=>e.prompt.out)]);
  const cuts=rows.filter(q=>q.eyes.some(e=>!e.peak)).map(q=>[q.mode,q.k,q.age,q.veil,q.black]);
  return {store,rows,path,caught,work,clipped,cuts};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await measure(await open(process.argv[2]),true);
  for(const k of ['path','caught','work','clipped','cuts'])console.log(k,JSON.stringify(r[k]));
  console.log('Measured Turnkey',hash(r));
}
