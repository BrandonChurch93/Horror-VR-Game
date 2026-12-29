// R757. Use the production tablet, including its animation and grip
// placement. Record the canvas calls, not a mock-up of the camera feed.
import assert from 'node:assert/strict';
import * as T from 'three';
import {map,rules,hash} from './listener-walk.mjs';
import {buildTablet} from '../../src/game/tablet.js';

const eq=assert.deepStrictEqual;
export function panel(){
  assert(!('document' in globalThis));
  let tablet;
  try{
    globalThis.document={createElement(tag){
      eq(tag,'canvas');
      const ctx={
        lines:[],tiles:[],
        save(){},restore(){},scale(){},translate(){},rotate(){},
        beginPath(){},arc(){},stroke(){},moveTo(){},lineTo(){},closePath(){},fill(){},
        fillRect(x,y){if(x===0&&y===0){this.lines=[];this.tiles=[];}},
        fillText(t,x,y){this.lines.push([t,x,y,this.fillStyle,this.font]);},
        strokeRect(){},strokeText(t){this.tiles.push(Number(t));}
      };
      return {getContext(kind){eq(kind,'2d');return ctx;}};
    }};
    tablet=buildTablet({map,rules,camera:new T.PerspectiveCamera(),renderer:{}});
  }finally{delete globalThis.document;}
  const {strip}=tablet.face(),g=tablet.group;
  const bars=g.children.filter(p=>p.position.y===strip.at[1]&&p.geometry.parameters.height===strip.size[1]);
  eq(bars.length,1);
  const tex=bars[0].material.map,ink=tex.image.getContext('2d');
  const row=g.getObjectByName('camera tiles').material.map.image.getContext('2d');
  const pages=[],reads=[],visible=[];
  function log({b,session}){
    const k=b.steps,w=tablet.words();
    if(g.visible)visible.push(k);
    if(!b.tablet){eq(w,null);return;}
    eq(g.visible,true);
    eq([w.camera,w.name,w.clock,w.noPicture],[b.cam+1,map.cams[b.cam].name,session.clock,null]);
    eq(ink.lines.map(t=>t[0]),w.lines);
    eq(row.tiles,[w.camera]);eq(row.lines.map(t=>+t[0]),[1,2,3,4,5,6,7,8,9]);
    eq(tablet.tiles().filter(v=>v.shown).map(v=>v.number),[w.camera]);
    const prev=pages.at(-1);
    if(!prev||prev[1]!==tex.version)
      pages.push([k,tex.version,w.camera,w.lines.slice(),hash([ink.lines,row.lines]),w.jobs]);
    reads.push([k,b.phase,b.hidden,w.camera,w.clock,w.lines,w.sheet]);
  }
  return {tablet,log,record:()=>({pages,reads,visible})};
}
