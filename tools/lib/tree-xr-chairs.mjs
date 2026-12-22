// R562. From the title to the recorder alarm via the wheel and the reset
// keys. Test one obstacle, not different starts. No placement or game writes.
// node tools/lib/tree-xr-chairs.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {map,hz,hash,rules} from './listener-walk.mjs';
import {onwardToPanel,mount} from './tree-xr-armour.mjs';
import {device} from './tree-xr-device.mjs';
import {run} from './tree-xr-replay.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const fast='f5ca1c3658489dc43269daaf6e1267cc490bf600dcc0096d312a5232958b30e0';
const walk='5fba2b76194c98b27c4d5785981db532b5f7bdb142d5c901b0930ee87dc12acf';
// Signed step counts from the night builder. Alternate left-stick X, Y.
// First walk back from J6 to the repaired wheel, then head to the office.
const home=[-171,90,-3,6,-6,3,-36,216,3,6,6,3,45,81,-3,6,-6,3,-12,36,
  -3,6,-6,3,-126,72,-3,6,-6,3,-135,132];
const office=[-87,-147,-3,-6,-6,-3,-54,-120,-3,-6,-6,-3,-102,-15,-3,-6,-6,-3,
  -129,-57,3,-6,6,-3,48,-42,3,-6,6,-3,36,-249,-3,-6,-6,-3,-69,-192,
  3,-6,6,-3,54,-42,3,-6,6,-144,3,-6,6,-3,24,12];
const modes=['walk','equal','ease'];
eq([hz,rules.player.walk,rules.player.sneak],[60,2,1]);
const recorder=map.jobs.find(j=>j.code==='J11');
eq([recorder.room,recorder.secs],['office',8]);
export function onwardToOffice(mode){
  assert(modes.includes(mode));
  const p=onwardToPanel('fast'),{rows,timeline,labels}=p,rest=rows[281];
  let k=timeline.at(-1).k;
  eq([rows.length,p.commands,k,rest.head,rest.left.pos],[530,fast,19687,rows.at(-1).head,rows.at(-1).left.pos]);
  function send(n,label,{x=0,y=0,turn=0,tablet=false}={}){
    assert(Number.isSafeInteger(n)&&n>0&&!Object.hasOwn(labels,label),label);
    while(n){
      const q=structuredClone(rest);q.n=Math.min(n,hz);
      q.left.axes.splice(2,2,x,y);q.right.axes[2]=turn;q.left.buttons[4]=+tablet;
      k+=q.n;n-=q.n;timeline.push({i:rows.length,k,label:n?'':label});rows.push(q);
    }
    labels[label]=k;
  }
  function leg(list,i,n,label,slow=false){
    const a=Math.sign(list[i])*(slow?.5:1);
    send(n*(slow?2:1),label,i%2?{y:a}:{x:a});
  }
  send(13,'wait-at-j6');send(1,'pad-up',{tablet:true});send(120,'read-pad');
  send(1,'pad-down',{tablet:true});send(60,'face-south',{turn:-1});send(29,'breath-2');
  home.forEach((v,i)=>leg(home,i,Math.abs(v),'way'+(i+1)));
  send(6,'stop-at-wheel');send(13041,'cover-at-wheel');eq(k,34200);
  send(1,'pad2-up',{tablet:true});send(120,'read-pad2');send(1,'pad2-down',{tablet:true});send(29,'breath-3');
  // N13: start easing 0.95 m west of the stack. Keep the original
  // packets for the reference. For the time control, wait here instead.
  const slow=mode==='ease';
  const width=6+office.slice(13,18).reduce((n,v)=>n+Math.abs(v),0)+36;
  eq(width,75);
  for(const [i,v] of office.entries()){
    const name='to'+(i+1);
    if(mode!=='walk'&&i===12){
      leg(office,i,Math.abs(v)-6,'before-chairs');
      if(!slow)send(width,'match-clock');
      leg(office,i,6,name,slow);
    }else if(mode!=='walk'&&i===18){
      leg(office,i,36,'past-chairs',slow);
      leg(office,i,Math.abs(v)-36,name);
    }else leg(office,i,Math.abs(v),name,slow&&i>12&&i<18);
  }
  send(6,'stop-at-third');send(120,'face-third',{turn:1});send(900,'hold-at-third');
  const commands=hash(rows);eq(hash(rows.slice(0,530)),fast);
  if(mode==='walk')eq([rows.length,commands],[896,walk]);
  else eq([labels['before-chairs'],labels['past-chairs']],[34891,35041]);
  return {...p,commands,mode};
}

export async function approach(api,plan){
  const parts=await mount(api);
  const wrapped={...device(api,'left'),makeFix(args){
    args.scene.add(parts);
    return api.makeFix(args);
  }};
  const ref=run(wrapped,plan),{summary:s,events,beats,frames,steps}=ref;
  const find=label=>frames.find(q=>q.label===label&&plan.labels[label]===q.k);
  const post=events.filter(e=>e.step>34200),last=frames.at(-1);
  const marks=Object.fromEntries(['stop-at-wheel','cover-at-wheel','read-pad2','breath-3',
    'before-chairs','past-chairs','stop-at-third','face-third','hold-at-third'].flatMap(label=>{
      const a=find(label);return a?[[label,[a.k,a.t,round(a.x),round(a.z),a.pace,a.tablet,a.focus??'',a.prompt]]]:[];
    }));
  eq(events.filter(e=>e.type==='break').map(q=>[q.t,q.job]),[[26,'J4'],[294.5,'J6'],[533.25,'J11']]);
  eq(beats.at(-1).jobs,[['J4',131.75],['J6',324.5],['J11',-1]]);
  eq([find('read-pad2').tablet,find('breath-3').tablet],[true,false]);
  const call=beats.filter(b=>b.step>34200&&b.sounds.some(x=>x.what==='knocked'&&x.thing==='N13'));
  const prefix=[hash(steps.slice(0,34891)),hash(beats.filter(b=>b.step<34891))];
  const contact=post.filter(e=>e.type==='bump'&&e.what==='N13').map(e=>e.t);
  eq(call.map(b=>b.t),contact);
  const route=steps.slice(34891,35041).map(a=>[round(a[0]),round(a[1]),a[4]]);
  const out={mode:plan.mode,commands:plan.commands,packets:plan.rows.length,body:s.body,rules:s.rules,
    prefix,marks,post,contact,noise:call.map(c=>[c.t,c.mode,c.heard]),steps:s.steps,t:s.t,
    result:s.result?[s.result.caughtBy,s.result.catchWhile,s.result.catchMode]:null,
    end:[round(last.x),round(last.z),last.focus??'',last.prompt],
    crossing:[...new Set(route.map(a=>a[2]))],path:hash(route)};
  return {ref,out,route};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),out=[],paths=[];
  for(const mode of modes){
    const q=await approach(api,onwardToOffice(mode));
    console.log(JSON.stringify(q.out));
    if(out.length)eq(q.out.prefix,out[0].prefix);
    out.push(q.out);paths.push(q.route);
  }
  const [a,b,c]=out;
  eq([a.body,a.rules],['f5bb9e134158a760dd1964a258a3af0954c57471200cd1583f6ef8cc4104fe3e',
    '4dc092d733c11539c7049005caffcbb787a577f4d140ca631e04264d84a98926']);
  eq([a.contact,a.t,a.result],[[581.75],583.25,['listener','travel','search']]);
  eq(b.contact,[583]);eq(c.contact,[]);
  eq([b.crossing,c.crossing],[['still','walk'],['sneak']]);
  const xy=a=>a.slice(0,2);
  eq(paths[1].slice(75).map(xy),paths[2].filter((_,i)=>i%2).map(xy));
  console.log('Verified chair crossings',hash(out));
}
