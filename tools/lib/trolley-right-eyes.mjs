// R615. Inspect the compiled player's two eyes at the original display
// boundaries. At contact remove the entire hand layer as a separate
// measurement; do not label it a change in the right glove alone.
// node tools/lib/trolley-right-eyes.mjs out/work/PREFIX [visit ...]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {apart,contrast} from './xr-booth-meter.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {load,visits} from './trolley-right-live.mjs';
import {packets} from './trolley-right-check.mjs';
const eq=assert.deepStrictEqual,eyes=[0,1];
sharp.concurrency(1);sharp.cache(false);

function still(f,r,name){
  eq([f.head,f.rig,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
    [r.head,r.rig,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],name+' moved');
}
function glasses(picture,n,display){
  eq(eyes.map(j=>gl(picture,n,j)),display.gl,'packet GL');
}
function delta(a,b,n){
  const g=contrast(a,b,n);
  return apart(a,b,n).map((q,i)=>({pixels:q.changed,bounds:q.bounds,blocks:g[i].changed,mean:g[i].meanDifference}));
}
export async function pictures({v,p,dir,visit},keep=false){
  const timing=packets(v,p),n=v.eye,files=new Set(['observations.json.gz','visit.json.gz']);
  const get=name=>{
    assert(!files.has(name));files.add(name);
    const f=join(dir,name);eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());
    return fs.readFileSync(f);
  };
  const views=[],contacts=new Map(),shots=v.shots;
  let i=0,parts=0,handParts=0,readings=0;
  const read=async s=>{readings+=s.frames.length;return unpack(s,get,n);};
  while(i<shots.length){
    const s=shots[i++],r=v.log[s.index],name=s.label,phase=r.phase;
    const pair=phase==='night'||(phase==='caught'&&!r.caught.black);
    const hand=p.payload.hands.includes(s.step);
    eq([s.part,s.clock,s.step,s.display.frame],[undefined,r.clock,r.game.steps,r.count],name);
    eq(s.frames.map(f=>f.mask),hand?[false,true,'hands',false]:pair?[false,true,false]:[false],name+' mask order');
    for(const f of s.frames)still(f,r,name);
    if(pair){
      parts||=s.parts;assert(parts>0);
      eq([s.parts,r.actors[1].id,r.figures[1].name,s.head.length],[parts,'lamp','lamp',2],name);
    }else eq([s.parts,s.head],[undefined,undefined]);
    if(hand){
      handParts||=s.handParts;assert(handParts>0);
      eq([s.handParts,r.edge.code,r.edge.kind,r.edge.mode,r.edge.held,r.edge.spent],
        [handParts,'H9','take','in',r.cur.held,r.cur.spent],name+' hand');
    }else eq(s.handParts,undefined);
    const all=await read(s),[base,removed,bare]=all,restored=all.at(-1);
    assert(base.equals(restored),name+' failed final restore');
    let live=base,shown=name;
    if(!s.display.identical){
      const extra=shots[i++];
      eq([extra.part,extra.index,extra.step,extra.clock,extra.frames[0].mask],['live',s.index,s.step,s.clock,false]);
      still(extra.frames[0],r,extra.label);[live]=await read(extra);shown=extra.label;
      assert(extra.frames[0].image.raw!==s.frames[0].image.raw);
    }
    glasses(live,n,s.display);
    const matches=live.equals(base),black=live.every(x=>x===0);
    if(r.caught?.black||r.veil.cut===1)assert(black,name+' black');
    const actor=pair?score(base,removed,restored,n,s.head,r.rays).map(q=>{
      const {changed:blocks,meanDifference:mean,clears:pass}=q.grid;
      eq(pass,blocks>=12&&mean>=16);
      return {blocks,mean,pass,head:q.projected,headSignal:q.headStrong,pixels:q.strong,bounds:q.change.bounds};
    }):null;
    const hands=hand?delta(base,bare,n):null;
    if(hand&&keep)contacts.set(s.step,{r,live,bare,matches});
    views.push({label:name,shown,index:s.index,step:s.step,clock:s.clock,t:r.t,phase,body:r.game.phase,
      age:r.catch?.steps,lunge:r.caught?.k,cut:r.veil.cut,black,words:r.prompt,mode:r.actors?.[1]?.mode,
      pulses:r.pulses,grip:r.controls.right.buttons[1],engaged:r.edge?.held,spent:r.edge?.spent,
      liveRGB:sha(live),matches,actor,hands,
      both:!!(matches&&actor?.every(e=>e.pass)),heads:!!(matches&&actor?.every(e=>e.headSignal>0))});
  }
  eq(views.length,timing.photos);
  eq([...files].sort(),fs.readdirSync(dir).sort());
  const shown=views.filter(a=>a.both),night=shown.filter(a=>a.phase==='night'),catching=shown.filter(a=>a.phase==='caught');
  const summary={mode:v.mode,visit,displays:views.length,parts,handParts,readings,redraws:timing.redraws,files:files.size,
    matched:views.filter(q=>q.matches).length,liveOnly:views.filter(q=>!q.matches).map(q=>q.label),
    black:views.filter(q=>q.black).map(q=>q.label),night:night.map(q=>q.step),lunge:catching.map(q=>q.age),
    nightHeads:night.filter(q=>q.heads).map(q=>q.step),lungeHeads:catching.filter(q=>q.heads).map(q=>q.age),
    contacts:views.filter(q=>q.hands).map(q=>[q.step,q.hands.map(e=>e.pixels)]),records:hash(views)};
  return {summary,views,contacts};
}

// At the same pose and night time, compare a fresh squeeze to a stale
// squeeze. Verify the neutral view without gloves separately. A pixel
// count is a rendering observation, not a human recognition judgement.
function feedback(a,b,n){
  assert(a.matches&&b.matches);
  for(const k of ['head','rig','torch','veil','game','player','hand','raw','t','prompt','figures','actors'])
    eq(a.r[k],b.r[k],'contact pair '+k);
  const normal=delta(a.live,b.live,n),bare=delta(a.bare,b.bare,n);
  const change=eyes.map(e=>{
    let any=0,exposed=0,covered=0,same=0,other=0;
    const bounds=[n,n,-1,-1];
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=3*((2*y+e)*n+x);
      const diff=(u,v)=>u[k]!==v[k]||u[k+1]!==v[k+1]||u[k+2]!==v[k+2];
      const seen=diff(a.live,b.live),behind=diff(a.bare,b.bare);
      if(seen){
        any++;if(behind)exposed++;else other++;
        if(!diff(a.live,a.bare)&&!diff(b.live,b.bare))same++;
        bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
        bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
      }else if(behind)covered++;
    }
    eq(any,other+exposed);
    return {any,exposed,covered,same,other,bounds:any?bounds:null};
  });
  return {step:a.r.game.steps,closed:[a,b].map(q=>q.r.controls.right.buttons[1]),
    spent:[a,b].map(q=>q.r.edge.spent),normal,bare,change};
}
async function rejects(item){
  const {v,dir}=item,s=v.shots[0],f=s.frames[0];
  const get=name=>fs.readFileSync(join(dir,name));
  const bad={...f,image:{...f.image,rgb:'wrong'}};
  await assert.rejects(()=>unpack({...s,frames:[bad]},get,v.eye),/original RGB/);
  const [live]=await unpack({...s,frames:[f]},get,v.eye);
  assert.throws(()=>glasses(live,v.eye,{gl:s.display.gl.map(g=>({...g,lit:-1}))}),/packet GL/);
  const other=Buffer.from(live);other[0]^=1;
  assert.throws(()=>score(live,live,other,v.eye,s.head),/restoration/);
}
export async function inspect(prefix,selected=visits){
  const reports={},pairs=[];
  for(const mode of selected){
    const item=load(prefix+'-'+mode,mode),result=await pictures(item,true);
    await rejects(item);
    reports[mode]=result;
    for(const row of result.views)console.log('Eye sample',mode,JSON.stringify(row));
    console.log('Stereo receipt',JSON.stringify(result.summary));
  }
  for(const wait of ['early','late']){
    const [retry,clean,held]=['retry','clean','held'].map(k=>reports[wait+'-'+k]);
    if(!retry||!clean)continue;
    const compared=[];
    for(const row of clean.views){
      const same=retry.views.find(q=>q.label===row.label);
      assert(same,row.label);
      for(const k of ['step','clock','phase','body','cut','age','t','words','pulses','grip'])
        eq(same[k],row[k],wait+' '+row.label+' '+k);
      compared.push({label:row.label,same:row.liveRGB===same.liveRGB});
    }
    const contact=[];
    if(held)for(const [step,b] of held.contacts){
      const a=retry.contacts.get(step);
      const pair=feedback(a,b,640);
      if(clean.contacts.has(step)){
        const c=clean.contacts.get(step);
        eq([sha(c.live),sha(c.bare)],[sha(a.live),sha(a.bare)],'clean contact '+step);
      }
      contact.push(pair);
    }
    const report={wait,compared,contact};pairs.push(report);
    console.log('Matched views',JSON.stringify(report));
  }
  return {reports:Object.values(reports).map(({summary,views})=>({summary,views})),pairs};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,...keys]=process.argv.slice(2);
  assert(prefix);const data=await inspect(prefix,keys.length?keys:visits);
  console.log('Right eye check',hash(data));
}
