// R661. Count only pixels in the submitted live eyes. The same draw held
// at the same pose provides masks, NOT replacement artwork. A projected
// head can be behind the wall, and an in-frame mark can be behind a hand.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {cloud} from './portico-run.mjs';
import {controls,order} from './portico-live.mjs';
import {sample as older} from './glass-eyes.mjs';
import {sample as screen} from './relay-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {plane} from './tablet-motion-pixels.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const fitting=JSON.parse(read('data/rooms.json')).antiq.own_things.find(x=>x.code==='J7');
eq([fitting.face,fitting.tell,fitting.lens],[[-1,0],[59.2,1.25,23.545],[59.2,1.25,22.88]]);
const code=read('src/game/things.js','utf8');
assert(code.includes('fault: [0.12, 0.05, 0.012], lens: [0.03, 0.05, 0.012]'));
const differs=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];

// Same subtractions on each side of the prompt. Lost signal is not
// the same as an antialiased edge changing by one code.
export function support(b,e,n,part){
  const a=b.live,off=b[part],raw=b.bare??a,none=b['bare'+part[0].toUpperCase()+part.slice(1)]??off;
  let drawn=0,possible=0,lost=0,gained=0,altered=0,strong=0,plainStrong=0;
  for(let y=0;y<n;y++){
    for(let i=3*n*(2*y+e),end=i+3*n;i<end;i+=3){
      const one=differs(a,off,i),two=differs(raw,none,i);
      if(!one&&!two)continue;
      drawn+=+one;possible+=+two;lost+=+!one;gained+=+!two;
      altered+=+(one&&two&&(differs(a,raw,i)||differs(off,none,i)));
      strong+=+(Math.abs(a[i]+a[i+1]+a[i+2]-off[i]-off[i+1]-off[i+2])>9);
      plainStrong+=+(Math.abs(raw[i]+raw[i+1]+raw[i+2]-none[i]-none[i+1]-none[i+2])>9);
    }
  }
  eq(drawn,possible-lost+gained);
  return {drawn,possible,lost,gained,altered,strong,plainStrong};
}

// Project the two front faces defined in things.flat, not the whole
// surrounding cabinet. Colour counts are a witness to the picture;
// they are not a claim that a player can read the signal at a glance.
function light(b,lens,e,n,name){
  const [x,y,z]=fitting[name],size=[name==='lens'?.03:.12,.05];
  const world=new Matrix4().makeRotationY(-Math.PI/2).setPosition(x-.012,y,z).toArray();
  const p=plane(lens,{size,world},n),[l,t,r,f]=p.box;
  const a=b.live,plain=b.bare??a;
  let pixels=0,red=0,green=0,ink=0;
  for(let v=Math.max(0,Math.floor(t));v<Math.min(n,f);v++)
    for(let u=Math.max(0,Math.floor(l));u<Math.min(n,r);u++){
      if(!p.inside(u,v))continue;
      const i=3*((2*v+e)*n+u);
      pixels++;ink+=+differs(a,plain,i);
      red+=+(a[i]>Math.max(a[i+1],a[i+2])+12);
      green+=+(a[i+1]>Math.max(a[i],a[i+2])+12);
    }
  return {pixels,red,green,ink};
}

export async function sample(p,s,r,b){
  if(!p.hasp&&controls.includes(p.mode))return older(p,s,r,b);
  const q=await screen(p,s,r,b),{k,m}=q,n=p.eye,actor=r.actors[s.actor];
  const [,cut,first,last]=p.hasp??[31021,32282,40766,41057];
  const check=(!!p.hasp||m==='secure')&&k>=first&&k<=last;
  eq([s.actor,!!b.pursuer,!!b.door,!!b.key,!!b.bareDoor,!!b.bareKey],
    [k<=cut?(p.hasp?2:0):p.enemy,!q.tablet,check,check,check&&!!q.prompt,check&&!!q.prompt]);
  if(b.pursuer)assert(q.same,m+' changed between moving and held '+k);
  const eyes=q.eyes.map((a,e)=>{
    if(b.pursuer){
      const {changed,strong,projected,inside,headStrong,peakSum,box}=compareEye(b.held,b.pursuer,n,e,s.head[e]);
      a.body={changed,strong,projected,inside,headStrong,peakSum,box};
    }
    if(check){
      for(const part of ['door','key'])a[part]=support(b,e,n,part);
      for(const mark of ['tell','lens'])a[mark]=light(b,s.draw.eyes[e],e,n,mark);
    }
    return a;
  });
  return {...q,eyes,actor:actor.id,action:actor.mode,room:r.player.room,hidden:r.game.hidden,
    statue:r.actors[0].mode,pressed:r.game.tablet,led:r.lampCase?.set??null,fixed:r.alerts[2]?.fixedAt??null};
}

export function evaluate(views){
  const keys=new Map(views.map(v=>[[v.m,v.k,v.age].join(':'),v]));
  eq([keys.size,views.length],[195,195]);
  const at=(m,k,a=0)=>{const q=keys.get([m,k,a].join(':'));assert(q,m+' '+k+' '+a);return q;};
  const tablets=[],chase=[],redraw=[],casework=[],cuts=[],crops=[];
  for(const q of views){
    const {m,k,age,eyes}=q;
    if(!q.same)redraw.push([m,k,q.exposure,q.redraw]);
    if(q.black||q.dark===1)cuts.push([m,k,age]);
    for(const [e,a] of eyes.entries()){
      if(a.words?.out)crops.push([m,k,age,e,a.words.out,a.words.all]);
      if(a.body){
        assert(a.body.changed>=a.body.strong&&a.body.inside>=a.body.headStrong);
        if(q.black||q.dark===1)eq(a.body.changed,0);
      }
    }
    if(eyes[0].body){
      chase.push([m,k,age,q.actor,q.action,q.room,...eyes.map(({body:b})=>[b.projected,b.changed,b.strong,b.headStrong])]);
    }
    if(eyes[0].key){
      eq([q.m,q.room,q.same,q.fixed],['secure','antiq',true,k<41026?-1:683.75]);
      casework.push([k,q.led,...eyes.map(a=>[a.door.drawn,a.key.drawn,a.door.lost,a.key.lost,
        a.door.altered,a.key.altered,a.tell.red,a.tell.green,a.lens.red,a.lens.green,a.lens.pixels,a.lens.ink])]);
    }
    if(q.tablet&&k>=32161){
      const fixed=k>41026,text=fixed?'Nothing broken right now.':'Broken: Open case (Antiquities)';
      eq([q.cam,q.face,q.card,q.cover,q.nightClock,q.pressed],[1,'picture',null,fixed?'free':'hidden',fixed?'5:42 AM':'4:28 AM',true]);
      eq(q.strip,[q.nightClock+'    Camera 2 of 9: Great Hall',text]);
      tablets.push([m,k,...eyes.map(a=>[a.face.parts[0].bright,...a.strip.parts.slice(0,2).map(p=>p.bright),
        a.tiles.parts.filter(p=>p.bright>0).length,a.words?.out??0])]);
    }
  }
  eq(tablets.length,14);eq(casework.length,15);
  for(const name of ['miss','dash','quiet','early','secure']){
    for(const k of [26835,32161,32221,32282]){
      const a=at('locker',k),b=at(name,k);
      eq([a.live,a.lens,a.nightClock,a.tablet,a.statue],[b.live,b.lens,b.nightClock,b.tablet,b.statue]);
      if(!b.tablet)eq(a.eyes.map(t=>t.statue),b.eyes.map(t=>t.body));
    }
  }
  for(const [m,k,who] of [['short',26656,'statue'],['dash',32791,'listener'],['quiet',34666,'statue'],['early',39466,'listener']]){
    for(const age of [0,6,22,42,85]){
      const q=at(m,k,age);
      eq([q.phase,q.black,q.actor??'statue',q.t],['caught',age===85,who,(k-1)/60]);
      if(age===85)eq(q.range.map(a=>a.peak),[0,0]);
    }
  }
  for(const m of ['dash','quiet']){
    for(const k of [32312,32313,32337,32343])eq(at(m,k).live,at('miss',k).live);
    eq([at(m,32356).dark,at(m,32386).dark,at(m,32431).cover,at(m,32503).pace],[1,1,'free','sneak']);
  }
  eq([at('miss',32503).cover,at('miss',32503).pace],['hidden','still']);
  eq([at('secure',41149).phase,at('secure',41149).t,at('secure',41149).tablet],['night',685.75,false]);
  for(const [name,data] of Object.entries({tablets,redraw,cuts,crops,casework}))
    console.log('Measured',name,JSON.stringify(data));
  console.log('Approaches',JSON.stringify(chase.filter(([m,k,a,id,mode,room,...b])=>a||mode==='hunt'||b.some(x=>x[1]))));
  return {tablets,redraw,chase,cuts,crops,casework};
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);
  eq(Object.keys(visits),order);
  const findings=evaluate(views);
  console.log('Pairs',JSON.stringify(record.pairs),'findings',hash(findings));
  return {...record,findings,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const a=await audit(),b=Buffer.from(JSON.stringify(a)+'\n'),file='out/work/pixels508.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(read(file)));
  console.log('Evidence',sha(b),b.length);
}
