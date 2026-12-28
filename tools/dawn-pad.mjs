// R804. Title -> seed 19 -> report -> seed 20 on virtual Touch Plus pads.
// node --max-old-space-size=3900 tools/dawn-pad.mjs run|heard left|right [case ...]
// node tools/dawn-pad.mjs probe
// A camera request and two projected slabs aren't pixels or a headset test.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {XR} from '../src/xr/numbers.js';
import {hash,sha,map} from './lib/listener-walk.mjs';

const eq=assert.deepEqual,read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
function edit(s,a,b){eq(s.split(a).length,2,a);return s.replace(a,()=>b);}
function virtual(f,code){
  const u=new URL(f,import.meta.url).href;
  const hook='let d;export function initialize(a){d=a}export function load(u,c,n){return u===d.u?{format:"module",shortCircuit:true,source:d.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook+'//'+f),{data:{u,code}});
  return u;
}
const pad='../src/xr/input.js',loop='../src/xr/index.js',file='./nightshift-replay.mjs';
eq(sha(read(pad)),'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3');
eq(sha(read(loop)),'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569');
eq(sha(read(file)),'27d71b1d7e8c9f1f3b722ac12d46219ec2fed01fa94163e246ba4db2904b2d91');
eq(sha(read('../src/game/tablet.js')),'f4f1cf70e5e54e6e0dd0cb64a1989cad540057a65786ad8fc7a0dfb26b5ed191');
// Trial only. Ignore the accumulated title toggle. Keep only the new
// press in this read; never re-arm a held button or carry a camera step.
let code=read(pad);
for(const fn of ['read(session, frame, space, dt = 0)','reset()','away()']){
  const head='function '+fn+' {';
  code=edit(code,head,head+' lift = false;');
}
code=edit(code,"if (edge('tablet', live(L, 4)))","lift = edge('tablet', live(L, 4)); if (lift)");
code=edit(code,'function stale() {','let lift = false; function stale(start) { wish.tablet = start && lift; lift = false;');
code=edit(code,'input.stale?.();','input.stale?.(!handoff);');
code=edit(code,'wish.tablet = false; wish.crouch = false;','wish.crouch = false;');
const trial=virtual(pad+'?lift',code);
const changed=virtual(loop+'?lift',edit(read(loop),"from './input.js'","from './input.js?lift'"));
const stock=await import(pad),test=await import(trial);
assert.notEqual(test.makeInput,stock.makeInput);
const [key,hand,...only]=process.argv.slice(2);
const names=['held','fresh','after','upper','again','batch'];
function probe(api,edge){
  const rows=[],initial=XR.hands.light;
  try{
    for(const side of ['left','right'])for(const name of ['held','tap','now','again','first','away','reset','lost','handoff']){
      XR.hands.light=side==='left'?'right':'left';
      const input=api.makeInput(),src=api.makeSource({input}),w=input.wish;
      function read(x,y=false){
        const gamepad={axes:[],buttons:[{},{},{},{},{pressed:x},{pressed:y}]};
        input.read({inputSources:x===null?[]:[{handedness:side,gamepad}]});
      }
      src.start(19);
      if(name!=='first')read(false);
      if(name==='held'||name==='again')read(true);
      if(name==='again')read(false);
      read(true,true);
      if(name==='tap')read(false);
      if(name==='away')input.away();
      if(name==='reset')input.reset();
      if(name==='lost'){read(null);read(true);}
      const swap=name==='handoff',want=edge&&['now','again'].includes(name);
      src.start(swap?19:20,swap?{phase:'free',flashlight:false}:undefined);
      eq([w.tablet,w.fresh.cam,w.flashlight],[want,false,!swap],name);
      if(name!=='tap'){read(true);eq(w.tablet,want);}
      read(false);read(true);eq(w.tablet,!want);
      rows.push([side,name,want,w.tablet]);
    }
  }finally{XR.hands.light=initial;}
  return rows;
}
if(key==='probe'){
  const a=probe(stock,false),b=probe(test,true);
  eq(probe(stock,false),a);
  console.log('R804 probe',a.length,b.length,hash([a,b]));
}else{
  const lib=edit(read(file).split('const [key,hand,...selection]')[0],
    'p.observe(serial,phase,b,s,row)','p.observe(serial,phase,b,s,row,game.tablet,draws,game.session.clock)');
  const {plan,driver,reference,take}=await import(virtual(file+'?lift',lib+'\nexport {plan,driver,reference,take}'));
  const list=only.length?only:names,results=[];
  assert(Object.hasOwn(reference,key)&&['left','right'].includes(hand));
  assert(list.every(n=>names.includes(n))&&new Set(list).size===list.length);
  const {fixtures,tail,play}=await driver(),f=await fixtures();
  const original=f.stock.lib.installXR,alt=(await import(changed)).installXR;
  assert.notEqual(original,alt);
  for(const name of list){
    const p=plan(take(key,hand),'walk',tail);
    const {rows,ages}=p.end,i=rows.length-p.ticks-1,base=rows[i];
    const held=name==='held',after=name==='after',upper=name==='upper',batch=name==='batch';
    rows.length=ages.length=i;
    for(const r of rows){r[hand].buttons[4]=+held;r[hand].buttons[5]=+upper;}
    if(name==='again')rows.at(-2)[hand].buttons[4]=1;
    // Exactly the same predetermined packets on both sides. Start with
    // zero steps, or three and both face buttons. Hold each Y/B for two
    // pictures. Toggle X/A once; repeat the same three upper presses.
    p.ticks=0;
    function send(n,x=false,y=false,start=false){
      const r=structuredClone(base),b=r[hand].buttons;
      r.n=n;r.left.axes[3]=0;b[0]=+start;b[4]=+x;b[5]=+y;
      rows.push(r);ages.push(ages.at(-1)+n);p.ticks+=n;
    }
    send(batch?3:0,!after,upper||batch,true);
    for(let pass=0;pass<2;pass++){
      for(let j=0;j<2;j++)send(1,true,!pass&&(upper||batch));
      send(1);
      for(let j=0;j<3;j++){send(1,false,true);send(1,false,true);send(1);}
    }
    const seal=hash(p.end);
    for(const edge of [false,true]){
      const first=after||edge&&!held,log=[],report=[];
      let before;
      p.observe=(serial,phase,b,s,row,t,draws,clock)=>{
        eq([s.wish.hands,s.settings.light,s.settings.open,t.cost.drawn],
          [2,hand==='left'?'right':'left',false,draws.length]);
        if(serial===1){
          if(phase==='title'){
            before=draws.length;eq([t.words(),t.shown],[null,-1]);
            report.push([row[hand].buttons[0],s.wish.tablet]);
          }
          return;
        }
        const j=log.length,k=j+(batch?3:0),up=(j<13)===first;
        const on=k>0&&up,cam=on?Math.floor(Math.max(0,j-(first?1:13))/3):j>=13?3:0;
        const w=t.words(),eyes=s.tablet.eyes,lit=t.tiles().filter(a=>a.shown);
        eq([phase,b.phase,b.steps,b.torch,b.hidden,s.wish.use,clock],['night','free',k,true,-1,false,'12:00 AM']);
        eq([s.wish.tablet,b.tablet,b.cam,t.shown,s.tablet.shown,lit.map(a=>a.number)],
          [up&&(!after||j>0),on,cam,on?cam:-1,t.shown,on?[cam+1]:[]]);
        if(on){
          const label=map.cams[cam].name;
          eq([w.camera,w.cameras,w.name,w.clock,w.jobs,w.noPicture],[cam+1,9,label,clock,[],null]);
          eq(w.lines,[clock+'    Camera '+(cam+1)+' of 9: '+label,'Nothing broken yet.']);
          eq([t.group.visible,s.hands.tabletOnHand,eyes.length],[true,true,2]);
          assert(eyes.every(e=>e.front&&Number.isFinite(e.worst)));
          eq(draws.at(-1)[1],cam+1);
        }else eq(w,null);
        log.push([k,on,cam,draws.length-before,eyes?.map(e=>e.worst)]);
      };
      const scene={...f.stock,lib:{...f.stock.lib,installXR:edge?alt:original}};
      const r=await play({stock:scene},p);
      eq(hash(p.end),seal);
      eq([r.stop,r.finish,r.steps,r.beats,hash(key==='run'?r.doors:r.ages)],reference[key]);
      eq([r.jobs.map(j=>j[0]),r.report.jobsFixed,r.calls.length,r.writes],[['J3','J6','J11'],3,7,[]]);
      eq(r.report.caughtBy,key==='run'?null:'listener');
      eq(report.map(a=>a[0]),[1,1,1,0]);
      eq(report.at(-1)[1],held||name==='again');
      eq(log.length,25);
      const n=first?0:12,dt=batch?3:0,req=r.draws.slice(before);
      eq(req,[[first&&batch?dt:n+dt+1,1],[n+dt+4,2],[n+dt+7,3],[n+dt+10,4]]);
      console.log(edge?'trial':'stock',name,JSON.stringify(req));
      results.push(hash([seal,r,report,log]));
    }
  }
  console.log('R804 suite',key,hand,results.length,hash(results));
}
