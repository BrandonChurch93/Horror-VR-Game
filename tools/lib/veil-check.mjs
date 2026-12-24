// R655. A mask is only a measuring device here. Validate the real, fixed
// H21 shell against the map and the installed settings, not the pursuer.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {Scene} from 'three';
import {makeHide} from '../../src/xr/hide.js';
import {hash,rules,map} from './listener-walk.mjs';
import {frames,same} from './rail-stride-fit.mjs';
import {schedule,extra} from './veil-live.mjs';
import {cases} from './veil-run.mjs';
const eq=assert.deepStrictEqual;
const labels=['shell','scenery','both','loose','structure'];
eq(extra,labels.flatMap(k=>[k,k+'Enemy']));

export function opening(code='H21'){
  assert(['H21','H4'].includes(code));
  const config=rules.stage.hide,item=map.hides.find(h=>h.code===code);
  const i=map.hides.indexOf(item);eq(i,code==='H4'?3:20);
  const shell=makeHide({scene:new Scene(),view:kind=>({
    ...((config.byKind&&config.views?.[kind])||config),fov:rules.hand.fov
  })});
  shell.frame({spot:{...item,i,z:item.y,ez:item.ey},eye:rules.hand.eye});
  const m=shell.mesh;m.updateMatrixWorld(true);
  const matrix=m.matrixWorld.toArray(),g=m.geometry;g.computeBoundingBox();
  const w=shell.state;
  eq([m.name,m.renderOrder,m.visible,w.on,w.side,w.corner],['xr hide',997,true,true,null,null]);
  const far=-g.boundingBox.min.z,floor=-g.boundingBox.min.y;
  assert(Math.abs(far-Math.hypot(...w.at.map((x,i)=>x-w.place[i])))<1e-6);
  g.dispose();m.material.dispose();
  return {w,matrix,far,floor};
}
export const fixed=opening();
const sheets=opening('H4');
const finite=n=>Number.isSafeInteger(n)&&n>=0;
export function layers(s,q,p){
  const spec=p.watchSheets?sheets:fixed;
  const id=p.mode+' '+s.step,expect=p.study?.points.includes(s.step)??false;
  eq(Object.hasOwn(s,'audit'),expect,id);
  eq(s.frames.filter(f=>extra.includes(f.mode)).map(f=>f.mode),expect?extra:[],id);
  if(!expect)return null;
  eq(s.frames.slice(-11).map(f=>f.mode),[...extra,'again'],id);
  eq([q.game.steps,q.phase,q.game.phase,q.game.hidden,q.game.torch,q.veil.dark,q.veil.cut,
    p.watchSheets?q.player.hidden:q.coats.code,q.figures[2].shown,s.shown,s.index,s.clock],
    [s.step,'night','hidden',p.watchSheets?3:20,false,0,0,p.watchSheets?'H4':'H21',true,true,q.i,q.clock],id);
  eq(s.frames[0].mode,'live',id);
  eq([s.frames[0].copy,s.frames[1].copy,s.frames.at(-1).copy],[null,'live','live'],id);
  const f=frames(s);eq([f.held,f.again],[f.live,f.live],id);
  const a=s.audit,c=a.counts;
  eq(Object.keys(c),['xr hide','rooms','joined','greybox','props','night things'],id);
  assert(Object.values(c).every(finite)&&c.rooms>0&&c['night things']>0,id);eq(c['xr hide'],1,id);
  const walls=c.rooms+c.joined+c.greybox+c.props,loose=c['night things'];
  eq([c.rooms,c.joined,c.greybox,c.props,loose],[81,21,3,46,18],id);
  eq(a.pairs,[['shell',1],['scenery',walls+loose],['both',walls+loose+1],
              ['loose',loose],['structure',walls]],id);
  same(a.shell,spec.matrix,id+' shell matrix');
  // Check actual canvas draw counts, not just a list of objects visited.
  // A layer on an already culled object need not save a draw.
  const draws=Object.fromEntries(s.frames.map(f=>[f.mode,f.draws.canvas]));
  const remove=draws.live-draws.enemy;
  assert(remove>0&&draws.live>draws.shell&&draws.live>draws.structure,id);
  eq(draws.live,draws.again,id);
  for(const k of labels)eq(draws[k]-draws[k+'Enemy'],remove,id+' '+k);
  eq(draws.scenery-draws.both,draws.live-draws.shell,id);
  eq(draws.structure-draws.scenery,draws.live-draws.loose,id);
  for(const k of ['on','i','at','place','wide','tall','over','under','left','right','room',
                  'byBand','aimed','soft','dim','side','corner'])eq(q.hide[k],spec.w[k],id+' '+k);
  eq(q.hide.look,p.watchSheets?-180:90,id);
  const h=q.head;
  assert(Math.abs(h.y-(p.mode==='lower'?1.54:1.62))<1e-6,id);
  for(const [e,{vp,proj,view}] of s.draw.eyes.entries()){
    const n=p.eye;eq(vp,[e*n,0,n,n],id);eq([proj[0],proj[5],proj[8],proj[9]],[1,1,0,0],id);
    const xyz=[h.x,h.y,h.z];
    for(let i=0;i<3;i++)assert(Math.abs(view[12+i]-xyz[i]-(e-.5)*h.eyesApart*view[i])<1e-5,id+' lens');
  }
  return {id,counts:c,matrix:hash(a.shell),images:hash(f)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  const checked=[];
  for(const job of cases){
    const [mode,...marks]=job.split(':'),p=schedule(mode,{marks:marks.map(Number)});
    const v=JSON.parse(gunzipSync(read(join(w,'veil502-live',mode+'-visit.json.gz'))));
    eq([v.mode,v.program,v.commands],[mode,p.program,p.commands]);
    for(const s of v.shots){
      const result=layers(s,v.log[s.index],p);
      if(result)checked.push(result);
    }
  }
  eq(checked.length,15);for(const x of checked)eq(x.counts,checked[0].counts);
  console.log('Test meshes',JSON.stringify(checked[0].counts));
  console.log('Verified pairs',checked.length,checked.length*labels.length,hash(checked));
}
