// R622. Compare a whole visit with the same visit on a different
// build. Do not count two sweeps of the same night as separate escapes.
// node tools/lib/staff-turn-report.mjs PREFIX write|check REPORT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,dirname,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {game,manifest,build} from './trolley-right-live.mjs';
import {candidate} from './staff-edge-trial.mjs';
import {angles,pairs,visit} from './staff-turn-live.mjs';
import {audit} from './staff-turn-check.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const both=q=>q.length===2&&q.every(n=>n>0);
const empty=q=>q.length===2&&q.every(n=>n===0);
export function totals(reports){
  const t={visits:0,labels:0,feeds:0,callbacks:0,live:0,redraws:0,probes:0,sounds:0,
    finalPairs:0,handleIntersections:0,gloveIntersections:0,incompleteBoards:0,hiddenFirst:0};
  for(const r of reports){
    t.visits++;
    for(const k of ['labels','feeds','live','redraws','probes'])t[k]+=r.actions[k];
    for(const k of ['callbacks','sounds'])t[k]+=r.night[k];
    const [search,press,,last]=r.seen;
    eq(last.samples.map(q=>q.angle),angles);
    const a=search.samples[0].actor;
    assert(a.every(e=>e.area>0&&e.overlap===0&&e.gap>0));
    const {glove:g,on}=press.samples[0].contact;
    assert(both(on.shell)&&both(on.text)&&both(on.handle)&&empty(on.locker));
    if(r.mode.endsWith('-carry'))assert(empty(on.jar)&&both(g.withoutShellJar));
    else eq([on.jar,g.withoutShellJar],[undefined,undefined]);
    assert(both(g.stripped)&&both(g.withoutShell));
    t.hiddenFirst+=g.live.filter(n=>!n).length;
    for(const q of last.samples){
      t.finalPairs++;
      for(const [i,whole] of q.whole.entries()){
        if(!whole)t.incompleteBoards++;
        for(const key of ['handle','glove']){
          const m=q[key][i];
          assert(m.area>0&&m.gap!==null&&m.ink>0);
          eq(m.overlap>0,m.gap===0);
          if(m.overlap>0)t[key+'Intersections']++;
        }
      }
    }
  }
  eq(t.live+t.redraws,t.probes);return t;
}
export function paired(before,trial){
  assert(before.id!==trial.id&&before.manifest!==trial.manifest);
  for(const k of ['mode','commands','events','final','timeline','prompt','actions','night'])eq(before[k],trial[k],k);
  const pairs=[];
  for(const [i,a] of before.seen.entries()){
    const b=trial.seen[i];
    for(const field of ['step','t','cut','mask','texture','pose','distance','eyes'])eq(a[field],b[field],field);
    eq(a.samples.length,b.samples.length);
    for(const [j,p] of a.samples.entries()){
      const q=b.samples[j];
      // No changed content under the words, including when removing
      // the actual grip or skinned action hand for a stopped redraw.
      for(const key of ['angle','yaw','bare','noText','geometry','figure'])eq(p[key],q[key],key);
      // Compare the figure's actual effect, NOT the position or size of
      // the instruction mask (ink, box and gap are meant to change).
      if(p.actor)eq(p.actor.map(e=>[e.area,e.overlap]),q.actor.map(e=>[e.area,e.overlap]));
      for(const part of ['handle','glove'])if(p[part])eq(p[part].map(e=>e.area),q[part].map(e=>e.area));
      if(p.contact){
        for(const k of ['shellOnly','stripped'])eq(p.contact.glove[k],q.contact.glove[k],k);
      }
      const offset=(q.board[0]-p.board[0])*1000;
      eq(p.board.slice(1),q.board.slice(1));
      if(!p.angle)assert(Math.abs(offset-(before.mode.startsWith('left-')?-180:180))<1e-4);
      if(p.angle===35)eq(p.board,q.board);
      eq(p.rgb===q.rgb,Math.abs(offset)<1e-6);
      pairs.push([a.step,p.angle,+offset.toFixed(5),p.rgb===q.rgb,p.bare]);
    }
  }
  return pairs;
}
export function movement(controls){
  const ref=controls['left-carry'],delta={};
  for(const mode of pairs){
    const target=controls[mode],counts={};
    eq(target.length,ref.length);
    for(const [i,input] of target.entries()){
      const old=ref[i];
      eq(Object.keys(input),Object.keys(old));
      for(const k of Object.keys(input)){
        if(JSON.stringify(input[k])===JSON.stringify(old[k]))continue;
        assert(mode.startsWith('right-')&&['fx','fy','fup','fh'].includes(k),mode+' '+k+' at '+i);
        counts[k]=(counts[k]??0)+1;
      }
    }
    delta[mode]=counts;
  }
  for(const hand of ['left','right'])eq(controls[hand+'-empty'],controls[hand+'-carry']);
  return delta;
}
export function assemble(baseline,proposal,visits,controls){
  const modes=Object.keys(visits);
  eq(modes,pairs);
  const all=[],compared={};
  for(const [mode,{stock,aside}] of Object.entries(visits)){
    eq([stock.mode,aside.mode,stock.manifest,aside.manifest],[mode,mode,baseline.manifest,proposal.manifest]);
    compared[mode]=paired(stock,aside);
    all.push(stock,aside);
  }
  eq(new Set(all.map(q=>q.id)).size,all.length);
  const stock=Object.values(visits).map(g=>g.stock),aside=Object.values(visits).map(g=>g.aside);
  const first=visits['left-carry'].stock;
  // Compare the same run of the night, not just the final position.
  for(const v of stock){
    for(const key of ['actors','story','path'])eq(v.night[key],first.night[key],v.mode+' '+key);
    eq(v.actions.actions.map(({gesture,...t})=>t),first.actions.actions.map(({gesture,...t})=>t));
  }
  eq(first.events,'b7893e224bf4b87390cdcc1e0d6c0c2db73a59a94936181863528a7353cbab96');
  eq(first.seen.at(-1).samples[0].handle.map(q=>q.overlap),[220,246]);
  const stats={stock:totals(stock),aside:totals(aside),all:totals(all)};
  const delta=movement(controls);
  for(const v of stock)eq(hash(controls[v.mode]),v.night.inputs);
  return {game,baseline,proposal,angles,delta,compared,stats,visits};
}
export async function collect(prefix){
  sharp.concurrency(1);sharp.cache(false);
  const stock=await build(),aside=await candidate(stock);
  eq(stock.summary.manifest,manifest);
  eq(aside.summary.manifest,'c7b707c3507ed11af346dc7bb359493550a7d0b0f6447fc5d3b2ed35ad6dcef3');
  const visits={},controls={};
  try{
    for(const mode of pairs){
      const [hand,payload]=mode.split('-'),row=visits[mode]={};
      for(const [key,b] of Object.entries({stock,aside})){
        const data=await visit('read',b,hand,payload,prefix+'-'+key+'-'+mode);
        const inputs=data.v.events.map(q=>q.input);
        if(key==='stock')controls[mode]=inputs;else eq(controls[mode],inputs);
        row[key]=await audit(data,key);
      }
    }
    return assemble(stock.summary,aside.summary,visits,controls);
  }finally{aside.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,action,file,...other]=process.argv.slice(2);
  eq(other,[]);assert(['write','check'].includes(action));
  const root=resolve('out/work');
  for(const p of [prefix,file]){
    eq(dirname(resolve(p)),root);eq(fs.realpathSync(dirname(p)),root);
    assert(/^[a-z][a-z0-9-]*(\.json)?$/.test(basename(p)));
  }
  assert(file.endsWith('.json'));
  eq(fs.existsSync(file),action==='check');
  const result=await collect(prefix),bytes=Buffer.from(JSON.stringify(result)+'\n');
  if(action==='write'){
    const f=fs.statfsSync(root);assert(f.bavail*f.bsize>2101248*1024+bytes.length+65536);
    fs.writeFileSync(file,bytes,{flag:'wx',flush:true});
  }
  eq(fs.realpathSync(file),resolve(file));assert(fs.lstatSync(file).isFile());
  assert(fs.readFileSync(file).equals(bytes));
  console.log('Paired',action,hash(result),sha(bytes),bytes.length);
  console.log('Totals',JSON.stringify(result.stats));
  process.exit(0);
}
