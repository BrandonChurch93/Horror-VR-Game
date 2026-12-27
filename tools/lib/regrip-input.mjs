// R749. All changes here are pad samples, in floor space, after the
// original high drop. No direct body movement, grabs or object edits.
import assert from 'node:assert/strict';
import {play} from './setdown-input.mjs';

export const routes=['wait','rise','brief','short','swing','reverse','quick','range','before'];
export function trial(key){
  assert(routes.includes(key));
  const {rows,marks}=play('early'),end=marks.end;
  assert.deepEqual([end.step,marks.again.step,rows.length],[1120,1100,266]);
  if(key==='wait')return {rows,marks};
  const at=s=>s-end.step+end.row;
  const sample=structuredClone(rows[end.row]);
  const append=(step,down,dx=0,dy=0,dz=0)=>{
    const r=structuredClone(sample);
    assert.equal(r.n,1);assert.equal(at(step),rows.length);
    r.left.buttons[1]=Number(down);
    r.left.pos=r.left.pos.map((v,k)=>v+[dx,dy,dz][k]);
    rows.push(r);
  };
  const mark=(key,step)=>marks[key]={step,row:at(step)};
  const ease=n=>{const t=Math.min(1,Math.max(0,n));return t*t*(3-2*t);};
  if(key==='range'||key==='before'){
    rows.length=at(1073);
    for(let s=1073;s<=1160;s++){
      // In one take stay open throughout the fall. In the other move
      // past the offer limit, close, return still closed, then retry.
      const range=key==='range';
      const x=range?.351*ease((s-1072)/11)*(1-ease((s-1092)/24)):0;
      const pressed=range?(s>=1086&&s<=1122||s>=1132):s>=1084;
      append(s,pressed,x);
    }
    delete marks.miss;delete marks.openAgain;
    if(key==='range'){mark('miss',1086);mark('openAgain',1123);}
    mark('again',key==='range'?1132:1084);mark('end',1160);
  }else{
    if(key==='quick'){
      rows.length=at(1092);
      for(let s=1092;s<=1120;s++)append(s,true);
      mark('again',1092);
    }
    const early=key==='brief',first=early?1101:1121;
    rows.length=at(first);
    const stop=early?first:key==='swing'?1140:key==='reverse'?1205:1175;
    for(let s=first;s<=stop+60;s++){
      const t=ease((s-1120)/42);
      const h=early?0:key==='short'?.085:key==='reverse'?.155*(1-ease((s-1162)/30)):.39;
      const swing=key==='swing'?Math.min(1,Math.max(0,(s-1120)/20)):0;
      append(s,s<stop,.24*swing,h*t,.06*swing);
    }
    if(!early)mark('peak',Math.min(stop-1,1162));
    mark('second',stop);mark('end',stop+60);
  }
  for(const a of Object.values(marks))assert.equal(rows.slice(2,a.row+1).reduce((s,r)=>s+r.n,0),a.step);
  return {rows,marks};
}
