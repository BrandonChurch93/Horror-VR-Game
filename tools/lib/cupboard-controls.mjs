// R496. No browser, writes or altered visits. Corrupt one copy in memory
// per control and require rejection at the layer responsible for the fact.
// node tools/lib/cupboard-controls.mjs EARLY_DIR LATE_DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {get} from './van-entry-read.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {visitPlan,pair} from './cupboard-route.mjs';
import {trial} from './cupboard-test.mjs';
import {warning,exposure,boards} from './cupboard-view.mjs';
import {audit,at,compare,paired,pins,residuals} from './cupboard-read.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
export async function check(early,late){
  const [a,b]=[early,late].map(dir=>get(dir,'visit').data);
  const initial=hash([a,b]),original=paired(a,b),env=await engine();
  const denied=[],accepted=[];
  const bad=(tag,subject,edit,test)=>{
    const copy=structuredClone(subject);edit(copy);
    assert.throws(()=>test(copy),{code:'ERR_ASSERTION'},tag);denied.push(tag);
  };
  const one=(v,k,edit,test)=>bad(v.mode+':'+k,v,edit,test);
  for(const [i,v] of [a,b].entries()){
    const name=v.mode,dir=i?late:early,p=visitPlan(name);
    const {r}=trial(env,{wait:pair[name].wait});
    const reference=JSON.parse(JSON.stringify(r.beats));
    const raw=get(dir,'visit').record;
    eq(raw,pins[name].record);
    audit(v,p);compare(reference,v.beats,name);
    eq(residuals(reference,reference).exact,true);
    const close=structuredClone(reference);close[97].input.fy+=1e-10;
    eq(residuals(reference,close).exact,false);
    accepted.push(name+':original',name+':exact-copy',name+':tiny-but-not-exact');
    const change=(k,edit)=>bad(name+':'+k,v.beats,edit,x=>residuals(reference,x));
    change('axis',z=>{z[97].input.fy+=1e-6;});
    change('extra-axis',z=>{z[0].input.fup=0;});
    change('position',z=>{z[140].input.y+=1e-7;});
    change('guard',z=>{z[130].witness.guard[0]+=1e-12;});
    change('range',z=>{z[138].witness.dist+=1e-7;});
    change('jar',z=>{z[131].jar[0]-=2e-7;});
    change('landing',z=>{z[131].input.throws[0].y+=1e-6;});
    change('missing-coordinate',z=>{delete z[131].input.throws[0].x;});
    change('nonfinite',z=>{z[131].input.throws[0].y=NaN;});
    change('new-event',z=>{z[131].events.push({type:'awareness'});});
    change('node',z=>{z[144].witness.node++;});
    change('actor',z=>{z[140].witness.at[0]+=.001;});
    change('flag',z=>{z.at(-1).caught='travel';});
    change('missing-update',z=>{z.pop();});
    // A tiny difference is within the pose envelope but the closed
    // trace still has to match its own independently captured hash.
    bad(name+':wrong-digest',v.beats,z=>{z[105].input.y+=1e-12;},z=>compare(reference,z,name));
    one(v,'packet',z=>{at(z,2076).controls.n++;},z=>audit(z,p));
    one(v,'hand',z=>{at(z,p.pull).hand[2]+=.003;},z=>audit(z,p));
    one(v,'grip',z=>{at(z,p.pull-1).cur.held=false;},z=>audit(z,p));
    one(v,'pulse',z=>{at(z,p.pull).pulses=0;},z=>audit(z,p));
    const entered=z=>z.beats.find(q=>q.witness.hidden===7);
    one(v,'noise',z=>{entered(z).witness.sound[0].r=5;},z=>audit(z,p));
    one(v,'hearing',z=>{entered(z).witness.heard=i?34.75:36.75;},z=>audit(z,p));
    one(v,'location',z=>{entered(z).witness.hide=i?-1:7;},z=>audit(z,p));
    one(v,'hide-event',z=>{entered(z).events.find(q=>q.type==='hide').hide='H7';},z=>audit(z,p));
    one(v,'false-run',z=>{z.beats[133].witness.sound[0].byPlayer=false;},z=>audit(z,p));
    if(i)one(v,'scream',z=>{entered(z).sounds=entered(z).sounds.filter(e=>e.what!=='scream');},warning);
    one(v,'lost-sting',z=>{const r=z.beats[133];r.sounds=r.sounds.filter(e=>e.what!=='sting');},warning);
    one(v,'extra-hunt',z=>{z.beats[134].sounds.push({what:'hunt starts',who:'listener'});},warning);
    one(v,'board',z=>{at(z,p.pull).inside[0].whole=false;},z=>boards(z,p));
    const photos=await examine(v,dir);
    exposure(v,photos);
    const pixel=(k,edit)=>bad(name+':'+k,photos,edit,l=>exposure(v,l));
    pixel('single-eye',l=>{l[0].eyes[1].changed=1;});
    pixel('not-black',l=>{l.find(q=>q.body==='entering').black=false;});
    pixel('wrong-order',l=>{l.reverse();});
    pixel('no-contrast',l=>{l.find(q=>q.label===(i?'interrupted':'step-2206')).eyes[0].grid.clears=false;});
    if(i)pixel('missing-title',l=>{l.at(-1).black=true;});
    const picture=v.shots.find(s=>s.label===(i?'interrupted':'step-2206'));
    const clean=f=>read(join(dir,f));
    const altered=f=>{const x=clean(f);x[x.length-1]^=1;return x;};
    await assert.rejects(()=>unpack(picture,altered,v.eye),/lossless bytes/);denied.push(name+':bytes');
    const swapped=structuredClone(picture);
    swapped.frames[2].image.rgb=swapped.frames[1].image.rgb;
    await assert.rejects(()=>unpack(swapped,clean,v.eye),/original RGB/);denied.push(name+':restore');
  }
  for(const [name,edit] of Object.entries({
    prefix:v=>{v.log[85].game.x+=1e-10;},wait:v=>{v.log[129].controls.n=29;},
    hand:v=>{v.log[147].hand[1]+=.001;},right:v=>{v.log[157].controls.right.buttons[0]=1;},
    cue:v=>{v.beats[133].sounds.pop();},outcome:v=>{v.beats.at(-1).caught=null;}
  }))one(b,'pair-'+name,edit,v=>paired(a,v));
  eq(new Set(denied).size,denied.length);
  eq(initial,hash([a,b]));eq(original,paired(a,b));
  return {denied,accepted,visits:initial,pair:original};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,2);
  console.log('Cases',JSON.stringify(await check(...args)));
}
