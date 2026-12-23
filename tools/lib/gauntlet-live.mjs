// R629. One fresh IWER title for every action. The two hands, face
// buttons, sticks and body are those of the seed-32 controller tape.
// node tools/lib/gauntlet-live.mjs plan
// node tools/lib/gauntlet-live.mjs record swing out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {gauntlet} from './gauntlet-xr-inputs.mjs';
import {morning} from './after-cover-morning.mjs';
import {compile} from './breaker-clear-build.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {hash,sha,hz,per} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify;
export const original={"game":"3918aee7dc9cb39328d5489d968b36ca372fb53b","tree":"8cd5e373898187c50bdea37ee5b9762ea5a09fd4","asset":"assets/index-CBNBtEdG.js","js":"70e538457f778bb95bc53701da00275392f320ab3c9541911c00d697b0e856d0","html":"292fcb66b6191a0fe8ebf73c1ca00d276a8f92a1d4877e7506093916abfb6c06","files":132,"manifest":"92b414100ba29212cd32129de9b8d99a30cba52e3b6d8c5691938a2533f693f1"};
const source={
  stock:'c1af765d2bb79a1a444df5080e01bc4c2e055be88daaefaf1f6c27ca74ae6de8',
  open:'092bed3e4c8d64fbd0b851d8f023577d7ae476b452e11ad2c875a3a409f8a548',
  drop:'dc01785fd8916137874b24ecfc45863ca313129284119c3dd58ba5e9768acc26',
  swing:'a5c2ef8e9ee3682e64108c5db42c60eeb4b77df2a0293daa6132ff5e1f7adc34',
  carry:'9dd7c43db3a0bacdfd10d36183879342dd6a2ec6b7f104104a1438de77ef1b4c',
  early:'7952e3b1fefc4dceff833fc6be9093a4fe1799ac40328f9eb32bf1998206c4c9'
};
export const visits=Object.keys(source);
export function plan(mode){
  assert(visits.includes(mode));
  const lost=mode==='early',wait=lost?0:30;
  const {tape,rows}=gauntlet(lost?'swing':mode,wait),commands=hash(rows);
  eq([hz,per,tape.seed,commands],[60,15,32,source[mode]]);
  const base=morning(),seed=tape.seed,query={...base.query,seed};
  const who=lost?'statue':null,contact=lost?37561:43186;
  // All photographs on existing packet ends. The last photographed
  // controller packet may be a loss; never apply any unused input.
  const marks=lost?[37454,37514,37515,37527,37537,37538,37546,37555,37559,37560,37561]:
    [39254,39314,...mode==='stock'?[]:[39315,39319,39324,39327,39332,39337,39338,39339,
      39346,39355,39363,39368,39372],39374,39379,39382,39383,39391,39403,39404,39406,
      39421,39436,39451,39481,39571,43186];
  let k=-hz;
  const timeline=rows.map(({n},i)=>({i,k:k+=n}));
  const liveAt=timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  eq(liveAt.map(i=>timeline[i].k),marks);eq(marks.at(-1),contact);
  eq(liveAt.at(-1)+1,lost?1140:rows.length);
  const after=lost?[1,4,8,12,18,30,60,84,85,120,179,180,240]:base.after;
  const omit=timeline.filter(t=>t.i>=5&&!liveAt.includes(t.i)).map(t=>t.i);
  const payload={...base.payload,rows,marks,after,liveAt};
  // R626 already reads the actual frame and GL on the same callback,
  // without forcing any redraw. Omit only unsaved default-buffer draws.
  let code=base.code;
  function swap(a,b){
    const n=code.indexOf(a);assert(n!==-1&&n===code.lastIndexOf(a),a.slice(0,64));
    code=code.replace(a,()=>b);
  }
  swap(j(base.payload),j(payload));
  swap('idle=new Set('+j(base.omit)+')','idle=new Set('+j(omit)+')');
  swap("['thumbstick',3]","['thumbstick',3],[c===L?'y-button':'b-button',5]");
  swap('first.seed===425','first.seed===32');
  swap('o=s.body.makers[17]','o=s.body.makers[15]');
  swap('bucket:{code:o.code,at:[o.x,o.z]','pickup:{code:o.code,at:[o.x,o.y,o.z]');
  swap('h9:n.hideOpen[8]','h12:n.hideOpen[11]');
  swap('h=s.body.hides[8]','h=s.body.hides[11]');
  swap('heard:a.heardAt,','last:a.last,heard:a.heardAt,');
  swap('bucket:a.player?G.things().makers[17]:null,',`pickup:a.player?G.things().makers[15]:null,
      copy:a.player?window.__play.copies.at('N16'):null,
      carried:a.player?G.things().hand:null,`);
  if(lost){
    swap("check(interruption.phase==='dawn'&&!t.catch&&interruption.result.win,'not the expected dawn');",
      "check(interruption.phase==='caught'&&t.catch&&interruption.result.caughtBy==='statue','wrong catch');");
    swap("check(at===0&&interruption.step===43186,'wrong dawn time');",
      "check(at===t.catch.steps&&interruption.step===37561,'wrong catch time');");
  }
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain|leaveOut)\(/.test(code));
  new Function('return '+code);
  return {mode,seed,query,payload,after,commands,rows,timeline,marks,omit,code,contact,who};
}
export function load(dir,key,pin=original){
  const p=plan(key),item=readPinned(dir,p,pin),{v}=item;
  eq(v.summary,pin);eq(v.first.seed,32);
  eq([v.interruption.step,v.interruption.result.caughtBy,v.final.phase],[p.contact,p.who,'title']);
  eq(v.log.filter(r=>r.i!==null).map(r=>r.controls),p.rows.slice(0,v.interruption.i+1));
  eq(v.shots.map(s=>s.label),[...p.marks.slice(0,-1).map(k=>'step-'+k),'interrupted',...p.after.map(k=>'end-'+k)]);
  return item;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,key,dir,...more]=process.argv.slice(2);eq(more,[]);
  if(op==='plan'){
    assert(!key&&!dir);
    for(const k of visits){
      const p=plan(k);
      console.log(k,p.rows.length,p.commands,sha(p.code),p.payload.liveAt.length,p.after.length);
    }
  }else{
    if(op==='record'){
      const b=await compile('.',original.game);eq(b.summary,original);
      await recordPinned(dir,plan(key),b,original);
    }else eq(op,'read');
    const {visit,observations,v}=load(dir,key);
    console.log(key,visit,observations,v.log.length,v.beats.length,v.shots.length);
  }
}
