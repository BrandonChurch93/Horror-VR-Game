// R661. Reconstruct the Listener's route distance BEFORE each AI move.
// Compare actual game sound events; these are not a rendered sound mix.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {sim,rules,per,hz,hash,sha} from './listener-walk.mjs';
import {range,pair} from './relay-hearing.mjs';
import {routes} from './portico-live.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),grid=(a,b)=>Array.from({length:1+(b-a)/per},(_,i)=>a+i*per);
const {listener:l,stage:{catch:c}}=rules;
const reach={run:l.hearRun,sneak:l.hearSneak};
eq([per,hz,reach],[15,60,{run:20,sneak:2.5}]);
const pursuit={dash:['listener',32640,32790],quiet:['statue',34635,34665],early:['listener',39465,39465]};
const clean=x=>JSON.parse(JSON.stringify(x));

export function events(v){
  const m=v.mode,n=sim.openNight(rules,null,1180,{tell:true,trace:true});
  const out=[],foot=[],heard=[],cues=[],transitions=[],distances=[];
  const [who,hunt,hit]=pursuit[m]??[],wait=routes[m].wait??0;
  for(const [i,b] of v.beats.entries()){
    const {step:k,input,witness:q}=b,listener=n.C[2],pre={...listener};
    eq([k,listener.id,n.done],[i*per,'listener',false]);
    n.tick(structuredClone(input));
    eq([n.t,listener.mode,listener.node,listener.last,listener.heardAt,n.posOf(listener),listener.dP,clean(n.sounds)],
      [q.t,q.mode,q.node,q.last,q.heard,q.at,q.dist,q.sound],m+' AI at '+k);
    if(k<=32282)continue;
    eq([!!n.F.mask,!!n.F.pa,b.wet],[false,false,[]]);
    if(q.mode!==pre.mode)transitions.push([k,q.mode]);
    const d=range(pre,n.P);
    assert(Math.abs(range(listener,n.P)-q.dist)<1e-7);
    distances.push([k,round(d),round(q.dist)]);
    assert(q.sound.length<=1);
    for(const event of q.sound){
      const {what,r}=event;
      assert(Object.hasOwn(reach,what));
      eq([event.byPlayer,event.hide,event.loud,event.self,r],[true,-1,what==='run',true,reach[what]]);
      const yes=d<=r;
      const row=[k,what,r,round(d),round(q.dist)];
      if(yes)heard.push(row);
      foot.push(row);
    }
    eq(q.heard,heard.at(-1)?.[0]===k?q.t:pre.heardAt,m+' noise before move '+k);
    for(const s of b.sounds){
      if(['music','heartbeat','breath','creature'].includes(s.what))continue;
      if(['fault','fixing','fault fixed'].includes(s.what))eq(s.job,'J7');
      if(s.what==='fixing')eq(s.loud,false);
      if(s.what==='out of hiding')out.push(k);
      cues.push([k,s]);
    }
  }
  const times=what=>cues.filter(([,s])=>s.what===what);
  const steps=what=>times(what).map(([k])=>k);
  eq(times('steps').map(([k,s])=>[k,s.pace,s.wet]),foot.map(([k,type])=>[k,type,false]));
  eq(out,m==='miss'?[]:[32400+wait]);
  eq(times('cloth'),out.map(k=>[k,{what:'cloth',why:'out'}]));
  eq(steps('fault'),grid(32295,m==='secure'?41010:v.beats.at(-1).step));
  // The hand leaves the door for the key at 40935. The last key
  // callback plays the completion cue rather than another work sound.
  eq(steps('fixing'),m==='secure'?[...grid(40845,40920),...grid(40950,41010)]:[]);
  eq(v.beats.filter(b=>b.step>32282&&b.input.fix===2).map(b=>b.step),
    m==='secure'?[...grid(40845,40920),...grid(40950,41025)]:[]);
  eq(steps('fault fixed'),m==='secure'?[41025]:[]);
  for(const name of ['hunt starts','sting','scream','catch hit']){
    const t=['scream','catch hit'].includes(name)?hit:hunt;
    eq(times(name).map(([k,s])=>[k,s.who]),who?[[t,who]]:[],name+' '+m);
  }
  if(who){
    const after=times('catch hit')[0][1].after;
    assert(after>0);
    if(who==='listener')eq(after,+(c.turn/2+c.face*c.lunge).toFixed(3));
  }
  if(who==='listener')eq(heard[0][0],hunt);else eq(heard,[]);
  const closest=rows=>rows.reduce((p,a)=>!p||a[3]<p[3]?a:p,null);
  return {mode:m,periods:distances.length,steps:foot.length,heard,closest:closest(foot),transitions,
    alarm:steps('fault').length,fixing:steps('fixing').length,hit:times('catch hit'),cueHash:hash(cues),
    walkHash:hash(foot),distances:hash(distances)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['gpu','control'].includes(op));
  const path='out/work/portico508-',gpu=op==='gpu',soft=['secure','dash','quiet'];
  const receipt=gpu?JSON.parse(read(path+'cloud/receipt.json')):null;
  function load(m,cloud){
    const name=m+'/visit.json.gz',b=read(path+(cloud?'cloud/'+name:'control/'+m+'-visit.json.gz'));
    if(cloud)eq(receipt.entries[name],[b.length,sha(b)]);
    const v=JSON.parse(gunzipSync(b));eq(v.mode,m);return v;
  }
  const result=(gpu?Object.keys(routes):soft).map(m=>{
    const v=load(m,gpu),q=events(v);
    if(gpu&&soft.includes(m)){
      const old=load(m,false);
      // Same comparator as the recorder control: allow only tiny rounding
      // differences in the unit beam, never the positions or sound events.
      pair(m,old.beats,v.beats);eq(q,events(old));
    }
    console.log('Hearing',JSON.stringify(q));
    return q;
  });
  for(const [m,t,name] of [['dash',32640,'sting'],['quiet',34665,'scream'],['secure',41025,'fault fixed']]){
    const altered=load(m,gpu),b=altered.beats.find(b=>b.step===t);
    b.sounds=b.sounds.filter(q=>q.what!==name);
    assert.throws(()=>events(altered),assert.AssertionError,name);
  }
  console.log('Confirmed',result.length,hash(result),'rejected',3);
}
