// node tools/lib/torch-edges.mjs OLD_BUILD NEW_BUILD write|read FILE
// R472. Small finite input model. One uninterrupted session per word;
// not a body, a night, a browser, or a claim about hardware reconnection.
import assert from 'node:assert/strict';
import {inspectBuild,mounted,restored} from './comfort-release.mjs';
import {local,receipt} from './inset-saved.mjs';
const [before,after,mode,file,...extra]=process.argv.slice(2);
assert(!extra.length&&file);local(before,after,file);
const eq=assert.deepEqual,letters='uUdDspm',length=5;
// u/d: released/pulled; capitals: the same without a pose.
// s: no source; p: source without pad; m: controls not read (system menu).
// The oracle is two consecutive observations, not the game's armed flag.
const up=c=>c==='u'||c==='U',down=c=>c==='d'||c==='D';
const hands=['right','left'];
const inputs=await Promise.all([before,after].map(async (root,i)=>{
  const {site,summary}=inspectBuild(root);
  eq(summary.game,[mounted,restored][i].game);
  const {makeInput}=await site.load('src/xr/input.js'),{XR}=await site.load('src/xr/numbers.js');
  return {site,makeInput,XR,original:XR.hands.light};
}));
eq(inputs[0].site.read('src/xr/numbers.js'),inputs[1].site.read('src/xr/numbers.js'));
const source=(h,pull,missing=false)=>({
  handedness:h,gripSpace:h,targetRaySpace:h,
  gamepad:missing?null:{axes:[0,0,h==='right'?.72:0,h==='left'?-.9:0],
    buttons:Array.from({length:6},(_,i)=>({pressed:i===0&&pull,value:+(i===0&&pull)}))}
});
const pose=h=>({transform:{position:{x:h==='left'?-.19:.19,y:1.3,z:-.34},
  orientation:{x:0,y:0,z:0,w:1}}});
function run(hand,lit){
  for(const {XR} of inputs)XR.hands.light=hand;
  const cases={};
  for(const c of letters){
    const session={inputSources:hands.filter(h=>h!==hand||c!=='s')
      .map(h=>source(h,h===hand&&down(c),h===hand&&c==='p'))};
    const frame={getPose:h=>h===hand&&(c==='U'||c==='D')?null:pose(h)};
    cases[c]=state=>c==='m'?state.away():state.read(session,frame,{},1/72);
  }
  let words=0,reads=0,expected=0,oldExtra=0,newExtra=0;
  const faults={s:0,p:0,m:0};
  function test(word){
    const [a,b]=inputs.map(({makeInput})=>{
      const input=makeInput();input.reset();input.wish.flashlight=lit;return input;
    });
    let light=lit;
    for(let j=0;j<word.length;j++){
      const c=word[j],prev=word[j-1],want=up(prev)&&down(c);
      const prior=a.wish.flashlight,trial=b.wish.flashlight;
      cases[c](a);cases[c](b);reads++;
      const {flashlight:old,...other}=a.wish,{flashlight:now,...control}=b.wish;
      eq(control,other);eq(a.armed,b.armed);eq(a.armedUse,b.armedUse);
      if(want){
        light=!light;expected++;
        assert.notEqual(old,prior,word);assert.notEqual(now,trial,word);
      }else{
        if(old!==prior){
          assert(down(c)&&Object.hasOwn(faults,prev),word);
          faults[prev]++;oldExtra++;
        }
        if(now!==trial)newExtra++;
      }
      eq(now,light,word+' at '+j);
    }
    words++;
  }
  function walk(word){
    if(word.length===length){test(word);return;}
    for(const c of letters)walk(word+c);
  }
  walk('');
  eq(words,letters.length**length);eq(reads,words*length);
  eq(expected,(length-1)*2*2*letters.length**(length-2));
  assert(Object.values(faults).every(n=>n>0));eq(newExtra,0);
  return {words,reads,expected,oldExtra,newExtra,faults};
}
const rows=[];
try{
  for(const hand of hands)for(const lit of [false,true]){
    const stats=run(hand,lit);
    if(rows.length)eq(stats,rows[0].stats);
    rows.push({hand,lit,stats});console.log(hand,lit,JSON.stringify(stats));
  }
}finally{
  for(const {XR,site,original} of inputs){XR.hands.light=original;site.clean();}
}
const totals={};
for(const k of ['words','reads','expected','oldExtra','newExtra'])
  totals[k]=rows.reduce((n,x)=>n+x.stats[k],0);
console.log('INPUT SEQUENCES',JSON.stringify(totals));
receipt(mode,file,{old:mounted.game,game:restored.game,letters,length,rows,totals},'TRIGGER EDGES');
