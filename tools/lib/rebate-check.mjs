// R789. Compare independent controller runs with and without the eye
// reader. Supply stdout of baffle-check, rebate-sight controls and all
// six rebate-sight catches (brush/dash × left 200 or either hand 201).
// node tools/lib/rebate-check.mjs [log ...]    (default: stdin)
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {pulls,selected} from './rebate-sight.mjs';
import {board,liners,last,swing} from './rebate-stall.mjs';

const eq=assert.deepStrictEqual,keys=['brush','wide','quiet','dash'];
const hex=s=>assert(/^[0-9a-f]{64}$/.test(s));
const round=v=>Number(v.toFixed(7));
export function verify(logs){
  const lines=logs.flatMap(s=>s.trimEnd().split(/\r?\n/));
  const find=start=>lines.filter(s=>s.startsWith(start+' ')).map(s=>s.slice(start.length+1));
  function signed(k){
    return find(k).map(line=>{
      const record=JSON.parse(line.slice(65));eq(hash(record),line.slice(0,64));return record;
    });
  }
  const tests=signed('Matrix'),controls=signed('Control'),catches=signed('Result');
  eq([tests.length,controls.length,catches.length],[4,18,6]);
  const runs=new Map(),rows=find('Pull');
  eq(rows.length,24);
  for(const {key,check,hand,travel} of controls){
    eq([check.hand,check.travel,check.loss],[hand,travel,false]);
    runs.set([key,travel,hand].join(' '),check);
  }
  for(const {key,result,hand,travel} of catches){
    eq([result.hand,result.travel,result.loss],[hand,travel,true]);
    runs.set([key,travel,hand].join(' '),result);
  }
  eq(runs.size,24);
  let steps=0;
  const route=[];
  for(const key of keys){
    const matrix=tests.find(a=>a.key===key),noisy=key==='brush'||key==='dash';
    const six=[];
    for(const travel of [199,200,201])for(const hand of ['left','right']){
      const name=[key,travel,hand].join(' '),test=runs.get(name);
      assert(test,name);const {raw,stop,used,loss,hidden,match,game,inputs,path}=test;
      [game,inputs,path].forEach(hex);
      const entry=travel===201||travel===200&&hand==='left';
      eq([used,loss,hidden,match],[entry,entry&&noisy,entry&&!noisy,travel!==200||hand==='left']);
      eq(find('Pull '+name),[[raw,stop,used,loss,hidden,match,game].join(' ')]);
      if(travel===200)eq(raw,hand==='left'?200.0000191:199.9999595);
      eq([test.bump,test.hunt],[matrix.ear.bump,matrix.ear.hunt]);
      six.push(test);
    }
    // The original run hashed each complete controller result, including
    // the night, motion, outcome, title, controller tape and every event.
    eq(hash(six),matrix.results,key);
    eq([matrix.nights,matrix.caught,matrix.hidden,matrix.match],[6,noisy?3:0,noisy?0:3,5]);
    eq(matrix.events.at(-1),noisy?[3315,'caught','listener']:[3375,'hide','H23']);
    eq([matrix.ear.bump,matrix.ear.hunt,matrix.ear.redirect],
      [noisy?3180:null,key==='dash'?3165:noisy?3180:null,key==='dash']);
    eq(matrix.enter.t,3315/hz);
    steps+=matrix.steps;
    route.push({key,original:hash(matrix),matched:hash(six),last:matrix.events.at(-1)});
  }
  eq(steps,93084);
  let frames=0,ticks=0;
  for(const c of controls){
    hex(c.off);hex(c.views);frames+=c.frames;ticks+=c.ticks;
    eq(c.frames,c.check.hidden?6:3);
    if(c.check.hidden){
      const grip=c.hand==='left'?[7542,8530]:[8530,7542];
      eq(c.first,grip.map(x=>[195200,x]));
    }else eq(c.first,null);
  }
  eq(find('Controls'),[[hash(controls),controls.length,frames,ticks].join(' ')]);
  eq([controls.filter(c=>c.check.hidden).length,frames,ticks],[6,72,6606]);
  const samples=[],summary=[];
  eq(find('Pose').length,6*selected.length);
  for(const key of ['brush','dash']){
    let ref;
    for(const [hand,travel] of pulls){
      const run=catches.find(c=>c.key===key&&c.hand===hand&&c.travel===travel);
      assert(run);
      const {mesh,matched,poses,cadence,count,both,contact,crossed,rays}=run;
      [matched,poses,cadence,run.seal,mesh.selection].forEach(hex);
      eq([count,run.resets,run.title,both.length],[104,[85,179],['title',3316],2]);
      eq(mesh,catches[0].mesh);
      eq(mesh.faces.map(a=>a[1]),[290,32,8,2,2,2,2]);
      eq(mesh.probe.map(a=>a[0]),liners);
      const same={matched,poses,cadence,path:run.result.path};
      if(ref)eq(same,ref);else ref=same;
      const marks=find(['Pose',key,hand,travel].join(' ')).map(s=>{
        const [json,seal]=s.split(' ');hex(seal);
        const [age,k,fade,degrees,stock,trial]=JSON.parse(json);
        eq(k,3316+Math.min(age,0));
        eq(degrees,round(swing(age)*180/Math.PI));
        if(age>=0)eq(fade,round(Math.max(0,(last-age)/18)));
        if(age<=0)eq(stock,trial);
        if(age===last)eq(both.map(v=>v.first),stock.map((v,e)=>[v,trial[e]]));
        if(age===84)eq(both.map(v=>v.end),stock.map((v,e)=>[v,trial[e]]));
        return {age,k,fade,degrees,stock,trial,seal};
      });
      eq(marks.map(r=>r.age),selected);
      samples.push({key,hand,travel,marks});
      for(const e of both){
        for(const k of ['blockedBefore','blockedAfter','improved','worse','hands','empty'])
          assert(Number.isInteger(e[k])&&e[k]>=0&&e[k]<=68);
        assert(e.low<=e.high&&e.improved+e.worse<=68);
        eq(e.low>0,e.improved===68);eq(e.high<0,e.worse===68);
      }
      const seen=contact.seen;
      eq(Object.keys(seen),Object.keys(contact.intervals));
      for(const [piece,ranges] of Object.entries(contact.intervals)){
        eq(seen[piece].t,ranges[0][0]);let end=-21;
        for(const [a,b] of ranges){assert(a>end+1&&a<=b&&b<85);end=b;}
        const held=ranges.filter(([,b])=>b>=last).map(([a,b])=>[Math.max(last,a),b]);
        eq(crossed[piece]??[],held);
      }
      const intervals=contact.intervals;
      // A better silhouette is not a collision pass. Keep physical cuts,
      // opaque head loss and hand occlusion as independent observations.
      const walk=key==='brush',left=hand==='left';
      eq(run.firstOver,walk?[4,4]:[6,6]);
      eq(run.faded,walk?[[5,6,7,8,9],[5,6,7,8,9]]:[[],[]]);
      for(const e of both)eq([e.blockedBefore,e.blockedAfter,e.improved,e.worse,e.empty],[68,0,68,0,0]);
      eq(both.map(e=>e.hands),walk?(left?[5,5]:[4,3]):(left?[1,3]:[3,1]));
      eq(intervals['head/installed'],[[walk?6:14,84]]);
      for(const [place,a,b] of [['rest_wood',5,8],['H23 west',5,6],['swing',6,9],[board,6,9]])
        eq(intervals['head/'+place]??[],walk?[[a,b]]:[]);
      for(const name of ['head/installed','ear0/swing','ear0/'+board,'front0/rest_wood','front1/rest_wood','body/rest_floor'])
        eq(crossed[name],[[last,84]]);
      for(const name of ['body/swing','body/'+board,'body/rest_wood'])eq(crossed[name],[[walk?18:17,84]]);
      for(const part of ['hand: left','hand: right','torch']){
        eq(crossed[part+'/installed'],[[last,84]]);
        for(const place of ['swing',board,'rest_wood',...liners])eq(crossed[part+'/'+place],undefined);
      }
      eq(intervals['hand: left/'+board],[[0,left?2:5]]);
      eq(intervals['torch/'+board],[[0,left?4:1]]);
      eq(intervals['hand: right/swing']??[],left?[[1,2]]:[]);
      const first=both.map(e=>e.first),counts=both.map(e=>[
        e.blockedBefore,e.blockedAfter,e.improved,e.worse,e.empty,e.hands,e.low,e.high]);
      const hits=Object.fromEntries(Object.entries(intervals).filter(([s])=>
        s.startsWith('head/')||s.startsWith('hand:')||s.startsWith('torch/')||s.startsWith('ear0/swing')||
        s.startsWith('body/swing')||s.endsWith('/rest_floor')||s.endsWith('/rest_wood')));
      summary.push({key,hand,travel,record:hash(run),matched,poses,cadence,first,counts,rays,
        faded:run.faded,firstOver:run.firstOver,hits,held:hash(crossed)});
    }
  }
  const report={route,steps,frames,ticks,controls:hash(controls),samples:hash(samples),mesh:hash(catches[0].mesh),
    observations:catches.reduce((s,c)=>s+c.count,0),rays:catches.reduce((s,c)=>s+c.rays,0),summary};
  return {report,samples,catches,controls};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const files=process.argv.slice(2);
  const {report}=verify((files.length?files:[0]).map(f=>readFileSync(f,'utf8')));
  console.log('Compared',hash(report),JSON.stringify(report));
}
