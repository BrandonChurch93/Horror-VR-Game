// R660. Read the actual live view, not the camera target under a broken
// feed. Isolate the handle, exit text and Statue on the captured layers.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {cloud} from './glass-run.mjs';
import {base} from './glass-live.mjs';
import {sample as office,evaluate as prior} from './relay-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {hear} from './relay-hearing.mjs';
import {order} from './relay-office-live.mjs';
const eq=assert.deepStrictEqual;
const differs=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];

// Count at the identical pixels in each eye. A change in the surface
// behind an antialiased edge is not by itself a missing grip or letter.
function layer(live,off,plain,empty,n,e,prompt=false){
  let drawn=0,possible=0,lost=0,gained=0,altered=0;
  const missing=[];let bright=0;
  for(let y=0;y<n;y++){
    const row=(2*y+e)*3*n;
    for(let i=row;i<row+3*n;i+=3){
      const a=differs(live,off,i),b=differs(plain,empty,i);
      if(a)drawn++;
      if(b)possible++;
      if(a&&!b)gained++;
      if(!a&&b)lost++;
      if(prompt&&b){
        if(!a)missing.push([(i-row)/3,y,plain.readUIntBE(i,3),empty.readUIntBE(i,3),live.readUIntBE(i,3)]);
        if(Math.max(plain[i],plain[i+1],plain[i+2])>=128){
          bright++;
          assert(a&&Math.max(live[i],live[i+1],live[i+2])>=128,'lost bright exit letter');
        }
      }
      if(a&&b&&(differs(live,plain,i)||differs(off,empty,i)))altered++;
    }
  }
  eq(possible+gained-lost,drawn);
  return {drawn,possible,lost,gained,altered,...(prompt?{missing,bright}:{})};
}
export async function sample(p,s,r,b){
  const m=p.mode,k=s.step,n=p.eye;
  const q=await office({...p,mode:base(m)},s,r,b);
  const inside=r.game.phase==='hidden'&&r.game.hidden===3;
  eq(!!b.noHandle,!!b.emptyHandle);
  eq(!!b.noHandle,inside&&q.tablet);
  eq(!!b.statue,k>21722&&!q.tablet);
  const eyes=q.eyes.map((a,e)=>{
    if(b.statue){
      const {changed,strong,projected,inside,headStrong,peakSum,box}=compareEye(b.held,b.statue,n,e,s.head[e]);
      return {...a,statue:{changed,strong,projected,inside,headStrong,peakSum,box}};
    }
    if(!b.noHandle)return a;
    eq([q.same,q.face,q.dark],[true,'card',0]);
    const edge=layer(b.live,b.noHandle,b.noTablet,b.emptyHandle,n,e);
    const prompt=layer(b.live,b.bare,b.noTablet,b.clear,n,e,true);
    assert(edge.possible>0&&prompt.possible>0,m+' '+k+' missing exit controls');
    return {...a,edge,prompt};
  });
  return {...q,m,eyes,pressed:r.game.tablet,hidden:r.game.hidden,statue:r.actors[0].mode};
}
const parts=a=>[...a.face.parts,...a.strip.parts,...a.tiles.parts];
const details=a=>[...a.strip.parts.slice(0,2).map(p=>[p.visible,p.bright]),
  a.tiles.parts.filter(p=>p.bright>0).length,a.face.parts[0].bright,a.words?.out,
  a.edge?.drawn,a.edge?.lost,a.prompt?.lost,parts(a).reduce((sum,p)=>sum+p.ink,0)];
export function evaluate(views){
  const by=new Map(views.map(v=>[[v.m,v.k,v.age].join(':'),v]));
  eq(by.size,views.length);
  const get=(m,k,a=0)=>{const q=by.get([m,k,a].join(':'));assert(q,m+' '+k+' '+a);return q;};
  // Re-run the R659 tests on the old restart and unchanged controls.
  const original=views.filter(v=>v.m==='oldRestart'||(v.m!=='restart'&&order.includes(v.m)))
    .map(v=>({...v,m:base(v.m)}));
  const control=prior(original);
  const held=views.filter(v=>v.eyes[0].edge);
  const motion=held.map(v=>[v.m,v.k,v.pressed,...v.eyes.map(details)]);
  const statues=views.filter(v=>v.eyes[0].statue).map(v=>[v.m,v.k,v.age,v.cover,v.statue,
    ...v.eyes.map(({statue:s})=>[s.changed,s.strong,s.projected,s.headStrong])]);
  const words=views.flatMap(q=>q.eyes.flatMap((a,e)=>{
    const w=a.words??a.crop;
    return w?.out?[[q.m,q.k,q.age,e,w.out,w.all]]:[];
  }));
  const redraws=views.filter(v=>!v.same).map(v=>[v.m,v.k,v.exposure,v.redraw]);
  const locker=views.filter(v=>v.m==='locker'&&v.tablet).map(q=>[q.k,q.strip,...q.eyes.map(details)]);
  for(const [name,data] of Object.entries({motion,statues,words,redraws,locker}))
    console.log('Measured',name,JSON.stringify(data));
  for(const m of ['restart','motion']){
    const before=get(m==='restart'?'oldRestart':'oldMotion',17821),after=get(m,17821);
    eq([after.lens,after.strip,after.card,after.prompt,after.cam,after.position],
       [before.lens,before.strip,before.card,before.prompt,before.cam,before.position]);
    for(const e of [0,1]){
      const old=before.eyes[e],a=after.eyes[e];
      eq(old.strip.parts.slice(0,2).map(p=>p.bright),[0,0]);
      eq([old.strip.parts[1].visible,old.strip.parts[1].plain],[0,0]);
      eq([a.face.inFrame,a.strip.inFrame,a.tiles.inFrame,a.words.out],[true,true,true,0]);
      for(const p of [...a.face.parts,...a.tiles.parts,...a.strip.parts.slice(0,2)])
        assert(p.bright>0&&p.visible>0&&p.plain>0,'missing tablet signal in '+e);
      for(const p of parts(a))eq([p.ink,p.lost],[0,0]);
      for(const p of [a.edge,a.prompt]){
        eq([p.lost,p.gained,p.altered],[0,0,0]);assert(p.drawn>0);
      }
    }
  }
  // The translucent exit lettering passes over moving blue-black glass.
  // Exactly these fringe samples change from one code above black to
  // indistinguishable from the new background. Never excuse a lost core.
  for(const q of held)for(const [e,a] of q.eyes.entries()){
    const moving=!q.m.startsWith('old')&&[17761,17762,17764,17767,17822,17823,17825].includes(q.k);
    const fringe=e?[[311,444,0x010100,0,0x02060e],[327,464,0x010100,0,0x02060e]].slice(0,q.k===17767?1:2)
                  :[[318,447,0x010101,0,0x02060e]];
    eq(a.prompt.missing,moving?fringe:[],q.m+' fringe '+q.k);
    eq([a.words.out,a.edge.lost,a.prompt.lost,a.prompt.bright],
       [0,0,a.prompt.missing.length,e?731:733],q.m+' exit controls '+q.k);
  }
  for(const k of [17926,17940,17955,17970])eq(get('restart',k).range.map(a=>a.peak),[0,0]);
  for(const age of [0,6,22,42,85]){
    const q=get('short',26656,age);eq([q.phase,q.black],['caught',age===85]);
    if(age===22)for(const a of q.eyes)assert(a.statue.strong>0);
    if(q.black)for(const a of q.eyes)eq(a.statue.changed,0);
  }
  const last=get('locker',32221);
  eq([last.face,last.cover,last.strip[1]],['picture','hidden','Broken: Open case (Antiquities)']);
  return {control,motion,statues,words,redraws,locker};
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);
  eq(views.length,record.totals.shots);
  const findings=evaluate(views);
  const hearing=order.map(m=>hear(visits[m]));
  eq(hear({...visits.oldRestart,mode:'restart'}),hear(visits.restart));
  console.log('Hearing',hash(hearing),'prior',hash(findings.control));
  return {...record,hearing,findings,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const a=await audit(),b=Buffer.from(JSON.stringify(a)+'\n'),file='out/work/pixels507.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(b),b.length);
}
