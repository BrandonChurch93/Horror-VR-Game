// R514. Three fixed controller plans from the night owner, beginning at
// the title. No game-state reads while driving. Watch the actual Statue.
// node tools/lib/amphora-defend.mjs [ward|dark|withdraw NEW_DIRECTORY]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {basename} from 'node:path';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {extended,seal} from './amphora-pipe.mjs';
import {capture} from './amphora-live.mjs';

const eq=assert.deepEqual,poses=JSON.parse(readFileSync(new URL('./amphora-poses.json',import.meta.url)));
export const cases={
  withdraw:{tape:'c77ac69c3328cca604972ede3ae3e2d750be5e1da205e2fd00c1d7692cea0981',
    n:485,pulls:[4,382],caught:339.75},
  ward:{tape:'b84c78e71ebffe4a9e963e57ec8dc424b1a89dc9fec9218d8b067a2df097a58c',
    n:510,pulls:[4,467],caught:342.25},
  dark:{tape:'87bbdf33df3d4ca68419512fc1e9e482648cda6b5a2fcc1a5013c1dfeb860495',
    n:510,pulls:[],caught:327.75}
};
const home=extended('push'),base=home.end,cut=home.payload.rows.length;
eq([hz,per,base,cut,home.commands],[60,15,17476,1057,'539e8f0b6cd95a26f8c313c515851cd86039bb4e3710c891e96a3f54f1f49906']);
// Each pose row in the fixture holds a run length in packets, then the
// original 32-bit head/left quaternion, left XYZ, right XYZ, right
// quaternion and stick XY. The two trigger pulses are the only buttons.
function suffix(mode){
  const plan=cases[mode],tail=mode==='withdraw'?poses.back:poses.pass;
  const rows=[];
  for(const [repeat,...v] of [...poses.approach,...tail]){
    assert(Number.isInteger(repeat)&&repeat>0&&repeat<=plan.n);
    assert(v.length===16&&v.every(Number.isFinite));
    const xyz=v.map(Math.fround),aim=xyz.slice(0,4),wrist=xyz.slice(10,14);
    assert([aim,wrist].every(q=>Math.abs(Math.hypot(...q)-1)<1e-6));
    const pad=(pos,rot,axes,fire=false)=>({pos,rot,axes:[null,null,...axes],buttons:[+fire,0,0,0,0,0,0]});
    for(let i=0;i<repeat;i++){
      const down=plan.pulls.includes(rows.length);
      rows.push({n:6,head:[0,Math.fround(rules.hand.eye),0,...aim],
        left:pad(xyz.slice(4,7),aim.slice(),xyz.slice(14)),
        right:pad(xyz.slice(7,10),wrist.slice(),[0,0],down)});
    }
  }
  eq(rows.length,plan.n);return rows;
}
const common=[291.5,319.25,322,322.25,323.5,325.25,325.5,326.5,327.25,327.5];
const pass=[327.75,328.25,328.5,329,329.5,329.75,330,330.25,330.75,331.5,
  332,332.25,332.5,332.75,333,334,335.5,336.5,337.5,337.75,338,339,340.5,341.5,342];
const back=[327.75,328.25,328.5,329,329.25,330,331.5,333.25,338,339.5];
export function defend(mode){
  assert(Object.hasOwn(cases,mode));
  const p=cases[mode],rows=structuredClone(home.payload.rows),tail=suffix(mode);
  const timeline=home.timeline.map(t=>({...t,sample:t.k===base}));
  // Mark the FIRST complete controller packet to show the decision. No
  // splitting a packet: rule time and picture time are not the same.
  const times=common.concat(mode==='ward'?pass:mode==='withdraw'?back:[]);
  const marks=[base,...times.map(t=>base+6*Math.ceil((t*hz+1-base)/6))];
  let end=base;
  for(const r of tail){
    end+=r.n;rows.push(r);
    timeline.push({k:end,label:'defence',sample:marks.includes(end)});
  }
  eq(timeline.length,rows.length);eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  eq(hash(rows.slice(0,cut)),home.commands);
  eq(hash(rows),p.tape);
  assert(marks.at(-1)<p.caught*hz+1&&p.caught*hz+1<=end);
  // Catches are real game interruptions. Keep every chosen image in
  // order through the cut to black and the first report at the title.
  const after=[1,4,8,12,18,24,36,54,72,84,85,120,179,180];
  const payload={...home.payload,rows,marks,after,watch:'statue'};
  return {mode,ending:mode,end,commands:p.tape,timeline,payload,query:home.query};
}
export function twin(){
  const a=defend('ward'),b=defend('dark'),rows=structuredClone(a.payload.rows);
  for(const i of cases.ward.pulls)rows[cut+i].right.buttons[0]=0;
  eq(rows,b.payload.rows);
  eq(b.payload.marks,a.payload.marks.slice(0,b.payload.marks.length));
  eq(defend('withdraw').payload.rows.slice(0,cut+370),a.payload.rows.slice(0,cut+370));
  return [a,b];
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);eq(extra,[]);
  if(!mode){
    for(const p of [...twin(),defend('withdraw')])console.log('Defence',JSON.stringify(seal(p)));
  }else{
    const p=defend(mode);assert(basename(out).endsWith('-statue-'+mode));
    console.log('Defence',JSON.stringify(seal(p)));
    await capture(mode,p,out);
  }
}
