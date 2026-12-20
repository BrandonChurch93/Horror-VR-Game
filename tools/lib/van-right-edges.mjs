// The pre-hide problem is outside the shell. Reproduce the complete
// approach for the owner without sending the game, any account or a URL.
// node tools/lib/van-right-edges.mjs CONTROL_DIR [MATCHED_TRIAL_DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {load,images} from './van-right-read.mjs';
import {corners} from './van-right-field.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual;
const name='Left grip on the edge: hide in here (Under the delivery van)';
export async function edgeRecord(item){
  const {v}=item,n=v.eye,rows=[],reset=[];
  eq(n,320);
  let prev;
  for(const r of v.log){
    const k=r.game.steps;
    if(k<3399||k>3462)continue;
    const {head,hand,near,board,inside,lines,prompt}=r;
    const common={step:k,t:r.t,head,hand,near,board,inside,lines,prompt,game:r.game};
    if(k===3399){
      eq(lines,[]);eq(board,null);
      rows.push(common);continue;
    }
    eq([r.game.phase,r.game.focus,r.hide.on,prompt,lines],
      ['free',{kind:'hide',i:1},false,name,[name]]);
    const {x,y,z,yaw}=board,key=[x,y,z,yaw];
    if(!prev||hash(prev)!==hash(key))reset.push(k);
    prev=key;
    const snap=v.shots.find(s=>s.step===k);
    const b=snap?(await images(item,k))[0]:null;
    const axes=[0,1].map(eye=>{
      const q=corners(r,eye);
      if(!b)return {q};
      // A bright pixel at the edge can be part of a stroke or the
      // background. Report the count, not a verdict on which letters fit.
      let left=null,edge=0;
      for(let j=Math.max(0,Math.floor(q.down[0]*n));j<=Math.min(n-1,Math.ceil(q.down[1]*n));j++){
        for(let i=Math.max(0,Math.floor(q.across[0]*n));i<Math.min(n,Math.ceil(q.across[1]*n));i++){
          const a=3*((2*j+eye)*n+i);
          if(Math.min(b[a],b[a+1],b[a+2])<109)continue;
          left=left===null?i:Math.min(left,i);if(i===0)edge++;
        }
      }
      return {q,left,edge};
    });
    rows.push({...common,axes,photo:b?sha(b):null});
  }
  eq(rows.length,21);
  eq(reset,[3405,3411,3417,3438,3453]);
  const crosses=rows.filter(r=>r.axes?.some(e=>e.q.within<0)).map(r=>r.step);
  const both=rows.filter(r=>r.axes?.every(e=>e.edge>0)).map(r=>r.step);
  eq(crosses,[3429,3432,3435,3447,3450]);
  eq(both,[3432,3435,3450]);
  eq(rows.filter(r=>r.near).map(r=>r.step),[3456,3459,3460,3462]);
  return {units:'metres, head degrees YXZ, board yaw radians; t is rule time; 320 pixels per eye',
    selector:'Free approach, before the entry fade. Not the exit instruction.',
    reset,crosses,both,rows,signature:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,trial,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=load(dir,'right-old'),item=await edgeRecord(a);
  eq(a.record,'66dd7a418ca1143faf5853be26f014024bcfa59d4723a8c9583ba4ccabaee050');
  if(trial)eq(await edgeRecord(load(trial,'right-new')),item);
  console.log(JSON.stringify(item));
}
