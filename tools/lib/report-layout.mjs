// Lead 945. Check the DOM line boxes (including the bottom after a real
// wheel event). These records are a presentation control, not game runs.
import assert from 'node:assert/strict';
import {ink,parts} from './report-evidence.mjs';
const eq=assert.deepEqual;
export function fit(r,pictures,saved){
  const lines={...saved.papers,...Object.fromEntries(saved.previous.slice(0,-1).map(v=>['night'+v.night,v.line]))};
  eq(Object.keys(lines).length,12);eq(new Set(Object.values(lines)).size,12);
  const result=[],prints={},sizes=[[390,844],[1280,720],[960,400],[375,520]];
  eq(r.layouts.length,sizes.length*Object.keys(lines).length);
  for(const [index,{id,top:t,foot:f}] of r.layouts.entries()){
    const [w,h]=sizes[Math.floor(index/12)];
    eq([id,t.w,t.h,t.scroll,t.phase,t.history,t.steps,t.night,t.open,t.title,t.line],
      [Object.keys(lines)[index%12],w,h,0,'title',[],0,0,false,true,lines[id]]);
    eq(t.start,'Click to start the night');
    eq(t.bg,'rgba(0, 0, 0, 0.82)');
    parts({...t,last:t.line},t.parts);
    assert(['as built','short gaps','scrolled'].includes(t.fit));
    // The short window puts Settings in the flow in this layout even
    // when the content already fits. Only a positive range can scroll.
    eq(!!f,t.range>0);
    if(t.fit==='scrolled')eq([w,h],[375,520]);
    else eq(t.range,0);
    if(f){
      eq([f.phase,f.line,f.title,f.steps,f.history,f.fit,f.range,f.w,f.h],
        ['title',t.line,true,0,[],'scrolled',t.range,w,h]);
      assert(Math.abs(f.scroll-t.range)<=1);
      eq(f.parts.map(p=>p.text),t.parts.map(p=>p.text));
    }
    let count=0,minMargin=w,lower=0;
    for(const [i,p] of t.parts.entries()){
      eq(p.front.length,p.lines.length);
      for(const [j,[left,y,right,b]] of p.lines.entries()){
        assert(right>left&&b>y);
        minMargin=Math.min(left,w-right,minMargin);
        const visible=y>=0&&b<=h&&p.front[j];
        if(!visible){
          assert(f&&i>=3,'title, report and Start must be readable without scrolling');
          const [l2,t2,r2,b2]=f.parts[i].lines[j];
          assert(left===l2&&right===r2&&t2>=0&&b2<=h&&f.parts[i].front[j]);
          assert(Math.abs(y-t2-f.scroll)<1);
          lower++;
        }
        count++;
      }
    }
    assert(minMargin>=15.5,'no side margin');
    const gap=t.parts[4].rect[1]-t.parts[3].rect[3];
    assert(gap>=7.5,'help under Settings');
    const report=t.parts[1];
    if(w===390&&pictures[id])prints[id]=ink(pictures[id],report);
    result.push({id,w,h,lines:report.lines.length,fit:t.fit,scroll:t.range,count,lower,minMargin,gap});
  }
  eq(Object.keys(prints),['loss','win','catch']);
  eq(result.filter(r=>r.scroll>0).map(({w,h,id,scroll})=>[w,h,id,scroll]),[[375,520,'loss',2]]);
  assert(result.every(v=>v.lower===0),'text below first view or obscured');
  return {result,prints};
}
