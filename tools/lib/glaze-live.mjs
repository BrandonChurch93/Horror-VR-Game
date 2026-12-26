// R712. The same input drives both packages. No position, night, light
// or actor control. Look back only on a separate controller recording.
import ok from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {route,modes} from './amphora-live.mjs';
import {turn} from './splinter-glance.mjs';
import {record} from './valve-glance-live.mjs';
import {hash,sha,hz,rules,per} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=ok.deepStrictEqual;
export const contact=11528,dawn=(rules.night-rules.dt)*hz+1;
const report=hz*(rules.stage.dawn.doors+rules.stage.dawn.words),ready=XR.words.startAfter*hz;
eq([hz,per,dawn,report,ready],[60,15,43186,390,60]);
export const order=['turn','slow','soft'];
const glance='594f4045395148ebeb80b070b2904d604fb8961c370d9a0c0747b3b3f15ab5a6';
const look=[-9,-1,0,1,3,7,11,21,27,35,36,45,57,58,60].map(k=>contact+k);

// In the page. Only held diagnostic drawings may omit a copy or a
// shadow caster. The true moving display already exists at that point.
// Use the copy API: the seven other jars share the stock jar's meshes.
function meter(X,G,check,ranges,counter,eye){
  const copies=window.__play.copies;
  function state(){
    return ['N22','N22/broken','N23'].map(k=>copies.at(k));
  }
  const digest=async a=>{
    const d=await crypto.subtle.digest('SHA-256',a);
    return [...new Uint8Array(d)].map(v=>v.toString(16).padStart(2,'0')).join('');
  };
  return async function inspect(r,t,step,live,probe,draw){
    const stamp=JSON.stringify(G.night()),frames=[],key=new Map(),props=state();
    const [whole,broken]=props;
    const active=broken.shown?broken:whole,trial=whole.kind==='amphora';
    const meshes=copies.group.children.filter(o=>o.userData.prop===active.kind);
    const s={index:r.i,label:'step-'+step,step,clock:r.clock,draw,frames,props,parts:[]};
    for(const m of meshes){
      const a=m.geometry.attributes;
      s.parts.push({name:m.userData.part,count:m.count,cast:m.castShadow,receive:m.receiveShadow,
        vertices:a.position.count,xyz:await digest(a.position.array),normal:await digest(a.normal.array),
        uv:await digest(a.uv.array),positionVersion:a.position.version,
        air:trial?['Xp','Xn','Yp','Yn','Zp','Zn'].map(k=>[...a['copyAir'+k].array]):null});
    }
    function save(mode,f,p,draws){
      const a=f.state;
      for(const v of [a,p.state])check(v.step===r.clock&&v.counts.pictures===a.counts.pictures&&
        v.game.steps===step&&v.phase===r.phase&&v.views===2&&v.words.prompt===r.prompt,'time moved '+mode);
      check(draws.error===0&&draws.canvas>0&&!draws.skipped&&!draws.omit,'incomplete eyes '+mode);
      const copy=key.get(f.url)??null;
      frames.push({mode,frame:a.counts.pictures,gl:p.eyes,draws,copy,url:copy?null:f.url});
      if(!copy)key.set(f.url,mode);
    }
    save('live',live,probe,r.draws);
    check(r.count===live.state.counts.pictures,'not the original display');
    if(r.phase==='night'&&r.night===1){
      check(whole.shown!==broken.shown&&meshes.length>0,'one active copy');
      const take=async mode=>{
        counter.begin(false);
        const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
        save(mode,f,p,counter.read());return f.url;
      };
      const first=await take('held');
      if(step<=11615){
        const initial=JSON.stringify(copies.list());
        try{
          check(copies.show(active.code,false)&&!copies.at(active.code).shown,'omit N22 only');
          await take('empty');
          if(trial&&step===11528&&broken.shown){
            // The intact surface at precisely the same pose, not a
            // neighbouring frame on which the head may have moved.
            try{
              check(copies.show(whole.code,true),'intact reference');
              await take('intact');
            }finally{copies.show(whole.code,false);}
          }
        }finally{copies.show(active.code,true);}
        if(trial){
          const old=meshes.map(m=>m.castShadow);
          check(meshes.every(m=>m.count===1),'would affect another jar');
          try{
            for(const m of meshes)m.castShadow=false;
            await take('noCast');
          }finally{meshes.forEach((m,i)=>{m.castShadow=old[i];});}
        }
        check(JSON.stringify(copies.list())===initial,'copy not restored');
      }
      check(first===await take('again'),'restore failed '+step);
    }
    check(stamp===JSON.stringify(G.night()),'night changed');
    return s;
  };
}

export function schedule(mode){
  ok(order.includes(mode));
  const lookBack=mode==='turn',q=route(lookBack?'slow':mode);
  const src=lookBack?turn(contact):q,rows=[...(src.rows??q.payload.rows)];
  eq([src.commands,hash(rows)],[lookBack?glance:q.commands,src.commands]);
  const timeline=src.timeline.map(({k,label},i)=>({k,label,i}));
  const prefix=rows.length;
  const marks=lookBack?[...look,q.request,q.hidden,q.end]:
    mode==='slow'?[11519,11527,11528,11535,11546,11555,11585,11615,q.end]:
    [11519,11535,11537,11551,11573,11590,q.end];
  const ages=[],extra=[];
  if(lookBack){
    const still=rows.at(-1);
    for(const side of ['left','right']){
      eq(still[side].axes.slice(2),[0,0]);ok(still[side].buttons.every(x=>!x));
    }
    // Continue in the sarcophagus to the natural end, then use the
    // ordinary title trigger. Don't shorten the night for a reset test.
    let k=timeline.at(-1).k;
    eq(k,q.end);
    while(k<dawn){
      const n=k===dawn-1?1:Math.min(hz,dawn-1-k);
      rows.push({...still,n});k+=n;timeline.push({k,label:'wait',i:timeline.length});
    }
    marks.push(dawn);
    for(let at=hz;at<report;at+=hz)ages.push(at);
    ages.push(report,report+ready,report+ready,report+ready+per);
    for(const [i,age] of ages.entries()){
      const v=structuredClone(still);v.n=age-(ages[i-1]??0);
      if(i===ages.length-2)v.left.buttons[0]=1;
      extra.push(v);
    }
  }
  let clock=-hz;
  for(const [i,row] of rows.entries()){
    clock+=row.n;eq(timeline[i].k,clock);ok(row.n>=0&&row.n<=hz);
  }
  const query=q.query;
  eq(query,{mode:'live',tier:'quest',seed:1,xrlight:'right',sound:0});
  const p=record({rows,timeline,query,watchRail:true},mode,marks,true,false,false,{eye:640},meter);
  eq(p.rows,rows);
  let code=p.code;
  function once(a,b){eq(code.split(a).length,2,a);code=code.replace(a,()=>b);}
  once('first.seed===666','first.seed===1');
  once('sounds,events,witness,','sounds,events,witness,ceramics:s.body.makers.slice(21,23).map(m=>[m.i,m.code,m.broken,m.moved,n.nmDone[m.i]]),');
  once('log.push(r);',`if(i===null)r.i=log.length;
    Object.assign(r,{night:a.night,seed:a.seed,started:t.counts.started,
      pottery:a.player?G.things().makers.slice(21,23):null});
    log.push(r);`);
  if(lookBack){
    once('"after":[]','"after":'+JSON.stringify(extra));
    once('const live=liveAt.has(i);','const live=i===null?log.length>=rows.length+after.length-2:liveAt.has(i);');
    once('if(ended||!active||marks.includes(b.steps)){','if(live){');
    once('r.clock-interruption.clock+interruption.catch.steps','r.clock-interruption.clock');
    once('let first=null,stop=null,','const nextBeats=[];let first=null,stop=null,');
    once('beats.push(structuredClone(','(interruption?nextBeats:beats).push(structuredClone(');
    once('shots.push(await inspect(r,t,b.steps,f,p,draw));',`const view=await inspect(r,t,b.steps,f,p,draw);
      if(!active)view.age=r.clock-interruption.clock;
      shots.push(view);`);
    const a=code.indexOf("      check(interruption.phase==='caught'"),b=code.indexOf('\n    }\n  }catch(e)',a);
    ok(a>0&&b>a);
    code=code.slice(0,a)+`      check(interruption.phase==='dawn'&&interruption.step===${dawn},'wrong ending');
      for(const row of after){apply(row);await frame(row.n,null);}
      check(t.phase==='night'&&G.night().night===2&&G.night().seed===2,'missing new night');`+code.slice(b);
    once('return {device:H.name,before,first,log,beats,shots,','return {device:H.name,before,first,log,beats,nextBeats,shots,');
  }
  ok(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  return {...p,prefix,original:src.commands,extra,ages,marks:lookBack?[...marks,0,per]:marks,
    commands:hash([...rows,...extra]),program:sha(code),code};
}
export function plans(){
  eq(JSON.parse(read('config/showcase.json')).look.bake.level,3);
  for(const m of modes)eq(route(m).commands,hash(route(m).payload.rows));
  return order.map(mode=>{
    const p=schedule(mode);
    eq(hash(p.rows.slice(0,p.prefix)),p.original);
    return {mode,prefix:p.prefix,rows:p.rows.length,extra:p.extra.length,marks:p.marks,
      original:p.original,commands:p.commands,program:p.program};
  });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=plans();console.log('Tapes',JSON.stringify(result));console.log('Seal',hash(result));
}
