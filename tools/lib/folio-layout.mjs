// R663. Synthetic layout tests, not saved games. Run the game's actual
// report formatter and title painter on every ordered set of open jobs.
// The separate paired headset visits measure what reaches each eye.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {launch} from './harness.mjs';
import {clockText} from '../../src/game/session.js';
import {WORDS} from '../../src/game/input.js';
import {XR} from '../../src/xr/numbers.js';
import {delivery} from './folio-id.mjs';
const eq=assert.deepStrictEqual,read=f=>fs.readFileSync(f,'utf8');
const [root,...rest]=process.argv.slice(2);
eq(rest,[]);assert(['.','out/work/trial510'].includes(root));
const [index,numbers,words]=delivery.paths.map((f,i)=>{
  const src=read(join(root,f));
  eq(createHash('sha1').update('blob '+Buffer.byteLength(src)+'\0'+src).digest('hex'),delivery.blobs[i]);
  return src;
});
assert(numbers.includes('titleScale: 1.8,'));
const cfg=JSON.parse(read('config/rules.json')),map=JSON.parse(read('data/map.json'));
const grab=(src,a,b)=>{
  const left=src.indexOf(a),right=src.indexOf(b,left+1);
  assert(left>=0&&right>left&&src.indexOf(a,left+1)<0,a);
  return src.slice(left,right);
};
const code=grab(read('src/game/game.js'),'function lineFor(M) {','function endNight()');
const line=new Function('session','nightNo','names','body','clockText',code+';return lineFor;')(
  {cfg},1,map.creatures.map(c=>c.name),{jobs:map.jobs},clockText);
const prefix='You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.';
const suffix='Grey-box stand-ins: nothing here is final.';
const pageText=read('src/game/screens.js');
assert(pageText.includes("['"+prefix+"', ...w.help, '"+suffix+"']"));
const layouts=['headset','headset, flashlight left'].map(name=>{
  const {start,help}=WORDS[name];return {start,help:[prefix,...help,suffix]};
});
assert.notDeepEqual(layouts[0],layouts[1]);
const cases=[{type:'initial',last:''},{type:'win',last:line({win:true,endT:cfg.night})}];
for(const caughtBy of ['statue','lamp','listener'])for(let jobsFixed=0;jobsFixed<=cfg.jobs.count;jobsFixed++){
  cases.push({type:caughtBy,last:line({reason:'caught',caughtBy,jobsFixed,endT:cfg.night-cfg.dt})});
}
const keys=map.jobs.map(j=>j.code),triples=new Set();
eq([new Set(keys).size,keys.length,cfg.jobs.count],[12,12,3]);
function visit(open){
  if(open.length)cases.push({type:String(open.length),last:line({endT:cfg.night,
    jobsFixed:cfg.jobs.count-open.length,faultsAtEnd:open})});
  if(open.length===cfg.jobs.count){triples.add([...open].sort().join());return;}
  for(const id of keys)if(!open.includes(id))visit([...open,id]);
}
visit([]);
eq([triples.size,cases.length,new Set(cases.map(c=>c.last)).size],[220,1478,1478]);
const source=grab(index,'function boards(w) {','// The catch.')+'\n'+
  grab(words,'function wrap(g, text, max) {','export function makeWords(');
const width=Number(grab(words,'const PX = ',';').split(' = ')[1]);
const screen=XR.words.screen;
const input={source,cases,layouts,width,height:Math.round(width*screen.height/screen.width)};
eq([input.width,input.height],[1024,576]);
const browser=await launch();
try{
  const page=await browser.newPage({serviceWorkers:'block'});
  const stats=await page.evaluate(({source,cases,layouts,width,height})=>{
    const {boards,draw}=new Function(source+'\nreturn {boards,draw};')();
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const g=canvas.getContext('2d'),board={canvas,g,tex:{}},native=g.fillText.bind(g);
    const clean=s=>s.replace(/\s+/g,' ').trim();
    const log=[],summary=[],style=document.createElement('span').style;
    g.fillStyle='#ffd598';const gold=g.fillStyle;
    g.fillText=function(t,x,y){
      const m=this.measureText(t);
      style.font=this.font;
      log.push({t,ink:this.fillStyle,align:this.textAlign,font:this.font,weight:style.fontWeight,
        l:x-m.actualBoundingBoxLeft,r:x+m.actualBoundingBoxRight,
        top:y-m.actualBoundingBoxAscent,bottom:y+m.actualBoundingBoxDescent});
      native(t,x,y);
    };
    for(const [hand,{start,help}] of layouts.entries()){
      let minPad=Infinity,minGap=Infinity,worst=null,count=0,maxRows=0;
      const types={};
      for(const {type,last} of cases){
        const title=['Horror VR Game',last,start,help],expected=title.flat().filter(Boolean);
        const {screen,prompt}=boards({title});log.length=0;
        const n=draw(board,screen.lines,{back:true});
        const test=(ok,why)=>{if(!ok)throw Error(JSON.stringify({hand,last,why}));};
        test(screen.key==='title'&&!prompt&&board.fits&&board.tex.needsUpdate,'screen');
        test(log.length===n&&clean(log.map(r=>r.t).join(' '))===clean(expected.join(' ')),'word loss');
        const result=log.filter(r=>r.ink===gold),left=log.filter(r=>r.align==='left');
        test(result.map(r=>r.t).join(' ')===last&&result.every(r=>['700','bold'].includes(r.weight)),
          'report '+JSON.stringify(result));
        test(clean(left.map(r=>r.t).join(' '))===clean(help.join(' ')),'controller directions');
        for(const [i,r] of log.entries()){
          minPad=Math.min(minPad,r.l,width-r.r,r.top,height-r.bottom);
          if(i)minGap=Math.min(minGap,r.top-log[i-1].bottom);
        }
        test(minPad>8&&minGap>0,'clipping or overlap '+minPad+' '+minGap);
        maxRows=Math.max(maxRows,n);
        if(!worst||last.length>worst.last.length)worst={last,rows:result.map(r=>r.t),font:result[0]?.font??null};
        types[type]=(types[type]??0)+1;count++;
      }
      summary.push({hand,count,types,minPad,minGap,maxRows,worst});
    }
    return summary;
  },input);
  for(const s of stats){
    eq([s.count,s.types['1'],s.types['2'],s.types['3']],[1478,12,132,1320]);
    console.log('Canvas only',JSON.stringify(s));
  }
  console.log('Reports fit',triples.size,cases.length,stats.length,createHash('sha256').update(JSON.stringify(stats)).digest('hex'));
}finally{await browser.close();}
