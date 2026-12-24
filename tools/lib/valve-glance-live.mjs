// R645. The title-to-valve recording is the player view. Every omission
// is a separate diagnostic redraw AFTER that step, never a game input.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {wheel,lobby} from './valve-glance-route.mjs';
import {observer} from './tree-xr-valve-live.mjs';
import {canvasCounter} from './court-xr-live.mjs';
import {install,probeCode} from './tablet-motion-observer.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
export {driver};
export const init=';('+install.toString()+')();';
const eq=assert.deepStrictEqual;
const approach={side:true,delay:0,glance:267,right:124,tilt:-14,finish:333};
// Include the last word placement before the tablet opens. The edge of
// its transparent rectangle isn't necessarily the edge of the letters.
const use=[6984,6987,7053,7056,7137,7164,7167,7197,7203,7206,7212,7227,7242,7257,7272,7287,7290];
const notice=[440,441,443,467,488,524,534,...Array.from({length:17},(_,i)=>535+i),565,590,591];
export const routes={
  probe:['rail',[440]],rail:['rail',notice],closed:['closed',notice],
  shelf:[{delay:600,finish:180,glance:300,up:true},[7737]],
  shelfLook:[{delay:600,finish:180,glance:180,right:109,up:true},[7737]],
  short:[{delay:450,glance:345,up:true},[7587,7719,7737,7752]],
  angled:[{...approach,delay:450,finish:360,glance:336,up:true},[7752,7767]],
  left:[approach,use],tablet:[{...approach,up:true},use],
  right:[{...approach,hand:'right'},use],swap:[{...approach,hand:'right',up:true},use],
  beam:[{...approach,light:true,up:true},[7137,7212,7242,7272,7290]],
  catch:[{...approach,light:true,up:true,finish:336},[7290,7291]],
};

// In-page code. Touch the layer bit of the indicated object only for a
// held draw. All eyes, poses, textures and feedback from the night are
// left alone. Record the *actual* lamp matrix including its thickness.
function meter(X,G,check,ranges,counter,eye,rail){
  const find=name=>{
    const a=[...window.__motionScenes].map(s=>s.getObjectByName(name)).filter(Boolean);
    check(a.length===1,'expected one '+name+' found '+a.length);return a[0];
  };
  const board=find('xr words prompt'),tablet=find('xr tablet holder').getObjectByName('tablet');
  const wheel=rail?null:find('valve_wheel@J4'),boxes=find('night things: boxes');
  const c=boxes.matrixWorld.clone(),p=boxes.position.clone();
  function tell(){
    const found=[];
    for(let j=0;j<boxes.count;j++){
      boxes.getMatrixAt(j,c);c.premultiply(boxes.matrixWorld);p.setFromMatrixPosition(c);
      if(Math.hypot(p.x-16.4,p.y-1.53,p.z-.32)<.012)
        found.push({j,at:p.toArray(),matrix:c.toArray(),colour:boxes.instanceColor.array.slice(3*j,3*j+3).join(',')});
    }
    check(found.length===1,'valve light count '+found.length);
    return found[0];
  }
  function mask(q,undo){
    q.traverse(m=>{
      const old=m.layers.mask;undo.push(()=>{m.layers.mask=old;});m.layers.set(31);
    });
  }
  return async function read(r,t,step,live,probe,draw){
    const stamp=JSON.stringify(G.night()),frames=[],key=new Map();
    const s={index:r.i,label:'step-'+step,step,clock:r.clock,draw,frames,
      head:rail?null:X.headIn(2,eye,eye)?.map(ranges)??null,
      lamp:rail?null:tell(),wheel:wheel?.matrixWorld.toArray()??null};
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
    check(r.count===live.state.counts.pictures,'not a moving frame');
    if(t.phase==='night'){
      const list=['held'];
      if(!rail)list.push('enemy','rim');
      if(draw.board){
        list.push('bare');
        if(!rail)list.push('bareEnemy','bareRim');
      }
      if(draw.drawn){
        list.push('clear');
        if(!rail)list.push('clearEnemy','clearRim');
        if(rail&&draw.board)list.push('noTablet');
      }
      list.push('again');
      let first;
      for(const mode of list){
        const undo=[];
        try{
          if(mode.startsWith('bare')||mode.startsWith('clear'))mask(board,undo);
          if(mode.startsWith('clear')||mode==='noTablet')mask(tablet,undo);
          if(/rim$/i.test(mode))mask(wheel,undo);
          if(/enemy$/i.test(mode)){
            const k=X.leaveOut(2,true);
            undo.push(()=>check(X.leaveOut(2,false)===k,'restore enemy'));
            check(k>0,'missing rig');s.parts=k;
          }
          counter.begin(false);
          const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
          save(mode,f,p,counter.read());
          if(mode==='held')first=f.url;
          if(mode==='again')check(first===f.url,'restore failed '+step);
        }finally{for(const restore of undo.reverse())restore();}
      }
    }
    check(stamp===JSON.stringify(G.night()),'night changed');
    return s;
  };
}

// Keep the original 13 programs byte-for-byte reproducible. R648 adds
// four matched pairs. Right and left name the cut edge, not the hand.
export const sides=['edgeRight','edgeLeft','dryRight','dryLeft'];
export const earlier=m=>'old'+m[0].toUpperCase()+m.slice(1);
const turns=[...sides,...sides.map(earlier)];
const samples=[440,441,443,497,500,503,506,509,512,515,518,524,534,535,
  539,543,547,551,557,563,569,571,572,573,579,585,591,721,722];
export function schedule(mode,options={}){
  const back=mode==='return';
  const paired=turns.includes(mode);
  assert(back||paired||Object.hasOwn(routes,mode),mode);
  const [spec,keys]=paired?[/dry/i.test(mode)?'closed':'rail',samples]:
    back?['rail',[535,539,543,547,551,557,563,569,571,572,573,579,591,721,722]]:routes[mode];
  const rail=typeof spec==='string';
  const p=rail?lobby('left',spec==='rail',back||paired,paired&&mode.endsWith('Left')?-1:1):wheel(spec);
  const marks=options.marks??keys;
  return record(p,mode,marks,rail,paired,mode==='catch'&&marks.at(-1)===7291,options);
}

// A second observer may reuse this recording envelope. Keep the earlier
// generated programs byte-identical, including the injection points.
export function record(p,mode,marks,rail,paired,caught,options,inspect=meter){
  const eye=options.eye??320,limit=marks.at(-1);
  const end=p.timeline.find(t=>t.k>=limit);assert(end);
  const rows=p.rows.slice(0,end.i+1),timeline=p.timeline.slice(0,end.i+1);
  const liveAt=timeline.filter(t=>marks.includes(t.k)||caught&&t===end).map(t=>t.i);
  eq(liveAt.map(i=>Math.min(limit,timeline[i].k)),marks);
  const payload={rows,marks,eye,handsAndFloor:true,after:[]},commands=hash(rows);
  let js=observer({...p,payload});
  function once(a,b){eq(js.split(a).length,2,a.slice(0,52));js=js.replace(a,()=>b);}
  const a=js.indexOf('  async function photograph('),b=js.indexOf('  // As in the game session',a);
  assert(b>a&&a>0);
  js=js.slice(0,a)+`
  const counter=(${canvasCounter.toString()})();
  const liveAt=new Set(${JSON.stringify(liveAt)});
  let actor,motion,inspect;
  `+js.slice(b);
  once('first=G.night();',`first=G.night();motion=${probeCode()};
    inspect=(${inspect.toString()})(X,G,check,ranges,counter,eye,${rail});`);
  if(p.watchRail&&p.chase){
    // R651: two additional, stopped comparisons for the grip itself.
    // Never move it or the glove. Only the live frame is a player view.
    once('counter.begin(false);',`if(/grip$/i.test(mode))mask(find('way edge'),undo);
        counter.begin(false);`);
    const edge=p.watchSheets?'H4':'H21';
    once("await take('again');",`if(r.edge?.code==='${edge}'&&r.edge.mode==='in'&&r.bar&&r.game.phase==='free'){
      await take('grip');
      if(draw.board)await take('bareGrip');
    }
    await take('again');`);
  }
  if(p.watchSheets){
    once('progress:n.jobs.map',`storageOpen:[n.hideOpen[2],n.hideOpen[3]],progress:n.jobs.map`);
    once('inner:w.inner,',`inner:w.inner,sheetGrip:w.grips.given.H4,`);
  }
  // Measure what the words would cover, including the flashlight model.
  // Operate on render layers only, with the board absent in both masks.
  // These extra draws never precede a player frame at that step.
  if(paired){
    once("list.push('bare');",`list.push('bare');
        if(r.prompt==='Cloakroom rail: rail empty'){
          list.push('bareHands','bareCast');
        }`);
    once('counter.begin(false);',`if(mode==='bareHands'){
            const groups=new Set();
            for(const scene of window.__motionScenes)scene.traverse(o=>{
              if(o.name==='xr hand')groups.add(o);
            });
            check(groups.size===2,'hand count '+groups.size);
            for(const group of groups)mask(group,undo);
            s.hands=groups.size;
          }
          if(mode==='bareCast'){
            s.rigs=[0,1,2].map(i=>{
              const n=X.leaveOut(i,true);
              undo.push(()=>check(X.leaveOut(i,false)===n,'restore rig '+i));
              check(n>0,'missing actor '+i);
              return n;
            });
          }
          counter.begin(false);`);
  }
  once('const b=s.body.state,n=s.night','actor=s.body.state;const b=s.body.state,n=s.night');
  once('X.hold(true,n||1);t=await X.after(n);',`
    const live=liveAt.has(i);
    counter.begin(!live&&i>=5);
    if(live)motion.arm('moving');
    X.hold(true,n||1);
    const [state,f,p]=await Promise.all([X.after(n),live&&X.picture('image/png'),live&&X.probe()]);
    t=state;
    const draw=live?motion.take(t):null;`);
  once('controls:sample(n),',`controls:sample(n),draws:counter.read(),said:screen.said,
      message:actor?[actor.said,actor.saidAbout,actor.saidUntil]:null,
      tell:a.player?G.things().tells?.find(q=>q.code==='J4'):null,`);
  once('await photograph(r,label);',`check(live,'unscheduled image '+label);
      shots.push(await inspect(r,t,b.steps,f,p,draw));`);
  // Keep a read-only copy of the actual prompt canvas for the T4 sweep.
  // The software smoke checks do not need or use an extra texture read.
  if(options.letters)once("save('live',live,probe,r.draws);",`
    save('live',live,probe,r.draws);
    if(draw.board){
      const canvas=board.material.map.image;
      s.letters={width:canvas.width,height:canvas.height,png:canvas.toDataURL('image/png')};
    }`);
  once("check(t.phase==='title','no return to title');","check(t.phase==='caught','expected one interruption');");
  once('return {device:H.name,before,first,log,beats,shots,interruption,stop,final:G.night()};',
    'return {device:H.name,before,first,log,beats,shots,interruption,stop,final:G.night(),cameras:stop?[]:await motion.finish()};');
  assert(!/\.(stand|put|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(js));
  new Function('return '+js);
  return {...p,mode,rail,paired,rows,timeline,marks,eye,caught,commands,code:js,program:sha(js),last:limit};
}

export function managed(mode){
  return schedule(mode,{letters:true,eye:mode==='beam'||mode==='catch'?640:320});
}
export function plans(paired=false){
  const cases={};
  for(const mode of [...Object.keys(routes),...paired?turns:[]]){
    const {query,eye,commands,code,program,marks,rows,last,caught}=managed(mode);
    eq([query.mode,query.tier,query.seed,query.sound],['live','quest',666,0]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
  }
  if(paired){
    for(const name of sides)eq(cases[name],cases[earlier(name)],name);
    eq(schedule('return').rows,schedule('edgeRight').rows);
    for(const name of sides){
      const p=schedule(name),up=name.startsWith('edge');
      eq(p.timeline.filter(({i})=>i>=5&&p.rows[i].left.buttons[0]).map(t=>t.k),[441,572]);
      eq(p.timeline.filter(({i})=>i>=5&&p.rows[i].left.buttons[4]).map(t=>t.k),up?[443,535]:[]);
      const rows=structuredClone(p.rows);
      for(const [i,row] of rows.entries())if(i>=5){
        row.left.buttons[4]=0;
        if(name.endsWith('Left')){
          for(const j of [4,5])row.head[j]=-row.head[j]||0;
        }
      }
      eq(rows,schedule('dryRight').rows);
    }
  }
  for(const [a,b] of [['left','tablet'],['right','swap'],['rail','closed']]){
    const x=schedule(a),y=schedule(b),n=x.rail?2:1;
    const strip=v=>v.rows.map(q=>{const z=structuredClone(q);z[v.hand].buttons[4]=0;return z;});
    eq(strip(x),strip(y));eq(x.marks,y.marks);
    eq(x.rows.filter((r,i)=>r[x.hand].buttons[4]!==y.rows[i][x.hand].buttons[4]).length,n);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const [name,q] of Object.entries(plans().cases))console.log(name,q.packets,q.marks.length,q.last,q.commands,q.program);
}
