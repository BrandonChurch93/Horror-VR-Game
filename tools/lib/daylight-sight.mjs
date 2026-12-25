// R707. Geometry only. Do not present the projections below as new eye
// buffers. Retain the actual asymmetric frusta, head turn and eye separation.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {visit} from './daylight-run.mjs';
import {finish,words,start} from './daylight-live.mjs';
import {hash} from './listener-walk.mjs';
import {footprint,control} from './daylight-check.mjs';
import {saved,which,summary,narrow} from './daylight-panel.mjs';
import {sources} from './daylight-source.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
function pitchTo({r}){
  const {head:h,links}=r;
  eq(links.length,160);
  const [x,y,z]=links.slice(156,159);
  return Math.atan2(y-h.y,Math.hypot(x-h.x,z-h.z))/rad;
}
function tilt(lens,head,pitch){
  const m=new Matrix4().fromArray(lens.view);
  m.multiply(new Matrix4().makeRotationX((pitch-head.pitch)*rad));
  const ahead=new Vector3(0,0,-1).transformDirection(m);
  assert(Math.abs(Math.asin(ahead.y)/rad-pitch)<1e-5);
  const out={...lens,view:m.toArray()};
  eq(out.view.slice(12),lens.view.slice(12));
  return out;
}
function bounds(one,lens){
  const {info:{world},ink}=one;
  const {board,text}=footprint(lens,world,ink);
  // For the compact panel also report the transparent carrier mesh.
  // Its edge is not the visible border of the message.
  const carrier=footprint(lens,world,{points:ink.points}).board;
  return {board,text,carrier};
}
function minimum(rows){
  return Object.fromEntries(['board','text','carrier'].map(field=>[field,Math.min(...rows.map(r=>r[field]))]));
}
export function sight(group,raised,compact){
  eq(hash(group.store),control);
  eq(hash(raised.layouts.control),hash(compact.layouts.control));
  eq(raised.setup,compact.setup);eq(raised.setup.samples,4);
  for(const [id,d] of Object.entries({raised,compact})){
    eq([d.ids,d.control,d.visit],[sources(id).ids,control,group.visit]);
    eq([d.layouts[id].fall.title,d.layouts[id].locked.title],
      [d.layouts.control.fall.title,d.layouts.control.locked.title]);
  }
  const stop=which(group,finish),low=pitchTo(stop);
  const cases={control:raised.layouts.control,raised:raised.layouts.raised,compact:compact.layouts.compact};
  const report={lock:stop.r.links.slice(156,159),pitch:low,checks:{}};
  const active=cases.control.fall.seen.map(q=>q.k);
  eq([active.length,active[0],active.at(-1)],[17,words,210]);
  for(const [id,layout] of Object.entries(cases)){
    const checks=report.checks[id]={};
    for(const [key,one] of Object.entries(layout)){
      const sets={recorded:[],trackHeight:[],atFloor:[]};
      const measure={};
      for(const k of key==='locked'?[start]:active){
        const o=which(group,k),{s,r}=o;
        assert(one.seen.some(t=>t.k===k));
        const levels={recorded:r.head.pitch,trackHeight:pitchTo(o),atFloor:low};
        for(const [name,angle] of Object.entries(levels)){
          const eyes=s.draw.eyes.map((l,e)=>{
            const lens=tilt(l,r.head,angle),m=bounds(one,lens);
            if(name==='recorded'){
              const q=one.seen.find(t=>t.k===k).eyes[e];
              eq([q.fit[0].board,q.fit[0].text],[m.board,m.text]);
              if(id!=='control'){
                eq([q.shared,q.dim,q.absent,q.extra,q.signal],[0,0,0,0,q.base]);
                assert(q.fit[0].gap>0&&q.letters>0);
              }
            }
            assert(m.text>0);
            if(id==='compact')assert(m.board>0);
            return m;
          });
          sets[name].push(...eyes);
          if([start,120,finish].includes(k))measure[k+'/'+name]={angle,eyes};
        }
      }
      const minima=Object.fromEntries(Object.entries(sets).map(([k,v])=>[k,minimum(v)]));
      checks[key]={minima,measure};
    }
  }
  const a=report.checks.raised.fall,b=report.checks.compact.fall;
  assert(a.measure[finish+'/atFloor'].eyes.every(e=>e.board<0&&e.text>0));
  assert(a.measure['120/trackHeight'].eyes.every(e=>e.board<0&&e.text>0));
  assert(b.minima.atFloor.carrier<0&&b.minima.atFloor.board>0);
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const group=await visit('before'),a=saved(),b=saved(narrow);
  const result=sight(group,a,b);
  console.log('Sight',hash(result),JSON.stringify(result));
  console.log('Margins',JSON.stringify(Object.fromEntries(Object.entries(result.checks).map(([id,x])=>[id,x.fall.minima]))));
  console.log('Compact',JSON.stringify(summary(b)));
}
