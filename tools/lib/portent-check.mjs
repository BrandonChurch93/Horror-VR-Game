// R776. From the title through three repairs to H22 or a Listener catch.
// Compare the independent reader with the game's XR session at device
// head precision. No AI bypass, start-state injection or audio output.
// node tools/lib/portent-check.mjs left late back quiet window
// node tools/lib/portent-check.mjs right walk tap neutral step risk dash
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {hash,hz,per,rules,world} from './listener-walk.mjs';
import {visit} from './shoulder-route.mjs';
import {load} from './reboot-route.mjs';
import {panel} from './pew-tablet.mjs';
import {sensors} from './crosshand-game.mjs';
import {lab,play,bodyRow,ruleRow} from './matins-room.mjs';
import {check} from './matins-check.mjs';
import {clockText} from '../../src/game/session.js';
import {warnings} from './portent-cues.mjs';
import {recipe,paths,seed,second,start,leave,cue,dawn,begin,shift} from './portent-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const detect=leave+per-leave%per,match=leave+hz;
const beatsOf={late:41955,back:41955,walk:42000,tap:41955,dash:41985,risk:41985};
const {hearRun:run,hearWalk:walk,hearSneak:sneak}=rules.listener;
const expected={run,walk,sneak};
eq([detect,match,run,walk,sneak],[41895,41944,20,9,2.5]);

// Reconstruct the listener's last link BEFORE it moves. A music entry
// describes where it is AFTER that move, not the distance it heard.
function previous(n){
  const {paths,IP,IX,WT}=world,c=n.C[2];
  const ends=[[c.node,0]];
  if(c.tgt!=null&&c.node!==c.tgt&&c.budget>0){
    const row=paths.row(c.tgt);
    let best=Infinity,end,len;
    for(let i=IP[c.node];i<IP[c.node+1];i++){
      const d=WT[i]+row[IX[i]]*.01;
      if(d<best){best=d;end=IX[i];len=WT[i];}
    }
    ends[0][1]=Math.min(c.budget,len);
    ends.push([end,len-ends[0][1]]);
  }
  return {ends,pos:n.posOf(c),heard:c.heardAt,mode:c.mode};
}
function hearing(n,before){
  const {P,C,F,sounds}=n,c=C[2],{ends,pos,heard,mode}=before;
  eq([mode,!!F.mask,!!F.pa,sounds.length],['patrol',false,false,1]);
  const e=sounds[0];
  eq([e.self,e.byPlayer,e.what,e.r,e.loud],[true,true,P.mode,expected[P.mode],P.mode==='run']);
  const feet=P.hop?[[P.node,P.hop[2]],[P.hop[0],P.hop[1]-P.hop[2]]]:[[P.node,0]];
  const direct=Math.hypot(P.hx-pos[0],P.hy-pos[1]);
  // On this route neither walker shares the other's link.
  assert(ends.every(([a])=>feet.every(([b])=>a!==b)));
  const graph=Math.min(...ends.flatMap(([a,x])=>feet.map(([b,y])=>x+y+world.paths.row(a)[b]*.01)));
  const distance=Math.max(direct,graph),noticed=distance<=e.r;
  eq([c.heardAt,c.mode],[noticed?n.t:heard,noticed?'hunt':'patrol']);
  return {k:detect,pace:P.mode,radius:e.r,prior:round(distance),after:round(c.dP),noticed,
    straight:round(direct),position:[P.hx,P.hy].map(round),links:hash([ends,feet])};
}
const touches=[[3261,false,true],[3262,true,false],[4763,false,true],[4765,true,false]];
function commonStep(row,hand){
  // The original reader has a shared offset; the right controller has
  // its own. The four changed edges predate the recorder by over 8 min.
  const pulse=touches.find(([k])=>k===row[0]);
  if(!pulse)return row;
  eq(row[9],pulse[hand==='right'?2:1]);
  return [...row.slice(0,9),pulse[1]];
}
async function direct(pool,hand,key){
  const p=recipe(hand,key),{tablet}=panel(),steps=[],beats=[];
  const inputs={...p,rows:p.rows.map(row=>{
    const {position,orientation}=sensors(row).viewer.transform;
    return {...row,head:[...position.toArray(),...orientation.toArray()]};
  })};
  let before,ear;
  const r=await visit(pool,inputs,hand,()=>{},({b,session:s,source})=>{
    const n=s.night,k=b.steps;
    steps.push(bodyRow(b,source.last.use));
    if(k%per===1)beats.push(ruleRow({steps:k-1},n,s.told,s.sounds));
    if(k===detect)before=previous(n);
    if(k===detect+1)ear=hearing(n,before);
  },{seed,second,tablet});
  eq([hash(p.rows),r.steps,beats.length,r.grabs,r.throws,r.holding],
    [p.commands,steps.length,Math.ceil(r.steps/per),[],[],-1]);
  eq(r.uses.filter(k=>k>start),r.result.win?[p.marks.pull]:[]);
  const warning=warnings(beats);
  return {key,hand,ear,warning,pad:p.commands,body:hash(steps),rules:hash(beats),
    uses:r.uses,stop:r.steps,reason:r.result.reason,win:r.result.win,by:r.result.caughtBy};
}
function inspect(r,p,steps,beats){
  const {key,hand,marks:m,plan}=p,caught=beatsOf[key],t=(r.stop-1)/hz;
  eq([steps.length,r.stop,r.finish,r.report.jobsFixed,r.report.win],
     [r.stop,caught?caught+1:dawn,caught?'caught':'dawn',3,!caught]);
  eq([r.body,r.rules],[hash(steps),hash(beats)]);
  if(!caught||caught===41955)check(r,p);
  if(caught){
    const clock=clockText(t,rules.night);
    eq([r.report.caughtBy,r.report.reason,r.report.endT,r.report.clock,r.report.line],
      ['listener','caught',t,clock,'Night 1: The Listener caught you at '+clock+', with 3 of 3 faults fixed.']);
    eq([r.ages.length,r.hidden,r.doors,r.calls.length,r.pages.length],[180,[],[],6,0]);
    for(const [k,dark] of r.ages)eq(dark,+(k>=85));
  }
  eq(r.events.filter(e=>e[1]==='fixed'),[[8040,'fixed','J3'],[21015,'fixed','J6'],[35025,'fixed','J11']]);
  eq(r.events.filter(e=>e[0]>=start),caught?[[detect,'hunt','listener'],[caught,'caught','listener']]:
    [[m.hidden-1,'hide','H22']]);
  const at=k=>steps[k-1],xyz=k=>at(k).slice(1,3);
  const x=plan.side?22.3:25.3,retreat=p.pace==='run'?15:hz;
  eq([xyz(cue),xyz(leave),xyz(leave+retreat)],[[25.3,36.716667],[x,36.716667],[x,37.716667]]);
  if(p.pace==='sneak')eq(xyz(match),[x,37.716667]);
  const count={};
  for(let k=cue;k<=match;k++){
    const row=at(k),pace=row[3];
    eq(row.slice(4,9),['free',-1,false,false,3]);
    const d=Math.hypot(row[1]-at(k-1)[1],row[2]-at(k-1)[2]);
    assert(Math.abs(d-(rules.player[pace]??0)/hz)<.000002);
    if(k<=leave)eq(pace,plan.side&&k>begin&&k<=begin+shift?'sneak':'still');
    else count[pace]=(count[pace]??0)+1;
  }
  const pace=p.pace==='run'?'run':plan.pulse&&plan.pulse!=='still'?plan.pulse:'sneak';
  if(p.pace==='sneak'){
    const v=rules.player[pace];
    eq(count,pace==='sneak'?{sneak:hz}:{[pace]:1,still:v-1,sneak:hz-v});
  }else eq(count,{run:15,still:45});
  const b=beats[detect/per];
  eq([b[0],b[2],at(leave+1)[3],at(detect)[3]],[detect,pace,pace,p.pace]);
  eq(r.next,'a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8');
  return {key,hand,stop:r.stop,finish:r.finish,frames:r.frames,body:hash(steps.map(row=>commonStep(row,hand))),
    rules:r.rules,events:hash(r.events),report:r.report.line,reads:r.pages.length,next:r.next,
    matched:xyz(match),count,pace,motion:hash(steps.slice(cue-1,match)),replay:hash(r),
    hold:hash(beats.slice(0,detect/per)),patrol:hash(beats.slice(cue/per,detect/per).map(b=>b[6][2].slice(0,4).concat([b[6][2][5]])))};
}
export async function test(f,hand,key,show=()=>{},compare=true){
  const p=recipe(hand,key);
  const ref=compare?JSON.parse(execFileSync(process.execPath,[fileURLToPath(import.meta.url),'direct',hand,key])):null;
  let log;
  const r=await play(f,p,show,data=>{log=data;});
  const z=inspect(r,p,log.steps,log.beats),warning=warnings(log.beats);
  eq([warning.foot,warning.sting,warning.warningSteps],[z.pace,r.finish==='caught'?detect:null,25]);
  if(ref){
    eq([ref.key,ref.hand,ref.stop,ref.pad,ref.body,ref.rules,ref.win,ref.by,ref.reason],
      [key,hand,r.stop,p.commands,z.body,r.rules,r.report.win,r.report.caughtBy,r.report.reason]);
    eq(warning,ref.warning);
    eq([ref.ear.pace,ref.ear.noticed],[z.pace,r.finish==='caught']);
  }
  return {...z,pad:p.commands,reference:ref&&hash(ref),warning,ear:ref?.ear};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2);
  if(hand==='direct'){
    const [side,key]=keys;
    const a=await direct(await load(),side,key);
    process.stdout.write(JSON.stringify(a));
  }else{
    assert(['left','right'].includes(hand));
    const list=keys.length?keys:Object.keys(paths),rows=[];
    for(const key of list)assert(Object.hasOwn(paths,key),key);
    // A cold game retains loaded scene state. Long runs hit the default
    // heap ceiling after four nights. Reopen it every two, in sequence,
    // and verify each child's ordered report before joining the batches.
    const limit=2;
    if(list.length>limit){
      for(let i=0;i<list.length;i+=limit){
        const batch=list.slice(i,i+limit);
        const args=[fileURLToPath(import.meta.url),hand,...batch];
        const lines=execFileSync(process.execPath,args,{encoding:'utf8'}).trimEnd().split('\n');
        const end=lines.pop(),items=lines.map(line=>{
          assert(line.startsWith('Route '));
          return JSON.parse(line.slice(6));
        });
        eq(items.map(r=>[r.hand,r.key]),batch.map(key=>[hand,key]));
        eq(end,'Checked '+hand+' '+batch.length+' '+hash(items));
        rows.push(...items);
        for(const line of lines)console.log(line);
      }
    }else{
      const f=await lab();
      for(const key of list){
        const row=await test(f,hand,key);
        rows.push(row);
        console.log('Route',JSON.stringify(row));
      }
    }
    console.log('Checked',hand,rows.length,hash(rows));
  }
}
