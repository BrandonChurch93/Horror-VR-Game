// Local production game, no placement or replaced resource. The two
// former grid samples remain at their ORIGINAL times after a repair.
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {releaseLab} from './throw-contact.mjs';
import {visits,run} from './throw-screen.mjs';
import {key} from './throw-check.mjs';
import {drive} from './throw-controls.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual;
export const scenes={
  office:visits.office,
  staff:{...visits.office,code:'N10'},
  paintings:{...visits.office,code:'N26'},
  lobby:{code:'N29',method:'right',kind:'wall',quiet:false}
};
export function plan(lab,file,id){
  const report=JSON.parse(read(file)),test=scenes[id];assert(test);
  const control=report.rows.find(t=>t.id===key(test));
  eq(report.identity,lab.identity);eq(control.room,id);
  const {air}=control,a=drive(lab,test,null,null,air);
  eq(digest(a),control.active);
  const shots=['ready','held','release','early','half','edge','blocked','before','floor']
    .filter(l=>a.commands.some(q=>q.label===l)).sort((aLabel,bLabel)=>
      a.commands.find(q=>q.label===aLabel).step-a.commands.find(q=>q.label===bLabel).step);
  assert(shots.includes('floor')&&shots.includes('release')&&shots.length>=6);
  return {a,control,shots,test};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,report,out,id,...extra]=process.argv.slice(2);
  assert(!extra.length&&Object.hasOwn(scenes,id));
  const lab=await releaseLab(dir);
  try{
    const {test,control,shots}=plan(lab,report,id);
    console.log('Recording',control.id,control.active,shots);
    mkdirSync(out,{recursive:true});
    await run(lab,id,out,control.air,shots,test);
  }finally{await lab.close();}
}
