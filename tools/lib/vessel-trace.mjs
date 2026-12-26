// R710: record what the night writes after every draw preparation.
// node tools/lib/vessel-trace.mjs [candidate root] [old|new]
// Compare the controller trace and *effective* instance data after load,
// including any carry, flight or break before the Antiquities encounter.
import ok from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {Matrix4,Vector3} from 'three';
import {follow} from './dock-handoff.mjs';
import {pullPlan} from './amphora-inputs.mjs';
import {hash,hz,per} from './listener-walk.mjs';
import {models,inspect,placement,decode} from './vessel-check.mjs';
import {fixture} from './vessel-load.mjs';

const eq=ok.deepStrictEqual;
const file=fileURLToPath(import.meta.url);
const cases=[['slow',201],['soft',201],['fast',201],['fast',204],['fast',205]];
const near=(x,y)=>ok(Math.abs(x-y)<5e-6,[x,y].join(' vs '));

function record(instrument,p){
  const frames=[],changes=[],poses=new Map(),last=new Map();
  const mat=new Matrix4(),point=new Vector3();
  const session=follow(instrument((body,g,slots,api)=>{
    const step=body.state.steps;
    const sample=slots.map(({code,k,kind,both})=>{
      const c=api.copyAt(code),m=both[0];
      const tag=code.split('/')[0],i=body.makers.findIndex(b=>b.code===tag);
      const state=g.drawn(i),mesh=c.shown;
      m.getMatrixAt(k,mat);
      eq(Math.abs(mat.determinant())>.5,mesh);
      for(const item of both){
        eq(item.instanceMatrix,m.instanceMatrix);
        if(mesh)ok(item.visible);
      }
      if(mesh){
        c.at.forEach((v,j)=>near(v,mat.elements[12+j]));
        if(last.get(tag)!==state){
          changes.push({step,tag,state,at:c.at});last.set(tag,state);
        }
        if(tag==='N22'&&!poses.has(code)){
          const bounds=both.map(item=>{
            const a=item.geometry.attributes.position;
            let count=0;
            for(let j=0;j<a.count;j++)
              if(item.boundingSphere.containsPoint(point.fromBufferAttribute(a,j).applyMatrix4(mat)))count++;
            eq(count,a.count);
            return [item.userData.part,count];
          });
          poses.set(code,{kind,at:c.at,mat:mat.toArray(),pieces:g.pieces(i),bounds});
        }
      }
      return [code,c.shown,state,mat.toArray()];
    });
    frames.push([step,hash(sample)]);
  }),p.rows);
  eq(session.commands,p.commands);
  const after=session.beats.filter(b=>b.step>=p.north);
  const hits=after.filter(b=>b.input.bumps.length);
  const events=after.flatMap(b=>b.events.map(e=>[b.step,b.witness.t,e.type,e.who??e.what??null]));
  const knocks=hits.map(b=>[b.step,b.input.bumps,b.witness.sound.filter(n=>n.loud).map(n=>n.r),
    b.sounds.filter(q=>['knocked','hunt starts'].includes(q.what)).map(q=>q.what)]);
  const hide=session.phases.find(b=>b[0]>=p.door&&b[2]==='hidden'&&b[3]===16);
  const seen=changes.filter(r=>r.step>0);
  const outcome={id:p.id,mm:p.mm,frames:frames.length,steps:session.end[0],
    switches:seen,events,knocks,throws:after.flatMap(b=>b.input.throws),hide:hide?.[1]??null,
    end:session.end,commands:p.commands,track:session.track,matrices:hash(frames),simulation:hash(session)};
  return {outcome,poses:Object.fromEntries(poses)};
}

export async function collect(root,revised){
  const {instrument}=await fixture(root,revised);
  return cases.map(([id,mm])=>record(instrument,pullPlan(id,mm)));
}

// Independent processes: the production reader caches the registry as an
// ES module and keeps a single set of instances. Never mutate either.
function source(root,mode){
  const out=execFileSync(process.execPath,[file,root,mode],{encoding:'utf8',stdio:['ignore','pipe','inherit']});
  const lines=out.split('\n').filter(l=>l.startsWith('Trace '));
  eq(lines.length,cases.length);return lines.map(s=>JSON.parse(s.slice(6)));
}
export async function compare(root){
  const before=source(root,'old'),after=source(root,'new');
  const rows=after.map(r=>r.outcome),observed={};
  eq(rows,before.map(r=>r.outcome));
  const {registry}=await import('./vessel-check.mjs');
  const index=registry(root);
  for(const [i,{outcome:r,poses}] of after.entries()){
    const noisy=r.id!=='soft',old=before[i].poses;
    const first=r.switches.filter(s=>s.tag==='N22');
    eq(first.map(s=>[s.step,s.state]),noisy?[[11528,'broken']]:[]);
    eq(r.throws,[]);
    eq(r.knocks,noisy?[[11535,[21],[40],['knocked','hunt starts']]]:[]);
    eq(r.events.filter(e=>e[2]==='hunt'),noisy?[[11535,192.25,'hunt','listener']]:[]);
    eq(r.hide,[199.75,200.25,null,null,197.25][i]);
    eq(r.end[2],r.hide===null?'free':'hidden');
    eq(Object.keys(poses),noisy?['N22','N22/broken']:['N22']);
    for(const [code,x] of Object.entries(poses)){
      const broken=code.endsWith('/broken'),id=models[+broken];
      eq([x.kind,old[code].kind],[id,broken?'shatter_broken':'shatter']);
      eq(x.pieces,broken?{as:'shape',at:[44.2,0,19.3]}:null);
      eq(x.mat,old[code].mat);
      x.mat.forEach((n,j)=>near(n,placement(broken).elements[j]));
      if(!observed[id]){
        const scene=await decode(root,index[id]);
        observed[id]={...inspect(scene,index[id],id,new Matrix4().fromArray(x.mat)),bounds:x.bounds};
      }
    }
    console.log('Equal',JSON.stringify(r));
  }
  console.log('At pose',JSON.stringify(observed));
  const frames=rows.reduce((s,r)=>s+r.frames,0);
  console.log('Trace pair',hash(rows),frames,'updates',frames*18,'slots inspected per version',hz,'Hz',per,'steps per rule');
  return {rows,observed};
}
if(process.argv[1]&&resolve(process.argv[1])===file){
  const [root='.',mode,...rest]=process.argv.slice(2);eq(rest,[]);
  if(mode){
    ok(['old','new'].includes(mode));
    for(const x of await collect(resolve(root),mode==='new'))console.log('Trace',JSON.stringify(x));
  }else await compare(resolve(root));
}
