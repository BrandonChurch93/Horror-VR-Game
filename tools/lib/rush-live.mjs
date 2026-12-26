// R729. The sprint is identical. The night has stopped before any of the
// added draws. Subdivide one released, still packet; never steer the game.
// node tools/lib/rush-live.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {schedule as old} from './ledge-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const added=[7,8,9,10,11];
const unpack=packets=>packets.flatMap(({n,...row})=>Array(Math.max(n,1)).fill([!n,row]));
export function schedule(mode){
  const p=old(mode);
  if(mode!=='run')return p;
  eq([p.commands,p.program,p.last,p.rows.length],[
    '7e3342654d4654f78bcc0a80fe78d75e61d73d9d1682761aebbd22a1ae254b43',
    '0256ab22197183ae0f7e8108badf1b3af2d2e031af5704b3719d2059e72438c1',38461,1007]);
  const i=p.ages.indexOf(12),ages=p.ages.slice(),extra=p.extra.slice(),marks=p.marks.slice();
  const row=extra[i];
  eq([i,ages[i-1],row.n],[2,6,6]);
  for(const hand of [row.left,row.right]){
    eq(hand.axes,[null,null,0,0]);eq(hand.buttons,[0,0,0,0,0,0,0]);
  }
  eq({...extra[i-1],n:6},row);
  ages.splice(i,0,...added);
  marks.splice(marks.length-p.ages.length+i,0,...added.map(()=>p.last));
  extra.splice(i,1,...[...added,12].map(()=>({...structuredClone(row),n:1})));
  eq(unpack(extra),unpack(p.extra));
  eq([ages.at(-3),ages.at(-2),extra.at(-2).left.buttons[0],extra.at(-2).n,marks.at(-1)],[240,240,1,0,15]);
  const needle='"after":'+JSON.stringify(p.extra);
  eq(p.code.split(needle).length,2);
  const code=p.code.replace(needle,()=>'"after":'+JSON.stringify(extra));
  new Function('return '+code);
  return {...p,ages,marks,extra,code,commands:hash([...p.rows,...extra]),program:sha(code)};
}
export function compare(){
  const results={};
  for(const mode of ['run','beam','sneak']){
    const a=old(mode),b=schedule(mode);
    eq([a.rows,a.timeline,a.query],[b.rows,b.timeline,b.query]);
    if(mode!=='run')eq([a.commands,a.program,a.marks],[b.commands,b.program,b.marks]);
    const {commands,program,marks,ages}=b;
    results[mode]={commands,program,marks:marks.length,ages,tail:hash(unpack(b.extra)),
      body:hash(b.rows),packets:b.rows.length+ages.length};
  }
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=compare();
  console.log('Schedules',hash(result),JSON.stringify(result));
}
