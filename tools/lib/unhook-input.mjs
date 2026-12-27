// R750. The original withdrawal, its reflection about the handle,
// quicker and slower pulls, an oblique pull, and a pause mid-pull.
// Change only controller samples. Do not swap walking or turning axes.
import assert from 'node:assert/strict';
import {trial} from './regrip-input.mjs';

const settings={
  range:[11,0,0],mirror:[11,Math.PI,0],fast:[9,0,0],
  slow:[16,0,0],slant:[11,.28,0],pause:[11,0,4]
};
export const paths=Object.keys(settings);
const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t);};
export function pull(key){
  assert(Object.hasOwn(settings,key),key);
  const {rows,marks}=trial('range');
  if(key==='range')return {rows,marks};
  const [length,angle,wait]=settings[key];
  const at=s=>marks.end.row+s-marks.end.step,release=1072;
  const start=rows[at(release)].left.pos;
  const miss=Math.max(marks.miss.step,release+length+wait+1);
  marks.miss={step:miss,row:at(miss)};
  for(let s=release+1;s<=1122;s++){
    const r=rows[at(s)],j=s-release;
    assert.equal(r.n,1);
    const time=j-Math.min(wait,Math.max(0,j-2));
    const distance=.351*ease(time/length)*(1-ease((s-1092)/24));
    const dx=key==='mirror'?-distance:distance*Math.cos(angle);
    const dz=key==='slant'?distance*Math.sin(angle):0;
    r.left.pos=[start[0]+dx,start[1],start[2]+dz];
    r.left.buttons[1]=Number(s>=miss);
  }
  for(const v of Object.values(marks))
    assert.equal(rows.slice(2,v.row+1).reduce((s,r)=>s+r.n,0),v.step);
  return {rows,marks};
}
