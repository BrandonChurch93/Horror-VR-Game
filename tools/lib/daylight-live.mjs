// R707. Prescribe all the inputs before opening the page. The last
// minute is the same race to the doors as in R706. At dawn let the
// headset turn right, then return, without touching the rig or hands.
import assert from 'node:assert/strict';
import {Euler,Quaternion} from 'three';
import {route} from './breakaway-route.mjs';
import {program as race} from './breakaway-run.mjs';
import {observe} from './homeward-live.mjs';
import {hash,sha,rules,hz} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const doors=rules.stage.dawn.doors*hz;
export const start=doors*.3,finish=Math.round(doors*.7),words=Math.floor(doors*.35)+1;
eq([start,finish,words,doors],[63,147,74,210]);
export const turn=[[96,4],[102,8],[108,12],[114,16],[120,18],[126,16],[132,12],[138,8],[144,4]];
export const ages=[60,start,start+1,words-1,words,82,90,...turn.map(([k])=>k),finish-1,finish,
  finish+1,180,doors,240,300,360,389,390,450,450,465];

// The visible texture and all ten instances are read from the scene,
// not inferred from the message. Mask only between zero-step redraws.
export function meter(input){
  let code=input;
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  once("if(r.night===1&&(t.phase==='night'||t.phase==='caught'&&!r.caught.black)){",`
    const panel=find('xr words screen'),nbox=boxes.count,prior=panel.layers.mask;
    if(r.phase==='dawn'||r.phase==='title'){
      s.display={visible:panel.visible,key:t.words.screen,lines:t.words.screenLines,
        at:t.words.at.screen,world:panel.visible?panel.matrixWorld.toArray():null,
        texture:panel.visible?panel.material.map.image.toDataURL('image/png'):null};
    }
    if(r.phase==='dawn'){
      const a=boxes.instanceMatrix.array;
      check(nbox*16===a.length&&nbox>10,'chain extent');
      s.chain={count:nbox,world:boxes.matrixWorld.toArray(),matrices:[...a.slice(-160)]};
    }
    if(r.night===1&&(t.phase==='night'||t.phase==='caught'&&!r.caught.black||t.phase==='dawn')){`);
  once("list.push('again');",`
      if(r.phase==='dawn'){
        if(panel.visible)list.push('noBoard','noChain');
        list.push('emptyDoors');
      }
      list.push('again');`);
  once("if(mode==='edgeOnlyOut'){",`
          if(mode==='noBoard'||mode==='emptyDoors')mask(panel,undo);
          if(mode==='noChain'||mode==='emptyDoors'){
            undo.push(()=>{boxes.count=nbox;});
            boxes.count=nbox-10;
          }
          if(mode==='edgeOnlyOut'){`);
  once("check(stamp===JSON.stringify(G.night()),'night changed');",`
    check(boxes.count===nbox&&panel.layers.mask===prior,'drawing not restored');
    check(stamp===JSON.stringify(G.night()),'night changed');`);
  return code;
}

export function plan(mode='beat'){
  assert(['rush','beat'].includes(mode));
  const prev=race(mode),tape=route(mode),{last}=tape;
  const active=[last-1,last],p=observe(tape,mode,active);
  eq(p.commands,prev.commands);eq(p.rows,prev.rows);eq(p.extra,prev.extra);
  if(mode==='rush')return p;
  const extra=ages.map((k,i)=>{
    const r=structuredClone(p.extra[k>390?p.extra.length-ages.length+i:0]);
    r.n=k-(ages[i-1]??0);
    const yaw=turn.find(([a])=>a===k)?.[1]??0;
    if(yaw)r.head.splice(3,4,...new Quaternion().setFromEuler(
      new Euler(-12*Math.PI/180,-yaw*Math.PI/180,0,'YXZ')).toArray().map(Math.fround));
    return r;
  });
  eq(extra.slice(-5),p.extra.slice(-5));
  const original='"after":'+JSON.stringify(p.extra);
  eq(p.code.split(original).length,2);
  const code=meter(p.code.replace(original,()=>'"after":'+JSON.stringify(extra)));
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  const marks=[...active,...ages.map((k,i)=>i>=ages.length-2?k-450:last)];
  return {...p,marks,ages,extra,commands:hash([...p.rows,...extra]),code,program:sha(code)};
}
