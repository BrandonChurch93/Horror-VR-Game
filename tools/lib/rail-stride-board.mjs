// R650. Exercise the shipped placement path without a headset or renderer.
// The independent oracle uses bearings of the actual THREE plane endpoints.
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {resolve} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {place,warning} from './rail-return-fit.mjs';
const eq=assert.deepStrictEqual,unit=Math.PI/180;
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x));
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' vs '+b);
const key='H21 shut',map=JSON.parse(read('data/map.json'));
const pen={clearRect(){},fillText(){},strokeText(){},measureText:()=>({width:1})};
async function load(w,i){
  const dir=resolve(w,'trial'+i,'src/xr'),open=k=>import(pathToFileURL(resolve(dir,k+'.js')).href);
  const {XR:{words:W}}=await open('numbers'),{makeWords}=await open('words');
  const source=read(resolve(dir,'index.js'),'utf8');
  const rows=source.split('\n').filter(l=>/^ +const (fNow|aboutNow) = /.test(l));
  eq(rows.length,2);
  const pick=new Function('gb','wish','w',rows.join('\n')+'\nreturn aboutNow;');
  const make=()=>{
    assert(!('document' in globalThis));let b;
    globalThis.document={createElement:t=>{eq(t,'canvas');return {getContext:()=>pen};}};
    try{b=makeWords({scene:new Scene()});}finally{delete globalThis.document;}
    return (head,yaw,about)=>{
      b.frame({head,yaw,about,screen:null,prompt:{lines:[{text:place,size:.28}]}});
      const q=b.where().prompt;
      eq([q.fits,q.wide,q.high,q.small,q.wall,b.state.promptLines],[true,.9,.225,1,null,[place]]);
      return {q,ends:[-.45,.45].map(x=>b.boards.small.mesh.localToWorld(new Vector3(x,0,0)))};
    };
  };
  return {W,source,make,pick};
}
export async function boardProof(w){
  const old=await load(w,495),now=await load(w,497),{W}=now;
  eq(now.source,old.source);
  eq(W,{...old.W,ends:{[key]:true}});
  const {width,far,walkAway}=W.prompt;
  eq([width,far,walkAway,W.sooner[key],map.hides.length],[.9,1.2,.4,22,23]);
  const turn=W.sooner[key]*unit,limit=turn+Math.atan(width/(2*far));
  const flags=[],scope=[];
  for(const o of map.hides)for(const open of [true,false])
  for(const phase of ['free','hidden'])for(const holding of [-1,0])
  for(const on of [true,false])for(const said of ['',warning])for(const prompt of [place,'','other']){
    const args=[{state:{focus:{kind:'hide',o,open},phase,holding,prompt:place}},{panel:{on}},{said,prompt}];
    const k=now.pick(...args);eq(k,old.pick(...args));
    const yes=phase==='free'&&holding===-1&&!on&&!said&&prompt===place&&!open&&o.code==='H21';
    eq(!!W.ends[k],yes);scope.push([o.code,open,phase,holding,on,said,prompt,k]);
    if(yes)flags.push(k);
  }
  eq(flags,[key]);
  const origin=[0,1.62,0],tests=[];
  function run(b,k,start,side,travel,deg){
    const act=b.make(),yaw=start*unit,delta=side*deg*unit;
    const a=act(origin,yaw,k),heading=angle(yaw+delta);
    const h=new Vector3(-side*travel,1.62,0).applyAxisAngle(new Vector3(0,1,0),yaw);
    const off=Math.max(...a.ends.map(pt=>Math.abs(angle(Math.atan2(h.x-pt.x,h.z-pt.z)-heading))));
    const next=act(h.toArray(),heading,k),again=act(h.toArray(),heading,k);
    eq(again,next,'board changed at rest');
    const reset=next.q.x!==a.q.x||next.q.z!==a.q.z||next.q.yaw!==a.q.yaw;
    if(reset){
      near(next.q.x,h.x-far*Math.sin(heading));near(next.q.z,h.z-far*Math.cos(heading));
      near(next.q.yaw,heading);
    }else eq(next,a);
    return {off:off/unit,reset};
  }
  const threshold=far*Math.tan(limit-20*unit)-width/2;
  for(const side of [-1,1])for(const start of [0,-70,-110,side*170]){
    for(const [m,d,oldReset,expected] of [
      [0,21.99,false,false],[0,22.01,true,true],[.02,0,false,false],[.02,20,false,false],
      [.39999,0,false,false],[.40001,0,true,true],[.39999,20,false,true],[-.39999,20,false,false],
      [threshold-.00001,20,false,false],[threshold+.00001,20,false,true]
    ]){
      const a=run(old,key,start,side,m,d),b=run(now,key,start,side,m,d);
      eq([a.reset,b.reset],[oldReset,expected],JSON.stringify({start,side,m,d,a,b}));
      eq(b.reset,oldReset||b.off*unit>limit);
      const saved=W.ends;
      try{delete W.ends;eq(run(now,key,start,side,m,d),a,'setting removed');}
      finally{W.ends=saved;}
      tests.push([side,start,m,d,a,b]);
    }
  }
  for(const side of [-1,1]){
    for(const b of [old,now]){
      eq(run(b,key,0,side,walkAway,0).reset,false,'walk equality');
      eq(run(b,key,0,side,0,22).reset,false,'turn equality');
    }
  }
  const others=[null,...map.hides.flatMap(o=>[o.code,o.code+' shut']),...map.jobs.map(o=>o.code),
    ...map.switches.map((o,i)=>o.room+'#'+i)].filter(x=>x!==key);
  for(const k of others)for(const side of [-1,1]){
    const args=[k,-90,side,.35,20];
    eq(run(now,...args),run(old,...args),'unrelated '+k);
  }
  const result={states:scope.length,flags,unrelated:others.length*2,limit:limit/unit,
    threshold,tests:tests.length,switched:tests.filter(t=>t[4].reset!==t[5].reset).length,
    scope:hash(scope),poses:hash(tests)};
  console.log('Board PASS',JSON.stringify(result));return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await boardProof(process.argv[2]);
