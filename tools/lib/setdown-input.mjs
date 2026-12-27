// R748. New pad streams derived from R747. The old tapes are controls.
// The tilt comes from a walking bump; nothing places or edits a maker.
import assert from 'node:assert/strict';
import {reel} from './trestle-input.mjs';
import {cases} from './trestle-check.mjs';

const eq=assert.deepStrictEqual;
export const extra=['quick','twice','tilt','nudge','high','highSide','early'];
export const paths=[...cases,...extra];
export function play(key){
  if(cases.includes(key))return reel(key);
  assert(extra.includes(key),key);
  const tipped=key==='tilt'||key==='highSide';
  const base=key==='quick'?'retry':key==='twice'?'over':tipped?'side':'edge';
  const {rows,marks}=structuredClone(reel(base));
  const step=row=>rows.slice(2,row+1).reduce((s,r)=>s+r.n,0);
  const mark=row=>({row,step:step(row)});
  const start=marks.held.row;
  eq([step(start),rows[start].left.buttons[1]],[1011,1]);
  if(key==='quick'){
    // Only one sample with the glove open, then the original second lift.
    const next=marks.release.row+1;
    eq(marks.again.row-next,48);
    rows.splice(next,48);
    delete marks.end;
    for(const k of ['again','lift'])marks[k]=mark(marks[k].row-48);
  }else if(key==='twice'){
    // Two distinct release edges within one rules interval.
    rows[start+2].left.buttons[1]=1;
    marks.again=mark(start+2);marks.second=mark(start+3);
  }else if(key==='tilt'){
    // Keep the last sideways grip fixed, open and take it again.
    rows.length=start+1;
    for(let j=0;j<50;j++){
      const r=structuredClone(rows[start]);eq(r.n,1);
      r.left.buttons[1]=Number(j>=40);rows.push(r);
    }
    delete marks.lift;delete marks.last;
    marks.release=mark(start+1);marks.again=mark(start+41);marks.end=mark(rows.length-1);
  }else{
    // Same approach and orientation, different final translation in
    // floor space. Hold 14 steps at rest before opening the grip.
    const delta=key==='nudge'?[.12,0,0]:[0,tipped?.75:.52,-.11];
    const count=marks.lift.row-start,from=rows[start].left.pos;
    eq([count,marks.last.step-marks.lift.step,marks.release.step],[46,14,1072]);
    for(let j=start+1;j<rows.length;j++){
      const u=Math.min((j-start)/count,1),t=u*u*(3-2*u);
      const r=rows[j];eq(r.n,1);
      r.left.pos=from.map((v,i)=>v+delta[i]*t);
      if(key==='early'&&(j>marks.release.row&&j<=marks.release.row+18||j>=marks.release.row+28))
        r.left.buttons[1]=1;
    }
    if(key==='early'){
      marks.miss=mark(marks.release.row+1);
      marks.openAgain=mark(marks.release.row+19);marks.again=mark(marks.release.row+28);
    }
  }
  for(const a of Object.values(marks))eq(mark(a.row),a);
  eq(rows.slice(0,start+1),reel(base).rows.slice(0,start+1));
  return {rows,marks};
}
