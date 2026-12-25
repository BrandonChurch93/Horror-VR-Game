// R697. Keep both full input streams, including the failed entry. The
// extra photos use existing packet boundaries, not extra game updates.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {order,schedule as previous} from './recess-live.mjs';
import {hash,sha} from './listener-walk.mjs';
export {order};
const eq=assert.deepStrictEqual;
export const panel=33060;
export const targets={run:[31961,31991],sneak:[32468,32498]};
export const steps=mode=>Array.from({length:7},(_,i)=>targets[mode][0]-20+10*i);
export const sealed={
  run:'f342df717b7f27d4b37e8f5b82d2f7fba52b1bee8163b003a0a3c972c1811672',
  sneak:'661580c03243b278d27b5383eaac503d220027bd06c0c5ca30bffb767f67b43a'
};
export function schedule(mode,side='before'){
  assert(['before','after'].includes(side));
  const p=previous(mode),moving=p.marks.slice(0,-p.ages.length);
  const turn=steps(mode),points=turn.slice(1,-1);
  const taps=[...moving,...points].sort((a,b)=>a-b);
  const live=which=>JSON.stringify(p.timeline.filter(o=>which.includes(o.k)).map(o=>o.i));
  eq(p.timeline.filter(o=>taps.includes(o.k)).map(o=>o.k),taps);
  eq([p.commands,hash([...p.rows,...p.extra])],[sealed[mode],sealed[mode]]);
  const inspect=[...turn,...p.recess.grip];
  const valance={inspect,panel:p.caught?null:panel};
  let code=p.code;
  function once(from,to){eq(code.split(from).length,2,from);code=code.replace(from,()=>to);}
  once('const liveAt=new Set('+live(moving)+');','const liveAt=new Set('+live(taps)+');');
  once('"marks":'+JSON.stringify(moving),'"marks":'+JSON.stringify(taps));
  // Probe the world behind the words independently of what the letters
  // themselves occlude. None of these test draws are player images.
  once("list.push('again');",`
      if(r.phase==='night'&&${JSON.stringify(inspect)}.includes(step)){
        check(r.edge?.code==='H19'&&r.edge.mode==='in'&&draw.board&&r.bar&&!draw.drawn,'not on approach');
        const page=board.material.map.image;
        s.letters={width:page.width,height:page.height,png:page.toDataURL('image/png')};
        list.push('bareCast','bareHands','bareGrip');
      }
      if(step===${panel}&&r.phase==='night'){
        check(draw.drawn&&r.inner&&r.edge?.mode==='out'&&r.edge.code==='H19'&&r.hide.i===18,'unexpected tablet');
        list.push('noInner','noRow','noInnerRow');
      }
      list.push('again');`);
  once('counter.begin(false);',`
          if(mode==='bareCast'){
            s.rigs=[0,1,2].map(i=>{
              const n=X.leaveOut(i,true);
              undo.push(()=>check(X.leaveOut(i,false)===n,'restore cast '+i));
              check(n>0,'missing rig '+i);return n;
            });
          }
          if(mode==='bareGrip')mask(find('way edge'),undo);
          if(mode==='bareHands'){
            const groups=new Set();
            for(const scene of window.__motionScenes)scene.traverse(o=>{
              if(o.name==='xr hand')groups.add(o);
            });
            s.hands=groups.size;check(s.hands===2,'missing glove');
            for(const g of groups)mask(g,undo);
          }
          if(mode==='noInner'||mode==='noInnerRow'){
            const m=find('way edge inside');
            check(m.visible&&m.isMesh&&!m.children.length&&m.renderOrder===998,'wrong grip');
            s.innerWorld=m.matrixWorld.toArray();
            mask(m,undo);
          }
          // Independent attribution of lettering, rather than counting
          // background pixels or guessing that a grey mark is a letter.
          // Swap a new texture only on a stopped view. Never write to
          // the live canvas, its texture, the controller or the game.
          if(mode==='noRow'||mode==='noInnerRow'){
            const matches=tablet.children.filter(x=>x.material.map?.isCanvasTexture&&
              x.material.map.image.width===1024&&x.material.map.image.height===128);
            check(matches.length===1&&matches[0].visible&&draw.strip[1]==='Nothing broken right now.','wrong row');
            const material=matches[0].material,t=material.map,copy=document.createElement('canvas');
            copy.width=t.image.width;copy.height=t.image.height;
            const ctx=copy.getContext('2d');ctx.drawImage(t.image,0,0);
            ctx.fillStyle='#020403';ctx.fillRect(0,32,1024,32);
            const test=new t.constructor(copy);
            test.colorSpace=t.colorSpace;test.needsUpdate=true;
            check(test.source!==t.source,'shared strip');
            undo.push(()=>{material.map=t;test.dispose();});
            material.map=test;
          }
          counter.begin(false);`);
  // The first run recorded the two independent omissions. On the
  // second visit, also keep the source type metrics for the same LCD.
  // No new draw, texture operation on the game or changed input.
  if(side==='after'&&mode==='sneak'){
    const marker="ctx.drawImage(t.image,0,0);",snapshot=code;
    once(marker,marker+`
            if(mode==='noRow'){
              const pen=t.image.getContext('2d'),row=draw.strip[1];
              s.print={row,font:pen.font,align:pen.textAlign,baseline:pen.textBaseline,
                widths:Array.from({length:row.length+1},(_,i)=>pen.measureText(row.slice(0,i)).width),
                image:copy.toDataURL('image/png')};
            }`);
    eq(sha(snapshot),'047883021860dcb969f7e6d50c78d3f247541fb56e565358fd4307a3dff30e85');
  }
  new Function('return '+code);
  const marks=[...taps,...p.marks.slice(moving.length)];
  return {...p,marks,code,program:sha(code),valance};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const side of ['before','after'])for(const mode of order){
    const p=schedule(mode,side);
    console.log(side,mode,p.rows.length+p.ages.length,p.commands,p.program,p.marks.length,p.valance);
  }
}
