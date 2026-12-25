// R679. Put two real X edges on the left pad while it holds the key.
// No input is supplied to the simulation other than through the headset.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {managed,watchOffice} from './hasp-live.mjs';
import {sample} from './relay-route.mjs';
import {witness} from './relay-office-live.mjs';
import {cabinet} from './portico-live.mjs';

const eq=assert.deepStrictEqual;
export const original='9d04de0a30ee9696ef2da4aed756682f0c81ce80b983b6bf02c89e72d9d90a43';
export const presses=[36057,36092];
export const marks=[36046,36056,36057,36058,36061,36066,36076,36091,
  36092,36093,36096,36101,36107,36108,36135,36136,36166,36213,36259];
export const objects=['door','key','left','right','pursuer'];
export const cutaways=[36057,36061,36091,36092,36096,36107];

export function controls(){
  const source=managed('secure');
  eq([source.commands,source.last,source.rows.length,source.caught],[original,36259,1229,false]);
  const plan=sample(source,marks),rows=plan.rows.map(a=>structuredClone(a));
  // sample() splits constant packets. It doesn't deep-copy their arrays.
  for(const k of presses){
    const {i}=plan.timeline.find(t=>t.k===k),a=rows[i];
    eq([a.n,a.left.buttons[1],a.left.buttons[4],rows[i-1].left.buttons[4],rows[i+1].left.buttons[4]],[1,1,0,0,0]);
    a.left.buttons[4]=1;
  }
  // Regroup at each old boundary after reversing exactly the two pulses.
  // In particular, the wrist quaternion is NOT interpolated at a new tap.
  let i=0;
  for(const t of source.timeline){
    const a=source.rows[t.i];let n=0;
    do{
      const b=structuredClone(rows[i]),k=plan.timeline[i++].k;
      if(presses.includes(k))b.left.buttons[4]=0;
      n+=b.n;eq({...b,n:a.n},a,'input drift at '+k);
      assert(k<=t.k);
    }while(plan.timeline[i-1].k<t.k);
    eq(n,a.n);
  }
  eq(i,rows.length);eq(hash(source.rows),original);
  return {...plan,rows,commands:hash(rows)};
}

export function tape(mode='secure'){
  eq(mode,'secure');
  const p=controls(),q=cabinet(watchOffice(witness(p,mode,marks,false,{eye:640,letters:true})),0,p.hasp);
  eq([q.commands,q.last,q.marks,q.hasp],[p.commands,36259,marks,[31351,34920,35876,36166]]);
  let code=q.code;
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  // Keep the moving view, then allow any pending exposure to clear
  // the three-picture limiter before taking the reference and masks.
  once("const list=['held'];","const list=draw.drawn?['settling','held']:['held'];");
  once('head:!draw.drawn?X.headIn(', 'head:step<=36166||!draw.drawn?X.headIn(');
  // Record the gutter before the timer from the canvas that produced
  // this frame, including kerning. Do not guess it from a line length.
  once('s.letters={width:canvas.width',`const ctx=canvas.getContext('2d'),last=draw.prompt.at(-1);
      const m=last?.match(/\\(\\d+\\.\\d s\\)$/);
      if(m&&ctx.textAlign==='center'){
        const origin=(canvas.width-ctx.measureText(last).width)/2;
        s.gap=[last.slice(0,m.index).trimEnd(),last.slice(0,m.index)].map(z=>origin+ctx.measureText(z).width);
      }
      s.letters={width:canvas.width`);
  once("if(!draw.drawn)list.push('pursuer');","if(!draw.drawn||step<=36166)list.push('pursuer');");
  once("if(draw.board)list.push('bareDoor','bareKey');",`
        list.push('left','right');
        if(draw.board)list.push('bareDoor','bareKey','bareLeft','bareRight','barePursuer');
        if(draw.drawn&&${JSON.stringify(cutaways)}.includes(step))
          list.push('clearDoor','clearKey','clearLeft','clearRight','clearPursuer');`);
  once("if(mode==='pursuer'){",`if(/(left|right)$/i.test(mode)){
            const side=mode.toLowerCase().endsWith('left')?'left':'right';
            const at=r.fit.inRig[side],hands=find('xr tablet holder').parent.children.filter(o=>o.name==='xr hand');
            const one=hands.filter(o=>o.visible&&o.position.toArray().every((v,i)=>v===at[i]));
            check(hands.length===2&&one.length===1,'missing '+side+' hand at '+step);
            mask(one[0],undo);
          }
          if(/pursuer$/i.test(mode)){`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  return {...q,code,program:sha(code)};
}

export function layers(s){
  const out=s.draw.drawn?['live','settling','held']:['live','held'];
  if(s.draw.board)out.push('bare');
  if(s.draw.drawn){out.push('clear');if(s.draw.board)out.push('noTablet');}
  if(!s.draw.drawn||s.step<=36166)out.push('pursuer');
  if(s.step<=36166){
    out.push('door','key','left','right');
    if(s.draw.board)out.push('bareDoor','bareKey','bareLeft','bareRight','barePursuer');
    if(s.draw.drawn&&cutaways.includes(s.step))out.push('clearDoor','clearKey','clearLeft','clearRight','clearPursuer');
  }
  return out.concat('again');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const p=tape();
  console.log(p.mode,p.rows.length,p.marks.length,p.commands,p.program);
  for(const {k,i,label} of p.timeline)if(k>36040&&(marks.includes(k)||p.rows[i].left.buttons[4]))
    console.log(k,i,p.rows[i].n,label,p.rows[i].left.buttons.join(''));
}
