// R584 | Node placement checks, explicitly not a test on a physical headset.
// Run from the candidate working tree, passing the R584 "before rush" directory.
// Read the exact camera and shell at 149 mm; use both of the real hand roles.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import * as THREE from 'three';
const eq=assert.deepEqual,rad=Math.PI/180,read=f=>fs.readFileSync(f,'utf8');
const near=(a,b)=>assert(Math.abs(a-b)<1e-10,'placement: '+a+' vs '+b);
const hash=(b,h='sha256')=>createHash(h).update(b).digest('hex');
const blob=s=>hash('blob '+Buffer.byteLength(s)+'\0'+s,'sha1');
const original='b810b1dfedf69a58e569bda02010f95368753e95';
const index=read('src/xr/index.js'),path=f=>pathToFileURL(resolve(f)).href;
const id='4f2a245a617a71d7a8cb5bd42696de5b777142a3',previous='c6028ce98e4d3a4d04e9221df5a9b620908be545';
eq([blob(index),blob(read('src/xr/words.js')),blob(read('src/xr/numbers.js'))],
   [id,'e10353d767f8bed86c7124bb1d1830d19c69f1ab','b3d220ce3ecd1076c92c8169f2760ad87c975c13']);
const fromGit=f=>execFileSync('git',['show',original+':src/xr/'+f],{encoding:'utf8'});
const oldIndex=fromGit('index.js'),prior=fromGit('words.js');
eq([blob(oldIndex),blob(prior)],[previous,'7e088d4ddc2b4471782c4f0e38f24e5dfb39fc2e']);
// Keep R583's test immutable. Its two extracted adapter lines must still
// be byte-for-byte identical. Rebind only its source pin and module URL.
const lines=s=>s.split('\n').filter(x=>x.includes('const fNow =')||x.includes('words.frame({'));
eq(lines(index),lines(oldIndex));eq(lines(index).length,2);
const reg=read(new URL('./locker-cue-board.mjs',import.meta.url));
eq(blob(reg),'d8c44de227ed697d2c993719426db77deaa8b252');
const replacement=reg.replace(previous,id).replace("from 'three';","from '"+import.meta.resolve('three')+"';");
await import('data:text/javascript;base64,'+Buffer.from(replacement).toString('base64'));

const {makeWords}=await import(path('src/xr/words.js'));
const {XR}=await import(path('src/xr/numbers.js'));
const {inSpot:I}=XR.words;
eq([I.gap,I.edge,I.clear,I.clearTurn],[.01,.03,{H11:.06},[12,35]]);
const wayText=read('src/xr/way.js');eq(blob(wayText),'90ad36348404546351ae423440b9b17a76022e8f');
// Node's JSON import differs from Vite's. Supply the file, Three and the
// actual numbers object as arguments; do not emulate the edge calculation.
const factory=(script,key)=>new Function('THREE','XR','ROOMS','"use strict";\n'+
  script.replace(/^import .*$/gm,'').replace('export function '+key,'function '+key)+'\nreturn '+key+';')
  (THREE,XR,JSON.parse(read('data/rooms.json')));
const makeWay=factory(wayText,'makeWay'),oldWords=factory(prior,'makeWords');
const url=resolve(process.argv[2],'visit.json.gz'),vbytes=fs.readFileSync(url);
eq(hash(vbytes),'5809c3fca25c936f860fe0d8abbcb0d7a622c7a5bee470df727ccd38071c8529');
const v=JSON.parse(gunzipSync(vbytes)),row=v.log.find(q=>q.game.steps===32568);
eq([row.player.hidden,row.game.tablet,row.cur.held,row.hide.on],['H11',false,true,true]);
const sh={...row.hide,look:row.hide.look*rad},at=sh.place;
const hides=JSON.parse(read('data/map.json')).hides.map((r,i)=>({...r,z:r.y,eye:at[1],i}));
eq(hides.length,23);const site=hides[sh.i];eq([site.code,site.x,site.z],['H11',at[0],at[2]]);
const way=makeWay({scene:new THREE.Scene(),game:{body:{hides}},lookOut:()=>sh.look});
const select=index.split('\n').filter(s=>s.includes('words.aside('));eq(select.length,1);
const boards=index.slice(index.indexOf('  function boards(w) {'),index.indexOf('  // The catch. The flat'));
assert(boards.includes('return { screen, prompt }'));
const call=new Function('spot','gb','wish','w','words','hide','b','way','XR',
  '"use strict";\n'+boards+'\n'+select[0]+'\n'+lines(index).join('\n'));
function sample(w,off=0,head=at,{spot=site,phase='hidden',tablet=false,on=true,panel=false,
  prompt=row.prompt,said='',label=prompt,enabled=true}={}){
  const gb={state:{phase,tablet,prompt,focus:null,holding:-1}},b={hx:head[0],eye:head[1],hz:head[2],look:sh.look+off*rad};
  const prev=XR.way.on;
  let shift=null,count=0;
  try{
    XR.way.on=enabled;
    call(spot,gb,{panel:{on:panel}},{prompt:label,said},
      {frame:w.frame,aside:m=>{shift=m;count++;w.aside(m);}},{state:{...sh,on}},b,way,XR);
  }finally{XR.way.on=prev;}
  eq(count,1);return {p:w.where().prompt,shift};
}
const old=oldWords({scene:new THREE.Scene()}),next=makeWords({scene:new THREE.Scene()});
const except=[{spot:null},{phase:'entering'},{phase:'exiting'},{phase:'free'},{tablet:true},{on:false},
  {prompt:''},{label:'Another message'},{enabled:false},...hides.filter(h=>h!==site).map(spot=>({spot}))];
const summary={exclusions:except.length,mirrors:[],cases:0,changed:0,outer:0,otherWalls:0,largestStep:0};
const asLine=prompt=>({lines:[{text:prompt,size:.28}]});
const keep=XR.hands.light;
try{
  for(const sign of [1,-1]){
    XR.hands.light=sign===1?'right':'left';
    const grip=way.edgeOf(site,'out');
    near(grip.rest[0],at[0]+sign*XR.way.inside.aside);
    const check=sample(next);eq(check.shift,sign*.06);near(check.p.x,at[0]-sign*.06);
    near(check.p.y,row.board.y);eq([check.p.fits,check.p.small],[true,1]);
    near(check.p.z,row.board.z);
    summary.mirrors.push({light:XR.hands.light,grip:grip.rest,board:check.p.x});
    for(const arg of except){
      eq(sample(next).shift,sign*.06);const {shift,p}=sample(next,0,at,arg);eq(shift,0);
      if(arg.tablet)near(p.x,at[0]);
    }
    eq(sample(next,0,at,{panel:true}).p,null);
    eq(sample(next).p,check.p);
    eq(sample(next,0,at,{prompt:'Same role, different language'}).shift,sign*.06);
    eq(sample(next,0,at,{said:'A timed notice'}).shift,sign*.06);
    eq(sample(next).p,check.p);eq(next.state.promptLines,[row.prompt]);
    for(const lean of [-.1,0,.1])for(const forward of [0,.1]){
      const h=[at[0]+lean,at[1],at[2]+forward];
      let last;
      for(let a=-180;a<=180;a+=.5){
        const yaw=sh.look+a*rad;
        old.frame({screen:null,prompt:asLine(row.prompt),shell:sh,head:h,yaw});
        const was=old.where().prompt,{p:q,shift}=sample(next,a,h);
        const {x,...rest}=q;eq(rest,(({x,...r})=>r)(was));eq(shift,sign*.06);
        summary.cases++;
        if(q.wall!=='front'){eq(q,was);summary.otherWalls++;last=null;continue;}
        near(q.y+q.high/2,sh.place[1]-sh.under-sh.soft.under-I.gap);
        assert(q.fits&&q.small===1&&Math.abs(q.x-at[0])+q.wide/2<=sh.room+1e-10);
        const c=sign*(at[0]-was.x),now=sign*(at[0]-q.x);
        if(Math.abs(a)<=12)near(now,Math.max(c,.06));
        if(Math.abs(a)>=35){eq(q,was);summary.outer++;}
        else{
          const t=Math.max(0,(Math.abs(a)-12)/23);
          near(now,Math.max(c,.06)+(c-Math.max(c,.06))*(3*t*t-2*t*t*t));
          if(Math.abs(c-now)>1e-10)summary.changed++;
        }
        if(last!==null&&last!==undefined)summary.largestStep=Math.max(summary.largestStep,Math.abs(x-last));
        last=x;
      }
    }
  }
}finally{XR.hands.light=keep;}
eq(summary.cases,2*3*2*721);assert(summary.changed>0&&summary.outer>0&&summary.otherWalls>0);
console.log('Sentry placement',JSON.stringify(summary));
