import * as THREE from 'three';
import { complexion, pivot, sculpt, skinMap } from './sculpt.js';

// M47. The long neck is the moving spine of the old hunt, including
// the lift in the last stride. Model the face in its own upright frame.
const up=[0,1,0], depth=[0,0,1], sides=[-1,1], tau=Math.PI*2;
const ash=0xc1b7a6, ridge=0xdcd1bd, tendon=0x988877, shadow=0x615051;
const lip=0x93675c, enamel=0xf4e7c9, wet=0xb69c87;
const square=x=>x*x;
const fold=(p,x,y,t,f)=>{
  const sinew=Math.sin(f*7+Math.sin(10*t+f))+.3*Math.cos(16*f+7*t);
  p.x+=.0024*x*sinew; p.z+=.003*y*sinew;
  return .87+.125*sinew+.075*Math.cos(24*t-2*f);
};
function trunk(body,mat) {
  const b=sculpt(body,mat,'Lamplighter • shoulder blades, sternum and floating ribs');
  b.sweep([[0,-.067,.006,.043,.065],[0,.01,.012,.145,.115],
    [0,.106,.009,.105,.094],[0,.188,-.027,.099,.088],[0,.267,-.062,.139,.101],
    [0,.343,-.08,.202,.132],[0,.421,-.09,.225,.121],
    [0,.467,-.115,.173,.114],[0,.509,-.127,.085,.094]],ash,
    {plane:up,sides:32,steps:4,rough:.52,shape:fold,tiles:3});
  for (const s of sides) {
    b.sweep([[s*.095,.018,-.062,.009],[s*.066,.108,-.071,.014],[s*.058,.2,-.104,.015],
      [s*.041,.273,-.147,.022],[s*.036,.34,-.193,.018],[s*.025,.426,-.181,.009]],
      tendon,{steps:3,sides:9});
    for(let i=0;i<6;i++) {
      const w=.13+i*.011, y=.218+i*.033, z=-.137-i*.013;
      b.sweep([[s*.017,y,z,.006],[s*w*.51,y-.012,z+.004,.012],
        [s*w*.85,y+.016,z+.052,.014],[s*w,y+.038,z+.091,.011],
        [s*w*.83,y+.048,z+.163,.006]],i%2?0xb3a28c:ash,{steps:3,sides:8});
    }
    b.sweep([[s*.012,.382,-.202,.01],[s*.071,.413,-.205,.02],
      [s*.16,.452,-.168,.019],[s*.205,.412,-.144,.018]],ridge,{sides:9,steps:3});
    b.sweep([[s*.074,.344,.028,.017],[s*.098,.43,.017,.056],
      [s*.088,.487,-.047,.029],[s*.06,.536,-.159,.012]],ash,{sides:11,steps:4});
  }
  b.sweep([[0,.217,-.139,.005],[0,.285,-.169,.012],[0,.332,-.206,.014],
    [0,.4,-.208,.014],[0,.431,-.201,.004]],ridge,{sides:10});
  b.build();
}

function spine(joint,mat,base) {
  const b=sculpt(joint,mat,base?'Lamplighter • nape':'Lamplighter • arched throat');
  const r=base?.086:.074;
  b.sweep([[0,-.061,0,r*.64,r*.74],[0,-.024,0,r,r],
    [0,.041,.006,r*1.03,r*1.14],[0,.134,.012,r*.93,r*1.04],
    [0,.225,.008,r*.88,r*.96],[0,.286,.003,r*.91,r*.98],
    [0,.319,-.008,r*.87,r*.91],[0,.354,-.028,r*.44,r*.53]],ash,{
      plane:up,sides:36,steps:9,rough:.43,tiles:2,
      shape(p,x,y,t,a) {
        const crease=Math.sin(p.y*202+2.2*x+.68*Math.sin(a*2+t*12));
        const line=.0033*crease*(1+.45*y)+.0018*Math.sin(a*14+t*6);
        p.x+=x*line; p.z-=y*line;
        return .85+.18*crease-.13*y+.09*Math.cos(11*a+3*t);
      }});
  for(let i=0;i<9;i++){
    const d=i/9, y=.009+.3*d, z=r*(.99-.135*d)+.007*Math.sin(d*3.4);
    b.sweep([[0,y-.014,z-.009,.017,.012],[0,y,z+.004,.019,.019],
      [0,y+.023,z+.014,.013,.014],[0,y+.033,z+.012,.006,.009]],
      ridge,{plane:up,steps:2,sides:9,rough:.36});
  }
  for(const s of sides) for(let i=0;i<3;i++){
    const a=(i+.4)*.61;
    const side=s*r*Math.sin(a), back=r*Math.cos(a);
    b.sweep([[side*.77,-.032,back*.78,.003],[side,.045,back+.009,.008],
      [side*.97,.127,back+.008,.006],[side*.87,.249,back*.88,.008],
      [side*.79,.323,back*.72,.002]],i===1?ridge:tendon,{sides:6,steps:3});
  }
  b.build();
}

function limb(parent,mat,s,leg,hip) {
  const joint=pivot(parent,leg?'haunch':'shoulder',s*(leg?.089:.199),leg?hip:.406,leg?0:-.101);
  const b=sculpt(joint,mat,leg?'Lamplighter • hock and toes':'Lamplighter • ulna and hooked nails');
  const k=leg?hip:.887;
  const at=(x,f,z,w,d)=>[s*x,-f*k,z,w,d??w];
  const meat=leg?[
    at(0,-.052,.014,.061,.076), at(.019,.072,.006,.082,.103),at(.03,.24,-.037,.069,.082),
    at(.063,.436,-.095,.046,.061),at(.065,.487,-.098,.053,.056),at(.064,.537,-.072,.04,.053),
    at(.063,.651,.006,.052,.059),at(.062,.804,.033,.032,.038),at(.058,.925,.028,.027,.031),
    at(.063,.955,.02,.033,.049)]:[
    at(-.014,-.056,.008,.036,.048),at(.005,.013,-.012,.069,.077),at(.022,.133,-.035,.054,.056),
    at(.024,.296,-.026,.043,.048),at(.021,.421,-.012,.034,.038),at(.026,.458,-.018,.038,.043),
    at(.023,.52,-.047,.039,.046),at(.013,.684,-.136,.027,.029),
    at(.006,.762,-.192,.023,.026),at(.004,.851,-.231,.043,.032),at(-.008,.883,-.235,.037,.021)];
  // Rows grow upwards so that the arm's fixed transverse planes face out.
  b.sweep(meat.reverse(),ash,{plane:up,sides:16,steps:4,tiles:2,shape:fold,rough:.47});
  if (leg){
    b.sweep([at(.108,.968,-.156,.035,.018),at(.091,.962,-.116,.061,.032),
      at(.07,.94,-.041,.049,.046),at(.061,.932,.007,.041,.054),at(.072,.965,.058,.029,.028)],
      ash,{plane:depth,sides:13,steps:3,rough:.56});
    b.sweep([at(.063,.492,-.153,.012),at(.063,.564,-.115,.012),
      at(.066,.725,-.022,.007),at(.064,.914,-.008,.005)],ridge,{steps:4,sides:8});
    for(let i=0;i<5;i++){
      const x=.092+(i-2)*.021, len=-.213+.009*i;
      b.sweep([at(x,.942,-.103,.014),at(x+.006,.961,-.134,.012),
        at(x+.013,.952,len+.023,.011),at(x+.015,.981,len,.009),at(x+.015,.991,len-.012,.003)],
        t=>t>.83?tendon:ash,{steps:2,sides:7});
    }
  }else{
    for(const dir of sides){
      b.sweep([at(.022,.164,-.083,.008),at(.024+dir*.031,.297,-.046,.014),
        at(.028+dir*.018,.429,-.039,.01),at(.023+dir*.029,.581,-.083,.011),
        at(.007+dir*.017,.769,-.201,.005)],ridge,{steps:4,sides:7});
    }
    for(let i=0;i<4;i++){
      const x=(i-1.5)*.022,f=[.977,1.024,.993,.966][i];
      b.sweep([at(x*.3,.742,-.211,.003),at(x*.7,.814,-.251,.007),
        at(x,.858,-.25,.013),at(x*1.34,.892,-.263,.011),at(x*1.46,.931,-.251,.009),
        at(x*1.43,f-.018,-.223,.008),at(x*1.34,f,-.196,.005),at(x*1.18,f-.011,-.182,.0007)],
        t=>t<.68?ash:t<.8?tendon:0x4d372b,{sides:7,steps:3,rough:.31});
    }
    b.sweep([at(-.018,.798,-.215,.018),at(-.052,.836,-.238,.014),
      at(-.082,.874,-.24,.009),at(-.089,.935,-.202,.005),
      at(-.08,.938,-.185,.0007)],t=>t<.7?ash:shadow,{steps:3,sides:8});
  }
  b.build();
  return joint;
}

function crown(head,mat) {
  const b=sculpt(head,mat,'Lamplighter • milky eyes and nasal cleft');
  // Recess the base of the skull behind the back of the throat. The
  // bite stretches the mouth independently, right up to the cheekbones.
  b.sweep([[0,-.071,.089,.032,.015],[0,-.022,.073,.068,.023],
    [0,.012,.041,.092,.052],[0,.039,-.008,.112,.111],[0,.077,.004,.115,.115],
    [0,.115,.01,.108,.112],[0,.145,.018,.091,.098],[0,.176,.031,.046,.055],[0,.181,.034,.004,.004]],
    ash,{plane:up,sides:56,steps:6,tiles:2,rough:.38,shape(p,x,y,t,f) {
      const eye=Math.exp(-square((Math.abs(p.x)-.062)/.039)-square((p.y-.086)/.033))*Math.max(0,y);
      const nose=Math.exp(-square(p.x/.028)-square((p.y-.062)/.033))*Math.max(0,y);
      const crease=Math.cos(19*f+17*t+Math.sin(f*7-14*t));
      const brow=Math.exp(-square((Math.abs(p.x)-.055)/.048)-square((p.y-.117+.19*Math.abs(p.x))/.016))*Math.max(0,y);
      p.z+=.018*eye-.019*nose+.0015*crease-.014*brow;
      return .87-.67*eye-.21*(1-t)+.086*crease+.12*brow;
    }});
  for(const s of sides){
    // A wet lower lid half wraps the eyeball. Small irises stay fixed
    // to the whites as the entire head swings towards the guard.
    const X=.062*s, Y=.083+s*.0025, Z=-.078;
    b.oval(X,Y,Z,.034,.032,.022,0x362123,.48,21);
    b.oval(X,Y,Z-.011,.024,.022,.021,0xd9cfba,.2,28);
    b.oval(X-s*.003,Y-.002,Z-.031,.0036,.0035,.0012,0x594a38,.27,12);
    b.oval(X-s*.003,Y-.002,Z-.032,.002,.002,.0009,0x080606,.18,12);
    b.oval(X-s*.0024,Y-.0013,Z-.0328,.0006,.0007,.0004,0xfff7de,.09,7);
    for(const upper of [false,true]){
      const path=Array.from({length:25},(_,j)=>{
        const t=Math.PI*j/24,x=Math.cos(t),y=Math.sin(t);
        return [X+s*.033*x,Y+(upper?.016:-.014)*y-.008*x,
          -.079+.024*x-.018*y+.001*Math.cos(7*t+s),(.002+(upper?.009:.006)*y)*(.91+.16*Math.sin(6*t+s))];
      });
      b.sweep(path,upper?0x846457:0x623c39,{axis:depth,sides:9,steps:1,rough:.32});
    }
    b.sweep([[s*.016,.09,-.113,.006],[s*.032,.121,-.097,.009],
      [s*.06,.139,-.078,.008],[s*.103,.115,-.031,.008],[s*.114,.077,-.008,.002]],
      ridge,{sides:9,steps:3,rough:.45});
    b.sweep([[s*.01,.05,-.128,.005],[s*.011,.056,-.131,.011],
      [s*.016,.065,-.123,.009],[s*.022,.08,-.113,.006],[s*.028,.086,-.103,.002]],
      wet,{steps:3,sides:9,rough:.27});
    b.sweep([[s*.014,.05,-.134,.0011],[s*.014,.057,-.138,.0037],
      [s*.018,.067,-.129,.0024],[s*.019,.072,-.119,.00045]],0x291715,{sides:7,steps:2});
    for(let j=0;j<3;j++){
      b.sweep([[s*(.027+j*.004),.061-j*.004,-.115,.0012],[s*.053,.057-j*.006,-.106,.0047],
        [s*.078,.049-j*.004,-.084,.006],[s*.102,.031-j*.009,-.054,.0032],
        [s*.101,-.013-j*.008,-.038,.0008]],
        j===1?shadow:0xa17e68,{steps:4,sides:7,rough:.32});
    }
  }
  b.build();
}

// One continuous surface runs from the dark pharynx out over the gum
// and back to the cheek. Its opening is not a black decal. The two
// ends close at the back of the skull, never across the aperture.
function scream(jaw,mat) {
  const maw=pivot(jaw,'throat');
  const b=sculpt(maw,mat,'Lamplighter • open throat and curved teeth');
  const mid=-.115;
  const arch=(x,y)=>[.068*x*(1+.16*y),mid+.115*y,-.119-.01*y+.011*x*x];
  b.sweep([[0,mid,.038,.013,.023],[0,mid,-.02,.024,.039],
    [0,mid,-.054,.036,.067],[0,mid,-.077,.047,.086],
    [0,mid,-.103,.055,.101],[0,mid,-.117,.063,.112],[0,mid,-.12,.068,.115],
    [0,mid,-.116,.075,.122],[0,mid,-.095,.08,.13],[0,mid,-.061,.083,.125],
    [0,mid,.006,.074,.116],[0,mid,.043,.054,.091],[0,mid,.057,.004,.034]],
    t=>t<.16?0x0c0508:t<.24?0x311018:t<.33?0x55282d:t<.414?0x75493f:t<.61?lip:t<.72?wet:ash,
    {plane:depth,steps:5,sides:64,tiles:2,rough:t=>.25+.69*(1-smooth(.13,.41,t)),
      shape(p,x,y,t,f) {
        const outer=Math.min(1,t*2.6);
        const throat=Math.sin(t*95+Math.sin(3*f+10*t)*1.2)*(1-smooth(.32,.51,t));
        const purse=Math.sin(f*30+.4*Math.cos(7*f+23*t)) * smooth(.28,.5,t);
        const r=.0028*throat+.00146*purse+.0012*Math.cos(f*9-31*t);
        p.x=p.x*(1+.16*y*outer)+x*r;
        p.y+=r*y-.003*x;
        p.z+=outer*(-.01*y+.011*x*x)-.0014*purse+.019*t*y;
        return .84+.165*throat+.11*purse+.075*Math.sin(9*f+17*t)-.11*x*x;
      }});
  function smooth(a,d,v){return THREE.MathUtils.smoothstep(v,a,d);}
  const tooth=(a,i,upper)=>{
    const u=Math.cos(a),v=Math.sin(a),[x,y,z]=arch(u,v);
    const h=(upper?.038:.025)*(.69+.37*Math.abs(v)+.21*Math.sin(i*12.1+2.2));
    const w=.0046+.0014*Math.sin(i*3.1+3)+.0008*Math.abs(v);
    const point=(t,r)=>[x-t*h*u*.68+.001*t*Math.sin(i),y-t*h*v,z+.003-.005*Math.sin(t*2.75)+.011*t*t,w*r];
    b.sweep([point(-.14,.85),point(0,1.12),point(.22,.89),point(.69,.359),point(1,.029)],
      t=>t<.17?0xbe9079:t<.45?0xd2b999:enamel,{sides:8,steps:2,rough:.2});
  };
  for(let i=0;i<17;i++)tooth(.324+i*(Math.PI-.648)/16,i,true);
  for(let i=0;i<23;i++)tooth(Math.PI+.07+i*(Math.PI-.14)/22,i,false);
  for (const s of sides){
    b.sweep([[s*.04,-.201,-.074,.005],[s*.064,-.162,-.083,.012],
      [s*.081,-.094,-.076,.012],[s*.091,-.035,-.067,.017],
      [s*.094,.015,-.033,.024],[s*.078,.047,-.03,.014]],tendon,
      {sides:14,steps:5,rough:.34,shape:fold});
    for(let i=0;i<4;i++){
      const u=s*(.42+i*.137),v=Math.sqrt(1-u*u);
      const [x,y,z]=arch(u,v),[a,d,f]=arch(u*.89,-Math.sqrt(1-square(u*.89)));
      const t=i===3?.91:.32+.19*Math.cos(i*8+s);
      b.sweep([[x,y,z,.0016],[x*.979,y-.012,z-.003,.00066],
        [x*.86,y+(d-y)*t*.8,z+.009,.00035],[x+(a-x)*t,y+(d-y)*t,f,.00075]],
        wet,{sides:5,steps:3,rough:.09});
    }
  }
  b.build();
  return maw;
}

function lure(head,root,lampR,L,mat) {
  const lean=pivot(head,'lure root',0,.151,-.041);
  const stalk=pivot(lean,'sway');
  const b=sculpt(stalk,mat,'Lamplighter • fishing arch');
  b.sweep([[.004,-.021,.012,.023],[0,.018,-.005,.02],
    [-.022,.068,-.025,.013],[-.068,.098,-.056,.01],
    [-.127,.079,-.084,.009],[-.148,.041,-.104,.008],
    [-.149,.006,-.115,.009],[-.148,-.015,-.117,.012]],
    t=>t<.2?tendon:t<.78?ash:0xbe8349,{sides:14,steps:5,rough:.31});
  for (let i=0;i<5;i++){
    const a=tau*i/5, x=Math.cos(a), z=Math.sin(a);
    b.sweep([[-.149,.004,-.115,.004],[-.149+.009*x,-.013,-.117+.009*z,.004],
      [-.149+.023*x,-.03,-.118+.023*z,.0025],[-.149+.029*x,-.046,-.121+.029*z,.0004]],
      0xce7935,{steps:3,sides:6,rough:.37});
  }
  b.build();
  // The translucent-looking mottled shell is the only luminous part.
  // Keep its single hooded light aimed out at the floor, not at the guard.
  const tip=pivot(stalk,'amber sac',-.148,-.049,-.117);
  const glass=new THREE.MeshBasicMaterial({vertexColors:true,map:skinMap()});
  const g=sculpt(tip,glass,'Lamplighter • amber lantern');
  g.sweep([[0,-.041,0,.005],[0,-.038,0,.019],[0,-.022,-.001,.032],
    [0,-.004,0,.034],[0,.014,.001,.029],[0,.029,.002,.016],[0,.039,.003,.007]],
    t=>t<.13?0xf59124:t<.31?0xffbe4b:t<.58?0xffdf81:t<.78?0xffad36:0xb76923,
    {sides:32,plane:up,steps:5,shape(p,x,y,t,a) {
      p.x*=1+.025*Math.sin(11*a-4*t);
      const vein=Math.max(0,1-10*Math.abs(Math.sin(5*a-1.8*Math.sin(t*11+a))));
      return 1.4+.71*Math.max(0,y)-1.01*vein+.16*Math.sin(a*13+14*t);
    }});
  g.build().castShadow=false;
  const glow=new THREE.SpotLight(0xffb54a,L.candela,lampR*2,L.hood,L.soft,2);
  tip.add(glow); glow.target.position.set(0,0,-L.ahead); root.add(glow.target);
  return {lean,stalk,glow};
}

export function lamplighter(H,lampR,L) {
  const root=new THREE.Group(), mat=complexion(), hip=H*.5;
  const body=pivot(root,'rib cage',0,hip,0);
  trunk(body,mat);
  const neck=pivot(body,'neck',0,H*.27,-.14),n2=pivot(neck,'crest',0,.3),n3=pivot(n2,'atlas',0,.3);
  spine(neck,mat,true);
  spine(n2,mat,false);
  const head=pivot(n3,'skull',0,.06,-.08);
  head.rotation.x=Math.PI/2;
  crown(head,mat);
  const jaw=pivot(head,'hinge',0,.04,0),maw=scream(jaw,mat);
  const lamp=lure(head,root,lampR,L,mat);
  const arms=sides.map(s=>limb(body,mat,s,false,hip));
  const legs=sides.map(s=>limb(root,mat,s,true,hip));
  function expression(bite=0,t=0) {
    const open=.5+.5*Math.sin(t*13.1);
    jaw.rotation.x=-.028-.024*Math.sin(t*2.4)-(.13+.045*open)*bite;
    maw.scale.set(1+.13*bite,.9+.018*Math.sin(t*2.3)+(.24+.071*open)*bite,1);
  }
  expression();
  return {root,body,neck,n2,n3,head,jaw,maw,...lamp,arms,legs,expression,stride:.95};
}
