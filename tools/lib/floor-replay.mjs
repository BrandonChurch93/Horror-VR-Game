// R491. Reproduce six visits from controller readings, game source and
// the local GLBs. No compiled page, images or recorded outcomes required.
// node tools/lib/floor-replay.mjs [--match DOCK DROPS | --encode DROPS]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compress,expand,visit} from './night-xr-tape.mjs';
import {hash,hz,rules} from './listener-walk.mjs';
import {play,engine,input,format,decode} from './dock-throw-replay.mjs';
import {items,settle,within} from './floor-contact.mjs';

const eq=assert.deepEqual,json=file=>JSON.parse(read(file));
const file='tools/lib/floor-inputs.json',jar='tools/lib/dock-throw-inputs.json';
const codes=['N7','N12'],names=code=>[items[code].mode,items[code].hold];
const all=(keys,f)=>Object.fromEntries(keys.map(k=>[k,f(k)]));
const recorded=(root,code)=>all(names(code),k=>visit(join(root,k)));
const total=rows=>rows.reduce((s,r)=>s+r.n,0);
const offset=()=>json('tools/lib/night-xr-inputs.json').offset;

// Store the common prefix once. Keep both post-pickup recordings
// independently, not a copy with the button switched by the replay.
export function encodeDrops(dir){
  return {seed:1,hz,offset:offset(),cases:all(codes,code=>{
    const {mode,hold,before}=items[code],visits=recorded(dir,code);
    const rows=all(names(code),k=>input(visits[k]));
    const cut=rows[mode].findIndex((r,j)=>r.left.buttons[1]!==rows[hold][j].left.buttons[1]);
    assert(cut>3);
    const start=rows[mode].slice(0,cut);eq(total(start),60+before);
    const tails=all(names(code),k=>{
      const v=visits[k];
      eq([v.mode,v.first.seed,v.first.night,v.first.step,v.stop],[k,1,1,0,null]);
      eq(rows[k].slice(0,cut),start);
      return {inputs:hash(rows[k]),rows:compress(rows[k].slice(cut))};
    });
    return {start:compress(start),tails};
  })};
}
export function readPair(tape,code){
  eq([tape.seed,tape.hz,tape.offset,Object.keys(tape.cases)],[1,hz,offset(),codes]);
  const {start,tails}=tape.cases[code],first=expand({rows:start}),{before,mode,hold}=items[code];
  eq(Object.keys(tails),names(code));eq(total(first),60+before);eq(compress(first),start);
  const rows=all(names(code),k=>{
    const tail=expand(tails[k]),full=first.concat(tail);
    eq([total(tail),compress(tail),hash(full)],[76,tails[k].rows,tails[k].inputs]);
    return full;
  });
  eq(rows[mode].length,rows[hold].length);
  for(let i=first.length;i<rows[mode].length;i++){
    const r=structuredClone(rows[mode][i]);eq(r.left.buttons[1],0);r.left.buttons[1]=1;
    eq(r,rows[hold][i]);
  }
  return rows;
}

const near=(a,b)=>assert(Math.hypot(...a.map((x,j)=>x-b[j]))<2e-6);
export async function reproduce(tape,dock,dir){
  const {api,props}=await engine(true),prior=json(jar),results=[];
  eq([hz,rules.hand.gravity],[60,9.81]);
  for(const [code,spec] of Object.entries(items)){
    const old=code==='N3',src=old?prior:tape;
    const recordings=dir?recorded(old?dock:dir,code):null;
    const pair=old?all(names(code),k=>decode(prior,k)):readPair(tape,code);
    const runs=all(names(code),k=>play(src,k,api,props,recordings?.[k],{code,spec,rows:pair[k]}));
    const a=runs[spec.mode],h=runs[spec.hold],t=a.throw;
    eq([h.throw,h.observed,h.summary.held,h.summary.cue],[null,[],true,null]);
    near(a.anchor,h.anchor);near(t.foot,h.anchor);
    near(t.from,[h.anchor[0],h.anchor[1]+spec.height,h.anchor[2]]);
    const result=settle(code,a.observed);
    eq([result.step,result.confirmed],[a.summary.contact,a.summary.contact+1]);
    const n=result.step-spec.before;
    const speed=Math.min(t.speed,rules.hand.throwMax),length=Math.hypot(...t.dir);
    const velocity=t.dir.map(x=>x*speed/length);
    const actual=result.point,dx=actual[0]-h.anchor[0],dz=actual[2]-h.anchor[2];
    const miss=Math.hypot(dx-velocity[0]*n/hz,dz-velocity[2]*n/hz);
    assert(within(code,miss));
    const first=a.flight[0].map((x,j)=>x-velocity[j]/hz+(j===1?rules.hand.gravity/hz**2:0));
    near(first,h.anchor);
    if(old)assert(Math.hypot(dx,dz)>.1);
    else eq([speed,dx,dz],[0,0,0]);
    if(code==='N7'){
      const short=a.observed.slice(0,23);eq(short.at(-1).item.y,.14434218425750744);
      assert.throws(()=>settle(code,short),/missing contact/);
    }
    results.push({...a.summary,confirmed:result.confirmed,miss},h.summary);
  }
  return results;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2);
  if(args[0]==='--encode'){
    eq(args.length,2);process.stdout.write(format(encodeDrops(args[1])));
  }else{
    assert(!args.length||args.length===3&&args[0]==='--match');
    const tape=json(file);eq(read(file,'utf8'),format(tape));
    if(args.length)eq(encodeDrops(args[2]),tape);
    for(const r of await reproduce(tape,args[1],args[2]))console.log('Floor',JSON.stringify(r));
  }
}
