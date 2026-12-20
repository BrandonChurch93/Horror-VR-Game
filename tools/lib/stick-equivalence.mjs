// R477: a good R472/R473 control, never the old fault witness. Use the
// recorded VR 261 visits as-is; do not copy, rename or recapture them.
// node tools/lib/stick-equivalence.mjs baseline
// node tools/lib/stick-equivalence.mjs write|read RUN OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {inspectBuild,heldReturn,stickReturn} from './comfort-release.mjs';
import {audit,hands,modes,key,readOne} from './held-audit.mjs';
import {observe as torch,rejectionTests} from './torch-check.mjs';
import {checkTitle} from './relay-title.mjs';
import {checkHide} from './relay-hide.mjs';
import {checkFallback} from './held-fallback.mjs';
import {replies} from './mist-check.mjs';
import {local,receipt} from './inset-saved.mjs';
import {sha,digest} from './locker-night.mjs';

const args=process.argv.slice(2),[op,run,out]=args,eq=assert.deepEqual;
const controlOnly=op==='baseline',w='out/work/';
if(controlOnly)eq(args,['baseline']);
else{
  assert(['write','read'].includes(op)&&/^\d+$/.test(run)&&args.length===3);
  local(out);assert(!['358','359','360','361'].includes(run));
}
const take=(name,pin)=>{
  const bytes=read(w+name+'.json');eq(sha(bytes),pin,name);return JSON.parse(bytes);
};
const previous=take('held358-261','904aa4df9271e7c0e28deeee228588b6136d12b261f9ee5ddcbf4421a6232365');
const other=take('release359','078e0a230c13c134252d25c4aac7cd0b403248dc38f71b705c4d741c80025050');
eq(previous.release,heldReturn);eq(other.games[1],heldReturn);
eq(other.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
assert(other.card.includes('SwiftShader'));
const baseline={dir:w+'trial358',prefix:w+'held358-261',release:heldReturn,tag:'261',run:'359'};
const sets=[baseline];
if(!controlOnly)sets.push({dir:w+'trial361',prefix:w+'held'+run+'-262',release:stickReturn,tag:'262',run});
const clean=x=>JSON.parse(JSON.stringify(x));
const shared=({requests,release})=>requests.filter(q=>q.key!==release.asset&&q.key!=='index.html')
  .map(q=>[q.key,q.hash,q.n,q.type]).sort(([a],[b])=>a.localeCompare(b));
const strip=({release,served,files,requests,...rest})=>rest;
const sessions=new Set(),pairs={},prior={},guards=[];

// The full release and both replies unique to it must have been verified
// before removing only their identities from a comparison. File layout may
// differ: the held and flashlight readers separately decode every RGB.
function visit(set,id,a,record,pixels,checks){
  const {release,pkg,stats,tag}=set;
  eq([a.version,a.card,a.device===other.iwer?a.device:a.iwer,a.release,a.served,a.errors],
    [other.version,other.card,other.iwer,release,release.js,[]],id+' build, renderer or errors');
  replies(a.requests,{release,m:{pkg}});
  eq(a.requests.length,record.requests);
  const rows=a.frames??a.rows,images=rows.filter(x=>x.raw);
  const rgb=pixels?images.length:0,signatures=pixels?0:images.length;
  if(pixels)for(const row of images)eq(sha(pixels(row)),row.raw);
  const sample={id,frames:rows.length,rgb,signatures,requests:a.requests.length,
    trace:digest(strip(a)),resources:digest(shared(a)),checks:digest(checks)};
  const session=record.session;
  assert(!sessions.has(session)&&/^[0-9a-f]{64}$/.test(session));sessions.add(session);
  if(set===baseline){
    prior[id]={a,pixels,sample};
    pairs[id]={...sample,control:session};
  }else{
    const first=prior[id];eq(sample,first.sample,id+' trace signature');
    eq(strip(a),strip(first.a),id+' display, actions, history or timing');
    eq(shared(a),shared(first.a),id+' served companions');
    if(pixels)for(const [i,f] of rows.entries()){
      if(f.raw)assert(pixels(f).equals(first.pixels(first.a.frames[i])),id+' '+f.tag+' RGB');
    }
    pairs[id].trial=session;
  }
  stats.sessions++;stats.frames+=rows.length;stats.requests+=a.requests.length;
  stats.rgb+=rgb;stats.signatures+=signatures;
  console.log(tag,id,session,rows.length,rgb,signatures);
}
const count={sessions:15,frames:452,requests:1815,rgb:128,signatures:14};
for(const set of sets){
  const {dir,prefix,release,tag}=set,control=set===baseline;
  set.stats={sessions:0,frames:0,requests:0,rgb:0,signatures:0};
  const held=await audit(dir,prefix);
  eq(held.release,release);eq(held.result,'corrected on these routes');
  eq(held.counts,previous.counts);eq(held.menus,previous.menus);
  if(control)receipt('read',w+'held358-261.json',held,'VR 261 held control');
  else receipt('read',prefix+'.json',held,'VR 262 held trial');
  const pkg=set.pkg=inspectBuild(dir);eq(pkg.summary.game,release.game);
  try{
    const files=pkg.list.filter(([name])=>!['index.html',release.asset].includes(name));
    eq(files.length,128);eq(digest(files),other.companions);
    for(const hand of hands)for(const mode of modes){
      const id=key(hand,mode),v=await readOne(pkg,prefix,hand,mode),row=held.records[id];
      eq(v.meta.session,row.session);
      const {dir:folder,game,session,...rest}=row;
      eq([folder,game],[v.meta.dir,release.game]);
      visit(set,'held-'+id,v.a,row,f=>v.rgb(f.tag),rest);
    }
    for(const hand of hands){
      const v=await torch(w+'torch'+set.run+'-'+tag+'-'+hand,hand,false,pkg,release);
      const old=other.visits['torch-261-'+hand];
      if(control)eq(clean(v.meta),old);
      const bad=rejectionTests(v.a,hand,false);eq(bad.length,14);
      eq(v.meta.changes.map(x=>x[1]),[61,107,213,228,257]);
      const {dir:folder,game,session,...rest}=v.meta;
      visit(set,'torch-'+hand,v.a,v.meta,f=>v.cache.get(f.raw),[bad,rest]);
    }
    for(const name of ['title','carry','cover','hide'])for(const hand of name==='hide'?['']:hands){
      const suffix=hand?'-'+hand:'',id=name+suffix;
      const file=w+name+set.run+'-'+tag+suffix+'.json.gz',bytes=read(file);
      const a=JSON.parse(gunzipSync(bytes,{maxOutputLength:2e6})),rows=a.frames??a.rows;
      const check=x=>name==='title'?checkTitle(x,release,hand):name==='hide'?checkHide(x,release,'enter'):
        checkFallback(x,release,hand,name==='cover',pkg);
      const result=check(a),record={path:file,session:sha(bytes),requests:a.requests.length,
        samples:rows.length,rules:(a.steps??a.history?.steps??[]).length,result};
      if(control)eq(clean(record),other.visits[name+'-261'+suffix]);
      const q=structuredClone(a),f=Object.fromEntries((q.frames??q.rows).map(t=>[t.tag,t]));
      if(name==='title')f.held.beam=false;
      if(name==='hide')f.read.torch=true;
      if(name==='carry')f.back.intent.grab=true;
      if(name==='cover')f.held.intent.use=true;
      assert.throws(()=>check(q),assert.AssertionError,id+' rejected mutation');
      guards.push([tag,id]);
      visit(set,id,a,record,null,result);
    }
    eq(set.stats,count);eq(guards.filter(([t])=>t===tag).length,7);
  }finally{pkg.site.clean();}
}
eq(Object.keys(pairs).length,count.sessions);eq(sessions.size,sets.length*count.sessions);
if(controlOnly)console.log('VR 261 ONLY, NOT TRIAL EVIDENCE',count,digest(pairs));
else{
  assert(Object.values(pairs).every(p=>p.trial&&p.control!==p.trial));
  const data={games:sets.map(s=>s.release.game),companions:other.companions,
    iwer:other.iwer,version:other.version,card:other.card,perBuild:count,guards,pairs};
  receipt(op,out,data,'R477 unchanged actions');
  console.log('R477 corresponding controls match',count);
}
