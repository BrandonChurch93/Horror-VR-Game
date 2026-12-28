// R791. Compare the full logs of the old approaches and both grips.
// node tools/lib/pushbar-check.mjs original paired left right
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {sha,hash,map,hz} from './listener-walk.mjs';
import {approachChecks} from './vernier-check.mjs';
import {neighbour} from './vernier-replay.mjs';
import {takeBar,pushed} from './pushbar-stop.mjs';
import {original,neighbours,programs,retries,stops,moves} from './pushbar-replay.mjs';

const eq=assert.deepStrictEqual,lines=p=>readFileSync(p,'utf8').split('\n');
const select=(r,fields)=>fields.map(k=>r[k]);
const at=(r,k)=>r.facts.find(q=>q[0]===k);
const level=(r,k)=>at(r,k).slice(3);
const use=row=>row.trial??row.stock;
const ok=r=>r.calls.length===2;
const route=r=>select(r,['body','rules','seal','finish','calls','changes','events']);
const mm=x=>+(x*1000).toFixed(7);
const start=[[3301,'entering'],[3376,'hidden']];
const leftOnly=['exit150','twinShort','twinLong','hold',...retries,...moves.filter(s=>s.endsWith('150'))];
// Full R790 unmodified play() results from 201 mm in, 149/150/151 out.
const originals={
  left:['81dd4a3dbdf87c2e5afcf29fe1760bf4c1a0b40ed3905a817101cdebf0131467',
    'b37721a0e2dfd75c193bdf60a84ace9398e45c01d90e78d3a555115969427a27',
    'e45c3e9b0466968024b38305a5556e7a0d1bf992bd76870ed5c48b254cc16262'],
  right:['9b7ba2bb308889976a9a9b26c0d98daf8f11b8a578381b567581a87a56b1d6fe',
    '2f6d0b96d2ba1a8ac77583c57779386b56cbec12f1bacc1732a51afea367f562',
    '528a22001f1bd82e4d373661508e26b96b00aebe78b85b0a555f40389d0f905e']
};
export function readSide(path,hand){
  const rows=lines(path).filter(l=>l.startsWith('Push ')).map(l=>{
    const r=JSON.parse(l.slice(l.indexOf('{')));eq(l,'Push '+hash(r)+' '+JSON.stringify(r));return r;
  });
  eq(rows.map(r=>r.name),programs);assert(rows.every(r=>r.hand===hand));
  eq(new Set(rows.map(r=>r.sensors.inputs)).size,programs.length);
  eq(new Set(rows.map(r=>r.sensors.prefix)).size,1);
  const byName=Object.fromEntries(rows.map(r=>[r.name,r]));
  eq(original.map(k=>byName[k].stock.key),originals[hand]);
  return byName;
}

// Only one unrounded distance must fail to keep the old result. Test
// the arithmetic separately; these are not extra nights. Give each other
// hiding code the same favourable geometry to check the scope as well.
export function guards(row){
  const {a:[g,r],b:[h,t]}=row.sensors;
  const start=at(row.stock,3426)[1]/1000,last=at(row.stock,3439)[1]/1000;
  const hand=[36.349999994039536,1.3199999284744264,38.75000003576279];
  const pose=(z,ray)=>({grab:true,tracking:{pose:{grip:[-.15,1.4,z],pos:[-.146,1.394,ray],
    rot:[0,0,0,1],turn:[0,0,0,1]},rig:{rx:36.5,ry:-.08,rz:39.1,yaw:-2*Math.PI}}});
  const current=()=>({code:'H23',mode:'out',kind:'shut',way:[0,0,-1],need:.15,held:true,
    open:true,d:0,rest:[36.35,1.32,38.75]});
  const take=()=>({...pose(g,r),at:[...hand],closed:true});
  let rejected=0;
  const none=()=>{};
  function check(before=none,after=none,delta=start,end=last,expect=false){
    const c=current(),f=take(),b=pose(h,t);before(c,f);
    c.insideGrip=takeBar(c,hand,f,delta);
    after(c,b,b.tracking.pose,b.tracking.rig);
    eq(pushed(c,b,end),expect);if(!expect)rejected++;
  }
  check(none,none,start,last,true);
  const others=map.hides.map(a=>a.code).filter(k=>k!=='H23');
  eq(new Set(others).size,22);
  for(const key of others)check(c=>c.code=key);
  const before=[c=>c.mode='in',c=>c.kind='soft',c=>c.d=.001,c=>c.given=true,c=>c.open=false,
    c=>c.way=[1,0,0],(_,f)=>f.closed=false,(_,f)=>f.at=null,(_,f)=>f.at[0]+=.01,
    (_,f)=>f.lost=true,(_,f)=>f.tracking=null,(_,f)=>f.tracking.rig.yaw+=.1];
  const after=[c=>c.held=false,c=>c.spent=true,c=>c.code='H1',c=>c.need=.149,c=>c.rest[0]+=.01,
    (_,b)=>b.lost=true,(_,b)=>b.opened=true,(_,b)=>b.grab=false,(_,b)=>b.tracking=null,
    (_,b,p)=>p.grip=null,(_,b,p)=>p.gripLost=true,(_,b,p)=>p.pos=null,(_,b,p)=>p.turn=null,
    (_,b,p)=>p.grip[2]=neighbour(h,1),(_,b,p)=>p.pos[2]=neighbour(t,1),
    (_,b,p)=>p.pos=p.grip,(_,b,p)=>p.rot[0]=.01,(_,b,p)=>p.pos[2]=NaN,
    (_,b,p)=>p.grip[0]+=.001,(_,b,p)=>p.pos[1]+=.001,
    (_,b,p,s)=>s.rx+=.001,(_,b,p,s)=>s.rz-=.001,(_,b,p,s)=>s.yaw=.01];
  before.forEach(f=>check(f));after.forEach(f=>check(none,f));
  for(const d of [0,.001,-.001])check(none,none,d);
  check(none,none,start,.15);
  // A crooked intermediate packet cancels corroboration permanently,
  // even if the two final poses alone would otherwise pass.
  const c=current(),mid=pose(g,r);c.insideGrip=takeBar(c,hand,take(),start);assert(c.insideGrip);
  mid.tracking.pose.grip[1]+=.01;eq(pushed(c,mid,start),false);
  eq(c.insideGrip,null);eq(pushed(c,pose(h,t),last),false);rejected++;
  return {accepted:1,rejected,otherCodes:others.length};
}

function expect(row,r,trial){
  const {hand,name}=row;
  const retry=retries.includes(name),k=retry?3484:3439;
  const missed=stops.includes(name)||name.endsWith('149')||name.startsWith('near');
  const normal=!missed&&(hand==='right'||name.startsWith('past')||name.endsWith('151'));
  const out=normal||(trial&&hand==='left'&&leftOnly.includes(name));
  const detail=[hand,name,trial?'trial':'stock'].join(' ');
  eq([r.inputs,r.steps,r.events],[row.sensors.inputs,4066,[[3375,'hide','H23']]],detail);
  eq(r.calls,[[3298,'in'],...(out?[[k,'out']]:[])],detail);
  eq(r.changes,out?[...start,[k+12,'exiting'],[k+57,'free']]:start,detail);
  eq(r.finish.slice(0,2),out?['free',-1]:['hidden',22],detail);
  if(!out)eq(r.finish.slice(2),[36500,39100],detail);
  if(out){
    eq(level(r,k-1),[1,0,1]);assert(at(r,k-1)[2]<150);
    eq(at(r,k).slice(2),[150,1,1,2]);eq(level(r,name==='hold'?3450:k+1),[0,0,2]);
    if(!moves.includes(name))eq(r.finish.slice(2),[36500,name==='exit151'?36950:37950]);
  }
  if(name==='hold')for(const j of [3439,3440,3449])eq(level(r,j),out?[1,1,2]:[1,0,1]);
  if(retry){
    eq(level(r,3439),[0,0,1]);eq(at(r,3470).slice(2),[0,0,0,1]);
    eq(level(r,3471),[1,0,1]);assert(at(r,3471)[2]<.001);
  }
  if(/grip|pad/i.test(name)&&name!=='regrip'){
    const gap=name.endsWith('Gap'),end=name.startsWith('last');
    eq(r.faults,[[end?3438:gap?3431:3432,gap?0:1,/grip/i.test(name)?'grip':'pad']]);
    eq(level(r,3426),[1,0,1]);eq(level(r,3439),[0,0,1]);
    if(!end)for(const j of [3432,3433,3438])eq(level(r,j),[0,0,1]);
  }else eq(r.faults,[]);
  if(['still','sideways'].includes(name)){eq(level(r,3439),[1,0,1]);assert(at(r,3439)[2]<.001);}
  if(['outside','closedEarly','lostHold','release'].includes(name)){
    eq(level(r,3439),[0,0,1]);assert(at(r,3439)[1]>150);
  }
  if(moves.includes(name)){
    const mode=name.slice(0,-3),round=mode==='round';
    const x=mode==='west'?35500:mode==='east'?37500:36500;
    const z=mode==='back'?38050:x===36500?36950:37950;
    const point=[36500,out?37950:39100],far=out?[x,z]:point;
    eq(r.walk[0],round?121:63);
    eq(r.walk[2],[[3525,...point],[3585,...far],[3645,...(round?point:far)]],detail);
    eq(r.finish.slice(2),round?point:far);
  }else eq(r.walk,null);
}

function aliases(rows){
  const centre=rows.exit150,{a,b}=centre.sensors;
  for(const k of ['twinShort','twinLong']){
    const twin=rows[k];
    assert(twin.sensors.inputs!==centre.sensors.inputs);
    eq({...twin.sensors,inputs:null},{...centre.sensors,inputs:null});
    for(const f of [r=>r.stock,use]){
      const skip=({key,inputs,...rest})=>rest;
      eq(skip(f(twin)),skip(f(centre)));
    }
  }
  for(const [k,n] of [['near2',2],['near1',1],['past1',-1],['past2',-2]]){
    const row=rows[k],p=row.sensors;
    eq(p.a,a);eq(p.b[1],neighbour(b[1],n));assert(p.poses!==centre.sensors.poses);
    eq(p.delta,a.map((z,j)=>mm(z-p.b[j])));
    eq(ok(use(row)),n<0);eq(ok(row.stock),n<0);
    assert(n<0?p.delta.every(x=>x>150):p.delta.every(x=>x<150));
  }
  eq(new Set(['exit150',...neighbours].map(n=>rows[n].sensors.poses)).size,5);
}
export function pairedChecks(source,paired,left,right){
  const {measured}=approachChecks(source,paired);
  const records=lines(paired).filter(l=>/^(Stroke|Approach) /.test(l)).join('\n')+'\n';
  const unchanged=sha(records);eq(unchanged,'68eff6a254196ba9476bb8241570c38f07a00f143f91e18f542b578aa7818572');
  const changed=[],tests=[],paths=[],sides=[];
  let negative;
  for(const [hand,path] of [['left',left],['right',right]]){
    const rows=readSide(path,hand),all=Object.values(rows);
    aliases(rows);if(hand==='left')negative=guards(rows.exit150);
    for(const row of all){
      const {name,stock,trial}=row,b=use(row),tie=hand==='left'&&leftOnly.includes(name);
      expect(row,stock,false);expect(row,b,true);eq(!!trial,tie,name);
      eq(stock.lead,b.lead);eq(stock.inputs,b.inputs);eq(stock.key!==b.key,tie);
      if(tie){
        const k=b.calls[1][0];eq(at(stock,k)[1],at(b,k)[1]);
        assert(at(stock,k)[2]<150);eq(level(stock,k),[1,0,1]);
        eq(stock.facts.filter(s=>s[0]<k),b.facts.filter(s=>s[0]<k));
        changed.push([hand,name,k]);
      }else eq(trial,null);
      tests.push([hand,name,hash(row)]);
    }
    const pathChecks=[];
    for(const mode of ['forward','round','west','east','back']){
      const r=use(rows[mode+'150']),reference=rows[mode==='forward'?'exit151':mode+'151'].stock;
      eq(route(r),route(reference));
      if(mode!=='forward')eq(r.walk,reference.walk);
      pathChecks.push([mode,hash(route(r)),r.walk]);
    }
    paths.push(pathChecks);
    const readings=[...original,...neighbours].map(n=>{
      const r=rows[n];return [n,at(r.stock,3439)[1],...r.sensors.delta,ok(r.stock),ok(use(r))];
    });
    sides.push({hand,readings,stock:hash(all.map(r=>r.stock)),trial:hash(all.map(use)),
      prefix:rows.exit150.sensors.prefix,faults:all.filter(r=>r.stock.faults.length).length,
      out:[all.filter(r=>ok(r.stock)).length,all.filter(r=>ok(use(r))).length]});
  }
  eq(paths[0],paths[1]);eq(changed.map(r=>r[1]),leftOnly);
  eq(sides[0].readings[1].slice(1),[149.9999702,150.000006,150.000006,false,true]);
  eq(sides[1].readings[1].slice(1),[150,149.9999762,150.000006,true,true]);
  eq(hz,60);
  return {measured,unchanged,sides,paths:paths[0],changed,tests:hash(tests),pairs:tests.length,
    steps:tests.length*2*4066,negative};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,4);
  const result=pairedChecks(...args);
  console.log('Verified',hash(result),JSON.stringify(result));
}
