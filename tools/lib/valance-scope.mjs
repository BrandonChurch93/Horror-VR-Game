// R697. Exercise the real prompt placer with measuring stubs on either
// side of the threshold. Check unchanged exit placement at all spots.
// Use valance-eyes for the real controllers, live ink and nearby actors.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import * as THREE from 'three';
import {map,hash} from './listener-walk.mjs';
import {game,delivery} from './valance-build.mjs';
import {delivery as installed} from './sill-build.mjs';
const eq=assert.deepStrictEqual;
const old=installed.blobs,expectedIds=[old[0],delivery.blobs[0],old[2]];
const file=(rev,k)=>{
  const spec=rev+':'+installed.paths[k],git=(...a)=>execFileSync('git',a,{encoding:'utf8'});
  eq(git('rev-parse',spec).trim(),(rev===game?expectedIds:old)[k]);
  return git('show',spec);
};
const slice=(body,start,stop)=>{
  const i=body.indexOf(start),j=body.indexOf(stop,i);
  assert(i>=0&&j>i);return body.slice(i,j);
};
const page={createElement(name){
  eq(name,'canvas');
  const g={clearRect(){},strokeText(){},fillText(){},fillRect(){},strokeRect(){},scale(){},save(){},restore(){},
    measureText(text){
      const h=parseFloat(this.font.split(' ')[1]),width=h*.52*text.length;
      return {width,actualBoundingBoxAscent:h*.75,actualBoundingBoxDescent:h*.2,
        actualBoundingBoxLeft:width/2,actualBoundingBoxRight:width/2};
    }};
  return {getContext:()=>g};
}};
async function version(rev){
  const index=file(rev,0),numbers=file(rev,1),words=file(rev,2);
  const {XR:xr}=await import('data:text/javascript;base64,'+Buffer.from(numbers).toString('base64'));
  const source=slice(index,'const fNow = gb.state.focus','// (R627)');
  const about=new Function('gb','wish','w',source+'return aboutNow;');
  const setup=new Function('THREE','XR','document',
    words.slice(words.indexOf('const PX')).replace('export function makeWords','function makeWords')+
    '\nreturn makeWords;')(THREE,xr,page);
  return {xr,index,source,about,make:()=>setup({scene:new THREE.Scene()})};
}
const [a,b]=await Promise.all([version(delivery.records),version(game)]),expected=structuredClone(a.xr);
const shape={gap:.0025,aspect:12,height:.075,least:.044,inside:.992};
Object.assign(expected.words.sooner,{H19:22});Object.assign(expected.words.ends,{H19:true});
eq(a.xr.words.sill,{H16:shape});eq(b.xr,expected);eq(a.source,b.source);
const picker=new Function('spot','gb','hide','wish','G','w','way','XR','promptEyes','renderer',
  slice(b.index,'const sill = spot','words.frame({ sill')+'return sill;');
const code='H16',line='Left grip on the edge: get out';
eq([map.hides.length,map.hides[15].code,map.hides[18].code],[23,code,'H19']);
const eyes={whole:()=>true},panel={panel:{on:false}};
function pick(spot,opts={}){
  const gb={state:{phase:'hidden',prompt:line,tablet:false,...opts.state}};
  const group={visible:!!opts.visible},g={tablet:{group}};
  return picker(spot,gb,{state:{on:!opts.off}},{panel:{on:!!opts.panel}},g,
    {prompt:line,said:null,...opts.view},{atEdge:key=>key===spot?.code&&!opts.disabled},b.xr,
    cams=>{eq(cams,2);return eyes;},{xr:{getCamera:()=>({cameras:2})}});
}
const exclude=[{disabled:true},{off:true},{state:{tablet:true}},{visible:true},
  {state:{phase:'entering'}},{state:{phase:'free'}},{state:{phase:'exiting'}},{panel:true},
  {view:{said:'Warning'}},{view:{prompt:null}},{view:{prompt:'Other'}}];
const keys=[null],probes=[],turns=[],changed=[];
const focus=f=>b.about({state:{focus:f,phase:'free',holding:-1,prompt:line}},panel,{prompt:line});
const prompt={lines:[{text:line}]},head=[0,1.62,0],yaw=0;
const ordinary={screen:null,head,yaw,prompt};
function place(words,frame){
  words.frame(frame);
  const set=words.boards.small;
  return [words.where().prompt,set.key,set.mesh.scale.toArray(),words.state.prompt];
}
for(const [i,spot] of map.hides.entries()){
  for(const open of [true,false]){
    const f={kind:'hide',o:spot,open},k=focus(f);
    eq(k,spot.code+(open?'':' shut'));keys.push(k);
    for(const opt of [{holding:0},{phase:'hidden'},{phase:'entering'},{phase:'exiting'},{prompt:'Other'}])
      eq(b.about({state:{focus:f,phase:'free',holding:-1,prompt:line,...opt}},panel,{prompt:line}),null);
  }
  const sill=pick(spot),active=spot.code===code;
  eq(sill,active?{shape,eyes}:null);
  for(const x of exclude)eq(pick(spot,x),null);
  const shell={i,room:.73,place:head,look:0,under:.246,soft:{under:.046}};
  const one=a.make(),two=b.make();
  // Reuse the same prompt object, forcing the texture cache to distinguish
  // front and side and to give the old scale back on the way out.
  for(const angle of [0,90,180,-90,0]){
    const arg={...ordinary,shell,yaw:angle*Math.PI/180};
    const was=place(one,arg),now=place(two,{...arg,sill});
    eq(now,place(a.make(),{...arg,sill}));
    if(active&&angle===0){
      eq(now[0].wall,'front');eq(now[0].wide/now[0].high,shape.aspect);
      assert(now[1].startsWith('sill:'));eq(now[3],line);
      assert(now[0].y+now[0].high/2<head[1]-shell.under-shell.soft.under);
    }else eq(now,was);
    probes.push([spot.code,angle,now]);
  }
  for(const arg of [{...ordinary,shell},{...ordinary,shell,prompt:{lines:[...prompt.lines,{text:'More'}]},sill},
    {...ordinary,shell,sill,screen:{key:'title',lines:[{text:'Title'}]}},ordinary]){
    eq(place(two,arg),place(one,arg));
  }
  place(two,{...ordinary,shell,sill});two.hide();one.hide();
  eq(two.where().prompt,null);eq(place(two,ordinary),place(one,ordinary));
}
eq(pick(null),null);
for(const o of map.jobs)keys.push(focus({kind:'job',o}));
for(const [i,o] of map.switches.entries())keys.push(focus({kind:'switch',o:{...o,i}}));
eq(new Set(keys).size,keys.length);
function turn(rev,key,sign,angle,dx){
  const t=rev.make(),init={...ordinary,about:key},origin=place(t,init);
  const arg={...init,head:[-sign*dx,1.62,0],yaw:sign*angle*Math.PI/180};
  const pos=place(t,arg);eq(place(t,arg),pos);
  t.frame({...arg,prompt:null});eq(t.where().prompt,null);eq(place(t,init),origin);
  return {pos,stayed:hash(origin)===hash(pos)};
}
const checks=[[21.99,0,true,true],[22.01,0,true,false],[0,.39,true,true],
  [20,.39,true,false],[0,.41,false,false],[35.01,0,false,false]];
for(const key of keys)for(const sign of [-1,1])for(const [angle,dx,x,y] of checks){
  const before=turn(a,key,sign,angle,dx),after=turn(b,key,sign,angle,dx);
  if(key==='H19')eq([before.stayed,after.stayed],[x,y]);else eq(after,before);
  if(hash(before)!==hash(after))changed.push([key,sign,angle,dx]);
  turns.push([key,sign,angle,dx,before,after]);
}
eq(changed.length,4);
console.log('Scope',hash({turns,probes}),map.hides.length,exclude.length,probes.length,keys.length,turns.length,JSON.stringify(changed));
