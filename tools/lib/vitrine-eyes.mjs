// R678: two independent differences. On the live draw and with text
// removed, subtract that same picture without each object. A lost pixel
// and a partly darkened pixel are different failures. Eye size is native.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sample} from './hasp-eyes.mjs';
import {support} from './portico-eyes.mjs';
import {hash,sha} from './listener-walk.mjs';
import {open,sets} from './vitrine-run.mjs';
import {ends,tape,points} from './vitrine-live.mjs';
const eq=assert.deepStrictEqual,n=640;
const changed=(x,y,i)=>x[i]!==y[i]||x[i+1]!==y[i+1]||x[i+2]!==y[i+2];
export const parts=['door','key','hands','pursuer'];
export function region(a,b,e){
  let l=n,t=n,r=-1,d=-1,size=0,light=0;
  for(let y=0;y<n;y++)for(let x=0,i=3*(2*y+e)*n;x<n;x++,i+=3)if(changed(a,b,i)){
    size++;light+=+(Math.min(a[i],a[i+1],a[i+2])>128);
    l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);d=Math.max(d,y);
  }
  return {size,light,box:size?[l,t,r,d]:null};
}
const compact=a=>parts.map(p=>[a[p].possible,a[p].lost,a[p].altered]);
async function one(v,p,s,b){
  const r=v.log[s.index],k=s.step,m=v.mode;
  const q=await sample(p,s,r,b);
  if(points[m].includes(k)){
    eq([s.hands,q.tablet,q.cam,s.draw.prompt.length,q.eyes.length],[2,false,1,2,2]);
    eq(s.draw.prompt.join(' '),q.prompt);
    for(const [e,a] of q.eyes.entries()){
      eq([a.words.out,a.words.margin,a.words.runs.length],[0,false,2]);
      for(const name of parts){
        const cap='bare'+name[0].toUpperCase()+name.slice(1);
        assert(b[cap]&&b[name]);
        const row=support(b,e,n,name);
        if(a[name])eq(row,a[name]);else a[name]=row;
        eq(row.possible,region(b.bare,b[cap],e).size);
      }
      eq(a.pursuer.drawn,a.body.changed);
      a.ink=region(b.live,b.bare,e);
      assert(a.ink.size>0&&a.ink.light>0&&a.door.possible>0);
    }
    q.board=s.draw.board.world;
    console.log('Case',m,k,r.prompt.slice(-7),JSON.stringify(q.eyes.map(a=>[a.ink.box,a.ink.light,...compact(a),a.tell.ink,a.lens.ink])));
  }
  if(k===ends[m]+1||k===ends[m]+31){
    eq([q.led,q.prompt,q.fixed],['#30d060',null,ends[m]/60]);
    for(const a of q.eyes)assert(a.tell.green>0&&a.lens.green>0&&!a.words);
  }
  if(k===36213){
    eq([q.tablet,q.prompt,q.strip[1]],[true,null,'Nothing broken right now.']);
    for(const a of q.eyes){
      eq(a.tiles.parts.length,9);
      for(const x of [a.face,a.tiles,a.strip])assert(x.inFrame&&x.parts.every(t=>t.visible&&!t.ink&&!t.lost));
    }
  }
  return q;
}
export async function audit(id){
  const doc=open(id),views=[],active=[];
  for(const m of sets[id]){
    const v=doc.visits[m],p=tape(m);
    for(const s of v.shots){
      const q=await one(v,p,s,await doc.layers(m,s));
      views.push(q);
      if(q.board)active.push(q);
    }
    if(id==='fresh'){
      const held=active.filter(q=>q.m===m&&q.k>=ends[m]-149);
      assert(held.length>=2);
      for(const q of held)eq(q.board,held[0].board,m+' board drift '+q.k);
    }
  }
  eq([views.length,active.length],[23,11]);
  // Three other views still carry the tablet as the immediate route
  // enters the catch. Count them, including the start of its drop.
  eq(views.filter(q=>q.tablet).map(q=>[q.m,q.k,q.age]),[
    ['now',35595,0],['now',35596,0],['now',35596,6],['secure',36213,0]
  ]);
  const totals=Object.fromEntries(parts.map(name=>[name,[0,1].map(e=>{
    const rows=active.map(q=>q.eyes[e][name]);
    return ['possible','lost','altered','gained'].map(k=>rows.reduce((sum,r)=>sum+r[k],0));
  })]));
  for(const q of active){
    if(id==='fresh'){
      for(const a of q.eyes){
        for(const p of parts)eq([a[p].lost,a[p].altered,a[p].gained],[0,0,0],q.k+' '+p);
        eq([a.tell.ink,a.lens.ink],[0,0]);
      }
    }else if([35535,36091,36135].includes(q.k))eq(q.eyes.map(a=>a.door.lost),[436,461]);
  }
  eq(views.filter(q=>q.age).map(q=>q.age),[6,22,42,85]);
  console.log('Both eyes: possible / lost / altered / gained',id,JSON.stringify(totals));
  return {id,record:doc.digest,totals,views};
}
export function contrast(a,b){
  eq([a.id,b.id],['old','fresh']);eq(a.views.length,b.views.length);
  const same=[],recovered=[];
  for(const [i,v] of a.views.entries()){
    const q=b.views[i];eq([v.m,v.k,v.age,v.lens],[q.m,q.k,q.age,q.lens]);
    if(!v.board){eq(v,q);same.push([v.m,v.k,v.age]);continue;}
    for(const [e,x] of v.eyes.entries()){
      const y=q.eyes[e];
      for(const p of parts){
        eq([x[p].possible,x[p].plainStrong],[y[p].drawn,y[p].strong]);
      }
      eq(x.words.all,y.words.all);eq(x.words.runs.map(r=>r.row),y.words.runs.map(r=>r.row));
      assert(y.words.out===0&&!y.words.margin);
    }
    recovered.push([v.k,...v.eyes.map(x=>x.door.lost)]);
  }
  eq([same.length,recovered.length],[12,11]);
  return {same,recovered};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [id,...args]=process.argv.slice(2);assert(Object.hasOwn(sets,id));assert(args.length<2);
  sharp.concurrency(1);sharp.cache(false);
  const current=await audit(id);
  if(id==='fresh')current.pair=contrast(await audit('old'),current);
  const b=Buffer.from(JSON.stringify(current)+'\n');
  const path='out/work/vitrine525-'+id+'.eyes.json';
  if(args[0]==='write')fs.writeFileSync(path,b,{flag:'wx',flush:true});
  else assert(!args.length);
  if(fs.existsSync(path))assert(fs.readFileSync(path).equals(b));
  console.log('Stereo proof',id,sha(b),hash(current.totals));
}
