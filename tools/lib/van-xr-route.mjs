// R493. Only IWER inputs and elapsed step counts leave this module.
// No player coordinates, AI overrides, rule times or expected outcomes
// are applied to the game. Use the two previously measured input lists.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {controls} from './dock-diversion.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
export const names=['sprint','run-walk'];
export const eye=320;
export const query={mode:'live',tier:'quest',seed:1,xrlight:'right',sound:0};
const prefix='46575bb43c44d3b99ce77cd8297b0eb15969fb6857c1dc3e5dcfea911b55cb93';
const cases={
  sprint:{legs:[106,1],size:302,take:3460,
    tape:'39a568e2ad7295df0938f26960efaa28f7773f0ffc85a98a8c287a48f5f3edc3',
    samples:[3421,3423,3441,3459,3460,3477,3537,3552,3582,3627,3882,4167,4182,4335]},
  'run-walk':{legs:[60,93],size:306,take:3506,
    tape:'d51d06d304527002ed185549f35db4a59f963774b7c85d8709b242bd3a028438',
    samples:[3382,3424,3469,3487,3505,3506,3523,3538,3553,3568,3583,4183,4335]}
};
const common=[3272,3310,3333,3375];
export const fields=({n,head,left,right})=>({n,head,left,right});

export function schedule(name){
  assert(names.includes(name));
  const {legs,size,tape,take,samples}=cases[name];
  const list=controls(true,36*hz,legs);
  eq([hz,per,list.length,hash(list)],[60,15,size,tape]);
  eq(hash(list.slice(0,219)),prefix);
  eq(list.slice(0,3).map(r=>[r.n,r.right.buttons[0]]),[[0,0],[60,0],[0,1]]);
  const marks=[...common,...samples];
  let k=-hz;
  const timeline=list.map(({n,label},i)=>{
    assert(Number.isSafeInteger(n)&&n>=(i<3?0:1)&&n<=hz);
    k+=n;
    return {k,label:label??'',sample:marks.includes(k)};
  });
  eq(timeline[218].k,3375);eq(k,4335);
  eq(timeline.filter(r=>r.sample).map(r=>r.k),marks);
  eq(timeline.filter(r=>r.label==='take').map(r=>r.k),[take]);
  // Sampling one existing packet does not split that packet or add
  // another read of a non-zero duration in the middle of a swing.
  eq(timeline.filter(r=>r.label==='reach').length,12);
  for(const [i,pace] of ['run','walk'].entries())
    eq(list.filter(r=>r.label===pace).reduce((n,r)=>n+r.n,0),legs[i]);
  const {turn,face,black}=rules.stage.catch;
  const dark=Math.round(hz*(turn+face)),title=Math.round(hz*(turn+face+black));
  eq([dark,title],[84,180]);
  // Advance only after an actual interruption, never off a prediction.
  const after=[3,6,9,12,18,24,36,54,72,dark,dark+1,120,title-1,title,title+hz];
  const payload={rows:list.map(fields),marks,after,eye};
  return {name,tape,timeline,payload,commands:hash(payload.rows)};
}

// All six pairs are sufficient to identify the old run. Do not read
// simulated positions or timestamps from it into a browser instruction.
export function original(file){
  const a=read(file,'utf8').split('\n').filter(l=>l.startsWith('Dock Listener ')).map(l=>JSON.parse(l.slice(14)));
  eq([a.length,hash(a)],[6,'50a5311e5e18e6b8e997dfca506ff6fe7db8179664b05e74f17d4c083f6ad9ac']);
  const records=names.map(name=>a.find(r=>r.name===name));
  for(const q of records)eq([q.walk,q.release.tape],[cases[q.name].legs,schedule(q.name).tape]);
  return records;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [file,...rest]=process.argv.slice(2);eq(rest,[]);
  if(file)original(file);
  const plans=names.map(schedule);
  const [a,b]=plans.map(p=>p.payload.rows);
  eq(a.slice(0,219),b.slice(0,219));assert.notDeepEqual(a[219],b[219]);
  for(const {name,tape,timeline,payload,commands} of plans)
    console.log(JSON.stringify({name,tape,commands,rows:timeline.length,last:timeline.at(-1).k,
      marks:payload.marks,firstDifference:219,sharedUntil:timeline[218].k,matchedEarlierLog:!!file,
      scope:'input lists only; no game or renderer'}));
}
