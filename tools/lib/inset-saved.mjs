// Read the actual game, both controller witnesses and the first overlay
// alongside one another. A filename or matching timestamp is not a pair.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {mounted} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {plan,visit} from './pa-check.mjs';
import {rebuild,verifyOverlay} from './inset-room.mjs';
import {gloves,compareReadings} from './inset-record.mjs';

const eq=assert.deepEqual,home=resolve('out/work');
export const hands=['left','right'];
export const second='5801ccfde57edb54e25b3ebd7eee71b6d62f231ec04e1bf33a913074b5b9ebcb';
export function local(...files){for(const f of files)eq(dirname(resolve(f)),home);}
export function receipt(action,path,value,label){
  local(path);assert(['write','read'].includes(action));
  const bytes=Buffer.from(JSON.stringify(value,null,2)+'\n');
  if(action==='write'){
    const s=statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+bytes.length+65536);
    write(path,bytes,{flag:'wx'});
  }
  eq(read(path).equals(bytes),true,'changed '+label);
  console.log(label,sha(bytes));
}
export async function saved(dir,report,prefix,firstFile,secondFile){
  local(dir,report,prefix,firstFile,secondFile);
  const bytes=read(report),prev=JSON.parse(bytes),p=await plan(dir,mounted);
  try{
    eq([prev.game,prev.tree,prev.route],[mounted.game,mounted.tree,p.row.stats.commands]);
    eq([prev.totals.sessions,prev.guards.length],[10,34]);
    const originalPin=sha(read(new URL('./fixtures/pa-290d/hatch.js',import.meta.url)));
    eq(originalPin,'eff99f02277df9078e0985b5486c79b14d9a0629e2af6c89e2004bcc2e8e7505');
    const first=await rebuild(p,firstFile,originalPin),next=await rebuild(p,secondFile,second);
    eq(first.summary,prev.model);
    eq(next.summary.matrices,first.summary.matrices);
    assert.notEqual(next.summary.geometry,first.summary.geometry);
    const baseline={},views={};
    for(const key of hands){
      const old=prev.visits['old-'+key],shown=prev.visits['new-'+key];
      local(old.dir,shown.dir);
      const initial=await visit(old.dir,p,key),witness=await visit(prefix+'-'+key,p,key);
      const overlay=await visit(shown.dir,p,key,false,first.wood);
      // The overlay never supplies a release wall-seat certificate.
      // JSON omits that single undefined field when storing the audit.
      const {seat,...recorded}=overlay.metadata;
      eq(seat,undefined);eq(initial.metadata,old);eq(recorded,shown);
      eq(verifyOverlay(overlay.a,first),prev.overlay[key]);
      compareReadings(initial,witness);compareReadings(initial,overlay,{trial:true});
      const base=gloves(witness.a,p),trial=gloves(overlay.a,p,{trial:true});
      const poses=a=>digest({...a,rows:a.rows.map(({old,...r})=>r)});
      eq(poses(witness.a.skin),poses(overlay.a.skin));
      // Record the model indices, vertices, controller and eye transforms.
      eq([witness.metadata.session,base.mesh,trial.mesh],[prev.sleeves[key].baseline,
        prev.sleeves[key].unchanged,prev.sleeves[key].trial]);
      baseline[key]={game:old.session,overlay:shown.session,skin:witness.metadata.session};
      views[key]=witness;
    }
    const inputs={game:mounted.game,tree:mounted.tree,report:sha(bytes),baseline,
      first:first.summary,next:next.summary};
    return {inputs,first,next,p,prev,views};
  }catch(e){p.m.pkg.site.clean();throw e;}
}
