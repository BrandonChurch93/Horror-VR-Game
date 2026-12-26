// R711. Production inputs and original GLBs versus the staged copy
// batches. No stub for the rules or body. Textures are not sampled.
// node tools/lib/splinter-trace.mjs out/work/<trial>
import ok from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {deserialize} from 'node:v8';
import {setup} from './splinter-hook.mjs';
const eq=ok.deepStrictEqual,impact=11528;

function original(root){
  // A different process: no candidate module in the reference path.
  // JSON erases the sign bit on -0. Keep both instance arrays in
  // binary for an exact comparison of the float32 entries.
  const ctrl=new URL('./vessel-trace.mjs',import.meta.url).href;
  const run="import {serialize} from 'node:v8';const {collect}=await import(process.argv[1]);"+
    "process.stdout.write(serialize(await collect(process.argv[2],false)));";
  const rows=deserialize(execFileSync(process.execPath,['--input-type=module','-e',run,ctrl,root],{
    stdio:['ignore','pipe','inherit']
  }));
  eq(rows.length,5);return rows;
}
export async function replay(root){
  const before=original(root);
  await setup(root);
  const {collect}=await import('./vessel-trace.mjs');
  const {hash,hz,per}=await import('./listener-walk.mjs');
  const after=await collect(root,true);
  const results=after.map(r=>r.outcome);
  eq(results,before.map(r=>r.outcome));
  eq(hash(results),'df4b048be9f1dce76d926ebca1da4861a3584d551e4c05571f375d1b049a7841');
  for(const [i,{outcome:r,poses}] of after.entries()){
    const noisy=r.id!=='soft';
    eq(r.switches.filter(s=>s.tag==='N22').map(s=>[s.step,s.state]),noisy?[[impact,'broken']]:[]);
    eq(r.knocks,noisy?[[11535,[21],[40],['knocked','hunt starts']]]:[]);
    eq(r.events.filter(e=>e[2]==='hunt'),noisy?[[11535,192.25,'hunt','listener']]:[]);
    eq(r.throws,[]);eq(r.hide,[199.75,200.25,null,null,197.25][i]);
    eq(r.end[2],r.hide===null?'free':'hidden');
    eq(Object.keys(poses),noisy?['N22','N22/broken']:['N22']);
    for(const [code,o] of Object.entries(poses)){
      const split=code.endsWith('/broken');
      eq(o.kind,split?'amphora_broken':'amphora');
      eq(o.pieces,split?{as:'shape',at:[44.2,0,19.3]}:null);
      eq(o.mat,before[i].poses[code].mat);
    }
    const giveUp=r.events.filter(q=>q[2]==='giveup').map(x=>x[1]);
    eq(giveUp,[[213],[],[208.25],[208.25],[208.25]][i]);
    console.log('Matched',JSON.stringify({id:r.id,mm:r.mm,frames:r.frames,knock:r.knocks,
      events:r.events,hide:r.hide,giveUp,end:r.end,track:r.track,commands:r.commands,matrices:r.matrices}));
  }
  const frames=results.reduce((n,r)=>n+r.frames,0);
  console.log('Paired trace',hash(results),frames,'preparations',frames*18,'instance slots each',hz,'Hz',per,'steps per rule');
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);await replay(resolve(process.argv[2]));
}
