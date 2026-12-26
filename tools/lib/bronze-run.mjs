// R724. Run the fitted module in isolation on the three untouched R722
// controller programs. Stock frames can be referenced only after fresh
// GL readback, PNG decode, byte comparison and per-eye GL verification.
// AMBER=out/work/amber561 CLASP=out/work/clasp569 node tools/lib/bronze-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {compileTrial} from './quay-build.mjs';
import {fitted} from './crypt-clear.mjs';
import {order,schedule,plans} from './clasp-live.mjs';
import {open as previous,folder as control} from './clasp-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/bronze571';
export const current={
  game:'856034ec4579f9cd9f31c101ff161e378db49e87',
  tree:'24dfd52160aa56c332976fd95e1fcef1d8de9978',
  asset:'assets/index-Cz5x8X33.js',
  js:'98aacdb0c86a198247b8dd3010572a12a7677e0c507e96c74dec3feb4b8a9ad9',
  html:'654b62733140071a3952b334ad6b02f79b707e879bf11c077c092fc22afdc727',
  files:135,
  manifest:'7630ff914f7cefd69c73676be8682323c4f3286dc58cea416e4375c6d418f5de',
  trial:'057d49050942cd300c77376ecbde36881526c2e0bd5cb0b278c0e9563b4122d2'
};
export async function candidate(root='.'){
  const code=fitted(root);eq(sha(code),current.trial);
  const b=await compileTrial(root,code,'Bronze');eq(b.summary,current);return b;
}
const xz=(args,input)=>execFileSync('xz',args,{input,maxBuffer:240*1024**2});
const metadata={file:'room.json.xz',pack:b=>xz(['-c','-4','-T1','--lzma2=dict=32MiB'],b),
  unpack:b=>xz(['-dc'],b)};

export async function reference(){
  const stock=await previous(process.env.CLASP??control);
  eq(hash(stock.store),'72839a6290dd954b3f727f7c91b0a133ea377fab7ad1da9f46f1df5b13bc52ad');
  const dictionary=new Map();
  for(const mode of order)for(const {s,b} of stock.result[mode].observations){
    for(const f of s.frames){
      const buf=b[f.mode];eq(sha(buf),f.rgb);
      if(dictionary.has(f.rgb))assert(dictionary.get(f.rgb).equals(buf));
      else dictionary.set(f.rgb,buf);
    }
  }
  eq(dictionary.size,stock.store.unique);
  return {stock,dictionary};
}
export async function pair(dir=folder,ref=null){
  const {stock,dictionary}=ref??await reference();
  const trial=await restoreBatch(dir,{order,current,schedule,dictionary,metadata});
  eq(Object.keys(trial.result),order);
  for(const mode of order){
    const a=stock.result[mode],b=trial.result[mode];
    eq([a.v.card,a.v.version,a.v.program,a.v.commands],[b.v.card,b.v.version,b.v.program,b.v.commands]);
    eq(b.observations.length,a.observations.length);
    for(const [i,{s,r,b:out}] of b.observations.entries()){
      const before=a.observations[i];
      eq([s.step,s.index,s.age,r.clock,r.game.steps,r.count],[before.s.step,before.s.index,before.s.age,
        before.r.clock,before.r.game.steps,before.r.count]);
      if(r.night===1&&(r.phase==='night'||(r.phase==='caught'&&!r.caught.black))){
        assert(out.live.equals(out.held)&&out.live.equals(out.again),mode+' changed on stopped redraw');
      }else eq(Object.keys(out),['live']);
    }
  }
  return {stock,trial};
}
export async function capture(dir=folder){
  const visits=[],tapes=plans();
  eq(hash(tapes),'01ba586580915985b469db0718650a26037149481f52fe489f00e66ccbbb4148');
  await compare(process.cwd(),dir,order,candidate,schedule,async v=>{
    const p=tapes.cases[v.mode];
    eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,p.commands,p.program,p.packets,p.marks]);
    assert(v.card.includes('SwiftShader'));visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  const ref=await reference();
  await save(dir,visits,ref.dictionary,metadata);
  const data=await pair(dir,ref);
  for(const v of visits)eq(hash(data.trial.result[v.mode].v),hash(v));
  return data;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['run','read','build','reference'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  if(op==='build')(await candidate()).site.clean();
  else if(op==='reference'){
    const ref=await reference();console.log('Control',hash(ref.stock.store),ref.dictionary.size);
  }else{
    const {trial:{store}}=op==='run'?await capture(dir):await pair(dir);
    console.log('Bronze',hash(store),JSON.stringify(store));
  }
}
